"use client"

import { useEffect, useState } from "react"
import { downloadChain, readChain, verifyChain, type AuditEntry } from "@/lib/audit-chain"

export function AuditPanel() {
  const [chain, setChain] = useState<AuditEntry[]>([])
  const [status, setStatus] = useState("Not verified yet.")

  useEffect(() => {
    const sync = () => setChain(readChain())
    sync()
    window.addEventListener("aicore-audit", sync)
    return () => window.removeEventListener("aicore-audit", sync)
  }, [])

  return (
    <section data-guide="audit" className="section-pad pt-0">
      <div className="site-shell rounded-3xl border border-white/10 p-6">
        <p className="eyebrow">Tamper-evident demo log</p>
        <h2 className="display-title mt-3 text-3xl">Each demo decision is chained in this browser.</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          SHA-256 links each entry to the one before it. This is a demonstration log. It is not a certification.
        </p>
        <ol className="mt-5 max-h-56 space-y-2 overflow-auto font-mono text-xs text-cyan-50">
          {chain.length === 0 ? <li>No demo decisions yet.</li> : null}
          {chain.map((entry) => (
            <li key={entry.hash}>
              #{entry.index} {entry.kind} · {entry.decision} · {entry.action}
              <span className="block text-white/40">{entry.hash.slice(0, 16)}…</span>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn-primary"
            onClick={async () => {
              const result = await verifyChain()
              setStatus(result.ok ? "Chain intact" : `Break at entry ${result.brokenAt}: ${result.reason}`)
            }}
          >
            Verify
          </button>
          <button type="button" className="btn-ghost" onClick={downloadChain}>
            Download JSON
          </button>
        </div>
        <p className="mt-3 text-sm text-cyan-100" role="status">
          {status}
        </p>
      </div>
    </section>
  )
}
