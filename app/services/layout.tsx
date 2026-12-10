import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services | AICore Digital",
  description:
    "Three offers from AICore Digital LLC: a 90-day Instruction Desk pilot, supervised document and workflow automation, and written briefings. Scope and timeline. No prices listed.",
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}
