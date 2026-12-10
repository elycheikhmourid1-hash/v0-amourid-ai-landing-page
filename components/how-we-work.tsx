"use client"

import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/i18n"
import { howCopy, pickLocale } from "@/lib/copy/site"

export function HowWeWork() {
  const { locale } = useLanguage()
  const text = pickLocale(locale, howCopy)

  return (
    <section id="how-we-work" className="relative bg-secondary/40 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">{text.eyebrow}</p>
          <h2 className="text-pretty font-mono text-3xl font-bold tracking-tight shimmer sm:text-4xl">{text.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{text.intro}</p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {text.steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-2xl glass spotlight glow-ring p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="block bg-gradient-to-br from-primary to-accent-secondary bg-clip-text font-mono text-5xl font-black text-transparent">
                  {step.number}
                </span>
                <h3 className="mb-2 mt-4 font-mono text-lg font-bold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
