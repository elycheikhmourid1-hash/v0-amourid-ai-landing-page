import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mauritania & West Africa Readiness Briefings | AICore Digital LLC",
  description:
    "Fixed-fee, private-sector market and industrial corridor readiness briefings for Mauritania and West Africa. Written US LLC contract, zero upfront fee, full FCPA compliance.",
}

export default function BriefingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
