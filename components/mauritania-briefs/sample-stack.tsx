"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { FileDown } from "lucide-react"

const PAGES = [
  {
    num: 1,
    src: "/mauritania-briefs/assets/sample-page-1.jpg",
    title: "Page 1 — Executive Summary & Market Snapshot",
    desc: "Verified public figures on GTA offshore LNG, SNIM iron ore, Tasiast gold, Guelb Moghrein copper, and World Bank 2026 growth outlook.",
  },
  {
    num: 2,
    src: "/mauritania-briefs/assets/sample-page-2.jpg",
    title: "Page 2 — Key Buyers, Operators & 2027 Watchlist",
    desc: "Principal operators, where supplier demand arises (O&M, rail logistics, port construction, fisheries), and projects to watch.",
  },
  {
    num: 3,
    src: "/mauritania-briefs/assets/sample-page-3.jpg",
    title: "Page 3 — Local-Content Rules, Investment Code & Risks",
    desc: "Law No. 2024-045 local-content reporting, Law No. 2025-006 investor guarantees, and six concrete supplier risk factors.",
  },
  {
    num: 4,
    src: "/mauritania-briefs/assets/sample-page-4.jpg",
    title: "Page 4 — Paid Brief Tiers & 13 Cited Public Sources",
    desc: "Full URL bibliography for every number in the brief, compliance disclaimer, and direct principal contact.",
  },
]

export function SampleStack() {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const reduced = useReducedMotion()

  return (
    <section id="sample" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0e1124] via-[#0a0c1b] to-[#120d22] p-8 sm:p-12">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          {/* Left: copy + page selector + CTA */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e2c77a]">
              Free 4-Page Sample Brief
            </p>
            <h2 className="mt-3 font-mono text-2xl font-bold tracking-tight sm:text-3xl">
              Mauritania 2027: Offshore Gas &amp; Mining Supply-Chain Opportunities for Private Suppliers
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Inspect the real pages before you buy. Built strictly from 13 cited public sources—no
              invented figures, no filler.
            </p>

            {/* Page tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {PAGES.map((p, idx) => (
                <button
                  key={p.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active === idx
                      ? "border-[#e2c77a] bg-[#e2c77a]/15 text-[#f7e7ba]"
                      : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/25 hover:text-foreground"
                  }`}
                >
                  Page {p.num}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="font-mono text-sm font-bold text-foreground">{PAGES[active].title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{PAGES[active].desc}</p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/mauritania-briefs/sample"
                target="_blank"
                rel="noopener noreferrer"
                className="tactile inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#e2c77a] px-7 text-sm font-bold text-[#0b1224] shadow-lg shadow-amber-900/30 hover:bg-[#ecd490]"
              >
                <FileDown className="h-4 w-4" />
                Download full sample PDF (4 pages)
              </a>
            </div>
          </div>

          {/* Right: Fanned 3D stack of real rendered PDF pages */}
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative mx-auto flex h-[390px] w-full max-w-[360px] items-center justify-center sm:h-[430px]"
            style={{ perspective: 1200 }}
          >
            {PAGES.map((page, idx) => {
              const offset = (idx - active + PAGES.length) % PAGES.length
              const isFront = offset === 0
              const spread = hovered && !reduced ? 1.35 : 1
              const rotate = isFront ? 0 : offset === 1 ? 6 * spread : offset === 2 ? -6 * spread : 11 * spread
              const x = isFront ? 0 : offset === 1 ? 30 * spread : offset === 2 ? -28 * spread : 50 * spread
              const y = isFront ? 0 : offset * 8
              const scale = isFront ? 1 : 1 - offset * 0.055
              const zIndex = PAGES.length - offset

              return (
                <motion.button
                  key={page.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Preview ${page.title}`}
                  animate={{
                    rotate,
                    x,
                    y,
                    scale,
                    opacity: isFront ? 1 : 0.72 - offset * 0.1,
                  }}
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24 }}
                  style={{ zIndex }}
                  className={`absolute w-[245px] overflow-hidden rounded-xl border bg-white shadow-2xl sm:w-[275px] ${
                    isFront
                      ? "border-[#e2c77a]/80 ring-2 ring-[#e2c77a]/30 shadow-black/70"
                      : "border-white/20 shadow-black/50 hover:opacity-95"
                  }`}
                >
                  <img
                    src={page.src}
                    alt={page.title}
                    width={540}
                    height={764}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
