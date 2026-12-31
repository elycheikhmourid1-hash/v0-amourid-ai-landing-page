"use client"

import { useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import {
  FileDown,
  Mail,
  ShieldCheck,
  Building2,
  Compass,
  CheckCircle2,
  Globe,
  ExternalLink,
} from "lucide-react"

type Lang = "en" | "ar"

const content = {
  en: {
    eyebrow: "Executive Advisory Desk · Private Sector Only",
    title: "Mauritania & West Africa Industrial & Corridor Readiness Briefings",
    subtitle:
      "Decision-grade, pre-execution readiness briefings for Gulf, MENA, European, and international companies evaluating energy, mining, port logistics, telecom/SCADA, and industrial supply-chain opportunities in Mauritania and adjacent West African corridors.",
    ctaEmail: "Request a 1-Page Scope Brief",
    ctaDownloadEn: "Capability Brief (EN PDF)",
    ctaDownloadAr: "ملف القدرات (AR PDF)",
    sectorsTitle: "Covered Industrial Sectors",
    sectors: [
      "Modular & Transitional Power",
      "Mining & Industrial Sites",
      "Ports & Logistics (Nouadhibou–Nouakchott)",
      "Telecom & Industrial SCADA",
      "Private Supply Chains & Cold-Chain",
    ],
    scopeTitle: "What the 1-Page Readiness Brief Delivers",
    scopeItems: [
      {
        title: "Verified Private-Sector Demand",
        body: "Mapping of real commercial off-takers and private industrial operators—mining sites, fish-processing cold chains in Nouadhibou, telecom operators, and port contractors.",
      },
      {
        title: "Corridor & Infrastructure Reality",
        body: "Practical assessment of the Nouadhibou–Nouakchott axis, grid constraints, temporary power needs, telecom reliability, and dry/hot climatic operating conditions.",
      },
      {
        title: "Execution & Regulatory Risk Map",
        body: "Pre-contract bottlenecks, customs and local-compliance realities, and realistic entry timelines before capital or equipment is committed.",
      },
      {
        title: "Actionable Pre-Contract Path",
        body: "Prioritized next steps, counterparty qualification criteria, and commercial structure recommendations tailored to your business unit.",
      },
    ],
    termsTitle: "Engagement & Compliance Terms",
    terms: [
      {
        label: "Fee Structure",
        value: "Fixed-Fee Only",
        detail: "Defined deliverable under a written agreement with AICore Digital LLC.",
      },
      {
        label: "Payment Terms",
        value: "Fixed Price, Paid Upfront",
        detail: "Paid upfront through secure Stripe checkout. Custom scopes available on request.",
      },
      {
        label: "Counterparties",
        value: "Private Sector Only",
        detail: "Commercial and industrial companies; no government brokerage.",
      },
      {
        label: "Compliance",
        value: "Full US FCPA",
        detail: "Registered Virginia LLC operating under US legal transparency.",
      },
    ],
    founderEyebrow: "Principal & Entity",
    founderName: "Ely Cheikh Mourid — Founder, AICore Digital LLC",
    founderBio:
      "Based in Richmond, Virginia, USA (2927 Williamsburg Road, Henrico, VA 23231). Former Information Systems and Transmissions Officer in the Mauritanian Armed Forces (including service with the 1st Parachute Commando Battalion) and graduate of the École militaire des transmissions in Rennes, France. Trilingual in Arabic, French, and English.",
    founderNote:
      "Direct principal execution from Virginia, USA — no unverified intermediaries and no inflated claims.",
    bottomCtaTitle: "Ready to evaluate a Mauritania or West Africa corridor?",
    bottomCtaDesc:
      "Send your target sector or project question by email. We respond directly with a tailored 1-page scope proposal.",
    linkedinLabel: "LinkedIn Profile",
    fixedTitle: "Mauritania Market-Entry Briefs",
    fixedDesc: "Ready-to-order research briefs at fixed prices: Snapshot $500, Standard $1,500, and Premium $2,500.",
    fixedCta: "View fixed-price briefs",
  },
  ar: {
    eyebrow: "مكتب الاستشارات التنفيذية · القطاع الخاص حصراً",
    title: "مذكرات جاهزية السوق والممرّات الصناعية في موريتانيا وغرب أفريقيا",
    subtitle:
      "مذكرات جاهزية تنفيذية دقيقة لما قبل التعاقد لصالح الشركات الخليجية والعربية والدولية الخاصة التي تقيّم فرص الطاقة المعيارية والمولدات، التعدين، الموانئ واللوجستيات، الاتصالات وأنظمة التحكم الصناعي (SCADA)، وسلاسل الإمداد الخاصة في موريتانيا ومحيطها في غرب أفريقيا.",
    ctaEmail: "اطلب مذكرة نطاق من صفحة واحدة",
    ctaDownloadAr: "تحميل ملف القدرات (عربي PDF)",
    ctaDownloadEn: "Capability Brief (EN PDF)",
    sectorsTitle: "القطاعات الصناعية المغطاة",
    sectors: [
      "الطاقة المعيارية والمولدات",
      "مواقع التعدين والمشاريع الصناعية",
      "الموانئ والممرّات (نواذيبو – نواكشوط)",
      "الاتصالات وأنظمة التحكم SCADA",
      "سلاسل الإمداد الخاصة والتبريد",
    ],
    scopeTitle: "نطاق مذكرة الجاهزية التنفيذية (صفحة واحدة)",
    scopeItems: [
      {
        title: "خريطة الطلب الخاص الفعلي",
        body: "تحديد المشترين والمشغّلين المؤهلين في القطاع الخاص: مواقع التعدين، مصانع التبريد السمكي في نواذيبو، شركات الاتصالات، ومقاولو الموانئ.",
      },
      {
        title: "واقع الممرّات والبنية التحتية",
        body: "تقييم عملي لمحور نواذيبو – نواكشوط، وقيود الشبكة الكهربائية، واحتياجات الطاقة المؤقتة، والظروف المناخية والتشغيلية الفعلية.",
      },
      {
        title: "مصفوفة المخاطر والاختناقات",
        body: "رصد العقبات التنظيمية والجمركية والتعاقدية والتوقيت الواقعي للدخول قبل تخصيص أي رأس مال أو معدّات.",
      },
      {
        title: "توصيات تنفيذية لما قبل التعاقد",
        body: "خطوات عملية مرتّبة حسب الأولوية ومعايير تأهيل الشركاء التجاريين بما يتوافق مع أهداف وحدتكم التشغيلية.",
      },
    ],
    termsTitle: "شروط التعاقد والامتثال",
    terms: [
      {
        label: "هيكل الأتعاب",
        value: "أتعاب ثابتة ومحددة",
        detail: "بموجب عقد مكتوب وواضح النطاق مع AICore Digital LLC.",
      },
      {
        label: "شروط السداد",
        value: "سعر ثابت يُدفع مقدّماً",
        detail: "يتم الدفع مقدّماً عبر صفحة الدفع الآمنة من Stripe. ويمكن طلب نطاق عمل مخصّص.",
      },
      {
        label: "نطاق التعامل",
        value: "القطاع الخاص حصراً",
        detail: "شركات تجارية وصناعية خاصة دون أي وساطة حكومية.",
      },
      {
        label: "الامتثال القانوني",
        value: "قانون FCPA الأمريكي",
        detail: "شركة أمريكية مسجلة في ولاية فرجينيا بالتزام تام بقانون الممارسات الأجنبية الفاسدة.",
      },
    ],
    founderEyebrow: "المؤسس والكيان القانوني",
    founderName: "اعل الشيخ مريد — مؤسس ومدير AICore Digital LLC",
    founderBio:
      "مقيم في ريتشموند بولاية فرجينيا الأمريكية (2927 Williamsburg Road, Henrico, VA 23231). ضابط سابق في نظم المعلومات والاتصالات بالجيش الموريتاني (بما في ذلك الخدمة في الكتيبة الأولى للمظليين المغاوير)، وخريج المدرسة العسكرية للاتصالات في مدينة رين بفرنسا. يتقن العربية والفرنسية والإنجليزية.",
    founderNote:
      "تنفيذ مباشر من فرجينيا بالولايات المتحدة بشفافية قانونية كاملة ودون وسطاء غير موثّقين.",
    bottomCtaTitle: "هل تدرسون التوسع أو التوريد في موريتانيا وغرب أفريقيا؟",
    bottomCtaDesc:
      "أرسلوا قطاعكم المستهدف أو استفساركم عبر البريد الإلكتروني المباشر، وسنردّ عليكم بمقترح نطاق مخصّص من صفحة واحدة.",
    linkedinLabel: "حساب لينكدإن",
    fixedTitle: "مذكرات دخول السوق الموريتانية",
    fixedDesc: "مذكرات بحثية جاهزة للطلب بأسعار ثابتة: الموجزة 500 دولار، والأساسية 1,500 دولار، والمتقدمة 2,500 دولار.",
    fixedCta: "عرض المذكرات ذات الأسعار الثابتة",
  },
} as const

export default function BriefingsPage() {
  const [lang, setLang] = useState<Lang>("en")
  const t = content[lang]
  const isRtl = lang === "ar"

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div dir={isRtl ? "rtl" : "ltr"} className="mx-auto max-w-5xl px-6 pt-28 pb-20">
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-border/60 pb-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Globe className="h-4 w-4 text-primary" />
            <span>{t.eyebrow}</span>
          </div>
          <div className="inline-flex rounded-full border border-border bg-secondary/60 p-1">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors " +
                (lang === "en"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground")
              }
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("ar")}
              className={
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors " +
                (lang === "ar"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground")
              }
            >
              العربية
            </button>
          </div>
        </div>

        <section className="space-y-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl leading-tight">
            {t.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="lg" className="rounded-full font-semibold">
              <a href="mailto:elycheikh@aicoredigital.com?subject=Readiness%20Briefing%20Inquiry%20%E2%80%94%20Mauritania">
                <Mail className="h-4 w-4" />
                {t.ctaEmail}
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <Link href="/mauritania-briefs">{t.fixedCta}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <a href="/briefs/AICore_Digital_Capability_Brief_AR.pdf" download>
                <FileDown className="h-4 w-4" />
                {t.ctaDownloadAr}
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <a href="/briefs/AICore_Digital_Capability_Brief_EN.pdf" download>
                <FileDown className="h-4 w-4" />
                {t.ctaDownloadEn}
              </a>
            </Button>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-border bg-secondary/30 p-6">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Compass className="h-4 w-4 text-primary" />
            <span>{t.sectorsTitle}</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {t.sectors.map((sector) => (
              <span
                key={sector}
                className="rounded-full border border-border bg-background/80 px-4 py-1.5 text-sm font-medium text-foreground"
              >
                {sector}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight">{t.scopeTitle}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {t.scopeItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-secondary/20 p-6 backdrop-blur-sm"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="mb-6 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold tracking-tight">{t.termsTitle}</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.terms.map((term) => (
              <div
                key={term.label}
                className="rounded-xl border border-border bg-secondary/30 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {term.label}
                </p>
                <p className="mt-2 text-base font-bold text-foreground">{term.value}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {term.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-border bg-secondary/20 p-6 sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight">{t.fixedTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{t.fixedDesc}</p>
          <div className="mt-5">
            <Button asChild size="lg" className="rounded-full font-semibold">
              <Link href="/mauritania-briefs">{t.fixedCta}</Link>
            </Button>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-border bg-secondary/20 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <Building2 className="h-4 w-4" />
            <span>{t.founderEyebrow}</span>
          </div>
          <h2 className="mt-3 text-xl font-bold text-foreground">{t.founderName}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t.founderBio}
          </p>
          <p className="mt-4 text-xs font-medium text-foreground/80">{t.founderNote}</p>
        </section>

        <section className="mt-14 rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight">{t.bottomCtaTitle}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t.bottomCtaDesc}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="rounded-full font-semibold">
              <a href="mailto:elycheikh@aicoredigital.com?subject=Readiness%20Briefing%20Inquiry">
                <Mail className="h-4 w-4" />
                elycheikh@aicoredigital.com
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <a
                href="https://www.linkedin.com/in/ely-cheikh-mourid-7150b12b2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4" />
                {t.linkedinLabel}
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg" className="rounded-full">
              <Link href="/#checkout">AI Bot Setup ($190)</Link>
            </Button>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
