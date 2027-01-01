"use client"

import { FormEvent, useMemo, useState } from "react"
import Link from "next/link"
import { appendAudit } from "@/lib/audit-chain"
import { promptOnDevice } from "@/lib/on-device"
import type { MissionResult } from "@/lib/mission"
import { SCENARIOS, type IllustrativeScenario } from "@/lib/scenarios"
import { useLanguage } from "@/lib/i18n"

const titles = {
  en: "Build your mission",
  fr: "Construisez votre mission",
  ar: "ابنِ مهمتك",
}

export function MissionBuilder({ track = "sahel" }: { track?: "sahel" | "institutions" | "all" }) {
  const { locale } = useLanguage()
  const scenarios = useMemo(
    () => SCENARIOS.filter((item) => track === "all" || item.track === track || (track === "sahel" && item.track === "sahel")),
    [track],
  )
  const [org, setOrg] = useState("")
  const [problem, setProblem] = useState("")
  const [scenario, setScenario] = useState<IllustrativeScenario | null>(null)
  const [result, setResult] = useState<MissionResult | null>(null)
  const [stage, setStage] = useState(0)
  const [runtime, setRuntime] = useState("")
  const [busy, setBusy] = useState(false)

  function choose(item: IllustrativeScenario) {
    setScenario(item)
    setOrg(item.org)
    setProblem(item.problem)
  }

  async function build(event?: FormEvent) {
    event?.preventDefault()
    setBusy(true)
    setResult(null)
    setStage(0)
    let localNote = ""
    try {
      const local = await promptOnDevice(
        `Draft a short illustrative mission summary in ${locale}. No prices except listed AICore prices. No invented clients. Organization: ${org}. Problem: ${problem}.`,
      )
      if (local) localNote = local.slice(0, 400)
    } catch {
      localNote = ""
    }

    const response = await fetch("/api/mission", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ organization: org, problem, locale }),
    })
    const data = (await response.json()) as MissionResult
    if (localNote) {
      data.summary = localNote
      setRuntime("Runs on your device — your data never left it")
    } else if (data.source === "gemini") {
      setRuntime("Server fallback: Gemini. This draft was not produced on your device.")
    } else {
      setRuntime("Server fallback: curated template. This draft was not produced on your device.")
    }
    setResult(data)
    setBusy(false)
    for (const next of [1, 2, 3, 4]) {
      window.setTimeout(() => setStage(next), next * 280)
    }
    await appendAudit({
      kind: "mission",
      action: scenario ? scenario.company : "Custom mission draft",
      decision: "logged",
      detail: "Illustrative mission assembled. No payment was taken.",
    })
    window.dispatchEvent(new Event("aicore:form-submitted"))
  }

  function speak() {
    const Speech = (window as Window & { webkitSpeechRecognition?: new () => SpeechRecognition; SpeechRecognition?: new () => SpeechRecognition }).SpeechRecognition
      || (window as Window & { webkitSpeechRecognition?: new () => SpeechRecognition }).webkitSpeechRecognition
    if (!Speech) return
    const recognition = new Speech()
    recognition.lang = locale === "ar" ? "ar-SA" : locale === "fr" ? "fr-FR" : "en-US"
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      setProblem(event.results[0]?.[0]?.transcript ?? "")
    }
    recognition.start()
  }

  return (
    <section id="mission" data-guide="mission" className="section-pad">
      <div className="site-shell mission-print">
        <p className="eyebrow">{titles[locale]}</p>
        <h2 className="display-title mt-3 text-3xl md:text-4xl">{titles[locale]}</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Type or speak an organization and a problem. The draft is illustrative. A person still decides.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {scenarios.filter((item) => item.track === "sahel" || track !== "sahel").map((item) => (
            <button key={item.id} type="button" data-guide-card className="rounded-2xl border border-white/10 p-4 text-left" onClick={() => choose(item)}>
              <span className="text-[11px] uppercase tracking-[0.16em] text-amber-100">{item.label}</span>
              <span className="mt-2 block font-medium">{item.company}</span>
            </button>
          ))}
        </div>
        <form onSubmit={build} className="mt-6 grid gap-3">
          <input value={org} onChange={(event) => setOrg(event.target.value)} placeholder="Organization" className="h-12 rounded-full border border-white/10 bg-black/20 px-4" />
          <textarea value={problem} onChange={(event) => setProblem(event.target.value)} placeholder="Problem" className="min-h-28 rounded-3xl border border-white/10 bg-black/20 p-4" />
          <div className="flex flex-wrap gap-3">
            <button type="submit" className="btn-primary" disabled={busy}>
              {busy ? "Assembling…" : "Assemble the draft"}
            </button>
            <button type="button" className="btn-ghost" onClick={speak}>
              Speak
            </button>
          </div>
        </form>

        {result ? (
          <div className="mt-8 space-y-4">
            <p className="text-sm text-cyan-100">{runtime}</p>
            {scenario ? (
              <div className="rounded-2xl border border-amber-200/30 p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-amber-100">{scenario.label}</p>
                <p className="mt-2 text-sm">{scenario.company}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {scenario.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {stage >= 1 ? (
              <ol className="grid gap-2 md:grid-cols-5">
                {result.architecture.map((item) => (
                  <li key={item} className="rounded-2xl border border-white/10 p-3 text-sm">
                    {item}
                  </li>
                ))}
              </ol>
            ) : null}
            {stage >= 2 ? (
              <div className="rounded-3xl border border-white/10 p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-amber-100">Illustrative demo</p>
                <h3 className="mt-2 text-xl font-semibold">{result.dashboard.title}</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {result.dashboard.metrics.map((metric) => (
                    <p key={metric.label} className="rounded-2xl bg-white/5 p-3 text-sm">
                      <span className="block text-2xl font-semibold">{metric.value}</span>
                      {metric.label}
                    </p>
                  ))}
                </div>
              </div>
            ) : null}
            {stage >= 3 ? (
              <ol className="grid gap-3 md:grid-cols-3">
                {result.phases.map((phase) => (
                  <li key={phase.name} className="rounded-2xl border border-white/10 p-4">
                    <p className="font-medium">{phase.name}</p>
                    <p className="text-xs text-cyan-100">{phase.duration}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{phase.detail}</p>
                  </li>
                ))}
              </ol>
            ) : null}
            {stage >= 4 ? (
              <div className="rounded-3xl border border-white/10 p-5">
                <p className="text-sm text-muted-foreground">{result.summary}</p>
                <p className="mt-3 font-medium">{scenario?.offerTitle ?? result.offer.title}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {(scenario?.offerLinks ?? (result.offer.href ? [{ label: result.offer.title, href: result.offer.href }] : [])).map((link) => (
                    <a key={link.href} href={link.href} className="btn-primary" target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ))}
                  <Link href="/institutions" className="btn-ghost">
                    Request a pilot
                  </Link>
                  <Link href="/contact" className="btn-ghost">
                    Book a briefing
                  </Link>
                  <button type="button" className="btn-ghost" onClick={() => window.print()}>
                    Download as PDF
                  </button>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">Checkout opens on Stripe. A person confirms payment.</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
