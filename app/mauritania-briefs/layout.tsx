import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mauritania Market-Entry Briefs | AICore Digital LLC",
  description:
    "Fixed-price market-entry research briefs on Mauritania for foreign private companies: market size, named private buyers and importers, regulation, and risks. Private-sector research only.",
  alternates: {
    canonical: "https://aicoredigital.com/mauritania-briefs",
    languages: {
      en: "https://aicoredigital.com/mauritania-briefs?lang=en",
      fr: "https://aicoredigital.com/mauritania-briefs?lang=fr",
      ar: "https://aicoredigital.com/mauritania-briefs?lang=ar",
    },
  },
  openGraph: {
    title: "Mauritania Market-Entry Briefs | AICore Digital LLC",
    description:
      "Mauritania is opening. Know who buys before you land. Fixed-price private-sector research briefs ($500 / $1,500 / $2,500) delivered in 5–15 business days.",
    url: "https://aicoredigital.com/mauritania-briefs",
    siteName: "AICore Digital LLC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mauritania Market-Entry Briefs | AICore Digital LLC",
    description:
      "Fixed-price market-entry briefs on Mauritania for foreign private companies. Snapshot $500 · Standard $1,500 · Premium $2,500.",
  },
}

export default function MauritaniaBriefsLayout({ children }: { children: React.ReactNode }) {
  return children
}
