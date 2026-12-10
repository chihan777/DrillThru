import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

// Server component: the entrance and scroll-parallax effects are pure CSS
// (`.hero-*` in globals.css), so the LCP headline is in the first paint instead
// of waiting for JavaScript to hydrate. The 3D cubes and grid floor are CSS
// transforms too; `data-tilt-scene` only lets components/tilt-3d.tsx tilt them
// toward the mouse once hydrated.
export function HeroSection() {
  return (
    <section data-tilt-scene className="hero relative min-h-svh overflow-hidden bg-background">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Gradient Orbs */}
      <div
        aria-hidden
        className="hero-orb-a absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#84cc16]/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="hero-orb-b absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#a3e635]/15 blur-[100px]"
      />

      {/* Cinematic layer: anamorphic lens flare + a light sweep that crosses the frame */}
      <div aria-hidden className="hero-flare" />
      <div aria-hidden className="hero-sweep" />

      {/* 3D scene: perspective grid floor + spinning wireframe cubes (CSS only, decorative) */}
      <div aria-hidden className="hero-floor">
        <div className="hero-floor-plane" />
      </div>
      {(["hero-3d-a", "hero-3d-b"] as const).map((pos) => (
        <div key={pos} aria-hidden className={`hero-3d ${pos} opacity-70`}>
          <div className="hero-3d-rig">
            <div className="hero-ring hero-ring-1" />
            <div className="hero-ring hero-ring-2" />
            <div className="hero-cube">
              <span /><span /><span /><span /><span /><span />
            </div>
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="hero-content relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col items-center justify-center px-5 pt-24 pb-16 text-center sm:px-6 sm:pt-20">
        {/* Badge */}
        <div
          style={{ animationDelay: "100ms" }}
          className="hero-rise mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-xs backdrop-blur-sm sm:text-sm"
        >
          <Sparkles className="h-4 w-4 shrink-0 text-[#84cc16]" />
          <span className="text-muted-foreground">Nepal&apos;s Premier Web Design &amp; Digital Marketing Agency</span>
        </div>

        {/* Main Headline — LCP element: transform-only entrance so it counts as painted immediately */}
        <h1 className="hero-focus max-w-5xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Web design &amp; development that{" "}
          <span className="gradient-text">drills through</span>{" "}
          the competition
        </h1>

        {/* Subheadline */}
        <p className="hero-slide mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg md:text-xl">
          Professional website design and development, SEO services, Google Ads, Meta Ads,
          and digital marketing solutions that transform Nepali businesses into digital powerhouses.
        </p>

        {/* CTA Buttons */}
        <div style={{ animationDelay: "250ms" }} className="hero-rise mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
          <Button
            asChild
            size="lg"
            className="group h-12 bg-[#84cc16] px-8 font-semibold text-[#0a0a0a] shadow-lg shadow-[#84cc16]/25 transition-all hover:bg-[#a3e635] hover:shadow-xl hover:shadow-[#84cc16]/40"
          >
            <Link href="#contact">
              Start Your Project
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 border-white/15 bg-white/[0.02] px-8 backdrop-blur-sm transition-all hover:border-[#84cc16]/60 hover:bg-[#84cc16]/10"
          >
            <Link href="#work">View Our Work</Link>
          </Button>
        </div>

        {/* Stats */}
        <div
          style={{ animationDelay: "400ms" }}
          className="hero-rise mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] sm:mt-20 sm:grid-cols-4"
        >
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "3x", label: "Average ROI" },
            { value: "24/7", label: "Support" },
          ].map((stat, index) => (
            <div key={index} className="bg-card px-4 py-5 text-center transition-colors hover:bg-[#84cc16]/[0.06]">
              <div className="text-3xl font-bold text-[#84cc16] md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Opening letterbox: black bars that part like a film's first frame */}
      <div aria-hidden className="letterbox letterbox-top" />
      <div aria-hidden className="letterbox letterbox-bottom" />

      {/* Scroll Indicator */}
      <div
        aria-hidden
        style={{ animationDelay: "800ms" }}
        className="hero-rise absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="hero-bob flex h-10 w-6 items-start justify-center rounded-full border-2 border-muted-foreground/30 p-1">
          <div className="h-2 w-1 rounded-full bg-[#84cc16]" />
        </div>
      </div>
    </section>
  )
}
