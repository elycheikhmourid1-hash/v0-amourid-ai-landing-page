"use client"

import Link from "next/link"
import { DigestForm } from "@/components/sahel-intelligence/digest-form"
import { FounderEmblem } from "@/components/founder-emblem"
import { STRIPE } from "@/lib/offers"
import { SpotlightCard } from "@/components/spotlight-card"

const cards = [
  {
    title: "RASD | رصد",
    tag: "Private demo on request",
    body: "Telecom CDR and SIM-box fraud analytics for regulators. No public link.",
    href: null,
  },
  {
    title: "Robotics Ops",
    tag: "Simulation",
    body: "A supervised console for remote sites. The robot proposes. A person approves.",
    href: "/robotics",
  },
  {
    title: "AegisDOCA",
    tag: "Concept",
    body: "A sovereign AI fabric-security concept on NVIDIA BlueField and DOCA. Not a shipped product.",
    href: "/institutions",
  },
  {
    title: "Sahel Intelligence",
    tag: "Demo",
    body: "Ongoing private-sector notes. West Africa moves fast. Know first.",
    href: "/sahel-intelligence",
  },
  {
    title: "Mauritania briefs",
    tag: "Demo",
    body: "One-off private-sector research. Fixed-price, paid upfront.",
    href: "/mauritania-briefs",
  },
  {
    title: "AI customer assistant",
    tag: "Demo",
    body: "A secondary line for a website. $190 setup.",
    href: "https://chatbot-preview.apps.grok.bot",
  },
]

export function HomeStory() {
  return (
    <>
      <section data-guide="money" className="section-pad">
        <div className="site-shell">
          <p className="eyebrow">Private-sector path</p>
          <h2 className="display-title mt-3 text-3xl md:text-4xl">West Africa moves fast. Know first.</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            Free digest, then a one-off Mauritania brief, then Sahel Team. Private-sector research only, no government intermediation, FCPA-compliant.
          </p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 p-5">
              <p className="text-sm text-cyan-100">1 · Free</p>
              <h3 className="mt-2 text-xl font-semibold">Sahel digest</h3>
              <div className="mt-4">
                <DigestForm />
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 p-5">
              <p className="text-sm text-cyan-100">2 · One-off</p>
              <h3 className="mt-2 text-xl font-semibold">Mauritania Snapshot</h3>
              <p className="mt-3 text-3xl font-semibold">$500</p>
              <a href={STRIPE.briefSnapshot} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
                Order Snapshot
              </a>
              <Link href="/mauritania-briefs" className="mt-3 block text-sm text-cyan-200">
                See the briefs
              </Link>
            </div>
            <div className="rounded-3xl border border-white/10 p-5">
              <p className="text-sm text-cyan-100">3 · Ongoing</p>
              <h3 className="mt-2 text-xl font-semibold">Sahel Team</h3>
              <p className="mt-3 text-3xl font-semibold">$299/mo</p>
              <a href={STRIPE.sahelTeam} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
                Subscribe
              </a>
            </div>
          </div>
        </div>
      </section>

      <section data-guide="work" className="section-pad pt-0">
        <div className="site-shell">
          <p className="eyebrow">Flagship work</p>
          <h2 className="display-title mt-3 text-3xl">Two tracks. One rule.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
              const inner = (
                <div className="p-5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-amber-100">{card.tag}</p>
                  <h3 className="mt-2 text-xl font-semibold">{card.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{card.body}</p>
                </div>
              )
              return (
                <SpotlightCard key={card.title} className="surface rounded-2xl" >
                  <div data-guide-card>
                    {card.href ? (
                      <Link href={card.href}>{inner}</Link>
                    ) : (
                      inner
                    )}
                  </div>
                </SpotlightCard>
              )
            })}
          </div>
        </div>
      </section>

      <section data-guide="sovereignty" className="section-pad pt-0">
        <div className="site-shell">
          <p className="eyebrow">Sovereignty by design</p>
          <h2 className="display-title mt-3 text-3xl">The client names where the data stays.</h2>
          <ol className="mt-8 grid gap-3 md:grid-cols-4">
            {["On-premise or in-country hosting", "Role-based access", "Hashed identifiers", "Audit trail"].map((item, index) => (
              <li key={item} className="rounded-2xl border border-white/10 p-4">
                <span className="font-mono text-xs text-cyan-200">0{index + 1}</span>
                <p className="mt-2 font-medium">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-guide="leader" className="section-pad pt-0">
        <div className="site-shell grid items-center gap-8 rounded-3xl border border-white/10 p-6 md:grid-cols-[180px_1fr]">
          <FounderEmblem />
          <div>
            <p className="eyebrow">Leadership</p>
            <h2 className="display-title mt-3 text-3xl">Ely Cheikh Mourid</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Founder and CEO, AICore Digital LLC (Virginia). Works in Arabic, French, and English.
            </p>
          </div>
        </div>
      </section>

      <section data-guide="trust" className="section-pad pt-0">
        <div className="site-shell rounded-3xl border border-white/10 p-6">
          <p className="eyebrow">Trust</p>
          <h2 className="display-title mt-3 text-3xl">A US LLC. A narrow scope.</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>AICore Digital LLC, Virginia.</li>
            <li>Private-sector research only, no government intermediation, FCPA-compliant.</li>
            <li>Institution work is described separately, under its own terms.</li>
            <li>We do not sell data. Client files are not used to train models.</li>
            <li>AICore Digital LLC is a member of NVIDIA Inception.</li>
            <li>elycheikh@aicoredigital.com</li>
            <li>2927 Williamsburg Road, Henrico, VA 23231</li>
          </ul>
        </div>
      </section>

      <section data-guide="assistant" className="section-pad pt-0">
        <div className="site-shell rounded-3xl border border-white/10 p-6">
          <p className="eyebrow">Secondary line</p>
          <h2 className="display-title mt-3 text-3xl">AI customer assistant</h2>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">For a US website that wants supervised replies. $190 setup. Optional care is $49/month.</p>
          <a href={STRIPE.assistant} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5">
            Pay $190 on Stripe
          </a>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="site-shell rounded-3xl border border-white/10 px-6 py-12 text-center">
          <h2 className="display-title text-3xl">Request a pilot, or book a briefing.</h2>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/institutions" className="btn-primary">
              Request a pilot
            </Link>
            <Link href="/contact" className="btn-ghost">
              Book a briefing
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
