"use client"

import { FormEvent, useState } from "react"
import { DEMO_URL, type HomeCopy } from "@/lib/home-copy"

export function LiveDemoCard({ copy }: { copy: HomeCopy["demo"] }) {
  const [url, setUrl] = useState("")

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const target = url.trim()
    const href = target ? `${DEMO_URL}?site=${encodeURIComponent(target)}` : DEMO_URL
    window.open(href, "_blank", "noopener,noreferrer")
  }

  return (
    <div id="live-demo" className="surface glow-card scroll-mt-24 rounded-3xl p-5 md:p-6">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h2 className="mt-3 font-display text-2xl tracking-tight md:text-3xl">{copy.title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy.body}</p>
      <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="demo-url-card">
          {copy.placeholder}
        </label>
        <input
          id="demo-url-card"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={copy.placeholder}
          className="h-12 flex-1 rounded-full border border-white/10 bg-black/30 px-4 text-sm outline-none ring-cyan-400/40 focus:ring-2"
        />
        <button type="submit" className="btn-primary h-12 px-5 text-sm">
          {copy.action}
        </button>
      </form>
      <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          {copy.previewTitle}
        </div>
        <p className="text-sm text-foreground">{url.trim() || copy.previewIdle}</p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{copy.previewHint}</p>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{copy.note}</p>
    </div>
  )
}
