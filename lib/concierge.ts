import type { Locale } from "@/lib/i18n/config"

export type ConciergeAnswer = {
  text: string
  href?: string
  handoff?: boolean
}

type Entry = {
  keys: string[]
  answer: Record<Locale, string>
  href?: string
}

const entries: Entry[] = [
  {
    keys: ["price", "pricing", "190", "49", "cost", "tarif", "سعر", "أسعار", "تكلفة"],
    answer: {
      en: "The support bot setup is $190 once. Optional care is $49/month. Custom projects are quoted after a conversation.",
      fr: "L’installation du bot de support est de 190 $ une fois. Le suivi optionnel est de 49 $/mois. Un projet sur mesure se chiffre après un échange.",
      ar: "إعداد روبوت الدعم 190 دولاراً مرة واحدة. الرعاية الاختيارية 49 دولاراً شهرياً. والمشروع الخاص يُسعَّر بعد محادثة.",
    },
    href: "/pricing",
  },
  {
    keys: ["robot", "robotics", "fleet", "simulation", "روبوت", "robotique"],
    answer: {
      en: "Robotics Ops is a software simulation. The robot proposes. A human approves. We are seeking a hardware pilot partner.",
      fr: "Robotics Ops est une simulation logicielle. Le robot propose. Un humain approuve. Nous cherchons un partenaire pour un pilote matériel.",
      ar: "Robotics Ops محاكاة برمجية. الروبوت يقترح والإنسان يعتمد. ونبحث عن شريك لتجربة عتاد.",
    },
    href: "/robotics",
  },
  {
    keys: ["sahel", "intelligence", "mauritania", "west africa", "موريتانيا", "الساحل", "afrique"],
    answer: {
      en: "Sahel Intelligence publishes weekly sourced notes on Mauritania, Senegal, Mali, Guinea, and Côte d’Ivoire for private companies.",
      fr: "Sahel Intelligence publie des notes hebdomadaires sourcées sur la Mauritanie, le Sénégal, le Mali, la Guinée et la Côte d’Ivoire.",
      ar: "Sahel Intelligence ينشر ملاحظات أسبوعية موثّقة عن موريتانيا والسنغال ومالي وغينيا وساحل العاج للشركات الخاصة.",
    },
    href: "/sahel-intelligence",
  },
  {
    keys: ["service", "automation", "workflow", "support bot", "خدمة", "أتمتة"],
    answer: {
      en: "We build supervised automation: intake, drafts, and routing. A person approves every send.",
      fr: "Nous construisons une automatisation supervisée : réception, brouillons et routage. Une personne approuve chaque envoi.",
      ar: "نبني أتمتة خاضعة للإشراف: استقبال ومسودات وتوجيه. ويوافق شخص على كل إرسال.",
    },
    href: "/services",
  },
  {
    keys: ["contact", "email", "call", "book", "virginia", "تواصل", "بريد", "appel"],
    answer: {
      en: "Write to elycheikh@aicoredigital.com or use the contact page. AICore Digital LLC is at 2927 Williamsburg Road, Henrico, VA 23231.",
      fr: "Écrivez à elycheikh@aicoredigital.com ou utilisez la page contact. AICore Digital LLC est au 2927 Williamsburg Road, Henrico, VA 23231.",
      ar: "اكتب إلى elycheikh@aicoredigital.com أو استخدم صفحة التواصل. عنوان AICore Digital LLC هو 2927 Williamsburg Road, Henrico, VA 23231.",
    },
    href: "/contact",
  },
  {
    keys: ["language", "arabic", "french", "english", "لغة", "arabe"],
    answer: {
      en: "The founder works in Arabic, French, and English. This site can be read in all three.",
      fr: "Le fondateur travaille en arabe, français et anglais. Ce site se lit dans les trois langues.",
      ar: "المؤسس يعمل بالعربية والفرنسية والإنجليزية. ويمكن قراءة هذا الموقع باللغات الثلاث.",
    },
  },
  {
    keys: ["data", "privacy", "train", "خصوصية", "بيانات"],
    answer: {
      en: "We do not sell personal information. Client files are not used to train foundation models.",
      fr: "Nous ne vendons pas les données personnelles. Les dossiers clients ne servent pas à entraîner des modèles.",
      ar: "لا نبيع المعلومات الشخصية. وملفات العملاء لا تُستخدم لتدريب النماذج.",
    },
    href: "/privacy",
  },
]

function normalize(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ")
}

function score(query: string, keys: string[]) {
  const q = normalize(query)
  let best = 0
  for (const key of keys) {
    const k = normalize(key)
    if (q.includes(k)) best = Math.max(best, k.length + 4)
    else {
      const parts = k.split(" ")
      const hit = parts.filter((part) => part.length > 2 && q.includes(part)).length
      best = Math.max(best, hit)
    }
  }
  return best
}

export function answerFromSite(query: string, locale: Locale, fallback: string): ConciergeAnswer {
  const ranked = entries
    .map((entry) => ({ entry, score: score(query, entry.keys) }))
    .sort((a, b) => b.score - a.score)
  const top = ranked[0]
  if (!top || top.score < 1) return { text: fallback, handoff: true, href: "/contact" }
  return { text: top.entry.answer[locale], href: top.entry.href, handoff: top.score < 3 }
}

export function conciergeLlmConfigured() {
  return Boolean(process.env.CONCIERGE_API_URL && process.env.CONCIERGE_API_KEY)
}
