"use client"

import { useLanguage } from "@/lib/i18n"
import { pickLocale, quoteCopy } from "@/lib/copy/site"
import { QuoteForm } from "@/components/quote-form"

export function Contact() {
  const { locale, dir } = useLanguage()
  const text = pickLocale(locale, quoteCopy)

  return (
    <section id="contact" dir={dir} className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-start">
          <h2 className="font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{text.sectionTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{text.sectionIntro}</p>
          <p className="mt-3 text-sm font-medium text-foreground">{text.human}</p>
          <p className="mt-1 text-sm text-muted-foreground">{text.reply}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <QuoteForm source="homepage" />
        </div>
      </div>
    </section>
  )
}
