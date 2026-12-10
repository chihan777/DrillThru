/**
 * Server-safe HTML sanitizer for admin-authored rich content (service pages).
 *
 * Runs without a DOM so the content is present in the server-rendered HTML
 * (crawlers and AI bots that don't execute JavaScript can read it). It is a
 * strict allowlist: unknown tags are dropped (their text is kept), dangerous
 * containers are removed with their content, attributes are rebuilt from an
 * allowlist and URLs are restricted to safe protocols.
 */

const ALLOWED_TAGS = new Set([
  "h2", "h3", "h4", "h5", "h6", "p", "br", "hr",
  "strong", "b", "em", "i", "u", "s", "del", "ins", "mark", "sub", "sup",
  "ul", "ol", "li", "dl", "dt", "dd",
  "blockquote", "pre", "code", "kbd", "samp",
  "table", "thead", "tbody", "tfoot", "tr", "td", "th", "caption", "colgroup", "col",
  "div", "span", "section", "article", "aside", "header", "footer", "nav",
  "a", "img", "figure", "figcaption",
  "iframe",
  "details", "summary",
])

const VOID_TAGS = new Set(["br", "hr", "img", "col"])

// Removed together with everything inside them.
const DROP_WITH_CONTENT = new Set(["script", "style", "noscript", "template", "object", "embed", "svg", "math", "form", "textarea", "select", "button"])

const ALLOWED_ATTRS = new Set([
  "class", "id", "style", "title", "alt", "src", "href", "target", "rel",
  "width", "height", "colspan", "rowspan", "scope", "align", "start", "type",
  "loading", "allowfullscreen", "frameborder",
])

const SAFE_URL = /^(https?:|mailto:|tel:|\/|#|\.{0,2}\/)/i
const SAFE_IMG_URL = /^(https?:|\/|data:image\/(png|jpe?g|gif|webp|avif);base64,)/i
const SAFE_IFRAME_HOST = /^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com|player\.vimeo\.com|google\.com\/maps|maps\.google\.com)\//i

function escapeAttr(value: string) {
  return value.replace(/&(?!(#\d+|#x[\da-f]+|[a-z]+);)/gi, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function escapeText(text: string) {
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function decodeForCheck(value: string) {
  return value
    .replace(/&#x([\da-f]+);?/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&#(\d+);?/g, (_, d) => String.fromCharCode(parseInt(d, 10)))
    .replace(/[\u0000- ]+/g, "")
}

function sanitizeAttributes(tag: string, raw: string) {
  const out: string[] = []
  const attrRe = /([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
  let m: RegExpExecArray | null
  while ((m = attrRe.exec(raw))) {
    const name = m[1].toLowerCase()
    const value = m[2] ?? m[3] ?? m[4] ?? ""
    if (name.startsWith("on")) continue
    if (!ALLOWED_ATTRS.has(name) && !name.startsWith("data-")) continue

    if (name === "href") {
      if (!SAFE_URL.test(decodeForCheck(value))) continue
    } else if (name === "src") {
      const check = decodeForCheck(value)
      if (tag === "iframe" ? !SAFE_IFRAME_HOST.test(check) : !SAFE_IMG_URL.test(check)) continue
    } else if (name === "style") {
      if (/expression\s*\(|javascript:|url\s*\(/i.test(decodeForCheck(value))) continue
    }
    out.push(m[2] === undefined && m[3] === undefined && m[4] === undefined ? name : `${name}="${escapeAttr(value)}"`)
  }
  return out.length ? " " + out.join(" ") : ""
}

/** Remove leftover Markdown syntax that was pasted into rich-text (e.g. "## Heading", "**bold**"). */
function stripMarkdownArtifacts(text: string) {
  return text
    .replace(/(^|\n)(#{1,6})\s+/g, "$1")
    .replace(/(^|\n)(?:\*|\-|—|\+)\s+/g, "$1")
    .replace(/(^|\n)>\s+/g, "$1")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/~~(.*?)~~/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
}

export function sanitizeHtml(html: string): string {
  const tokens = html.split(/(<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>)/g)
  const out: string[] = []
  let dropDepth = 0
  let dropTag = ""

  for (const token of tokens) {
    if (!token) continue
    if (token.startsWith("<!--")) continue

    const tagMatch = /^<(\/?)([a-zA-Z][a-zA-Z0-9]*)([\s\S]*?)(\/?)>$/.exec(token)
    if (!tagMatch) {
      if (dropDepth === 0) out.push(escapeText(stripMarkdownArtifacts(token)))
      continue
    }

    const closing = tagMatch[1] === "/"
    let tag = tagMatch[2].toLowerCase()

    if (dropDepth > 0) {
      if (tag === dropTag) dropDepth += closing ? -1 : 1
      continue
    }
    if (DROP_WITH_CONTENT.has(tag)) {
      if (!closing && tagMatch[4] !== "/") {
        dropDepth = 1
        dropTag = tag
      }
      continue
    }

    // The page already has an <h1>; demote any in the content to keep one per page.
    if (tag === "h1") tag = "h2"
    if (!ALLOWED_TAGS.has(tag)) continue

    if (closing) {
      if (!VOID_TAGS.has(tag)) out.push(`</${tag}>`)
      continue
    }
    const attrs = sanitizeAttributes(tag, tagMatch[3])
    out.push(`<${tag}${attrs}>`)
  }

  return out.join("")
}
