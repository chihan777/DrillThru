import { and, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { aboutTeam, blogPosts, projects, servicePages, testimonials } from "@/lib/db/schema"
import { MEDIA_KINDS, type MediaKind, mediaVersion } from "@/lib/media"

// Each URL is versioned by a hash of the image data, so a rendered response never
// goes stale: cache it until the next deploy.
export const revalidate = false
export const dynamicParams = true

export async function generateStaticParams() {
  return []
}

async function load(kind: MediaKind, id: number): Promise<string | null | undefined> {
  switch (kind) {
    case "project":
      return (await db.select({ v: projects.image }).from(projects).where(eq(projects.id, id)).limit(1))[0]?.v
    case "team":
      return (await db.select({ v: aboutTeam.image }).from(aboutTeam).where(eq(aboutTeam.id, id)).limit(1))[0]?.v
    case "testimonial":
      return (await db.select({ v: testimonials.image }).from(testimonials).where(eq(testimonials.id, id)).limit(1))[0]?.v
    case "post-cover":
      return (
        await db
          .select({ v: blogPosts.coverImage })
          .from(blogPosts)
          .where(and(eq(blogPosts.id, id), eq(blogPosts.published, true)))
          .limit(1)
      )[0]?.v
    case "service-featured":
      return (
        await db
          .select({ v: servicePages.featuredImage })
          .from(servicePages)
          .where(and(eq(servicePages.id, id), eq(servicePages.published, true)))
          .limit(1)
      )[0]?.v
  }
}

const notFound = () => new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } })

export async function GET(_req: Request, { params }: { params: Promise<{ kind: string; id: string; v: string }> }) {
  const { kind, id, v } = await params
  const numericId = Number(id)
  if (!MEDIA_KINDS.includes(kind as MediaKind) || !Number.isInteger(numericId) || numericId < 1) return notFound()

  let data: string | null | undefined
  try {
    data = await load(kind as MediaKind, numericId)
  } catch {
    return new Response("Unavailable", { status: 503, headers: { "Cache-Control": "no-store" } })
  }
  if (!data?.startsWith("data:") || mediaVersion(data) !== v) return notFound()

  const match = /^data:([^;,]+)((?:;[^;,]+)*?)(;base64)?,/.exec(data)
  const mime = match?.[1]?.toLowerCase()
  // Raster images only — SVG could carry script when opened directly.
  if (!match || !mime || !/^image\/(png|jpe?g|webp|gif|avif)$/.test(mime)) return notFound()

  const payload = data.slice(match[0].length)
  const body = match[3] ? Buffer.from(payload, "base64") : Buffer.from(decodeURIComponent(payload), "utf8")

  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": mime,
      "Content-Length": String(body.length),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  })
}
