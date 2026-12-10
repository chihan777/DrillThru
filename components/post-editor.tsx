"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  Save,
  Send,
  Eye,
  EyeOff,
  Search,
  AlertCircle,
  CheckCircle2,
  Info,
  Type,
  FileText,
  Globe,
  Sparkles,
  Loader2,
  ImagePlus,
  Trash2,
  Link2,
} from "lucide-react"
import { createPost, updatePost } from "@/app/actions/blog"

function generateSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
}

interface Post {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage?: string | null
  coverImageAlt?: string | null
  focusKeyword?: string | null
  secondaryKeywords?: string | null
  metaTitle: string | null
  metaDescription: string | null
  published: boolean
}

const COVER_WIDTH = 1200
const COVER_HEIGHT = 630

/**
 * Crops/resizes an uploaded image to the 1200×630 social-share size and encodes
 * it as WebP, keeping the stored data small (usually well under 150 KB).
 */
async function toCoverWebp(file: File): Promise<string> {
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = () => reject(new Error("Could not read that image."))
      el.src = url
    })
    const canvas = document.createElement("canvas")
    canvas.width = COVER_WIDTH
    canvas.height = COVER_HEIGHT
    const ctx = canvas.getContext("2d")!
    const scale = Math.max(COVER_WIDTH / img.width, COVER_HEIGHT / img.height)
    const w = img.width * scale
    const h = img.height * scale
    ctx.drawImage(img, (COVER_WIDTH - w) / 2, (COVER_HEIGHT - h) / 2, w, h)
    let quality = 0.82
    let data = canvas.toDataURL("image/webp", quality)
    // Keep the file under ~180 KB.
    while (data.length * 0.75 > 180_000 && quality > 0.4) {
      quality -= 0.1
      data = canvas.toDataURL("image/webp", quality)
    }
    return data
  } finally {
    URL.revokeObjectURL(url)
  }
}

interface PostEditorProps {
  post?: Post
}

interface SEOAnalysis {
  titleLength: number
  descLength: number
  hasTitle: boolean
  hasDesc: boolean
  hasContent: boolean
  contentWords: number
  score: number
  suggestions: string[]
}

function analyzeSEO(data: {
  title: string
  metaTitle: string
  metaDesc: string
  content: string
  focusKeyword: string
  slug: string
  hasCover: boolean
  coverAlt: string
}): SEOAnalysis {
  const titleLength = data.metaTitle.length
  const descLength = data.metaDesc.length
  const contentWords = data.content
    .split(/\s+/)
    .filter((w) => w.length > 0).length

  const suggestions: string[] = []
  let score = 0

  // Title analysis
  if (!data.title) {
    suggestions.push("Add a post title")
  } else {
    score += 15
  }
  if (titleLength > 0 && titleLength < 30) {
    suggestions.push("Meta title is too short (aim for 50-60 characters)")
  } else if (titleLength > 60) {
    suggestions.push("Meta title may be truncated in search results (>60 chars)")
  } else if (titleLength >= 30) {
    score += 15
  }

  // Description analysis
  if (!data.metaDesc) {
    suggestions.push("Add a meta description for search engines")
  } else {
    score += 15
  }
  if (descLength > 0 && descLength < 70) {
    suggestions.push("Meta description is too short (aim for 120-160 characters)")
  } else if (descLength > 160) {
    suggestions.push("Meta description may be truncated (>160 chars)")
  } else if (descLength >= 70) {
    score += 15
  }

  // Content analysis
  if (!data.content) {
    suggestions.push("Add post content")
  } else {
    score += 15
  }
  if (contentWords < 300 && data.content) {
    suggestions.push("Content is thin — aim for at least 300 words for better SEO")
  } else if (contentWords >= 300) {
    score += 15
  }

  // Focus keyword placement
  const kw = data.focusKeyword.trim().toLowerCase()
  if (!kw) {
    suggestions.push("Set a focus keyword")
  } else {
    const firstParagraph = data.content.split(/\n\s*\n/)[0]?.toLowerCase() ?? ""
    if (data.metaTitle.toLowerCase().includes(kw) || data.title.toLowerCase().includes(kw)) score += 4
    else suggestions.push("Use the focus keyword in the title or meta title")
    if (data.metaDesc.toLowerCase().includes(kw)) score += 2
    else suggestions.push("Use the focus keyword in the meta description")
    if (firstParagraph.includes(kw)) score += 2
    else suggestions.push("Mention the focus keyword in the first paragraph")
  }
  if (!data.hasCover) suggestions.push("Add a cover image (1200×630)")
  else if (!data.coverAlt.trim()) suggestions.push("Add alt text to the cover image")
  else score += 2
  if (!/^#{2}\s/m.test(data.content)) suggestions.push("Structure the content with ## subheadings")
  if (/^#\s/m.test(data.content)) suggestions.push("Don't use a single # heading in the content — the title is the H1")

  return {
    titleLength,
    descLength,
    hasTitle: !!data.title,
    hasDesc: !!data.metaDesc,
    hasContent: !!data.content,
    contentWords,
    score: Math.min(score, 100),
    suggestions,
  }
}

export function PostEditor({ post }: PostEditorProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [showSEO, setShowSEO] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const [title, setTitle] = useState(post?.title ?? "")
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "")
  const [content, setContent] = useState(post?.content ?? "")
  const [metaTitle, setMetaTitle] = useState(post?.metaTitle ?? "")
  const [metaDescription, setMetaDescription] = useState(post?.metaDescription ?? "")
  const [published, setPublished] = useState(post?.published ?? false)
  const [slug, setSlug] = useState(post?.slug ?? "")
  const [slugEdited, setSlugEdited] = useState(!!post)
  const [coverImage, setCoverImage] = useState(post?.coverImage ?? "")
  const [coverChanged, setCoverChanged] = useState(false)
  const [coverBusy, setCoverBusy] = useState(false)
  const [coverImageAlt, setCoverImageAlt] = useState(post?.coverImageAlt ?? "")
  const [focusKeyword, setFocusKeyword] = useState(post?.focusKeyword ?? "")
  const [secondaryKeywords, setSecondaryKeywords] = useState(post?.secondaryKeywords ?? "")

  // New posts: the slug follows the title until it is edited by hand.
  useEffect(() => {
    if (!slugEdited) setSlug(generateSlug(title))
  }, [title, slugEdited])

  const seo = analyzeSEO({
    title,
    metaTitle,
    metaDesc: metaDescription,
    content,
    focusKeyword,
    slug,
    hasCover: !!coverImage,
    coverAlt: coverImageAlt,
  })

  const handleCoverFile = async (file: File | undefined) => {
    if (!file) return
    setCoverBusy(true)
    setError("")
    try {
      setCoverImage(await toCoverWebp(file))
      setCoverChanged(true)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not process that image.")
    } finally {
      setCoverBusy(false)
    }
  }

  // Auto-generate meta title from title if empty
  useEffect(() => {
    if (!metaTitle && title) {
      setMetaTitle(title)
    }
  }, [title, metaTitle])

  // Auto-generate meta description from excerpt if empty
  useEffect(() => {
    if (!metaDescription && excerpt) {
      setMetaDescription(excerpt)
    }
  }, [excerpt, metaDescription])

  const handleSubmit = useCallback(
    async (publish: boolean) => {
      setIsSubmitting(true)
      setError("")
      setSuccess("")

      if (!title.trim() || !excerpt.trim() || !content.trim()) {
        setError("Please fill in all required fields.")
        setIsSubmitting(false)
        return
      }

      const formData = new FormData()
      formData.append("title", title)
      formData.append("excerpt", excerpt)
      formData.append("content", content)
      formData.append("metaTitle", metaTitle || title)
      formData.append("metaDescription", metaDescription || excerpt)
      formData.append("slug", generateSlug(slug || title))
      formData.append("published", String(publish))
      formData.append("coverImageAlt", coverImageAlt)
      formData.append("focusKeyword", focusKeyword)
      formData.append("secondaryKeywords", secondaryKeywords)
      // Only send the image when it changed, so saves stay small.
      if (coverChanged) formData.append("coverImage", coverImage)

      try {
        const result = post
          ? await updatePost(post.id, formData)
          : await createPost(formData)

        if (result.success) {
          setSuccess(
            publish
              ? "Post published successfully!"
              : post
                ? "Post updated!"
                : "Draft saved!"
          )
          setCoverChanged(false)
          if (!post && "id" in result && result.id) {
            router.push(`/dipendra/posts/${result.id}`)
          } else {
            router.refresh()
          }
        } else {
          setError(result.error || "Something went wrong.")
        }
      } catch {
        setError("Failed to save post. Please try again.")
      } finally {
        setIsSubmitting(false)
      }
    },
    [title, excerpt, content, metaTitle, metaDescription, slug, coverImage, coverChanged, coverImageAlt, focusKeyword, secondaryKeywords, post, router]
  )

  return (
    <div className="admin-gradient-bg">
      {/* Decorative Orbs */}
      <div className="admin-green-orb left-0 top-0 h-[400px] w-[400px]" />
      <div className="admin-green-orb -bottom-20 -right-20 h-[300px] w-[300px]" />

      <div className="relative z-10">
        {/* Toolbar */}
        <div className="admin-card sticky top-4 z-30 mx-auto mb-6 max-w-5xl p-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSEO(!showSEO)}
                className={`admin-btn-outline flex items-center gap-1.5 px-3 py-1.5 text-sm ${
                  showSEO ? "!border-[#84cc16] !bg-[#84cc16]/10" : ""
                }`}
              >
                <Search className="h-4 w-4" />
                SEO
              </button>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className={`admin-btn-outline flex items-center gap-1.5 px-3 py-1.5 text-sm ${
                  showPreview ? "!border-[#84cc16] !bg-[#84cc16]/10" : ""
                }`}
              >
                <Eye className="h-4 w-4" />
                Preview
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSubmit(false)}
                disabled={isSubmitting}
                className="admin-btn-outline flex items-center gap-1.5 px-4 py-2 text-sm disabled:opacity-50"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Save Draft
              </button>
              <button
                onClick={() => handleSubmit(true)}
                disabled={isSubmitting}
                className="admin-btn-primary flex items-center gap-1.5 px-4 py-2 text-sm disabled:opacity-50"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {post ? "Update & Publish" : "Publish"}
              </button>
            </div>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="admin-card mx-auto mb-4 max-w-5xl border-red-200 bg-red-50 p-4">
            <div className="flex items-center gap-2 text-sm text-red-700">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          </div>
        )}
        {success && (
          <div className="admin-card mx-auto mb-4 max-w-5xl border-green-200 bg-green-50 p-4">
            <div className="flex items-center gap-2 text-sm text-green-700">
              <CheckCircle2 className="h-4 w-4" />
              {success}
            </div>
          </div>
        )}

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_320px]">
          {/* Main Editor */}
          <div className="space-y-6">
            {/* Title */}
            <div className="admin-card p-6">
              <label className="admin-label mb-2 block">
                Post Title <span className="text-red-500">*</span>
              </label>
              <input
                className="admin-input text-xl font-semibold"
                placeholder="Enter an engaging title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <p className="admin-muted mt-1.5 text-xs">
                {title.length}/100 characters
              </p>
            </div>

            {/* Content */}
            <div className="admin-card p-6">
              <label className="admin-label mb-2 block">
                Content <span className="text-red-500">*</span>
              </label>
              <textarea
                className="admin-textarea"
                placeholder="Write your post content here... Use markdown-style paragraphs separated by blank lines."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={16}
              />
              <div className="admin-muted mt-1.5 flex items-center justify-between text-xs">
                <span>{seo.contentWords} words</span>
                <span>~{Math.ceil(seo.contentWords / 200)} min read</span>
              </div>
            </div>

            {/* Excerpt */}
            <div className="admin-card p-6">
              <label className="admin-label mb-2 block">
                Excerpt / Summary <span className="text-red-500">*</span>
              </label>
              <textarea
                className="admin-textarea !min-h-[5rem]"
                placeholder="A brief summary of your post..."
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows={4}
              />
              <p className="admin-muted mt-1.5 text-xs">
                {excerpt.length}/300 characters — shown on blog listing
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publish */}
            <div className="admin-card p-5">
              <h3 className="admin-heading mb-3 flex items-center gap-2 text-base">
                <Globe className="h-4 w-4 text-[#84cc16]" />
                Publish Settings
              </h3>
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#e2edcf] bg-white/60 p-3 transition-colors hover:bg-[#84cc16]/5">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 accent-[#84cc16]"
                />
                <div>
                  <p className="text-sm font-medium text-[#1a2e0a]">
                    Publish immediately
                  </p>
                  <p className="text-xs text-[#6b7f5e]">
                    {published
                      ? "Post will be visible on the blog"
                      : "Save as draft — not visible on blog"}
                  </p>
                </div>
              </label>
            </div>

            {/* Cover image */}
            <div className="admin-card p-5">
              <h3 className="admin-heading mb-3 flex items-center gap-2 text-base">
                <ImagePlus className="h-4 w-4 text-[#84cc16]" />
                Cover Image
              </h3>
              {coverImage ? (
                <img
                  src={coverImage.startsWith("data:") || coverImage.startsWith("http") || coverImage.startsWith("/") ? coverImage : `/${coverImage}`}
                  alt={coverImageAlt || "Cover preview"}
                  className="mb-3 aspect-[1200/630] w-full rounded-lg border border-[#e2edcf] object-cover"
                />
              ) : (
                <p className="admin-muted mb-3 text-xs">No cover yet. Used on the blog card, at the top of the post and when shared on social media.</p>
              )}
              <div className="mb-3 flex gap-2">
                <label className="admin-btn-outline flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-sm">
                  {coverBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
                  {coverImage ? "Change" : "Upload"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/avif"
                    className="hidden"
                    onChange={(e) => {
                      handleCoverFile(e.target.files?.[0])
                      e.target.value = ""
                    }}
                  />
                </label>
                {coverImage && (
                  <button
                    type="button"
                    onClick={() => {
                      setCoverImage("")
                      setCoverChanged(true)
                    }}
                    className="admin-btn-outline flex items-center gap-1.5 px-3 py-1.5 text-sm"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                )}
              </div>
              <p className="admin-muted mb-3 text-xs">Auto-cropped to 1200×630 and saved as WebP.</p>
              <label className="admin-label mb-1.5 block">Alt text</label>
              <textarea
                className="admin-textarea !min-h-[3.5rem]"
                placeholder="Describe the image, naturally including the focus keyword"
                value={coverImageAlt}
                onChange={(e) => setCoverImageAlt(e.target.value)}
                rows={2}
              />
              <p className="admin-muted mt-1 text-xs">{coverImageAlt.length}/125 characters</p>
            </div>

            {/* URL & keywords */}
            <div className="admin-card p-5">
              <h3 className="admin-heading mb-3 flex items-center gap-2 text-base">
                <Link2 className="h-4 w-4 text-[#84cc16]" />
                URL & Keywords
              </h3>
              <label className="admin-label mb-1.5 block">URL slug</label>
              <input
                className="admin-input mb-1.5"
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true)
                  setSlug(e.target.value)
                }}
                onBlur={() => setSlug(generateSlug(slug || title))}
              />
              <p className="admin-muted mb-4 break-all text-xs">
                /blog/{generateSlug(slug || title) || "your-post-slug"}
                {post && post.published && generateSlug(slug) !== post.slug && (
                  <span className="block text-amber-600">Changing the URL of a published post breaks existing links and rankings.</span>
                )}
              </p>
              <label className="admin-label mb-1.5 block">Focus keyword</label>
              <input
                className="admin-input mb-4"
                placeholder="e.g. seo cost in nepal"
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
              />
              <label className="admin-label mb-1.5 block">Secondary keywords</label>
              <textarea
                className="admin-textarea !min-h-[3.5rem]"
                placeholder="Comma-separated"
                value={secondaryKeywords}
                onChange={(e) => setSecondaryKeywords(e.target.value)}
                rows={3}
              />
            </div>

            {/* SEO Panel */}
            {showSEO && (
              <div className="admin-card p-5">
                <h3 className="admin-heading mb-3 flex items-center gap-2 text-base">
                  <Search className="h-4 w-4 text-[#84cc16]" />
                  SEO Optimization
                </h3>

                {/* SEO Score */}
                <div className="mb-4 flex items-center gap-4 rounded-lg border border-[#e2edcf] bg-white/60 p-3">
                  <div
                    className={`admin-seo-score-ring ${
                      seo.score >= 70
                        ? "good"
                        : seo.score >= 40
                          ? "ok"
                          : "bad"
                    }`}
                  >
                    {seo.score}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a2e0a]">
                      SEO Score
                    </p>
                    <p className="text-xs text-[#6b7f5e]">
                      {seo.score >= 70
                        ? "Great!"
                        : seo.score >= 40
                          ? "Needs work"
                          : "Incomplete"}
                    </p>
                  </div>
                </div>

                {/* Meta Title */}
                <label className="admin-label mb-1.5 block">Meta Title</label>
                <input
                  className="admin-input mb-1.5"
                  placeholder="SEO title for search engines"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                />
                <p className="admin-muted mb-4 text-xs">
                  {metaTitle.length}/60 —{" "}
                  {metaTitle.length > 60
                    ? "⚠️ May be truncated"
                    : metaTitle.length >= 30
                      ? "✓ Good length"
                      : "Too short"}
                </p>

                {/* Meta Description */}
                <label className="admin-label mb-1.5 block">
                  Meta Description
                </label>
                <textarea
                  className="admin-textarea !min-h-[4rem]"
                  placeholder="Brief description for search results"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  rows={3}
                />
                <p className="admin-muted mb-4 text-xs">
                  {metaDescription.length}/160 —{" "}
                  {metaDescription.length > 160
                    ? "⚠️ May be truncated"
                    : metaDescription.length >= 120
                      ? "✓ Good length"
                      : "Too short"}
                </p>

                {/* Suggestions */}
                {seo.suggestions.length > 0 && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                      <Info className="h-3.5 w-3.5" />
                      SEO Suggestions
                    </div>
                    <ul className="space-y-1">
                      {seo.suggestions.map((s, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-1.5 text-xs text-amber-600"
                        >
                          <span className="mt-0.5">•</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Google Preview */}
            {showPreview && (
              <div className="admin-card p-5">
                <h3 className="admin-heading mb-3 flex items-center gap-2 text-base">
                  <Eye className="h-4 w-4 text-[#84cc16]" />
                  Google Search Preview
                </h3>
                <div className="rounded-lg border border-[#e2edcf] bg-white p-3">
                  <p className="truncate text-sm text-[#1a0dab]">
                    {metaTitle || title || "Page Title"}
                  </p>
                  <p className="truncate text-xs text-green-700">
                    www.drillthru.tech/blog/{generateSlug(slug || title) || "your-post-slug"}
                  </p>
                  <p className="line-clamp-2 text-xs text-[#4d5156]">
                    {metaDescription ||
                      excerpt ||
                      "Your meta description will appear here..."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
