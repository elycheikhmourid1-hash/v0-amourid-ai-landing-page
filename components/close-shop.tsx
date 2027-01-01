"use client"

import { useState } from "react"
import { previewUrl } from "@/lib/with-lang"
import { useLanguage } from "@/lib/i18n"
import { prefersReducedMotion } from "@/lib/perf"

const notes = [
  { lang: "العربية", q: "هل أنتم مفتوحون يوم الجمعة؟", a: "نعم. الجمعة من 9 إلى 6، حسب البطاقة." },
  { lang: "Français", q: "Quel est le prix du menu ?", a: "Le menu du jour est à 12, selon la carte." },
  { lang: "English", q: "Do you deliver tonight?", a: "That is not on the card. I can take a callback." },
]

export function CloseShop() {
  const { locale } = useLanguage()
  const [closed, setClosed] = useState(false)
  const [replay, setReplay] = useState(false)
  const [approved, setApproved] = useState(false)
  const reduce = typeof window !== "undefined" && prefersReducedMotion()

  return (
    <section id="support" className="section-pad section-warm">
      <div className="site-shell">
        <p className="eyebrow">Close the shop</p>
        <h2 className="display-title mt-3 text-3xl">Close your shop for the night.</h2>
        <p className="mt-3 text-sm text-slate-600">Demo shop · Sample messages</p>
        <div className="relative mt-6 overflow-hidden rounded-3xl border border-slate-300 bg-white p-5">
          <svg viewBox="0 0 320 160" className="h-36 w-full" aria-hidden="true">
            <rect x="20" y="40" width="280" height="110" rx="8" fill="#fde68a" />
            <rect x="40" y="70" width="70" height="80" fill="#7c3aed" />
            <rect x="140" y="78" width="60" height="40" fill="#e0f2fe" />
            <text x="160" y="32" textAnchor="middle" fill="#6d28d9" fontSize="16">{closed ? "Closed" : "Open"}</text>
            <rect
              x="20"
              y={closed ? 40 : -80}
              width="280"
              height="110"
              fill="#6d28d9"
              style={{ transition: reduce ? "none" : "y 500ms ease" }}
            />
          </svg>
          <button type="button" className="btn-primary mt-3" onClick={() => setClosed(true)}>
            Close for the night
          </button>
          {closed ? (
            <ul className="mt-4 space-y-2">
              {notes.map((note) => (
                <li key={note.lang} className="rounded-2xl border border-slate-200 bg-amber-50 p-3 text-sm">
                  <bdi>{note.lang}</bdi>: {note.q}
                  {replay ? <p className="mt-2 text-slate-700">{note.a}</p> : null}
                </li>
              ))}
            </ul>
          ) : null}
          {closed && !replay ? (
            <button type="button" className="btn-ghost mt-4" onClick={() => setReplay(true)}>
              Rewind with the assistant
            </button>
          ) : null}
          {replay && !approved ? (
            <button type="button" className="btn-primary mt-4" onClick={() => setApproved(true)}>
              Send next morning after my review
            </button>
          ) : null}
          {approved ? (
            <a className="btn-primary mt-4" href={previewUrl("", locale)} target="_blank" rel="noopener noreferrer">
              Try this with my website — $190 setup
            </a>
          ) : null}
        </div>
      </div>
    </section>
  )
}
