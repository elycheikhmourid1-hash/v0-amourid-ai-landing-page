"use client"

import Link from "next/link"
import { LogoMark } from "@/components/logo"
import { useLanguage } from "@/lib/i18n"
import { homeCopy } from "@/lib/home-copy"

export function Footer() {
  const { locale } = useLanguage()
  const copy = homeCopy[locale]

  return (
    <footer className="border-t border-white/10 bg-black/20 px-0 py-14" aria-label="Site footer">
      <div className="site-shell grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <LogoMark box={32} />
            <span className="font-display text-sm font-bold">AICore Digital LLC</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">2927 Williamsburg Road, Henrico, VA 23231</p>
          <p className="mt-1 text-sm text-muted-foreground">Founder-led · Ely Cheikh Mourid</p>
        </div>

        <nav className="grid grid-cols-2 gap-3 text-sm">
          <Link href="/services" className="text-muted-foreground hover:text-foreground">Services</Link>
          <Link href="/products" className="text-muted-foreground hover:text-foreground">Products</Link>
          <Link href="/robotics" className="text-muted-foreground hover:text-foreground">Robotics</Link>
          <Link href="/sahel-intelligence" className="text-muted-foreground hover:text-foreground">Sahel Intelligence</Link>
          <Link href="/mauritania-briefs" className="text-muted-foreground hover:text-foreground">Mauritania Briefs</Link>
          <Link href="/briefings" className="text-muted-foreground hover:text-foreground">Briefings</Link>
          <Link href="/founder" className="text-muted-foreground hover:text-foreground">Founder</Link>
          <Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link>
          <Link href="/privacy" className="text-muted-foreground hover:text-foreground">Privacy</Link>
          <Link href="/terms" className="text-muted-foreground hover:text-foreground">Terms</Link>
        </nav>

        <div className="flex flex-col gap-2 text-sm">
          <a className="text-muted-foreground hover:text-foreground" href="mailto:elycheikh@aicoredigital.com">
            elycheikh@aicoredigital.com
          </a>
          <a
            className="text-muted-foreground hover:text-foreground"
            href="https://www.linkedin.com/in/ely-cheikh-mourid-7150b12b2"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <p className="site-shell mt-10 text-xs text-muted-foreground">{copy.footer.rights}</p>
    </footer>
  )
}
