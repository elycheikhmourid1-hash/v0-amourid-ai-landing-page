"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ExternalLink, Radio, ArrowRight } from "lucide-react"
import { ISSUE_ITEMS, type CountryCode } from "@/lib/sahel-issue-1-data"

const COUNTRY_FILTERS: { code: "ALL" | CountryCode; label: string }[] = [
  { code: "ALL", label: "All 5 countries" },
  { code: "MRT", label: "Mauritania" },
  { code: "SEN", label: "Senegal" },
  { code: "MLI", label: "Mali" },
  { code: "GIN", label: "Guinea" },
  { code: "CIV", label: "Côte d'Ivoire" },
]

export function IntelFeed() {
  const [country, setCountry] = useState<"ALL" | CountryCode>("ALL")
  const reduced = useReducedMotion()

  const filtered =
    country === "ALL"
      ? ISSUE_ITEMS.filter((_, idx) => idx % 3 === 0 || idx === 1 || idx === 10 || idx === 13).slice(0, 6)
      : ISSUE_ITEMS.filter((i) => i.countryCode === country)

  return (
    <section id="feed" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
              <Radio className="h-3.5 w-3.5 motion-reduce:animate-none animate-pulse" />
              Verified Intelligence Feed · December 2026
            </div>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight sm:text-4xl">
              Real signals from the last 30 days
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Every item below is verified from French, English, or Arabic public sources and appears in Issue #1.
            </p>
          </div>
          <Link
            href="/sahel-intelligence/issue-1"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e2c77a] hover:underline"
          >
            Read all 15 items in Issue #1
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap gap-2">
          {COUNTRY_FILTERS.map((f) => (
            <button
              key={f.code}
              type="button"
              onClick={() => setCountry(f.code)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                country === f.code
                  ? "border-cyan-400 bg-cyan-400/15 text-cyan-100 shadow-md shadow-cyan-950/40"
                  : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/25 hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Feed Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout={!reduced}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-[#e2c77a]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full border border-[#e2c77a]/35 bg-[#e2c77a]/10 px-2.5 py-0.5 font-semibold text-[#f3dfb0]">
                      {item.country}
                    </span>
                    <span className="text-muted-foreground">{item.date}</span>
                  </div>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-cyan-300">
                    {item.sector}
                  </p>
                  <h3 className="mt-1.5 font-mono text-base font-bold leading-snug text-foreground">
                    {item.headline}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{item.summary}</p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3.5">
                  <p className="text-xs leading-relaxed text-slate-200">
                    <span className="font-semibold text-[#e2c77a]">Supplier angle:</span>{" "}
                    {item.whyItMatters}
                  </p>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-cyan-300 hover:underline"
                  >
                    {item.sourceName}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
