import { COMPANY } from "@/lib/copy/site"

export type QuoteRequest = {
  name: string
  email: string
  organisation: string
  organisationType: string
  country: string
  budgetRange: string
  message: string
  locale: string
}

function summary(quote: QuoteRequest): string {
  return [
    `Name: ${quote.name}`,
    `Work email: ${quote.email}`,
    `Organisation: ${quote.organisation}`,
    `Organisation type: ${quote.organisationType}`,
    `Country: ${quote.country}`,
    `Estimated budget range: ${quote.budgetRange}`,
    `Language: ${quote.locale}`,
    "",
    quote.message,
    "",
    "Sent from aicoredigital.com",
  ].join("\n")
}

export function buildQuoteMailto(quote: QuoteRequest): string {
  const subject =
    quote.locale === "fr"
      ? `Demande de devis — ${quote.organisation}`
      : quote.locale === "ar"
        ? `طلب عرض سعر — ${quote.organisation}`
        : `Quote request — ${quote.organisation}`
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary(quote))}`
}

export function buildQuoteWhatsApp(quote: QuoteRequest): string {
  const phone = COMPANY.phoneTel.replace(/\D/g, "")
  return `https://wa.me/${phone}?text=${encodeURIComponent(summary(quote))}`
}
