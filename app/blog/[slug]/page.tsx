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
import { imageMime, imageRef, mediaFileName, mediaSrc } from "@/lib/media"
import { extractFaqs, postKeywords, wordCount } from "@/lib/blog-seo"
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
      .select({ ...getTableColumns(blogPosts), coverImage: imageRef(blogPosts.coverImage), coverMime: imageMime(blogPosts.coverImage) })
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

/** Cover image URL (with a descriptive file name), alt text and size for a post. */
function coverOf(post: { id: number; slug: string; title: string; coverImage: string | null; coverImageAlt: string | null; coverMime: string | null }) {
  if (!post.coverImage) return null
  const src = mediaSrc("post-cover", post.id, post.coverImage, mediaFileName(post.slug, post.coverMime))
  if (!src) return null
  return {
    src,
    url: absoluteUrl(src),
    alt: (post.coverImageAlt || stripBrandSuffix(post.title)).trim(),
    width: 1200,
    height: 630,
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  
  if (!post) {
    return { title: "Post Not Found", robots: { index: false, follow: true } }
  }

  const title = (post.metaTitle || post.title).trim()
  const description = post.metaDescription || post.excerpt
  const cover = coverOf(post)
  const ogImage = cover ? { url: cover.url, width: cover.width, height: cover.height, alt: cover.alt } : DEFAULT_OG_IMAGE
  const keywords = postKeywords(post.focusKeyword, post.secondaryKeywords)

  return {
    title: brandTitle(title),
    description,
    ...(keywords.length ? { keywords } : {}),
    authors: [{ name: "DrillThru", url: SITE_URL }],
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      siteName: "DrillThru",
      locale: "en_US",
      publishedTime: post.createdAt.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: ["DrillThru"],
      ...(keywords.length ? { tags: keywords } : {}),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: typeof ogImage.url === "string" ? ogImage.url : String(ogImage.url), alt: ogImage.alt }],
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

  // JSON-LD: BlogPosting + BreadcrumbList, plus FAQPage when the post has an FAQ section.
  const postUrl = `${SITE_URL}/blog/${post.slug}`
  const heading = stripBrandSuffix(post.title)
  const description = post.metaDescription || post.excerpt
  const cover = coverOf(post)
  const keywords = postKeywords(post.focusKeyword, post.secondaryKeywords)
  const faqs = extractFaqs(post.content)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: heading,
        description,
        url: postUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        datePublished: post.createdAt.toISOString(),
        dateModified: post.updatedAt.toISOString(),
        inLanguage: "en",
        wordCount: wordCount(post.content),
        ...(keywords.length ? { keywords: keywords.join(", ") } : {}),
        ...(post.focusKeyword ? { about: { "@type": "Thing", name: post.focusKeyword } } : {}),
        ...(cover
          ? {
              image: {
                "@type": "ImageObject",
                url: cover.url,
                width: cover.width,
                height: cover.height,
                caption: cover.alt,
              },
              thumbnailUrl: cover.url,
            }
          : {}),
        author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "DrillThru", url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#organization` },
        isPartOf: { "@type": "Blog", "@id": `${SITE_URL}/blog#blog`, name: "DrillThru Blog", url: `${SITE_URL}/blog` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: heading, item: postUrl },
        ],
      },
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${postUrl}#faq`,
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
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
              <span>
                By{" "}
                <Link href="/#about" className="hover:text-foreground">
                  DrillThru Team
                </Link>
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
          {cover && (
            <figure className="mb-12 aspect-[1200/630] overflow-hidden rounded-2xl bg-gradient-to-br from-secondary to-card">
              <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
            </figure>
          )}

          {/* Article Content */}
          <article className="card-solid prose prose-invert mx-auto max-w-none p-6 sm:p-10 prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-2xl prose-h3:text-xl prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-[#84cc16] prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-code:text-[#84cc16] prose-pre:bg-card prose-pre:border prose-pre:border-border">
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
