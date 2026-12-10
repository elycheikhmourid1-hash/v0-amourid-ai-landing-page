"use client"

import { LeadFormDialog } from "@/components/lead-form-dialog"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/i18n"
import { COMPANY, contractingCopy, pickLocale } from "@/lib/copy/site"

export function ContractingView() {
  const { locale, dir } = useLanguage()
  const text = pickLocale(locale, contractingCopy)

  return (
    <article dir={dir} className="px-6 pb-24 pt-32">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">{text.eyebrow}</p>
        <h1 className="text-pretty font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{text.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{text.intro}</p>

        <h2 className="mt-14 font-mono text-2xl font-bold text-foreground">{text.capabilitiesTitle}</h2>
        <ul className="mt-4 space-y-3">
          {text.capabilities.map((item) => (
            <li key={item} className="text-sm leading-relaxed text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-mono text-2xl font-bold text-foreground">{text.diffTitle}</h2>
        <div className="mt-6 grid gap-4">
          {text.diffs.map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-card/50 p-5">
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 font-mono text-2xl font-bold text-foreground">{text.pastTitle}</h2>
        <ul className="mt-4 space-y-3">
          {text.past.map((item) => (
            <li key={item} className="text-sm leading-relaxed text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-mono text-2xl font-bold text-foreground">{text.statementTitle}</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text.statementBody}</p>
        <p className="mt-4">
          <a href={COMPANY.pdfPath} download className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
            {text.download}
          </a>
        </p>

        <h2 className="mt-14 font-mono text-2xl font-bold text-foreground">{text.companyTitle}</h2>
        <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-muted-foreground">
          <p className="text-foreground">{COMPANY.legalName}</p>
          {COMPANY.addressLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p>
            {COMPANY.founder}, {COMPANY.founderRole}
          </p>
          <p>
            <a className="underline underline-offset-4 hover:text-foreground" href={`mailto:${COMPANY.email}`}>
              {COMPANY.email}
            </a>
          </p>
          <p>
            <a className="underline underline-offset-4 hover:text-foreground" href={`tel:${COMPANY.phoneTel}`}>
              {COMPANY.phoneDisplay}
            </a>
          </p>
          <p>
            <a className="underline underline-offset-4 hover:text-foreground" href="https://aicoredigital.com">
              aicoredigital.com
            </a>
          </p>
          <p>
            <a className="underline underline-offset-4 hover:text-foreground" href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer">
              {COMPANY.linkedin}
            </a>
          </p>
        </address>

        <div className="mt-12">
          <LeadFormDialog>
            <Button size="lg" className="rounded-full px-8 font-semibold">
              {locale === "ar" ? "اطلب عرض سعر" : locale === "fr" ? "Demander un devis" : "Request a quote"}
            </Button>
          </LeadFormDialog>
        </div>
      </div>
    </article>
  )
}
