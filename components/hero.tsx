"use client"

import Link from "next/link"
import { CommandOps } from "@/components/command-ops"
import { RobotPoster } from "@/components/alive/robot-poster"
import { useLanguage } from "@/lib/i18n"
import { previewUrl, withLang } from "@/lib/with-lang"

const copy = {
  en: {
    title: "Your customers get answers. You approve what gets sent.",
    sub: "Custom AI customer support in Arabic, French and English.",
    primary: "Try my chatbot preview",
    secondary: "Book a briefing",
  },
  fr: {
    title: "Vos clients reçoivent une réponse. Vous approuvez ce qui part.",
    sub: "Un support client IA en arabe, français et anglais.",
    primary: "Essayer l’aperçu",
    secondary: "Réserver un briefing",
  },
  ar: {
    title: "عملاؤك يحصلون على جواب. وأنت توافق على ما يُرسل.",
    sub: "دعم عملاء بالذكاء الاصطناعي بالعربية والفرنسية والإنجليزية.",
    primary: "جرّب معاينة المحادثة",
    secondary: "احجز إحاطة",
  },
}

export function Hero() {
  const { locale } = useLanguage()
  const text = copy[locale]
  return (
    <section className="hero-night relative overflow-hidden">
      <div className="site-shell grid items-center gap-6 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-12">
        <div>
          <p className="text-sm text-cyan-100">AICore Digital LLC · <bdi>Virginia</bdi></p>
          <h1 className="display-title mt-4 text-[2rem] text-white sm:text-5xl">{text.title}</h1>
          <p className="mt-4 max-w-xl text-base text-slate-200">{text.sub}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={previewUrl("", locale)} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {text.primary}
            </a>
            <Link href={withLang("/contact", locale)} className="btn-ghost border-white/30 text-white">
              {text.secondary}
            </Link>
          </div>
        </div>
        <div className="grid gap-3">
          <div id="hero-robot-slot" className="relative mx-auto aspect-[4/5] w-full max-w-[180px] overflow-hidden rounded-[1.4rem] border border-white/20 bg-[#2e1065] lg:max-w-[280px]">
            <RobotPoster />
          </div>
          <div className="hidden lg:block">
            <CommandOps />
          </div>
        </div>
      </div>
    </section>
  )
}
