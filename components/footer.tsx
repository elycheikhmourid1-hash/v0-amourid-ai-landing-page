"use client"

import { useLanguage } from "@/lib/i18n"
import { COMPANY, navCopy, pickLocale } from "@/lib/copy/site"

const legal = {
  en: { privacy: "Privacy", terms: "Terms" },
  ar: { privacy: "الخصوصية", terms: "الشروط" },
  fr: { privacy: "Confidentialité", terms: "Conditions" },
}

export function Footer() {
  const { locale } = useLanguage()
  const nav = pickLocale(locale, navCopy)
  const words = legal[locale === "ar" || locale === "fr" ? locale : "en"]

  return (
    <footer className="border-t border-border bg-secondary px-6 py-12" aria-label="Site footer">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-xs font-bold text-primary-foreground">A</span>
              </div>
              <span className="font-mono text-sm font-bold uppercase tracking-tight text-foreground">
                {COMPANY.legalName}
              </span>
            </div>
            <p className="text-center text-xs text-muted-foreground md:text-start">
              {COMPANY.addressLines.join(", ")}
            </p>
            <p className="text-xs text-muted-foreground">
              {COMPANY.founderRole} · {COMPANY.founder}
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {nav.links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
            <a href="/privacy" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {words.privacy}
            </a>
            <a href="/terms" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {words.terms}
            </a>
          </nav>

          <div className="flex flex-col items-center gap-1 md:items-end">
            <a className="text-sm text-muted-foreground hover:text-foreground" href={`mailto:${COMPANY.email}`}>
              {COMPANY.email}
            </a>
            <a className="text-sm text-muted-foreground hover:text-foreground" href={`tel:${COMPANY.phoneTel}`}>
              {COMPANY.phoneDisplay}
            </a>
            <a className="text-sm text-muted-foreground hover:text-foreground" href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground/70">
          © 2026 {COMPANY.legalName}. All rights reserved. We do not sell personal information.
        </p>
      </div>
    </footer>
  )
}
