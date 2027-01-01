"use client"

import Link from "next/link"
import { CommandOps } from "@/components/command-ops"
import { Magnetic } from "@/components/magnetic"
import { RobotPoster } from "@/components/alive/robot-poster"
import { useLanguage } from "@/lib/i18n"

const copy = {
  en: {
    badge: "AICore Digital LLC · Virginia",
    kicker: "Sovereign Command Center",
    titleA: "AI that assists.",
    titleB: "Humans that decide.",
    body: "Supervised systems for institutions, and private-sector research for companies. Every decision is logged. Data stays in the country the client names.",
    pilot: "Request a pilot",
    briefing: "Book a briefing",
    institutions: "Institutions",
    research: "Private-sector research",
  },
  fr: {
    badge: "AICore Digital LLC · Virginie",
    kicker: "Centre de commandement souverain",
    titleA: "L’IA assiste.",
    titleB: "Les humains décident.",
    body: "Des systèmes supervisés pour les institutions, et une recherche privée pour les entreprises. Chaque décision est journalisée. Les données restent dans le pays nommé par le client.",
    pilot: "Demander un pilote",
    briefing: "Réserver un briefing",
    institutions: "Institutions",
    research: "Recherche privée",
  },
  ar: {
    badge: "AICore Digital LLC · فيرجينيا",
    kicker: "مركز القيادة السيادي",
    titleA: "الذكاء الاصطناعي يساعد.",
    titleB: "والإنسان يقرر.",
    body: "أنظمة خاضعة للإشراف للمؤسسات، وبحث للقطاع الخاص للشركات. كل قرار يُسجَّل. والبيانات تبقى في البلد الذي يسمّيه العميل.",
    pilot: "اطلب تجربة",
    briefing: "احجز إحاطة",
    institutions: "المؤسسات",
    research: "بحث القطاع الخاص",
  },
}

export function Hero() {
  const { locale } = useLanguage()
  const text = copy[locale]
  return (
    <section data-light="hero" data-guide="hero" className="relative overflow-hidden">
      <div className="site-shell grid items-center gap-8 pb-10 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-16 lg:pt-10">
        <div className="order-2 lg:order-1">
          <p className="text-sm text-cyan-100">{text.kicker}</p>
          <p className="mt-2 text-sm text-muted-foreground">{text.badge}</p>
          <h1 className="display-title mt-5 text-[2.35rem] sm:text-6xl">
            {text.titleA}
            <span className="mt-1 block text-fuchsia-200">{text.titleB}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">{text.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <Link href="/institutions" className="btn-primary w-full sm:w-auto" data-guide-cta="pilot">
                {text.pilot}
              </Link>
            </Magnetic>
            <Link href="/contact" className="btn-ghost w-full sm:w-auto" data-guide-cta="briefing">
              {text.briefing}
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <Link href="/institutions" className="text-cyan-200 underline-offset-4 hover:underline">
              {text.institutions}
            </Link>
            <Link href="/sahel-intelligence" className="text-cyan-200 underline-offset-4 hover:underline">
              {text.research}
            </Link>
          </div>
        </div>
        <div className="order-1 grid gap-3 lg:order-2">
          <div id="hero-robot-slot" className="relative mx-auto aspect-[4/5] w-full max-w-[180px] overflow-hidden rounded-[1.6rem] border border-white/15 bg-[radial-gradient(circle_at_50%_30%,rgba(232,121,249,0.28),transparent_55%),#1a1630] lg:max-w-[340px]">
            <RobotPoster />
          </div>
          <CommandOps />
        </div>
      </div>
    </section>
  )
}
