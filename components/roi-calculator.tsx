"use client"

import { useMemo, useState } from "react"
import type { UiCopy } from "@/lib/ui-copy"

export function RoiCalculator({ copy }: { copy: UiCopy }) {
  const [messages, setMessages] = useState(400)
  const [minutes, setMinutes] = useState(4)
  const [rate, setRate] = useState(25)

  const result = useMemo(() => {
    const hours = (messages * minutes) / 60
    return { hours, value: hours * rate }
  }, [messages, minutes, rate])

  return (
    <div className="surface rounded-3xl p-6">
      <p className="eyebrow">Illustrative estimate</p>
      <h2 className="display-title mt-3 text-3xl">{copy.roiTitle}</h2>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">{copy.roiBody}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <label className="text-sm">
          {copy.roiMessages}
          <input className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3" type="number" min={0} value={messages} onChange={(e) => setMessages(Number(e.target.value) || 0)} />
        </label>
        <label className="text-sm">
          {copy.roiMinutes}
          <input className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3" type="number" min={0} value={minutes} onChange={(e) => setMinutes(Number(e.target.value) || 0)} />
        </label>
        <label className="text-sm">
          {copy.roiRate}
          <input className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3" type="number" min={0} value={rate} onChange={(e) => setRate(Number(e.target.value) || 0)} />
        </label>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <p className="rounded-2xl border border-white/10 p-4">
          <span className="block text-xs text-muted-foreground">{copy.roiHours}</span>
          <span className="text-3xl font-semibold">{result.hours.toFixed(1)}</span>
        </p>
        <p className="rounded-2xl border border-white/10 p-4">
          <span className="block text-xs text-muted-foreground">{copy.roiSaved}</span>
          <span className="text-3xl font-semibold">${result.value.toFixed(0)}</span>
        </p>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">{copy.roiNote}</p>
    </div>
  )
}
