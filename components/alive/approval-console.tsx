"use client"

import { useEffect, useState } from "react"
import { prefersReducedMotion } from "@/lib/perf"

type Copy = {
  consoleTitle: string
  propose: string
  approve: string
  reject: string
  waiting: string
  approved: string
  rejected: string
  logTitle: string
}

const PROPOSAL = "Classify inbound support ticket #1842 and draft a reply from the published hours."

export function ApprovalConsole({ copy }: { copy: Copy }) {
  const [decision, setDecision] = useState<"idle" | "approved" | "rejected">("idle")
  const [log, setLog] = useState<string[]>([
    "09:14:02  desk.intake  ticket #1842 received",
    "09:14:03  model.draft  reply proposed — awaiting human",
  ])

  const decide = (next: "approved" | "rejected") => {
    setDecision(next)
    const stamp = new Date().toISOString().slice(11, 19)
    setLog((prev) => [
      ...prev,
      next === "approved"
        ? `${stamp}  human.approve  named operator — logged`
        : `${stamp}  human.reject  no send — logged`,
    ])
  }

  return (
    <div className="surface overflow-hidden rounded-3xl">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200/80">{copy.consoleTitle}</p>
        <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
      </div>
      <div className="grid gap-0 md:grid-cols-2">
        <div className="border-b border-white/10 p-5 md:border-b-0 md:border-r">
          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{copy.propose}</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground">{PROPOSAL}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            {decision === "idle" ? copy.waiting : decision === "approved" ? copy.approved : copy.rejected}
          </p>
          <div className="mt-5 flex gap-3">
            <button type="button" className="btn-primary min-h-11 px-4 text-sm" onClick={() => decide("approved")}>
              {copy.approve}
            </button>
            <button type="button" className="btn-ghost min-h-11 px-4 text-sm" onClick={() => decide("rejected")}>
              {copy.reject}
            </button>
          </div>
        </div>
        <div className="bg-black/20 p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{copy.logTitle}</p>
          <ul className="mt-3 space-y-2 font-mono text-[11px] leading-relaxed text-cyan-100/80">
            {log.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function TypingAudit({ lines }: { lines: string[] }) {
  const [shown, setShown] = useState(prefersReducedMotion() ? lines.join("\n") : "")

  useEffect(() => {
    if (prefersReducedMotion()) {
      setShown(lines.join("\n"))
      return
    }
    const full = lines.join("\n")
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setShown(full.slice(0, i))
      if (i >= full.length) window.clearInterval(id)
    }, 18)
    return () => window.clearInterval(id)
  }, [lines])

  return (
    <pre className="min-h-[180px] whitespace-pre-wrap font-mono text-[12px] leading-6 text-cyan-100/85">
      {shown}
      <span className="audit-caret text-cyan-300">▍</span>
    </pre>
  )
}
