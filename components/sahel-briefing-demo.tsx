"use client"

import { useState } from "react"
import Link from "next/link"
import { SAHEL_SAMPLES } from "@/lib/sahel-samples"

const countries = ["Mauritania", "Senegal", "Mali", "Guinea", "Côte d'Ivoire"]
const topics = ["telecom", "energy", "trade"] as const

export function SahelBriefingDemo() {
  const [country, setCountry] = useState("Mauritania")
  const [topic, setTopic] = useState<(typeof topics)[number]>("trade")
  const items = SAHEL_SAMPLES.filter((item) => item.country === country && item.topic === topic)

  return (
    <section className="section-pad section-light">
      <div className="site-shell">
        <p className="eyebrow">Build my Sahel briefing</p>
        <h2 className="display-title mt-3 text-3xl">Verified excerpts only.</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {countries.map((item) => (
            <button key={item} type="button" className="min-h-11 rounded-full border border-slate-300 px-4" onClick={() => setCountry(item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((item) => (
            <button key={item} type="button" className="min-h-11 rounded-full border border-slate-300 px-4" onClick={() => setTopic(item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="mt-5 rounded-3xl border border-slate-300 bg-white p-5">
          {items.length === 0 ? (
            <p>No sample briefing for this topic yet.</p>
          ) : (
            items.map((item) => (
              <article key={item.finding} className="mb-4">
                <p className="text-sm text-slate-500">{item.date}</p>
                <p className="mt-1">{item.finding}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm underline">
                  {item.source}
                </a>
              </article>
            ))
          )}
          <Link href="/contact" className="btn-primary mt-2">
            Request a briefing for my business
          </Link>
        </div>
      </div>
    </section>
  )
}
