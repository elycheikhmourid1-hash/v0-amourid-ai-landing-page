"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { MapPin, Languages, GraduationCap, Mail, Phone, Building2, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/lib/i18n"
import { COMPANY, founderCopy, pickLocale } from "@/lib/copy/site"

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export default function FounderPage() {
  const { locale, dir } = useLanguage()
  const text = pickLocale(locale, founderCopy)

  return (
    <div dir={dir} className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-16 pt-32">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-14">
          <motion.section variants={item}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{text.eyebrow}</p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{text.name}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{text.role}</p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text.bio}</p>

            <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg border border-border px-4 py-3">
                <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div>
                  <dt className="text-xs text-muted-foreground">{text.officeLabel}</dt>
                  <dd>{COMPANY.addressLines.slice(0, 2).join(", ")}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border px-4 py-3">
                <Languages className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div>
                  <dt className="text-xs text-muted-foreground">{text.languagesLabel}</dt>
                  <dd>{text.languages}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border px-4 py-3">
                <GraduationCap className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div>
                  <dt className="text-xs text-muted-foreground">{text.trainingLabel}</dt>
                  <dd>{text.training}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border px-4 py-3">
                <Building2 className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div>
                  <dt className="text-xs text-muted-foreground">{text.entityLabel}</dt>
                  <dd>{text.entity}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="rounded-full">
                <a href={`mailto:${COMPANY.email}`}>
                  <Mail className="h-4 w-4" />
                  {COMPANY.email}
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <a href={`tel:${COMPANY.phoneTel}`}>
                  <Phone className="h-4 w-4" />
                  {COMPANY.phoneDisplay}
                </a>
              </Button>
            </div>
          </motion.section>

          <motion.section variants={item} className="space-y-4 border-t border-border pt-10">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">{text.serviceTitle}</h2>
            <p className="text-base leading-relaxed text-muted-foreground">{text.service}</p>
          </motion.section>

          <motion.section variants={item} className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">{text.practiceTitle}</h2>
            <p className="text-base leading-relaxed text-muted-foreground">{text.practice}</p>
            <p className="flex items-start gap-2 text-sm text-muted-foreground">
              <Radio className="mt-0.5 h-4 w-4 shrink-0" />
              {text.note}
            </p>
          </motion.section>

          <motion.section variants={item} className="flex flex-wrap gap-3 border-t border-border pt-10">
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/services">{locale === "ar" ? "الخدمات" : locale === "fr" ? "Services" : "Services"}</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/contracting">{locale === "ar" ? "التعاقد" : locale === "fr" ? "Contrats" : "Contracting"}</Link>
            </Button>
            <Button asChild variant="ghost" className="rounded-full">
              <Link href="/privacy">{locale === "ar" ? "الخصوصية" : locale === "fr" ? "Confidentialité" : "Privacy"}</Link>
            </Button>
          </motion.section>
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
