// Adds 6 how-to / question guides (P2 informational keywords) as UNPUBLISHED drafts.
// Run from the repo root:   node --env-file=.env scripts/add-howto-guides.cjs
// Skips any slug that already exists, so it is safe to run twice.
const { Client } = require("pg")

const posts = [
  {
    slug: "what-is-seo-guide-for-businesses-in-nepal",
    title: "What Is SEO? A Simple Guide for Businesses in Nepal",
    metaTitle: "What Is SEO? Beginner's Guide for Nepali Businesses",
    metaDescription: "What is SEO and how does it work? A plain-English guide for businesses in Nepal: how Google ranks pages, the 3 types of SEO, how long it takes and a starter checklist.",
    excerpt: "What is SEO and how does it actually work? A plain-English guide to how Google ranks websites, the three types of SEO, how long it takes and a checklist to get started.",
    keywords: "what is seo, how does seo work, seo checklist for new websites, seo tips for small business",
    content: `SEO (search engine optimization) is the process of improving your website so it appears higher in Google's free, non-paid results when people search for what you offer. For a business in Nepal, good SEO means customers searching "dentist in Lalitpur" or "web design company in Kathmandu" find you — not a competitor — without you paying for every click.

## How does SEO work?

Google uses automated programs ("crawlers") to discover pages, stores them in its index, and then ranks them for each search. To decide the order, Google looks at hundreds of signals, which fall into three big questions:

1. **Can Google find and read your page?** (technical SEO)
2. **Does the page answer the search well?** (content and on-page SEO)
3. **Do other websites and people trust it?** (authority, links and reviews)

The same fundamentals also decide whether your pages are cited in Google's AI Overviews and in AI assistants like ChatGPT — there is no separate trick for AI search.

## What are the three types of SEO?

### Technical SEO
Making sure your website is fast, mobile-friendly, secure (HTTPS) and easy for Google to crawl. This includes your sitemap, page speed, Core Web Vitals and fixing broken pages.

### On-page SEO
Optimizing each page for the topic people search: a clear title, a helpful description, logical headings, useful content that answers real questions, and links to related pages on your site.

### Off-page SEO
Building trust from outside your website: links from relevant websites, mentions of your brand, and — for local businesses — your Google Business Profile and customer reviews.

## How long does SEO take?

Most websites see noticeable improvement in **3–6 months** and significant results in **6–12 months**. New websites and competitive keywords take longer. Anyone promising first-page rankings in days is not doing real SEO.

## Is SEO worth it for a small business in Nepal?

Yes — especially **local SEO**. Many searches in Nepal are local ("near me", a city or area name), and appearing in the Google Maps results can bring calls and visits every day. Read our [local SEO guide for Kathmandu businesses](/blog/local-seo-guide-kathmandu-google-maps).

## SEO starter checklist

- Create and verify your **Google Business Profile**
- Connect your website to **Google Search Console** and submit your sitemap
- Make sure every page has a unique title and description
- Write one clear page for each service you offer
- Make your site fast and mobile-friendly
- Add your business name, address and phone number consistently everywhere
- Ask happy customers for Google reviews
- Publish helpful articles that answer your customers' questions

If your site isn't appearing at all, start with our guide: [why is my website not showing on Google?](/blog/why-is-my-website-not-showing-on-google)

## Frequently asked questions

### Is SEO a one-time job?
No. The initial setup is one-time, but rankings grow and hold with ongoing content, technical care and authority building.

### Do keywords still matter?
Yes, but as topics, not repetition. Write naturally about what customers search for; stuffing keywords hurts rankings.

### How much does SEO cost?
See our detailed [SEO cost in Nepal guide](/blog/seo-cost-in-nepal).

## Need help with SEO?

[See our SEO services in Nepal](/services/seo-services-in-nepal) or [contact us](/#contact) for a free SEO audit.`,
  },
  {
    slug: "local-seo-guide-kathmandu-google-maps",
    title: "Local SEO Guide: How to Rank Your Business on Google Maps in Kathmandu",
    metaTitle: "Local SEO Guide: Rank on Google Maps in Kathmandu",
    metaDescription: "How to rank your business on Google Maps in Kathmandu and across Nepal: Google Business Profile setup, reviews, citations, local pages and a step-by-step local SEO checklist.",
    excerpt: "A step-by-step guide to ranking on Google Maps in Kathmandu and across Nepal — Google Business Profile, reviews, citations, local content and the mistakes to avoid.",
    keywords: "what is local seo, how to rank on google maps, how to optimize google business profile, local seo checklist kathmandu",
    content: `Local SEO is the work of making your business appear in Google Maps and the local "map pack" when nearby customers search — for example "restaurant in Jhamsikhel" or "IELTS classes in Putalisadak". Google ranks local results on three main factors: **relevance** (does your business match the search?), **distance** (how close you are to the searcher) and **prominence** (how well-known and trusted your business is).

## Step 1: Claim and verify your Google Business Profile

Your Google Business Profile (formerly Google My Business) is the single most important local SEO asset. Create it at google.com/business, enter your exact business name and location, and complete verification — Google may ask for a video, a phone or email code, or a postcard, depending on your business.

## Step 2: Complete every part of the profile

- **Primary category** — choose the most specific category that fits (it strongly affects rankings)
- **Secondary categories** for your other main services
- **Business hours**, including holiday hours for Dashain and Tihar
- **Phone number and website link**
- **Services or products** with short descriptions
- **Photos** of your storefront, team, work and products — add new ones regularly
- **Business description** that explains what you do and where

## Step 3: Keep your NAP consistent everywhere

NAP means **Name, Address, Phone**. Use exactly the same details on your website, Google profile, Facebook page and every directory. Inconsistent addresses (for example "Thamel" in one place and "Lalitpur" in another) confuse Google and customers.

## Step 4: Get more (real) Google reviews

Reviews are one of the strongest local ranking signals and the first thing customers read.

- Ask every happy customer, and make it easy with your review link or a QR code
- Reply to every review, positive or negative, politely
- Never buy reviews or write fake ones — Google removes them and can suspend profiles

## Step 5: Build local citations

List your business on trusted directories and platforms with the same NAP: Facebook, Bing Places, Apple Business Connect, industry directories and local business listings.

## Step 6: Create local content on your website

Have a clear page for each service, mention the areas you serve, embed a Google Map on your contact page, and publish helpful local content. If you serve several cities, give each a genuinely useful page — not copy-pasted text with the city name swapped.

## Local SEO checklist

- Verified Google Business Profile with the right primary category
- Complete hours, services, photos and description
- Same name, address and phone everywhere
- A steady flow of real reviews, all answered
- Listings on major directories
- A fast, mobile-friendly website with a page per service
- Google posts or updates at least monthly

## Common local SEO mistakes

- Adding keywords to your business name on Google (against the guidelines)
- Using a virtual office address you don't actually operate from
- Ignoring negative reviews
- Choosing a broad category like "Business" instead of a specific one

## Frequently asked questions

### How long does local SEO take?
Profile improvements can show changes within weeks; competitive areas take a few months of consistent reviews and content.

### Can I rank in a different area from my address?
Distance matters, so it's hardest to rank far from your location. A strong website and service-area pages help you appear in wider searches.

### Do I need a website for local SEO?
A profile alone can rank, but a good website strengthens relevance and converts visitors into customers.

## Get help with local SEO

[See our SEO services](/services/seo-services-in-nepal), read [what SEO is and how it works](/blog/what-is-seo-guide-for-businesses-in-nepal), or [contact us](/#contact) for a free local SEO audit.`,
  },
  {
    slug: "how-to-accept-esewa-khalti-payments-on-website",
    title: "How to Accept eSewa and Khalti Payments on Your Website",
    metaTitle: "How to Add eSewa & Khalti Payments to Your Website",
    metaDescription: "A practical guide to accepting eSewa and Khalti payments on your website in Nepal: merchant accounts, how payment integration works, testing, security and costs.",
    excerpt: "Want customers to pay online with eSewa or Khalti? Here's how payment integration works in Nepal — merchant accounts, the payment flow, testing, security and common mistakes.",
    keywords: "esewa payment gateway integration, khalti payment integration website, how to start an online store in nepal",
    content: `To accept eSewa or Khalti payments on your website, you need a **merchant account** with each provider, then a developer connects your website to their payment system so customers can pay at checkout and your site confirms the payment automatically. Both providers offer a test (sandbox) environment, so the integration can be fully tested before real money moves.

## Why offer eSewa and Khalti?

Digital wallets are one of the most common ways people in Nepal pay online. Offering eSewa and Khalti at checkout — alongside cash on delivery and cards — reduces abandoned carts and makes paying easier for local customers.

## Step 1: Register as a merchant

Apply for a merchant account with **eSewa** and/or **Khalti**. You'll usually need your business registration, PAN/VAT details, bank account information and contact details. Once approved, you receive merchant credentials (such as a merchant code or secret key) used by your website. Keep these private.

## Step 2: Understand the payment flow

The flow is similar for both providers:

1. The customer clicks "Pay with eSewa/Khalti" at checkout.
2. Your website creates a payment request with the order amount and ID.
3. The customer is taken to the eSewa or Khalti payment page and approves the payment.
4. The customer returns to your website.
5. **Your server verifies the payment** directly with the provider before marking the order as paid.

Step 5 is critical: never trust only the "success" redirect in the browser — it can be faked. Always confirm the transaction server-to-server using the provider's verification method.

## Step 3: Choose how to integrate

- **WooCommerce / WordPress** — plugins are available for eSewa and Khalti; check they're maintained and support the provider's current API version.
- **Shopify** — options depend on available payment apps for Nepal.
- **Custom website (e.g. Next.js, Laravel)** — a developer integrates the providers' official APIs directly, giving full control over checkout and order handling.

## Step 4: Test in the sandbox

Use the test credentials from each provider's developer documentation to try successful, failed and cancelled payments. Check that the order status, stock and confirmation emails or SMS are correct in every case.

## Step 5: Go live

Switch to your live merchant credentials, make a small real payment, and confirm the money appears in your merchant account as expected.

## Security checklist

- Use HTTPS on your whole website
- Keep secret keys on the server only — never in the browser code
- Verify every payment server-side, and check the amount matches the order
- Prevent the same transaction from being used twice
- Log payment attempts so problems can be traced

## What does integration cost?

The providers charge a transaction fee per payment, according to your merchant agreement. Development cost depends on your platform — a plugin setup is quicker than a fully custom checkout. See our [website design cost guide](/blog/website-design-cost-in-nepal) for e-commerce pricing.

## Frequently asked questions

### Can I accept both eSewa and Khalti?
Yes. Most Nepali online stores offer both, plus cash on delivery.

### Do I need a registered business?
Merchant accounts generally require business registration documents. Check each provider's current requirements.

### How do refunds work?
Refunds are handled through the provider's merchant tools according to their policy; plan your refund process before launch.

## Build your online store

[See our web design & development service](/services/web-design-evelopment) or [contact us](/#contact) to build an e-commerce website with eSewa and Khalti payments.`,
  },
  {
    slug: "google-ads-vs-facebook-ads-nepal",
    title: "Google Ads vs Facebook Ads: Which Is Better for Businesses in Nepal?",
    metaTitle: "Google Ads vs Facebook Ads: Which Is Better in Nepal?",
    metaDescription: "Google Ads or Facebook Ads? Compare intent, targeting, costs and best use cases for businesses in Nepal, and learn when to use each — or both.",
    excerpt: "Should you spend your ad budget on Google or on Facebook and Instagram? A clear comparison of how each works, what they cost and which suits your business in Nepal.",
    keywords: "google ads vs facebook ads, seo vs google ads, is google ads worth it for small business",
    content: `Google Ads shows your ads to people who are **already searching** for what you sell, while Facebook and Instagram ads (Meta Ads) show your ads to people based on **who they are and what they're interested in**, before they search. In short: Google captures existing demand; Meta creates new demand. Many businesses in Nepal get the best results using both, each for what it does best.

## How Google Ads works

Your ads appear when someone searches keywords like "IELTS class in Kathmandu" or "laptop repair near me". Because the person is actively looking, these clicks often turn into enquiries quickly. You pay per click, and costs depend on keyword competition.

**Best for:** services people search for when they need them — clinics, consultancies, repairs, real estate, B2B services, e-commerce with clear product searches.

## How Facebook & Instagram ads work

Your ads appear in feeds, Stories and Reels to people who match your chosen location, age, interests and behaviour, or who resemble your existing customers. People aren't searching, so the creative — the image or video — has to grab attention.

**Best for:** products people buy on impulse or discover visually — fashion, food, beauty, events, restaurants, new brands and anything that benefits from awareness.

## Side-by-side comparison

- **User intent** — Google: high (actively searching). Meta: lower (browsing), but huge reach.
- **Targeting** — Google: keywords and location. Meta: demographics, interests, behaviours and lookalike audiences.
- **Ad format** — Google: mostly text in search results, plus YouTube and display. Meta: images, carousels, Reels and Stories.
- **Typical goal** — Google: leads and sales now. Meta: awareness, engagement, messages and sales.
- **Cost** — Google: often higher per click, but higher intent. Meta: often cheaper per click, lower intent.

## Which should you choose?

- **People search for your service?** Start with Google Ads.
- **Your product sells by looking good?** Start with Meta Ads.
- **New brand nobody searches for yet?** Use Meta to build awareness, then Google to capture searches.
- **Small budget?** Pick one channel, track results properly, and expand once it's profitable.

## Use both together

A strong setup is: Meta Ads to reach new people → Google Ads to catch them when they search your brand or service → **retargeting** on both to bring back website visitors who didn't convert.

## What about SEO?

Ads stop when the budget stops. SEO builds free, long-term traffic from Google but takes months. The most efficient long-term mix is SEO plus ads. Read [what SEO is and how it works](/blog/what-is-seo-guide-for-businesses-in-nepal).

## Frequently asked questions

### Which is cheaper, Google Ads or Facebook Ads?
Facebook clicks are usually cheaper, but Google clicks often convert better. Compare **cost per lead or sale**, not cost per click. See our guides to [Google Ads cost](/blog/google-ads-cost-in-nepal) and [Facebook ads cost in Nepal](/blog/facebook-ads-cost-in-nepal).

### Can I run both with a small budget?
Yes, but splitting a very small budget can leave both without enough data. Start with one, then add the other.

### How do I know which is working?
Set up conversion tracking (Google Ads conversions, GA4 and Meta Pixel) for forms, calls and WhatsApp clicks, and compare cost per result.

## Get expert help

See our [Google Ads management](/services/google-ads-management) and [Meta Ads](/services/meta-ads-facebook-instagram) services, or [contact us](/#contact) for a free ad strategy.`,
  },
  {
    slug: "why-is-my-website-not-showing-on-google",
    title: "Why Is My Website Not Showing on Google? 10 Common Causes and Fixes",
    metaTitle: "Why Is My Website Not Showing on Google? 10 Fixes",
    metaDescription: "Website not showing on Google? Check these 10 common causes — indexing, noindex tags, robots.txt, new domains, thin content, penalties — and how to fix each one.",
    excerpt: "If your website doesn't appear on Google, one of these 10 issues is usually the reason. Here's how to check each one and fix it, step by step.",
    keywords: "why is my website not showing on google, how to submit website to google, what is google search console, how to rank website on first page of google",
    content: `If your website isn't showing on Google, the cause is usually one of two things: Google **hasn't indexed** your pages yet (it doesn't know they exist or isn't allowed to store them), or your pages are indexed but **don't rank** high enough to be seen. The quickest way to tell is to search \`site:yourdomain.com\` on Google — if nothing appears, it's an indexing problem; if pages appear but not for your keywords, it's a ranking problem.

## 1. Your website is very new

Google can take days to weeks to discover a new site. **Fix:** add your site to **Google Search Console**, submit your XML sitemap, and use URL Inspection → "Request indexing" for your most important pages.

## 2. A "noindex" tag is blocking it

Some website builders and WordPress settings add a noindex tag during development ("Discourage search engines" in WordPress). **Fix:** check your page source for \`noindex\` and turn off that setting.

## 3. robots.txt is blocking Google

A line like \`Disallow: /\` in your robots.txt tells crawlers to stay away. **Fix:** open yourdomain.com/robots.txt and remove rules that block important pages.

## 4. Your pages can't be crawled or rendered

If your content only appears after JavaScript runs, or important links are buried, Google may struggle. **Fix:** make sure key content is in the page's HTML (server-side rendering) and every important page is linked from your menu or other pages.

## 5. There is no sitemap or internal linking

Pages with no links pointing to them ("orphan pages") are hard to discover. **Fix:** link to every service and article from relevant pages, and keep your sitemap updated.

## 6. The content is thin or duplicated

Pages with very little text, or copied content, are often not indexed or ranked. **Fix:** write one genuinely helpful page per topic that answers what customers want to know.

## 7. You're targeting keywords that are too competitive

A new site rarely ranks immediately for "digital marketing agency in Nepal". **Fix:** start with specific, long-tail searches ("logo design for restaurants in Kathmandu") and build authority over time.

## 8. Your website is slow or broken on mobile

Google uses the mobile version of your site. **Fix:** test with PageSpeed Insights and fix slow loading, layout shifts and mobile usability issues.

## 9. Your site has few links or mentions

Without other websites referencing yours, Google has little reason to trust it. **Fix:** get listed in relevant directories, partner sites and local media — never buy links.

## 10. A manual action or security issue

Hacked content, spam links or fake reviews can lead to penalties. **Fix:** check **Security & Manual Actions** in Search Console, clean up the issue and request a review.

## Quick checklist

- \`site:yourdomain.com\` shows your pages
- Search Console set up, sitemap submitted, no errors
- No noindex tags or robots.txt blocks on important pages
- Each service has its own helpful page
- Site is fast and mobile-friendly
- Google Business Profile is verified

## How long until my site appears?

After fixing indexing issues, pages often appear within days. Ranking well for competitive searches takes months of content and authority building. Learn the basics in [what is SEO](/blog/what-is-seo-guide-for-businesses-in-nepal).

## Frequently asked questions

### Can I pay Google to index my site faster?
No. Indexing is free and can't be bought. Google Ads can show your site immediately, but as paid ads, not organic results.

### Why does my site show up for my name but not my services?
That's a ranking issue: your service pages need clearer content, better structure and more authority.

## Get a free website check

[See our SEO services](/services/seo-services-in-nepal) or [contact us](/#contact) and we'll check why your site isn't showing.`,
  },
  {
    slug: "how-to-choose-web-design-company-nepal",
    title: "How to Choose a Web Design Company in Nepal: 12 Questions to Ask",
    metaTitle: "How to Choose a Web Design Company in Nepal",
    metaDescription: "Choosing a web design company in Nepal? Ask these 12 questions about portfolio, ownership, SEO, speed, support and pricing before you sign — plus red flags to avoid.",
    excerpt: "Hiring a web design company in Nepal? These 12 questions help you compare agencies fairly, protect your ownership and avoid paying twice for the same website.",
    keywords: "how to choose a web design company in nepal, top web development companies in nepal, hire web developer nepal",
    content: `The right web design company in Nepal is one that understands your business goals, shows real live work, builds a fast and SEO-ready website, gives you full ownership, and supports you after launch. Price matters, but the cheapest quote often becomes the most expensive when the site has to be rebuilt. Use the 12 questions below to compare agencies fairly.

## 1. Can I see live websites you've built?

Mockups are easy to make. Ask for links to live projects similar to yours and check them on your phone. Are they fast? Easy to use? Still online?

## 2. Who will own the website, domain and hosting?

You should own your domain, hosting account, website files and content. Avoid companies that register your domain in their own name.

## 3. Is the design custom or a template?

Both can work, but you should know what you're paying for. A custom design reflects your brand and is built around your customers.

## 4. Will the website be mobile-first and fast?

Most visitors in Nepal browse on mobile data. Ask for the PageSpeed Insights score of a past project.

## 5. Is SEO included?

At minimum: unique page titles and descriptions, proper headings, a sitemap, Google Search Console setup, fast loading and clean URLs. Redesigns also need redirects so you don't lose existing rankings.

## 6. Can I edit the content myself?

If you'll update pages or publish blog posts, ask which content management system (CMS) is used and whether training is included.

## 7. What exactly is included in the price?

Number of pages, design revisions, content writing, images, contact forms, payment integration, hosting and training. Get it in writing. Compare with our [website design cost guide](/blog/website-design-cost-in-nepal).

## 8. What's the timeline?

A business website typically takes 3–4 weeks and an e-commerce site 6–8 weeks, depending on content and feedback speed.

## 9. What support do you offer after launch?

Ask about bug fixes, updates, backups, security monitoring and the cost of maintenance after the first month.

## 10. Can you integrate the tools I need?

eSewa and Khalti payments, booking systems, WhatsApp, Google Maps, CRM or email marketing. See [how eSewa and Khalti integration works](/blog/how-to-accept-esewa-khalti-payments-on-website).

## 11. Who will actually work on my project?

Will you speak with the designer and developer, or only a salesperson? Who is your contact during the project?

## 12. How will you measure success?

A good partner talks about enquiries, sales and rankings — not just how the site looks.

## Red flags to avoid

- No live portfolio, only screenshots
- Domain registered in the agency's name
- No contract or written scope
- Prices that seem too good to be true with no explanation
- "Guaranteed #1 on Google"
- No answer about support after launch

## Freelancer or agency?

A freelancer can be a good, affordable choice for a simple site. An agency usually offers a team (design, development, SEO, content), more reliable timelines and ongoing support — useful for e-commerce, custom features or businesses that also need marketing.

## Frequently asked questions

### How much should I pay for a website in Nepal?
It depends on pages and features. See our [website design cost in Nepal guide](/blog/website-design-cost-in-nepal).

### Should my web designer also do SEO?
Ideally yes, or at least build the site SEO-ready. Fixing SEO problems after launch costs more.

## Talk to us

[See our web design & development service](/services/web-design-evelopment) or [contact us](/#contact) for a free consultation — we're happy to answer all 12 questions.`,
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
