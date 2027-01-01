"use client"

import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SceneImage } from "@/components/scene-image"
import { STRIPE } from "@/lib/offers"
import { useLanguage } from "@/lib/i18n"

const copy = {
  en: {
    eyebrow: "Pricing",
    title: "Listed offers.",
    body: "Private-sector research first. The customer assistant is a secondary line.",
    digest: "Free Sahel digest",
    snapshot: "Mauritania Snapshot",
    standard: "Mauritania Standard",
    premium: "Mauritania Premium",
    team: "Sahel Team",
    enterprise: "Sahel Enterprise",
    assistant: "AI customer assistant",
    custom: "Custom and institution work",
    customBody: "No public price. Request a pilot or book a briefing.",
    pay: "Open Stripe",
  },
  fr: {
    eyebrow: "Tarifs",
    title: "Offres affichées.",
    body: "La recherche privée d’abord. L’assistant client est une ligne secondaire.",
    digest: "Digest Sahel gratuit",
    snapshot: "Mauritanie Snapshot",
    standard: "Mauritanie Standard",
    premium: "Mauritanie Premium",
    team: "Sahel Team",
    enterprise: "Sahel Enterprise",
    assistant: "Assistant client IA",
    custom: "Travail sur mesure et institutions",
    customBody: "Pas de tarif public. Demandez un pilote ou réservez un briefing.",
    pay: "Ouvrir Stripe",
  },
  ar: {
    eyebrow: "الأسعار",
    title: "العروض المعلنة.",
    body: "بحث القطاع الخاص أولاً. ومساعد العملاء خط ثانوي.",
    digest: "نشرة الساحل المجانية",
    snapshot: "موريتانيا Snapshot",
    standard: "موريتانيا Standard",
    premium: "موريتانيا Premium",
    team: "Sahel Team",
    enterprise: "Sahel Enterprise",
    assistant: "مساعد العملاء بالذكاء الاصطناعي",
    custom: "عمل خاص وللمؤسسات",
    customBody: "لا يوجد سعر عام. اطلب تجربة أو احجز إحاطة.",
    pay: "افتح Stripe",
  },
}

const packages = [
  { key: "digest", price: "Free", href: "/sahel-intelligence", external: false },
  { key: "snapshot", price: "$500", href: STRIPE.briefSnapshot, external: true },
  { key: "standard", price: "$1,500", href: STRIPE.briefStandard, external: true },
  { key: "premium", price: "$2,500", href: STRIPE.briefPremium, external: true },
  { key: "team", price: "$299/mo", href: STRIPE.sahelTeam, external: true },
  { key: "enterprise", price: "$1,500/mo", href: STRIPE.sahelEnterprise, external: true },
] as const

export default function PricingPage() {
  const { locale } = useLanguage()
  const text = copy[locale]
  return (
    <main>
      <Navbar />
      <section className="section-pad pt-8">
        <div className="site-shell">
          <p className="eyebrow">{text.eyebrow}</p>
          <h1 className="display-title mt-3 text-4xl md:text-5xl">{text.title}</h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">{text.body}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((item) => (
              <article key={item.key} className="surface rounded-3xl p-6">
                <h2 className="text-xl font-semibold">{text[item.key]}</h2>
                <p className="mt-3 text-3xl font-semibold">{item.price}</p>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
                    {text.pay}
                  </a>
                ) : (
                  <Link href={item.href} className="btn-primary mt-6">
                    {text.digest}
                  </Link>
                )}
              </article>
            ))}
          </div>
          <article className="surface mt-6 overflow-hidden rounded-3xl md:grid md:grid-cols-2">
            <div className="relative min-h-[200px]">
              <SceneImage name="phone" sizes="(max-width: 768px) 100vw, 520px" />
            </div>
            <div className="p-6">
              <p className="eyebrow">Secondary</p>
              <h2 className="mt-2 text-2xl font-semibold">{text.assistant}</h2>
              <p className="mt-2 text-4xl font-semibold">$190</p>
              <a href={STRIPE.assistant} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">
                {text.pay}
              </a>
            </div>
          </article>
          <article className="mt-6 rounded-3xl border border-white/10 p-6">
            <h2 className="text-2xl font-semibold">{text.custom}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{text.customBody}</p>
            <Link href="/contact" className="btn-ghost mt-6">
              Book a briefing
            </Link>
          </article>
        </div>
      </section>
      <Footer />
    </main>
  )
}
