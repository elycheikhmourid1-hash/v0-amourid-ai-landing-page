"use client"

import Link from "next/link"
import { FileText, Shield, Building2 } from "lucide-react"
import { TiltCard } from "@/components/tilt-card"
import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/i18n"
import { offersCopy, pickLocale } from "@/lib/copy/site"

const icons = [Shield, Building2, FileText]

const more: Record<string, string> = {
  en: "Portfolio and sample engagements",
  ar: "المحفظة ونماذج الأعمال",
  fr: "Portefeuille et missions illustratives",
}

export function Services() {
  const { locale } = useLanguage()
  const text = pickLocale(locale, offersCopy)

  return (
    <section id="services" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">{text.eyebrow}</p>
          <h2 className="text-pretty font-mono text-3xl font-bold tracking-tight shimmer sm:text-4xl">{text.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{text.intro}</p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3" style={{ perspective: 1200 }}>
          {text.offers.map((offer, i) => {
            const Icon = icons[i] ?? FileText
            return (
              <Reveal key={offer.id} delay={i * 0.12}>
                <TiltCard className="h-full rounded-2xl glass p-8 transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 to-accent-secondary/20 ring-1 ring-primary/30">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">{offer.audience}</p>
                  <h3 className="mb-3 font-mono text-xl font-bold text-foreground">{offer.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{offer.summary}</p>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">{offer.timelineLabel}. </span>
                    {offer.timeline}
                  </p>
                  <Link href={`/services#${offer.id}`} className="text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary">
                    {offer.scopeLabel}
                  </Link>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-10">
          <Link href="/products#samples" className="text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary">
            {more[locale] ?? more.en}
          </Link>
        </p>
      </div>
    </section>
  )
}
