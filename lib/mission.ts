import type { Locale } from "@/lib/i18n/config"
import { STRIPE } from "@/lib/offers"

export type MissionSector = "telecom" | "ports" | "ministry" | "retail" | "mining" | "general"

export type MissionResult = {
  sector: MissionSector
  language: Locale
  summary: string
  architecture: string[]
  dashboard: {
    title: string
    metrics: Array<{ label: string; value: string }>
    alerts: string[]
  }
  phases: Array<{ name: string; duration: string; detail: string }>
  offer: {
    kind: "digest" | "snapshot" | "team" | "robotics" | "custom" | "assistant"
    title: string
    reason: string
    href: string | null
    price: string | null
  }
  source: "gemini" | "template"
}

const SECTOR_WORDS: Record<MissionSector, string[]> = {
  telecom: ["telecom", "sim", "cdr", "fraud", "operator", "regulator", "مشغل", "اتصالات", "احتيال", "opérateur", "fraude"],
  ports: ["port", "logistics", "nouadhibou", "shipping", "ميناء", "لوجست", "portuaire", "logistique"],
  ministry: ["ministry", "government", "institution", "case", "permit", "وزارة", "حكومة", "مؤسسة", "ministère", "dossier"],
  retail: ["retail", "shop", "customer", "website", "store", "متجر", "عملاء", "boutique", "client"],
  mining: ["mining", "mine", "iron", "gold", "simandou", "تعدين", "منجم", "minier", "mine"],
  general: [],
}

export function classifySector(text: string): MissionSector {
  const hay = text.toLowerCase()
  let best: MissionSector = "general"
  let score = 0
  for (const [sector, words] of Object.entries(SECTOR_WORDS) as Array<[MissionSector, string[]]>) {
    const hits = words.reduce((sum, word) => sum + (hay.includes(word) ? 1 : 0), 0)
    if (hits > score) {
      best = sector
      score = hits
    }
  }
  return best
}

function offerFor(sector: MissionSector, locale: Locale): MissionResult["offer"] {
  if (sector === "retail") {
    return {
      kind: "assistant",
      title: locale === "ar" ? "مساعد العملاء بالذكاء الاصطناعي" : locale === "fr" ? "Assistant client IA" : "AI customer assistant",
      reason:
        locale === "ar"
          ? "خط ثانوي للمواقع التي تحتاج ردوداً يشرف عليها شخص."
          : locale === "fr"
            ? "Ligne secondaire pour un site qui a besoin de réponses supervisées."
            : "A secondary line for a site that needs supervised replies.",
      href: STRIPE.assistant,
      price: "$190",
    }
  }
  if (sector === "telecom" || sector === "ministry") {
    return {
      kind: sector === "telecom" ? "robotics" : "custom",
      title:
        sector === "telecom"
          ? locale === "fr"
            ? "Pilote robotique supervisé"
            : locale === "ar"
              ? "تجربة روبوتات خاضعة للإشراف"
              : "Supervised robotics pilot"
          : locale === "fr"
            ? "Mission sur mesure"
            : locale === "ar"
              ? "مهمة مخصصة"
              : "Custom supervised desk",
      reason:
        locale === "ar"
          ? "لا يوجد سعر عام لهذا العمل. يبدأ بطلب تجربة أو إحاطة."
          : locale === "fr"
            ? "Aucun tarif public. Cela commence par une demande de pilote ou un briefing."
            : "No public price is listed. It starts with a pilot request or a briefing.",
      href: null,
      price: null,
    }
  }
  if (sector === "ports" || sector === "mining") {
    return {
      kind: "snapshot",
      title: locale === "fr" ? "Brief Mauritanie Snapshot" : locale === "ar" ? "موجز موريتانيا Snapshot" : "Mauritania Snapshot brief",
      reason:
        locale === "ar"
          ? "بحث لمرة واحدة للشركات الخاصة. الاشتراك المستمر هو Sahel Team."
          : locale === "fr"
            ? "Recherche ponctuelle pour une entreprise privée. Le suivi continu est Sahel Team."
            : "A one-off brief for a private company. Ongoing coverage is Sahel Team.",
      href: STRIPE.briefSnapshot,
      price: "$500",
    }
  }
  return {
    kind: "digest",
    title: locale === "fr" ? "Digest Sahel gratuit" : locale === "ar" ? "نشرة الساحل المجانية" : "Free Sahel digest",
    reason:
      locale === "ar"
        ? "ابدأ بالنشرة المجانية، ثم الموجز عند الحاجة إلى تعمّق."
        : locale === "fr"
          ? "Commencez par le digest gratuit, puis un brief si un approfondissement est nécessaire."
          : "Start with the free digest, then a brief if a deeper read is needed.",
    href: "/sahel-intelligence",
    price: "Free",
  }
}

const DASH: Record<MissionSector, MissionResult["dashboard"]> = {
  telecom: {
    title: "Telecom alert desk",
    metrics: [
      { label: "SIM clusters flagged", value: "18" },
      { label: "Awaiting human review", value: "4" },
      { label: "Logged decisions", value: "126" },
    ],
    alerts: ["CDR spike on a prepaid range", "Possible SIM-box pattern", "Hold — operator review"],
  },
  ports: {
    title: "Port logistics desk",
    metrics: [
      { label: "Vessels in window", value: "7" },
      { label: "Exceptions", value: "2" },
      { label: "Cleared by a person", value: "31" },
    ],
    alerts: ["Berth delay, Nouadhibou", "Cold-chain dwell time", "Document mismatch"],
  },
  ministry: {
    title: "Case desk",
    metrics: [
      { label: "Files classified", value: "42" },
      { label: "Waiting on an official", value: "9" },
      { label: "Deadlines this week", value: "5" },
    ],
    alerts: ["Missing exhibit", "Deadline in 48 hours", "Route to named officer"],
  },
  retail: {
    title: "Customer assistant desk",
    metrics: [
      { label: "Questions answered", value: "64" },
      { label: "Handed to a person", value: "11" },
      { label: "Callback requests", value: "6" },
    ],
    alerts: ["Hours question", "Price not on the site", "Callback requested"],
  },
  mining: {
    title: "Supply-chain watch",
    metrics: [
      { label: "Sourced notes", value: "12" },
      { label: "Corridors watched", value: "3" },
      { label: "Items verified", value: "12" },
    ],
    alerts: ["Rail corridor note", "Local-content filing", "Buyer list update"],
  },
  general: {
    title: "Supervised operations desk",
    metrics: [
      { label: "Items proposed", value: "15" },
      { label: "Approved by a person", value: "11" },
      { label: "Logged", value: "15" },
    ],
    alerts: ["Draft ready", "Human approval needed", "Entry written to the log"],
  },
}

export function templateMission(organization: string, problem: string, locale: Locale): MissionResult {
  const sector = classifySector(`${organization} ${problem}`)
  const offer = offerFor(sector, locale)
  const summary =
    locale === "ar"
      ? `مسودة توضيحية لـ ${organization || "مؤسستكم"}. النظام يقترح، وشخص يقرر، وكل قرار يُسجَّل. البيانات تبقى في البلد الذي تسمّيه الجهة.`
      : locale === "fr"
        ? `Esquisse illustrative pour ${organization || "votre organisation"}. Le système propose, une personne décide, chaque décision est journalisée. Les données restent dans le pays nommé par le client.`
        : `Illustrative sketch for ${organization || "your organization"}. The system proposes, a person decides, and every decision is logged. Data stays in the country the client names.`

  return {
    sector,
    language: locale,
    summary,
    architecture:
      locale === "fr"
        ? ["Sources de données", "Couche IA", "Approbation humaine", "Journal d’audit", "Hébergement dans le pays"]
        : locale === "ar"
          ? ["مصادر البيانات", "طبقة الذكاء الاصطناعي", "موافقة بشرية", "سجل التدقيق", "استضافة داخل البلد"]
          : ["Data sources", "AI layer", "Human approval", "Audit log", "In-country hosting"],
    dashboard: DASH[sector],
    phases: [
      {
        name: locale === "fr" ? "Cadrage" : locale === "ar" ? "التأطير" : "Scope",
        duration: locale === "fr" ? "2 semaines" : locale === "ar" ? "أسبوعان" : "2 weeks",
        detail:
          locale === "fr"
            ? "Nommer le décideur, les sources et le pays d’hébergement."
            : locale === "ar"
              ? "تسمية صاحب القرار والمصادر وبلد الاستضافة."
              : "Name the decision owner, the sources, and the hosting country.",
      },
      {
        name: locale === "fr" ? "Pilote supervisé" : locale === "ar" ? "تجربة خاضعة للإشراف" : "Supervised pilot",
        duration: locale === "fr" ? "6 semaines" : locale === "ar" ? "ستة أسابيع" : "6 weeks",
        detail:
          locale === "fr"
            ? "Le système propose. Une personne approuve. Rien ne part sans journal."
            : locale === "ar"
              ? "النظام يقترح. وشخص يوافق. ولا شيء يُرسل بلا سجل."
              : "The system proposes. A person approves. Nothing leaves without a log.",
      },
      {
        name: locale === "fr" ? "Revue" : locale === "ar" ? "المراجعة" : "Review",
        duration: locale === "fr" ? "2 semaines" : locale === "ar" ? "أسبوعان" : "2 weeks",
        detail:
          locale === "fr"
            ? "Relire le journal, rendre les fichiers ou certifier la suppression."
            : locale === "ar"
              ? "مراجعة السجل، وإعادة الملفات أو توثيق الحذف."
              : "Read the log, then return the files or certify deletion.",
      },
    ],
    offer,
    source: "template",
  }
}

export function sanitizeMission(raw: unknown, locale: Locale, fallback: MissionResult): MissionResult {
  if (!raw || typeof raw !== "object") return fallback
  const data = raw as Partial<MissionResult>
  const sectors: MissionSector[] = ["telecom", "ports", "ministry", "retail", "mining", "general"]
  const sector = sectors.includes(data.sector as MissionSector) ? (data.sector as MissionSector) : fallback.sector
  const offer = offerFor(sector, locale)
  return {
    ...fallback,
    sector,
    summary: typeof data.summary === "string" ? data.summary.slice(0, 600) : fallback.summary,
    architecture: Array.isArray(data.architecture) ? data.architecture.map(String).slice(0, 5) : fallback.architecture,
    dashboard: fallback.dashboard,
    phases: fallback.phases,
    offer,
    source: "gemini",
    language: locale,
  }
}
