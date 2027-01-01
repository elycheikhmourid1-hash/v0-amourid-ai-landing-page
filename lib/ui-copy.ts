import type { Locale } from "@/lib/i18n/config"

export type UiCopy = {
  announce: string
  announceCta: string
  search: string
  nav: { services: string; robotics: string; intelligence: string; about: string; contact: string; book: string; open: string; close: string }
  footer: { products: string; pricing: string; mauritania: string; briefings: string; privacy: string; terms: string; rights: string }
  tryTitle: string
  tryBody: string
  tryAction: string
  tryNote: string
  roiTitle: string
  roiBody: string
  roiMessages: string
  roiMinutes: string
  roiRate: string
  roiHours: string
  roiSaved: string
  roiNote: string
  terminalTitle: string
  terminalNote: string
  globeTitle: string
  globeBody: string
  dataTitle: string
  dataBody: string
  pricingTitle: string
  pricingBody: string
  care: string
  custom: string
  contactUs: string
  notFound: string
  notFoundBody: string
  home: string
  concierge: string
  conciergeHint: string
  conciergePlaceholder: string
  conciergeSend: string
  conciergeFallback: string
  palettePlaceholder: string
}

const en: UiCopy = {
  announce: "Free Sahel digest for private companies",
  announceCta: "Get the digest",
  search: "Search",
  nav: { services: "Services", robotics: "Robotics", intelligence: "Intelligence", about: "About", contact: "Contact", book: "Book a call", open: "Open menu", close: "Close menu" },
  footer: { products: "Products", pricing: "Pricing", mauritania: "Mauritania", briefings: "Briefings", privacy: "Privacy", terms: "Terms", rights: "© 2026 AICore Digital LLC. We do not sell personal information." },
  tryTitle: "Try it on your website.",
  tryBody: "Paste a public URL. The live preview opens on its own page.",
  tryAction: "Open live preview",
  tryNote: "The preview tool does not accept a prefilled address, so the link opens the tool itself.",
  roiTitle: "Estimate the hours.",
  roiBody: "Messages per month, times minutes saved. This is an estimate, not a quote.",
  roiMessages: "Messages per month",
  roiMinutes: "Minutes saved each",
  roiRate: "Hourly cost used in the estimate",
  roiHours: "Hours saved",
  roiSaved: "Estimated value",
  roiNote: "Estimate only. Actual time depends on the workflow a person still reviews.",
  terminalTitle: "Decision log · simulation",
  terminalNote: "Simulated events. Not a live robot fleet.",
  globeTitle: "Two places. One rule.",
  globeBody: "Virginia office. West Africa desks. Drag the globe.",
  dataTitle: "How we handle data.",
  dataBody: "We collect what you send. We do not sell it. Client files are not used to train models.",
  pricingTitle: "Clear packages.",
  pricingBody: "One ready setup. Custom work starts with a conversation.",
  care: "Optional care is $49/month.",
  custom: "Custom projects",
  contactUs: "Contact us",
  notFound: "This page is not here.",
  notFoundBody: "The address may have changed. The main desks are still open.",
  home: "Back to home",
  concierge: "Ask AICore",
  conciergeHint: "Answers come from this site. A person still replies to a booking.",
  conciergePlaceholder: "Ask about pricing, robotics, or contact",
  conciergeSend: "Ask",
  conciergeFallback: "I can answer from the site pages. For a project, book a call.",
  palettePlaceholder: "Go to a page",
}

const fr: UiCopy = {
  ...en,
  announce: "Digest Sahel gratuit pour les entreprises privées",
  announceCta: "Recevoir le digest",
  search: "Recherche",
  nav: { services: "Services", robotics: "Robotique", intelligence: "Intelligence", about: "À propos", contact: "Contact", book: "Réserver un appel", open: "Ouvrir le menu", close: "Fermer le menu" },
  footer: { products: "Produits", pricing: "Tarifs", mauritania: "Mauritanie", briefings: "Briefings", privacy: "Confidentialité", terms: "Conditions", rights: "© 2026 AICore Digital LLC. Nous ne vendons pas les données personnelles." },
  tryTitle: "Essayez-le sur votre site.",
  tryBody: "Collez une URL publique. L’aperçu s’ouvre sur sa propre page.",
  tryAction: "Ouvrir l’aperçu",
  tryNote: "L’outil n’accepte pas d’adresse préremplie. Le lien ouvre l’outil lui-même.",
  roiTitle: "Estimez les heures.",
  roiBody: "Messages par mois, multipliés par les minutes gagnées. Estimation, pas un devis.",
  roiMessages: "Messages par mois",
  roiMinutes: "Minutes gagnées",
  roiRate: "Coût horaire de l’estimation",
  roiHours: "Heures gagnées",
  roiSaved: "Valeur estimée",
  roiNote: "Estimation seulement. Le temps réel dépend du flux qu’une personne relit encore.",
  terminalTitle: "Journal de décision · simulation",
  terminalNote: "Événements simulés. Pas une flotte réelle.",
  globeTitle: "Deux lieux. Une règle.",
  globeBody: "Bureau en Virginie. Bureaux en Afrique de l’Ouest. Faites tourner le globe.",
  dataTitle: "Comment nous traitons les données.",
  dataBody: "Nous collectons ce que vous envoyez. Nous ne le vendons pas. Les dossiers clients ne servent pas à entraîner des modèles.",
  pricingTitle: "Des offres claires.",
  pricingBody: "Une installation prête. Un projet sur mesure commence par un échange.",
  care: "Le suivi optionnel est de 49 $/mois.",
  custom: "Projets sur mesure",
  contactUs: "Nous écrire",
  notFound: "Cette page n’existe pas.",
  notFoundBody: "L’adresse a peut-être changé. Les bureaux principaux restent ouverts.",
  home: "Retour à l’accueil",
  concierge: "Demander à AICore",
  conciergeHint: "Les réponses viennent de ce site. Une personne répond encore à une réservation.",
  conciergePlaceholder: "Tarifs, robotique ou contact",
  conciergeSend: "Demander",
  conciergeFallback: "Je réponds à partir des pages du site. Pour un projet, réservez un appel.",
  palettePlaceholder: "Aller à une page",
}

const ar: UiCopy = {
  ...en,
  announce: "نشرة الساحل المجانية للشركات الخاصة",
  announceCta: "اشترك في النشرة",
  search: "بحث",
  nav: { services: "الخدمات", robotics: "الروبوتات", intelligence: "الاستخبارات", about: "من نحن", contact: "تواصل", book: "احجز مكالمة", open: "فتح القائمة", close: "إغلاق القائمة" },
  footer: { products: "المنتجات", pricing: "الأسعار", mauritania: "موريتانيا", briefings: "الإحاطات", privacy: "الخصوصية", terms: "الشروط", rights: "© 2026 AICore Digital LLC. لا نبيع المعلومات الشخصية." },
  tryTitle: "جرّبه على موقعك.",
  tryBody: "الصق رابطاً عاماً. المعاينة تفتح في صفحتها.",
  tryAction: "افتح المعاينة",
  tryNote: "أداة المعاينة لا تقبل عنواناً معبّأ مسبقاً، لذلك يفتح الرابط الأداة نفسها.",
  roiTitle: "قدّر الساعات.",
  roiBody: "الرسائل شهرياً مضروبة في الدقائق الموفّرة. هذا تقدير وليس عرض سعر.",
  roiMessages: "رسائل في الشهر",
  roiMinutes: "دقائق موفّرة لكل رسالة",
  roiRate: "تكلفة الساعة في التقدير",
  roiHours: "ساعات موفّرة",
  roiSaved: "قيمة تقديرية",
  roiNote: "تقدير فقط. الوقت الفعلي يعتمد على المسار الذي يراجعه شخص.",
  terminalTitle: "سجل القرار · محاكاة",
  terminalNote: "أحداث محاكاة. ليست أسطولاً حقيقياً.",
  globeTitle: "مكانان. قاعدة واحدة.",
  globeBody: "مكتب في فيرجينيا. ومكاتب في غرب أفريقيا. اسحب الكرة.",
  dataTitle: "كيف نتعامل مع البيانات.",
  dataBody: "نجمع ما ترسله. ولا نبيعه. وملفات العملاء لا تُستخدم لتدريب النماذج.",
  pricingTitle: "باقات واضحة.",
  pricingBody: "إعداد جاهز واحد. والمشروع الخاص يبدأ بمحادثة.",
  care: "الرعاية الاختيارية 49 دولاراً شهرياً.",
  custom: "مشاريع خاصة",
  contactUs: "تواصل معنا",
  notFound: "هذه الصفحة غير موجودة.",
  notFoundBody: "ربما تغيّر العنوان. والمكاتب الرئيسية ما زالت مفتوحة.",
  home: "العودة للرئيسية",
  concierge: "اسأل AICore",
  conciergeHint: "الإجابات من هذا الموقع. ويبقى الرد على الحجز بيد شخص.",
  conciergePlaceholder: "اسأل عن الأسعار أو الروبوتات أو التواصل",
  conciergeSend: "اسأل",
  conciergeFallback: "أجيب من صفحات الموقع. وللمشروع احجز مكالمة.",
  palettePlaceholder: "انتقل إلى صفحة",
}

export const uiCopy: Record<Locale, UiCopy> = { en, fr, ar }
