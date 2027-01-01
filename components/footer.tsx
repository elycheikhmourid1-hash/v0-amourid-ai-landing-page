import Link from "next/link"
import { LogoMark } from "@/components/logo"

export function Footer() {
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
          <Link href="/products" className="hover:text-foreground">Products</Link>
          <Link href="/mauritania-briefs" className="hover:text-foreground">Mauritania</Link>
          <Link href="/briefings" className="hover:text-foreground">Briefings</Link>
          <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
          <Link href="/terms" className="hover:text-foreground">Terms</Link>
        </nav>
      </div>
      <p className="site-shell mt-8 text-xs text-muted-foreground">© 2026 AICore Digital LLC. We do not sell personal information.</p>
    </footer>
  )
}
