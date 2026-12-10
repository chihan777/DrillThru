// Adds/updates the two e-commerce service pages and their keywords, publishes them,
// and adds internal links from related service pages.
// Run from the repo root:   node --env-file=.env scripts/add-ecommerce-services.cjs
// Backs up every row it touches first. All-or-nothing (rolls back on any failed match).
const { Client } = require("pg")
const fs = require("fs")

const DEV_SLUG = "ecommerce-website-development-in-nepal"
const GROW_SLUG = "ecommerce-growth-marketing-service-in-nepal"

const GROW = `E-commerce growth and marketing is the work of bringing the right visitors to your online store and turning them into repeat customers. DrillThru's e-commerce growth and marketing service in Nepal combines e-commerce SEO, Meta Ads, Google Shopping, email and conversion rate optimization into one plan — measured by orders and revenue, not likes or clicks.

Whether your store is on Shopify, WooCommerce or a custom platform, our e-commerce growth experts find where sales are being lost and fix it, channel by channel.

## What's included in our e-commerce growth & marketing service?

### E-commerce SEO
Rank your product and category pages on Google for the searches your customers make. Product and category optimization, product schema, site speed, internal linking and content that brings free, long-term traffic.

### Meta Ads for online stores
Facebook and Instagram catalogue ads, Reels and Stories campaigns, and dynamic retargeting that shows shoppers the products they viewed.

### Google Shopping & Search ads
Google Shopping, Performance Max and Search campaigns that put your products in front of people ready to buy, with clear tracking of revenue per rupee spent.

### Email and WhatsApp marketing
Abandoned-cart reminders, welcome series, festival offers and repeat-purchase campaigns that sell to customers you already have.

### Conversion rate optimization (CRO)
Better product pages, clearer offers, faster checkout and trust signals, so more visitors become buyers without increasing ad spend.

### Social media marketing for e-commerce
Content, creators and community management that build your brand and feed your paid campaigns with content that sells.

## How we grow online stores

1. **Audit** — traffic, conversion rate, average order value, repeat purchases and tracking
2. **Growth plan** — the channels and fixes with the biggest impact first
3. **Tracking setup** — GA4, Meta Pixel and conversions API, Google Ads conversions
4. **Launch** — campaigns, SEO improvements and on-site fixes
5. **Optimize weekly** — budgets, creatives, keywords and product feeds
6. **Report monthly** — orders, revenue, return on ad spend and next steps

## E-commerce metrics we focus on

- **Revenue and orders** from each channel
- **Conversion rate** of your store
- **Return on ad spend (ROAS)** and cost per purchase
- **Average order value**
- **Repeat purchase rate** and customer lifetime value

## Seasonal campaigns for Nepal

Sales in Nepal peak around Dashain, Tihar, New Year and big sale events. We plan offers, creatives and budgets ahead of each season so your store is ready when demand rises.

## Who is this service for?

- Online stores that get traffic but too few sales
- Brands launching a new store and needing their first customers
- Shops that rely on Facebook and want to diversify into Google and SEO
- Growing stores ready to scale ads profitably

## Why choose DrillThru for e-commerce growth?

- E-commerce developers and marketers in one team — we can fix your store, not just run ads
- One plan across SEO, ads, email and CRO
- Transparent reporting on revenue, not vanity metrics
- Experience with eSewa, Khalti and cash-on-delivery stores

Ready to grow your online sales? Contact us for a free e-commerce growth audit.`

const GROW_FAQS = [
  ["What does an e-commerce growth and marketing service include?", "It combines e-commerce SEO, Meta Ads, Google Shopping and Search ads, email and WhatsApp marketing, and conversion rate optimization in one plan, with monthly reporting on orders and revenue."],
  ["How quickly can I see more sales?", "Paid campaigns on Meta and Google can bring sales within the first weeks. SEO and conversion improvements build over two to six months and lower your cost per sale over time."],
  ["Do you work with Shopify and WooCommerce stores?", "Yes. We work with Shopify, WooCommerce and custom stores, and can also improve the store itself if speed, product pages or checkout are holding sales back."],
  ["How much does e-commerce marketing cost?", "It depends on the channels and your ad budget. Ad spend is paid to Meta or Google separately from our management fee. We send a clear proposal after a free audit of your store."],
  ["Can you grow a store that only sells through Facebook and Instagram?", "Yes. We can improve your Meta campaigns and also help you build a website store so you own your customers and can add Google and SEO as sales channels."],
]

const GROW_KEYWORDS = "ecommerce growth and marketing service in nepal, ecommerce growth service in nepal, ecommerce marketing service in nepal, ecommerce growth expert in nepal, ecommerce marketing expert in nepal, ecommerce marketing agency in nepal, ecommerce growth agency in nepal, online store marketing in nepal, google shopping ads nepal, ecommerce seo service in nepal"
const DEV_KEYWORDS = "ecommerce website development service in nepal, ecommerce website development in nepal, ecommerce website developer in nepal, ecommerce website development agency in nepal, ecommerce website development company in nepal, ecommerce website cost in nepal, shopify developer in nepal, woocommerce developer in nepal"

const DEV_GROWTH_SECTION_RE = /## E-commerce growth: SEO, ads and marketing[\s\S]*?(?=## How much does e-commerce website development cost in Nepal\?)/
const DEV_GROWTH_SECTION = `## Grow your sales after launch

Launching a store is step one; getting sales is step two. Our [e-commerce growth & marketing service](/services/${GROW_SLUG}) brings in customers with e-commerce SEO, Meta Ads, Google Shopping, email and conversion rate optimization.

`

// Cross-links on live pages: [serviceId, find, replace]
const LINKS = [
  [1, "Need an online store? We also offer dedicated e-commerce website development.",
      `Need an online store? See our [e-commerce website development service](/services/${DEV_SLUG}).`],
  [4, "- Shopify, WooCommerce and custom store SEO\n",
      `- Shopify, WooCommerce and custom store SEO\n\nFor SEO combined with ads and email, see our [e-commerce growth & marketing service](/services/${GROW_SLUG}).\n`],
  [5, "to grow sales, average order value and repeat customers.",
      `to grow sales, average order value and repeat customers. Learn more about our [e-commerce growth & marketing service](/services/${GROW_SLUG}).`],
]

;(async () => {
  const u = new URL(process.env.DATABASE_URL)
  u.searchParams.delete("sslmode")
  const c = new Client({ connectionString: u.toString(), ssl: { rejectUnauthorized: false } })
  await c.connect()
  try {
    const before = (await c.query(`select * from service_pages where id = any($1) or slug = any($2)`, [[1, 4, 5], [DEV_SLUG, GROW_SLUG]])).rows
    const backup = `scripts/backup-ecommerce-services-${Date.now()}.json`
    fs.writeFileSync(backup, JSON.stringify(before, null, 2))
    console.log("backup ->", backup)

    await c.query("BEGIN")
    // 1. E-commerce development page: service-focused title, trimmed growth section, keywords, publish
    const dev = (await c.query(`select id, content from service_pages where slug=$1`, [DEV_SLUG])).rows[0]
    if (!dev) throw new Error("e-commerce development page not found — run apply-target-keywords.cjs first")
    let devContent = dev.content
    if (DEV_GROWTH_SECTION_RE.test(devContent)) devContent = devContent.replace(DEV_GROWTH_SECTION_RE, DEV_GROWTH_SECTION)
    else if (!devContent.includes(GROW_SLUG)) throw new Error("growth section not found on e-commerce development page")
    devContent = devContent.replace(
      "DrillThru is an e-commerce website development agency in Nepal that builds",
      "DrillThru's e-commerce website development service in Nepal builds",
    ).replace(
      "and then helps you grow sales with e-commerce SEO, Meta Ads and Google Ads.",
      "so you can start selling online with confidence.",
    )
    await c.query(
      `update service_pages set title=$1, content=$2, "seoTitle"=$3, "seoDescription"=$4, "seoKeywords"=$5, published=true, "updatedAt"=now() where id=$6`,
      ["E-commerce Website Development Service in Nepal", devContent,
       "E-commerce Website Development Service in Nepal | DrillThru",
       "E-commerce website development service in Nepal: custom, Shopify and WooCommerce online stores with eSewa, Khalti and card payments, fast checkout and SEO built in.",
       DEV_KEYWORDS, dev.id],
    )
    console.log(`published e-commerce development page (id ${dev.id})`)

    // 2. E-commerce growth & marketing page
    const g = await c.query(`select id from service_pages where slug=$1`, [GROW_SLUG])
    let growId = g.rows[0]?.id
    if (!growId) {
      const owner = (await c.query(`select "userId" from service_pages where id=1`)).rows[0].userId
      const ins = await c.query(
        `insert into service_pages ("userId", title, slug, description, content, icon, "seoTitle", "seoDescription", "seoKeywords",
           "ctaHeading", "ctaDescription", "ctaButtonText", "ctaButtonLink", published, "order")
         values ($1,$2,$3,$4,$5,'TrendingUp',$6,$7,$8,$9,$10,$11,'/#contact',true,0) returning id`,
        [owner, "E-commerce Growth & Marketing Service in Nepal", GROW_SLUG,
         "Turn your online store into a sales machine. E-commerce SEO, Meta Ads, Google Shopping, email and conversion optimization in one growth plan measured by revenue.",
         GROW,
         "E-commerce Growth & Marketing Service in Nepal | DrillThru",
         "E-commerce growth and marketing service in Nepal: e-commerce SEO, Meta Ads, Google Shopping, email and CRO that grow online store sales and repeat customers.",
         GROW_KEYWORDS,
         "Ready to Grow Your Online Sales?", "Get a free e-commerce growth audit and a clear plan to increase orders and revenue.", "Get Free Growth Audit"],
      )
      growId = ins.rows[0].id
      for (let i = 0; i < GROW_FAQS.length; i++)
        await c.query(`insert into service_faqs ("serviceId", question, answer, "order") values ($1,$2,$3,$4)`, [growId, GROW_FAQS[i][0], GROW_FAQS[i][1], i])
      console.log(`created + published growth & marketing page (id ${growId}) with ${GROW_FAQS.length} FAQs`)
    } else {
      await c.query(`update service_pages set published=true, "seoKeywords"=$1, "updatedAt"=now() where id=$2`, [GROW_KEYWORDS, growId])
      console.log(`growth page exists (id ${growId}) — published`)
    }

    // 3. Cross-links from related live pages
    for (const [id, find, replace] of LINKS) {
      const row = (await c.query(`select content from service_pages where id=$1`, [id])).rows[0]
      if (row.content.includes(replace)) { console.log(`link already on service ${id}`); continue }
      if (!row.content.includes(find)) throw new Error(`link anchor not found on service ${id}: "${find.slice(0, 50)}"`)
      await c.query(`update service_pages set content=$1, "updatedAt"=now() where id=$2`, [row.content.replace(find, replace), id])
      console.log(`linked from service ${id}`)
    }

    await c.query("COMMIT")
    console.log("COMMITTED")
  } catch (e) {
    await c.query("ROLLBACK").catch(() => {})
    console.error("ROLLED BACK:", e.message)
    process.exitCode = 1
  }
  await c.end()
})()
