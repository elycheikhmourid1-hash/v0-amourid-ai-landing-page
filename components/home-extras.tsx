"use client"

import dynamic from "next/dynamic"
import { Globe } from "@/components/globe"
import { LiveTerminal } from "@/components/live-terminal"
import { RoiCalculator } from "@/components/roi-calculator"
import { TryDemo } from "@/components/try-demo"
import { SceneImage } from "@/components/scene-image"
import { useLanguage } from "@/lib/i18n"
import { uiCopy } from "@/lib/ui-copy"

const RobotAr = dynamic(() => import("@/components/robot-ar").then((mod) => mod.RobotAr), { ssr: false })
const HomeEffects = dynamic(() => import("@/components/home-effects").then((mod) => mod.HomeEffects), { ssr: false })

export function HomeExtras() {
  const { locale } = useLanguage()
  const copy = uiCopy[locale]
  const roi = {
    ...copy,
    roiTitle: locale === "ar" ? "تقدير توضيحي." : locale === "fr" ? "Estimation illustrative." : "Illustrative estimate.",
    roiNote:
      locale === "ar"
        ? "تقدير توضيحي فقط. ليس عرض سعر."
        : locale === "fr"
          ? "Estimation illustrative seulement. Ce n’est pas un devis."
          : "Illustrative estimate only. Not a quote.",
  }

  return (
    <>
      <HomeEffects />
      <section data-light="demo" data-guide="demo" className="section-pad pt-0">
        <div className="site-shell grid gap-6 lg:grid-cols-2">
          <TryDemo copy={copy} />
          <div className="surface rounded-3xl p-6">
            <p className="eyebrow">AR</p>
            <h2 className="display-title mt-3 text-3xl">See the robot in your room.</h2>
            <p className="mt-3 text-sm text-muted-foreground">The model loads only when you ask for it.</p>
            <div className="mt-5">
              <RobotAr />
            </div>
          </div>
        </div>
      </section>

      <section data-light="robotics" className="section-pad pt-0">
        <div className="site-shell grid gap-6 lg:grid-cols-2">
          <LiveTerminal title={copy.terminalTitle} note={copy.terminalNote} />
          <div className="relative min-h-[240px] overflow-hidden rounded-3xl">
            <SceneImage name="control" sizes="(max-width: 1024px) 100vw, 520px" />
          </div>
        </div>
      </section>

      <section data-light="roi" className="section-pad pt-0">
        <div className="site-shell">
          <RoiCalculator copy={roi} />
        </div>
      </section>

      <section data-light="globe" data-guide="globe" className="section-pad pt-0">
        <div className="site-shell grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Coverage</p>
            <h2 className="display-title mt-3 text-3xl">{copy.globeTitle}</h2>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">{copy.globeBody}</p>
          </div>
          <Globe />
        </div>
      </section>
    </>
  )
}
