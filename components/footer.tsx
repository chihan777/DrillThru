import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"
import { asc, eq } from "drizzle-orm"
import { getSiteSettings } from "@/app/actions/settings"
import { db } from "@/lib/db"
import { servicePages } from "@/lib/db/schema"
import { WhatsAppIcon } from "./whatsapp-icon"

const footerLinks = {
  company: [
    { label: "About Us", href: "/#about" },
    { label: "Our Work", href: "/#work" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
}

/** Footer service links point at the real service pages (crawlable internal links). */
async function getServiceLinks() {
  try {
    const rows = await db
      .select({ title: servicePages.title, slug: servicePages.slug })
      .from(servicePages)
      .where(eq(servicePages.published, true))
      .orderBy(asc(servicePages.order), asc(servicePages.id))
    if (rows.length) {
      return rows.map((r) => ({ label: r.title.replace(/\s+in Nepal$/i, ""), href: `/services/${r.slug}` }))
    }
  } catch {
    // DB unavailable – fall back to the services section
  }
  return [{ label: "All Services", href: "/#services" }]
}

export async function Footer() {
  const [settings, serviceLinks] = await Promise.all([getSiteSettings(), getServiceLinks()])

  const socialLinks = [
    { icon: Facebook, href: settings.facebookUrl, label: "Facebook" },
    { icon: Twitter, href: settings.twitterUrl, label: "Twitter" },
    { icon: Linkedin, href: settings.linkedinUrl, label: "LinkedIn" },
    { icon: Instagram, href: settings.instagramUrl, label: "Instagram" },
    { icon: WhatsAppIcon, href: settings.whatsappUrl, label: "WhatsApp" },
  ]

  return (
    <footer className="relative border-t border-border bg-background">
      {/* Top accent glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#84cc16]/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 inline-flex items-center gap-2">
              <img src="/logo-96.webp" width={96} height={96} alt="" className="h-10 w-10 rounded-lg object-cover" />
              <span className="text-xl font-bold tracking-tight">DrillThru</span>
            </Link>
            <p className="mb-6 text-sm text-muted-foreground">
              {settings.footerDescription}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.filter((social) => social.href?.trim()).map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/[0.08] bg-secondary p-2.5 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-[#84cc16] hover:bg-[#84cc16] hover:text-[#0a0a0a] hover:shadow-lg hover:shadow-[#84cc16]/30"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="mb-4 font-semibold">Services</h2>
            <ul className="space-y-1">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-sm text-muted-foreground transition-colors hover:text-[#84cc16]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="mb-4 font-semibold">Company</h2>
            <ul className="space-y-1">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-sm text-muted-foreground transition-colors hover:text-[#84cc16]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="mb-4 font-semibold">Contact</h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${settings.contactEmail}`} className="inline-block py-1 transition-colors hover:text-[#84cc16]">
                  {settings.contactEmail}
                </a>
              </li>
              <li>
                <a href={`tel:${settings.contactPhoneHref}`} className="inline-block py-1 transition-colors hover:text-[#84cc16]">
                  {settings.contactPhone}
                </a>
              </li>
              <li>
                {settings.contactLocationLine1}<br />
                {settings.contactLocationLine2}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} DrillThru. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="-my-2 inline-block py-2 text-sm text-muted-foreground transition-colors hover:text-[#84cc16]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
