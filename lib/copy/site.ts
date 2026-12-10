import type { Locale } from "@/lib/i18n/config"

export function pickLocale<T>(locale: string, pack: Record<Locale, T>): T {
  if (locale === "ar" || locale === "fr" || locale === "en") return pack[locale]
  return pack.en
}

export const navCopy: Record<Locale, { links: { label: string; href: string }[]; cta: string; open: string; close: string }> = {
  en: {
    links: [
      { label: "Services", href: "/services" },
      { label: "Solutions", href: "/products" },
      { label: "Contracting", href: "/contracting" },
      { label: "About", href: "/founder" },
      { label: "Contact", href: "/contact" },
    ],
    cta: "Request a quote",
    open: "Open menu",
    close: "Close menu",
  },
  ar: {
    links: [
      { label: "الخدمات", href: "/services" },
      { label: "الحلول", href: "/products" },
      { label: "التعاقد", href: "/contracting" },
      { label: "عن الشركة", href: "/founder" },
      { label: "تواصل", href: "/contact" },
    ],
    cta: "اطلب عرض سعر",
    open: "فتح القائمة",
    close: "إغلاق القائمة",
  },
  fr: {
    links: [
      { label: "Services", href: "/services" },
      { label: "Solutions", href: "/products" },
      { label: "Contrats", href: "/contracting" },
      { label: "À propos", href: "/founder" },
      { label: "Contact", href: "/contact" },
    ],
    cta: "Demander un devis",
    open: "Ouvrir le menu",
    close: "Fermer le menu",
  },
}

export const heroCopy: Record<Locale, { badge: string; title1: string; title2: string; heading: string; body: string; primary: string; secondary: string }> = {
  en: {
    badge: "AICore Digital LLC · Henrico, Virginia",
    title1: "AI that assists.",
    title2: "Humans that decide.",
    heading: "Supervised automation for companies. Instruction tools for institutions.",
    body: "We build case desks, routing, and audit logs with a human in the loop. We do not train foundation models on client data. Hosting stays where the client names it.",
    primary: "Request a quote",
    secondary: "See the offers",
  },
  ar: {
    badge: "AICore Digital LLC · هنريكو، فرجينيا",
    title1: "الذكاء الاصطناعي يساعد.",
    title2: "والإنسان يقرر.",
    heading: "أتمتة بإشراف بشري للشركات. أدوات تعليم ملفات للمؤسسات.",
    body: "نبني مكاتب ملفات، ومسارات توجيه، وسجلات تدقيق، مع إنسان في الحلقة. لا ندرّب نماذج أساس على بيانات العميل. الاستضافة تبقى حيث يسميها العميل.",
    primary: "اطلب عرض سعر",
    secondary: "اطلع على العروض",
  },
  fr: {
    badge: "AICore Digital LLC · Henrico, Virginie",
    title1: "L’IA assiste.",
    title2: "L’humain décide.",
    heading: "Automatisation supervisée pour les entreprises. Outils d’instruction pour les institutions.",
    body: "Nous construisons des bureaux de dossiers, du routage et des journaux d’audit, avec un humain dans la boucle. Nous n’entraînons pas de modèles de fondation sur les données du client. L’hébergement reste à l’endroit que le client nomme.",
    primary: "Demander un devis",
    secondary: "Voir les offres",
  },
}

export type Offer = {
  id: string
  audience: string
  title: string
  summary: string
  scopeLabel: string
  scope: string
  timelineLabel: string
  timeline: string
  points: string[]
}

const offerChrome = {
  en: { scopeLabel: "Scope", timelineLabel: "Timeline", eyebrow: "What we do", title: "Three offers. One rule: a person decides.", intro: "AICore Digital LLC is a founder-led Virginia company. Engagements are scoped in writing for companies and institutions, including public-sector work in the United States, the Sahel, and Mauritania. Prices are not listed. Request a quote.", cta: "Request a quote" },
  ar: { scopeLabel: "النطاق", timelineLabel: "المدة", eyebrow: "ما نقوم به", title: "ثلاثة عروض. قاعدة واحدة: الإنسان يقرر.", intro: "AICore Digital LLC شركة يقودها مؤسسها في فرجينيا. نحدد نطاق العمل كتابياً للشركات والمؤسسات، بما في ذلك القطاع العام في الولايات المتحدة والساحل وموريتانيا. لا ننشر أسعاراً. اطلب عرض سعر.", cta: "اطلب عرض سعر" },
  fr: { scopeLabel: "Périmètre", timelineLabel: "Délai", eyebrow: "Ce que nous faisons", title: "Trois offres. Une règle : une personne décide.", intro: "AICore Digital LLC est une société de Virginie dirigée par son fondateur. Les missions sont cadrées par écrit pour les entreprises et les institutions, y compris le secteur public aux États-Unis, au Sahel et en Mauritanie. Aucun prix n’est affiché. Demandez un devis.", cta: "Demander un devis" },
}

export const offersCopy: Record<Locale, { eyebrow: string; title: string; intro: string; cta: string; offers: Offer[] }> = {
  en: {
    ...offerChrome.en,
    offers: [
      {
        id: "instruction-desk",
        audience: "Institutions",
        title: "90-day Instruction Desk pilot",
        summary: "A supervised desk for one class of case files.",
        scopeLabel: offerChrome.en.scopeLabel,
        timelineLabel: offerChrome.en.timelineLabel,
        scope: "One file type the institution supplies: procurement notices, administrative dossiers, or a similar case list. The desk classifies each record, summarizes what is present, and flags missing items and deadline problems. A named officer records every decision. The model does not issue one. Hosting is the location named in the statement of work. Files are not used to train models.",
        timeline: "90 days. Days 1–14: written scope, the file type, and the decision rules. Days 15–60: the desk running on that file type, with a person on every flag. Days 61–90: a written briefing, return of the files or a deletion certificate, and a decision on whether to continue.",
        points: ["Human in the loop", "Client-named hosting", "Deletion certificate at close"],
      },
      {
        id: "supervised-automation",
        audience: "Companies",
        title: "Supervised document and workflow automation",
        summary: "One workflow. A named person approves anything that leaves the organisation.",
        scopeLabel: offerChrome.en.scopeLabel,
        timelineLabel: offerChrome.en.timelineLabel,
        scope: "Intake, routing, a draft, and a named approver for a single process. The portfolio shows the shape of this work: a browser review of fictional credit and KYC files, an early-stage clinic appointment tool, and request intake that a person reads. It is one workflow under a written instruction, not a catalogue of connectors.",
        timeline: "Written scope in the first two weeks. One supervised workflow operating within eight weeks. A written close-out at the end of the agreed term, including return of files or a deletion certificate.",
        points: ["One process", "Named approver", "Processor role only"],
      },
      {
        id: "briefings",
        audience: "Companies and institutions",
        title: "Written briefings",
        summary: "A short note that can be filed. Not a chatbot.",
        scopeLabel: offerChrome.en.scopeLabel,
        timelineLabel: offerChrome.en.timelineLabel,
        scope: "What the records show, what was flagged, and what a person still has to decide. Prepared under a written instruction. AICore Digital acts only as processor. The client remains controller of the file.",
        timeline: "Delivered in writing within three weeks of receiving the agreed records.",
        points: ["Written scope first", "No automated decision", "Files returned or deletion certified"],
      },
    ],
  },
  ar: {
    ...offerChrome.ar,
    offers: [
      {
        id: "instruction-desk",
        audience: "المؤسسات",
        title: "تجربة مكتب تعليم لـ 90 يوماً",
        summary: "مكتب بإشراف بشري لفئة واحدة من الملفات.",
        scopeLabel: offerChrome.ar.scopeLabel,
        timelineLabel: offerChrome.ar.timelineLabel,
        scope: "نوع واحد من الملفات تقدمه المؤسسة: إعلانات صفقات، أو ملفات إدارية، أو قائمة قضايا مشابهة. يصنّف المكتب كل سجل، ويلخص ما هو موجود، ويشير إلى النواقص ومشاكل الآجال. موظف مسمى يسجل كل قرار. النموذج لا يصدر قراراً. الاستضافة في المكان الذي يسميه بيان العمل. لا تُستخدم الملفات لتدريب النماذج.",
        timeline: "90 يوماً. الأيام 1–14: نطاق مكتوب، ونوع الملف، وقواعد القرار. الأيام 15–60: المكتب يعمل على ذلك النوع، مع شخص على كل إشارة. الأيام 61–90: مذكرة مكتوبة، وإعادة الملفات أو شهادة حذف، وقرار بشأن الاستمرار.",
        points: ["إنسان في الحلقة", "استضافة يسميها العميل", "شهادة حذف عند الإغلاق"],
      },
      {
        id: "supervised-automation",
        audience: "الشركات",
        title: "أتمتة مستندات وسير عمل بإشراف بشري",
        summary: "مسار واحد. شخص مسمى يعتمد كل ما يخرج من المؤسسة.",
        scopeLabel: offerChrome.ar.scopeLabel,
        timelineLabel: offerChrome.ar.timelineLabel,
        scope: "استقبال، وتوجيه، ومسودة، ومعتمد مسمى لعملية واحدة. تعرض المحفظة شكل هذا العمل: مراجعة في المتصفح لملفات ائتمان واعرف-عميلك وهمية، وأداة مواعيد عيادة في مرحلة مبكرة، واستقبال طلبات يقرؤها شخص. مسار واحد بموجب تعليم كتابي، وليس فهرساً من أدوات الربط.",
        timeline: "نطاق مكتوب في الأسبوعين الأولين. مسار واحد بإشراف بشري يعمل خلال ثمانية أسابيع. إغلاق مكتوب في نهاية المدة المتفق عليها، مع إعادة الملفات أو شهادة حذف.",
        points: ["عملية واحدة", "معتمد مسمى", "دور المعالج فقط"],
      },
      {
        id: "briefings",
        audience: "الشركات والمؤسسات",
        title: "مذكرات مكتوبة",
        summary: "ملاحظة قصيرة يمكن حفظها في الملف. ليست روبوت محادثة.",
        scopeLabel: offerChrome.ar.scopeLabel,
        timelineLabel: offerChrome.ar.timelineLabel,
        scope: "ما الذي تظهره السجلات، وما الذي أُشير إليه، وما الذي ما زال على شخص أن يقرره. تُعد بموجب تعليم كتابي. تعمل AICore Digital كمعالج فقط. يبقى العميل المتحكّم في الملف.",
        timeline: "تُسلَّم كتابة خلال ثلاثة أسابيع من استلام السجلات المتفق عليها.",
        points: ["النطاق يُكتب أولاً", "لا قرار آلي", "إعادة الملفات أو شهادة الحذف"],
      },
    ],
  },
  fr: {
    ...offerChrome.fr,
    offers: [
      {
        id: "instruction-desk",
        audience: "Institutions",
        title: "Pilote Bureau d’instruction de 90 jours",
        summary: "Un bureau supervisé pour une seule catégorie de dossiers.",
        scopeLabel: offerChrome.fr.scopeLabel,
        timelineLabel: offerChrome.fr.timelineLabel,
        scope: "Un type de dossier fourni par l’institution : avis de marchés, dossiers administratifs, ou une liste de cas comparable. Le bureau classe chaque enregistrement, résume ce qui est présent et signale les manques et les problèmes de délai. Un agent nommé enregistre chaque décision. Le modèle n’en rend pas. L’hébergement est le lieu nommé dans le cahier des charges. Les dossiers ne servent pas à entraîner des modèles.",
        timeline: "90 jours. Jours 1–14 : périmètre écrit, type de dossier et règles de décision. Jours 15–60 : le bureau tourne sur ce type de dossier, avec une personne sur chaque signalement. Jours 61–90 : une note écrite, restitution des dossiers ou certificat de suppression, et une décision sur la suite.",
        points: ["Humain dans la boucle", "Hébergement nommé par le client", "Certificat de suppression à la clôture"],
      },
      {
        id: "supervised-automation",
        audience: "Entreprises",
        title: "Automatisation supervisée de documents et de workflows",
        summary: "Un workflow. Une personne nommée approuve tout ce qui sort de l’organisation.",
        scopeLabel: offerChrome.fr.scopeLabel,
        timelineLabel: offerChrome.fr.timelineLabel,
        scope: "Réception, routage, brouillon et approbateur nommé pour un seul processus. Le portefeuille montre la forme de ce travail : une revue dans le navigateur de dossiers de crédit et de KYC fictifs, un outil de rendez-vous de clinique au stade précoce, et une réception de demandes lue par une personne. Un workflow sous instruction écrite, pas un catalogue de connecteurs.",
        timeline: "Périmètre écrit dans les deux premières semaines. Un workflow supervisé en service sous huit semaines. Une clôture écrite à la fin du terme convenu, avec restitution des fichiers ou certificat de suppression.",
        points: ["Un processus", "Approbateur nommé", "Rôle de sous-traitant seulement"],
      },
      {
        id: "briefings",
        audience: "Entreprises et institutions",
        title: "Notes écrites",
        summary: "Une note courte qui peut être versée au dossier. Pas un chatbot.",
        scopeLabel: offerChrome.fr.scopeLabel,
        timelineLabel: offerChrome.fr.timelineLabel,
        scope: "Ce que les pièces montrent, ce qui a été signalé, et ce qu’une personne doit encore décider. Rédigée sous une instruction écrite. AICore Digital n’agit qu’en sous-traitant. Le client reste responsable du dossier.",
        timeline: "Remise par écrit dans les trois semaines suivant la réception des pièces convenues.",
        points: ["Périmètre écrit d’abord", "Aucune décision automatique", "Pièces restituées ou suppression certifiée"],
      },
    ],
  },
}

export const howCopy: Record<Locale, { eyebrow: string; title: string; intro: string; steps: { number: string; title: string; description: string }[] }> = {
  en: {
    eyebrow: "How an engagement runs",
    title: "How we work",
    intro: "A written instruction, a named person, and a close-out. The same sequence for a company or an institution.",
    steps: [
      { number: "01", title: "Written scope", description: "Organisation, file type, who is allowed to decide, and where the files are hosted." },
      { number: "02", title: "Supervised build", description: "The system flags and drafts. A named person records the decision." },
      { number: "03", title: "Delivery", description: "The desk, the workflow, or the briefing, with an audit trail." },
      { number: "04", title: "Close", description: "Files are returned, or we issue a deletion certificate." },
    ],
  },
  ar: {
    eyebrow: "كيف يسير العمل",
    title: "طريقة العمل",
    intro: "تعليم مكتوب، وشخص مسمى، وإغلاق. التسلسل نفسه لشركة أو لمؤسسة.",
    steps: [
      { number: "01", title: "نطاق مكتوب", description: "المؤسسة، ونوع الملف، ومن يحق له أن يقرر، وأين تُستضاف الملفات." },
      { number: "02", title: "بناء بإشراف", description: "النظام يشير ويمسوّد. شخص مسمى يسجل القرار." },
      { number: "03", title: "التسليم", description: "المكتب، أو المسار، أو المذكرة، مع أثر تدقيق." },
      { number: "04", title: "الإغلاق", description: "تُعاد الملفات، أو نصدر شهادة حذف." },
    ],
  },
  fr: {
    eyebrow: "Comment se déroule une mission",
    title: "Comment nous travaillons",
    intro: "Une instruction écrite, une personne nommée, et une clôture. La même séquence pour une entreprise ou une institution.",
    steps: [
      { number: "01", title: "Périmètre écrit", description: "Organisation, type de dossier, qui peut décider, et où les fichiers sont hébergés." },
      { number: "02", title: "Construction supervisée", description: "Le système signale et rédige un brouillon. Une personne nommée enregistre la décision." },
      { number: "03", title: "Livraison", description: "Le bureau, le workflow ou la note, avec une piste d’audit." },
      { number: "04", title: "Clôture", description: "Les fichiers sont restitués, ou nous délivrons un certificat de suppression." },
    ],
  },
}

export const quoteCopy: Record<
  Locale,
  {
    title: string
    description: string
    name: string
    email: string
    organisation: string
    organisationType: string
    organisationTypePlaceholder: string
    country: string
    project: string
    projectPlaceholder: string
    budget: string
    budgetPlaceholder: string
    submit: string
    sending: string
    successTitle: string
    successBody: string
    close: string
    errorGeneric: string
    errorMissing: string
    errorEmail: string
    fallback: string
    whatsapp: string
    emailLink: string
    orgTypes: { value: string; label: string }[]
    budgets: { value: string; label: string }[]
    sectionTitle: string
    sectionIntro: string
    human: string
    reply: string
  }
> = {
  en: {
    title: "Request a quote",
    description: "Name the organisation, the work, and a budget range. We reply with a written scope. This site does not list prices.",
    name: "Name",
    email: "Work email",
    organisation: "Organisation",
    organisationType: "Organisation type",
    organisationTypePlaceholder: "Select a type",
    country: "Country",
    project: "Project description",
    projectPlaceholder: "The file type or workflow, who must decide, and what done looks like.",
    budget: "Estimated budget range",
    budgetPlaceholder: "Select a range",
    submit: "Request a quote",
    sending: "Sending…",
    successTitle: "Request received",
    successBody: "A person will reply within one business day.",
    close: "Close",
    errorGeneric: "The request was not saved. Use email or WhatsApp below, or try again.",
    errorMissing: "Name, work email, organisation, type, country, project, and budget range are required.",
    errorEmail: "Enter a work email address.",
    fallback: "Send the same request directly:",
    whatsapp: "WhatsApp",
    emailLink: "Email",
    orgTypes: [
      { value: "company", label: "Company" },
      { value: "government", label: "Government or public institution" },
      { value: "ngo", label: "NGO" },
      { value: "other", label: "Other" },
    ],
    budgets: [
      { value: "under-5k", label: "Under $5k" },
      { value: "5k-25k", label: "$5k–$25k" },
      { value: "25k-100k", label: "$25k–$100k" },
      { value: "100k-plus", label: "$100k+" },
      { value: "not-sure", label: "Not sure" },
    ],
    sectionTitle: "Request a quote",
    sectionIntro: "Companies, public institutions, and NGOs. Tell us the work. We answer with scope and timeline, not a price list.",
    human: "A person reads every request.",
    reply: "We reply within one business day.",
  },
  ar: {
    title: "اطلب عرض سعر",
    description: "اذكر المؤسسة والعمل ونطاق الميزانية. نرد بنطاق مكتوب. هذا الموقع لا يعرض أسعاراً.",
    name: "الاسم",
    email: "البريد المهني",
    organisation: "المؤسسة",
    organisationType: "نوع المؤسسة",
    organisationTypePlaceholder: "اختر نوعاً",
    country: "البلد",
    project: "وصف المشروع",
    projectPlaceholder: "نوع الملف أو المسار، ومن يجب أن يقرر، وكيف يبدو الإنجاز.",
    budget: "نطاق الميزانية التقديري",
    budgetPlaceholder: "اختر نطاقاً",
    submit: "اطلب عرض سعر",
    sending: "جارٍ الإرسال…",
    successTitle: "وصل الطلب",
    successBody: "سيرد شخص خلال يوم عمل واحد.",
    close: "إغلاق",
    errorGeneric: "لم يُحفظ الطلب. استخدم البريد أو واتساب أدناه، أو أعد المحاولة.",
    errorMissing: "الاسم والبريد المهني والمؤسسة ونوعها والبلد ووصف المشروع ونطاق الميزانية مطلوبة.",
    errorEmail: "أدخل بريداً مهنياً.",
    fallback: "أرسل الطلب نفسه مباشرة:",
    whatsapp: "واتساب",
    emailLink: "بريد",
    orgTypes: [
      { value: "company", label: "شركة" },
      { value: "government", label: "حكومة أو مؤسسة عامة" },
      { value: "ngo", label: "منظمة غير حكومية" },
      { value: "other", label: "أخرى" },
    ],
    budgets: [
      { value: "under-5k", label: "أقل من 5 آلاف دولار" },
      { value: "5k-25k", label: "5–25 ألف دولار" },
      { value: "25k-100k", label: "25–100 ألف دولار" },
      { value: "100k-plus", label: "أكثر من 100 ألف دولار" },
      { value: "not-sure", label: "غير متأكد" },
    ],
    sectionTitle: "اطلب عرض سعر",
    sectionIntro: "شركات ومؤسسات عامة ومنظمات. صف العمل. نرد بالنطاق والمدة، لا بقائمة أسعار.",
    human: "يقرأ كل طلب شخص.",
    reply: "نرد خلال يوم عمل واحد.",
  },
  fr: {
    title: "Demander un devis",
    description: "Nommez l’organisation, le travail et une fourchette de budget. Nous répondons par un périmètre écrit. Ce site n’affiche pas de prix.",
    name: "Nom",
    email: "E-mail professionnel",
    organisation: "Organisation",
    organisationType: "Type d’organisation",
    organisationTypePlaceholder: "Choisir un type",
    country: "Pays",
    project: "Description du projet",
    projectPlaceholder: "Le type de dossier ou de workflow, qui doit décider, et à quoi ressemble un résultat.",
    budget: "Fourchette de budget estimée",
    budgetPlaceholder: "Choisir une fourchette",
    submit: "Demander un devis",
    sending: "Envoi…",
    successTitle: "Demande reçue",
    successBody: "Une personne répond sous un jour ouvré.",
    close: "Fermer",
    errorGeneric: "La demande n’a pas été enregistrée. Utilisez l’e-mail ou WhatsApp ci-dessous, ou réessayez.",
    errorMissing: "Le nom, l’e-mail professionnel, l’organisation, son type, le pays, le projet et la fourchette de budget sont requis.",
    errorEmail: "Indiquez un e-mail professionnel.",
    fallback: "Envoyez la même demande directement :",
    whatsapp: "WhatsApp",
    emailLink: "E-mail",
    orgTypes: [
      { value: "company", label: "Entreprise" },
      { value: "government", label: "Administration ou institution publique" },
      { value: "ngo", label: "ONG" },
      { value: "other", label: "Autre" },
    ],
    budgets: [
      { value: "under-5k", label: "Moins de 5 000 $" },
      { value: "5k-25k", label: "5 000–25 000 $" },
      { value: "25k-100k", label: "25 000–100 000 $" },
      { value: "100k-plus", label: "Plus de 100 000 $" },
      { value: "not-sure", label: "Pas sûr" },
    ],
    sectionTitle: "Demander un devis",
    sectionIntro: "Entreprises, institutions publiques et ONG. Décrivez le travail. Nous répondons par un périmètre et un délai, pas par une grille de prix.",
    human: "Une personne lit chaque demande.",
    reply: "Nous répondons sous un jour ouvré.",
  },
}

export type PortfolioItem = {
  name: string
  description: string
  status: string
  links: { href: string; label: string; external?: boolean }[]
}

export type SampleEngagement = {
  title: string
  basedOn: string
  problem: string
  approach: string
  deliverable: string
  links: { href: string; label: string; external?: boolean }[]
}

export const solutionsCopy: Record<
  Locale,
  {
    eyebrow: string
    title: string
    intro: string
    rule: string
    portfolioTitle: string
    samplesTitle: string
    samplesBanner: string
    problem: string
    approach: string
    deliverable: string
    items: PortfolioItem[]
    samples: SampleEngagement[]
  }
> = {
  en: {
    eyebrow: "Solutions",
    title: "Portfolio",
    intro: "Working demos and early-stage tools. Each one flags or drafts. A person decides. These are not shipped products sold as licenses, and they are not client deployments.",
    rule: "The system flags and drafts. A human always decides, with an audit log.",
    portfolioTitle: "Tools you can open",
    samplesTitle: "Sample engagements",
    samplesBanner: "Illustrative only. These write-ups describe what the demos do. They are not client work. No organisation shown in a demo has engaged AICore Digital. No client name, quotation, or result figure is claimed.",
    problem: "Problem",
    approach: "Approach",
    deliverable: "Deliverable",
    items: [
      {
        name: "Instruction Desk",
        description: "Flags missing clauses, a deadline that falls before publication, a short bid window, an empty buyer, and an amount far from the peer amounts on records the operator supplies. Decisions are recorded locally and can be exported.",
        status: "Demo",
        links: [{ href: "/desk", label: "Open the desk" }],
      },
      {
        name: "Marchés Monitor",
        description: "Reads public procurement notices, including scanned Arabic and French PDFs, and prepares structured fields and transparency indicators. It uses the public portal only.",
        status: "Demo",
        links: [{ href: "https://elycheikhmourid1-hash.github.io/marches/", label: "Open the demo", external: true }],
      },
      {
        name: "Tadqiq",
        description: "A supervised review desk for fictional customer and credit files (KYC). It runs in the browser. Data stays in local storage.",
        status: "Demo",
        links: [{ href: "https://elycheikhmourid1-hash.github.io/tadqiq/", label: "Open the demo", external: true }],
      },
      {
        name: "Robotics Ops",
        description: "A software simulation of a supervised console for remote telecom and energy sites: live weather, computed satellite-dish pointing, and on-device camera detection. A person approves. It is not a deployed fleet.",
        status: "Simulation",
        links: [
          { href: "/robotics", label: "Open the page" },
          { href: "https://elycheikhmourid1-hash.github.io/robots/", label: "2D console", external: true },
          { href: "https://elycheikhmourid1-hash.github.io/robots/3d/", label: "3D demo", external: true },
        ],
      },
      {
        name: "Mawid",
        description: "An early-stage clinic appointment tool. There is no public demo yet.",
        status: "Early stage",
        links: [],
      },
      {
        name: "Smart Contact",
        description: "Request intake on this site. A person reads every submission. Nothing is sent onward by a model.",
        status: "Demo",
        links: [{ href: "/contact", label: "Open the form" }],
      },
    ],
    samples: [
      {
        title: "Instruction desk for procurement notices",
        basedOn: "Based on the Instruction Desk and Marchés Monitor demos.",
        problem: "A reviewer has to read many notices, including scanned PDFs in Arabic and French, and notice missing clauses, impossible dates, and short bid windows before a person decides.",
        approach: "The desk loads a case list the operator supplies, or the monitor reads notices already published on the public portal. It flags a missing required clause, a deadline dated before publication, a bid window under ten days, an empty buyer, and an amount far from the peer amounts. Each flag waits. A person records confirm, dismiss, or escalate. No authority is queried by the desk, and the monitor uses public notices only.",
        deliverable: "A review queue and an exported JSON log naming the processor, the source file, the flags, and the decision a person recorded. The monitor demo also shows a daily-style reading of public notices: structured fields and indicators, still for a person to interpret.",
        links: [
          { href: "/desk", label: "Instruction Desk" },
          { href: "https://elycheikhmourid1-hash.github.io/marches/", label: "Marchés Monitor", external: true },
        ],
      },
      {
        title: "Supervised review of a credit and KYC file",
        basedOn: "Based on the Tadqiq demo.",
        problem: "A credit or customer file needs a person to check identity and completeness before any decision. The file should not be used to train a model, and it should not leave the reviewer’s machine in the demo.",
        approach: "Tadqiq opens fictional customer and credit files in the browser and drafts a review. The person accepts or corrects. Storage is the browser’s local storage. The demo does not call a ministry and does not present a real applicant.",
        deliverable: "A review a person can finish on the fictional file, with the decision remaining on that machine. An engagement of this shape would add the written instruction, the hosting location the client names, and a deletion certificate at close.",
        links: [{ href: "https://elycheikhmourid1-hash.github.io/tadqiq/", label: "Tadqiq demo", external: true }],
      },
      {
        title: "Supervised operations console",
        basedOn: "Based on the Robotics Ops simulation.",
        problem: "An operator at a remote telecom or energy site needs a console that can propose a dish pointing and show weather and camera detection, without the software acting on its own.",
        approach: "The simulation shows live weather, a computed satellite-dish pointing angle, and on-device camera detection. The console proposes. A person approves. The page states that this is software only and that a hardware pilot has not been stood up.",
        deliverable: "A console the operator can open in 2D or 3D, with the approval sitting with the person. It is a simulation, not an installed fleet and not a client site.",
        links: [
          { href: "/robotics", label: "Robotics Ops" },
          { href: "https://elycheikhmourid1-hash.github.io/robots/3d/", label: "3D simulation", external: true },
        ],
      },
    ],
  },
  ar: {
    eyebrow: "الحلول",
    title: "المحفظة",
    intro: "عروض تعمل وأدوات في مرحلة مبكرة. كل واحدة تشير أو تمسوّد. الشخص يقرر. ليست منتجات مُسلَّمة تُباع كتراخيص، وليست نشرات لدى عملاء.",
    rule: "النظام يشير ويمسوّد. الإنسان يقرر دائماً، مع سجل تدقيق.",
    portfolioTitle: "أدوات يمكن فتحها",
    samplesTitle: "نماذج أعمال",
    samplesBanner: "للتوضيح فقط. تصف هذه النصوص ما تفعله العروض التجريبية. ليست أعمال عملاء. لا مؤسسة تظهر في عرض تعاقدت مع AICore Digital. لا اسم عميل ولا اقتباس ولا رقم نتيجة.",
    problem: "المشكلة",
    approach: "الأسلوب",
    deliverable: "المخرج",
    items: [
      {
        name: "مكتب التعليم",
        description: "يشير إلى البنود الناقصة، وموعد يقع قبل النشر، ومهلة عروض قصيرة، ومشترٍ فارغ، ومبلغ بعيد عن مبالغ النظراء، على سجلات يقدمها المشغّل. تُسجل القرارات محلياً ويمكن تصديرها.",
        status: "عرض",
        links: [{ href: "/desk", label: "افتح المكتب" }],
      },
      {
        name: "مراقب الصفقات",
        description: "يقرأ إعلانات الصفقات العامة، بما فيها ملفات PDF الممسوحة بالعربية والفرنسية، ويعد حقولاً منظمة ومؤشرات شفافية. يستخدم البوابة العامة فقط.",
        status: "عرض",
        links: [{ href: "https://elycheikhmourid1-hash.github.io/marches/", label: "افتح العرض", external: true }],
      },
      {
        name: "تدقيق",
        description: "مكتب مراجعة بإشراف بشري لملفات عملاء وائتمان وهمية (اعرف عميلك). يعمل في المتصفح. تبقى البيانات في التخزين المحلي.",
        status: "عرض",
        links: [{ href: "https://elycheikhmourid1-hash.github.io/tadqiq/", label: "افتح العرض", external: true }],
      },
      {
        name: "تشغيل الروبوتات",
        description: "محاكاة برمجية لوحة إشراف لمواقع اتصالات وطاقة نائية: طقس حي، وزاوية توجيه طبق محسوبة، وكشف كاميرا على الجهاز. الشخص يعتمد. ليست أسطولاً منشوراً.",
        status: "محاكاة",
        links: [
          { href: "/robotics", label: "افتح الصفحة" },
          { href: "https://elycheikhmourid1-hash.github.io/robots/", label: "اللوحة ثنائية الأبعاد", external: true },
          { href: "https://elycheikhmourid1-hash.github.io/robots/3d/", label: "العرض ثلاثي الأبعاد", external: true },
        ],
      },
      {
        name: "موعد",
        description: "أداة مواعيد عيادة في مرحلة مبكرة. لا يوجد عرض عام بعد.",
        status: "مرحلة مبكرة",
        links: [],
      },
      {
        name: "التواصل الذكي",
        description: "استقبال الطلبات على هذا الموقع. يقرأ شخص كل إرسال. لا يرسل النموذج شيئاً من تلقاء نفسه.",
        status: "عرض",
        links: [{ href: "/contact", label: "افتح النموذج" }],
      },
    ],
    samples: [
      {
        title: "مكتب تعليم لإعلانات الصفقات",
        basedOn: "مبني على عرضي مكتب التعليم ومراقب الصفقات.",
        problem: "على المراجع أن يقرأ إعلانات كثيرة، ومنها PDF ممسوح بالعربية والفرنسية، وأن يلاحظ البنود الناقصة والتواريخ المستحيلة ومُهل العروض القصيرة قبل أن يقرر شخص.",
        approach: "يحمّل المكتب قائمة قضايا يقدمها المشغّل، أو يقرأ المراقب إعلانات منشورة أصلاً على البوابة العامة. يشير إلى بند مطلوب ناقص، وموعد أسبق من النشر، ومهلة أقل من عشرة أيام، ومشترٍ فارغ، ومبلغ بعيد عن مبالغ النظراء. كل إشارة تنتظر. يسجل الشخص: تأكيد أو صرف نظر أو تصعيد. المكتب لا يستعلم من أي سلطة، والمراقب يستخدم الإعلانات العامة فقط.",
        deliverable: "طابور مراجعة وسجل JSON مُصدَّر يذكر المعالج والمصدر والإشارات والقرار الذي سجله شخص. ويعرض مراقب الصفقات قراءة للإعلانات العامة: حقول منظمة ومؤشرات، يبقى تفسيرها لشخص.",
        links: [
          { href: "/desk", label: "مكتب التعليم" },
          { href: "https://elycheikhmourid1-hash.github.io/marches/", label: "مراقب الصفقات", external: true },
        ],
      },
      {
        title: "مراجعة بإشراف لملف ائتمان واعرف-عميلك",
        basedOn: "مبني على عرض تدقيق.",
        problem: "ملف ائتمان أو عميل يحتاج شخصاً يتحقق من الهوية والاكتمال قبل أي قرار. في العرض، لا يُستخدم الملف لتدريب نموذج ولا يغادر جهاز المراجع.",
        approach: "يفتح تدقيق ملفات عملاء وائتمان وهمية في المتصفح ويمسوّد مراجعة. الشخص يقبل أو يصحح. التخزين هو التخزين المحلي للمتصفح. العرض لا يستعلم من وزارة ولا يعرض طالبًا حقيقياً.",
        deliverable: "مراجعة يستطيع شخص إتمامها على الملف الوهمي، ويبقى القرار على ذلك الجهاز. عمل بهذا الشكل يضيف التعليم المكتوب، ومكان الاستضافة الذي يسميه العميل، وشهادة حذف عند الإغلاق.",
        links: [{ href: "https://elycheikhmourid1-hash.github.io/tadqiq/", label: "عرض تدقيق", external: true }],
      },
      {
        title: "لوحة عمليات بإشراف بشري",
        basedOn: "مبني على محاكاة تشغيل الروبوتات.",
        problem: "مشغّل في موقع اتصالات أو طاقة ناءٍ يحتاج لوحة تقترح توجيه الطبق وتعرض الطقس وكشف الكاميرا، من غير أن يتصرف البرنامج وحده.",
        approach: "تعرض المحاكاة طقساً حياً، وزاوية توجيه طبق محسوبة، وكشف كاميرا على الجهاز. اللوحة تقترح. الشخص يعتمد. الصفحة تقول إن هذا برنامج فقط وإن تجربة عتاد لم تُقام.",
        deliverable: "لوحة يفتحها المشغّل ببعدين أو ثلاثة، والاعتماد عند الشخص. محاكاة، لا أسطول مركّب ولا موقع عميل.",
        links: [
          { href: "/robotics", label: "تشغيل الروبوتات" },
          { href: "https://elycheikhmourid1-hash.github.io/robots/3d/", label: "المحاكاة ثلاثية الأبعاد", external: true },
        ],
      },
    ],
  },
  fr: {
    eyebrow: "Solutions",
    title: "Portefeuille",
    intro: "Démos qui fonctionnent et outils au stade précoce. Chacun signale ou rédige un brouillon. Une personne décide. Ce ne sont pas des produits vendus sous licence, ni des déploiements chez des clients.",
    rule: "Le système signale et rédige. Un humain décide toujours, avec un journal d’audit.",
    portfolioTitle: "Outils que l’on peut ouvrir",
    samplesTitle: "Missions illustratives",
    samplesBanner: "Illustratif seulement. Ces textes décrivent ce que font les démos. Ce n’est pas du travail client. Aucune organisation montrée dans une démo n’a missionné AICore Digital. Aucun nom de client, citation ou chiffre de résultat n’est revendiqué.",
    problem: "Problème",
    approach: "Approche",
    deliverable: "Livrable",
    items: [
      {
        name: "Bureau d’instruction",
        description: "Signale une clause manquante, une date limite antérieure à la publication, un délai d’offres court, un acheteur vide, et un montant éloigné des pairs, sur des enregistrements fournis par l’opérateur. Les décisions sont enregistrées localement et exportables.",
        status: "Démo",
        links: [{ href: "/desk", label: "Ouvrir le bureau" }],
      },
      {
        name: "Marchés Monitor",
        description: "Lit les avis de marchés publics, y compris les PDF scannés en arabe et en français, et prépare des champs structurés et des indicateurs de transparence. Portail public uniquement.",
        status: "Démo",
        links: [{ href: "https://elycheikhmourid1-hash.github.io/marches/", label: "Ouvrir la démo", external: true }],
      },
      {
        name: "Tadqiq",
        description: "Un bureau de revue supervisée pour des dossiers clients et de crédit fictifs (KYC). Il tourne dans le navigateur. Les données restent dans le stockage local.",
        status: "Démo",
        links: [{ href: "https://elycheikhmourid1-hash.github.io/tadqiq/", label: "Ouvrir la démo", external: true }],
      },
      {
        name: "Robotics Ops",
        description: "Une simulation logicielle d’une console supervisée pour des sites télécoms et énergie isolés : météo en direct, pointage d’antenne calculé, et détection caméra sur l’appareil. Une personne approuve. Ce n’est pas une flotte déployée.",
        status: "Simulation",
        links: [
          { href: "/robotics", label: "Ouvrir la page" },
          { href: "https://elycheikhmourid1-hash.github.io/robots/", label: "Console 2D", external: true },
          { href: "https://elycheikhmourid1-hash.github.io/robots/3d/", label: "Démo 3D", external: true },
        ],
      },
      {
        name: "Mawid",
        description: "Un outil de rendez-vous de clinique au stade précoce. Pas encore de démo publique.",
        status: "Stade précoce",
        links: [],
      },
      {
        name: "Smart Contact",
        description: "Réception des demandes sur ce site. Une personne lit chaque envoi. Le modèle n’expédie rien.",
        status: "Démo",
        links: [{ href: "/contact", label: "Ouvrir le formulaire" }],
      },
    ],
    samples: [
      {
        title: "Bureau d’instruction pour des avis de marchés",
        basedOn: "D’après les démos Bureau d’instruction et Marchés Monitor.",
        problem: "Un réviseur doit lire de nombreux avis, y compris des PDF scannés en arabe et en français, et repérer clauses manquantes, dates impossibles et délais d’offres courts avant qu’une personne décide.",
        approach: "Le bureau charge une liste de cas fournie par l’opérateur, ou le moniteur lit des avis déjà publiés sur le portail public. Il signale une clause requise absente, une date limite antérieure à la publication, un délai d’offres inférieur à dix jours, un acheteur vide, et un montant éloigné des pairs. Chaque signal attend. Une personne enregistre confirmer, écarter ou escalader. Le bureau n’interroge aucune autorité, et le moniteur n’utilise que des avis publics.",
        deliverable: "Une file de revue et un journal JSON exporté qui nomme le sous-traitant, le fichier source, les signaux et la décision enregistrée par une personne. La démo du moniteur montre aussi une lecture des avis publics : champs structurés et indicateurs, qu’une personne interprète.",
        links: [
          { href: "/desk", label: "Bureau d’instruction" },
          { href: "https://elycheikhmourid1-hash.github.io/marches/", label: "Marchés Monitor", external: true },
        ],
      },
      {
        title: "Revue supervisée d’un dossier de crédit et de KYC",
        basedOn: "D’après la démo Tadqiq.",
        problem: "Un dossier de crédit ou de client exige qu’une personne vérifie l’identité et la complétude avant toute décision. Dans la démo, le dossier ne sert pas à entraîner un modèle et ne quitte pas la machine du réviseur.",
        approach: "Tadqiq ouvre des dossiers clients et de crédit fictifs dans le navigateur et rédige une revue. La personne accepte ou corrige. Le stockage est le stockage local du navigateur. La démo n’interroge aucun ministère et ne présente pas un demandeur réel.",
        deliverable: "Une revue qu’une personne peut terminer sur le dossier fictif, la décision restant sur cette machine. Une mission de cette forme ajouterait l’instruction écrite, le lieu d’hébergement nommé par le client, et un certificat de suppression à la clôture.",
        links: [{ href: "https://elycheikhmourid1-hash.github.io/tadqiq/", label: "Démo Tadqiq", external: true }],
      },
      {
        title: "Console d’exploitation supervisée",
        basedOn: "D’après la simulation Robotics Ops.",
        problem: "Un opérateur sur un site télécom ou énergie isolé a besoin d’une console qui propose un pointage d’antenne et affiche la météo et la détection caméra, sans que le logiciel agisse seul.",
        approach: "La simulation montre la météo en direct, un angle de pointage calculé et une détection caméra sur l’appareil. La console propose. Une personne approuve. La page indique qu’il s’agit de logiciel seulement et qu’un pilote matériel n’a pas été monté.",
        deliverable: "Une console que l’opérateur ouvre en 2D ou en 3D, l’approbation restant à la personne. C’est une simulation, pas une flotte installée et pas un site client.",
        links: [
          { href: "/robotics", label: "Robotics Ops" },
          { href: "https://elycheikhmourid1-hash.github.io/robots/3d/", label: "Simulation 3D", external: true },
        ],
      },
    ],
  },
}

export const contractingCopy: Record<Locale, {
  eyebrow: string
  title: string
  intro: string
  capabilitiesTitle: string
  capabilities: string[]
  diffTitle: string
  diffs: { title: string; body: string }[]
  pastTitle: string
  past: string[]
  statementTitle: string
  statementBody: string
  download: string
  companyTitle: string
  pdfNote: string
}> = {
  en: {
    eyebrow: "Government and contracting",
    title: "Capability for public institutions",
    intro: "AICore Digital LLC takes supervised automation and case-instruction work for companies and public institutions in the United States, the Sahel, and Mauritania. A contracting officer can read the offers, the portfolio, and the capability statement. Work starts with a written scope. This page does not list prices.",
    capabilitiesTitle: "Capabilities",
    capabilities: [
      "90-day Instruction Desk pilot for one class of institutional files.",
      "Supervised document and workflow automation for one company process, with a named approver.",
      "Written briefings a ministry or a company can file.",
      "Arabic, French, and English, including reading of native and scanned PDFs as shown in the public-notice demo.",
      "Human review queues and an exportable decision log, as shown in the Instruction Desk.",
      "Open-data shapes (OCDS, JSON, CSV) prepared from public notices in the Marchés Monitor demo, for a person to check before any publication.",
    ],
    diffTitle: "How the work is governed",
    diffs: [
      { title: "Human in the loop", body: "The system flags and drafts. A named person records the decision. Nothing administrative is issued by a model." },
      { title: "Processor only", body: "AICore Digital acts on a written instruction. The client remains controller of the file." },
      { title: "No model training on client data", body: "Client files are not used to train foundation models, public or private." },
      { title: "Client-named hosting", body: "Storage is the location named in the statement of work. It can be the institution’s own servers." },
      { title: "Deletion certificate", body: "At close, files are returned or deletion is certified in writing." },
    ],
    pastTitle: "Past performance",
    past: [
      "This page does not list contract numbers, client names, or performance figures.",
      "There is no verified past-performance record published here. The portfolio is a set of demos and sample write-ups, labelled as illustrative.",
      "After a contracted engagement, past performance is the statement of work, the deliverable, and the audit log. Those can be shared with a contracting officer on the client’s terms.",
      "We do not invent references.",
    ],
    statementTitle: "Capability statement",
    statementBody: "The one-page statement below is the trilingual document published with the Marchés Monitor demo (September 2026). It is reproduced here as issued.",
    download: "Download the capability statement (PDF)",
    companyTitle: "Company",
    pdfNote: "",
  },
  ar: {
    eyebrow: "الحكومة والتعاقد",
    title: "القدرات أمام المؤسسات العامة",
    intro: "تتولى AICore Digital LLC أتمتة بإشراف بشري وتعليم ملفات للشركات والمؤسسات العامة في الولايات المتحدة والساحل وموريتانيا. يستطيع مسؤول التعاقد أن يقرأ العروض والمحفظة وبيان القدرات. يبدأ العمل بنطاق مكتوب. هذه الصفحة لا تعرض أسعاراً.",
    capabilitiesTitle: "القدرات",
    capabilities: [
      "تجربة مكتب تعليم لـ 90 يوماً لفئة واحدة من ملفات المؤسسة.",
      "أتمتة مستندات وسير عمل بإشراف بشري لعملية واحدة في شركة، مع معتمد مسمى.",
      "مذكرات مكتوبة تستطيع وزارة أو شركة حفظها.",
      "العربية والفرنسية والإنجليزية، بما في ذلك قراءة PDF الأصلية والممسوحة كما في عرض الإعلانات العامة.",
      "طوابير مراجعة بشرية وسجل قرار قابل للتصدير، كما في مكتب التعليم.",
      "أشكال بيانات مفتوحة (OCDS وJSON وCSV) تُعد من إعلانات عامة في عرض مراقب الصفقات، ليراجعها شخص قبل أي نشر.",
    ],
    diffTitle: "كيف يُحكم العمل",
    diffs: [
      { title: "إنسان في الحلقة", body: "النظام يشير ويمسوّد. شخص مسمى يسجل القرار. لا يصدر النموذج قراراً إدارياً." },
      { title: "معالج فقط", body: "تعمل AICore Digital بموجب تعليم مكتوب. يبقى العميل المتحكّم في الملف." },
      { title: "لا تدريب للنماذج على بيانات العميل", body: "لا تُستخدم ملفات العميل لتدريب نماذج أساس، عامة أو خاصة." },
      { title: "استضافة يسميها العميل", body: "التخزين في المكان الذي يسميه بيان العمل. يمكن أن يكون خوادم المؤسسة نفسها." },
      { title: "شهادة حذف", body: "عند الإغلاق تُعاد الملفات أو يُشهد على الحذف كتابة." },
    ],
    pastTitle: "الأداء السابق",
    past: [
      "هذه الصفحة لا تسرد أرقام عقود ولا أسماء عملاء ولا أرقام أداء.",
      "لا يوجد هنا سجل أداء سابق موثّق. المحفظة مجموعة عروض ونصوص توضيحية، موسومة بأنها توضيحية.",
      "بعد عمل متعاقد عليه، الأداء السابق هو بيان العمل والمخرج وسجل التدقيق. يمكن مشاركتها مع مسؤول التعاقد وفق شروط العميل.",
      "لا نخترع مراجع.",
    ],
    statementTitle: "بيان القدرات",
    statementBody: "البيان من صفحة واحدة أدناه هو الوثيقة الثلاثية اللغة المنشورة مع عرض مراقب الصفقات (سبتمبر 2026). يُعاد نشره هنا كما صدر.",
    download: "تنزيل بيان القدرات (PDF)",
    companyTitle: "الشركة",
    pdfNote: "",
  },
  fr: {
    eyebrow: "Secteur public et contrats",
    title: "Capacités pour les institutions publiques",
    intro: "AICore Digital LLC prend des missions d’automatisation supervisée et d’instruction de dossiers pour les entreprises et les institutions publiques aux États-Unis, au Sahel et en Mauritanie. Un acheteur public peut lire les offres, le portefeuille et la fiche de capacités. Le travail commence par un périmètre écrit. Cette page n’affiche pas de prix.",
    capabilitiesTitle: "Capacités",
    capabilities: [
      "Pilote Bureau d’instruction de 90 jours pour une catégorie de dossiers institutionnels.",
      "Automatisation supervisée de documents et de workflows pour un processus d’entreprise, avec un approbateur nommé.",
      "Notes écrites qu’un ministère ou une entreprise peut verser au dossier.",
      "Arabe, français et anglais, y compris la lecture de PDF natifs et scannés telle que la démo d’avis publics la montre.",
      "Files de revue humaine et journal de décision exportable, comme dans le Bureau d’instruction.",
      "Formats ouverts (OCDS, JSON, CSV) préparés à partir d’avis publics dans la démo Marchés Monitor, qu’une personne vérifie avant toute publication.",
    ],
    diffTitle: "Comment le travail est gouverné",
    diffs: [
      { title: "Humain dans la boucle", body: "Le système signale et rédige. Une personne nommée enregistre la décision. Aucun acte administratif n’est émis par un modèle." },
      { title: "Sous-traitant seulement", body: "AICore Digital agit sur une instruction écrite. Le client reste responsable du dossier." },
      { title: "Pas d’entraînement de modèle sur les données du client", body: "Les dossiers du client ne servent pas à entraîner des modèles de fondation, publics ou privés." },
      { title: "Hébergement nommé par le client", body: "Le stockage est le lieu nommé dans le cahier des charges. Ce peuvent être les serveurs de l’institution." },
      { title: "Certificat de suppression", body: "À la clôture, les fichiers sont restitués ou la suppression est certifiée par écrit." },
    ],
    pastTitle: "Performances passées",
    past: [
      "Cette page ne liste ni numéros de contrat, ni noms de clients, ni chiffres de performance.",
      "Aucun dossier de performances passées vérifié n’est publié ici. Le portefeuille est un ensemble de démos et de textes illustratifs, étiquetés comme tels.",
      "Après une mission contractée, la performance passée est le cahier des charges, le livrable et le journal d’audit. Ils peuvent être partagés avec un acheteur selon les termes du client.",
      "Nous n’inventons pas de références.",
    ],
    statementTitle: "Fiche de capacités",
    statementBody: "La fiche d’une page ci-dessous est le document trilingue publié avec la démo Marchés Monitor (septembre 2026). Elle est reproduite ici telle qu’émise.",
    download: "Télécharger la fiche de capacités (PDF)",
    companyTitle: "Société",
    pdfNote: "",
  },
}

export const founderCopy: Record<Locale, {
  eyebrow: string
  name: string
  role: string
  bio: string
  officeLabel: string
  languagesLabel: string
  languages: string
  trainingLabel: string
  training: string
  entityLabel: string
  entity: string
  serviceTitle: string
  service: string
  practiceTitle: string
  practice: string
  note: string
}> = {
  en: {
    eyebrow: "About",
    name: "Ely Cheikh Mourid",
    role: "Founder and Chief Executive Officer, AICore Digital LLC.",
    bio: "Former signals and information-systems officer in the Mauritanian Armed Forces. Graduate of the École des Transmissions, Rennes, France. The company is not a military contractor. That background is communications work, listed here as biography.",
    officeLabel: "Office",
    languagesLabel: "Languages",
    languages: "Arabic, French, English",
    trainingLabel: "Training",
    training: "École des Transmissions, Rennes",
    entityLabel: "Entity",
    entity: "AICore Digital LLC",
    serviceTitle: "Service",
    service: "Officer of the Mauritanian armed forces, including service with the 1st Parachute Commando Battalion, with a specialty in information systems and transmissions.",
    practiceTitle: "Practice",
    practice: "Supervised automation for companies. Instruction desks for institutions. A named person records decisions. Client data is not used to train foundation models. Hosting is the location named in the statement of work.",
    note: "Founder-led. No invented testimonials. No photograph on this site.",
  },
  ar: {
    eyebrow: "عن الشركة",
    name: "إيلي الشيخ مريد",
    role: "المؤسس والرئيس التنفيذي، AICore Digital LLC.",
    bio: "ضابط سابق في الإشارة ونظم المعلومات بالقوات المسلحة الموريتانية. خريج مدرسة الإرسال في رين بفرنسا. الشركة ليست مقاولاً عسكرياً. هذه الخلفية عمل اتصالات، وتُذكر هنا بوصفها سيرة.",
    officeLabel: "المكتب",
    languagesLabel: "اللغات",
    languages: "العربية، الفرنسية، الإنجليزية",
    trainingLabel: "التكوين",
    training: "مدرسة الإرسال، رين",
    entityLabel: "الكيان",
    entity: "AICore Digital LLC",
    serviceTitle: "الخدمة",
    service: "ضابط في القوات المسلحة الموريتانية، بما في ذلك الخدمة في الكتيبة الأولى للمظليين الكوماندوز، باختصاص نظم المعلومات والإرسال.",
    practiceTitle: "الممارسة",
    practice: "أتمتة بإشراف بشري للشركات. مكاتب تعليم للمؤسسات. شخص مسمى يسجل القرارات. لا تُستخدم بيانات العميل لتدريب نماذج الأساس. الاستضافة في المكان الذي يسميه بيان العمل.",
    note: "الشركة يقودها مؤسسها. لا شهادات مخترعة. لا صورة في هذا الموقع.",
  },
  fr: {
    eyebrow: "À propos",
    name: "Ely Cheikh Mourid",
    role: "Fondateur et président, AICore Digital LLC.",
    bio: "Ancien officier transmissions et systèmes d’information des Forces armées mauritaniennes. Diplômé de l’École des Transmissions, Rennes, France. La société n’est pas un prestataire militaire. Ce parcours est un travail de communications, indiqué ici comme biographie.",
    officeLabel: "Bureau",
    languagesLabel: "Langues",
    languages: "Arabe, français, anglais",
    trainingLabel: "Formation",
    training: "École des Transmissions, Rennes",
    entityLabel: "Entité",
    entity: "AICore Digital LLC",
    serviceTitle: "Service",
    service: "Officier des forces armées mauritaniennes, y compris au 1er bataillon de commandos parachutistes, spécialité systèmes d’information et transmissions.",
    practiceTitle: "Pratique",
    practice: "Automatisation supervisée pour les entreprises. Bureaux d’instruction pour les institutions. Une personne nommée enregistre les décisions. Les données du client ne servent pas à entraîner des modèles de fondation. L’hébergement est le lieu nommé dans le cahier des charges.",
    note: "Dirigée par son fondateur. Pas de témoignages inventés. Pas de photographie sur ce site.",
  },
}

export const workflowCopy: Record<Locale, {
  nodes: Record<string, string>
  hub: string
  reviewTitle: string
  reviewBody: string
  rulesTitle: string
  rulesBody: string
  cta: string
  close: string
  quote: string
}> = {
  en: {
    nodes: { sheets: "Intake", chatgpt: "Draft", n8n: "Desk", relevance: "Review", zapier: "Rules", slack: "Audit", gmail: "Send", linkedin: "Briefing" },
    hub: "A person decides",
    reviewTitle: "A person decides",
    reviewBody: "The desk flags and drafts. A named person records the decision. Nothing administrative is issued by the model.",
    rulesTitle: "Written instruction",
    rulesBody: "The workflow follows a written scope. Hosting is the location the client names. Client files are not used to train models.",
    cta: "Request a quote",
    close: "Close",
    quote: "Request a quote",
  },
  ar: {
    nodes: { sheets: "استقبال", chatgpt: "مسودة", n8n: "المكتب", relevance: "مراجعة", zapier: "قواعد", slack: "تدقيق", gmail: "إرسال", linkedin: "مذكرة" },
    hub: "الإنسان يقرر",
    reviewTitle: "الإنسان يقرر",
    reviewBody: "المكتب يشير ويمسوّد. شخص مسمى يسجل القرار. لا يصدر النموذج قراراً إدارياً.",
    rulesTitle: "تعليم مكتوب",
    rulesBody: "يسير المسار وفق نطاق مكتوب. الاستضافة حيث يسميها العميل. لا تُستخدم ملفاته لتدريب النماذج.",
    cta: "اطلب عرض سعر",
    close: "إغلاق",
    quote: "اطلب عرض سعر",
  },
  fr: {
    nodes: { sheets: "Réception", chatgpt: "Brouillon", n8n: "Bureau", relevance: "Revue", zapier: "Règles", slack: "Audit", gmail: "Envoi", linkedin: "Note" },
    hub: "Une personne décide",
    reviewTitle: "Une personne décide",
    reviewBody: "Le bureau signale et rédige. Une personne nommée enregistre la décision. Aucun acte administratif n’est émis par le modèle.",
    rulesTitle: "Instruction écrite",
    rulesBody: "Le workflow suit un périmètre écrit. L’hébergement est le lieu que le client nomme. Les dossiers ne servent pas à entraîner des modèles.",
    cta: "Demander un devis",
    close: "Fermer",
    quote: "Demander un devis",
  },
}

export const floatCopy: Record<Locale, { long: string; short: string }> = {
  en: { long: "Request a quote", short: "Quote" },
  ar: { long: "اطلب عرض سعر", short: "عرض سعر" },
  fr: { long: "Demander un devis", short: "Devis" },
}

export const COMPANY = {
  legalName: "AICore Digital LLC",
  addressLines: ["2927 Williamsburg Road", "Henrico, VA 23231", "United States"],
  email: "elycheikh@aicoredigital.com",
  phoneDisplay: "+1 (804) 485-3384",
  phoneTel: "+18044853384",
  linkedin: "https://www.linkedin.com/in/ely-cheikh-mourid-7150b12b2",
  founder: "Ely Cheikh Mourid",
  founderRole: "Founder and CEO",
  pdfPath: "/aicore-capability-statement.pdf",
}
