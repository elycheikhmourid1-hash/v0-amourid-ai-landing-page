"use client"

import Link from "next/link"
import { LeadFormDialog } from "@/components/lead-form-dialog"
import { CHECKOUT_URL } from "@/components/checkout-offer"
import { CARE_MAILTO } from "@/lib/home-copy"
import { homeCopy } from "@/lib/home-copy"
import { uiCopy } from "@/lib/ui-copy"
import { useLanguage } from "@/lib/i18n"
import { SceneImage } from "@/components/scene-image"
import { SpotlightCard } from "@/components/spotlight-card"
import { TryDemo } from "@/components/try-demo"
import { RoiCalculator } from "@/components/roi-calculator"
import { LiveTerminal } from "@/components/live-terminal"
import { Globe } from "@/components/globe"

export function HomeSections() {
  const { locale } = useLanguage()
  const home = homeCopy[locale]
  const copy = uiCopy[locale]
  const cards = home.build.cards.filter((card) => ["/services", "/robotics", "/sahel-intelligence"].includes(card.href))

  return (
    <>
      <section data-light="demo" className="section-pad scroll-rise">
        <div className="site-shell">
          <TryDemo copy={copy} />
        </div>
      </section>

      <section data-light="build" className="section-pad pt-0">
        <div className="site-shell">
          <p className="eyebrow">{home.build.eyebrow}</p>
          <h2 className="display-title mt-3 text-3xl md:text-4xl">{locale === "en" ? "Three desks. One rule." : home.build.title}</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {cards.map((card) => (
              <SpotlightCard key={card.href} className="surface h-full overflow-hidden rounded-2xl">
                <Link href={card.href} className="flex h-full flex-col">
                  <div className="relative h-36">
                    <SceneImage name={card.href === "/robotics" ? "robot" : card.href === "/sahel-intelligence" ? "sahel" : "control"} sizes="(max-width: 768px) 100vw, 360px" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold tracking-tight">{card.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section data-light="work" className="section-pad border-y border-white/10">
        <div className="site-shell grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[240px] overflow-hidden rounded-3xl">
            <SceneImage name="control" sizes="(max-width: 1024px) 100vw, 480px" />
          </div>
          <div>
            <p className="eyebrow">{home.process.eyebrow}</p>
            <h2 className="display-title mt-3 text-3xl md:text-4xl">{locale === "en" ? "Propose. Approve. Log." : home.process.title}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {home.process.steps.map((step) => (
                <article key={step.n} className="rounded-2xl border border-white/10 p-5">
                  <p className="font-mono text-xs text-cyan-200">{step.n}</p>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="checkout" data-light="offer" className="section-pad">
        <div className="site-shell grid gap-8 overflow-hidden rounded-3xl border border-white/10 md:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-[240px]">
            <SceneImage name="phone" sizes="(max-width: 768px) 100vw, 560px" />
          </div>
          <div className="p-6 md:p-10">
            <p className="eyebrow">{home.offer.eyebrow}</p>
            <h2 className="display-title mt-3 text-3xl md:text-4xl">{home.offer.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{home.offer.body}</p>
            <p className="mt-6 text-4xl font-semibold tracking-tight">$190</p>
            <a href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
              {home.offer.pay}
            </a>
            <a href={CARE_MAILTO} className="mt-4 block text-sm text-muted-foreground hover:text-foreground">
              {copy.care}
            </a>
          </div>
        </div>
      </section>

      <section data-light="roi" className="section-pad pt-0">
        <div className="site-shell">
          <RoiCalculator copy={copy} />
        </div>
      </section>

      <section data-light="robotics" className="section-pad pt-0">
        <div className="site-shell grid gap-6 lg:grid-cols-2">
          <LiveTerminal title={copy.terminalTitle} note={copy.terminalNote} />
          <div className="surface rounded-3xl p-6">
            <p className="eyebrow">Sahel Intelligence</p>
            <div className="relative mt-4 h-40 overflow-hidden rounded-2xl">
              <SceneImage name="sahel" sizes="(max-width: 1024px) 100vw, 480px" />
            </div>
            <h2 className="mt-4 text-xl font-semibold">Issue #1 is free to read.</h2>
            <p className="mt-2 text-sm text-muted-foreground">Mauritania signed a €260.9M contract for the Nouadhibou deep-water port.</p>
            <Link href="/sahel-intelligence/issue-1" className="btn-ghost mt-5">
              Read the sample
            </Link>
          </div>
        </div>
      </section>

      <section data-light="globe" className="section-pad pt-0">
        <div className="site-shell grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Coverage</p>
            <h2 className="display-title mt-3 text-3xl">{copy.globeTitle}</h2>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">{copy.globeBody}</p>
          </div>
          <Globe />
        </div>
      </section>

      <section data-light="data" className="section-pad pt-0">
        <div className="site-shell rounded-3xl border border-white/10 p-6 md:p-10">
          <p className="eyebrow">Trust</p>
          <h2 className="display-title mt-3 text-3xl">{copy.dataTitle}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{copy.dataBody}</p>
          <Link href="/privacy" className="mt-5 inline-block text-sm text-cyan-200">
            {copy.footer.privacy}
          </Link>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="site-shell rounded-3xl border border-white/10 px-6 py-14 text-center">
          <h2 className="display-title text-3xl md:text-4xl">{home.final.title}</h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">{home.final.body}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <LeadFormDialog>
              <button type="button" className="btn-primary">
                {home.final.book}
              </button>
            </LeadFormDialog>
            <Link href="/contact" className="btn-ghost">
              {home.final.contact}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
