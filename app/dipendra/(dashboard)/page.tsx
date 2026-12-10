import Link from "next/link"
import { db } from "@/lib/db"
import { blogPosts } from "@/lib/db/schema"
import { desc } from "drizzle-orm"
import { Plus, FileText, Eye, EyeOff, Calendar, Sparkles, TrendingUp } from "lucide-react"
import { AdminPostActions } from "@/components/admin-post-actions"

export const metadata = {
  title: "Admin Dashboard | DrillThru",
  description: "Manage your blog posts",
}

// All admins share the blog, so list every post (not just the signed-in user's).
async function getAllPosts() {
  try {
    return await db
      .select()
      .from(blogPosts)
      .orderBy(desc(blogPosts.createdAt))
  } catch (error) {
    console.error("Failed to fetch posts:", error)
    return []
  }
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date)
}

export default async function AdminDashboard() {
  const { getUserFromSession } = await import("@/lib/auth-helpers")
  const user = await getUserFromSession()
  if (!user) return null

  const posts = await getAllPosts()
  const publishedCount = posts.filter((p) => p.published).length
  const draftCount = posts.filter((p) => !p.published).length

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#84cc16]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#65a30d]">Admin</span>
          </div>
          <h1 className="admin-heading text-2xl sm:text-3xl">Dashboard</h1>
          <p className="admin-muted mt-1">Manage your blog posts and SEO performance</p>
        </div>
        <Link href="/dipendra/posts/new" className="admin-btn-primary flex w-fit items-center gap-2 px-5 py-2.5 text-sm">
          <Plus className="h-4 w-4" />
          New Post
        </Link>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="admin-stat-card">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#84cc16]/10">
              <FileText className="h-6 w-6 text-[#65a30d]" />
            </div>
            <div>
              <p className="text-3xl font-bold text-[#1a2e0a]">{posts.length}</p>
              <p className="text-sm text-[#6b7f5e]">Total Posts</p>
            </div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
              <Eye className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-[#1a2e0a]">{publishedCount}</p>
              <p className="text-sm text-[#6b7f5e]">Published</p>
            </div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
              <EyeOff className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-[#1a2e0a]">{draftCount}</p>
              <p className="text-sm text-[#6b7f5e]">Drafts</p>
            </div>
          </div>
        </div>
      </div>

      <div className="admin-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#e2edcf] px-6 py-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#84cc16]" />
            <h2 className="font-semibold text-[#1a2e0a]">All Posts</h2>
          </div>
          <span className="admin-green-badge">{posts.length} total</span>
        </div>
        {posts.length === 0 ? (
          <div className="p-14 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#84cc16]/10">
              <FileText className="h-8 w-8 text-[#84cc16]" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-[#1a2e0a]">No posts yet</h3>
            <p className="mb-6 text-sm text-[#6b7f5e]">Create your first blog post to get started</p>
            <Link href="/dipendra/posts/new" className="admin-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm">
              <Plus className="h-4 w-4" />
              Create Post
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[#e2edcf]">
            {posts.map((post) => (
              <div key={post.id} className="flex items-start justify-between gap-3 px-4 py-4 transition-colors hover:bg-[#84cc16]/[0.04] sm:px-6">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <h3 className="font-medium text-[#1a2e0a] break-words">{post.title}</h3>
                    {post.published ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        Draft
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6b7f5e]">
                    <span className="flex shrink-0 items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.createdAt)}
                    </span>
                    <span className="max-w-full break-all rounded bg-[#84cc16]/8 px-2 py-0.5 font-mono text-[#65a30d]">
                      /blog/{post.slug}
                    </span>
                  </div>
                </div>
                <div className="shrink-0">
                  <AdminPostActions post={post} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
