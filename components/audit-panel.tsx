"use client"

import { useEffect, useState } from "react"
import { downloadChain, readChain, verifyChain, type AuditEntry } from "@/lib/audit-chain"

export function AuditPanel() {
  const [chain, setChain] = useState<AuditEntry[]>([])
  const [status, setStatus] = useState("Not checked yet.")
  const [changedAt, setChangedAt] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    const sync = () => setChain(readChain())
    sync()
    window.addEventListener("aicore-audit", sync)
    return () => window.removeEventListener("aicore-audit", sync)
  }, [])

  return (
    <section data-guide="audit" className="section-pad pt-0">
      <div className="site-shell rounded-3xl border border-white/10 p-6">
        <p className="eyebrow">Decision history</p>
        <h2 className="display-title mt-3 text-3xl">Each decision is linked to the one before it.</h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">
          Demo history stored on this device. Later changes can be detected.
        </p>
        <ol className="mt-5 max-h-56 space-y-2 overflow-auto text-sm text-slate-800">
          {chain.length === 0 ? <li>No decisions yet. Approve or reject a demo action to start.</li> : null}
          {chain.map((entry) => (
            <li key={entry.hash} className={`rounded-xl border p-2 ${changedAt !== null && entry.index >= changedAt ? "border-amber-400 bg-amber-50" : checked ? "border-emerald-400 bg-emerald-50" : "border-slate-200"}`}>
              #{entry.index} {entry.kind} · {entry.decision} · {entry.action}
              <span className="block font-mono text-xs text-slate-500">{entry.hash.slice(0, 16)}…</span>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn-primary"
            onClick={async () => {
              const result = await verifyChain()
              setChecked(result.ok)
              setStatus(result.ok ? "No changes detected" : `Change detected at entry ${result.brokenAt}`)
            }}
          >
            Check this history
          </button>
          <button type="button" className="btn-ghost" onClick={downloadChain}>
            Download
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              if (!chain.length) return
              setChangedAt(0)
              setChecked(false)
              setStatus("Demo change detected at entry 0.")
            }}
          >
            Try changing a demo entry
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              localStorage.removeItem("aicore-audit-chain")
              setChain([])
              setChangedAt(null)
              setChecked(false)
              setStatus("No decisions yet.")
            }}
          >
            Clear
          </button>
        </div>
        <p className="mt-3 text-sm text-slate-700" role="status">
          {status}
        </p>
      </div>
    </section>
  )
}
