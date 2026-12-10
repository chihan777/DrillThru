// Adds 6 social media / branding / speed guides (P2 informational keywords) as UNPUBLISHED drafts.
// Run from the repo root:   node --env-file=.env scripts/add-social-brand-guides.cjs
// Skips any slug that already exists, so it is safe to run twice.
const { Client } = require("pg")

const posts = [
  {
    slug: "how-to-run-facebook-ads-in-nepal",
    title: "How to Run Facebook Ads in Nepal: A Step-by-Step Guide",
    metaTitle: "How to Run Facebook Ads in Nepal (Step-by-Step)",
    metaDescription: "Learn how to run Facebook and Instagram ads in Nepal: set up Meta Business Suite and Ads Manager, pick the right objective, target your audience, pay for ads and track results.",
    excerpt: "A practical, step-by-step guide to running Facebook and Instagram ads in Nepal — from setting up Ads Manager and choosing an objective to targeting, payment and tracking results.",
    content: `To run Facebook ads in Nepal, you need a Facebook Page, a Meta Business account with Ads Manager, a payment method (usually an international card from a Nepali bank), and a clear goal for your campaign. You then create a campaign in Ads Manager by choosing an objective, defining your audience and budget, and uploading your ad creative. Here's each step in order.

## Step 1: Set up your Page and business account

- Create a **Facebook Page** for your business (and connect your **Instagram professional account** if you want to advertise there too).
- Create a business account in **Meta Business Suite** and add your Page, Instagram account and an ad account.
- Add team members with the right roles, so access isn't tied to one person's profile.

## Step 2: Add a payment method

Meta ads are paid by card. Most Nepali businesses use an international (dollar) card issued by a Nepali bank, within the bank's limits. Add it in your ad account's **Payment settings**.

## Step 3: Install the Meta Pixel

If you have a website, install the **Meta Pixel** (from Events Manager) and set up events such as Lead, Contact or Purchase. Without tracking, Meta can't optimize for real results, and you can't see which ads bring customers.

## Step 4: Choose the right campaign objective

In **Ads Manager**, click Create and pick the objective that matches your goal:

- **Awareness** — reach as many relevant people as possible
- **Traffic** — send people to your website
- **Engagement** — get messages on Messenger, WhatsApp or Instagram, or video views
- **Leads** — collect enquiries with instant forms or on your website
- **Sales** — drive purchases on your online store

For most local businesses, **Engagement (messages)** or **Leads** works better than chasing likes.

## Step 5: Define your audience

- **Location** — a city, an area around your shop, or all of Nepal
- **Age and gender** — only if it truly matters for your product
- **Interests and behaviours** — keep it reasonably broad; Meta's delivery system finds buyers well when it has room to learn
- **Custom audiences** — website visitors, people who engaged with your Page, or customer lists
- **Lookalike audiences** — people similar to your best customers

## Step 6: Set your budget and schedule

Choose a daily or lifetime budget. Give a new campaign at least one to two weeks to exit Meta's learning phase before judging it. See our [Facebook & Instagram ads cost guide](/blog/facebook-ads-cost-in-nepal) for typical budgets.

## Step 7: Create ads that stop the scroll

- Use **short vertical videos** and Reels — they often perform best
- Show the product or result in the first second
- Write a clear headline and a single call to action
- Create **several versions** so Meta can find the winner
- Follow Meta's advertising policies to avoid rejection

## Step 8: Launch, monitor and optimize

Check results every few days: cost per result, click-through rate and the quality of leads. Pause weak ads, add new creatives, and move budget to what works. Reply to messages quickly — leads go cold fast.

## Boost post or Ads Manager?

Boosting is quick but limited. Ads Manager gives full control over objectives, audiences, placements and testing, and usually better results for the same money.

## Frequently asked questions

### Why was my ad rejected?
Common reasons are prohibited content, misleading claims, before-and-after images in restricted categories, or a landing page that doesn't work. Edit the ad to follow Meta's policies and request a review.

### Why is my ad not delivering?
Your audience may be too narrow, your budget too low, or your ad still in review. Broaden targeting and check the ad's status.

### Is Google Ads better than Facebook Ads?
It depends on your product. Read [Google Ads vs Facebook Ads for Nepali businesses](/blog/google-ads-vs-facebook-ads-nepal).

## Let us run your ads

[See our Meta Ads service](/services/meta-ads-facebook-instagram) or [contact us](/#contact) for a campaign plan.`,
  },
  {
    slug: "how-to-grow-instagram-followers-nepal",
    title: "How to Grow Instagram Followers in Nepal (Without Buying Fake Ones)",
    metaTitle: "How to Grow Instagram Followers in Nepal Organically",
    metaDescription: "Practical ways to grow real Instagram followers for your business in Nepal: profile setup, Reels, content pillars, hashtags, collaborations and using Insights.",
    excerpt: "Real, practical ways to grow genuine Instagram followers for your business in Nepal — from optimizing your profile and posting Reels to collaborations and reading Insights.",
    content: `The fastest way to grow real Instagram followers in Nepal is to post **useful or entertaining Reels consistently**, make your profile clear about what you offer, engage with your community every day, and collaborate with creators and brands your audience already follows. Buying followers doesn't work: fake accounts don't engage, which tells Instagram your content isn't interesting and reduces your reach.

## 1. Switch to a professional account

Use a **Business or Creator account** to get Insights (analytics), contact buttons and the ability to run ads.

## 2. Make your profile convert visitors

- A clear profile photo (your logo or face)
- A name field that includes what you do, e.g. "Momo House | Lalitpur"
- A bio that says who you help, what you offer and where
- A link to your website, menu, booking page or WhatsApp
- **Highlights** for products, prices, reviews and FAQs

## 3. Post Reels consistently

Reels are the main way new people discover accounts. Aim for a schedule you can keep — consistency beats bursts.

**Reel ideas for businesses:**

- Behind the scenes of making your product
- Before-and-after results
- Quick tips your customers find useful
- Answering common customer questions
- Customer reactions and testimonials (with permission)
- Trends adapted to your business

## 4. Plan content pillars

Choose 3–5 themes you post about regularly, for example: **education** (tips), **proof** (results, reviews), **personality** (team, culture), **offers** (products and promotions). This keeps your feed varied and on-brand.

## 5. Use captions and hashtags wisely

Write captions that add context and end with a question or call to action. Use a small set of relevant hashtags — a mix of local (e.g. location-based) and topic hashtags — rather than dozens of unrelated ones. Add your location to posts.

## 6. Engage, don't just post

Reply to comments and DMs quickly, comment on posts from your community, and share customer content in Stories. Engagement builds relationships and signals that your account is active.

## 7. Collaborate

Partner with local creators, complementary businesses and events. **Collab posts** appear on both accounts, putting you in front of an audience that already trusts the other account.

## 8. Find the best time to post — from your own data

There is no single best time for everyone. Open **Insights → Total followers → Most active times** to see when your audience is online, and test posting around those times.

## 9. Promote your best posts

Once a Reel performs well organically, putting a small ad budget behind it can bring in new, relevant followers. See [how to run Facebook and Instagram ads in Nepal](/blog/how-to-run-facebook-ads-in-nepal).

## 10. Measure what matters

Track reach, saves, shares, profile visits, link clicks and — most importantly — enquiries and sales. Followers are useful only if they become customers.

## Frequently asked questions

### How long does it take to grow on Instagram?
Most accounts need a few months of consistent posting to see steady growth. One viral Reel helps, but consistency builds a loyal audience.

### Should I post in Nepali or English?
Post in the language your customers use. Many Nepali brands mix both successfully.

### Is it worth buying followers?
No. Fake followers hurt engagement, reach and credibility.

## Want help with Instagram?

[See our digital marketing services](/services/digital-marketing-agency-in-nepal) or [contact us](/#contact) for a social media plan.`,
  },
  {
    slug: "social-media-marketing-strategy-small-business-nepal",
    title: "Social Media Marketing Strategy for Small Businesses in Nepal",
    metaTitle: "Social Media Marketing Strategy for Small Business",
    metaDescription: "Build a social media marketing strategy for your small business in Nepal: set goals, choose platforms, plan a content calendar, budget for ads and measure results.",
    excerpt: "A simple, step-by-step social media strategy for small businesses in Nepal — goals, the right platforms, a content calendar, ads and how to measure what works.",
    content: `A social media marketing strategy is a simple plan that answers five questions: **what you want to achieve, who you're talking to, which platforms you'll use, what you'll post, and how you'll measure results.** For small businesses in Nepal, a focused strategy on one or two platforms, run consistently, almost always beats trying to be everywhere at once.

## Step 1: Set clear goals

Pick one or two goals and attach a number to them, for example:

- Get 30 enquiries per month through Messenger and WhatsApp
- Increase online orders by 20% in three months
- Fill 50 seats for an event

Likes and followers can be signals, but your goals should connect to revenue.

## Step 2: Know your audience

Write down who your ideal customers are: age, location, language, what problems they have and what makes them buy. This decides your platform, tone and content.

## Step 3: Choose the right platforms

- **Facebook** — broad reach across age groups; strong for local businesses, events and Messenger enquiries
- **Instagram** — visual products, food, fashion, beauty, travel and younger audiences
- **TikTok** — short entertaining video and fast discovery
- **LinkedIn** — B2B services, recruitment and professional brands
- **YouTube** — tutorials, reviews and long-term searchable video

Start where your customers already spend time.

## Step 4: Plan a content calendar

Plan posts a month ahead using a simple spreadsheet. A balanced mix:

- **Educate** — tips, how-tos, answers to common questions
- **Prove** — reviews, results, case studies
- **Connect** — team, behind the scenes, community
- **Sell** — products, offers and clear calls to action

Plan around Nepali festivals and seasons — Dashain, Tihar, New Year and local events are big moments for engagement and sales.

## Step 5: Create content efficiently

Batch-create content once a week, reuse one video across Reels, TikTok and Shorts, and keep a consistent visual style with your brand colours and fonts.

## Step 6: Engage every day

Reply quickly to comments and messages. In Nepal, many sales happen in the inbox, so response time directly affects revenue.

## Step 7: Add a paid budget

Organic reach is limited. A modest ad budget behind your best content, and retargeting people who engaged, multiplies results. See our [digital marketing cost guide](/blog/digital-marketing-cost-in-nepal).

## Step 8: Measure and improve monthly

Review each month: which posts brought messages or sales, what got shared and saved, and which ads had the lowest cost per result. Do more of what works.

## Common mistakes

- Posting only promotions
- Being inconsistent for weeks at a time
- Ignoring comments and messages
- Copying other brands instead of showing your own personality
- Measuring followers instead of enquiries

## Frequently asked questions

### How often should a small business post?
Choose a frequency you can sustain — consistency matters more than volume.

### Should I hire an agency or do it myself?
Doing it yourself works if you have time and consistency. An agency helps with strategy, design, video and ads when you want to grow faster. Our article on [why digital marketing fails](/blog/why-your-digital-marketing-is-failing-drillthru) explains common pitfalls.

## Get a social media plan

[See our digital marketing services](/services/digital-marketing-agency-in-nepal) or [contact us](/#contact) for a strategy session.`,
  },
  {
    slug: "logo-design-process-what-makes-a-good-logo",
    title: "The Logo Design Process: What Makes a Good Logo (and How It's Made)",
    metaTitle: "Logo Design Process: What Makes a Good Logo",
    metaDescription: "What makes a good logo, and how do professional designers create one? The step-by-step logo design process, the qualities of strong logos and the files you should receive.",
    excerpt: "What makes a logo good, and how is a professional logo actually designed? The step-by-step process, the five qualities of strong logos and the files you should get.",
    content: `A good logo is **simple, memorable, relevant to your business, works at any size, and stays timeless.** Professional logos are not drawn in one sitting: they come from a process of research, sketching, concept development, refinement and testing, so the final mark works everywhere — from a mobile screen to a shop sign.

## The 5 qualities of a good logo

1. **Simple** — easy to recognise at a glance; complicated details disappear at small sizes.
2. **Memorable** — distinctive enough that people remember it after seeing it once.
3. **Relevant** — fits your industry, audience and personality without being a literal picture of what you sell.
4. **Versatile** — works in colour and black and white, on light and dark backgrounds, horizontally and stacked.
5. **Timeless** — avoids short-lived trends so it doesn't look dated in a few years.

## Types of logos

- **Wordmark** — your name in distinctive type
- **Lettermark** — initials or a monogram
- **Symbol / icon** — a standalone mark
- **Combination mark** — symbol plus name (the most flexible for most businesses)
- **Emblem** — text inside a shape, like a badge

## The logo design process, step by step

### 1. Discovery
The designer learns about your business, customers, competitors, values and where the logo will be used. A short brand questionnaire or workshop makes the brief clear.

### 2. Research
Competitor logos are reviewed so yours stands out rather than blending in.

### 3. Sketching and exploration
Dozens of rough ideas are sketched quickly before any are developed on a computer.

### 4. Concepts
The strongest ideas are developed into **3–5 concepts**, each exploring a different direction, and presented in context (website, business card, signage).

### 5. Refinement
Your chosen concept goes through **2–3 rounds of refinement** — shapes, spacing, typography and colour.

### 6. Testing
The logo is checked at tiny sizes (favicon, app icon), in one colour, on different backgrounds and in print.

### 7. Delivery
You receive the final files and usage guidance.

## Which files should you receive?

- **Vector files:** AI, EPS, SVG — for print, signage and resizing without losing quality
- **PNG** with transparent background — for web and social media
- **JPG and PDF**
- **Colour, black and white versions**, and horizontal and stacked layouts
- For brand identity projects: **brand guidelines** with colours (HEX, RGB, CMYK, Pantone) and fonts

Always make sure you receive full ownership of the final design.

## Common logo mistakes

- Too many colours, fonts or details
- Copying a famous logo or using stock icons
- Designing only for one size
- Choosing trendy effects that age quickly

## Frequently asked questions

### How long does logo design take?
Typically 2–3 weeks for a logo and 4–6 weeks for a full brand identity.

### How much does a logo cost?
See our [logo design and branding cost guide](/blog/logo-design-cost-in-nepal).

### What's the difference between a logo and a brand?
A logo is one element of your brand. Learn more in [how to build a brand in Nepal](/blog/how-to-build-a-brand-in-nepal).

## Design your logo with us

[See our brand identity & logo design service](/services/brand-identity-logo-design-in-nepal) or [contact us](/#contact) for a free brand consultation.`,
  },
  {
    slug: "how-to-build-a-brand-in-nepal",
    title: "How to Build a Brand in Nepal: A Step-by-Step Guide for New Businesses",
    metaTitle: "How to Build a Brand in Nepal: Step-by-Step Guide",
    metaDescription: "How to build a strong brand for your business in Nepal: positioning, naming, registration and trademark, visual identity, brand voice and consistency across every channel.",
    excerpt: "A practical guide to building a brand in Nepal — from positioning and naming to registration, trademark, visual identity, brand voice and staying consistent.",
    content: `Building a brand means deciding **what your business stands for and who it's for**, then expressing that consistently through your name, visual identity, voice and customer experience. In Nepal's competitive market, a clear brand helps customers remember you, trust you and choose you over cheaper alternatives.

## Step 1: Define your positioning

Answer these questions in one or two sentences each:

- **Who** is your ideal customer?
- **What problem** do you solve for them?
- **Why you** — what makes you different from competitors?
- **What personality** should your brand have (friendly, premium, bold, trustworthy)?

This becomes your brand foundation and guides every decision after.

## Step 2: Choose a strong name

A good brand name is easy to say in Nepali and English, easy to spell, memorable and available as a domain and social media handle. Check that no one else is using it in your industry.

## Step 3: Register your business and protect your brand

- Register your company with the **Office of Company Registrar (OCR)**, or your firm with the relevant local authority, and get your PAN/VAT.
- Register your **trademark** (name and logo) with the **Department of Industry** to protect it.
- Secure your **domain name** (.com and/or .com.np) and your social media handles early.

## Step 4: Create your visual identity

Your visual identity includes your logo, colour palette, typography, imagery style and graphic elements. Use professional design, so it looks credible everywhere. Read about [the logo design process](/blog/logo-design-process-what-makes-a-good-logo).

### How to choose brand colours
Pick one main colour that fits your personality and stands out from competitors, plus one or two supporting colours and neutrals. Make sure text remains readable on them.

## Step 5: Define your brand voice

Decide how you speak: formal or casual, playful or serious, English, Nepali or both. Write a few example sentences and words you do and don't use, so everyone on your team writes the same way.

## Step 6: Document it in brand guidelines

Brand guidelines collect your logo rules, colours, fonts, voice and examples in one place — essential when designers, printers or new staff work on your brand.

## Step 7: Be consistent everywhere

Apply your brand to your website, social media, packaging, signage, uniforms, invoices and customer messages. Consistency is what turns a logo into a recognisable brand.

## Step 8: Deliver on your promise

Your brand is ultimately what customers say about you. Great service, reliable quality and honest communication build reputation — and reviews — that no logo can replace.

## Frequently asked questions

### When should a business rebrand?
When your brand no longer reflects what you offer, looks outdated, confuses customers, or you're moving into a new market.

### How much does branding cost?
See our [logo design and branding cost guide](/blog/logo-design-cost-in-nepal).

### Do small businesses need brand guidelines?
Even a one-page guide with your logo, colours and fonts keeps everything consistent as you grow.

## Build your brand with us

[See our brand identity & logo design service](/services/brand-identity-logo-design-in-nepal) or [contact us](/#contact) for a free brand consultation.`,
  },
  {
    slug: "why-is-my-website-slow-how-to-speed-up",
    title: "Why Is My Website Slow? How to Speed It Up (Core Web Vitals Explained)",
    metaTitle: "Why Is My Website Slow? How to Speed It Up",
    metaDescription: "Find out why your website is slow and how to fix it: images, hosting, plugins and code, plus Core Web Vitals (LCP, INP, CLS) explained in plain English.",
    excerpt: "Is your website slow? The most common causes — heavy images, cheap hosting, too many plugins, bloated code — how to fix them, and Core Web Vitals explained simply.",
    content: `Most slow websites are slow for a handful of reasons: **oversized images, slow hosting, too many plugins or scripts, and code that isn't optimized.** Speed matters because visitors leave slow pages — especially on mobile data — and Google uses page experience signals, including **Core Web Vitals**, when ranking pages. The good news: most speed problems can be fixed without changing your design.

## How to check your website speed

Test your page with **Google PageSpeed Insights** (pagespeed.web.dev). Look at the mobile results first, and at the **Core Web Vitals** section, which shows real-user data when your site has enough traffic.

## What are Core Web Vitals?

Core Web Vitals are three measurements Google uses to judge the experience of loading and using a page:

- **LCP — Largest Contentful Paint:** how fast the main content appears. Good: **2.5 seconds or less**.
- **INP — Interaction to Next Paint:** how quickly the page responds when someone taps or clicks. Good: **200 milliseconds or less**.
- **CLS — Cumulative Layout Shift:** how much the layout jumps around while loading. Good: **0.1 or less**.

## 10 common reasons your website is slow

1. **Huge images** — photos uploaded straight from a camera or phone
2. **Images embedded inside the page code** instead of served as optimized files
3. **Slow or overloaded shared hosting**
4. **Too many plugins** (WordPress) or third-party scripts
5. **Heavy page builders and themes**
6. **No caching**
7. **No CDN**, so files travel far to reach visitors
8. **Large JavaScript files** that block the page
9. **Web fonts** loaded inefficiently
10. **Pop-ups, chat widgets and trackers** loading before the main content

## How to speed up your website

### Optimize images
Resize images to the size they're displayed, compress them, and use modern formats like **WebP or AVIF**. Lazy-load images below the fold.

### Upgrade hosting
Move from crowded shared hosting to faster hosting or a modern platform with a global CDN.

### Reduce plugins and scripts
Remove plugins and tracking scripts you don't need; load the rest after the main content.

### Enable caching and a CDN
Caching serves pages faster to repeat visitors; a CDN serves files from locations closer to them.

### Fix layout shifts
Set sizes for images, videos and ads so the layout doesn't jump.

### Improve responsiveness
Break up long JavaScript tasks and remove heavy scripts that slow down taps and clicks (improves INP).

## How to speed up a WordPress website

- Use a lightweight theme
- Install a reputable caching plugin
- Compress and convert images to WebP
- Remove unused plugins
- Keep WordPress, themes and plugins updated
- Choose quality hosting

## Does website speed affect SEO?

Yes. Page experience, including Core Web Vitals, is part of how Google evaluates pages, and faster sites keep more visitors, which improves conversions. Speed alone won't outrank better content, but a slow site holds good content back. See [why your website may not be showing on Google](/blog/why-is-my-website-not-showing-on-google).

## Frequently asked questions

### Will speed optimization change my design?
Usually not. Most improvements happen in images, code and server settings.

### How fast should my website load?
Aim for the main content to appear within about 2.5 seconds on mobile.

## Get a free speed audit

[See our website performance optimization service](/services/website-performance) or [contact us](/#contact) for a free speed audit.`,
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
