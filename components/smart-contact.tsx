"use client"

import { useLanguage } from "@/lib/i18n"
import { COMPANY, pickLocale, quoteCopy } from "@/lib/copy/site"
import { QuoteForm } from "@/components/quote-form"

export function SmartContact() {
  const { locale, dir } = useLanguage()
  const text = pickLocale(locale, quoteCopy)

  return (
    <section dir={dir} className="px-6 pb-24 pt-32">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-start text-sm font-semibold uppercase tracking-widest text-accent">{text.title}</p>
        <h1 className="text-start font-mono text-4xl font-bold tracking-tight text-foreground">{text.sectionTitle}</h1>
        <p className="mt-4 text-start text-base leading-relaxed text-muted-foreground">{text.sectionIntro}</p>
        <p className="mt-3 text-start text-sm font-medium text-foreground">{text.human}</p>
        <p className="mt-1 text-start text-sm text-muted-foreground">{text.reply}</p>
        <address className="mt-6 space-y-1 text-start text-sm not-italic text-muted-foreground">
          {COMPANY.addressLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p>
            <a href={`mailto:${COMPANY.email}`} className="underline underline-offset-4 hover:text-foreground">
              {COMPANY.email}
            </a>
          </p>
          <p>
            <a href={`tel:${COMPANY.phoneTel}`} className="underline underline-offset-4 hover:text-foreground">
              {COMPANY.phoneDisplay}
            </a>
          </p>
          <p>
            <a href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
              LinkedIn
            </a>
          </p>
        </address>
        <div className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <QuoteForm source="contact" />
        </div>
      </div>
    </section>
  )
}
