import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { QuickContact } from '@/components/quick-contact'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { getSiteSettings } from '@/app/actions/settings'
import { db } from '@/lib/db'
import { aboutTeam } from '@/lib/db/schema'
import { asc } from 'drizzle-orm'
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/seo'
import { Tilt3D } from '@/components/tilt-3d'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Only used for decorative numerals, so don't compete with Inter for early bandwidth.
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });

export const metadata: Metadata = {
  title: {
    default: 'DrillThru | Web Design, Web Development & Digital Marketing Agency in Nepal',
    template: '%s | DrillThru',
  },
  description: 'DrillThru is a web design, web development and digital marketing agency in Nepal. Professional website design, SEO, Google Ads, Meta Ads and branding for businesses in Kathmandu, Lalitpur and across Nepal.',
  keywords: [
    // Core keywords
    'web design Nepal', 'web development Nepal', 'website design and development Nepal',
    'website design Kathmandu', 'web development agency Nepal', 'web design agency Kathmandu',
    // SEO keywords
    'SEO agency Nepal', 'SEO services Nepal', 'search engine optimization Nepal',
    'local SEO Kathmandu', 'SEO company Nepal', 'Google ranking Nepal',
    // Digital marketing
    'digital marketing Nepal', 'digital marketing agency Nepal', 'online marketing Nepal',
    'social media marketing Nepal', 'content marketing Nepal',
    // Paid advertising
    'Google Ads Nepal', 'Google Ads management Nepal', 'PPC agency Nepal',
    'Meta Ads Nepal', 'Facebook Ads Nepal', 'Instagram Ads Nepal', 'paid advertising Nepal',
    // Technical
    'e-commerce website Nepal', 'WordPress development Nepal', 'React development Nepal',
    'Next.js development Nepal', 'custom website Nepal', 'responsive web design Nepal',
    // Brand + misc
    'DrillThru', 'marketing agency Nepal', 'brand identity Nepal', 'creative agency Nepal',
  ],
  authors: [{ name: 'DrillThru', url: SITE_URL }],
  creator: 'DrillThru',
  publisher: 'DrillThru',
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'DrillThru',
    title: 'DrillThru | Web Design, Web Development & Digital Marketing Agency in Nepal',
    description: 'Web design, development and digital marketing agency in Nepal. Professional websites, SEO, Google Ads, Meta Ads and branding that drive real results for Nepali businesses.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DrillThru | Web Design, Web Development & Digital Marketing Agency in Nepal',
    description: 'Web design, development and digital marketing agency in Nepal. Professional websites, SEO, Google Ads, Meta Ads and branding.',
    images: [DEFAULT_OG_IMAGE.url],
  },
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icon.jpeg',
    apple: '/icon.jpeg',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a14',
  width: 'device-width',
  initialScale: 1,
}

type TeamRow = { name: string; role: string; linkedin: string | null; github: string | null }

async function getTeam(): Promise<TeamRow[]> {
  try {
    return await db
      .select({ name: aboutTeam.name, role: aboutTeam.role, linkedin: aboutTeam.linkedin, github: aboutTeam.github })
      .from(aboutTeam)
      .orderBy(asc(aboutTeam.order))
  } catch {
    return []
  }
}

function buildSiteJsonLd(settings: Record<string, string>, team: TeamRow[]) {
  const sameAs = [settings.facebookUrl, settings.instagramUrl, settings.linkedinUrl, settings.twitterUrl]
    .map((u) => u?.trim())
    .filter((u): u is string => Boolean(u && /^https?:\/\//.test(u)))
  const locality = settings.contactLocationLine1?.trim()
  const [street, city] = locality?.includes(",")
    ? [locality.slice(0, locality.lastIndexOf(",")).trim(), locality.slice(locality.lastIndexOf(",") + 1).trim()]
    : [undefined, locality]

  const services = [
    ["Web Design and Development", "Custom responsive websites, e-commerce stores and web applications built with Next.js and React."],
    ["SEO Services", "Technical SEO, local SEO, on-page optimization, content strategy and link building."],
    ["Digital Marketing", "Social media marketing, content marketing and email campaigns."],
    ["Google Ads Management", "Search, display, shopping and YouTube ad campaigns with conversion tracking."],
    ["Meta Ads Management", "Facebook and Instagram advertising for awareness, leads and sales."],
    ["Brand Identity Design", "Logo design, visual identity systems and brand guidelines."],
  ]

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: "DrillThru",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.jpeg`,
        image: `${SITE_URL}/icon.jpeg`,
        description:
          "DrillThru is a web design, web development and digital marketing agency in Nepal offering website design and development, SEO, Google Ads, Meta Ads and brand identity services.",
        ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
        ...(settings.contactPhoneHref ? { telephone: settings.contactPhoneHref } : {}),
        address: {
          "@type": "PostalAddress",
          ...(street ? { streetAddress: street } : {}),
          ...(city ? { addressLocality: city } : {}),
          addressCountry: "NP",
        },
        areaServed: { "@type": "Country", name: "Nepal" },
        ...(sameAs.length ? { sameAs } : {}),
        ...(team.length
          ? {
              employee: team.map((m) => {
                const links = [m.linkedin, m.github].filter((u): u is string => Boolean(u && /^https?:\/\//.test(u)))
                return {
                  "@type": "Person",
                  name: m.name.trim(),
                  jobTitle: m.role.trim(),
                  ...(links.length ? { sameAs: links } : {}),
                }
              }),
            }
          : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital services",
          itemListElement: services.map(([name, description]) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, description },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "DrillThru",
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
    ],
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [settings, team] = await Promise.all([getSiteSettings(), getTeam()])

  return (
    <html lang="en" className="bg-background" data-scroll-behavior="smooth">
      <head>
        <meta name="google-site-verification" content="XuRfUWO7u8XE2PyvZjuBpAj0tuVMIKk-XXpibPVltQE" />
        {/* GA loads after the page is idle (lazyOnload) so its ~180 KB of JS doesn't
            compete with hydration on slow phones; the dataLayer queue still records
            the page_view once it arrives. */}
        <Script
          id="gtag-script"
          async
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-FSPQW4F9Z5"
        />
        <Script
          id="gtag-inline"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FSPQW4F9Z5');
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`} suppressHydrationWarning>
        {/* Organization + WebSite JSON-LD (built from site settings so NAP stays consistent) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSiteJsonLd(settings, team)) }}
        />
        {children}
        <WhatsAppFloat />
        <Tilt3D />
        <QuickContact />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
