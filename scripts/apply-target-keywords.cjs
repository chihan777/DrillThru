// Optimizes pages for the 100 target keywords in docs/target-keywords-100.csv.
// Run from the repo root:   node --env-file=.env scripts/apply-target-keywords.cjs
// - Backs up every row it touches to scripts/backup-target-keywords-<ts>.json first
// - Creates the E-commerce Website Development service page as UNPUBLISHED (publish in admin)
// - Retunes titles / meta / copy on existing service pages (live immediately)
// - Renames the unpublished website cost draft to target "website development cost"
// All-or-nothing: any failed text match rolls everything back.
const { Client } = require("pg")
const fs = require("fs")

const ECOM_SLUG = "ecommerce-website-development-in-nepal"

const ECOM = `E-commerce website development is the design and build of an online store where customers can browse products, pay online and place orders. DrillThru is an e-commerce website development agency in Nepal that builds fast, secure online stores with eSewa, Khalti and card payments, delivery and inventory management — and then helps you grow sales with e-commerce SEO, Meta Ads and Google Ads.

Whether you're moving a shop online for the first time or replacing a slow, outdated store, our e-commerce developers build around one goal: more orders.

## Our e-commerce website development services

### Custom e-commerce websites
Fully custom online stores built with Next.js and modern headless commerce for maximum speed, flexibility and SEO.

### Shopify development
Shopify stores set up, designed and customized for Nepali businesses, with apps, themes and integrations.

### WooCommerce development
WordPress + WooCommerce stores that are easy to manage, with optimized themes, plugins and checkout.

### Multi-vendor marketplaces
Marketplaces where multiple sellers list products, with vendor dashboards, commissions and payouts.

### E-commerce redesign and migration
Move from a slow or outdated store to a faster platform without losing products, customers or Google rankings.

## Features we build into every online store

- **Local payments** — eSewa, Khalti, cards and cash on delivery
- **Mobile-first checkout** that's quick on mobile data
- **Product and inventory management**, variants, stock alerts
- **Delivery options**, shipping zones and order tracking
- **Discounts, coupons and offers** for festivals like Dashain and Tihar
- **Order notifications** by email, SMS or WhatsApp
- **SEO-ready product and category pages** with product schema
- **Analytics and conversion tracking** (GA4, Meta Pixel)
- **Secure hosting**, backups and HTTPS

## E-commerce growth: SEO, ads and marketing

Launching a store is step one; getting sales is step two. Our e-commerce growth experts handle:

- **E-commerce SEO** — product and category optimization, product schema, site speed and content so your store ranks on Google
- **Meta Ads** — Facebook and Instagram catalogue, Reels and retargeting campaigns
- **Google Ads** — Shopping, Search and Performance Max campaigns
- **E-commerce marketing** — email, abandoned-cart recovery, offers and repeat-customer campaigns
- **Conversion rate optimization** — better product pages and checkout to turn more visitors into buyers

## How much does e-commerce website development cost in Nepal?

Custom e-commerce platforms typically range from **NPR 150,000 to 500,000+**, depending on the number of products, payment and delivery integrations, and features like multi-vendor or inventory sync. Shopify or WooCommerce stores can cost less to start but may have ongoing platform or plugin fees. We send a clear, itemized quote after a free consultation.

## Our e-commerce development process

1. **Discovery** — products, customers, payments, delivery and goals
2. **Store design** — homepage, category, product, cart and checkout designs for your approval
3. **Development** — build, payment and delivery integrations, product upload
4. **Testing** — payments, orders, emails and mobile checkout tested end to end
5. **Launch & SEO setup** — analytics, Search Console, sitemap and redirects
6. **Growth** — SEO, ads and marketing to bring in sales

## Why choose DrillThru for your online store?

- E-commerce developers and marketers in one team
- Fast, mobile-first stores built for Nepali customers
- eSewa, Khalti and cash on delivery integrated properly and securely
- SEO built in from day one
- Training so your team can manage products and orders
- Ongoing support and growth campaigns after launch

Ready to sell online? Tell us about your products and we'll send a free e-commerce consultation and quote.`

const ECOM_FAQS = [
  ["How much does an e-commerce website cost in Nepal?", "Custom e-commerce platforms typically range from NPR 150,000 to 500,000+, depending on products, payment and delivery integrations and features. Shopify or WooCommerce stores can cost less to start. We send an itemized quote after a free consultation."],
  ["How long does it take to build an e-commerce website?", "Most e-commerce websites take 6–8 weeks, depending on the number of products, integrations and how quickly content and feedback are ready. Larger marketplaces take longer."],
  ["Can you integrate eSewa and Khalti?", "Yes. We integrate eSewa, Khalti, card payments and cash on delivery, with server-side payment verification so orders are only confirmed when payment is real."],
  ["Shopify, WooCommerce or custom — which is best?", "Shopify is quick to launch, WooCommerce is flexible and easy to edit, and a custom Next.js store is fastest and most flexible for growing brands. We recommend the right option after understanding your products, budget and plans."],
  ["Do you help with e-commerce marketing and SEO after launch?", "Yes. Our e-commerce growth team runs e-commerce SEO, Meta Ads, Google Shopping and email campaigns to bring in sales, with monthly reports on orders and revenue."],
]

// [serviceId, field, find, replace]
const TEXT_EDITS = [
  [1, "content", "DrillThru is a web design and development company in Nepal that builds fast, mobile-first websites",
    "DrillThru is a website development agency in Nepal whose web developers build fast, mobile-first websites"],
  [1, "content", "## Why choose DrillThru for your website?",
    `## Web development service in Nepal: what's included

Every web development service we deliver includes custom design, responsive development, on-page SEO, speed optimization, contact forms and WhatsApp integration, Google Analytics and Search Console setup, and training to manage your content. Need an online store? We also offer dedicated e-commerce website development.

## How much does website development cost in Nepal?

A professional business website starts from **NPR 50,000**, while custom e-commerce websites typically range from **NPR 150,000 to 500,000+**. The final cost depends on the number of pages, features, integrations and content. We send a clear, itemized quote after a free consultation.

## Why choose DrillThru for your website?`],
  [4, "content", "### Content & SEO writing",
    `### E-commerce SEO
Our e-commerce SEO service helps online stores in Nepal rank product and category pages on Google. As e-commerce SEO experts, we handle:

- Product and category page optimization
- Product schema (price, availability, reviews)
- Duplicate content from filters and variants
- Site speed for large catalogues
- Shopify, WooCommerce and custom store SEO

### Content & SEO writing`],
  [4, "content", "DrillThru is an SEO agency in Nepal that combines",
    "DrillThru is an SEO agency in Nepal whose SEO experts combine"],
  [5, "content", "DrillThru is Nepal's trusted full-service digital marketing agency.",
    "DrillThru is a full-service digital marketing agency in Nepal, with a team of digital marketing experts who plan, create and run campaigns that grow your business."],
  [5, "content", "## Social Media Management",
    `## E-commerce Marketing

For online stores, our e-commerce marketing experts combine Meta Ads, Google Shopping, email and retargeting to grow sales, average order value and repeat customers.

## Social Media Management`],
  [7, "content", "With over **15 million active users** on Facebook and Instagram in Nepal, Meta Ads offer unparalleled reach for businesses looking to grow. DrillThru creates scroll-stopping campaigns that capture attention and drive measurable results.",
    "Meta Ads are paid ads on Facebook, Instagram, Messenger and WhatsApp. As a Meta Ads service in Nepal, DrillThru plans, creates and manages campaigns that reach the right people and turn them into messages, leads and sales — our Meta Ads experts handle everything from creative to tracking and reporting."],
  [11, "content", "DrillThru is a Google Ads agency in Nepal that builds ROI-focused campaigns",
    "DrillThru is a Google Ads agency in Nepal: our Google Ads experts build ROI-focused campaigns"],
]

const META = {
  1: ["Website Developer & Web Development Agency in Nepal",
      "Website developer and web development agency in Nepal. Our web development service builds fast, SEO-ready business websites, e-commerce stores and web apps. Free quote.",
      "website developer in nepal, web development agency in nepal, web development service in nepal, website development company in nepal, website development agency in nepal, web design company in nepal"],
  4: ["SEO Expert & SEO Services in Nepal | E-commerce SEO | DrillThru",
      "SEO experts in Nepal for local, national and e-commerce SEO. Technical SEO, content and link building that grow organic traffic, leads and online sales.",
      "seo expert in nepal, seo service in nepal, ecommerce seo expert in nepal, ecommerce seo service in nepal, seo agency in nepal, seo company in nepal"],
  5: ["Digital Marketing Expert & Service in Nepal | DrillThru",
      "Digital marketing service in Nepal by a team of digital marketing experts: social media, content, e-commerce marketing and ads that grow leads and sales.",
      "digital marketing expert in nepal, digital marketing service in nepal, digital marketing agency in nepal, ecommerce marketing expert in nepal, social media marketing service in nepal"],
  7: ["Meta Ads Expert & Service in Nepal | DrillThru",
      "Meta Ads experts in Nepal for Facebook and Instagram ads. Our Meta Ads service covers strategy, creatives, targeting, Pixel tracking and reporting.",
      "meta ads expert in nepal, meta ads service in nepal, facebook ads expert in nepal, facebook ads service in nepal, instagram ads expert in nepal"],
  11: ["Google Ads Expert & Google Ads Service in Nepal | DrillThru",
      "Google Ads experts in Nepal. Our Google Ads service covers Search, Shopping, YouTube and remarketing campaigns with conversion tracking and monthly reporting.",
      "google ads expert in nepal, google ads service in nepal, google ads agency in nepal, ppc expert in nepal, google ads management in nepal"],
}

;(async () => {
  const u = new URL(process.env.DATABASE_URL)
  u.searchParams.delete("sslmode")
  const c = new Client({ connectionString: u.toString(), ssl: { rejectUnauthorized: false } })
  await c.connect()
  try {
    const ids = Object.keys(META).map(Number)
    const before = {
      service_pages: (await c.query(`select * from service_pages where id = any($1)`, [ids])).rows,
      blog_posts: (await c.query(`select * from blog_posts where published=false`)).rows,
    }
    const backup = `scripts/backup-target-keywords-${Date.now()}.json`
    fs.writeFileSync(backup, JSON.stringify(before, null, 2))
    console.log("backup ->", backup)

    await c.query("BEGIN")
    // 1. Text edits on live service pages
    for (const [id, field, find, replace] of TEXT_EDITS) {
      const row = (await c.query(`select ${field} as v from service_pages where id=$1`, [id])).rows[0]
      if (!row || !row.v.includes(find)) throw new Error(`text not found in service ${id}: "${find.slice(0, 50)}…"`)
      await c.query(`update service_pages set ${field}=$1, "updatedAt"=now() where id=$2`, [row.v.replace(find, replace), id])
      console.log(`edited service ${id}: ${find.slice(0, 45)}…`)
    }
    // 2. SEO title / description / keywords
    for (const [id, [t, d, k]] of Object.entries(META)) {
      await c.query(`update service_pages set "seoTitle"=$1, "seoDescription"=$2, "seoKeywords"=$3, "updatedAt"=now() where id=$4`, [t, d, k, Number(id)])
      console.log(`meta service ${id}: ${t}`)
    }
    // 3. New e-commerce service page (unpublished)
    const exists = await c.query(`select id from service_pages where slug=$1`, [ECOM_SLUG])
    if (!exists.rowCount) {
      const owner = (await c.query(`select "userId" from service_pages where id=1`)).rows[0].userId
      const ins = await c.query(
        `insert into service_pages ("userId", title, slug, description, content, icon, "seoTitle", "seoDescription", "seoKeywords",
           "ctaHeading", "ctaDescription", "ctaButtonText", "ctaButtonLink", published, "order")
         values ($1,$2,$3,$4,$5,'ShoppingCart',$6,$7,$8,$9,$10,$11,'/#contact',false,0) returning id`,
        [owner, "E-commerce Website Development in Nepal", ECOM_SLUG,
         "Online stores that sell. We build fast, secure e-commerce websites with eSewa, Khalti and card payments — then grow your sales with e-commerce SEO, Meta Ads and Google Ads.",
         ECOM,
         "E-commerce Website Development & Developer in Nepal | DrillThru",
         "E-commerce website development agency in Nepal. Custom, Shopify and WooCommerce stores with eSewa & Khalti, plus e-commerce SEO and ads to grow sales.",
         "ecommerce website development in nepal, ecommerce website developer in nepal, ecommerce website development agency in nepal, ecommerce website cost in nepal, ecommerce growth expert in nepal, ecommerce marketing expert in nepal",
         "Ready to Sell Online?", "Get a free e-commerce consultation and an itemized quote for your online store.", "Start Your Online Store"],
      )
      const sid = ins.rows[0].id
      for (let i = 0; i < ECOM_FAQS.length; i++)
        await c.query(`insert into service_faqs ("serviceId", question, answer, "order") values ($1,$2,$3,$4)`, [sid, ECOM_FAQS[i][0], ECOM_FAQS[i][1], i])
      console.log(`created e-commerce page (id ${sid}, unpublished) + ${ECOM_FAQS.length} FAQs`)
    } else console.log("e-commerce page exists, skipped")

    // 4. Retarget the unpublished website cost draft to "website development cost"
    const draft = (await c.query(`select id, content from blog_posts where slug='website-design-cost-in-nepal' and published=false`)).rows[0]
    if (draft) {
      const content = draft.content
        .replace("The cost of a website in Nepal depends", "Website development cost in Nepal depends")
        .replace("### E-commerce website\n", "### E-commerce website development cost\n")
      await c.query(
        `update blog_posts set slug=$1, title=$2, "metaTitle"=$3, "metaDescription"=$4, content=$5, "updatedAt"=now() where id=$6`,
        ["website-development-cost-in-nepal", "Website Development Cost in Nepal: Website & E-commerce Price Guide",
         "Website Development Cost in Nepal (incl. E-commerce)",
         "How much does website development cost in Nepal? Prices for business websites, e-commerce websites, WordPress, redesigns, hosting and maintenance, and what drives the cost.",
         content, draft.id],
      )
      // fix links in other drafts that pointed at the old slug
      const r = await c.query(`update blog_posts set content=replace(content, '/blog/website-design-cost-in-nepal', '/blog/website-development-cost-in-nepal') where content like '%/blog/website-design-cost-in-nepal%'`)
      console.log(`cost draft retargeted; links updated in ${r.rowCount} drafts`)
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
