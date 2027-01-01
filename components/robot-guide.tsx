"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { RobotPoster } from "@/components/alive/robot-poster"
import { prefersReducedMotion } from "@/lib/perf"
import { useLanguage } from "@/lib/i18n"
import type { GuidePose } from "@/components/robot-guide-scene"

const RobotGuideScene = dynamic(() => import("@/components/robot-guide-scene"), { ssr: false })

const speech = {
  en: "Need a hand? I can open the concierge.",
  fr: "Besoin d’aide ? Je peux ouvrir le concierge.",
  ar: "هل تحتاج مساعدة؟ يمكنني فتح المساعد.",
}

const hideLabel = { en: "Hide guide", fr: "Masquer le guide", ar: "إخفاء الدليل" }
const showLabel = { en: "Show guide", fr: "Afficher le guide", ar: "إظهار الدليل" }

export function RobotGuide() {
  const { locale } = useLanguage()
  const pose = useRef<GuidePose>({ wave: 0, tilt: 0, spin: 0, point: 0 })
  const [hidden, setHidden] = useState(false)
  const [ready, setReady] = useState(false)
  const [detached, setDetached] = useState(false)
  const [bubble, setBubble] = useState(false)
  const [box, setBox] = useState({ top: 0, left: 0, width: 0, height: 0 })
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = prefersReducedMotion()
    setHidden(localStorage.getItem("aicore-hide-guide") === "1")
    const idle = window.setTimeout(() => setReady(true), 900)
    return () => window.clearTimeout(idle)
  }, [])

  useEffect(() => {
    if (hidden) return
    const place = () => {
      const slot = document.getElementById("hero-robot-slot")
      if (slot) {
        const rect = slot.getBoundingClientRect()
        const stillHero = rect.bottom > 120 && rect.top < window.innerHeight * 0.7
        setDetached(!stillHero)
        if (stillHero) setBox({ top: rect.top, left: rect.left, width: rect.width, height: rect.height })
      } else {
        setDetached(true)
      }
      const heading = document.querySelector("[data-guide]")
      if (heading && detached) pose.current.point = 0.4
    }
    place()
    window.addEventListener("scroll", place, { passive: true })
    window.addEventListener("resize", place)
    return () => {
      window.removeEventListener("scroll", place)
      window.removeEventListener("resize", place)
    }
  }, [hidden, detached])

  useEffect(() => {
    if (hidden || reduced.current) return
    let idle = window.setTimeout(() => {
      pose.current.wave = 1
    }, 8000)
    const bump = () => {
      window.clearTimeout(idle)
      idle = window.setTimeout(() => {
        pose.current.wave = 1
      }, 8000)
    }
    const onCard = (event: Event) => {
      if ((event.target as HTMLElement | null)?.closest("[data-guide-card]")) pose.current.tilt = 0.25
    }
    const offCard = () => {
      pose.current.tilt = 0
    }
    const celebrate = () => {
      pose.current.spin = Math.PI * 2
    }
    const onLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) setBubble(true)
    }
    let lastY = window.scrollY
    let lastT = performance.now()
    const onScroll = () => {
      const now = performance.now()
      const dy = window.scrollY - lastY
      const dt = now - lastT
      if (window.scrollY < 80 && dy < 0 && dt > 0 && Math.abs(dy) / dt > 1.2) setBubble(true)
      lastY = window.scrollY
      lastT = now
    }
    window.addEventListener("pointermove", bump)
    window.addEventListener("pointerover", onCard)
    window.addEventListener("pointerout", offCard)
    window.addEventListener("aicore:form-submitted", celebrate)
    document.addEventListener("mouseout", onLeave)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.clearTimeout(idle)
      window.removeEventListener("pointermove", bump)
      window.removeEventListener("pointerover", onCard)
      window.removeEventListener("pointerout", offCard)
      window.removeEventListener("aicore:form-submitted", celebrate)
      document.removeEventListener("mouseout", onLeave)
      window.removeEventListener("scroll", onScroll)
    }
  }, [hidden])

  function toggle() {
    const next = !hidden
    setHidden(next)
    localStorage.setItem("aicore-hide-guide", next ? "1" : "0")
  }

  const mobile = typeof window !== "undefined" && window.innerWidth < 768
  const corner = detached
    ? {
        top: "auto",
        left: mobile ? 12 : 20,
        bottom: 16,
        width: mobile ? 92 : 132,
        height: mobile ? 118 : 168,
      }
    : { top: box.top, left: box.left, width: box.width, height: box.height, bottom: "auto" as const }

  return (
    <>
      <button type="button" className="fixed bottom-20 start-3 z-[70] min-h-11 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900" onClick={toggle}>
        {hidden ? showLabel[locale] : hideLabel[locale]}
      </button>
      {hidden || !ready ? null : (
        <div
          className="pointer-events-none fixed z-[55] overflow-hidden rounded-[1.4rem]"
          style={{
            top: corner.top,
            left: corner.left,
            bottom: corner.bottom,
            width: corner.width,
            height: corner.height,
            transition: reduced.current ? "none" : "top 400ms ease, left 400ms ease, width 400ms ease, height 400ms ease",
          }}
        >
          {reduced.current ? <RobotPoster /> : <RobotGuideScene pose={pose} active />}
          {bubble ? (
            <div className="pointer-events-auto absolute -top-16 left-0 w-44 rounded-2xl border border-white/15 bg-background/95 p-2 text-xs">
              <p>{speech[locale]}</p>
              <button
                type="button"
                className="mt-1 text-cyan-200"
                onClick={() => {
                  window.dispatchEvent(new Event("aicore:open-concierge"))
                  setBubble(false)
                }}
              >
                {locale === "ar" ? "افتح" : locale === "fr" ? "Ouvrir" : "Open"}
              </button>
            </div>
          ) : null}
        </div>
      )}
    </>
  )
}
