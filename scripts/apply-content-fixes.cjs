// One-off content fixes from the Dec 2026 SEO/GEO audit.
// Run from the repo root:   node --env-file=.env scripts/apply-content-fixes.cjs
// Everything runs in ONE transaction (all-or-nothing). A backup of every affected
// row was taken beforehand (side-session-notes/.../seo-audit/backup-*.json).
// Safe to delete this file after running.
const { Client } = require("pg")

const WEB = `DrillThru is a web design and development company in Nepal that builds fast, mobile-first websites for businesses that want more enquiries and sales — not just a nicer-looking homepage. Every site we build is custom-designed, SEO-ready from day one, and handed over with training so your team can manage it.

Whether you're a startup, a growing local business or an established company, we plan the site around your customers and your goals first, then design and build it.

## What does a web design and development company do?

A web design and development company plans, designs, builds and launches websites. Design covers layout, branding and user experience; development turns that design into a working, secure website with features like booking, payments or a content management system (CMS). At DrillThru both happen under one roof, so nothing gets lost between designer and developer.

## Our web design & development services

### Business websites
Professional, responsive websites for companies, clinics, schools, consultancies and service businesses — built to load fast on mobile data and turn visitors into calls, WhatsApp messages and form enquiries.

### E-commerce websites
Online stores built on Shopify, WooCommerce or fully custom Next.js, with local payment gateways such as eSewa and Khalti, inventory management and conversion-focused product pages.

### Custom web applications
Booking systems, portals, dashboards and SaaS products built with Next.js, React and Node.js for performance, security and room to grow.

### WordPress & CMS websites
Easy-to-edit websites on WordPress or a headless CMS (Sanity, Strapi, Contentful), so you can update pages and publish blog posts without a developer.

### Landing pages
High-converting landing pages for Google Ads, Meta Ads and product launches, with fast load times and clear calls to action.

## Technology we use

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Node.js, PostgreSQL, REST and GraphQL APIs
- **CMS:** WordPress, Sanity, Strapi, Contentful
- **Hosting & performance:** Vercel, AWS, Cloudflare

## Our web development process

1. **Discovery & strategy** — we study your business, competitors and customers and agree on goals, pages and features.
2. **UX & UI design** — wireframes and visual designs that match your brand; you review and approve before any code is written.
3. **Development** — clean, scalable code with SEO, accessibility and security built in.
4. **Testing** — checks across browsers, devices and screen sizes, plus speed and form testing.
5. **Launch & SEO setup** — sitemap, analytics, Google Search Console, redirects and on-page SEO in place on launch day.
6. **Support & maintenance** — updates, backups, security monitoring and improvements after launch.

## Why choose DrillThru for your website?

- Custom design for your brand — no recycled templates
- SEO-friendly structure so your site can rank on Google
- Fast, mobile-optimized pages for visitors on mobile data
- One team for design, development, SEO and ads
- Clear timelines, regular updates and transparent pricing
- Ongoing support after launch

Ready to build a website that brings in business? Tell us about your project and we'll send a free consultation and quote.`

const SEO = `SEO (search engine optimization) is the work of improving your website so it appears higher in Google for the searches your customers make. DrillThru is an SEO agency in Nepal that combines technical fixes, useful content and local SEO to grow organic traffic, leads and sales — with monthly reports that show exactly what changed.

## Why does SEO matter for businesses in Nepal?

Every day, people in Nepal search Google for products and services like yours. If your website isn't on the first page, those customers find a competitor instead. Unlike ads, organic rankings keep bringing visitors without paying for every click, which makes SEO one of the best long-term marketing investments.

**Benefits of SEO:**

- More organic website traffic
- Higher Google rankings for buying-intent keywords
- More qualified leads and enquiries
- Stronger brand trust and authority
- Lower long-term advertising costs

## Our SEO services

### Technical SEO
A strong technical foundation so Google can crawl, index and understand your site.

- Website speed and Core Web Vitals
- Mobile-friendliness
- XML sitemap and robots.txt
- Schema markup (structured data)
- Indexing and crawl-error fixes
- HTTPS and security

### On-page SEO
Every important page optimized for the right keyword and the searcher's intent.

- Keyword research and mapping
- Title tags and meta descriptions
- Content optimization
- Internal linking
- URL structure
- Image SEO

### Off-page SEO
Building your website's authority the right way — no spam, no paid link schemes.

- Quality link building and digital PR
- Brand mentions and business listings
- Competitor backlink analysis

### Local SEO for Kathmandu and Nepal
Get found in Google Maps and "near me" searches.

- Google Business Profile optimization
- Local citations and NAP consistency
- Location-based keyword targeting
- Review strategy
- Local content

### Content & SEO writing
Content that answers your customers' questions and ranks.

- SEO blog writing
- Service and landing page copy
- Content audits and keyword-focused content plans

## Monthly SEO reporting

You get a clear monthly report covering keyword rankings, organic traffic, leads and conversions, new backlinks, and the work completed — plus the plan for next month.

## Why choose DrillThru for SEO?

We combine developers and marketers in one team, so technical problems get fixed, not just reported. Our strategies are built around your business goals and measured by leads and revenue, not vanity metrics.

Ready to grow through SEO? Ask for a free SEO audit and we'll show you what's holding your rankings back.`

const BRAND = `Your brand is more than a logo — it's the complete visual and emotional identity customers associate with your business. DrillThru is a branding agency in Nepal that designs logos, visual identity systems and brand guidelines that help businesses look professional, stand out and build lasting trust.

## What is brand identity design?

Brand identity design is the process of creating the visual elements that represent your business: logo, colours, typography, imagery and the rules for using them. A consistent identity makes your business instantly recognisable across your website, social media, signage and print.

## Our branding services

- **Logo design** — multiple original concepts with rounds of refinement until it's right
- **Visual identity** — colour palettes, typography, iconography and patterns
- **Brand guidelines** — a complete brand book for consistent use
- **Stationery design** — business cards, letterheads, envelopes and email signatures
- **Rebranding** — modernizing an existing brand while keeping the recognition you've earned

## Our brand design process

1. **Discovery** — brand workshop, audience research and competitor analysis
2. **Concepts** — 3–5 initial logo concepts exploring different directions
3. **Refinement** — iterative design based on your feedback
4. **Application** — your brand applied across real touchpoints
5. **Delivery** — all file formats (AI, SVG, PNG, PDF) plus brand guidelines

## What's included in brand guidelines?

A brand book covering logo usage rules, colour specifications (Pantone, CMYK, RGB, HEX), typography hierarchy, imagery style, voice and tone, and examples for print, digital and signage.

## Why does branding matter?

A strong brand builds trust, supports premium pricing and creates an emotional connection with customers. In Nepal's growing market, professional branding is what separates memorable businesses from forgettable ones.

Ready to build a brand that stands out? Tell us about your business and we'll start with a free brand consultation.`

const ADS = `Google Ads management is the setup and ongoing optimization of paid ads on Google Search, YouTube and the Display Network. DrillThru is a Google Ads agency in Nepal that builds ROI-focused campaigns to put your business in front of people who are actively searching for what you sell — and turns those clicks into leads and sales.

## Why use Google Ads?

- Reach customers at the exact moment they search for your products or services
- Appear at the top of Google results immediately — no waiting for SEO
- Control your budget and pay only for clicks
- Track every click, call, lead and sale
- Target specific cities, devices and audiences
- Scale what works and stop what doesn't

## Our Google Ads & PPC services

### Search ads
Text ads at the top of Google for high-intent keywords, with tightly themed ad groups and compelling ad copy.

### Display advertising
Visual banner ads across Google's Display Network to build awareness and stay top of mind.

### Remarketing
Reconnect with people who visited your website but didn't convert, and bring them back to finish.

### Shopping ads
Show your products, prices and images directly in Google Shopping results to drive e-commerce sales.

### YouTube advertising
Video campaigns that reach your audience on the world's largest video platform.

### Conversion tracking & analytics
Accurate tracking of calls, forms, WhatsApp clicks and purchases with Google Ads and Google Analytics 4, so every decision is based on data.

## Our PPC management process

1. **Business & competitor analysis** — we study your market, competitors and customers.
2. **Keyword research** — we find high-intent keywords and exclude the ones that waste budget.
3. **Campaign setup** — campaign structure, ad groups, ads, extensions and landing page checks.
4. **Continuous optimization** — bids, search terms, ad tests and budgets reviewed every week.
5. **Reporting & insights** — clear monthly reports on spend, leads, cost per lead and return.

## Industries we serve

- Education and consultancies
- Healthcare and clinics
- Real estate
- E-commerce stores
- Restaurants and hospitality
- Travel and tourism
- Professional services and technology companies

## Why businesses choose DrillThru for Google Ads

- ROI-focused strategy measured by leads and sales, not clicks
- Transparent reporting — you always see where your money goes
- Weekly optimization, not set-and-forget
- One team that can also fix your landing pages and website speed

Ready to get more leads from Google? Contact us for a free Google Ads account review or campaign plan.`

const ADS_FAQS = [
  ["How much does Google Ads cost in Nepal?", "You set your own ad budget, and you only pay Google when someone clicks. Costs per click vary by industry and competition. We recommend a starting budget after reviewing your keywords and goals, and we send a clear quote for our management fee before any work begins."],
  ["How quickly will I see results from Google Ads?", "Ads can start showing within a day of launch, so you can get clicks and enquiries almost immediately. The first 2–4 weeks are used to collect data and optimize keywords, bids and ads, after which cost per lead usually improves."],
  ["Do I need a website to run Google Ads?", "You need a page to send visitors to. A fast, focused landing page converts far better than a general homepage, and we can build or improve one for your campaign."],
  ["Can you manage my existing Google Ads account?", "Yes. We start with a free audit of your current account, fix wasted spend and tracking issues, and then manage and optimize it going forward. You always keep ownership of your account."],
  ["How do you track leads and sales from ads?", "We set up conversion tracking for form submissions, phone calls, WhatsApp clicks and purchases using Google Ads and Google Analytics 4, so you can see exactly which keywords and ads bring in business."],
]

;(async () => {
  const u = new URL(process.env.DATABASE_URL)
  u.searchParams.delete("sslmode")
  const c = new Client({ connectionString: u.toString(), ssl: { rejectUnauthorized: false } })
  await c.connect()
  const q = async (sql, params) => {
    const r = await c.query(sql, params)
    console.log(String(r.rowCount).padStart(3), sql.slice(0, 70).replace(/\s+/g, " "))
    return r
  }
  try {
    await c.query("BEGIN")
    // Service pages: titles, content, SEO meta
    await q(`update service_pages set title=$1, content=$2, "seoTitle"=$3, "seoDescription"=$4, "updatedAt"=now() where id=1`, [
      "Web Design & Development in Nepal", WEB, "Web Design & Development Company in Nepal | DrillThru",
      "Custom, fast and SEO-ready websites for businesses in Nepal. Business websites, e-commerce stores and web apps built with Next.js, React and WordPress.",
    ])
    await q(`update service_pages set content=$1, "seoTitle"=$2, "seoDescription"=$3, "updatedAt"=now() where id=4`, [
      SEO, "SEO Services in Nepal | SEO Agency in Kathmandu | DrillThru",
      "SEO services in Nepal that grow organic traffic and leads: technical SEO, local SEO for Kathmandu, content and link building, with clear monthly reports.",
    ])
    await q(`update service_pages set content=$1, "seoTitle"=$2, "updatedAt"=now() where id=8`, [BRAND, "Logo Design & Brand Identity in Nepal | DrillThru"])
    await q(`update service_pages set title=$1, content=$2, icon=$3, "seoKeywords"=$4, "ctaButtonLink"=$5, "updatedAt"=now() where id=11`, [
      "Google Ads Management in Nepal", ADS, "MousePointerClick",
      "google ads nepal, google ads agency nepal, ppc management nepal, google ads management kathmandu, search ads nepal", "/#contact",
    ])
    await q(`update service_pages set "seoTitle"=$1 where id=5`, ["Digital Marketing Agency in Nepal | Social Media | DrillThru"])
    await q(`update service_pages set "seoTitle"=$1 where id=7`, ["Meta Ads Nepal | Facebook & Instagram Ads Agency | DrillThru"])
    await q(`update service_pages set "seoTitle"=$1 where id=9`, ["Digital Growth Strategy & Consulting in Nepal | DrillThru"])
    await q(
      `update service_pages set "seoTitle"=$1,
         content=replace(replace(content, '**First Input Delay (FID)** — Minimize JavaScript execution time', '**Interaction to Next Paint (INP)** — Make every tap and click respond quickly'), 'LCP, FID, and CLS', 'LCP, INP, and CLS'),
         "updatedAt"=now() where id=10`,
      ["Website Speed & Performance Optimization Nepal | DrillThru"],
    )
    // Google Ads FAQs (page had none) — only inserted once
    const existing = await c.query(`select count(*)::int n from service_faqs where "serviceId"=11`)
    if (existing.rows[0].n === 0) {
      for (let i = 0; i < ADS_FAQS.length; i++)
        await q(`insert into service_faqs ("serviceId", question, answer, "order") values (11, $1, $2, $3)`, [ADS_FAQS[i][0], ADS_FAQS[i][1], i])
    }
    // Blog post title (URL/slug unchanged)
    await q(`update blog_posts set title=$1, "metaTitle"=$1 where id=1`, ["Why Your Digital Marketing Is Failing (and How to Fix It)"])
    // About / team / values / projects tidy-ups
    await q(`update about_settings set value=$1 where key='heading'`, ["you can trust to grow your business"])
    await q(`update about_team set role=btrim(role), description=btrim(btrim(description), '"'), initial=case when id=9 then 'RC' else initial end`)
    await q(`update about_values set description=btrim(description, E' \\t\\r\\n')`)
    await q(`update projects set category=$1 where id=9`, ["Minimalist | Brand | Luxury"])
    await q(`update projects set category=$1 where id=10`, ["Modern | Animation"])
    await c.query("COMMIT")
    console.log("COMMITTED")
  } catch (e) {
    await c.query("ROLLBACK")
    console.error("ROLLED BACK:", e.message)
    process.exitCode = 1
  }
  await c.end()
})()
