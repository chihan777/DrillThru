import { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

// AI search / answer-engine crawlers we explicitly welcome (GEO). A named group
// replaces the "*" group for that bot, so it must repeat the same disallows.
const AI_SEARCH_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api"] },
      { userAgent: AI_SEARCH_BOTS, allow: "/", disallow: ["/api"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
