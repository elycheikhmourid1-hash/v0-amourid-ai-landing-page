"use client"

import { useEffect, useState } from "react"
import { prefersReducedMotion } from "@/lib/perf"
import { appendAudit } from "@/lib/audit-chain"

const events = [
  "Robot proposed inspection of TX-14.",
  "Human approved — logged.",
  "Robot proposed dish correction of 1.4° on DS-03.",
  "Human approved — logged.",
  "Weather hold proposed for EN-07.",
  "Human approved the hold — logged.",
]

export function LiveTerminal({ title, note }: { title: string; note: string }) {
  const [count, setCount] = useState(prefersReducedMotion() ? events.length : 1)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = window.setInterval(() => {
      setCount((value) => {
        const next = value >= events.length ? 1 : value + 1
        const line = events[next - 1]
        if (line?.startsWith("Human")) {
          void appendAudit({ kind: "robotics", action: line, decision: "approved", detail: "Simulation decision" })
        }
        return next
      })
    }, 1600)
    return () => window.clearInterval(id)
  }, [])

  const decisions = events.slice(0, count).filter((line) => line.startsWith("Human")).length

  return (
    <div className="surface rounded-3xl p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200">{title}</p>
        <p className="text-xs text-muted-foreground">{decisions} logged</p>
      </div>
      <p className="mt-2 text-xs text-amber-200">{note}</p>
      <ol className="mt-4 space-y-2 font-mono text-xs leading-6 text-cyan-50/90">
        {events.slice(0, count).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
    </div>
  )
}
