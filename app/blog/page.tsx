import Link from "next/link"
import { ArrowLeft, Calendar, User, Clock } from "lucide-react"
import { db } from "@/lib/db"
import { blogPosts } from "@/lib/db/schema"
import { desc, eq, getTableColumns } from "drizzle-orm"
import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteUrl, stripBrandSuffix } from "@/lib/seo"
import { imageMime, imageRef, mediaFileName, mediaSrc } from "@/lib/media"

export const revalidate = 86400 // 24 hours

export const metadata: Metadata = {
  title: "Blog: Web Design, SEO & Digital Marketing Insights",
  description: "Insights, tips, and strategies on web development, SEO, and digital marketing for businesses in Nepal.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: "DrillThru Blog: Web Design, SEO & Digital Marketing Insights",
    description: "Insights, tips, and strategies on web development, SEO, and digital marketing for businesses in Nepal.",
    url: `${SITE_URL}/blog`,
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
}

async function getPublishedPosts() {
  try {
    return await db
      .select({ ...getTableColumns(blogPosts), coverImage: imageRef(blogPosts.coverImage), coverMime: imageMime(blogPosts.coverImage) })
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.createdAt))
  } catch (error) {
    console.error("Failed to fetch published posts:", error)
    return []
  }
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date)
}

function estimateReadTime(content: string) {
  const wordsPerMinute = 200
  const words = content.split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  return `${minutes} min read`
}

export default async function BlogPage() {
  const posts = await getPublishedPosts()

  // Blog + list of posts for search engines and AI assistants.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: "DrillThru Blog",
    description: "Insights, tips, and strategies on web development, SEO, and digital marketing for businesses in Nepal.",
    url: `${SITE_URL}/blog`,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: stripBrandSuffix(post.title),
      description: post.metaDescription || post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.createdAt.toISOString(),
      dateModified: post.updatedAt.toISOString(),
      ...(post.coverImage
        ? { image: absoluteUrl(mediaSrc("post-cover", post.id, post.coverImage, mediaFileName(post.slug, post.coverMime))!) }
        : {}),
    })),
  }

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="group -my-2 flex items-center gap-2 py-2 text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm">Back to Home</span>
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo-96.webp" width={96} height={96} alt="" className="h-8 w-8 rounded-lg object-cover" />
            <span className="text-lg font-bold tracking-tight">DrillThru</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-16">
        {/* Page Header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-[#84cc16]">
            Our Blog
          </span>
          <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">
            Insights & <span className="gradient-text">Strategies</span>
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
            Expert insights on web development, SEO, and digital marketing tailored for the Nepali market.
          </p>
        </div>

        {/* Blog Posts Grid */}
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <h2 className="mb-2 text-xl font-semibold">No posts yet</h2>
            <p className="text-muted-foreground">
              We&apos;re working on some great content. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                data-tilt="6"
                className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-[#84cc16]/50 hover:shadow-lg hover:shadow-[#84cc16]/5"
              >
                {/* Cover Image */}
                <div className="aspect-[1200/630] overflow-hidden bg-gradient-to-br from-secondary to-card">
                  {post.coverImage ? (
                    <img
                      src={mediaSrc("post-cover", post.id, post.coverImage, mediaFileName(post.slug, post.coverMime))!}
                      alt={(post.coverImageAlt || stripBrandSuffix(post.title)).trim()}
                      width={1200}
                      height={630}
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-6xl font-bold text-foreground/5" aria-hidden>
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {estimateReadTime(post.content)}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="mb-2 text-xl font-semibold transition-colors group-hover:text-[#84cc16]">
                    {stripBrandSuffix(post.title)}
                  </h2>

                  {/* Excerpt */}
                  <p className="line-clamp-3 text-sm text-muted-foreground">
                    {post.excerpt}
                  </p>

                  {/* Read More */}
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-[#84cc16]">
                    Read Article
                    <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
