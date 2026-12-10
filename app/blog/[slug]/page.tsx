import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Facebook, Linkedin } from "lucide-react"
import { db } from "@/lib/db"
import { blogPosts } from "@/lib/db/schema"
import { eq, and, ne, desc, getTableColumns } from "drizzle-orm"
import Markdown from "react-markdown"
import type { Metadata } from "next"
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteUrl, brandTitle, stripBrandSuffix } from "@/lib/seo"
import { Footer } from "@/components/footer"
import { imageRef, mediaSrc } from "@/lib/media"
import { cache } from "react"

// ISR: rendered once, served from cache, refreshed daily (and immediately on
// admin edits via revalidatePath). Previously `force-dynamic` made every visit
// wait on the DB.
export const revalidate = 86400 // 24 hours
export const dynamicParams = true // allow on-demand generation for newly published posts

// Pre-render published posts at build time. If the DB is unreachable during the
// build, fall back to on-demand generation on first request.
export async function generateStaticParams() {
  try {
    return await db.select({ slug: blogPosts.slug }).from(blogPosts).where(eq(blogPosts.published, true))
  } catch {
    return []
  }
}

interface PageProps {
  params: Promise<{ slug: string }>
}

// cache(): generateMetadata and the page share one DB query per render.
const getPost = cache(async (slug: string) => {
  try {
    const posts = await db
      .select({ ...getTableColumns(blogPosts), coverImage: imageRef(blogPosts.coverImage) })
      .from(blogPosts)
      .where(and(eq(blogPosts.slug, slug), eq(blogPosts.published, true)))
      .limit(1)
    
    return posts[0] || null
  } catch (error) {
    console.error("Failed to fetch post:", error)
    return null
  }
})

async function getRelatedPosts(currentSlug: string) {
  try {
    return await db
      .select({ ...getTableColumns(blogPosts), coverImage: imageRef(blogPosts.coverImage) })
      .from(blogPosts)
      .where(and(eq(blogPosts.published, true), ne(blogPosts.slug, currentSlug)))
      .orderBy(desc(blogPosts.createdAt))
      .limit(3)
  } catch (error) {
    console.error("Failed to fetch related posts:", error)
    return []
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  
  if (!post) {
    return { title: "Post Not Found", robots: { index: false, follow: true } }
  }

  const title = (post.metaTitle || post.title).trim()
  const image = post.coverImage && !post.coverImage.startsWith("data:") ? absoluteUrl(post.coverImage) : undefined

  return {
    title: brandTitle(title),
    description: post.metaDescription || post.excerpt,
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description: post.metaDescription || post.excerpt,
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      publishedTime: post.createdAt.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: ["DrillThru"],
      images: [image ? { url: image } : DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.metaDescription || post.excerpt,
      images: [image ?? DEFAULT_OG_IMAGE.url],
    },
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

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = await getRelatedPosts(slug)

  // Create JSON-LD structured data
  const postUrl = `${SITE_URL}/blog/${post.slug}`
  const heading = stripBrandSuffix(post.title)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: heading,
        description: post.metaDescription || post.excerpt,
        url: postUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        datePublished: post.createdAt.toISOString(),
        dateModified: post.updatedAt.toISOString(),
        inLanguage: "en",
        ...(post.coverImage && !post.coverImage.startsWith("data:") ? { image: absoluteUrl(post.coverImage) } : {}),
        author: { "@type": "Organization", name: "DrillThru", url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: heading, item: postUrl },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <Link href="/blog" className="group -my-2 flex items-center gap-2 py-2 text-muted-foreground transition-colors hover:text-foreground">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-sm">Back to Blog</span>
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo-96.webp" width={96} height={96} alt="" className="h-8 w-8 rounded-lg object-cover" />
              <span className="text-lg font-bold tracking-tight">DrillThru</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-6 py-16">
          {/* Article Header */}
          <header className="mb-12 text-center">
            {/* Meta */}
            <div className="mb-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.createdAt.toISOString()}>{formatDate(post.createdAt)}</time>
              </span>
              {formatDate(post.updatedAt) !== formatDate(post.createdAt) && (
                <span>
                  Updated <time dateTime={post.updatedAt.toISOString()}>{formatDate(post.updatedAt)}</time>
                </span>
              )}
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {estimateReadTime(post.content)}
              </span>
            </div>

            {/* Title */}
            <h1 className="mb-6 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              {heading}
            </h1>

            {/* Excerpt */}
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
              {post.excerpt}
            </p>
          </header>

          {/* Cover Image */}
          {post.coverImage && (
            <div className="mb-12 aspect-[2/1] overflow-hidden rounded-2xl bg-gradient-to-br from-secondary to-card">
              <img src={mediaSrc("post-cover", post.id, post.coverImage)!} alt={heading} fetchPriority="high" className="h-full w-full object-cover" />
            </div>
          )}

          {/* Article Content */}
          <article className="prose prose-invert mx-auto max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-2xl prose-h3:text-xl prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-[#84cc16] prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-code:text-[#84cc16] prose-pre:bg-card prose-pre:border prose-pre:border-border">
            {/* Newlines must be preserved: Markdown headings, lists and paragraphs depend on them. */}
            <Markdown components={{ h1: "h2" }}>{post.content}</Markdown>
          </article>

          {/* Share */}
          <div className="mt-12 flex items-center justify-center gap-4 border-t border-border pt-8">
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Share2 className="h-4 w-4" />
              Share this article
            </span>
            <div className="flex gap-2">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(heading)}&url=${encodeURIComponent(postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-secondary p-2 text-muted-foreground transition-colors hover:bg-[#84cc16] hover:text-white"
                aria-label="Share on X (Twitter)"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-secondary p-2 text-muted-foreground transition-colors hover:bg-[#84cc16] hover:text-white"
                aria-label="Share on Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(postUrl)}&title=${encodeURIComponent(heading)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-secondary p-2 text-muted-foreground transition-colors hover:bg-[#84cc16] hover:text-white"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </main>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="border-t border-border bg-secondary/30 py-16">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="mb-8 text-center text-2xl font-bold">More Articles</h2>
              <div className="grid gap-6 md:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    href={`/blog/${relatedPost.slug}`}
                    className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-[#84cc16]/50"
                  >
                    <h3 className="mb-2 font-semibold transition-colors group-hover:text-[#84cc16]">
                      {stripBrandSuffix(relatedPost.title)}
                    </h3>
                    <p className="line-clamp-2 text-sm text-muted-foreground">
                      {relatedPost.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        <Footer />
      </div>
    </>
  )
}
