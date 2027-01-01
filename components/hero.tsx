"use client"

import { LeadFormDialog } from "@/components/lead-form-dialog"
import { HeroRobot } from "@/components/alive/hero-robot"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 md:pt-28">
      <div className="site-shell grid items-center gap-10 pb-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-16">
        <div>
          <p className="text-sm text-muted-foreground">AICore Digital LLC · Virginia</p>
          <h1 className="display-title mt-5 text-[2.4rem] sm:text-6xl lg:text-[4.25rem]">
            AI that assists.
            <span className="mt-1 block text-fuchsia-200">Humans that decide.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Supervised automation. A person records every decision.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LeadFormDialog>
              <button type="button" className="btn-primary w-full sm:w-auto">
                Book a call
              </button>
            </LeadFormDialog>
            <a href="https://chatbot-preview.apps.grok.bot" target="_blank" rel="noopener noreferrer" className="btn-ghost w-full sm:w-auto">
              Try the live demo
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[280px] lg:max-w-[380px]">
          <HeroRobot />
        </div>
      </div>
    </section>
  )
}
