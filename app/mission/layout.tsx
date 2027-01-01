import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Build your mission",
  description: "Assemble an illustrative supervised mission. A person still decides. Checkout stays on Stripe.",
  alternates: {
    canonical: "https://aicoredigital.com/mission",
    languages: {
      en: "https://aicoredigital.com/mission?lang=en",
      fr: "https://aicoredigital.com/mission?lang=fr",
      ar: "https://aicoredigital.com/mission?lang=ar",
    },
  },
}

export default function MissionLayout({ children }: { children: React.ReactNode }) {
  return children
}
