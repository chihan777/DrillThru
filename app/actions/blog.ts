"use server"

import { revalidatePath } from "next/cache"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { blogPosts } from "@/lib/db/schema"
import { and, eq, desc, ne } from "drizzle-orm"
import { logActivity } from "@/app/actions/audit"

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return { userId: session.user.id, userName: session.user.name || "Unknown", userEmail: session.user.email || "unknown" }
}

// Posts are shared by all admins: any signed-in admin can see and edit any post.
export async function getPosts() {
  await getUserId()
  return db
    .select()
    .from(blogPosts)
    .orderBy(desc(blogPosts.createdAt))
}

export async function getPost(id: number) {
  await getUserId()
  const posts = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.id, id))
    .limit(1)
  return posts[0] || null
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

const text = (formData: FormData, key: string) => ((formData.get(key) as string | null) ?? "").trim() || null

/** SEO fields shared by create and update. `coverImage` is only touched when the form sends it ("" removes it). */
function seoFields(formData: FormData) {
  const cover = formData.get("coverImage")
  if (typeof cover === "string" && cover && !/^data:image\/(png|jpe?g|webp|gif|avif)[;,]/.test(cover) && !/^(https?:\/\/|\/)/.test(cover)) {
    throw new Error("Unsupported cover image format.")
  }
  return {
    coverImageAlt: text(formData, "coverImageAlt"),
    focusKeyword: text(formData, "focusKeyword"),
    secondaryKeywords: text(formData, "secondaryKeywords"),
    ...(typeof cover === "string" ? { coverImage: cover || null } : {}),
  }
}

export async function createPost(formData: FormData) {
  const u = await getUserId()

  const title = formData.get("title") as string
  const excerpt = formData.get("excerpt") as string
  const content = formData.get("content") as string
  const metaTitle = formData.get("metaTitle") as string
  const metaDescription = formData.get("metaDescription") as string
  const published = formData.get("published") === "true"

  if (!title || !excerpt || !content) {
    return { success: false, error: "Please fill in all required fields." }
  }

  const rawSlug = generateSlug((formData.get("slug") as string) || title)

  // Check if slug exists
  const existingSlugs = await db
    .select({ slug: blogPosts.slug })
    .from(blogPosts)
    .where(eq(blogPosts.slug, rawSlug))
  
  const finalSlug = existingSlugs.length > 0 
    ? `${rawSlug}-${Date.now()}` 
    : rawSlug

  try {
    const result = await db.insert(blogPosts).values({
      userId: u.userId,
      title,
      slug: finalSlug,
      excerpt,
      content,
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || excerpt,
      ...seoFields(formData),
      published,
    }).returning({ id: blogPosts.id })

    await logActivity({ userId: u.userId, userName: u.userName, userEmail: u.userEmail, action: "Created", target: "Blog Post", details: `Created post: ${title}` })

    revalidatePath("/dipendra")
    revalidatePath("/blog")
    revalidatePath("/sitemap.xml")
    
    return { success: true, id: result[0].id }
  } catch (error) {
    console.error("Create post error:", error)
    return { success: false, error: "Failed to create post." }
  }
}

export async function updatePost(id: number, formData: FormData) {
  const u = await getUserId()

  const title = formData.get("title") as string
  const excerpt = formData.get("excerpt") as string
  const content = formData.get("content") as string
  const metaTitle = formData.get("metaTitle") as string
  const metaDescription = formData.get("metaDescription") as string
  const published = formData.get("published") === "true"

  if (!title || !excerpt || !content) {
    return { success: false, error: "Please fill in all required fields." }
  }

  try {
    const previous = await db.select({ slug: blogPosts.slug }).from(blogPosts).where(eq(blogPosts.id, id)).limit(1)
    const newSlug = generateSlug((formData.get("slug") as string | null) || "") || null
    if (newSlug && newSlug !== previous[0]?.slug) {
      const taken = await db
        .select({ id: blogPosts.id })
        .from(blogPosts)
        .where(and(eq(blogPosts.slug, newSlug), ne(blogPosts.id, id)))
        .limit(1)
      if (taken.length) return { success: false, error: `The URL slug "${newSlug}" is already used by another post.` }
    }
    await db
      .update(blogPosts)
      .set({
        title,
        ...(newSlug ? { slug: newSlug } : {}),
        excerpt,
        content,
        metaTitle: metaTitle || title,
        metaDescription: metaDescription || excerpt,
        ...seoFields(formData),
        published,
        updatedAt: new Date(),
      })
      .where(eq(blogPosts.id, id))

    await logActivity({ userId: u.userId, userName: u.userName, userEmail: u.userEmail, action: "Updated", target: "Blog Post", details: `Updated post: ${title}` })

    revalidatePath("/dipendra")
    revalidatePath("/blog")
    if (previous[0]?.slug) revalidatePath(`/blog/${previous[0].slug}`)
    if (newSlug) revalidatePath(`/blog/${newSlug}`)
    revalidatePath("/blog/[slug]", "page") // also refreshes the old URL if the slug changed
    revalidatePath("/sitemap.xml")
    revalidatePath("/llms.txt")
    
    return { success: true }
  } catch (error) {
    console.error("Update post error:", error)
    return { success: false, error: error instanceof Error && error.message.startsWith("Unsupported") ? error.message : "Failed to update post." }
  }
}

export async function deletePost(id: number) {
  const u = await getUserId()

  try {
    await db
      .delete(blogPosts)
      .where(eq(blogPosts.id, id))

    await logActivity({ userId: u.userId, userName: u.userName, userEmail: u.userEmail, action: "Deleted", target: "Blog Post", details: `Deleted post #${id}` })

    revalidatePath("/dipendra")
    revalidatePath("/blog")
    revalidatePath("/blog/[slug]", "page") // unpublished/deleted posts must drop out of the ISR cache
    revalidatePath("/llms.txt")
    revalidatePath("/sitemap.xml")
    
    return { success: true }
  } catch (error) {
    console.error("Delete post error:", error)
    return { success: false, error: "Failed to delete post." }
  }
}

export async function togglePublished(id: number, published: boolean) {
  const u = await getUserId()

  try {
    await db
      .update(blogPosts)
      .set({ published, updatedAt: new Date() })
      .where(eq(blogPosts.id, id))

    await logActivity({ userId: u.userId, userName: u.userName, userEmail: u.userEmail, action: published ? "Published" : "Unpublished", target: "Blog Post", details: `${published ? "Published" : "Unpublished"} post #${id}` })

    revalidatePath("/dipendra")
    revalidatePath("/blog")
    revalidatePath("/blog/[slug]", "page") // unpublished/deleted posts must drop out of the ISR cache
    revalidatePath("/llms.txt")
    revalidatePath("/sitemap.xml")
    
    return { success: true }
  } catch (error) {
    console.error("Toggle published error:", error)
    return { success: false, error: "Failed to update post." }
  }
}
