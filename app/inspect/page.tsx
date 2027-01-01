import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { InspectDesk } from "@/components/inspect-desk"
import { AuditPanel } from "@/components/audit-panel"

export default function InspectPage() {
  return (
    <main>
      <Navbar />
      <InspectDesk track="sahel" />
      <AuditPanel />
      <Footer />
    </main>
  )
}
