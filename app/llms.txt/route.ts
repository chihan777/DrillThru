import { asc, desc, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { blogPosts, servicePages } from "@/lib/db/schema"
import { getSiteSettings } from "@/app/actions/settings"
import { SITE_URL, stripBrandSuffix } from "@/lib/seo"

// /llms.txt — generated from the DB so it always matches the live services and posts.
// (Google ignores llms.txt; it's for other AI assistants/crawlers.)
export const revalidate = 86400

const oneLine = (s: string | null | undefined) => (s || "").replace(/\s+/g, " ").trim()

export async function GET() {
  const settings = await getSiteSettings()

  let services: { title: string; slug: string; description: string }[] = []
  let posts: { title: string; slug: string; excerpt: string }[] = []
  try {
    ;[services, posts] = await Promise.all([
      db
        .select({ title: servicePages.title, slug: servicePages.slug, description: servicePages.description })
        .from(servicePages)
        .where(eq(servicePages.published, true))
        .orderBy(asc(servicePages.order), asc(servicePages.id)),
      db
        .select({ title: blogPosts.title, slug: blogPosts.slug, excerpt: blogPosts.excerpt })
        .from(blogPosts)
        .where(eq(blogPosts.published, true))
        .orderBy(desc(blogPosts.createdAt)),
    ])
  } catch {
    // DB unavailable – still serve the static parts
  }

  const location = [settings.contactLocationLine1, settings.contactLocationLine2].filter(Boolean).join(", ")

  const lines = [
    "# DrillThru — Web Design, Development & Digital Marketing Agency in Nepal",
    "",
    `> DrillThru is a web design, web development and digital marketing agency based in ${location || "Nepal"}. We build fast, SEO-ready websites and grow businesses across Nepal with SEO, Google Ads, Meta Ads, branding and digital marketing.`,
    "",
    "## Services",
    "",
    ...(services.length
      ? services.map((s) => `- [${oneLine(s.title)}](${SITE_URL}/services/${s.slug}): ${oneLine(s.description)}`)
      : [`- [All services](${SITE_URL}/#services)`]),
    "",
    "## Blog",
    "",
    `- [Blog](${SITE_URL}/blog): Insights on web development, SEO and digital marketing for businesses in Nepal`,
    ...posts.map((p) => `- [${stripBrandSuffix(oneLine(p.title))}](${SITE_URL}/blog/${p.slug}): ${oneLine(p.excerpt)}`),
    "",
    "## Key pages",
    "",
    `- [Home](${SITE_URL}): Overview of services, work, team and contact`,
    `- [Our work](${SITE_URL}/#work): Portfolio of client projects`,
    `- [About](${SITE_URL}/#about): Team and story`,
    `- [Contact](${SITE_URL}/#contact): Free consultation and quote`,
    `- [Privacy Policy](${SITE_URL}/privacy)`,
    `- [Terms of Service](${SITE_URL}/terms)`,
    "",
    "## Contact",
    "",
    ...(settings.contactEmail ? [`- Email: ${settings.contactEmail}`] : []),
    ...(settings.contactPhone ? [`- Phone: ${oneLine(settings.contactPhone)}`] : []),
    ...(settings.whatsappUrl ? [`- WhatsApp: ${settings.whatsappUrl}`] : []),
    ...(location ? [`- Location: ${location}`] : []),
    "",
  ]

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
