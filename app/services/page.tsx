"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LeadFormDialog } from "@/components/lead-form-dialog"
import { useLanguage } from "@/lib/i18n"
import { offersCopy, pickLocale } from "@/lib/copy/site"

export default function ServicesPage() {
  const { locale, dir } = useLanguage()
  const text = pickLocale(locale, offersCopy)

  return (
    <div dir={dir} className="min-h-screen bg-background">
      <Navbar />
      <main className="px-6 pb-24 pt-32">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-16 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">{text.eyebrow}</p>
            <h1 className="text-pretty font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{text.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{text.intro}</p>
          </motion.div>

          <div className="grid gap-8">
            {text.offers.map((offer) => (
              <article key={offer.id} id={offer.id} className="scroll-mt-28 rounded-3xl border border-border/50 bg-card/50 p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">{offer.audience}</p>
                <h2 className="mt-2 font-mono text-2xl font-bold text-foreground md:text-3xl">{offer.title}</h2>
                <p className="mt-3 max-w-3xl text-muted-foreground">{offer.summary}</p>
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">{offer.scopeLabel}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{offer.scope}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">{offer.timelineLabel}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{offer.timeline}</p>
                  </div>
                </div>
                <ul className="mt-6 flex flex-col gap-2">
                  {offer.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start gap-4 rounded-3xl border border-border/50 p-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-muted-foreground">
              <Link href="/products#samples" className="font-medium text-foreground underline underline-offset-4">
                {locale === "ar" ? "نماذج الأعمال التوضيحية" : locale === "fr" ? "Missions illustratives" : "Illustrative sample engagements"}
              </Link>
            </p>
            <LeadFormDialog>
              <Button size="lg" className="rounded-full px-8 font-semibold">
                {text.cta}
              </Button>
            </LeadFormDialog>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
