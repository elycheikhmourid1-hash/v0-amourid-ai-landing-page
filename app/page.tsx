import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ProductTabs } from "@/components/product-tabs"
import { CloseShop } from "@/components/close-shop"
import { TryDemo } from "@/components/try-demo"
import { MissionBuilder } from "@/components/mission-builder"
import { SahelBriefingDemo } from "@/components/sahel-briefing-demo"
import { HelpChoose } from "@/components/help-choose"
import { LatestSignals } from "@/components/latest-signals"
import { Footer } from "@/components/footer"
import { uiCopy } from "@/lib/ui-copy"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductTabs />
      <section className="section-pad section-sky">
        <div className="site-shell">
          <TryDemo copy={uiCopy.en} />
        </div>
      </section>
      <CloseShop />
      <MissionBuilder track="sahel" />
      <SahelBriefingDemo />
      <LatestSignals />
      <HelpChoose />
      <Footer />
    </main>
  )
}
