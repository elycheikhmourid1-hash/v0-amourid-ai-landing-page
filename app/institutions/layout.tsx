import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Institutions",
  description: "Sovereign, supervised AI and robotics demonstrations for institutions. Separate from private-sector research.",
  alternates: {
    canonical: "https://aicoredigital.com/institutions",
    languages: {
      en: "https://aicoredigital.com/institutions?lang=en",
      fr: "https://aicoredigital.com/institutions?lang=fr",
      ar: "https://aicoredigital.com/institutions?lang=ar",
    },
  },
}

export default function InstitutionsLayout({ children }: { children: React.ReactNode }) {
  return children
}
