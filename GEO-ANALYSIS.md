# DrillThru — GEO / AI-Search & Growth Analysis (Dec 10, 2026)

> Google's position (Search Central, AI optimization guide, May–June 2026): optimizing for AI Overviews / AI Mode **is SEO**. There is no separate trick. Everything below is SEO fundamentals applied to AI answer surfaces.

## 1. GEO Readiness Score: **58 / 100** (before the Dec 10 code fixes: ~35)

| Criterion | Weight | Score | Notes |
|---|---|---|---|
| Citability | 25% | 12/25 | Service pages mostly start with sales copy and lack definition-style answers. 4 rewrites (pending DB script) fix this for Web Design, SEO, Brand and Google Ads. |
| Structural readability | 20% | 14/20 | Headings now render correctly. The SEO, Brand and Google Ads pages still lack H2s until the script runs. |
| Multi-modal | 15% | 4/15 | No images in service content, no video, no tools or calculators. |
| Authority & brand | 20% | 8/20 | One blog post. No author bylines. Little off-site brand presence (see §5). Pages last updated June 2026, which is a stale signal. |
| Technical accessibility | 20% | 20/20 | All content is now server-rendered. AI crawlers are explicitly allowed. Sitemap, canonicals and JSON-LD are valid. |

## 2. Platform breakdown

| Platform | Score | What drives it for DrillThru |
|---|---|---|
| Google AI Overviews | 50 | Cites pages that already rank top-10. You need rankings first: content depth plus links. |
| Google AI Mode | 45 | Uses a broader source pool, and freshness and entity authority matter more. Update pages regularly. |
| ChatGPT search | 35 | Leans on Wikipedia and Reddit and on Bing's index. Brand mentions matter. Submit the site to Bing Webmaster Tools. |
| Perplexity | 35 | Leans on Reddit and community discussion. Answer real questions there as DrillThru. |

## 3. AI crawler access (`/robots.txt`), fixed

Explicitly allowed: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot. Only `/api` is disallowed. Admin paths are intentionally not listed; they're protected by a 404 plus an `X-Robots-Tag` header.

## 4. llms.txt

Present at `/llms.txt`. URLs were corrected to the live slugs. **Google ignores it**, so it is neither a ranking nor a citation lever. Keep it for other AI tools; no further work needed.

## 5. Brand mention analysis (the biggest gap)

Brand mentions correlate roughly 3× more strongly with AI citations than backlinks (Ahrefs, 75k brands).

| Platform | Status | Action |
|---|---|---|
| Google Business Profile | Unknown | **Create or verify it** with the exact NAP: Hamro Sangam Samaj, Lalitpur, +977 9840814142. This is the #1 local ranking factor. |
| LinkedIn company page | Linked as `/company/drillthru`; unverified | Verify it exists and post monthly. Team profiles are now linked in schema as `employee`. |
| Facebook | `/wedrillthru` | Keep active. Make sure the name, address and phone match exactly. |
| YouTube | None | Highest correlation with AI citations (~0.74). Even 5–10 short "how we did X" videos help. |
| Reddit / Quora | None | Answer r/Nepal, r/Kathmandu and small-business questions honestly, without spam links. |
| Wikipedia / Wikidata | None | Not realistic yet (needs independent press coverage). Revisit after PR. |
| Twitter/X, Instagram | Linked; unverified | Verify the accounts exist, or blank them in admin settings. |

## 6. Passage-level citability

Each rewritten service page now opens with a **self-contained 40–60-word answer** ("X is… DrillThru is a … in Nepal that…") and has question-style H2s ("What does a web design company do?", "Why does SEO matter for businesses in Nepal?"). Do the same for Digital Marketing, Meta Ads, Growth and Website Performance. Aim for 134–167-word answer blocks under each question heading.

## 7. Server-side rendering check, fixed

- Service HTML bodies used to be injected client-side only, so they were invisible to AI crawlers. They are now SSR.
- Markdown headings now render (they were collapsed into raw `##` text).
- The hero and sections use framer-motion entrance animations. The text is in the HTML (just animated in), so crawlers can read it.

## 8. Top 5 highest-impact changes

1. **Run `scripts/apply-content-fixes.cjs`.** It rewrites the 4 broken service pages, shortens the SEO titles, adds Google Ads FAQs and fixes the typos. It also refreshes the "Last updated" dates.
2. **Publish 2–4 useful articles per month** (see §11). One blog post can't rank for much; this is what moves you from dozens of keywords toward hundreds.
3. **Google Business Profile, plus 20–30 consistent local citations** (see §12).
4. **Real case studies.** Turn the 4 portfolio projects into `/work/<project>` pages with the problem, what you did, the outcome (with numbers the client approves), screenshots and a client quote.
5. **Remove or verify the fabricated-looking testimonials** (Bhatbhateni, Foodmandu, etc.). Fake reviews destroy E-E-A-T and carry legal risk. Replace them with real Google reviews.

## 9. Schema status

| Page | Schema now |
|---|---|
| All | ProfessionalService (real NAP, sameAs, employee Persons, OfferCatalog) and WebSite |
| `/services/*` | Service, WebPage (datePublished/dateModified), BreadcrumbList, FAQPage when the page has visible FAQs |
| `/blog/*` | BlogPosting and BreadcrumbList |

Next steps:
- Add `Person` authors on blog posts once posts carry a named author.
- Add `Review` only for real, attributable reviews.
- Never add self-awarded `aggregateRating`. It was removed.

## 10. Content reformatting suggestions

- **Digital Marketing / Meta Ads / Website Performance:** the first sentence should define the service, and unsourced stats should go ("15 million active users", "1-second delay = 7%"). Cite a source, e.g. DataReportal Nepal 2026, or remove them.
- **Growth page:** remove the `leml.ist` outbound link or mark it `sponsored`.
- **Homepage hero stats** (50+ projects, 98% satisfaction, 3x ROI) need to be provable, or softened.

## 11. Realistic plan for "rank for 1000+ keywords"

Nobody can guarantee rankings, and anyone who promises a number is guessing. Keyword count grows with **useful pages × authority**. Each strong page typically ranks for 20–100 related long-tail queries. A realistic path:

| Phase | Content | Expected keyword footprint* |
|---|---|---|
| Now | 8 service pages, 1 post | ~30–80 keywords |
| +3 months | Fix services, add 8–12 articles and 4 case studies | ~150–300 |
| +6–9 months | Add 25–35 articles in topic clusters, industry pages and a few free tools | ~500–1,000+ |

\*Ranked anywhere in the top 100. Top-10 positions need backlinks and time.

**Topic clusters (hub = service page, spokes = blog posts linking back):**
- Web design: website cost in Nepal (2027 guide), WordPress vs Next.js, e-commerce with eSewa and Khalti, website checklists for clinics, schools and hotels.
- SEO: local SEO guide for Kathmandu businesses, Google Business Profile guide, SEO cost in Nepal, how long SEO takes.
- Ads: Google Ads cost in Nepal, Meta Ads vs Google Ads for Nepali SMEs, how to track WhatsApp leads.
- Industry pages: "web design for consultancies / hotels / clinics / trekking companies in Nepal". Only write these if each has genuinely different content; no copy-paste location or industry spam.
- Free tools are linkable assets and good for AI citations: website cost calculator, meta-tag checker, ad budget calculator.

## 12. Backlinks, done properly

Code can't create backlinks, and buying links or joining link schemes gets sites penalised. Safe sources that work:

1. Google Business Profile, Bing Places and Apple Business Connect.
2. Nepali directories and chambers: FNCCI, CAN Federation, local business directories, Clutch, GoodFirms, DesignRush, Sortlist (agency listings).
3. "Website by DrillThru" credit links on client sites, with client permission.
4. Case studies co-published with clients and partners.
5. Guest articles and expert quotes in Nepali tech and business media (TechPana, ICT Samachar, Kathmandu Post business pages).
6. Original data: a yearly "State of websites in Nepal" study (speed of 100 Nepali business sites). This is the strongest asset for both links and AI citations.

Track progress in Google Search Console and Bing Webmaster Tools (submit the sitemap to both).
