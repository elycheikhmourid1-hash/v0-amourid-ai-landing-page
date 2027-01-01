"use client"

import { FormEvent, useState } from "react"
import { previewUrl } from "@/lib/with-lang"
import { useLanguage } from "@/lib/i18n"
import type { UiCopy } from "@/lib/ui-copy"

export function TryDemo({ copy }: { copy: UiCopy }) {
  const { locale } = useLanguage()
  const [url, setUrl] = useState("")

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    window.open(previewUrl(url, locale), "_blank", "noopener,noreferrer")
  }

  return (
    <div id="live-demo" className="rounded-3xl border border-slate-300 bg-white p-5">
      <p className="eyebrow">Try it on your site</p>
      <h2 className="display-title mt-3 text-3xl">Show my chatbot preview</h2>
      <p className="mt-3 text-sm text-slate-600">Your preview opens in a new tab.</p>
      <form onSubmit={onSubmit} className="mt-5 grid grid-cols-1 gap-3 sm:flex">
        <label className="text-sm font-medium" htmlFor="site-url">
          Your website
        </label>
        <input
          id="site-url"
          type="text"
          inputMode="url"
          autoCapitalize="none"
          spellCheck={false}
          dir="ltr"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://your-business.com"
          className="min-h-12 w-full shrink-0 rounded-full border border-slate-300 bg-white px-4 text-base sm:flex-1"
        />
        <button type="submit" className="btn-primary min-h-12">
          {copy.tryAction}
        </button>
      </form>
    </div>
  )
}
