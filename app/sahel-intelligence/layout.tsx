import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sahel Intelligence — West Africa Market Intelligence | AICore Digital LLC",
  description:
    "AI-monitored weekly market intelligence covering Mauritania, Senegal, Mali, Guinea, and Côte d'Ivoire for foreign private companies in mining, energy, construction, telecom, and agri-food.",
  alternates: {
    canonical: "https://aicoredigital.com/sahel-intelligence",
    languages: {
      en: "https://aicoredigital.com/sahel-intelligence?lang=en",
      fr: "https://aicoredigital.com/sahel-intelligence?lang=fr",
      ar: "https://aicoredigital.com/sahel-intelligence?lang=ar",
    },
  },
  openGraph: {
    title: "Sahel Intelligence — West Africa moves fast. Know first.",
    description:
      "Weekly sourced market intelligence across Mauritania, Senegal, Mali, Guinea, and Côte d'Ivoire. Free digest, Team $299/mo, Enterprise $1,500/mo.",
    url: "https://aicoredigital.com/sahel-intelligence",
    siteName: "AICore Digital LLC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahel Intelligence | AICore Digital LLC",
    description:
      "AI-monitored West Africa market intelligence for foreign private suppliers across 5 countries.",
  },
}

export default function SahelIntelligenceLayout({ children }: { children: React.ReactNode }) {
  return children
}
