"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { FleetMap } from "@/components/alive/fleet-map"
import { TypingAudit } from "@/components/alive/approval-console"
import { NetworkField } from "@/components/alive/network-field"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { LiveTerminal } from "@/components/live-terminal"
import { useLanguage, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export const ROBOTICS_3D_URL = "https://elycheikhmourid1-hash.github.io/robots/3d/"
export const ROBOTICS_2D_URL = "https://elycheikhmourid1-hash.github.io/robots/"
export const ROBOTICS_WHATSAPP_URL = "https://wa.me/18044853384?text=Hello%2C%20I%27d%20like%20to%20discuss%20a%20Robotics%20Ops%20pilot."
export const ROBOTICS_BADGE = "SIMULATION / عرض تجريبي"

type RoboticsCopy = {
  eyebrow: string
  title: string
  description: string
  open3d: string
  open2d: string
  whatsapp: string
  fallback: string
  back: string
  iframeTitle: string
  loadDemo: string
  poster: string
  scenariosTitle: string
  scenarios: Array<{ title: string; body: string }>
  consoleTitle: string
  honest: string
  pilot: string
  auditLines: string[]
}

const copy: Record<Locale, RoboticsCopy> = {
  en: {
    eyebrow: "Field operations",
    title: "AICore Robotics Ops",
    description:
      "A supervised robot-fleet operations console for remote telecom and energy sites. The robot proposes, a human approves, and everything is audited. This is currently a software simulation with a few live data sources: real weather, computed satellite-dish pointing angles, and on-device camera detection. We are looking for a partner for a hardware pilot.",
    open3d: "Open the 3D demo",
    open2d: "Open the 2D console",
    whatsapp: "WhatsApp",
    fallback: "If the embedded demo does not load, open the 3D demo in a new tab.",
    back: "Back to home",
    iframeTitle: "AICore Robotics Ops 3D simulation demo",
    loadDemo: "Load the 3D simulation",
    poster: "Software simulation poster. The live 3D demo loads on request so phones stay fast.",
    scenariosTitle: "Remote-site scenarios",
    scenarios: [
      { title: "Inspection", body: "A robot proposes a visual pass of a tower, shelter, or yard. A person reviews the frames before any finding is filed." },
      { title: "Dish alignment", body: "Pointing angles are computed for the satellite dish. The robot proposes a correction. A human approves the move." },
      { title: "Weather-aware dispatch", body: "Live weather can hold or delay a proposed run. Dispatch still waits for a named operator." },
      { title: "Anomaly detection", body: "On-device camera detection flags a change. The console records the proposal, the decision, and the time." },
    ],
    consoleTitle: "Live decision log · simulation",
    honest: "Software simulation, seeking hardware pilot partner.",
    pilot: "Request a pilot",
    auditLines: [
      "Robot proposed inspection of TX-14 after a camera flag.",
      "Human approved — logged.",
      "Robot proposed dish correction of 1.4° on DS-03.",
      "Human approved — logged.",
      "Weather hold proposed for EN-07. Dispatch paused.",
      "Human approved the hold — logged.",
    ],
  },
  fr: {
    eyebrow: "Opérations de terrain",
    title: "AICore Robotics Ops",
    description:
      "Console supervisée d’exploitation d’une flotte de robots pour des sites télécoms et énergétiques distants. Le robot propose, un humain approuve, et chaque action est auditée. Il s’agit aujourd’hui d’une simulation logicielle, avec quelques sources de données en direct : météo réelle, angles de pointage d’antenne satellite calculés, et détection par caméra sur l’appareil. Nous cherchons un partenaire pour un pilote matériel.",
    open3d: "Ouvrir la démo 3D",
    open2d: "Ouvrir la console 2D",
    whatsapp: "WhatsApp",
    fallback: "Si la démo intégrée ne s’affiche pas, ouvrez la démo 3D dans un nouvel onglet.",
    back: "Retour à l’accueil",
    iframeTitle: "Démo 3D de simulation AICore Robotics Ops",
    loadDemo: "Charger la simulation 3D",
    poster: "Affiche de simulation logicielle. La démo 3D se charge à la demande pour garder les téléphones rapides.",
    scenariosTitle: "Scénarios de sites distants",
    scenarios: [
      { title: "Inspection", body: "Un robot propose un passage visuel. Une personne relit les images avant tout constat." },
      { title: "Pointage d’antenne", body: "Les angles sont calculés. Le robot propose une correction. Un humain approuve le mouvement." },
      { title: "Dispatch selon la météo", body: "La météo live peut retenir une sortie. Le dispatch attend toujours un opérateur nommé." },
      { title: "Détection d’anomalie", body: "La caméra signale un changement. La console enregistre la proposition, la décision et l’heure." },
    ],
    consoleTitle: "Journal de décision · simulation",
    honest: "Simulation logicielle, à la recherche d’un partenaire pour un pilote matériel.",
    pilot: "Demander un pilote",
    auditLines: [
      "Le robot a proposé l’inspection de TX-14 après un signal caméra.",
      "Humain a approuvé — journalisé.",
      "Le robot a proposé une correction d’antenne de 1,4° sur DS-03.",
      "Humain a approuvé — journalisé.",
    ],
  },
  ar: {
    eyebrow: "عمليات ميدانية",
    title: "AICore Robotics Ops",
    description:
      "وحدة تشغيل خاضعة للإشراف لأسطول روبوتات في مواقع اتصالات وطاقة بعيدة. الروبوت يقترح، والإنسان يعتمد، وكل إجراء يُراجع في سجل تدقيق. هذا حالياً محاكاة برمجية مع بضعة مصادر بيانات مباشرة: طقس حقيقي، وزوايا توجيه طبق الأقمار المحسوبة، وكشف بالكاميرا على الجهاز. نبحث عن شريك لتجربة عتاد.",
    open3d: "فتح العرض ثلاثي الأبعاد",
    open2d: "فتح لوحة التحكم ثنائية الأبعاد",
    whatsapp: "واتساب",
    fallback: "إذا لم تظهر المحاكاة المضمّنة، افتح العرض ثلاثي الأبعاد في تبويب جديد.",
    back: "العودة للرئيسية",
    iframeTitle: "عرض محاكاة ثلاثي الأبعاد لـ AICore Robotics Ops",
    loadDemo: "تحميل المحاكاة ثلاثية الأبعاد",
    poster: "ملصق محاكاة برمجية. يُحمَّل العرض ثلاثي الأبعاد عند الطلب حتى تبقى الهواتف سريعة.",
    scenariosTitle: "سيناريوهات المواقع البعيدة",
    scenarios: [
      { title: "التفتيش", body: "الروبوت يقترح جولة بصرية. ويراجع شخص اللقطات قبل تسجيل أي ملاحظة." },
      { title: "توجيه الطبق", body: "تُحسب زوايا التوجيه. الروبوت يقترح تصحيحاً. والإنسان يعتمد الحركة." },
      { title: "إرسال حسب الطقس", body: "الطقس الحي قد يؤجّل جولة مقترحة. ويبقى الإرسال بانتظار مشغّل مسمّى." },
      { title: "كشف الشذوذ", body: "كاميرا الجهاز تشير إلى تغيّر. والوحدة تسجّل الاقتراح والقرار والوقت." },
    ],
    consoleTitle: "سجل القرار · محاكاة",
    honest: "محاكاة برمجية، ونبحث عن شريك لتجربة عتاد.",
    pilot: "اطلب تجربة",
    auditLines: [
      "اقترح الروبوت تفتيش TX-14 بعد إشارة كاميرا.",
      "اعتمد الإنسان — سُجّل.",
      "اقترح الروبوت تصحيح الطبق 1.4° على DS-03.",
      "اعتمد الإنسان — سُجّل.",
    ],
  },
}

function useRoboticsCopy() {
  const { locale } = useLanguage()
  return copy[locale]
}

export function RoboticsBadge() {
  return (
    <span
      dir="ltr"
      className="inline-flex items-center rounded-full border border-amber-400/70 bg-amber-400/15 px-4 py-1.5 text-sm font-bold tracking-wide text-amber-200 font-arabic"
    >
      {ROBOTICS_BADGE}
    </span>
  )
}

export function RoboticsActions({ align = "start" }: { align?: "start" | "center" }) {
  const text = useRoboticsCopy()

  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center",
        align === "center" ? "items-center sm:justify-center" : "items-start",
      )}
    >
      <a href={ROBOTICS_3D_URL} target="_blank" rel="noopener" className="btn-primary">
        {text.open3d}
      </a>
      <a href={ROBOTICS_2D_URL} target="_blank" rel="noopener" className="btn-ghost">
        {text.open2d}
      </a>
    </div>
  )
}

export function RoboticsOps() {
  const text = useRoboticsCopy()

  return (
    <section id="robotics" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">{text.eyebrow}</p>
          <div className="mb-5">
            <RoboticsBadge />
          </div>
          <h2 className="text-pretty text-3xl font-bold tracking-tight sm:text-4xl">{text.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{text.description}</p>
          <div className="mt-8">
            <RoboticsActions />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function RoboticsEmbed() {
  const text = useRoboticsCopy()
  const { locale } = useLanguage()
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!loaded) return
    const timer = window.setTimeout(() => {
      const frame = document.getElementById("robotics-3d-frame") as HTMLIFrameElement | null
      if (!frame) setFailed(true)
    }, 8000)
    return () => window.clearTimeout(timer)
  }, [loaded])

  return (
    <div className="mt-8">
      <p className="mb-3 text-sm font-medium text-slate-800">
        {locale === "ar" ? "محاكاة · بيانات تجريبية" : locale === "fr" ? "Simulation · Données de démonstration" : "Simulation · Demo data"}
      </p>
      <div className="surface relative overflow-hidden rounded-3xl">
        {!loaded ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_50%_30%,rgba(34,211,238,0.12),transparent_50%)] px-6 py-16 text-center md:min-h-[480px]">
            <RoboticsBadge />
            <p className="max-w-md text-sm text-muted-foreground">{text.poster}</p>
            <button type="button" className="btn-primary" onClick={() => setLoaded(true)}>
              {text.loadDemo}
            </button>
          </div>
        ) : (
          <iframe
            id="robotics-3d-frame"
            src={`${ROBOTICS_3D_URL}?embed=1&lang=${locale}`}
            title={text.iframeTitle}
            allow="fullscreen; camera"
            loading="lazy"
            className="h-[min(75svh,640px)] min-h-[420px] w-full bg-white"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        <a href={ROBOTICS_3D_URL} target="_blank" rel="noopener" className="font-medium text-foreground underline underline-offset-4">
          {failed ? text.fallback : text.fallback}
        </a>
      </p>
    </div>
  )
}

export function RoboticsPage() {
  const text = useRoboticsCopy()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main id="content" className="relative overflow-hidden pb-24 pt-6">
        <NetworkField />
        <div className="site-shell relative z-10">
          <div className="mx-auto max-w-3xl pt-10 text-center">
            <p className="eyebrow">{text.eyebrow}</p>
            <div className="mt-4 flex justify-center">
              <RoboticsBadge />
            </div>
            <h1 className="display-title mt-5 text-4xl md:text-5xl">Robotics Ops</h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              The robot proposes. A human approves. Every action is logged.
            </p>
            <p className="mt-4 text-sm font-medium text-amber-200">{text.honest}</p>
            <div className="mt-8 flex justify-center">
              <RoboticsActions align="center" />
            </div>
          </div>

          <div className="relative mx-auto mt-10 h-48 max-w-4xl overflow-hidden rounded-3xl md:h-72">
            <img src="/images/robot-telecom-desert.webp" alt="Robot at a remote telecom site" className="h-full w-full object-cover brightness-110" />
          </div>

          <div className="mt-12">
            <FleetMap />
          </div>

          <RoboticsEmbed />

          <section className="mt-16">
            <h2 className="display-title text-3xl md:text-4xl">{text.scenariosTitle}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {text.scenarios.map((scenario) => (
                <article key={scenario.title} className="surface glow-card rounded-3xl p-6">
                  <h3 className="font-display text-xl">{scenario.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{scenario.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <LiveTerminal title={text.consoleTitle} note={text.honest} />
          </section>

          <section className="surface mt-8 rounded-3xl p-6 md:p-8">
            <p className="eyebrow">{text.consoleTitle}</p>
            <div className="mt-4">
              <TypingAudit lines={text.auditLines} />
            </div>
          </section>

          <section className="surface glow-card mt-16 rounded-[2rem] px-6 py-12 text-center">
            <p className="text-sm text-amber-200">{text.honest}</p>
            <h2 className="display-title mt-3 text-3xl md:text-4xl">{text.pilot}</h2>
            <Link href="/contact" className="btn-primary mt-6 inline-flex">
              {text.pilot}
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
