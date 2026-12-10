import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SmartContact } from "@/components/smart-contact"

export const metadata: Metadata = {
  title: "Request a quote | AICore Digital",
  description:
    "Request a quote from AICore Digital LLC for supervised automation or a case-instruction tool. A person reads every request.",
}

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <SmartContact />
      <Footer />
    </main>
  )
}
