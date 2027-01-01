"use client"

import { useState } from "react"
import Link from "next/link"
import { STRIPE } from "@/lib/offers"
import { previewUrl, withLang } from "@/lib/with-lang"
import { useLanguage } from "@/lib/i18n"

const tabs = [
  { id: "assistant", label: "AI customer assistant · $190" },
  { id: "robotics", label: "Robotics Ops" },
  { id: "sahel", label: "Sahel Intelligence" },
] as const

export function ProductTabs() {
  const { locale } = useLanguage()
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("assistant")
  return (
    <section className="section-pad section-light">
      <div className="site-shell">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`min-h-11 shrink-0 rounded-full px-4 ${tab === item.id ? "bg-violet-700 text-white" : "border border-slate-300"}`}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-5 rounded-3xl border border-slate-300 bg-white p-5">
          {tab === "assistant" ? (
            <>
              <h2 className="text-2xl font-semibold">Answers for your customers. You approve the send.</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={STRIPE.assistant} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Get the assistant — $190
                </a>
                <a href={previewUrl("", locale)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  Preview my AI assistant first
                </a>
              </div>
            </>
          ) : null}
          {tab === "robotics" ? (
            <>
              <h2 className="text-2xl font-semibold">A robot proposes. A person approves.</h2>
              <Link href={withLang("/robotics", locale)} className="btn-primary mt-4">
                Open the simulation
              </Link>
            </>
          ) : null}
          {tab === "sahel" ? (
            <>
              <h2 className="text-2xl font-semibold">West Africa moves fast. Know first.</h2>
              <Link href={withLang("/sahel-intelligence", locale)} className="btn-primary mt-4">
                Read Sahel briefings
              </Link>
            </>
          ) : null}
        </div>
      </div>
    </section>
  )
}
