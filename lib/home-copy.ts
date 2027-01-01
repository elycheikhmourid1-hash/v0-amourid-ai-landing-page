import type { Locale } from "@/lib/i18n/config"

export const DEMO_URL = "https://chatbot-preview.apps.grok.bot"
export const CARE_MAILTO =
  "mailto:elycheikh@aicoredigital.com?subject=Optional%20%2449%20monthly%20care"

export type HomeCopy = {
  skip: string
  nav: {
    work: string
    intelligence: string
    company: string
    book: string
    openMenu: string
    closeMenu: string
  }
  hero: {
    badge: string
    titleA: string
    titleB: string
    subtitle: string
    body: string
    book: string
    demo: string
    proof: string[]
  }
  demo: {
    eyebrow: string
    title: string
    body: string
    placeholder: string
    action: string
    note: string
    previewTitle: string
    previewIdle: string
    previewHint: string
  }
  build: {
    eyebrow: string
    title: string
    body: string
    cards: Array<{
      href: string
      kicker: string
      title: string
      body: string
      cta: string
    }>
  }
  process: {
    eyebrow: string
    title: string
    body: string
    steps: Array<{ n: string; title: string; body: string }>
    consoleTitle: string
    propose: string
    approve: string
    reject: string
    waiting: string
    approved: string
    rejected: string
    logTitle: string
  }
  offer: {
    eyebrow: string
    title: string
    body: string
    price: string
    once: string
    pay: string
    care: string
    careCta: string
    included: string[]
  }
  industries: {
    eyebrow: string
    title: string
    body: string
    items: Array<{ title: string; body: string }>
  }
  languages: {
    eyebrow: string
    title: string
    body: string
  }
  rules: {
    eyebrow: string
    title: string
    body: string
    items: Array<{ title: string; body: string }>
  }
  faq: {
    eyebrow: string
    title: string
    items: Array<{ q: string; a: string }>
  }
  final: {
    title: string
    body: string
    book: string
    contact: string
  }
  footer: {
    rights: string
  }
}

const en: HomeCopy = {
  skip: "Skip to content",
  nav: {
    work: "Work",
    intelligence: "Intelligence",
    company: "Company",
    book: "Book a call",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    badge: "AICore Digital LLC · Richmond, Virginia",
    titleA: "AI that assists.",
    titleB: "Humans that decide.",
    subtitle: "Supervised automation for companies. Instruction tools for institutions.",
    body: "We build case desks, routing, and audit logs with a human in the loop. We do not train foundation models on client data. Hosting stays where the client names it.",
    book: "Book a call",
    demo: "Try the live demo",
    proof: [
      "Human approval on every send",
      "Arabic · French · English",
      "Processor only — the client stays controller",
    ],
  },
  demo: {
    eyebrow: "Live tool",
    title: "Paste a website. Preview the chatbot.",
    body: "The live preview reads a public page and answers from that site’s hours, services, prices, location, and booking details. If it does not know, it asks for a name and phone number.",
    placeholder: "https://your-business.com",
    action: "Open live preview",
    note: "The preview runs on its own page. This site does not embed it, because the tool blocks framing.",
    previewTitle: "chatbot-preview · live",
    previewIdle: "Waiting for a website…",
    previewHint: "Answers stay inside the source text. Missing facts become a callback request.",
  },
  build: {
    eyebrow: "What we build",
    title: "Software a person can review, then decide.",
    body: "Each product flags and drafts. A human always decides, with an audit log.",
    cards: [
      {
        href: "/services",
        kicker: "Companies & institutions",
        title: "Supervised automation",
        body: "Intake, routing, drafts, and reporting. Anything that leaves the building is approved by a person.",
        cta: "View services",
      },
      {
        href: "/products",
        kicker: "Product studio",
        title: "Operator tools",
        body: "Robotics Ops, Mawid, Marchés Monitor, Tadqiq, and Smart Contact — tools an operator can open and review.",
        cta: "View products",
      },
      {
        href: "/robotics",
        kicker: "Simulation · seeking a hardware pilot",
        title: "Robotics Ops",
        body: "A supervised robot-fleet console for remote telecom and energy sites. The robot proposes. A human approves.",
        cta: "Open the showcase",
      },
      {
        href: "/sahel-intelligence",
        kicker: "West Africa",
        title: "Sahel Intelligence",
        body: "Weekly sourced briefings on Mauritania, Senegal, Mali, Guinea, and Côte d’Ivoire for private companies.",
        cta: "Read the desk",
      },
      {
        href: "/mauritania-briefs",
        kicker: "Market entry",
        title: "Mauritania briefs",
        body: "Fixed-price private-sector research: market size, named buyers, regulation, and risks.",
        cta: "See the briefs",
      },
      {
        href: "/briefings",
        kicker: "Written notes",
        title: "Industrial briefings",
        body: "Short readiness notes a ministry or a company can file. Written scope first. Processor role only.",
        cta: "View briefings",
      },
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "The system proposes. A person records the decision.",
    body: "Four steps. Every decision is logged. Nothing legal or administrative is issued by a model.",
    steps: [
      {
        n: "01",
        title: "Intake",
        body: "A file, ticket, or site signal arrives. The desk classifies it and names what is missing.",
      },
      {
        n: "02",
        title: "Draft",
        body: "The system writes a proposed reply, route, or field action. It does not send or dispatch on its own.",
      },
      {
        n: "03",
        title: "Human approval",
        body: "A named operator or official approves, edits, or rejects. The authority decides.",
      },
      {
        n: "04",
        title: "Audit log",
        body: "The decision, the actor, and the time are stored. At close, files are returned or deletion is certified.",
      },
    ],
    consoleTitle: "Approval console · demo",
    propose: "Robot / desk proposes",
    approve: "Approve",
    reject: "Reject",
    waiting: "Waiting for a human decision",
    approved: "Approved by named operator",
    rejected: "Rejected — no action taken",
    logTitle: "Audit log",
  },
  offer: {
    eyebrow: "Ready-to-order service",
    title: "AI customer-support bot",
    body: "Custom automated replies, configured for your business and delivered by AICore Digital LLC.",
    price: "$190",
    once: "One-time setup. No subscription required.",
    pay: "Pay $190 — Stripe",
    care: "Optional monthly care is $49/month. Ask us — there is no checkout for it here.",
    careCta: "Ask about $49 care",
    included: [
      "Custom automated replies to your customers",
      "Configured for your business and delivered by AICore Digital LLC",
      "Installed on your website; chats and callback requests sent to you by email",
    ],
  },
  industries: {
    eyebrow: "Where it is used",
    title: "Operators who cannot afford an unsupervised send.",
    body: "These are the desks and sites the current products and services are built for.",
    items: [
      {
        title: "US companies",
        body: "Intake, routing, drafts, and reporting. A named owner approves every send.",
      },
      {
        title: "Institutions",
        body: "Ninety-day pilots for instruction desks: classify files, summarize exhibits, track deadlines.",
      },
      {
        title: "Clinics",
        body: "Mawid is an early-stage clinic appointment system. A person still confirms the booking path.",
      },
      {
        title: "Procurement desks",
        body: "Marchés Monitor watches public notices on marchespublics.gov.mr. An operator reviews the flag.",
      },
      {
        title: "Loan and KYC files",
        body: "Tadqiq drafts a supervised review of a loan file. The credit decision stays with a person.",
      },
      {
        title: "Remote telecom & energy",
        body: "Robotics Ops is a software simulation for inspection, dish pointing, weather, and anomaly review.",
      },
    ],
  },
  languages: {
    eyebrow: "Languages",
    title: "Arabic, French, and English — as a working language, not a badge.",
    body: "The founder works in Arabic, French, and English. The live chatbot preview replies in the visitor’s language. Briefings and intelligence desks read French, Arabic, and English sources.",
  },
  rules: {
    eyebrow: "Operating rules",
    title: "How a Virginia company works on sensitive files",
    body: "We do not publish unverifiable client quotes. These are the rules that govern every engagement.",
    items: [
      {
        title: "Human decision",
        body: "The system classifies, summarizes, and tracks deadlines. A named official or operator records the decision.",
      },
      {
        title: "Named processor",
        body: "AICore Digital LLC acts only on a written instruction. The client remains controller. Data does not leave the location named in that instruction.",
      },
      {
        title: "No model training",
        body: "Client files are not used to train public or private foundation models. At the end of an engagement we return or certify deletion.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Straight answers.",
    items: [
      {
        q: "Who makes the decision?",
        a: "A named person. The system classifies, drafts, and logs. Nothing legal or administrative is issued by a model.",
      },
      {
        q: "Do you train models on client files?",
        a: "No. Client data is not used to train foundation models. Hosting stays where the client names it.",
      },
      {
        q: "What does the $190 setup cover?",
        a: "A one-time setup and integration of an AI customer-support bot, configured by AICore Digital LLC. Optional monthly care is $49/month if you ask for it.",
      },
      {
        q: "Which languages do you work in?",
        a: "Arabic, French, and English. The chatbot preview replies in the visitor’s language.",
      },
      {
        q: "Is Robotics Ops running on real hardware?",
        a: "No. It is a software simulation with live weather, computed satellite-dish pointing angles, and on-device camera detection. We are looking for a hardware-pilot partner.",
      },
      {
        q: "Do you sell lead-chasing agents to governments?",
        a: "No. AICore Digital LLC is a Virginia company. Briefings and intelligence products are written for private-sector decisions, with no government brokerage.",
      },
    ],
  },
  final: {
    title: "Tell us the desk. A human reads every request.",
    body: "Book a 30-minute call, or write from the contact page. We reply as soon as we can.",
    book: "Book a call",
    contact: "Go to contact",
  },
  footer: {
    rights: "© 2026 AICore Digital LLC. All rights reserved. We do not sell personal information.",
  },
}

const fr: HomeCopy = {
  ...en,
  skip: "Aller au contenu",
  nav: {
    work: "Offre",
    intelligence: "Intelligence",
    company: "Société",
    book: "Réserver un appel",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  hero: {
    badge: "AICore Digital LLC · Richmond, Virginie",
    titleA: "L’IA assiste.",
    titleB: "L’humain décide.",
    subtitle: "Automatisation supervisée pour les entreprises. Outils d’instruction pour les institutions.",
    body: "Nous construisons des bureaux de dossiers, du routage et des journaux d’audit avec un humain dans la boucle. Nous n’entraînons pas de modèles de fondation sur les données clients. L’hébergement reste à l’endroit nommé par le client.",
    book: "Réserver un appel",
    demo: "Essayer la démo live",
    proof: [
      "Approbation humaine avant chaque envoi",
      "Arabe · français · anglais",
      "Sous-traitant seulement — le client reste responsable",
    ],
  },
  demo: {
    eyebrow: "Outil live",
    title: "Collez un site. Prévisualisez le chatbot.",
    body: "L’aperçu live lit une page publique et répond à partir des horaires, services, prix, adresse et réservation de ce site. S’il ne sait pas, il demande un nom et un téléphone.",
    placeholder: "https://votre-entreprise.com",
    action: "Ouvrir l’aperçu live",
    note: "L’aperçu s’ouvre sur sa propre page. Ce site ne l’intègre pas, car l’outil refuse l’affichage en cadre.",
    previewTitle: "chatbot-preview · live",
    previewIdle: "En attente d’un site…",
    previewHint: "Les réponses restent dans le texte source. Un fait manquant devient une demande de rappel.",
  },
  build: {
    ...en.build,
    eyebrow: "Ce que nous construisons",
    title: "Un logiciel qu’une personne peut relire, puis décider.",
    body: "Chaque produit signale et rédige. Un humain décide toujours, avec un journal d’audit.",
    cards: [
      {
        href: "/services",
        kicker: "Entreprises et institutions",
        title: "Automatisation supervisée",
        body: "Réception, routage, brouillons et reporting. Tout ce qui sort est approuvé par une personne.",
        cta: "Voir les services",
      },
      {
        href: "/products",
        kicker: "Studio produit",
        title: "Outils opérateur",
        body: "Robotics Ops, Mawid, Marchés Monitor, Tadqiq et Smart Contact — des outils qu’un opérateur peut ouvrir.",
        cta: "Voir les produits",
      },
      {
        href: "/robotics",
        kicker: "Simulation · recherche d’un pilote matériel",
        title: "Robotics Ops",
        body: "Console supervisée pour sites télécoms et énergétiques distants. Le robot propose. Un humain approuve.",
        cta: "Ouvrir la vitrine",
      },
      {
        href: "/sahel-intelligence",
        kicker: "Afrique de l’Ouest",
        title: "Sahel Intelligence",
        body: "Notes hebdomadaires sourcées sur la Mauritanie, le Sénégal, le Mali, la Guinée et la Côte d’Ivoire.",
        cta: "Lire le bureau",
      },
      {
        href: "/mauritania-briefs",
        kicker: "Entrée de marché",
        title: "Notes Mauritanie",
        body: "Recherche privée à prix fixe : taille de marché, acheteurs nommés, réglementation et risques.",
        cta: "Voir les notes",
      },
      {
        href: "/briefings",
        kicker: "Notes écrites",
        title: "Briefings industriels",
        body: "Notes de préparation qu’un ministère ou une entreprise peut classer. Périmètre écrit d’abord.",
        cta: "Voir les briefings",
      },
    ],
  },
  process: {
    eyebrow: "Méthode",
    title: "Le système propose. Une personne enregistre la décision.",
    body: "Quatre étapes. Chaque décision est journalisée. Aucun acte juridique ou administratif n’est émis par un modèle.",
    steps: [
      { n: "01", title: "Réception", body: "Un dossier, un ticket ou un signal de site arrive. Le bureau le classe et nomme ce qui manque." },
      { n: "02", title: "Brouillon", body: "Le système rédige une réponse, un routage ou une action de terrain. Il n’envoie rien seul." },
      { n: "03", title: "Approbation humaine", body: "Un opérateur ou un officiel nommé approuve, corrige ou refuse. L’autorité décide." },
      { n: "04", title: "Journal d’audit", body: "La décision, l’acteur et l’heure sont conservés. En fin de mission, les fichiers sont rendus ou la suppression est certifiée." },
    ],
    consoleTitle: "Console d’approbation · démo",
    propose: "Le robot / le bureau propose",
    approve: "Approuver",
    reject: "Refuser",
    waiting: "En attente d’une décision humaine",
    approved: "Approuvé par l’opérateur nommé",
    rejected: "Refusé — aucune action",
    logTitle: "Journal d’audit",
  },
  offer: {
    eyebrow: "Service prêt à commander",
    title: "Bot de support client IA",
    body: "Réponses automatisées, configurées pour votre activité et livrées par AICore Digital LLC.",
    price: "$190",
    once: "Installation unique. Aucun abonnement requis.",
    pay: "Payer 190 $ — Stripe",
    care: "Le suivi mensuel optionnel est de 49 $/mois. Demandez-nous — il n’y a pas de paiement ici.",
    careCta: "Demander le suivi à 49 $",
    included: [
      "Réponses automatisées à vos clients",
      "Configuré pour votre activité et livré par AICore Digital LLC",
      "Installé sur votre site ; conversations et rappels envoyés par e-mail",
    ],
  },
  industries: {
    eyebrow: "Usages",
    title: "Des opérateurs qui ne peuvent pas se permettre un envoi non supervisé.",
    body: "Voici les bureaux et les sites pour lesquels les produits et services actuels sont conçus.",
    items: [
      { title: "Entreprises américaines", body: "Réception, routage, brouillons et reporting. Un responsable nommé approuve chaque envoi." },
      { title: "Institutions", body: "Pilotes de quatre-vingt-dix jours : classer les dossiers, résumer les pièces, suivre les délais." },
      { title: "Cliniques", body: "Mawid est un système de rendez-vous en phase initiale. Une personne confirme encore le parcours." },
      { title: "Bureaux d’achats", body: "Marchés Monitor suit les avis sur marchespublics.gov.mr. Un opérateur examine le signal." },
      { title: "Dossiers de prêt et KYC", body: "Tadqiq prépare une revue supervisée. La décision de crédit reste humaine." },
      { title: "Télécom et énergie distants", body: "Robotics Ops est une simulation logicielle : inspection, pointage d’antenne, météo, anomalies." },
    ],
  },
  languages: {
    eyebrow: "Langues",
    title: "Arabe, français et anglais — une langue de travail, pas un badge.",
    body: "Le fondateur travaille en arabe, français et anglais. L’aperçu du chatbot répond dans la langue du visiteur. Les briefings lisent des sources en français, arabe et anglais.",
  },
  rules: {
    eyebrow: "Règles",
    title: "Comment une société de Virginie traite les dossiers sensibles",
    body: "Nous ne publions pas de citations clients invérifiables. Voici les règles de chaque mission.",
    items: [
      { title: "Décision humaine", body: "Le système classe, résume et suit les délais. Un officiel ou un opérateur nommé enregistre la décision." },
      { title: "Sous-traitant nommé", body: "AICore Digital LLC n’agit que sur instruction écrite. Le client reste responsable. Les données ne quittent pas le lieu nommé." },
      { title: "Pas d’entraînement", body: "Les dossiers clients ne servent pas à entraîner des modèles de fondation. En fin de mission, restitution ou certificat de suppression." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Réponses directes.",
    items: [
      { q: "Qui décide ?", a: "Une personne nommée. Le système classe, rédige et journalise. Aucun acte juridique n’est émis par un modèle." },
      { q: "Entraînez-vous des modèles sur les dossiers clients ?", a: "Non. Les données clients ne servent pas à entraîner des modèles de fondation. L’hébergement reste à l’endroit nommé par le client." },
      { q: "Que couvre l’installation à 190 $ ?", a: "L’installation et l’intégration uniques d’un bot de support, configuré par AICore Digital LLC. Le suivi optionnel est de 49 $/mois sur demande." },
      { q: "Dans quelles langues travaillez-vous ?", a: "Arabe, français et anglais. L’aperçu du chatbot répond dans la langue du visiteur." },
      { q: "Robotics Ops tourne-t-il sur du matériel réel ?", a: "Non. C’est une simulation logicielle avec météo réelle, angles d’antenne calculés et détection caméra sur l’appareil. Nous cherchons un partenaire pour un pilote matériel." },
      { q: "Vendez-vous des agents de prospection aux gouvernements ?", a: "Non. AICore Digital LLC est une société de Virginie. Les briefings et l’intelligence visent des décisions privées, sans courtage gouvernemental." },
    ],
  },
  final: {
    title: "Décrivez le bureau. Un humain lit chaque demande.",
    body: "Réservez un appel de 30 minutes, ou écrivez depuis la page contact.",
    book: "Réserver un appel",
    contact: "Aller au contact",
  },
}

const ar: HomeCopy = {
  ...en,
  skip: "تخطَّ إلى المحتوى",
  nav: {
    work: "العمل",
    intelligence: "الاستخبارات",
    company: "الشركة",
    book: "احجز مكالمة",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
  },
  hero: {
    badge: "AICore Digital LLC · ريتشموند، فيرجينيا",
    titleA: "الذكاء الاصطناعي يساعد.",
    titleB: "والإنسان يقرر.",
    subtitle: "أتمتة خاضعة للإشراف للشركات. وأدوات تعليمات للمؤسسات.",
    body: "نبني مكاتب ملفات وتوجيهاً وسجلات تدقيق مع إنسان في الحلقة. لا ندرّب نماذج أساسية على بيانات العملاء. ويبقى الاستضافة حيث يسمّيها العميل.",
    book: "احجز مكالمة",
    demo: "جرّب العرض الحي",
    proof: [
      "موافقة بشرية قبل كل إرسال",
      "العربية · الفرنسية · الإنجليزية",
      "معالج فقط — العميل يبقى المتحكم",
    ],
  },
  demo: {
    eyebrow: "أداة حية",
    title: "الصق موقعاً. عاين روبوت المحادثة.",
    body: "المعاينة الحية تقرأ صفحة عامة وتجيب من ساعات العمل والخدمات والأسعار والموقع والحجز. إن لم تعرف، تطلب اسماً ورقم هاتف.",
    placeholder: "https://your-business.com",
    action: "افتح المعاينة الحية",
    note: "المعاينة تعمل في صفحتها الخاصة. هذا الموقع لا يضمّنها لأن الأداة تمنع العرض داخل إطار.",
    previewTitle: "chatbot-preview · مباشر",
    previewIdle: "بانتظار موقع…",
    previewHint: "الإجابات تبقى داخل نص المصدر. أي تفصيل ناقص يصبح طلب اتصال.",
  },
  build: {
    eyebrow: "ماذا نبني",
    title: "برمجيات يراجعها شخص ثم يقرر.",
    body: "كل منتج يشير ويصوغ. والإنسان يقرر دائماً مع سجل تدقيق.",
    cards: [
      { href: "/services", kicker: "شركات ومؤسسات", title: "أتمتة خاضعة للإشراف", body: "استقبال وتوجيه ومسودات وتقارير. كل ما يخرج يوافق عليه شخص.", cta: "عرض الخدمات" },
      { href: "/products", kicker: "استوديو المنتجات", title: "أدوات المشغّل", body: "Robotics Ops وMawid وMarchés Monitor وTadqiq وSmart Contact.", cta: "عرض المنتجات" },
      { href: "/robotics", kicker: "محاكاة · نبحث عن شريك عتاد", title: "Robotics Ops", body: "وحدة تشغيل لأسطول روبوتات في مواقع اتصالات وطاقة بعيدة. الروبوت يقترح والإنسان يعتمد.", cta: "فتح العرض" },
      { href: "/sahel-intelligence", kicker: "غرب أفريقيا", title: "Sahel Intelligence", body: "إحاطات أسبوعية موثّقة عن موريتانيا والسنغال ومالي وغينيا وساحل العاج.", cta: "قراءة المكتب" },
      { href: "/mauritania-briefs", kicker: "دخول السوق", title: "موجزات موريتانيا", body: "بحث للقطاع الخاص بسعر ثابت: حجم السوق والمشترون والتنظيم والمخاطر.", cta: "عرض الموجزات" },
      { href: "/briefings", kicker: "مذكرات مكتوبة", title: "إحاطات صناعية", body: "مذكرات جاهزية يمكن لوزارة أو شركة حفظها. النطاق المكتوب أولاً.", cta: "عرض الإحاطات" },
    ],
  },
  process: {
    eyebrow: "كيف نعمل",
    title: "النظام يقترح. والشخص يسجّل القرار.",
    body: "أربع خطوات. كل قرار يُسجَّل. لا يصدر نموذج أي قرار قانوني أو إداري.",
    steps: [
      { n: "01", title: "الاستقبال", body: "يصل ملف أو تذكرة أو إشارة موقع. المكتب يصنّفها ويسمّي ما ينقص." },
      { n: "02", title: "المسودة", body: "النظام يكتب رداً أو توجيهاً أو إجراءً ميدانياً مقترحاً. ولا يرسل وحده." },
      { n: "03", title: "موافقة بشرية", body: "مشغّل أو مسؤول مسمّى يعتمد أو يعدّل أو يرفض. السلطة تقرر." },
      { n: "04", title: "سجل التدقيق", body: "يُحفظ القرار والفاعل والوقت. وفي الختام تُعاد الملفات أو تُعتمد شهادة الحذف." },
    ],
    consoleTitle: "وحدة الموافقة · عرض",
    propose: "الروبوت / المكتب يقترح",
    approve: "اعتماد",
    reject: "رفض",
    waiting: "بانتظار قرار بشري",
    approved: "اعتمده المشغّل المسمّى",
    rejected: "رُفض — لم يُتخذ إجراء",
    logTitle: "سجل التدقيق",
  },
  offer: {
    eyebrow: "خدمة جاهزة للطلب",
    title: "روبوت دعم العملاء",
    body: "ردود آلية مخصّصة، تُضبط لعملك وتسلّمها AICore Digital LLC.",
    price: "$190",
    once: "إعداد لمرة واحدة. بلا اشتراك إلزامي.",
    pay: "ادفع 190 دولاراً — Stripe",
    care: "الرعاية الشهرية اختيارية بـ 49 دولاراً. اسألنا — لا يوجد دفع لها هنا.",
    careCta: "اسأل عن رعاية 49 دولاراً",
    included: [
      "ردود آلية مخصّصة لعملائك",
      "مضبوط لعملك وتسلّمه AICore Digital LLC",
      "يُثبَّت على موقعك؛ المحادثات وطلبات الاتصال تصلك بالبريد",
    ],
  },
  industries: {
    eyebrow: "أين يُستخدم",
    title: "مشغّلون لا يحتملون إرسالاً بلا إشراف.",
    body: "هذه المكاتب والمواقع التي بُنيت لها المنتجات والخدمات الحالية.",
    items: [
      { title: "شركات أمريكية", body: "استقبال وتوجيه ومسودات وتقارير. مالك مسمّى يعتمد كل إرسال." },
      { title: "مؤسسات", body: "تجارب تسعين يوماً: تصنيف الملفات وتلخيص المعروضات وتتبع المواعيد." },
      { title: "عيادات", body: "Mawid نظام مواعيد في مرحلة مبكرة. ويبقى تأكيد المسار بيد شخص." },
      { title: "مكاتب المشتريات", body: "Marchés Monitor يتابع الإعلانات على marchespublics.gov.mr. والمشغّل يراجع الإشارة." },
      { title: "ملفات القروض ومعرفة العميل", body: "Tadqiq يعد مراجعة خاضعة للإشراف. وقرار الائتمان يبقى بشرياً." },
      { title: "اتصالات وطاقة بعيدة", body: "Robotics Ops محاكاة برمجية للتفتيش وتوجيه الطبق والطقس والشذوذ." },
    ],
  },
  languages: {
    eyebrow: "اللغات",
    title: "العربية والفرنسية والإنجليزية — لغة عمل لا شارة.",
    body: "المؤسس يعمل بالعربية والفرنسية والإنجليزية. معاينة الروبوت ترد بلغة الزائر. والإحاطات تقرأ مصادر بهذه اللغات الثلاث.",
  },
  rules: {
    eyebrow: "قواعد العمل",
    title: "كيف تعمل شركة في فيرجينيا على ملفات حسّاسة",
    body: "لا ننشر شهادات عملاء لا يمكن التحقق منها. هذه قواعد كل تكليف.",
    items: [
      { title: "قرار بشري", body: "النظام يصنّف ويلخّص ويتتبع المواعيد. ومسؤول أو مشغّل مسمّى يسجّل القرار." },
      { title: "معالج مسمّى", body: "AICore Digital LLC تعمل فقط بتعليمات مكتوبة. العميل يبقى المتحكم. ولا تغادر البيانات المكان المسمّى." },
      { title: "لا تدريب للنماذج", body: "ملفات العملاء لا تُستخدم لتدريب نماذج أساسية. وفي نهاية التكليف نعيد الملفات أو نشهد بالحذف." },
    ],
  },
  faq: {
    eyebrow: "أسئلة",
    title: "إجابات مباشرة.",
    items: [
      { q: "من يتخذ القرار؟", a: "شخص مسمّى. النظام يصنّف ويصوغ ويسجّل. ولا يصدر النموذج قراراً قانونياً أو إدارياً." },
      { q: "هل تدرّبون النماذج على ملفات العملاء؟", a: "لا. بيانات العملاء لا تُستخدم لتدريب نماذج أساسية. والاستضافة تبقى حيث يسمّيها العميل." },
      { q: "ماذا يشمل إعداد الـ 190 دولاراً؟", a: "إعداد ودمج لمرة واحدة لروبوت دعم العملاء، تضبطه AICore Digital LLC. الرعاية الاختيارية 49 دولاراً شهرياً عند الطلب." },
      { q: "بأي لغات تعملون؟", a: "العربية والفرنسية والإنجليزية. معاينة الروبوت ترد بلغة الزائر." },
      { q: "هل Robotics Ops يعمل على عتاد حقيقي؟", a: "لا. هي محاكاة برمجية مع طقس حقيقي وزوايا طبق محسوبة وكشف كاميرا على الجهاز. نبحث عن شريك لتجربة عتاد." },
      { q: "هل تبيعون وكلاء مطاردة العملاء للحكومات؟", a: "لا. AICore Digital LLC شركة في فيرجينيا. الإحاطات والاستخبارات لقرارات القطاع الخاص بلا وساطة حكومية." },
    ],
  },
  final: {
    title: "صف المكتب. إنسان يقرأ كل طلب.",
    body: "احجز مكالمة لثلاثين دقيقة، أو اكتب من صفحة التواصل.",
    book: "احجز مكالمة",
    contact: "إلى صفحة التواصل",
  },
  footer: {
    rights: "© 2026 AICore Digital LLC. جميع الحقوق محفوظة. لا نبيع المعلومات الشخصية.",
  },
}

export const homeCopy: Record<Locale, HomeCopy> = { en, fr, ar }
