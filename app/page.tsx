import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { MissionBuilder } from "@/components/mission-builder"
import { LatestSignals } from "@/components/latest-signals"
import { HomeStory } from "@/components/home-story"
import { AuditPanel } from "@/components/audit-panel"
import { Footer } from "@/components/footer"
import { AmbientLight } from "@/components/ambient-light"
import Link from "next/link"

export default function Home() {
  return (
    <main>
      <AmbientLight />
      <Navbar />
      <Hero />
      <MissionBuilder track="sahel" />
      <LatestSignals />
      <section className="section-pad pt-0">
        <div className="site-shell rounded-3xl border border-white/10 p-6">
          <p className="eyebrow">Inspection</p>
          <h2 className="display-title mt-3 text-3xl">Start with a sample image.</h2>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            Camera use is opt-in. The page says whether a frame leaves the device.
          </p>
          <Link href="/inspect" className="btn-primary mt-5">
            Open inspection
          </Link>
        </div>
      </section>
      <HomeStory />
      <section className="section-pad pt-0">
        <div className="site-shell rounded-3xl border border-white/10 p-6">
          <p className="eyebrow">Agent-ready</p>
          <h2 className="display-title mt-3 text-3xl">Browser agents can call the site tools.</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            When the browser exposes WebMCP, agents can read services and pricing, and prepare a mission, a briefing, or a digest signup. A person confirms any payment on Stripe. If WebMCP is unavailable, the pages still work by hand.
          </p>
        </div>
      </section>
      <AuditPanel />
      <Footer />
    </main>
  )
}
