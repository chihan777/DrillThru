import { createHash } from "crypto"
import { sql, type AnyColumn } from "drizzle-orm"

/**
 * Images uploaded through the admin are stored in the DB as base64 `data:` URIs.
 * Inlining them made the home page HTML ~3 MB (each image appeared twice: once in
 * the HTML and once in the RSC payload). Instead, server components map them to
 * `/media/<kind>/<id>/<version>`, which streams the decoded bytes with a
 * year-long immutable cache. The version is a hash of the data, so replacing an
 * image in the admin produces a new URL.
 */
export const MEDIA_KINDS = ["project", "team", "testimonial", "post-cover", "service-featured"] as const
export type MediaKind = (typeof MEDIA_KINDS)[number]

export function mediaVersion(data: string) {
  // md5 so it matches Postgres' md5(), letting pages get the version without
  // downloading the image (see imageRef).
  return createHash("md5").update(data, "utf8").digest("hex").slice(0, 12)
}

const HASH_PREFIX = "data:md5,"

/**
 * Select expression for an image column that never transfers the image bytes:
 * a stored data URI comes back as `data:md5,<hash>` (computed by Postgres), any
 * other value (URL/path) as-is. The DB is far away and these blobs are up to
 * ~0.5 MB each, so pulling them on every render made pages slow and could
 * exhaust the connection pool. Values still start with "data:", so existing
 * "skip data URIs" checks keep working.
 */
export function imageRef(column: AnyColumn) {
  return sql<string | null>`case when ${column} like 'data:%' then ${HASH_PREFIX} || md5(${column}) else ${column} end`
}

/**
 * Returns a URL safe to put in `<img src>` for a stored image value, or null.
 * `fileName` (e.g. "seo-cost-in-nepal.webp") is appended as a descriptive last
 * path segment for image SEO; the media route ignores it.
 */
export function mediaSrc(kind: MediaKind, id: number, src: string | null | undefined, fileName?: string): string | null {
  if (!src) return null
  const suffix = fileName ? `/${encodeURIComponent(fileName)}` : ""
  if (src.startsWith(HASH_PREFIX)) return `/media/${kind}/${id}/${src.slice(HASH_PREFIX.length, HASH_PREFIX.length + 12)}${suffix}`
  if (src.startsWith("data:")) return `/media/${kind}/${id}/${mediaVersion(src)}${suffix}`
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/")) return src
  return `/${src}`
}

/** Select expression for the MIME type of a stored data URI (null for URLs/paths), without transferring the bytes. */
export function imageMime(column: AnyColumn) {
  return sql<string | null>`case when ${column} like 'data:%' then split_part(split_part(substr(${column}, 6, 64), ';', 1), ',', 1) end`
}

const MIME_EXT: Record<string, string> = { "image/webp": "webp", "image/png": "png", "image/jpeg": "jpg", "image/jpg": "jpg", "image/gif": "gif", "image/avif": "avif" }

/** Descriptive file name for a stored image, e.g. ("seo-cost-in-nepal", "image/webp") -> "seo-cost-in-nepal.webp". */
export function mediaFileName(base: string, mime: string | null | undefined) {
  const ext = mime ? MIME_EXT[mime.toLowerCase()] : undefined
  return ext ? `${base}.${ext}` : undefined
}
