"use client"

import { FormEvent, useState } from "react"
import { DEMO_URL } from "@/lib/home-copy"
import type { UiCopy } from "@/lib/ui-copy"

export function TryDemo({ copy }: { copy: UiCopy }) {
  const [url, setUrl] = useState("")

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    window.open(DEMO_URL, "_blank", "noopener,noreferrer")
  }

  return (
    <div id="live-demo" className="surface scroll-mt-28 rounded-3xl p-6">
      <p className="eyebrow">Live tool</p>
      <h2 className="display-title mt-3 text-3xl">{copy.tryTitle}</h2>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">{copy.tryBody}</p>
      <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="site-url">
          Website URL
        </label>
        <input
          id="site-url"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://your-business.com"
          className="h-12 flex-1 rounded-full border border-white/10 bg-black/30 px-4 text-sm outline-none focus:ring-2 focus:ring-cyan-400/40"
        />
        <button type="submit" className="btn-primary h-12">
          {copy.tryAction}
        </button>
      </form>
      <p className="mt-3 text-xs text-muted-foreground">{copy.tryNote}</p>
    </div>
  )
}
