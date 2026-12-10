"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/lib/i18n"
import { pickLocale } from "@/lib/copy/site"

const copy = {
  en: {
    eyebrow: "Operating rules",
    title: "How a Virginia company works on sensitive files",
    intro: "We do not publish unverifiable client quotes. These are the rules that govern every engagement.",
    items: [
      { title: "Human decision", body: "The system classifies, summarizes, and tracks deadlines. A named official or operator records the decision. Nothing legal or administrative is issued by a model." },
      { title: "Named processor", body: "AICore Digital LLC acts only on a written instruction. The client remains controller. Data does not leave the location named in that instruction." },
      { title: "No model training", body: "Client files are not used to train public or private foundation models. At the end of an engagement we return or certify deletion." },
    ],
  },
  ar: {
    eyebrow: "قواعد العمل",
    title: "كيف تعمل شركة من فرجينيا على ملفات حساسة",
    intro: "لا ننشر اقتباسات عملاء لا يمكن التحقق منها. هذه القواعد تحكم كل عمل.",
    items: [
      { title: "قرار بشري", body: "يصنّف النظام ويلخص ويتابع الآجال. موظف أو مشغّل مسمى يسجل القرار. لا يصدر النموذج شيئاً قانونياً أو إدارياً." },
      { title: "معالج مسمى", body: "تعمل AICore Digital LLC بموجب تعليم مكتوب فقط. يبقى العميل المتحكّم. لا تغادر البيانات المكان المسمى في ذلك التعليم." },
      { title: "لا تدريب للنماذج", body: "لا تُستخدم ملفات العميل لتدريب نماذج أساس عامة أو خاصة. في نهاية العمل نعيد الملفات أو نشهد على الحذف." },
    ],
  },
  fr: {
    eyebrow: "Règles de travail",
    title: "Comment une société de Virginie traite des dossiers sensibles",
    intro: "Nous ne publions pas de citations de clients invérifiables. Ces règles gouvernent chaque mission.",
    items: [
      { title: "Décision humaine", body: "Le système classe, résume et suit les délais. Un agent ou un opérateur nommé enregistre la décision. Rien de juridique ou d’administratif n’est émis par un modèle." },
      { title: "Sous-traitant nommé", body: "AICore Digital LLC n’agit que sur une instruction écrite. Le client reste responsable. Les données ne quittent pas le lieu nommé dans cette instruction." },
      { title: "Pas d’entraînement de modèle", body: "Les dossiers du client ne servent pas à entraîner des modèles de fondation, publics ou privés. À la fin d’une mission nous restituons ou certifions la suppression." },
    ],
  },
} as const

export function Testimonials() {
  const { locale } = useLanguage()
  const text = pickLocale(locale, copy)
  const principles = text.items

  return (
    <section id="testimonials" className="px-6 py-24 bg-secondary/50">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            {text.eyebrow}
          </p>
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-mono">
            {text.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {text.intro}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {principles.map((p) => (
            <Card key={p.title} className="border-border bg-card">
              <CardContent className="flex flex-col gap-4 p-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-accent">{p.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
