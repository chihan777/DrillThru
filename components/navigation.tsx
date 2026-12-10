"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  // Root-relative so the links also work from /services/* pages, which reuse this nav.
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Blog" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // While the full-screen mobile menu is open: stop the page behind it from
  // scrolling and let Escape close it.
  useEffect(() => {
    if (!isMobileMenuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMobileMenuOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <header
        className={`animate-in slide-in-from-top duration-500 ease-out fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-lg border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6 sm:py-4">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <img src="/logo-96.webp" width={96} height={96} alt="" className="h-10 w-10 rounded-lg object-cover" />
            <span className="text-xl font-bold tracking-tight">DrillThru</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>{link.label}</span>
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#84cc16] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button asChild className="bg-[#1a1a1a] text-white hover:bg-black hover:shadow-md hover:shadow-[#84cc16]/20">
              <Link href="/#contact">Get in Touch</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="relative z-50 -mr-2 flex h-11 w-11 items-center justify-center rounded-lg md:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="animate-in fade-in slide-in-from-right duration-300 fixed inset-0 z-40 overflow-y-auto bg-background md:hidden"
          >
            <div className="flex h-full flex-col items-center justify-center gap-8">
              {navLinks.map((link, index) => (
                <div
                  key={link.href}
                  style={{ animationDelay: `${index * 80}ms` }}
                  className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-300"
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-2 text-2xl font-medium text-foreground transition-colors hover:text-[#84cc16]"
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
              <div
                style={{ animationDelay: `${navLinks.length * 80}ms` }}
                className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-300"
              >
                <Button
                  asChild
                  size="lg"
                  className="mt-4 bg-[#1a1a1a] text-white hover:bg-black"
                >
                  <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)}>
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
    </>
  )
}
