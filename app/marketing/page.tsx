"use client"

import { LeadFormDialog } from "@/components/lead-form-dialog"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/lib/i18n"

const copy = {
  en: {
    badge: "Marketing",
    title: "Outreach a person approves.",
    subtitle: "Find accounts, draft the note, and log the result.",
    blocks: [
      { title: "Human-sounding notes", body: "Drafts stay in the buyer’s language. A person approves the send." },
      { title: "Quiet follow-up", body: "One reminder if there is no reply. Outreach stops when they book." },
      { title: "One pipeline", body: "Email, WhatsApp, and calendar stay in the same log." },
      { title: "A 30-day pilot", body: "One audience, one sequence, one dashboard." },
    ],
    cta: "Request a pilot",
  },
  fr: {
    badge: "Marketing",
    title: "Une prospection validée.",
    subtitle: "Trouver les comptes, rédiger, puis tracer le résultat.",
    blocks: [
      { title: "Notes qui sonnent humain", body: "Le brouillon reste dans la langue de l’acheteur. Une personne valide l’envoi." },
      { title: "Relance discrète", body: "Un rappel s’il n’y a pas de réponse. L’envoi s’arrête dès la réservation." },
      { title: "Un seul pipeline", body: "E-mail, WhatsApp et agenda restent dans le même journal." },
      { title: "Pilote de 30 jours", body: "Une audience, une séquence, un tableau de bord." },
    ],
    cta: "Demander un pilote",
  },
  ar: {
    badge: "التسويق",
    title: "تواصل يعتمده شخص.",
    subtitle: "العثور على الحسابات، وصياغة الرسالة، وتسجيل النتيجة.",
    blocks: [
      { title: "رسائل تبدو بشرية", body: "تبقى المسودة بلغة المشتري. ويعتمد شخص الإرسال." },
      { title: "متابعة هادئة", body: "تذكير واحد إن لم يكن هناك رد. ويتوقف الإرسال عند الحجز." },
      { title: "مسار واحد", body: "البريد وواتساب والتقويم في سجل واحد." },
      { title: "تجربة 30 يومًا", body: "جمهور واحد، وسلسلة واحدة، ولوحة واحدة." },
    ],
    cta: "اطلب تجربة",
  },
} as const

export default function MarketingPage() {
  const { locale } = useLanguage()
  const text = copy[locale] ?? copy.en

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-20 pt-28">
        <div className="site-shell">
          <p className="eyebrow">{text.badge}</p>
          <h1 className="display-title mt-3 max-w-2xl text-4xl md:text-5xl">{text.title}</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{text.subtitle}</p>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {text.blocks.map((block) => (
              <article key={block.title} className="surface rounded-2xl p-6">
                <h2 className="text-xl font-semibold tracking-tight">{block.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{block.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-white/10 px-6 py-12 text-center">
            <LeadFormDialog>
              <button type="button" className="btn-primary">
                {text.cta}
              </button>
            </LeadFormDialog>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
