"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { LeadFormDialog } from "@/components/lead-form-dialog"
import { LogoMark } from "@/components/logo"
import { LanguageSwitcher } from "@/components/language-switcher"

const links = [
  { href: "/services", label: "Services" },
  { href: "/robotics", label: "Robotics" },
  { href: "/sahel-intelligence", label: "Intelligence" },
  { href: "/founder", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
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
          <LanguageSwitcher compact />
          <LeadFormDialog>
            <button type="button" className="btn-primary min-h-10 px-4 text-sm">
              Book a call
            </button>
          </LeadFormDialog>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="rounded-full p-2"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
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
                Book a call
              </button>
            </LeadFormDialog>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
