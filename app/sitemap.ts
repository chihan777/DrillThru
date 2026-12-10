import { MetadataRoute } from "next"
import { db } from "@/lib/db"
import { blogPosts, servicePages } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
import { imageMime, imageRef, mediaFileName, mediaSrc } from "@/lib/media"

export const revalidate = 86400 // regenerate sitemap once per day

function sanitizeSiteUrl(url: string) {
  // Ensure consistent www.drillthru.tech domain
  return url
    .replace("drillthru.com", "www.drillthru.tech")
    .replace(/https?:\/\/(?!www\.)drillthru\.tech/, "https://www.drillthru.tech")
}

const SITE_URL = sanitizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL || "https://www.drillthru.tech")

async function getPublishedSlugs() {
  try {
    return await db
      .select({
        id: blogPosts.id,
        slug: blogPosts.slug,
        updatedAt: blogPosts.updatedAt,
        coverImage: imageRef(blogPosts.coverImage),
        coverMime: imageMime(blogPosts.coverImage),
      })
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.createdAt))
  } catch {
    return []
  }
}

async function getPublishedServiceSlugs() {
  try {
    return await db
      .select({ slug: servicePages.slug, updatedAt: servicePages.updatedAt })
      .from(servicePages)
      .where(eq(servicePages.published, true))
      .orderBy(desc(servicePages.createdAt))
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, services] = await Promise.all([
    getPublishedSlugs(),
    getPublishedServiceSlugs(),
  ])

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ]

  const blogPages: MetadataRoute.Sitemap = posts.map((post) => {
    const cover = mediaSrc("post-cover", post.id, post.coverImage, mediaFileName(post.slug, post.coverMime))
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      // Image sitemap entry so the cover can be found in Google Images.
      ...(cover ? { images: [cover.startsWith("http") ? cover : `${SITE_URL}${cover}`] } : {}),
    }
  })

  const servicePageEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: s.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  return [...staticPages, ...servicePageEntries, ...blogPages]
}
