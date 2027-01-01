import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MissionBuilder } from "@/components/mission-builder"
import { AuditPanel } from "@/components/audit-panel"

export default function MissionPage() {
  return (
    <main>
      <Navbar />
      <MissionBuilder track="sahel" />
      <AuditPanel />
      <Footer />
    </main>
  )
}
