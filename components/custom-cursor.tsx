"use client"

import { useEffect, useRef, useState } from "react"

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label'

/**
 * Desktop-only glow + dot that trail the pointer.
 *
 * Positions are written straight to `style.transform` inside requestAnimationFrame,
 * so moving the mouse never re-renders React. Hover detection uses one delegated
 * `pointerover` listener instead of attaching listeners to every link.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const glowRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)")
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const glow = glowRef.current
    const dot = dotRef.current
    if (!glow || !dot) return

    let targetX = -1000
    let targetY = -1000
    let glowX = targetX
    let glowY = targetY
    let dotX = targetX
    let dotY = targetY
    let hovering = false
    let frame = 0

    const tick = () => {
      // Exponential smoothing approximates the old spring easing.
      glowX += (targetX - glowX) * 0.12
      glowY += (targetY - glowY) * 0.12
      dotX += (targetX - dotX) * 0.35
      dotY += (targetY - dotY) * 0.35
      const dotOffset = hovering ? 20 : 6
      glow.style.transform = `translate3d(${glowX - 200}px, ${glowY - 200}px, 0)`
      dot.style.transform = `translate3d(${dotX - dotOffset}px, ${dotY - dotOffset}px, 0)`
      const settled = Math.abs(targetX - glowX) < 0.5 && Math.abs(targetY - glowY) < 0.5
      frame = settled ? 0 : requestAnimationFrame(tick)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      if (targetX === -1000) {
        // First move: jump into place instead of flying in from the corner.
        glowX = dotX = e.clientX
        glowY = dotY = e.clientY
      }
      targetX = e.clientX
      targetY = e.clientY
      glow.style.opacity = "1"
      dot.style.opacity = "1"
      schedule()
    }
    const onOver = (e: PointerEvent) => {
      const next = Boolean((e.target as Element | null)?.closest?.(INTERACTIVE))
      if (next !== hovering) {
        hovering = next
        dot.dataset.hover = String(next)
        schedule()
      }
    }
    const onLeave = () => {
      glow.style.opacity = "0"
      dot.style.opacity = "0"
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerover", onOver, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerover", onOver)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      {/* Glow effect */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-50 opacity-0 transition-opacity duration-300 will-change-transform"
      >
        <div className="h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />
      </div>

      {/* Cursor dot */}
      <div
        ref={dotRef}
        aria-hidden
        data-hover="false"
        className="group pointer-events-none fixed left-0 top-0 z-[100] opacity-0 transition-opacity duration-300 will-change-transform"
      >
        <div className="h-3 w-3 rounded-full border-2 border-primary bg-primary transition-all duration-200 group-data-[hover=true]:h-10 group-data-[hover=true]:w-10 group-data-[hover=true]:bg-primary/20" />
      </div>
    </>
  )
}
