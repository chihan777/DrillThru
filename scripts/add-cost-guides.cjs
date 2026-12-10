// Adds 6 "cost in Nepal" guide posts (P1 keywords) as UNPUBLISHED drafts.
// Run from the repo root:   node --env-file=.env scripts/add-cost-guides.cjs
// Skips any slug that already exists, so it is safe to run twice.
// Review and publish each post in the admin panel. Prices quoted are only the
// "starts from" figures already published in DrillThru's own service-page FAQs.
const { Client } = require("pg")

const posts = [
  {
    slug: "website-design-cost-in-nepal",
    title: "Website Design Cost in Nepal: A Complete Pricing Guide",
    metaTitle: "Website Design Cost in Nepal (Price Guide)",
    metaDescription: "How much does a website cost in Nepal? Typical prices for business websites, e-commerce stores, WordPress sites, redesigns, hosting and maintenance — and what drives the cost.",
    excerpt: "How much does a website cost in Nepal? A clear breakdown of business website, e-commerce, WordPress, redesign, hosting and maintenance costs — and how to avoid paying for the wrong things.",
    content: `The cost of a website in Nepal depends mainly on three things: how many pages and features it needs, whether it is custom-designed or built from a template, and who builds it. At DrillThru, a professional business website starts from **NPR 50,000**, while custom e-commerce platforms typically range from **NPR 150,000 to 500,000+**. Below is what goes into those numbers, so you can budget with confidence and compare quotes fairly.

## What affects the cost of a website in Nepal?

- **Number of pages** — a 5-page company site costs far less than a 40-page site with many service and location pages.
- **Custom design vs template** — a custom design built around your brand takes more time than adapting a ready-made theme, but it converts better and looks unique.
- **Features** — online payments (eSewa, Khalti, cards), booking systems, multi-language content, user accounts and dashboards all add development time.
- **Content** — copywriting, photography and product uploads are often forgotten in quotes.
- **SEO and speed** — a site built for search from day one costs a little more up front but saves a rebuild later.
- **Who builds it** — freelancers, small studios and full-service agencies price very differently, and include different levels of support.

## How much does each type of website cost?

### Business or company website
A professional site for a company, clinic, school, consultancy or service business — usually 5–15 pages with contact forms, WhatsApp and Google Maps. **At DrillThru, business websites start from NPR 50,000.** The final price depends on page count, design complexity and content.

### E-commerce website
An online store with product catalogue, cart, checkout, local payment gateways and order management. **Custom e-commerce platforms typically range from NPR 150,000 to 500,000+**, depending on the number of products, payment and delivery integrations, and features like multi-vendor or inventory sync. Shopify or WooCommerce stores can cost less to start but have ongoing platform or plugin fees.

### WordPress website
WordPress is a good fit when you want to edit pages and publish blog posts yourself. Cost depends on whether a premium theme is customized or a design is built from scratch.

### Landing page
A single, focused page for Google Ads, Meta Ads or a product launch. It is usually the most affordable option, but it should be fast and conversion-focused — a slow landing page wastes ad budget.

### Custom web application
Booking systems, portals, dashboards and SaaS products are quoted per project after a discovery phase, because the scope varies so much.

### Website redesign
Redesigning an existing site often costs about the same as a new site of similar size, because the design, development and SEO migration (redirects, keeping rankings) still need to be done properly.

## What are the ongoing costs after launch?

- **Domain name** — .com domains are renewed yearly. Businesses and individuals in Nepal can register a **.com.np** or **.np** domain free of charge through the official registry (Mercantile), with the required documents.
- **Hosting** — shared hosting is cheapest; cloud hosting (Vercel, AWS, Cloudflare) costs more but is faster and more reliable for growing sites.
- **Maintenance** — updates, backups, security monitoring and small content changes. Many businesses choose a monthly maintenance plan.
- **SEO and marketing** — a website brings business only when people can find it. See our guide on [SEO cost in Nepal](/blog/seo-cost-in-nepal).

## How long does it take to build a website?

A standard business website takes about **3–4 weeks**, e-commerce sites **6–8 weeks**, and custom web applications **8–16 weeks**, depending on features and how quickly content and feedback are ready.

## How to compare website quotes in Nepal

1. Ask exactly what is included: number of pages, revisions, content, SEO setup, hosting and training.
2. Ask who owns the website, domain and hosting account after launch — it should be you.
3. Check that the site will be mobile-first and fast; ask to see the PageSpeed score of past work.
4. Ask what support is included after launch and what it costs afterwards.
5. Look at real, live projects — not just mockups.

A cheaper quote that skips SEO, speed or ownership often costs more in the long run.

## Frequently asked questions

### What is the cheapest way to get a website in Nepal?
A template-based site or a single landing page is the lowest-cost option. It can be a good start, as long as it is fast, mobile-friendly and you own the domain and content.

### Is WordPress cheaper than a custom website?
Often at the start, yes. For sites that need high speed, custom features or strong security, a custom build (for example with Next.js) can be better value over time.

### Do I have to pay every year for a website?
You pay yearly for the domain (unless it is a free .np domain) and hosting, plus optional maintenance. The design and development itself is a one-time cost.

## Get an exact quote

Every business is different, so the most accurate price comes from a short conversation about your goals. [See our web design & development service](/services/web-design-evelopment) or [contact us](/#contact) for a free consultation and quote.`,
  },
  {
    slug: "seo-cost-in-nepal",
    title: "SEO Cost in Nepal: How Much Should You Pay for SEO?",
    metaTitle: "SEO Cost in Nepal: Monthly SEO Prices Explained",
    metaDescription: "How much does SEO cost in Nepal? Typical monthly prices for local SEO and national SEO campaigns, what's included, how long results take, and red flags to avoid.",
    excerpt: "How much does SEO cost in Nepal? Typical monthly pricing for local and national SEO, what you should get for your money, how long results take — and the red flags to avoid.",
    content: `SEO in Nepal is usually priced as a monthly retainer, because ranking on Google takes consistent work over several months. At DrillThru, **local SEO packages start from NPR 25,000 per month**, and comprehensive national SEO campaigns typically range from **NPR 50,000 to 150,000 per month**, depending on how competitive your keywords are and how much work your website needs.

## What affects the cost of SEO?

- **Competition** — ranking for "dentist in Lalitpur" takes far less work than "web design in Nepal".
- **Local vs national** — local SEO focuses on Google Maps and nearby searches; national SEO targets the whole country and needs more content and links.
- **Current state of your website** — slow, poorly structured or penalized sites need technical fixes first.
- **Content needs** — new service pages and blog articles are often the biggest part of an SEO budget.
- **Link building** — earning quality links from relevant Nepali websites takes outreach time.

## What should a monthly SEO package include?

- **Technical SEO** — speed, Core Web Vitals, mobile-friendliness, indexing, sitemap and schema markup
- **Keyword research** — finding what your customers actually search for
- **On-page SEO** — titles, meta descriptions, headings, internal links and content improvements
- **Content** — new pages or blog posts targeting important keywords
- **Local SEO** — Google Business Profile optimization, citations and reviews
- **Link building** — real links from relevant websites, never paid link schemes
- **Reporting** — a monthly report on rankings, traffic, leads and work completed

If a package doesn't say what work is done each month, ask before you sign.

## How long does SEO take to show results?

SEO typically shows noticeable results in **3–6 months**, with significant improvements in **6–12 months**. New websites and very competitive keywords take longer. Results compound: pages that rank keep bringing visitors without paying per click.

## Is SEO worth it compared to Google Ads?

Google Ads bring traffic immediately but stop the moment you stop paying. SEO takes longer but builds a long-term source of leads. Most growing businesses use both: ads for fast results, SEO for lower cost per lead over time. Read our [Google Ads cost guide](/blog/google-ads-cost-in-nepal) to compare.

## Red flags when buying SEO in Nepal

- **Guaranteed #1 rankings** — no ethical SEO agency can guarantee specific positions, because Google controls the rankings.
- **"1,000 backlinks for a low price"** — bulk or paid links can get your site penalized.
- **Results in 24 hours** — real ranking changes take weeks to months.
- **No reporting** — you should always see what was done and what changed.
- **Keyword stuffing** — repeating keywords unnaturally hurts rankings today.

## Frequently asked questions

### Can I do SEO myself?
Yes, for the basics: set up Google Business Profile, write helpful service pages, collect reviews and keep your site fast. An agency helps when you need technical fixes, consistent content and link building at scale.

### Is one-time SEO enough?
A one-time SEO audit and setup is valuable, especially for a new website, but rankings need ongoing content and authority building to grow and hold.

### Does SEO work for small businesses in Nepal?
Yes — local SEO is often the best-value marketing for small businesses, because it puts you in Google Maps results when nearby customers search.

## Get a free SEO audit

Want to know what's holding your website back? [See our SEO services in Nepal](/services/seo-services-in-nepal) or [contact us](/#contact) for a free SEO audit.`,
  },
  {
    slug: "digital-marketing-cost-in-nepal",
    title: "Digital Marketing Cost in Nepal: Social Media, Content & Ads Pricing",
    metaTitle: "Digital Marketing Cost in Nepal (Pricing Guide)",
    metaDescription: "How much does digital marketing cost in Nepal? Monthly pricing for social media management, content, influencer and multi-channel campaigns, plus how to set a budget.",
    excerpt: "What does digital marketing cost in Nepal? Monthly pricing for social media management, content creation and multi-channel campaigns, and how to set a budget that pays off.",
    content: `Digital marketing in Nepal is usually priced as a monthly package, plus a separate ad budget that is paid to platforms like Facebook, Instagram, TikTok or Google. At DrillThru, **basic social media management starts from NPR 20,000 per month**, while comprehensive multi-channel campaigns typically range from **NPR 50,000 to 200,000 per month**, depending on the channels, the amount of content and how much is managed for you.

## What affects digital marketing cost?

- **Number of platforms** — managing Facebook only costs less than Facebook, Instagram, TikTok and LinkedIn together.
- **Content volume and type** — graphics are quicker than video; Reels and TikTok videos with shooting and editing cost more.
- **Ad management** — whether paid campaigns are included, and how large the ad budget is.
- **Community management** — replying to comments and messages daily takes ongoing time.
- **Strategy and reporting** — campaign planning, tracking setup and monthly analysis.

## What's included in a social media management package?

- Monthly content calendar and strategy
- Post designs, carousels and short videos
- Captions written in your brand voice (English and/or Nepali)
- Scheduling and publishing
- Comment and inbox management
- Monthly performance report

## Management fee vs ad budget: what's the difference?

The **management fee** pays the agency for strategy, content and optimization. The **ad budget** is paid to the platform (for example Meta or Google) to show your ads. Always ask whether a quote includes the ad budget or not. Read our guides on [Facebook & Instagram ads cost](/blog/facebook-ads-cost-in-nepal) and [Google Ads cost](/blog/google-ads-cost-in-nepal) for ad budgets.

## How much should a small business spend on digital marketing?

Start with one or two channels where your customers spend time, run them consistently for at least three months, and measure leads and sales — not just likes. Increase the budget on what works. A focused, consistent plan beats being everywhere at once.

## How do you measure if digital marketing is working?

Track the numbers that affect revenue: enquiries, WhatsApp messages, calls, website conversions and sales. Engagement and follower growth are useful signals, but they are not the goal on their own. Our article on [why digital marketing fails](/blog/why-your-digital-marketing-is-failing-drillthru) covers the most common mistakes.

## Frequently asked questions

### Is influencer marketing expensive in Nepal?
It depends on the creator's audience size and the content required. Smaller, niche creators are often more affordable and can bring better-targeted results than celebrity influencers.

### Can I pay monthly with no long contract?
Many agencies, including DrillThru, work on monthly plans. A three-month starting period is recommended so there is enough data to optimize.

### Do you create content in Nepali?
Yes — content can be created in English, Nepali or both, depending on your audience.

## Get a custom plan

[See our digital marketing services](/services/digital-marketing-agency-in-nepal) or [contact us](/#contact) for a strategy session and quote.`,
  },
  {
    slug: "google-ads-cost-in-nepal",
    title: "Google Ads Cost in Nepal: Budget, Cost per Click and Management Fees",
    metaTitle: "Google Ads Cost in Nepal: Budget & CPC Explained",
    metaDescription: "How much does Google Ads cost in Nepal? How ad budgets, cost per click and management fees work, what affects your costs, and how to get more leads for less.",
    excerpt: "How much does Google Ads cost in Nepal? How budgets, cost per click and management fees work, what drives your costs, and practical ways to lower cost per lead.",
    content: `With Google Ads you set your own budget and you pay Google only when someone clicks your ad — so there is no fixed "price" for Google Ads. Your total cost has two parts: the **ad spend** you pay to Google, and the **management fee** if an agency runs your campaigns. What matters most is not the cost per click, but the **cost per lead or sale** — and that is what good campaign management lowers.

## How does Google Ads pricing work?

Google Ads works like an auction. Each time someone searches, Google decides which ads to show and in what order based on your bid and your **Quality Score** — how relevant and useful your ad and landing page are. A higher Quality Score can mean higher positions at a lower cost per click.

You control spending with a **daily budget**. Google may spend slightly more on some days and less on others, but it averages out to your budget over the month.

## What affects your cost per click?

- **Industry competition** — keywords in education consultancy, real estate or finance usually cost more than niche local services.
- **Keyword intent** — "web design company in Kathmandu" (ready to buy) usually costs more than general information searches.
- **Location targeting** — targeting Kathmandu Valley only, or all of Nepal, or international audiences changes competition.
- **Quality Score** — better ads and faster, more relevant landing pages lower your costs.
- **Time and device** — clicks can cost more at busy times.

## How much budget should you start with?

Start with a budget large enough to collect meaningful data in the first month — a few clicks a day is rarely enough to learn what works. We recommend a starting budget after reviewing your keywords, competition and goals, and increase it once cost per lead is proven.

## What does Google Ads management include?

- Keyword research and negative keywords (to stop wasted spend)
- Campaign structure, ads and extensions
- Conversion tracking for forms, calls and WhatsApp clicks
- Weekly bid, budget and search-term optimization
- Landing page recommendations
- Monthly reporting on spend, leads and cost per lead

## How to lower your Google Ads cost per lead

1. **Track conversions properly** — without tracking, you can't tell which keywords bring business.
2. **Add negative keywords** — block searches that will never become customers.
3. **Send traffic to a focused landing page**, not your homepage.
4. **Make your page fast on mobile** — slow pages lower Quality Score and conversions.
5. **Test ad copy** and keep the winners.

## How do you pay for Google Ads from Nepal?

Google Ads is billed by card. Businesses in Nepal usually pay with an international (dollar) card issued by a Nepali bank, subject to the bank's and Nepal Rastra Bank's limits. Ask your bank about the options for your business.

## Frequently asked questions

### Is Google Ads worth it for small businesses?
Yes, when campaigns target high-intent keywords, conversions are tracked and the landing page is good. Without those, budget is easily wasted.

### How quickly do Google Ads work?
Ads can start showing within a day. The first 2–4 weeks are for collecting data and optimizing, after which results usually improve.

### Google Ads or SEO — which is better?
Ads bring traffic immediately; SEO builds long-term traffic you don't pay per click for. See our [SEO cost guide](/blog/seo-cost-in-nepal) to compare.

## Get a free Google Ads review

[See our Google Ads management service](/services/google-ads-management) or [contact us](/#contact) for a free account review or campaign plan.`,
  },
  {
    slug: "facebook-ads-cost-in-nepal",
    title: "Facebook & Instagram Ads Cost in Nepal: Budgets and Pricing Explained",
    metaTitle: "Facebook & Instagram Ads Cost in Nepal",
    metaDescription: "How much do Facebook and Instagram ads cost in Nepal? Typical monthly ad budgets, management fees, boost vs Ads Manager, and how to get more leads from Meta ads.",
    excerpt: "How much do Facebook and Instagram ads cost in Nepal? Typical monthly budgets, management fees, boosting vs Ads Manager, and how to turn ad spend into real sales.",
    content: `Facebook and Instagram ads (Meta Ads) let you set any budget you like, and costs depend on your audience, objective and creative. For businesses DrillThru works with, **ad spend starts from around NPR 15,000 per month for basic campaigns**, and most businesses invest **NPR 40,000 to 150,000 per month** for significant results. If an agency manages your ads, there is also a management fee — **DrillThru's management fee is 20% of ad spend**.

## How does Meta Ads pricing work?

Meta charges based on your campaign objective — usually per 1,000 impressions (CPM), per click or per result. You set a **daily or lifetime budget**, and Meta's system shows your ads to the people most likely to take the action you chose: messages, leads, website visits or purchases.

## What affects the cost of Facebook and Instagram ads?

- **Objective** — awareness ads cost less per impression; lead and sales campaigns cost more per result but are worth more.
- **Audience** — broad audiences are cheaper to reach; very narrow or competitive audiences cost more.
- **Creative quality** — scroll-stopping images and short videos get cheaper results.
- **Season** — competition (and cost) rises around Dashain, Tihar and big sale periods.
- **Tracking** — campaigns with Meta Pixel and conversion tracking optimize far better.

## Boost post vs Ads Manager: which is better?

Boosting a post is quick but has limited targeting and objectives. **Ads Manager** gives full control over audiences, placements, objectives, budgets and A/B testing — and usually better results for the same money. Use boosts for simple reach; use Ads Manager for leads and sales.

## What does Meta Ads management include?

- Campaign strategy and audience research
- Ad creatives: images, carousels, Reels and Stories
- Ad copy written to drive action
- Meta Pixel and conversion tracking setup
- Retargeting and lookalike audiences
- Daily monitoring, testing and monthly reporting

## How to get better results from your ad budget

1. **Choose the right objective** — messages or leads, not just likes.
2. **Use video and Reels** — short vertical video often performs best.
3. **Test several creatives** and keep the winners.
4. **Retarget** people who visited your website or engaged with your page.
5. **Reply fast** — leads from Messenger and WhatsApp go cold quickly.

## Frequently asked questions

### How do you pay for Facebook ads in Nepal?
Meta ads are paid by card. Many Nepali businesses use an international (dollar) card from a Nepali bank, within their bank's limits, or work with an agency that manages billing.

### Facebook ads or Instagram ads — which is better?
They run from the same platform. We usually run both and let Meta's system deliver to whichever placement performs better for your goal.

### How fast do Meta ads work?
Ads usually start delivering within hours of approval. Allow the first one to two weeks for Meta's learning phase before judging results.

## Plan your campaign

[See our Meta Ads service](/services/meta-ads-facebook-instagram) or [contact us](/#contact) to plan a campaign for your budget. You may also like our [Google Ads cost guide](/blog/google-ads-cost-in-nepal).`,
  },
  {
    slug: "logo-design-cost-in-nepal",
    title: "Logo Design & Branding Cost in Nepal: What You'll Pay and What You Get",
    metaTitle: "Logo Design Cost in Nepal & Branding Prices",
    metaDescription: "How much does logo design cost in Nepal? Pricing for logos, full brand identity packages, business cards and packaging, what's included and how long it takes.",
    excerpt: "How much does a logo or full brand identity cost in Nepal? Pricing for logos, brand packages, business cards and packaging — and what you should receive.",
    content: `Logo design in Nepal ranges from cheap template logos to complete brand identity systems. At DrillThru, **professional logo design starts from NPR 25,000**, and **complete brand identity packages (logo, visual system and brand guidelines) start from NPR 50,000**, depending on how many concepts, revisions and brand assets you need.

## What affects the cost of logo design?

- **Original vs template** — an original logo based on research costs more than editing a template, but it's unique and can be trademarked.
- **Number of concepts and revisions** — more directions and rounds mean more design time.
- **Scope** — a logo alone vs a full identity with colours, typography, patterns and guidelines.
- **Applications** — business cards, letterheads, social media templates, signage and packaging are extra deliverables.
- **Experience of the designer** — strategy and research add value beyond the drawing itself.

## What's the difference between a logo and a brand identity?

A **logo** is a single mark. A **brand identity** is the full system: logo variations, colour palette, typography, imagery style, icons and the rules for using them, documented in **brand guidelines**. A consistent identity makes your business look professional everywhere — website, social media, shop front and print.

## What should you receive with your logo?

- Vector files (AI, EPS, SVG) for print and signage
- High-resolution PNGs with transparent backgrounds
- JPG and PDF versions
- Colour, black and white versions
- Brand guidelines (for identity packages)

Make sure you receive full ownership and the original files.

## How long does logo design take?

Logo-only projects typically take **2–3 weeks**, and a complete brand identity about **4–6 weeks** from discovery to final files, depending on feedback time.

## Other common design costs

- **Business cards and stationery** — usually priced per design, separate from printing.
- **Packaging design** — priced per product or range, depending on complexity.
- **Social media templates** — branded post and story templates for consistent content.

## Frequently asked questions

### Why not use a cheap online logo maker?
Template logos are often used by many other businesses, can't usually be trademarked, and rarely come with proper files. For a business you plan to grow, an original logo is a long-term asset.

### Can you redesign my existing logo?
Yes. Rebranding can modernize your logo while keeping the recognition you've built with customers.

### Can I trademark my logo in Nepal?
An original logo can be registered as a trademark with the Department of Industry in Nepal. A template logo is much harder to protect.

## Start your brand

[See our brand identity & logo design service](/services/brand-identity-logo-design-in-nepal) or [contact us](/#contact) for a free brand consultation. Planning a website too? Read our [website design cost guide](/blog/website-design-cost-in-nepal).`,
  },
]

;(async () => {
  const u = new URL(process.env.DATABASE_URL)
  u.searchParams.delete("sslmode")
  const c = new Client({ connectionString: u.toString(), ssl: { rejectUnauthorized: false } })
  await c.connect()
  try {
    const owner = await c.query(`select "userId" from blog_posts order by id limit 1`)
    const userId = owner.rows[0]?.userId
    if (!userId) throw new Error("No existing blog post to take the author userId from")
    await c.query("BEGIN")
    for (const p of posts) {
      const exists = await c.query("select 1 from blog_posts where slug=$1", [p.slug])
      if (exists.rowCount) {
        console.log("skip (exists):", p.slug)
        continue
      }
      await c.query(
        `insert into blog_posts ("userId", title, slug, excerpt, content, "metaTitle", "metaDescription", published)
         values ($1,$2,$3,$4,$5,$6,$7,false)`,
        [userId, p.title, p.slug, p.excerpt, p.content, p.metaTitle, p.metaDescription],
      )
      console.log("draft added:", p.slug, `(${p.content.split(/\s+/).length} words)`)
    }
    await c.query("COMMIT")
    console.log("COMMITTED — review & publish in the admin panel")
  } catch (e) {
    await c.query("ROLLBACK").catch(() => {})
    console.error("ROLLED BACK:", e.message)
    process.exitCode = 1
  }
  await c.end()
})()
