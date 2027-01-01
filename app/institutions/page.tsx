import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MissionBuilder } from "@/components/mission-builder"
import { InspectDesk } from "@/components/inspect-desk"

export default function InstitutionsPage() {
  return (
    <main>
      <Navbar />
      <section className="section-pad pt-8">
        <div className="site-shell">
          <p className="eyebrow">Institutions</p>
          <h1 className="display-title mt-3 text-4xl md:text-5xl">Sovereign, supervised systems.</h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            For ministries, regulators, and operators that need a named person to decide. This page is separate from private-sector research. It does not offer introductions to officials.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 p-5">
              <h2 className="text-xl font-semibold">Supervised AI</h2>
              <p className="mt-2 text-sm text-muted-foreground">The system proposes. A person approves. The decision is logged. Data stays in the country the client names.</p>
            </article>
            <article className="rounded-2xl border border-white/10 p-5">
              <h2 className="text-xl font-semibold">Robotics Ops</h2>
              <p className="mt-2 text-sm text-muted-foreground">A software simulation for remote sites. A hardware pilot is a request, not a shipped fleet.</p>
              <Link href="/robotics" className="mt-3 inline-block text-sm text-cyan-200">Open the simulation</Link>
            </article>
            <article className="rounded-2xl border border-white/10 p-5">
              <h2 className="text-xl font-semibold">RASD | رصد</h2>
              <p className="mt-2 text-sm text-muted-foreground">Telecom CDR and SIM-box fraud analytics for regulators. Private demo on request. No public link.</p>
            </article>
          </div>
          <Link href="/contact" className="btn-primary mt-8">
            Request a pilot
          </Link>
        </div>
      </section>
      <MissionBuilder track="institutions" />
      <InspectDesk track="institutions" />
      <Footer />
    </main>
  )
}
