import { sanitizeHtml } from "@/lib/sanitize-html"

interface Props {
  html: string
  className?: string
}

/**
 * Renders admin-authored rich HTML. Sanitized on the server so the content is
 * part of the initial HTML response (previously it was only injected client-side
 * in useEffect, leaving crawlers with an empty article).
 */
export function SanitizedHTML({ html, className = "" }: Props) {
  // Strip nofollow from rel attributes so internal/editorial links pass equity.
  const clean = sanitizeHtml(html)
    .replace(/rel="([^"]*)"/gi, (_, rel: string) => {
      const kept = rel.split(/\s+/).filter((r) => r && r.toLowerCase() !== "nofollow").join(" ")
      return kept ? `rel="${kept}"` : ""
    })

  return (
    <div
      className={`prose prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-2xl prose-h2:md:text-3xl prose-h3:text-xl prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-[#84cc16] prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-code:text-[#84cc16] prose-pre:bg-card prose-pre:border prose-pre:border-border ${className}`}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  )
}
