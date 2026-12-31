"use client"

import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { MapPin, ExternalLink } from "lucide-react"

interface Hotspot {
  id: string
  name: string
  sector: string
  coordsLabel: string
  x: number
  y: number
  color: "cyan" | "gold" | "purple"
  facts: string[]
  source: string
}

const MAURITANIA_PATH =
  "M248.9,547.1 L223.9,519.2 L200.9,489.4 L175.8,478.6 L157.7,466.7 L136.5,467.1 L118,476 L99.2,472.5 L86.2,485.5 L82.9,463.6 L93.5,443.6 L98.2,405.4 L94,365.2 L89.4,345.1 L93.2,324.8 L83.4,305.5 L63.4,288 L71.7,274.4 L220.1,274.7 L213,216.1 L222.2,195.2 L257.7,191.6 L256.5,87.7 L380.9,89.8 L381,28.3 L523.6,126.6 L465.6,127.3 L483.9,302.6 L502.2,477.8 L508.7,482.8 L500.3,511.2 L348.2,511.8 L342.5,520.9 L327.9,518.2 L306.5,526.2 L280,514.9 L268,515.8 L261.6,539.7 L248.9,547.1 Z"

const SNIM_RAIL_PATH = "M237.5,217.7 Q215.2,275.8 111.3,277.8 L64.7,290.8"

const HOTSPOTS: Hotspot[] = [
  {
    id: "gta",
    name: "Offshore GTA Gas Field",
    sector: "Offshore LNG · bp / Kosmos",
    coordsLabel: "Maritime border, Mauritania–Senegal",
    x: 48.8,
    y: 486.9,
    color: "cyan",
    facts: [
      "First LNG was announced in February 2025; the Gimi floating LNG vessel reached its 2.7 Mtpa nameplate capacity in December 2025.",
      "27 gross LNG cargoes were lifted in the first nine months of 2026 (full-year 2026 expected at the upper end of 32–36 cargoes). Phase 2 had no FID as of 1 December 2026.",
    ],
    source: "Energy-pedia (Feb 2025); LSCM / Kosmos Energy results (Dec 2026)",
  },
  {
    id: "nouadhibou",
    name: "Nouadhibou",
    sector: "Deep-Water Port & Fisheries",
    coordsLabel: "20.93° N, 17.03° W",
    x: 64.7,
    y: 290.8,
    color: "gold",
    facts: [
      "A €260.9M EPC+F deep-water port contract was signed on 17 December 2026 with BESIX and Jan De Nul (650m main quay, up to 16m depth, 21-hectare platform).",
      "Mauritania exported 416,000 tonnes of fishery products in 2025 (71% frozen fish), with Nouadhibou as the sector's primary coastal hub.",
    ],
    source: "Frontline Africa (Dec 2026); Cridem citing ONISPA",
  },
  {
    id: "zouerate",
    name: "Zouérate & SNIM Railway",
    sector: "Iron Ore & Rail Corridor",
    coordsLabel: "22.73° N, 12.47° W",
    x: 237.5,
    y: 217.7,
    color: "gold",
    facts: [
      "SNIM produced and sold a record ~14.7 million tonnes of iron ore in 2025, targeting 15.5 million tonnes in 2026.",
      "EIB ($125M) and AfDB ($150M) loans totalling $275M support railway rehabilitation, 42 km of new track, and rolling stock on the Zouérate–Nouadhibou corridor.",
    ],
    source: "Arab Iron & Steel Union (Jan 2026); Agence Ecofin (Nov 2025)",
  },
  {
    id: "tasiast",
    name: "Tasiast",
    sector: "Gold Mining · Kinross",
    coordsLabel: "Inchiri · ~300 km NE of Nouakchott",
    x: 122.7,
    y: 305.0,
    color: "purple",
    facts: [
      "Produced 503,429 gold-equivalent ounces in 2025 and 263,325 ounces in H1 2026 (+2.5% year on year).",
      "Supported more than 4,000 direct and indirect jobs in 2025, with an announced mine life running to 2033.",
    ],
    source: "Afrikactus (Sep 2026)",
  },
  {
    id: "akjoujt",
    name: "Akjoujt (Guelb Moghrein)",
    sector: "Copper & Gold · First Quantum",
    coordsLabel: "~250 km NE of Nouakchott",
    x: 165.1,
    y: 338.7,
    color: "purple",
    facts: [
      "Mauritania's sole producing copper site delivered 14,604 tonnes of copper in 2025, down from 17,792 tonnes in 2024.",
      "Mauritanian Copper Mines is shifting gradually toward gold recovery from stockpiles and tailings to extend site life to at least 2029.",
    ],
    source: "Afrikactus (Dec 2026)",
  },
  {
    id: "nouakchott",
    name: "Nouakchott",
    sector: "Commercial & Regulatory Hub",
    coordsLabel: "18.08° N, 15.98° W",
    x: 104.5,
    y: 406.5,
    color: "cyan",
    facts: [
      "Law No. 2024-045 (implementing rules adopted September 2025) requires extractive and energy operators to report local hiring, procurement ratios, and training via an online portal.",
      "Investment Code Law No. 2025-006 sets out investor guarantees, including capital and dividend transfer freedom and access to international arbitration.",
    ],
    source: "Journal Officiel No. 1573; Pinsent Masons (Nov 2025); APIM",
  },
]

const DOT_STYLES = {
  cyan: { fill: "#22d3ee", ring: "rgba(34,211,238,0.45)", badge: "border-cyan-400/40 bg-cyan-400/10 text-cyan-200" },
  gold: { fill: "#e2c77a", ring: "rgba(226,199,122,0.5)", badge: "border-[#e2c77a]/40 bg-[#e2c77a]/10 text-[#f3dfb0]" },
  purple: { fill: "#d946ef", ring: "rgba(217,70,239,0.45)", badge: "border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-200" },
}

export function MauritaniaMap() {
  const [selectedId, setSelectedId] = useState<string>("gta")
  const reduced = useReducedMotion()
  const active = HOTSPOTS.find((h) => h.id === selectedId) ?? HOTSPOTS[0]
  const style = DOT_STYLES[active.color]

  return (
    <section id="map" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e2c77a]">
            Interactive Corridor Map
          </p>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight sm:text-4xl">
            Where private industrial demand sits today
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Click any hotspot on the map to inspect verified public facts from our sample brief.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          {/* Interactive SVG Map */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#080a16]/90 p-4 shadow-2xl shadow-purple-950/30 sm:p-6">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 22% 52%, rgba(34,211,238,0.22), transparent 52%), radial-gradient(circle at 68% 35%, rgba(212,175,55,0.16), transparent 50%)",
              }}
            />

            <svg
              viewBox="0 0 560 580"
              role="img"
              aria-label="Interactive map of Mauritania showing six industrial hotspots"
              className="relative z-10 mx-auto h-auto w-full max-w-[520px] select-none"
            >
              <defs>
                <linearGradient id="mrtFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#161b36" />
                  <stop offset="55%" stopColor="#11152c" />
                  <stop offset="100%" stopColor="#1a142a" />
                </linearGradient>
                <linearGradient id="mrtStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#e2c77a" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#c084fc" stopOpacity="0.7" />
                </linearGradient>
                <filter id="glowSoft" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle latitude / longitude grid */}
              <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
                {[120, 220, 320, 420, 520].map((y) => (
                  <line key={`lat-${y}`} x1="12" y1={y} x2="548" y2={y} strokeDasharray="3 6" />
                ))}
                {[100, 200, 300, 400, 500].map((x) => (
                  <line key={`lon-${x}`} x1={x} y1="12" x2={x} y2="568" strokeDasharray="3 6" />
                ))}
              </g>

              {/* Ocean & Sahara labels */}
              <text
                x="18"
                y="380"
                fill="rgba(103,232,249,0.38)"
                fontSize="11"
                letterSpacing="3"
                transform="rotate(-76 18 380)"
                className="font-mono uppercase"
              >
                Atlantic Ocean
              </text>
              <text
                x="335"
                y="245"
                fill="rgba(226,199,122,0.18)"
                fontSize="13"
                letterSpacing="5"
                className="font-mono uppercase"
              >
                Mauritania
              </text>

              {/* Accurate GeoJSON outline */}
              <path
                d={MAURITANIA_PATH}
                fill="url(#mrtFill)"
                stroke="url(#mrtStroke)"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* SNIM Zouérate -> Nouadhibou railway corridor */}
              <path
                d={SNIM_RAIL_PATH}
                fill="none"
                stroke="#e2c77a"
                strokeWidth="2"
                strokeDasharray="6 5"
                strokeOpacity="0.85"
                className={reduced ? "" : "animate-pulse"}
              />
              <text x="148" y="264" fill="#e2c77a" fontSize="9.5" opacity="0.85" className="font-mono">
                SNIM Rail
              </text>

              {/* Clickable Hotspots */}
              {HOTSPOTS.map((spot) => {
                const isSelected = spot.id === active.id
                const ds = DOT_STYLES[spot.color]
                const labelOffset =
                  spot.id === "gta"
                    ? { dx: 14, dy: 4 }
                    : spot.id === "nouadhibou"
                      ? { dx: 12, dy: -10 }
                      : spot.id === "tasiast"
                        ? { dx: 12, dy: 4 }
                        : spot.id === "akjoujt"
                          ? { dx: 12, dy: 5 }
                          : spot.id === "nouakchott"
                            ? { dx: 14, dy: 4 }
                            : { dx: 12, dy: -6 }

                return (
                  <g
                    key={spot.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${spot.name}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(spot.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        setSelectedId(spot.id)
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    {/* Generous transparent hit target */}
                    <circle cx={spot.x} cy={spot.y} r={22} fill="transparent" />
                    {/* Pulse halo */}
                    <circle
                      cx={spot.x}
                      cy={spot.y}
                      r={isSelected ? 18 : 12}
                      fill={ds.ring}
                      opacity={isSelected ? 0.42 : 0.18}
                    >
                      {!reduced && (
                        <animate
                          attributeName="r"
                          values={isSelected ? "12;22;12" : "9;15;9"}
                          dur={isSelected ? "2s" : "3.2s"}
                          repeatCount="indefinite"
                        />
                      )}
                    </circle>
                    {/* Core dot */}
                    <circle
                      cx={spot.x}
                      cy={spot.y}
                      r={isSelected ? 7.5 : 5.5}
                      fill={ds.fill}
                      stroke="#05060f"
                      strokeWidth="2"
                      filter="url(#glowSoft)"
                    />
                    <text
                      x={spot.x + labelOffset.dx}
                      y={spot.y + labelOffset.dy}
                      fill={isSelected ? "#ffffff" : "rgba(226,232,240,0.78)"}
                      fontSize={isSelected ? "11.5" : "10.5"}
                      fontWeight={isSelected ? "700" : "500"}
                      className="font-mono"
                    >
                      {spot.id === "gta" ? "GTA Offshore" : spot.id === "akjoujt" ? "Akjoujt" : spot.name.split(" ")[0]}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Hotspot Detail Card + Quick Selector */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              {HOTSPOTS.map((spot) => {
                const isSelected = spot.id === active.id
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? "border-[#e2c77a] bg-[#e2c77a]/15 text-[#f7e7ba] shadow-lg shadow-amber-900/20"
                        : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/25 hover:text-foreground"
                    }`}
                  >
                    {spot.name}
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6 backdrop-blur-xl sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${style.badge}`}>
                    {active.sector}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-[#e2c77a]" />
                    {active.coordsLabel}
                  </span>
                </div>

                <h3 className="mt-4 font-mono text-2xl font-bold text-foreground">{active.name}</h3>

                <ul className="mt-4 space-y-3">
                  {active.facts.map((fact) => (
                    <li key={fact} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e2c77a]" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-muted-foreground">
                  <span>Sources: {active.source}</span>
                  <a
                    href="/mauritania-briefs/sample"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-cyan-300 hover:underline"
                  >
                    Read in sample PDF
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
