"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"

interface StatItem {
  target: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
  source: string
  accent: "gold" | "cyan" | "purple"
}

const STATS: StatItem[] = [
  {
    target: 14.7,
    decimals: 1,
    prefix: "~",
    suffix: " Mt",
    label: "SNIM iron ore output in 2025 (record)",
    source: "Source: AISU, Jan 2026",
    accent: "gold",
  },
  {
    target: 503429,
    decimals: 0,
    suffix: " oz",
    label: "Tasiast gold-equivalent output in 2025",
    source: "Source: Afrikactus, Sep 2026",
    accent: "purple",
  },
  {
    target: 27,
    decimals: 0,
    label: "GTA gross LNG cargoes lifted (9M 2026)",
    source: "Source: Kosmos / LSCM, Dec 2026",
    accent: "cyan",
  },
  {
    target: 260.9,
    decimals: 1,
    prefix: "€",
    suffix: "M",
    label: "Nouadhibou deep-water port contract",
    source: "Source: Frontline Africa, Dec 2026",
    accent: "gold",
  },
]

function AnimatedNumber({ item }: { item: StatItem }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduced = useReducedMotion()
  const [val, setVal] = useState(reduced ? item.target : 0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setVal(item.target)
      return
    }
    const duration = 1200
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(item.target * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, item.target])

  const formatted =
    item.decimals && item.decimals > 0
      ? val.toFixed(item.decimals)
      : Math.round(val).toLocaleString("en-US")

  return (
    <span ref={ref}>
      {item.prefix ?? ""}
      {formatted}
      {item.suffix ?? ""}
    </span>
  )
}

const accentClass = {
  gold: "from-amber-200 via-[#e2c77a] to-amber-500",
  cyan: "from-cyan-200 via-cyan-400 to-sky-400",
  purple: "from-fuchsia-300 via-purple-300 to-cyan-300",
}

export function StatStrip() {
  return (
    <section aria-label="Sourced market figures" className="relative px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((item) => (
            <div
              key={item.label}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-[#e2c77a]/40"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e2c77a]/50 to-transparent opacity-60" />
              <p
                className={`font-mono text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${accentClass[item.accent]} sm:text-4xl`}
              >
                <AnimatedNumber item={item} />
              </p>
              <p className="mt-2 text-sm font-medium text-foreground/90">{item.label}</p>
              <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground/80">
                {item.source}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
