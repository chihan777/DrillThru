"use client"

import { useEffect } from "react"

// One delegated pointer listener drives every 3D effect on the page:
//  - [data-tilt]        cards rotate toward the pointer, with a moving glare
//                       (value = max tilt in degrees, default 10)
//  - [data-tilt-scene]  sets --scene-x / --scene-y (-1..1) so a 3D scene can
//                       follow the pointer (used by the hero)
// All visuals live in globals.css. Skipped on touch devices and for users who
// prefer reduced motion, so it never costs anything where it isn't seen.
export function Tilt3D() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!fine.matches || reduced.matches) return

    let card: HTMLElement | null = null
    let scene: HTMLElement | null = null
    let frame = 0
    let last: PointerEvent | null = null

    const reset = (el: HTMLElement) => {
      el.classList.remove("is-tilting")
      el.style.removeProperty("--tilt-rx")
      el.style.removeProperty("--tilt-ry")
    }

    const update = () => {
      frame = 0
      const e = last
      if (!e) return
      const target = e.target instanceof Element ? e.target : null

      const nextCard = target?.closest<HTMLElement>("[data-tilt]") ?? null
      if (card && card !== nextCard) reset(card)
      card = nextCard
      if (card) {
        const r = card.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        const max = Number(card.dataset.tilt) || 10
        card.classList.add("is-tilting")
        card.style.setProperty("--tilt-rx", `${((0.5 - py) * max * 2).toFixed(2)}deg`)
        card.style.setProperty("--tilt-ry", `${((px - 0.5) * max * 2).toFixed(2)}deg`)
        card.style.setProperty("--tilt-gx", `${(px * 100).toFixed(1)}%`)
        card.style.setProperty("--tilt-gy", `${(py * 100).toFixed(1)}%`)
      }

      const nextScene = target?.closest<HTMLElement>("[data-tilt-scene]") ?? null
      if (scene && scene !== nextScene) {
        scene.style.setProperty("--scene-x", "0")
        scene.style.setProperty("--scene-y", "0")
      }
      scene = nextScene
      if (scene) {
        const r = scene.getBoundingClientRect()
        scene.style.setProperty("--scene-x", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
        scene.style.setProperty("--scene-y", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      last = e
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onLeave = () => {
      if (card) reset(card)
      card = null
    }

    document.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      document.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      if (frame) cancelAnimationFrame(frame)
      if (card) reset(card)
    }
  }, [])

  return null
}
