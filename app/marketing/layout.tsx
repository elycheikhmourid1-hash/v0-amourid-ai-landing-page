import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Marketing Automation | AICore Digital",
  description:
    "AICore Digital builds supervised marketing engines: find the right accounts, send a personal message, book the meeting, and log the result. Architecture in Virginia.",
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return children
}
