"use client"

import { useEffect, useState } from "react"
import { prefersReducedMotion } from "@/lib/perf"

const lines = ["Robot proposed", "Human approved", "Logged"]

const sites = [
  { x: 78, y: 92, name: "Nouakchott" },
  { x: 62, y: 128, name: "Dakar" },
  { x: 118, y: 148, name: "Bamako" },
  { x: 70, y: 168, name: "Conakry" },
  { x: 108, y: 188, name: "Abidjan" },
]

export function CommandOps() {
  const [step, setStep] = useState(0)
  const [chars, setChars] = useState(prefersReducedMotion() ? lines[0].length : 0)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setStep(lines.length - 1)
      setChars(lines[lines.length - 1].length)
      return
    }
    const line = lines[step]
    if (chars < line.length) {
      const id = window.setTimeout(() => setChars((value) => value + 1), 45)
      return () => window.clearTimeout(id)
    }
    const id = window.setTimeout(() => {
      setStep((value) => (value + 1) % lines.length)
      setChars(0)
    }, 1100)
    return () => window.clearTimeout(id)
  }, [chars, step])

  return (
    <div className="rounded-[1.6rem] border border-white/15 bg-[linear-gradient(180deg,rgba(36,28,58,0.92),rgba(16,22,40,0.94))] p-4 shadow-[0_0_80px_-24px_rgba(34,211,238,0.45)]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">Operations wall</p>
        <span className="rounded-full border border-amber-200/40 px-2 py-0.5 text-[11px] text-amber-100">Demo</span>
      </div>
      <svg viewBox="0 0 220 230" className="mt-3 h-28 w-full lg:h-44" role="img" aria-label="Stylized map of Mauritania and West Africa">
        <rect width="220" height="230" rx="18" fill="#102033" />
        <path d="M48 36h92l18 28-8 46 10 38-22 34H62L40 150l10-48-8-36z" fill="#1d4d63" stroke="#67e8f9" strokeOpacity="0.7" />
        <path d="M40 150c18 8 28 22 24 40" fill="none" stroke="#e879f9" strokeOpacity="0.5" />
        {sites.map((site) => (
          <g key={site.name}>
            <circle cx={site.x} cy={site.y} r="7" fill="#67e8f9" opacity="0.25">
              <animate attributeName="r" values="5;10;5" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle cx={site.x} cy={site.y} r="3" fill="#f0abfc" />
          </g>
        ))}
      </svg>
      <ol className="mt-3 space-y-1 font-mono text-xs text-cyan-50">
        {lines.map((line, index) => (
          <li key={line} className={index === step ? "text-white" : "text-white/45"}>
            {index < step ? line : index === step ? `${line.slice(0, chars)}▍` : "…"}
          </li>
        ))}
      </ol>
      <p className="mt-2 text-[11px] text-muted-foreground">Robot proposed → Human approved → Logged</p>
    </div>
  )
}
