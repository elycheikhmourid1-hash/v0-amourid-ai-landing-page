"use client"

import { useEffect } from "react"

export function AmbientLight() {
  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      root.style.setProperty("--light-shift", "0")
      return
    }

    const onScroll = () => {
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight)
      root.style.setProperty("--light-shift", String(Math.min(1, window.scrollY / max)))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-light]"))
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        const tone = visible?.target.getAttribute("data-light")
        if (tone) root.dataset.light = tone
      },
      { threshold: [0.35, 0.6] },
    )
    sections.forEach((section) => io.observe(section))
    return () => {
      window.removeEventListener("scroll", onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <div className="ambient-light" aria-hidden="true">
      <span className="god-ray god-ray-a" />
      <span className="god-ray god-ray-b" />
    </div>
  )
}
