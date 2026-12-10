# Blog SEO & GEO pass — before/after report

Date: 11 December 2026. All 19 posts in `blog_posts` were updated and **published** (17 were drafts, 2 were already live).
Backup of every post before the change: `scripts/backup-blog-posts-1796927451508.json`.
Data and scripts: `scripts/blog-seo-data.cjs` (keywords, titles, descriptions, alt text), `scripts/publish-blog-seo.cjs` (applies it), `scripts/blog-covers/` (cover generator), `scripts/blog-content/` (rewritten post 1).

## What changed for every post

- **Target keyword + 5 secondary keywords**, taken from `docs/seo-keywords.csv` / `docs/target-keywords-100.csv` and stored in new `focusKeyword` / `secondaryKeywords` columns (editable in the admin editor).
- **Meta title ≤ 60 characters** and **meta description ≤ 155 characters**, each containing the target keyword or a close variant.
- **Card excerpt** (shown on /blog cards, in llms.txt and under the post title) rewritten to ≤ 160 characters.
- **Cover image**: 1200×630 WebP, 21–32 KB, branded design per topic; served at a descriptive URL such as `/media/post-cover/3/<hash>/seo-cost-in-nepal.webp` (after the next deploy), with keyword-rich **alt text** stored in the new `coverImageAlt` column.
- **Intro**: where the first paragraph didn't contain the target keyword, it now does (12 posts).
- **Post 1** (“Why Your Digital Marketing Is Not Working”) was fully rewritten: direct-answer intro, six H2 sections, checklist, FAQ, internal links to 3 posts and 2 service pages. The unsupported “millions of marketing dollars” claim was removed.
- Post 16 got an extra internal link to the Instagram guide.

## Site-wide SEO/GEO changes (code — live after the next deploy)

- Post pages: `og:image`/`twitter:image` now use the cover (with width, height and alt), plus `keywords`, `article:tag`, author.
- JSON-LD on each post: `BlogPosting` (with ImageObject, keywords, about, wordCount, isPartOf Blog), `BreadcrumbList` and **`FAQPage`** built automatically from the post's “Frequently asked questions” section.
- /blog: `Blog` JSON-LD listing every post; cards use the cover alt text, 1200×630 aspect ratio and a 3-line description.
- sitemap.xml: image entries for every post cover (Google Images).
- Admin post editor: new fields for **URL slug**, **cover image upload** (auto-cropped to 1200×630 WebP), **alt text**, **focus keyword** and **secondary keywords**, plus keyword checks in the SEO score. Fixed a bug where saving a post rewrote its URL from the title.

## Per-post before / after

### 1. Why Your Digital Marketing Is Not Working (and How to Fix It)

URL: `/blog/why-your-digital-marketing-is-failing-drillthru` · was already published · 1007 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **why your digital marketing is not working** |
| Secondary keywords | — | digital marketing not working, why marketing campaigns fail, digital marketing mistakes, how to fix digital marketing, how to measure digital marketing roi |
| Meta title | Why Your Digital Marketing Is Failing (and How to Fix It) (57) | Why Your Digital Marketing Is Not Working (+ Fixes) (51) |
| Meta description | Stop wasting budget on clicks that don't convert. Discover why campaigns fail and how DrillThru combines tech and marketing for honest, measurable growth. (154) | Why is your digital marketing not working? 6 common reasons campaigns fail, from slow websites to no tracking, and how to fix each one. (135) |
| Card excerpt | Stop wasting budget on clicks that don't convert. Discover why campaigns fail and how DrillThru combines tech and marketing for honest, measurable growth. | Getting clicks but no customers? The six most common reasons digital marketing stops working — and the practical fixes that turn ad spend into real leads. |
| Cover image | none | why-your-digital-marketing-is-failing-drillthru.webp (1200x630, 29.7 KB) |
| Image alt text | — | Leaking marketing funnel illustration showing why your digital marketing is not working |

### 2. Website Development Cost in Nepal: Website & E-commerce Price Guide

URL: `/blog/website-development-cost-in-nepal` · draft → **published** · 860 words

| | Before | After |
|---|---|---|
| Target keyword | — | **website development cost in nepal** |
| Secondary keywords | — | website design cost in nepal, ecommerce website cost in nepal, website price in nepal, wordpress website cost in nepal, website maintenance cost in nepal |
| Meta title | Website Development Cost in Nepal (incl. E-commerce) (52) | Website Development Cost in Nepal (Price Guide) (47) |
| Meta description | How much does website development cost in Nepal? Prices for business websites, e-commerce websites, WordPress, redesigns, hosting and maintenance, and what drives the cost. (172) | How much does website development cost in Nepal? Prices for business sites, e-commerce, WordPress, redesigns, hosting and maintenance explained. (144) |
| Card excerpt | How much does a website cost in Nepal? A clear breakdown of business website, e-commerce, WordPress, redesign, hosting and maintenance costs — and how to avoid paying for the wrong things. | What a website really costs in Nepal: business sites, e-commerce stores, WordPress, redesigns, hosting and maintenance — and how to compare quotes fairly. |
| Cover image | none | website-development-cost-in-nepal.webp (1200x630, 24.9 KB) |
| Image alt text | — | Website development cost in Nepal price guide with browser window and NPR price tag |

### 3. SEO Cost in Nepal: How Much Should You Pay for SEO?

URL: `/blog/seo-cost-in-nepal` · draft → **published** · 584 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **seo cost in nepal** |
| Secondary keywords | — | seo services cost in nepal, monthly seo cost in nepal, local seo cost in nepal, seo packages in nepal, seo audit cost in nepal |
| Meta title | SEO Cost in Nepal: Monthly SEO Prices Explained (47) | SEO Cost in Nepal: Monthly SEO Prices Explained (47) |
| Meta description | How much does SEO cost in Nepal? Typical monthly prices for local SEO and national SEO campaigns, what's included, how long results take, and red flags to avoid. (161) | How much does SEO cost in Nepal? Monthly prices for local and national SEO, what a package should include, how long results take and red flags to avoid. (152) |
| Card excerpt | How much does SEO cost in Nepal? Typical monthly pricing for local and national SEO, what you should get for your money, how long results take — and the red flags to avoid. | What SEO costs in Nepal each month, what a good package should include, how long results take — and the red flags that mean you should walk away. |
| Cover image | none | seo-cost-in-nepal.webp (1200x630, 21.1 KB) |
| Image alt text | — | SEO cost in Nepal guide with search bar, rising ranking chart and monthly price tag |

### 4. Digital Marketing Cost in Nepal: Social Media, Content & Ads Pricing

URL: `/blog/digital-marketing-cost-in-nepal` · draft → **published** · 476 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **digital marketing cost in nepal** |
| Secondary keywords | — | social media marketing cost in nepal, social media management cost in nepal, digital marketing packages in nepal, influencer marketing cost in nepal, content writing cost in nepal |
| Meta title | Digital Marketing Cost in Nepal (Pricing Guide) (47) | Digital Marketing Cost in Nepal: Pricing Guide (46) |
| Meta description | How much does digital marketing cost in Nepal? Monthly pricing for social media management, content, influencer and multi-channel campaigns, plus how to set a budget. (166) | How much does digital marketing cost in Nepal? Monthly pricing for social media management, content and multi-channel campaigns, and how to set a budget. (153) |
| Card excerpt | What does digital marketing cost in Nepal? Monthly pricing for social media management, content creation and multi-channel campaigns, and how to set a budget that pays off. | Monthly pricing for social media management, content creation and multi-channel campaigns in Nepal — plus the difference between management fees and ad budget. |
| Cover image | none | digital-marketing-cost-in-nepal.webp (1200x630, 26.5 KB) |
| Image alt text | — | Digital marketing cost in Nepal guide with social media icons, megaphone and budget chart |

### 5. Google Ads Cost in Nepal: Budget, Cost per Click and Management Fees

URL: `/blog/google-ads-cost-in-nepal` · draft → **published** · 594 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **google ads cost in nepal** |
| Secondary keywords | — | google ads per click cost in nepal, google ads management fee in nepal, ppc management cost in nepal, google ads budget for small business, how to pay for google ads in nepal |
| Meta title | Google Ads Cost in Nepal: Budget & CPC Explained (48) | Google Ads Cost in Nepal: Budget, CPC & Fees Explained (54) |
| Meta description | How much does Google Ads cost in Nepal? How ad budgets, cost per click and management fees work, what affects your costs, and how to get more leads for less. (157) | How much does Google Ads cost in Nepal? How ad budgets, cost per click and management fees work, what drives costs and how to lower your cost per lead. (151) |
| Card excerpt | How much does Google Ads cost in Nepal? How budgets, cost per click and management fees work, what drives your costs, and practical ways to lower cost per lead. | How Google Ads pricing works in Nepal: ad budgets, cost per click, management fees, paying from Nepal — and practical ways to lower your cost per lead. |
| Cover image | none | google-ads-cost-in-nepal.webp (1200x630, 23.4 KB) |
| Image alt text | — | Google Ads cost in Nepal explained with cost-per-click cursor, ad budget and leads chart |

### 6. Facebook & Instagram Ads Cost in Nepal: Budgets and Pricing Explained

URL: `/blog/facebook-ads-cost-in-nepal` · draft → **published** · 515 words

| | Before | After |
|---|---|---|
| Target keyword | — | **facebook ads cost in nepal** |
| Secondary keywords | — | instagram ads cost in nepal, facebook boost cost in nepal, meta ads management cost in nepal, facebook ads per day cost in nepal, boost post vs ads manager |
| Meta title | Facebook & Instagram Ads Cost in Nepal (38) | Facebook Ads Cost in Nepal: Facebook & Instagram Prices (55) |
| Meta description | How much do Facebook and Instagram ads cost in Nepal? Typical monthly ad budgets, management fees, boost vs Ads Manager, and how to get more leads from Meta ads. (161) | How much do Facebook and Instagram ads cost in Nepal? Typical monthly budgets, management fees, boosting vs Ads Manager and how to get more leads. (146) |
| Card excerpt | How much do Facebook and Instagram ads cost in Nepal? Typical monthly budgets, management fees, boosting vs Ads Manager, and how to turn ad spend into real sales. | Typical Facebook and Instagram ad budgets in Nepal, how management fees work, boosting vs Ads Manager, and how to turn ad spend into real enquiries. |
| Cover image | none | facebook-ads-cost-in-nepal.webp (1200x630, 25.7 KB) |
| Image alt text | — | Facebook ads cost in Nepal guide with phone showing a sponsored post and budget slider |

### 7. Logo Design & Branding Cost in Nepal: What You'll Pay and What You Get

URL: `/blog/logo-design-cost-in-nepal` · draft → **published** · 455 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **logo design cost in nepal** |
| Secondary keywords | — | logo cost in nepal, branding cost in nepal, brand identity cost in nepal, business card design cost in nepal, packaging design cost in nepal |
| Meta title | Logo Design Cost in Nepal & Branding Prices (43) | Logo Design Cost in Nepal & Branding Prices (43) |
| Meta description | How much does logo design cost in Nepal? Pricing for logos, full brand identity packages, business cards and packaging, what's included and how long it takes. (158) | How much does logo design cost in Nepal? Pricing for logos, brand identity packages, business cards and packaging, what's included and timelines. (145) |
| Card excerpt | How much does a logo or full brand identity cost in Nepal? Pricing for logos, brand packages, business cards and packaging — and what you should receive. | What a logo or full brand identity costs in Nepal, what you should receive with it, how long it takes — and why a cheap logo maker can cost more later. |
| Cover image | none | logo-design-cost-in-nepal.webp (1200x630, 27.1 KB) |
| Image alt text | — | Logo design cost in Nepal guide with vector pen tool, colour swatches and price tag |

### 8. What Is SEO? A Simple Guide for Businesses in Nepal

URL: `/blog/what-is-seo-guide-for-businesses-in-nepal` · draft → **published** · 536 words

| | Before | After |
|---|---|---|
| Target keyword | — | **what is seo** |
| Secondary keywords | — | how does seo work, types of seo, seo for small business in nepal, how long does seo take, seo checklist for new websites |
| Meta title | What Is SEO? Beginner's Guide for Nepali Businesses (51) | What Is SEO? A Beginner's Guide for Nepali Businesses (53) |
| Meta description | What is SEO and how does it work? A plain-English guide for businesses in Nepal: how Google ranks pages, the 3 types of SEO, how long it takes and a starter checklist. (167) | What is SEO and how does it work? A plain-English guide for businesses in Nepal: how Google ranks pages, the 3 types of SEO and a starter checklist. (148) |
| Card excerpt | What is SEO and how does it actually work? A plain-English guide to how Google ranks websites, the three types of SEO, how long it takes and a checklist to get started. | A plain-English guide to SEO for businesses in Nepal: how Google ranks websites, technical, on-page and off-page SEO, how long it takes and where to start. |
| Cover image | none | what-is-seo-guide-for-businesses-in-nepal.webp (1200x630, 20.8 KB) |
| Image alt text | — | What is SEO beginner's guide illustration with Google-style search bar and ranked results |

### 9. Local SEO Guide: How to Rank on Google Maps in Kathmandu

URL: `/blog/local-seo-guide-kathmandu-google-maps` · draft → **published** · 646 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **how to rank on google maps** |
| Secondary keywords | — | local seo kathmandu, local seo checklist, google business profile optimization, what is local seo, google maps ranking in nepal |
| Meta title | Local SEO Guide: Rank on Google Maps in Kathmandu (49) | How to Rank on Google Maps in Kathmandu (Local SEO) (51) |
| Meta description | How to rank your business on Google Maps in Kathmandu and across Nepal: Google Business Profile setup, reviews, citations, local pages and a step-by-step local SEO checklist. (174) | How to rank on Google Maps in Kathmandu and across Nepal: Google Business Profile, reviews, citations, local pages and a step-by-step local SEO checklist. (154) |
| Card excerpt | A step-by-step guide to ranking on Google Maps in Kathmandu and across Nepal — Google Business Profile, reviews, citations, local content and the mistakes to avoid. | A step-by-step local SEO guide to ranking on Google Maps in Kathmandu — Google Business Profile, reviews, citations, local content and mistakes to avoid. |
| Cover image | none | local-seo-guide-kathmandu-google-maps.webp (1200x630, 27.3 KB) |
| Image alt text | — | Local SEO guide showing how to rank on Google Maps in Kathmandu with map pins and star reviews |

### 10. How to Accept eSewa and Khalti Payments on Your Website

URL: `/blog/how-to-accept-esewa-khalti-payments-on-website` · draft → **published** · 594 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **esewa and khalti payment integration** |
| Secondary keywords | — | how to accept esewa payments on a website, how to integrate khalti in website, payment gateway in nepal, esewa merchant account, online payments for ecommerce in nepal |
| Meta title | How to Add eSewa & Khalti Payments to Your Website (50) | eSewa & Khalti Payment Integration for Your Website (51) |
| Meta description | A practical guide to accepting eSewa and Khalti payments on your website in Nepal: merchant accounts, how payment integration works, testing, security and costs. (161) | A practical guide to eSewa and Khalti payment integration in Nepal: merchant accounts, the payment flow, sandbox testing, security and costs. (141) |
| Card excerpt | Want customers to pay online with eSewa or Khalti? Here's how payment integration works in Nepal — merchant accounts, the payment flow, testing, security and common mistakes. | How eSewa and Khalti payment integration works in Nepal — merchant accounts, the payment flow, sandbox testing, going live and the security checks you need. |
| Cover image | none | how-to-accept-esewa-khalti-payments-on-website.webp (1200x630, 31.6 KB) |
| Image alt text | — | eSewa and Khalti payment integration on a website checkout page with mobile wallet payment |

### 11. Google Ads vs Facebook Ads: Which Is Better for Businesses in Nepal?

URL: `/blog/google-ads-vs-facebook-ads-nepal` · draft → **published** · 559 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **google ads vs facebook ads** |
| Secondary keywords | — | google ads or facebook ads in nepal, meta ads vs google ads, best ads for small business, search ads vs social ads, seo vs google ads |
| Meta title | Google Ads vs Facebook Ads: Which Is Better in Nepal? (53) | Google Ads vs Facebook Ads: Which Is Better in Nepal? (53) |
| Meta description | Google Ads or Facebook Ads? Compare intent, targeting, costs and best use cases for businesses in Nepal, and learn when to use each — or both. (142) | Google Ads vs Facebook Ads: compare intent, targeting, costs and best use cases for businesses in Nepal, and learn when to use each, or both. (141) |
| Card excerpt | Should you spend your ad budget on Google or on Facebook and Instagram? A clear comparison of how each works, what they cost and which suits your business in Nepal. | Should your ad budget go to Google or to Facebook and Instagram? A side-by-side comparison of intent, targeting, cost and which suits your business in Nepal. |
| Cover image | none | google-ads-vs-facebook-ads-nepal.webp (1200x630, 26.4 KB) |
| Image alt text | — | Google Ads vs Facebook Ads comparison chart for businesses in Nepal |

### 12. Why Is My Website Not Showing on Google? 10 Common Causes and Fixes

URL: `/blog/why-is-my-website-not-showing-on-google` · draft → **published** · 618 words

| | Before | After |
|---|---|---|
| Target keyword | — | **why is my website not showing on google** |
| Secondary keywords | — | website not indexed by google, how to submit website to google, google search console, how to get my website on google, site not appearing in search results |
| Meta title | Why Is My Website Not Showing on Google? 10 Fixes (49) | Why Is My Website Not Showing on Google? 10 Fixes (49) |
| Meta description | Website not showing on Google? Check these 10 common causes — indexing, noindex tags, robots.txt, new domains, thin content, penalties — and how to fix each one. (161) | Website not showing on Google? Check these 10 common causes, from indexing and noindex tags to robots.txt, thin content and penalties, and fix each one. (152) |
| Card excerpt | If your website doesn't appear on Google, one of these 10 issues is usually the reason. Here's how to check each one and fix it, step by step. | If your website doesn't appear on Google, one of these 10 issues is usually the cause. How to check each one, step by step, and fix it. |
| Cover image | none | why-is-my-website-not-showing-on-google.webp (1200x630, 30.1 KB) |
| Image alt text | — | Why is my website not showing on Google: empty search results under a magnifying glass |

### 13. How to Choose a Web Design Company in Nepal: 12 Questions to Ask

URL: `/blog/how-to-choose-web-design-company-nepal` · draft → **published** · 597 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **how to choose a web design company in nepal** |
| Secondary keywords | — | web design company in nepal, questions to ask a web designer, website developer in nepal, freelancer vs agency, web design agency in kathmandu |
| Meta title | How to Choose a Web Design Company in Nepal (43) | How to Choose a Web Design Company in Nepal: 12 Questions (57) |
| Meta description | Choosing a web design company in Nepal? Ask these 12 questions about portfolio, ownership, SEO, speed, support and pricing before you sign — plus red flags to avoid. (165) | How to choose a web design company in Nepal: 12 questions about portfolio, ownership, SEO, speed, support and pricing to ask before you sign. (141) |
| Card excerpt | Hiring a web design company in Nepal? These 12 questions help you compare agencies fairly, protect your ownership and avoid paying twice for the same website. | Hiring a web design company in Nepal? Use these 12 questions to compare agencies fairly, protect your ownership and avoid paying twice for one website. |
| Cover image | none | how-to-choose-web-design-company-nepal.webp (1200x630, 25.3 KB) |
| Image alt text | — | Checklist for how to choose a web design company in Nepal next to a website wireframe |

### 14. How to Run Facebook Ads in Nepal: A Step-by-Step Guide

URL: `/blog/how-to-run-facebook-ads-in-nepal` · draft → **published** · 663 words

| | Before | After |
|---|---|---|
| Target keyword | — | **how to run facebook ads in nepal** |
| Secondary keywords | — | how to pay for facebook ads in nepal, facebook ads manager guide, meta pixel setup, facebook ads for beginners, facebook ad rejected reasons |
| Meta title | How to Run Facebook Ads in Nepal (Step-by-Step) (47) | How to Run Facebook Ads in Nepal (Step-by-Step) (47) |
| Meta description | Learn how to run Facebook and Instagram ads in Nepal: set up Meta Business Suite and Ads Manager, pick the right objective, target your audience, pay for ads and track results. (176) | How to run Facebook and Instagram ads in Nepal: set up Ads Manager, add payment, choose an objective, target your audience and track results. (141) |
| Card excerpt | A practical, step-by-step guide to running Facebook and Instagram ads in Nepal — from setting up Ads Manager and choosing an objective to targeting, payment and tracking results. | A step-by-step guide to running Facebook and Instagram ads in Nepal — Ads Manager setup, payment, objectives, targeting, creatives and tracking results. |
| Cover image | none | how-to-run-facebook-ads-in-nepal.webp (1200x630, 27.9 KB) |
| Image alt text | — | How to run Facebook ads in Nepal: step-by-step Ads Manager campaign setup illustration |

### 15. How to Grow Instagram Followers in Nepal (Without Buying Fake Ones)

URL: `/blog/how-to-grow-instagram-followers-in-nepal-without-buying-fake-ones` · was already published · 557 words

| | Before | After |
|---|---|---|
| Target keyword | — | **how to grow instagram followers in nepal** |
| Secondary keywords | — | instagram marketing in nepal, instagram reels for business, grow instagram followers organically, best time to post on instagram, instagram tips for small business |
| Meta title | How to Grow Instagram Followers in Nepal Organically (52) | How to Grow Instagram Followers in Nepal Organically (52) |
| Meta description | Practical ways to grow real Instagram followers for your business in Nepal: profile setup, Reels, content pillars, hashtags, collaborations and using Insights. (159) | How to grow real Instagram followers for your business in Nepal: profile setup, Reels, content pillars, hashtags, collaborations and Insights. (142) |
| Card excerpt | Real, practical ways to grow genuine Instagram followers for your business in Nepal — from optimizing your profile and posting Reels to collaborations and reading Insights. | Practical ways to grow genuine Instagram followers for your business in Nepal — profile setup, Reels, content pillars, collaborations and reading Insights. |
| Cover image | none | how-to-grow-instagram-followers-in-nepal-without-buying-fake-ones.webp (1200x630, 25.5 KB) |
| Image alt text | — | How to grow Instagram followers in Nepal shown with a phone, Reels feed and rising follower count |

### 16. Social Media Marketing Strategy for Small Businesses in Nepal

URL: `/blog/social-media-marketing-strategy-small-business-nepal` · draft → **published** · 553 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **social media marketing strategy for small business** |
| Secondary keywords | — | social media marketing in nepal, social media content calendar, social media marketing tips, facebook marketing in nepal, how to market a business in nepal |
| Meta title | Social Media Marketing Strategy for Small Business (50) | Social Media Marketing Strategy for Small Business (50) |
| Meta description | Build a social media marketing strategy for your small business in Nepal: set goals, choose platforms, plan a content calendar, budget for ads and measure results. (163) | A social media marketing strategy for small businesses in Nepal: set goals, pick platforms, plan a content calendar, budget for ads and measure results. (152) |
| Card excerpt | A simple, step-by-step social media strategy for small businesses in Nepal — goals, the right platforms, a content calendar, ads and how to measure what works. | A simple, step-by-step social media strategy for small businesses in Nepal: goals, the right platforms, a content calendar, ads and measuring what works. |
| Cover image | none | social-media-marketing-strategy-small-business-nepal.webp (1200x630, 31.1 KB) |
| Image alt text | — | Social media marketing strategy for small business with content calendar and platform icons |

### 17. The Logo Design Process: What Makes a Good Logo (and How It's Made)

URL: `/blog/logo-design-process-what-makes-a-good-logo` · draft → **published** · 532 words

| | Before | After |
|---|---|---|
| Target keyword | — | **logo design process** |
| Secondary keywords | — | what makes a good logo, how to design a logo, types of logos, logo file formats, what files do i need for my logo |
| Meta title | Logo Design Process: What Makes a Good Logo (43) | Logo Design Process: What Makes a Good Logo (43) |
| Meta description | What makes a good logo, and how do professional designers create one? The step-by-step logo design process, the qualities of strong logos and the files you should receive. (171) | What makes a good logo, and how is one made? The step-by-step logo design process, the qualities of strong logos and the files you should receive. (146) |
| Card excerpt | What makes a logo good, and how is a professional logo actually designed? The step-by-step process, the five qualities of strong logos and the files you should get. | What makes a logo good, and how is a professional logo designed? The step-by-step process, five qualities of strong logos and the files you should get. |
| Cover image | none | logo-design-process-what-makes-a-good-logo.webp (1200x630, 24.8 KB) |
| Image alt text | — | Logo design process from pencil sketch to final vector logo with bezier curves |

### 18. How to Build a Brand in Nepal: A Step-by-Step Guide for New Businesses

URL: `/blog/how-to-build-a-brand-in-nepal` · draft → **published** · 512 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **how to build a brand in nepal** |
| Secondary keywords | — | branding in nepal, how to register a brand name in nepal, how to trademark a logo in nepal, how to choose brand colors, brand guidelines |
| Meta title | How to Build a Brand in Nepal: Step-by-Step Guide (49) | How to Build a Brand in Nepal: Step-by-Step Guide (49) |
| Meta description | How to build a strong brand for your business in Nepal: positioning, naming, registration and trademark, visual identity, brand voice and consistency across every channel. (171) | How to build a brand in Nepal: positioning, naming, registration and trademark, visual identity, brand voice and staying consistent on every channel. (149) |
| Card excerpt | A practical guide to building a brand in Nepal — from positioning and naming to registration, trademark, visual identity, brand voice and staying consistent. | A practical guide to building a brand in Nepal — positioning, naming, registration and trademark, visual identity, brand voice and consistency. |
| Cover image | none | how-to-build-a-brand-in-nepal.webp (1200x630, 24.3 KB) |
| Image alt text | — | How to build a brand in Nepal with brand guidelines, colour palette and logo mockups |

### 19. Why Is My Website Slow? How to Speed It Up (Core Web Vitals Explained)

URL: `/blog/why-is-my-website-slow-how-to-speed-up` · draft → **published** · 566 words · content edited

| | Before | After |
|---|---|---|
| Target keyword | — | **why is my website slow** |
| Secondary keywords | — | how to speed up a website, core web vitals explained, how to speed up wordpress, website speed optimization in nepal, pagespeed insights guide |
| Meta title | Why Is My Website Slow? How to Speed It Up (42) | Why Is My Website Slow? How to Speed It Up (42) |
| Meta description | Find out why your website is slow and how to fix it: images, hosting, plugins and code, plus Core Web Vitals (LCP, INP, CLS) explained in plain English. (152) | Why is your website slow? Common causes (images, hosting, plugins, code), how to fix them, and Core Web Vitals (LCP, INP, CLS) explained simply. (144) |
| Card excerpt | Is your website slow? The most common causes — heavy images, cheap hosting, too many plugins, bloated code — how to fix them, and Core Web Vitals explained simply. | Why websites get slow — heavy images, cheap hosting, too many plugins, bloated code — how to fix each one, and Core Web Vitals explained simply. |
| Cover image | none | why-is-my-website-slow-how-to-speed-up.webp (1200x630, 27.2 KB) |
| Image alt text | — | Why is my website slow illustration with a speed gauge and Core Web Vitals scores |

## Please double-check

These figures were already in the drafts (taken from DrillThru's own service-page FAQs); confirm they are current:

- Post 2: business websites from NPR 50,000; e-commerce NPR 150,000–500,000+; free .np domains via Mercantile.
- Post 3: local SEO from NPR 25,000/month; national SEO NPR 50,000–150,000/month.
- Post 4: social media management from NPR 20,000/month; campaigns NPR 50,000–200,000/month.
- Post 6: Meta ad spend from NPR 15,000/month; NPR 40,000–150,000 typical; 20% management fee.
- Post 7: logo from NPR 25,000; brand identity from NPR 50,000.
- Post 18: Office of the Company Registrar / Department of Industry steps.

## What this can and can't do

This work gives every post what search engines and AI assistants look for: a clear target keyword, a direct answer in the first paragraph, clean headings, an FAQ section with FAQPage markup, internal links, a fast and descriptive cover image, and complete metadata. Submitting the URLs (IndexNow for Bing/ChatGPT/Copilot, Search Console for Google) gets them crawled quickly, often within a day.

What nobody can promise is a #1 ranking on Google or in AI answers within 24 hours. Rankings depend on competition, the site's authority (links and mentions from other sites), and how users respond over weeks and months. New posts on a young domain typically take weeks to months to settle. Expect indexing first, then gradual movement for the less competitive, long-tail keywords (for example the “cost in Nepal” guides) before the broader ones.
