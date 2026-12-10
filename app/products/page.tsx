import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SolutionsView } from "@/components/solutions-view"

export const metadata: Metadata = {
  title: "Solutions | AICore Digital",
  description:
    "Portfolio of supervised demos from AICore Digital LLC: Instruction Desk, Marchés Monitor, Tadqiq, and Robotics Ops. Sample engagements are illustrative, not client work.",
}

export default function ProductsPage() {
  return (
    <main>
      <Navbar />
      <SolutionsView />
      <Footer />
    </main>
  )
}
