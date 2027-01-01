"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Search, X } from "lucide-react"
import { LeadFormDialog } from "@/components/lead-form-dialog"
import { LogoMark } from "@/components/logo"
import { LanguageSwitcher } from "@/components/language-switcher"
import { CommandPalette } from "@/components/command-palette"
import { useLanguage } from "@/lib/i18n"
import { uiCopy } from "@/lib/ui-copy"

export function Navbar() {
  const { locale } = useLanguage()
  const copy = uiCopy[locale]
  const [mobileOpen, setMobileOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const links = [
    { href: "/services", label: copy.nav.services },
    { href: "/robotics", label: copy.nav.robotics },
    { href: "/sahel-intelligence", label: "Sahel Intel" },
    { href: "/founder", label: copy.nav.about },
    { href: "/contact", label: copy.nav.contact },
  ]

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
        <Link href="/sahel-intelligence" className="announce-bar">
          <span>{copy.announce}</span>
          <span className="underline underline-offset-4">{copy.announceCta}</span>
        </Link>
        <header className="border-b border-white/10 bg-background/80 backdrop-blur-xl">
          <div className="site-shell flex h-16 items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <LogoMark box={32} />
              <span className="text-sm font-semibold tracking-tight">AICore Digital</span>
            </Link>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <button type="button" className="rounded-full border border-white/10 p-2" onClick={() => setPaletteOpen(true)} aria-label={copy.search}>
                <Search className="h-4 w-4" />
              </button>
              <LanguageSwitcher compact />
              <LeadFormDialog>
                <button type="button" className="btn-primary min-h-10 px-4 text-sm">
                  Book a briefing
                </button>
              </LeadFormDialog>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button type="button" className="rounded-full border border-white/10 p-2" onClick={() => setPaletteOpen(true)} aria-label={copy.search}>
                <Search className="h-4 w-4" />
              </button>
              <LanguageSwitcher compact />
              <button
                type="button"
                className="rounded-full p-2"
                onClick={() => setMobileOpen((open) => !open)}
                aria-label={mobileOpen ? copy.nav.close : copy.nav.open}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileOpen ? (
            <nav className="border-t border-white/10 bg-background px-5 py-5 lg:hidden" aria-label="Mobile">
              <div className="flex flex-col gap-4">
                {links.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-base">
                    {link.label}
                  </Link>
                ))}
                <LeadFormDialog>
                  <button type="button" className="btn-primary mt-2 w-full">
                    Book a briefing
                  </button>
                </LeadFormDialog>
              </div>
            </nav>
          ) : null}
        </header>
      </div>
      <div className="h-[6.75rem]" aria-hidden="true" />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} placeholder={copy.palettePlaceholder} />
    </>
  )
}
