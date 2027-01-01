import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Inspection demo",
  description: "Sample-image inspection by default. Camera use is opt-in. Images are processed in memory and never stored.",
  alternates: { canonical: "https://aicoredigital.com/inspect" },
}

export default function InspectLayout({ children }: { children: React.ReactNode }) {
  return children
}
