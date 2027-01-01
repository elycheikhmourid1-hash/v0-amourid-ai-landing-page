"use client"

import { useMemo, useState } from "react"
import { appendAudit } from "@/lib/audit-chain"
import { promptOnDevice } from "@/lib/on-device"
import { SCENARIOS, type IllustrativeScenario } from "@/lib/scenarios"

type Analysis = {
  source: "device" | "gemini" | "sample"
  notice: string
  finding: string
  action: string
  risk: "low" | "medium" | "high"
}

export function InspectDesk({ track = "sahel" }: { track?: "sahel" | "institutions" }) {
  const scenarios = useMemo(() => SCENARIOS.filter((item) => item.track === track), [track])
  const [scenario, setScenario] = useState<IllustrativeScenario>(scenarios[0])
  const [cameraOn, setCameraOn] = useState(false)
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [checks, setChecks] = useState<Record<string, "approved" | "rejected">>({})
  const [busy, setBusy] = useState(false)

  async function runSample() {
    setBusy(true)
    setAnalysis({
      source: "sample",
      notice: "Sample-image mode. No camera frame was captured, and nothing left this device.",
      finding: scenario.inspection.finding,
      action: scenario.inspection.items[0],
      risk: "medium",
    })
    setBusy(false)
  }

  async function analyzeFile(file: File) {
    setBusy(true)
    let notice = "The frame stayed on this device."
    try {
      const local = await promptOnDevice(
        "Inspect this equipment image. Return a short finding, a proposed action, and a risk of low, medium, or high. Do not invent a client.",
        file,
      )
      if (local) {
        setAnalysis({
          source: "device",
          notice: "Runs on your device — your data never left it",
          finding: local.slice(0, 400),
          action: "A person should approve or reject the proposed check.",
          risk: "medium",
        })
        setBusy(false)
        return
      }
    } catch {
      notice = "On-device analysis was unavailable."
    }

    const form = new FormData()
    form.set("image", file)
    const response = await fetch("/api/inspect", { method: "POST", body: form })
    const data = (await response.json()) as { source?: string; finding?: string; action?: string; risk?: Analysis["risk"]; label?: string }
    if (data.source === "gemini") {
      setAnalysis({
        source: "gemini",
        notice: "The frame left this device and was sent to the server Gemini model. This was not on-device.",
        finding: data.finding ?? scenario.inspection.finding,
        action: data.action ?? scenario.inspection.items[0],
        risk: data.risk ?? "medium",
      })
    } else {
      setAnalysis({
        source: "sample",
        notice: `${notice} Server fallback: labeled sample analysis. The photo was not stored.`,
        finding: data.finding ?? scenario.inspection.finding,
        action: data.action ?? scenario.inspection.items[0],
        risk: "medium",
      })
    }
    setBusy(false)
  }

  async function decide(item: string, decision: "approved" | "rejected") {
    setChecks((current) => ({ ...current, [item]: decision }))
    await appendAudit({
      kind: "inspection",
      action: item,
      decision,
      detail: scenario.company,
    })
  }

  return (
    <div className="site-shell section-pad">
      <p className="eyebrow">Inspection demo</p>
      <h1 className="display-title mt-3 text-4xl">Review a sample before any camera is used.</h1>
      <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
        Default mode uses a sample image. Camera and upload are opt-in. Images are processed in memory and never stored.
      </p>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {scenarios.map((item) => (
          <button key={item.id} type="button" className="rounded-2xl border border-white/10 p-4 text-left" onClick={() => { setScenario(item); setAnalysis(null); setChecks({}) }}>
            <span className="text-[11px] uppercase tracking-[0.16em] text-amber-100">{item.label}</span>
            <span className="mt-2 block">{item.company}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-3xl border border-white/10 p-5">
        <p className="text-sm font-medium">{scenario.inspection.title}</p>
        <p className="mt-2 text-sm text-muted-foreground">{scenario.inspection.finding}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn-primary" onClick={runSample} disabled={busy}>
            Run sample analysis
          </button>
          <label className="btn-ghost cursor-pointer">
            Upload a photo
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) void analyzeFile(file)
              }}
            />
          </label>
          <button type="button" className="btn-ghost" onClick={() => setCameraOn(true)}>
            Use camera
          </button>
        </div>
        {cameraOn ? (
          <label className="mt-4 block text-sm">
            Camera is opt-in. Choose a photo from the camera.
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="mt-2 block"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) void analyzeFile(file)
              }}
            />
          </label>
        ) : null}
      </div>
      {analysis ? (
        <div className="mt-6 rounded-3xl border border-white/10 p-5">
          <p className="text-sm text-cyan-100">{analysis.notice}</p>
          <p className="mt-3">{analysis.finding}</p>
          <p className="mt-2 text-sm text-muted-foreground">Proposed action: {analysis.action}</p>
          <p className="mt-2 text-sm">Risk: {analysis.risk}</p>
          <ul className="mt-4 space-y-3">
            {scenario.inspection.items.map((item) => (
              <li key={item} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 p-3">
                <span className="text-sm">{item}</span>
                <span className="flex gap-2">
                  <button type="button" className="btn-primary min-h-10 px-3 text-sm" onClick={() => decide(item, "approved")}>
                    Approve
                  </button>
                  <button type="button" className="btn-ghost min-h-10 px-3 text-sm" onClick={() => decide(item, "rejected")}>
                    Reject
                  </button>
                </span>
                {checks[item] ? <span className="text-xs text-cyan-100">{checks[item]}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
