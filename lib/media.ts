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

/** Returns a URL safe to put in `<img src>` for a stored image value, or null. */
export function mediaSrc(kind: MediaKind, id: number, src: string | null | undefined): string | null {
  if (!src) return null
  if (src.startsWith(HASH_PREFIX)) return `/media/${kind}/${id}/${src.slice(HASH_PREFIX.length, HASH_PREFIX.length + 12)}`
  if (src.startsWith("data:")) return `/media/${kind}/${id}/${mediaVersion(src)}`
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/")) return src
  return `/${src}`
}
