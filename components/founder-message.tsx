"use client"

import { motion } from "motion/react"
import { Sparkles, ShieldCheck, Clock, Layers } from "lucide-react"
import { Logo } from "@/components/logo"

const HIGHLIGHTS = [
  { icon: Layers, label: "Founder-led Virginia LLC — not an anonymous template shop" },
  { icon: ShieldCheck, label: "Processor only: the client stays controller of the file" },
  { icon: Clock, label: "Human-in-the-loop. No automated administrative decision" },
]

export function FounderMessage() {
  return (
    <section id="founder" className="relative overflow-hidden px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
        <div className="absolute right-1/4 top-10 h-72 w-72 rounded-full bg-fuchsia-600/15 blur-3xl" />
        <div className="absolute left-1/4 bottom-10 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glow-ring relative order-1 lg:order-none"
        >
          <div className="glass-strong gradient-border relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl p-8 shadow-[0_20px_70px_-20px_rgba(168,85,247,0.45)] md:min-h-[420px] md:p-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,0.28),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(34,211,238,0.16),transparent_50%)]" />
            <div className="relative md:hidden">
              <Logo size="lg" />
            </div>
            <div className="relative hidden md:block">
              <Logo size="xl" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium text-foreground">
            <Sparkles className="h-4 w-4 text-fuchsia-400" />
            Meet the Founder
          </span>

          <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-5xl">
            Built in Virginia. <span className="gradient-text">Used where judgment matters.</span>
          </h2>

          <p className="mt-3 text-pretty text-lg font-medium text-muted-foreground">
            Ely Cheikh Mourid, Founder and Chief Executive Officer
          </p>

          <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            AICore Digital LLC designs supervised automation and case-instruction tools.
            A person records every decision. Client data is not used to train foundation models.
            Hosting is the location named in the statement of work.
          </p>

          <ul className="mt-8 space-y-3">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-fuchsia-400/30 bg-fuchsia-400/5 text-fuchsia-400">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-foreground/90">{label}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
