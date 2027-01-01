"use client"

import { LeadFormDialog } from "@/components/lead-form-dialog"
import { HeroRobot } from "@/components/alive/hero-robot"
import { NetworkField } from "@/components/alive/network-field"
import { LiveDemoCard } from "@/components/live-demo-card"
import { useLanguage } from "@/lib/i18n"
import { homeCopy } from "@/lib/home-copy"

export function Hero() {
  const { locale } = useLanguage()
  const copy = homeCopy[locale]

  return (
    <section className="relative overflow-hidden pt-20 md:pt-28">
      <NetworkField />
      <div className="noise" />
      <div className="site-shell relative z-10 pb-12 lg:pb-24">
        <div className="grid grid-cols-[minmax(0,1fr)_42%] items-start gap-x-3 gap-y-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
              {copy.hero.badge}
            </p>
          </div>

          <h1 className="display-title text-[2.05rem] sm:text-5xl lg:col-start-1 lg:text-[4.4rem]">
            <span className="block text-foreground">{copy.hero.titleA}</span>
            <span className="mt-1 block bg-gradient-to-r from-fuchsia-300 via-white to-cyan-300 bg-clip-text text-transparent">
              {copy.hero.titleB}
            </span>
          </h1>

          <div className="lg:col-start-2 lg:row-span-4 lg:row-start-1">
            <HeroRobot />
            <div className="mt-5 hidden lg:block">
              <LiveDemoCard copy={copy.demo} />
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1 lg:col-start-1">
            <p className="max-w-xl text-base font-medium text-foreground/90 md:text-lg">{copy.hero.subtitle}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{copy.hero.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <LeadFormDialog>
                <button type="button" className="btn-primary w-full sm:w-auto">
                  {copy.hero.book}
                </button>
              </LeadFormDialog>
              <a href="#live-demo" className="btn-ghost w-full sm:w-auto">
                {copy.hero.demo}
              </a>
            </div>
            <ul className="mt-6 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-5">
              {copy.hero.proof.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 lg:hidden">
              <LiveDemoCard copy={copy.demo} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
