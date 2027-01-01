"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { LeadFormDialog } from "@/components/lead-form-dialog"
import { LogoMark } from "@/components/logo"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/lib/i18n"
import { homeCopy } from "@/lib/home-copy"

const groups = [
  {
    key: "work" as const,
    links: [
      { href: "/services", label: "Services" },
      { href: "/products", label: "Products" },
      { href: "/robotics", label: "Robotics" },
      { href: "/desk", label: "Desk" },
      { href: "/marketing", label: "Marketing" },
    ],
  },
  {
    key: "intelligence" as const,
    links: [
      { href: "/sahel-intelligence", label: "Sahel Intelligence" },
      { href: "/mauritania-briefs", label: "Mauritania Briefs" },
      { href: "/briefings", label: "Briefings" },
    ],
  },
  {
    key: "company" as const,
    links: [
      { href: "/founder", label: "Founder" },
      { href: "/contact", label: "Contact" },
    ],
  },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { locale } = useLanguage()
  const copy = homeCopy[locale]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/75 backdrop-blur-xl">
      <div className="site-shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark box={36} />
          <span className="font-display text-sm font-bold tracking-tight md:text-base">AICore Digital</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {groups.map((group) => (
            <div key={group.key} className="group relative">
              <button type="button" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {copy.nav[group.key]}
              </button>
              <div className="invisible absolute left-0 top-full z-50 min-w-[200px] pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="rounded-2xl border border-white/10 bg-background/95 p-2 shadow-2xl">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <LeadFormDialog>
            <button type="button" className="btn-primary min-h-10 px-4 text-sm">
              {copy.nav.book}
            </button>
          </LeadFormDialog>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="rounded-full p-2 text-foreground"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-background/95 px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-5" aria-label="Mobile">
            {groups.map((group) => (
              <div key={group.key}>
                <p className="eyebrow mb-2">{copy.nav[group.key]}</p>
                <div className="flex flex-col gap-2">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-base text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <LeadFormDialog>
              <button type="button" className="btn-primary mt-2 w-full">
                {copy.nav.book}
              </button>
            </LeadFormDialog>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
