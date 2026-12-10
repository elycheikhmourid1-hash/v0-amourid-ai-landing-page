"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/i18n"
import { pickLocale, solutionsCopy } from "@/lib/copy/site"

function ExternalOrLocal({ href, label, external }: { href: string; label: string; external?: boolean }) {
  const className = "text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  )
}

export function SolutionsView() {
  const { locale, dir } = useLanguage()
  const text = pickLocale(locale, solutionsCopy)

  return (
    <div dir={dir}>
      <section className="px-6 pb-16 pt-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">{text.eyebrow}</p>
            <h1 className="text-pretty font-mono text-4xl font-bold tracking-tight text-foreground shimmer sm:text-5xl">{text.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{text.intro}</p>
          </div>
          <p className="mb-12 rounded-2xl glass px-6 py-4 text-sm font-medium leading-relaxed text-foreground sm:text-base">{text.rule}</p>

          <h2 className="mb-6 font-mono text-2xl font-bold text-foreground">{text.portfolioTitle}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {text.items.map((item) => (
              <article key={item.name} className="flex h-full flex-col rounded-2xl glass p-8">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h3 className="font-mono text-xl font-bold text-foreground">{item.name}</h3>
                  <span className="inline-flex shrink-0 items-center rounded-full border border-cyan-400/60 bg-cyan-400/10 px-3 py-1 text-xs font-bold tracking-wide text-cyan-200">
                    {item.status}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                {item.links.length > 0 && (
                  <div className="mt-6 flex flex-col items-start gap-2">
                    {item.links.map((link) => (
                      <ExternalOrLocal key={link.href} {...link} />
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="samples" className="scroll-mt-24 px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-mono text-3xl font-bold text-foreground">{text.samplesTitle}</h2>
          <p className="mt-4 max-w-3xl rounded-2xl border border-amber-400/40 bg-amber-400/10 px-6 py-4 text-sm leading-relaxed text-foreground">
            {text.samplesBanner}
          </p>
          <div className="mt-10 grid gap-8">
            {text.samples.map((sample) => (
              <article key={sample.title} className="rounded-3xl border border-border/60 bg-card/40 p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  {locale === "ar" ? "نموذج توضيحي" : locale === "fr" ? "Illustratif" : "Illustrative"}
                </p>
                <h3 className="mt-2 font-mono text-2xl font-bold text-foreground">{sample.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{sample.basedOn}</p>
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{text.problem}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sample.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{text.approach}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sample.approach}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{text.deliverable}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sample.deliverable}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-4">
                  {sample.links.map((link) => (
                    <ExternalOrLocal key={link.href} {...link} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
