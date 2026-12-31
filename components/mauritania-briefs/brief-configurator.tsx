"use client"

import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRight, Check, Clock, Lock, Sparkles } from "lucide-react"

type SectorKey = "mining" | "energy" | "aviation" | "fisheries" | "agrifood"
type GoalKey = "first-look" | "buyer-list" | "entry-plan"
type TimelineKey = "fast" | "standard" | "thorough"

const SECTORS: { key: SectorKey; label: string }[] = [
  { key: "mining", label: "Mining supply" },
  { key: "energy", label: "Energy / Oil & Gas" },
  { key: "aviation", label: "Aviation" },
  { key: "fisheries", label: "Fisheries & Cold-Chain" },
  { key: "agrifood", label: "Agri-food Import" },
]

const GOALS: { key: GoalKey; label: string; sub: string }[] = [
  { key: "first-look", label: "First look", sub: "Market size, rules & main risks" },
  { key: "buyer-list", label: "Buyer list", sub: "20 named private buyers & roles" },
  { key: "entry-plan", label: "Entry plan", sub: "Route-to-market, partner shortlist & call" },
]

const TIMELINES: { key: TimelineKey; label: string }[] = [
  { key: "fast", label: "5 business days" },
  { key: "standard", label: "10 business days" },
  { key: "thorough", label: "15 business days" },
]

const TIER_DATA = {
  snapshot: {
    name: "Snapshot",
    price: "$500",
    delivery: "5 business days",
    url: "https://buy.stripe.com/cNieV65Ft2kcbzL0fU5AQ03",
    bullets: [
      "5-page sector brief",
      "Market size & key buyers / importers",
      "Regulation & main entry risks",
    ],
  },
  standard: {
    name: "Standard",
    price: "$1,500",
    delivery: "10 business days",
    url: "https://buy.stripe.com/8x2bIUgk79MEcDP6Ei5AQ04",
    bullets: [
      "15–20 page in-depth brief",
      "Named list of 20 target private buyers & distributors with roles",
      "Local-content & commercial risk map",
    ],
  },
  premium: {
    name: "Premium",
    price: "$2,500",
    delivery: "15 business days",
    url: "https://buy.stripe.com/8x2dR24BpbUM47j4wa5AQ05",
    bullets: [
      "Full Standard brief + 20 named buyers",
      "30-minute strategy call with Ely",
      "Route-to-market plan & partner shortlist",
    ],
  },
} as const

function recommendTier(goal: GoalKey, timeline: TimelineKey): keyof typeof TIER_DATA {
  if (goal === "entry-plan") return "premium"
  if (goal === "buyer-list") return "standard"
  if (timeline === "fast") return "snapshot"
  if (timeline === "thorough") return "standard"
  return "snapshot"
}

export function BriefConfigurator() {
  const [sector, setSector] = useState<SectorKey>("mining")
  const [goal, setGoal] = useState<GoalKey>("buyer-list")
  const [timeline, setTimeline] = useState<TimelineKey>("standard")
  const reduced = useReducedMotion()

  const tierKey = recommendTier(goal, timeline)
  const tier = TIER_DATA[tierKey]
  const sectorLabel = SECTORS.find((s) => s.key === sector)?.label ?? "your sector"

  return (
    <section id="configurator" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
            Find Your Brief
          </p>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight sm:text-4xl">
            Match your scope in 10 seconds
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Select your sector, commercial goal, and target turnaround to see the best-fit tier.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-stretch">
          {/* Controls */}
          <div className="flex flex-col justify-between gap-7 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                1. Target sector
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SECTORS.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setSector(s.key)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                      sector === s.key
                        ? "border-cyan-400 bg-cyan-400/15 text-cyan-100 shadow-md shadow-cyan-950/40"
                        : "border-white/10 bg-white/[0.02] text-muted-foreground hover:border-white/25 hover:text-foreground"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                2. Primary goal
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {GOALS.map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    onClick={() => setGoal(g.key)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      goal === g.key
                        ? "border-fuchsia-400/80 bg-fuchsia-500/15 text-foreground shadow-lg shadow-purple-950/40"
                        : "border-white/10 bg-white/[0.02] text-muted-foreground hover:border-white/25 hover:text-foreground"
                    }`}
                  >
                    <p className="font-mono text-sm font-bold text-foreground">{g.label}</p>
                    <p className="mt-1 text-xs leading-snug text-muted-foreground">{g.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                3. Preferred turnaround
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TIMELINES.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTimeline(t.key)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                      timeline === t.key
                        ? "border-[#e2c77a] bg-[#e2c77a]/15 text-[#f7e7ba]"
                        : "border-white/10 bg-white/[0.02] text-muted-foreground hover:border-white/25 hover:text-foreground"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Animated Recommendation Output */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${tierKey}-${sector}`}
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e2c77a]/50 bg-gradient-to-br from-[#14112b] via-[#0d1022] to-[#081524] p-7 shadow-2xl shadow-purple-950/40 sm:p-8"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#e2c77a]/15 blur-3xl" />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c77a]/40 bg-[#e2c77a]/15 px-3 py-1 text-xs font-semibold text-[#f3dfb0]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Recommended match for {sectorLabel}
                </span>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-mono text-2xl font-bold text-foreground">{tier.name}</h3>
                  <p className="font-mono text-4xl font-black tracking-tight text-foreground">
                    {tier.price}
                  </p>
                </div>

                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-cyan-200/90">
                  <Clock className="h-4 w-4" />
                  Delivered in {tier.delivery}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {tier.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-8">
                <a
                  href={tier.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 px-6 text-base font-bold text-white shadow-xl shadow-purple-600/35 hover:from-fuchsia-500 hover:via-purple-500 hover:to-cyan-400"
                >
                  Order {tier.name} — {tier.price}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" />
                  Secure upfront checkout by Stripe · Mention &ldquo;{sectorLabel}&rdquo; in Sector / product
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
