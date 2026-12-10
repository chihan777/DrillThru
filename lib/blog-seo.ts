/** Helpers that turn a post's Markdown and keyword fields into SEO/GEO data. */

/** Plain text from a Markdown snippet: drops links, emphasis, code and list markers. */
export function markdownToText(md: string) {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(\*|_)(.+?)\1/g, "$2")
    .replace(/^\s{0,3}(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/^\s{0,3}>\s?/gm, "")
    .replace(/\s+/g, " ")
    .trim()
}

/**
 * Question/answer pairs from the post's "Frequently asked questions" section:
 * every `###` heading under an `## … FAQ / Frequently asked questions` heading is
 * a question, and the text up to the next heading is its answer.
 */
export function extractFaqs(md: string): { question: string; answer: string }[] {
  const lines = md.split(/\r?\n/)
  const faqs: { question: string; answer: string }[] = []
  let inFaq = false
  let current: { question: string; body: string[] } | null = null
  const flush = () => {
    if (current) {
      const answer = markdownToText(current.body.join("\n"))
      if (answer) faqs.push({ question: markdownToText(current.question), answer })
    }
    current = null
  }
  for (const line of lines) {
    const h2 = /^##\s+(.+)$/.exec(line)
    if (h2) {
      flush()
      inFaq = /frequently asked|faq/i.test(h2[1])
      continue
    }
    if (!inFaq) continue
    const h3 = /^###\s+(.+)$/.exec(line)
    if (h3) {
      flush()
      current = { question: h3[1].trim(), body: [] }
    } else if (current) {
      current.body.push(line)
    }
  }
  flush()
  return faqs
}

/** Focus keyword first, then secondary keywords, de-duplicated. */
export function postKeywords(focus: string | null | undefined, secondary: string | null | undefined) {
  const all = [focus, ...(secondary || "").split(",")].map((k) => (k || "").trim()).filter(Boolean)
  return [...new Set(all.map((k) => k.toLowerCase()))]
}

export function wordCount(md: string) {
  return markdownToText(md).split(/\s+/).filter(Boolean).length
}
