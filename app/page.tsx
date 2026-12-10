import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { FounderMessage } from "@/components/founder-message"
import { Services } from "@/components/services"
import { HowWeWork } from "@/components/how-we-work"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { FloatingCta } from "@/components/floating-cta"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FounderMessage />
      <Services />
      <HowWeWork />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingCta />
    </main>
  )
}
