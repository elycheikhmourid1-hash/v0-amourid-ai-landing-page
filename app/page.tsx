import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { HomeSections } from "@/components/home-sections"
import { Footer } from "@/components/footer"
import { FloatingCta } from "@/components/floating-cta"
import { homeCopy } from "@/lib/home-copy"

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeCopy.en.faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
}

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Navbar />
      <Hero />
      <HomeSections />
      <Footer />
      <FloatingCta />
    </main>
  )
}
