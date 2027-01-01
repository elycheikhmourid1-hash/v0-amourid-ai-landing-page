"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { SAHEL_MAP_PATHS, SAHEL_MAP_CENTERS } from "@/lib/sahel-map-geo"
import { ISSUE_ITEMS, type CountryCode } from "@/lib/sahel-issue-1-data"

const COUNTRIES: { code: CountryCode; name: string; focus: string }[] = [
  { code: "MRT", name: "Mauritania", focus: "Offshore LNG, Iron Ore Rail & Nouadhibou Port" },
  { code: "SEN", name: "Senegal", focus: "Sangomar Oil, GTA LNG & Port of Ndayane" },
  { code: "MLI", name: "Mali", focus: "Gold Complexes, Goulamina Lithium & 2023 Code" },
  { code: "GIN", name: "Guinea", focus: "Simandou Iron Ore Corridor & Power Gaps" },
  { code: "CIV", name: "Côte d'Ivoire", focus: "Baleine Phase 3 Offshore & Industrial Abidjan" },
]

export function CoverageMap() {
  const [selected, setSelected] = useState<CountryCode>("MRT")
  const reduced = useReducedMotion()

  const activeMeta = COUNTRIES.find((c) => c.code === selected) ?? COUNTRIES[0]
  const items = ISSUE_ITEMS.filter((i) => i.countryCode === selected)

  return (
    <section id="coverage" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e2c77a]">
            5-Country Coverage Map
          </p>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight sm:text-4xl">
            One weekly brief across five interconnected markets
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Click any covered country to preview its December 2026 signals from Issue #1.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          {/* Accurate 5-Country GeoJSON SVG Map */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#080a16]/90 p-4 shadow-2xl shadow-purple-950/30 sm:p-6">
            <svg
              viewBox="0 0 680 560"
              role="img"
              aria-label="Coverage map of Mauritania, Senegal, Mali, Guinea, and Côte d'Ivoire"
              className="mx-auto h-auto w-full max-w-[580px] select-none"
            >
              <defs>
                <linearGradient id="activeFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.65" />
                  <stop offset="55%" stopColor="#0891b2" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#d4af37" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              {/* Subtle grid */}
              <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
                {[110, 220, 330, 440].map((y) => (
                  <line key={`h-${y}`} x1="16" y1={y} x2="664" y2={y} strokeDasharray="3 6" />
                ))}
                {[140, 280, 420, 560].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="16" x2={x} y2="544" strokeDasharray="3 6" />
                ))}
              </g>

              {COUNTRIES.map((c) => {
                const isSel = c.code === selected
                const [cx, cy] = SAHEL_MAP_CENTERS[c.code]
                return (
                  <g
                    key={c.code}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${c.name}`}
                    aria-pressed={isSel}
                    onClick={() => setSelected(c.code)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        setSelected(c.code)
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <path
                      d={SAHEL_MAP_PATHS[c.code]}
                      fill={isSel ? "url(#activeFill)" : "#131830"}
                      stroke={isSel ? "#e2c77a" : "rgba(148,163,184,0.4)"}
                      strokeWidth={isSel ? 2.4 : 1.2}
                      strokeLinejoin="round"
                      className="transition-all duration-200 hover:fill-[#1d2548]"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSel ? 5.5 : 3.8}
                      fill={isSel ? "#e2c77a" : "#22d3ee"}
                      stroke="#05060f"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y={cy - 10}
                      textAnchor="middle"
                      fill={isSel ? "#ffffff" : "rgba(226,232,240,0.82)"}
                      fontSize={isSel ? "12" : "10.5"}
                      fontWeight={isSel ? "700" : "500"}
                      className="pointer-events-none font-mono"
                    >
                      {c.name}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Right: Country pills + 3 verified signals */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              {COUNTRIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setSelected(c.code)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selected === c.code
                      ? "border-[#e2c77a] bg-[#e2c77a]/15 text-[#f7e7ba]"
                      : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/25 hover:text-foreground"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl border border-white/12 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6 backdrop-blur-xl sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  {activeMeta.focus}
                </p>
                <h3 className="mt-2 font-mono text-2xl font-bold text-foreground">
                  {activeMeta.name} — Issue #1 Highlights
                </h3>
                <ul className="mt-4 space-y-3">
                  {items.map((it) => (
                    <li key={it.id} className="rounded-xl border border-white/10 bg-black/25 p-3.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                        <span className="font-semibold uppercase text-[#e2c77a]">{it.sector}</span>
                        <span>{it.date}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-foreground">{it.headline}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{it.sourceName}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Link
                    href="/sahel-intelligence/issue-1"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:underline"
                  >
                    Open full {activeMeta.name} briefing in Issue #1
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
