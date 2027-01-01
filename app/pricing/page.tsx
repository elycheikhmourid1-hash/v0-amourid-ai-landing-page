"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SceneImage } from "@/components/scene-image"
import { CHECKOUT_URL } from "@/components/checkout-offer"
import { CARE_MAILTO } from "@/lib/home-copy"
import { useLanguage } from "@/lib/i18n"
import { uiCopy } from "@/lib/ui-copy"
import Link from "next/link"

export default function PricingPage() {
  const { locale } = useLanguage()
  const copy = uiCopy[locale]
  return (
    <main>
      <Navbar />
      <section className="section-pad pt-8">
        <div className="site-shell">
          <p className="eyebrow">{copy.footer.pricing}</p>
          <h1 className="display-title mt-3 text-4xl md:text-5xl">{copy.pricingTitle}</h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">{copy.pricingBody}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="surface overflow-hidden rounded-3xl">
              <div className="relative h-48">
                <SceneImage name="phone" sizes="(max-width: 768px) 100vw, 520px" />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-semibold">AI customer assistant</h2>
                <p className="mt-2 text-4xl font-semibold">$190</p>
                <p className="mt-2 text-sm text-muted-foreground">One-time setup.</p>
                <a href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
                  Pay $190
                </a>
                <a href={CARE_MAILTO} className="mt-4 block text-sm text-muted-foreground">
                  {copy.care}
                </a>
              </div>
            </article>
            <article className="surface rounded-3xl p-6">
              <h2 className="text-2xl font-semibold">{copy.custom}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Scoped after a written conversation. No public price is listed for custom work.
              </p>
              <Link href="/contact" className="btn-ghost mt-6">
                {copy.contactUs}
              </Link>
            </article>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
