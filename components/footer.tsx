"use client"

import Link from "next/link"
import { LogoMark } from "@/components/logo"
import { useLanguage } from "@/lib/i18n"
import { uiCopy } from "@/lib/ui-copy"
import { STRIPE } from "@/lib/offers"
import { whatsappUrl, withLang } from "@/lib/with-lang"

export function Footer() {
  const { locale } = useLanguage()
  const copy = uiCopy[locale]
  return (
    <footer className="border-t border-white/10 py-12" aria-label="Site footer">
      <div className="site-shell flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <LogoMark box={28} />
            <span className="text-sm font-semibold">AICore Digital LLC</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">2927 Williamsburg Road, Henrico, VA 23231</p>
          <a className="mt-2 block text-sm text-muted-foreground hover:text-foreground" href="mailto:elycheikh@aicoredigital.com">
            elycheikh@aicoredigital.com
          </a>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link href={withLang("/pricing", locale)} className="inline-flex min-h-11 items-center hover:text-foreground">{copy.footer.pricing}</Link>
          <Link href="/products" className="hover:text-foreground">{copy.footer.products}</Link>
          <Link href="/mauritania-briefs" className="hover:text-foreground">{copy.footer.mauritania}</Link>
          <Link href="/briefings" className="hover:text-foreground">{copy.footer.briefings}</Link>
          <Link href="/privacy" className="hover:text-foreground">{copy.footer.privacy}</Link>
          <Link href="/terms" className="hover:text-foreground">{copy.footer.terms}</Link>
        </nav>
      </div>
      <div className="site-shell mt-6 flex flex-wrap gap-3">
        <a href={whatsappUrl(locale)} target="_blank" rel="noopener noreferrer" className="btn-ghost min-h-12">
          WhatsApp
        </a>
        <a href={STRIPE.sahelTeam} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Sahel Team — $299/mo
        </a>
      </div>
      <p className="site-shell mt-8 text-xs text-muted-foreground">{copy.footer.rights}</p>
    </footer>
  )
}
