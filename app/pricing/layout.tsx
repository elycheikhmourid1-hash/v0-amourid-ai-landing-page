import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Support bot setup is $190. Optional care is $49/month. Custom projects start with a conversation.",
  alternates: {
    canonical: "https://aicoredigital.com/pricing",
    languages: {
      en: "https://aicoredigital.com/pricing?lang=en",
      fr: "https://aicoredigital.com/pricing?lang=fr",
      ar: "https://aicoredigital.com/pricing?lang=ar",
    },
  },
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children
}
