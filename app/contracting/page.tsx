import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContractingView } from "@/components/contracting-view"

export const metadata: Metadata = {
  title: "Government and Contracting | AICore Digital",
  description:
    "AICore Digital LLC capabilities for companies and public institutions: supervised automation, human-in-the-loop review, processor-only handling, client-named hosting, and a deletion certificate. Henrico, Virginia.",
}

export default function ContractingPage() {
  return (
    <main>
      <Navbar />
      <ContractingView />
      <Footer />
    </main>
  )
}
