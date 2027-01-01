"use client"

import Link from "next/link"
import { LeadFormDialog } from "@/components/lead-form-dialog"
import { CHECKOUT_URL } from "@/components/checkout-offer"
import { CARE_MAILTO } from "@/lib/home-copy"

const cards = [
  {
    href: "/services",
    title: "Supervised automation",
    body: "Intake, drafts, and routing. A person approves every send.",
  },
  {
    href: "/robotics",
    title: "Robotics Ops",
    body: "A fleet simulation. The robot proposes. A human approves.",
  },
  {
    href: "/sahel-intelligence",
    title: "Sahel Intelligence",
    body: "Weekly sourced notes for private companies in West Africa.",
  },
]

const steps = [
  { n: "01", title: "Intake", body: "A file or signal arrives and is classified." },
  { n: "02", title: "Draft", body: "The system proposes a reply or action." },
  { n: "03", title: "Approve", body: "A named person edits, approves, or rejects." },
  { n: "04", title: "Log", body: "The decision, actor, and time are stored." },
]

export function HomeSections() {
  return (
    <>
      <section className="section-pad">
        <div className="site-shell">
          <p className="eyebrow">What we build</p>
          <h2 className="display-title mt-3 text-3xl md:text-4xl">Three desks. One rule.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {cards.map((card) => (
              <Link key={card.href} href={card.href} className="surface flex h-full flex-col rounded-2xl p-6">
                <h3 className="text-xl font-semibold tracking-tight">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-white/10">
        <div className="site-shell">
          <p className="eyebrow">How we work</p>
          <h2 className="display-title mt-3 text-3xl md:text-4xl">Propose. Approve. Log.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article key={step.n} className="rounded-2xl border border-white/10 p-5">
                <p className="font-mono text-xs text-cyan-200">{step.n}</p>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="checkout" className="section-pad">
        <div className="site-shell grid gap-8 rounded-3xl border border-white/10 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-10">
          <div>
            <p className="eyebrow">Featured offer</p>
            <h2 className="display-title mt-3 text-3xl md:text-4xl">Support bot setup.</h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Configured for your site and delivered by AICore Digital LLC.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 p-6">
            <p className="text-4xl font-semibold tracking-tight">$190</p>
            <p className="mt-2 text-sm text-muted-foreground">One-time setup.</p>
            <a href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 w-full">
              Pay $190
            </a>
            <a href={CARE_MAILTO} className="mt-4 block text-center text-sm text-muted-foreground hover:text-foreground">
              Optional care is $49/month.
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="site-shell rounded-3xl border border-white/10 px-6 py-14 text-center">
          <h2 className="display-title text-3xl md:text-4xl">A human reads every request.</h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">Book a call, or write from the contact page.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <LeadFormDialog>
              <button type="button" className="btn-primary">
                Book a call
              </button>
            </LeadFormDialog>
            <Link href="/contact" className="btn-ghost">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
