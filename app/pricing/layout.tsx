import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Listed offers: free Sahel digest, Mauritania briefs, Sahel Team and Enterprise. The AI customer assistant is a secondary $190 setup.",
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
