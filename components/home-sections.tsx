"use client"

import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { ApprovalConsole } from "@/components/alive/approval-console"
import { LeadFormDialog } from "@/components/lead-form-dialog"
import { useLanguage } from "@/lib/i18n"
import { CARE_MAILTO, homeCopy } from "@/lib/home-copy"
import { CHECKOUT_URL } from "@/components/checkout-offer"

export function HomeSections() {
  const { locale } = useLanguage()
  const copy = homeCopy[locale]

  return (
    <>
      <section id="what-we-build" className="section-pad">
        <div className="site-shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{copy.build.eyebrow}</p>
            <h2 className="display-title mt-3 text-3xl md:text-5xl">{copy.build.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{copy.build.body}</p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {copy.build.cards.map((card, i) => (
              <Reveal key={card.href} delay={i * 0.06}>
                <Link href={card.href} className="surface glow-card group flex h-full flex-col rounded-3xl p-6">
                  <p className="text-xs uppercase tracking-[0.16em] text-cyan-200/80">{card.kicker}</p>
                  <h3 className="mt-3 font-display text-2xl tracking-tight">{card.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                    {card.cta}
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="how-we-work" className="section-pad bg-white/[0.02]">
        <div className="site-shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{copy.process.eyebrow}</p>
            <h2 className="display-title mt-3 text-3xl md:text-5xl">{copy.process.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{copy.process.body}</p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {copy.process.steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.06}>
                <article className="surface glow-card h-full rounded-3xl p-6">
                  <p className="font-mono text-sm text-cyan-200">{step.n}</p>
                  <h3 className="mt-3 font-display text-xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <ApprovalConsole copy={copy.process} />
          </Reveal>
        </div>
      </section>

      <section id="checkout" className="section-pad">
        <div className="site-shell">
          <Reveal>
            <div className="surface glow-card grid gap-10 rounded-[2rem] p-6 md:grid-cols-[1.3fr_0.7fr] md:p-10">
              <div>
                <p className="eyebrow">{copy.offer.eyebrow}</p>
                <h2 className="display-title mt-3 text-3xl md:text-5xl">{copy.offer.title}</h2>
                <p className="mt-4 text-lg text-muted-foreground">{copy.offer.body}</p>
                <ul className="mt-6 space-y-3">
                  {copy.offer.included.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/25 p-6 text-center">
                <p className="font-display text-5xl">{copy.offer.price}</p>
                <p className="mt-2 text-sm text-muted-foreground">{copy.offer.once}</p>
                <a
                  href={CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full"
                >
                  {copy.offer.pay}
                </a>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{copy.offer.care}</p>
                <a href={CARE_MAILTO} className="btn-ghost mt-4 w-full text-sm">
                  {copy.offer.careCta}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="industries" className="section-pad bg-white/[0.02]">
        <div className="site-shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{copy.industries.eyebrow}</p>
            <h2 className="display-title mt-3 text-3xl md:text-5xl">{copy.industries.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{copy.industries.body}</p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {copy.industries.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <article className="surface glow-card h-full rounded-3xl p-6">
                  <h3 className="font-display text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <Reveal className="surface glow-card rounded-[2rem] p-8 md:p-12">
            <p className="eyebrow">{copy.languages.eyebrow}</p>
            <h2 className="display-title mt-3 max-w-3xl text-3xl md:text-5xl">{copy.languages.title}</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{copy.languages.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["العربية", "Français", "English"].map((lang) => (
                <span key={lang} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
                  {lang}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white/[0.02]">
        <div className="site-shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{copy.rules.eyebrow}</p>
            <h2 className="display-title mt-3 text-3xl md:text-5xl">{copy.rules.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{copy.rules.body}</p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {copy.rules.items.map((item) => (
              <article key={item.title} className="surface rounded-3xl p-6">
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section-pad">
        <div className="site-shell max-w-3xl">
          <Reveal>
            <p className="eyebrow">{copy.faq.eyebrow}</p>
            <h2 className="display-title mt-3 text-3xl md:text-5xl">{copy.faq.title}</h2>
          </Reveal>
          <div className="mt-10 divide-y divide-white/10 rounded-3xl border border-white/10">
            {copy.faq.items.map((item) => (
              <details key={item.q} className="group px-5 py-4">
                <summary className="cursor-pointer list-none font-medium marker:content-none">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="site-shell">
          <Reveal className="surface glow-card rounded-[2rem] px-6 py-12 text-center md:px-12">
            <h2 className="display-title text-3xl md:text-5xl">{copy.final.title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">{copy.final.body}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LeadFormDialog>
                <button type="button" className="btn-primary">
                  {copy.final.book}
                </button>
              </LeadFormDialog>
              <Link href="/contact" className="btn-ghost">
                {copy.final.contact}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
