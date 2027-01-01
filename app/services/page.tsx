"use client"

import { LeadFormDialog } from "@/components/lead-form-dialog"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const services = [
  {
    title: "Workflow automation",
    body: "Intake, routing, and drafts. A person approves every send.",
  },
  {
    title: "Support agents",
    body: "A bot answers from your site. A human reviews exceptions.",
  },
  {
    title: "CRM follow-up",
    body: "Leads are scored and drafted. Your team decides the next step.",
  },
  {
    title: "System setup",
    body: "Tools are connected and logged. Delivery stays supervised.",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-20 pt-28">
        <div className="site-shell">
          <p className="eyebrow">Services</p>
          <h1 className="display-title mt-3 text-4xl md:text-5xl">Work a person approves.</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Four desks. One rule: a human records the decision.
          </p>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.title} className="surface rounded-2xl p-6">
                <h2 className="text-xl font-semibold tracking-tight">{service.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-white/10 px-6 py-12 text-center">
            <h2 className="display-title text-3xl">Tell us the workflow.</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              A human reads every request.
            </p>
            <LeadFormDialog>
              <button type="button" className="btn-primary mt-8">
                Book a call
              </button>
            </LeadFormDialog>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
