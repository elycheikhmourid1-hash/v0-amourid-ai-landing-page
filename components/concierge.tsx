"use client"

import { FormEvent, useEffect, useState } from "react"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n"
import { answerFromSite } from "@/lib/concierge"
import { promptOnDevice } from "@/lib/on-device"
import { uiCopy } from "@/lib/ui-copy"

const speechLang = { en: "en-US", fr: "fr-FR", ar: "ar-SA" } as const

export function Concierge() {
  const { locale } = useLanguage()
  const copy = uiCopy[locale]
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [answer, setAnswer] = useState(copy.conciergeHint)
  const [voiceNote, setVoiceNote] = useState("")
  const [runtime, setRuntime] = useState("")

  useEffect(() => {
    const open = () => setOpen(true)
    window.addEventListener("aicore:open-concierge", open)
    return () => window.removeEventListener("aicore:open-concierge", open)
  }, [])

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = speechLang[locale]
    window.speechSynthesis.speak(utterance)
  }

  async function ask(text: string) {
    const local = answerFromSite(text, locale, copy.conciergeFallback)
    setAnswer(local.text)
    speak(local.text)
    try {
      const device = await promptOnDevice(
        `Answer only from this site. No invented clients or prices beyond listed offers. Language: ${locale}. Question: ${text}`,
      )
      if (device) {
        setAnswer(device)
        setRuntime("Runs on your device — your data never left it")
        speak(device)
        return
      }
    } catch {
      // Fall through to the server.
    }
    try {
      const response = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text, locale }),
      })
      if (response.ok) {
        const data = (await response.json()) as { text?: string; source?: string }
        if (data.text) {
          setAnswer(data.text)
          setRuntime(data.source === "llm" ? "Server fallback: configured model. This answer was not produced on your device." : "Server fallback: site answers. This answer was not produced on your device.")
          speak(data.text)
        }
      }
    } catch {
      setRuntime("Server fallback: site answers. This answer was not produced on your device.")
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    await ask(query)
  }

  function listen() {
    const Speech = (window as Window & { SpeechRecognition?: new () => SpeechRecognition; webkitSpeechRecognition?: new () => SpeechRecognition }).SpeechRecognition
      || (window as Window & { webkitSpeechRecognition?: new () => SpeechRecognition }).webkitSpeechRecognition
    if (!Speech) {
      setVoiceNote(locale === "ar" ? "الصوت غير متاح في هذا المتصفح." : locale === "fr" ? "La voix n’est pas disponible dans ce navigateur." : "Voice is not available in this browser.")
      return
    }
    const recognition = new Speech()
    recognition.lang = speechLang[locale]
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const text = event.results[0]?.[0]?.transcript ?? ""
      setQuery(text)
      void ask(text)
    }
    recognition.onerror = () => setVoiceNote(locale === "fr" ? "Écoute interrompue." : "Listening stopped.")
    recognition.start()
    setVoiceNote(locale === "ar" ? "أستمع…" : locale === "fr" ? "J’écoute…" : "Listening…")
  }

  return (
    <div className="fixed bottom-4 end-4 z-[60]">
      {open ? (
        <div className="mb-3 w-[min(92vw,22rem)] rounded-2xl border border-white/10 bg-background/95 p-4 shadow-2xl backdrop-blur-xl">
          <p className="text-sm font-semibold">{copy.concierge}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{answer}</p>
          {runtime ? <p className="mt-2 text-xs text-cyan-100">{runtime}</p> : null}
          {voiceNote ? <p className="mt-2 text-xs text-cyan-200">{voiceNote}</p> : null}
          <form onSubmit={onSubmit} className="mt-3 flex gap-2">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.conciergePlaceholder}
              className="h-10 flex-1 rounded-full border border-white/10 bg-black/30 px-3 text-sm outline-none"
            />
            <button type="submit" className="btn-primary min-h-10 px-3 text-sm">
              {copy.conciergeSend}
            </button>
          </form>
          <button type="button" className="btn-ghost mt-3 w-full" onClick={listen}>
            {locale === "ar" ? "تحدث" : locale === "fr" ? "Parler" : "Talk"}
          </button>
          <Link href="/contact" className="mt-3 inline-block text-sm text-cyan-200">
            {copy.nav.book}
          </Link>
        </div>
      ) : null}
      <button type="button" className="btn-primary" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {copy.concierge}
      </button>
    </div>
  )
}
