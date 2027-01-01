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
    setRuntime(locale === "ar" ? "إجابات من معلومات خدماتنا." : locale === "fr" ? "Réponses tirées de nos informations de service." : "Answers from our service information.")
    speak(local.text)
  }

  async function askOnDevice() {
    if (locale === "ar" || window.innerWidth < 900) return
    setRuntime(locale === "fr" ? "Préparation de la réponse…" : "Preparing your answer…")
    const timeout = new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 10000))
    try {
      const device = await Promise.race([
        promptOnDevice(`Answer only from this site. Language: ${locale}. Question: ${query}`),
        timeout,
      ])
      if (device) {
        setAnswer(device)
        setRuntime("Answering on this device.")
        return
      }
    } catch {
      // Curated answer stays on screen.
    }
    setRuntime(locale === "fr" ? "Réponses tirées de nos informations de service." : "Answers from our service information.")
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
        <div className="fixed inset-x-0 bottom-0 z-[60] max-h-[80vh] overflow-auto rounded-t-3xl border border-slate-300 bg-white p-4 shadow-2xl md:absolute md:inset-auto md:bottom-16 md:end-0 md:w-[22rem] md:rounded-2xl">
          <p className="text-sm font-semibold">How can we help your business?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["What does $190 include?", "Is the robot demo real?", "What is Sahel Intelligence?"].map((chip) => (
              <button key={chip} type="button" className="min-h-11 rounded-full border border-slate-300 px-3 text-sm" onClick={() => void ask(chip)}>
                {chip}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{answer}</p>
          {runtime ? <p className="mt-2 text-xs text-slate-600">{runtime}</p> : null}
          {locale !== "ar" ? (
            <button type="button" className="btn-ghost mt-3 w-full" onClick={() => void askOnDevice()}>
              Use on-device answers
            </button>
          ) : null}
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
