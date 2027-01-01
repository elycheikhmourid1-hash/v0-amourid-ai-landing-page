import type { Locale } from "@/lib/i18n/config"

export function withLang(href: string, locale: Locale) {
  if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) return href
  const url = new URL(href, "https://aicoredigital.com")
  url.searchParams.set("lang", locale)
  if (href.startsWith("http")) return url.toString()
  return `${url.pathname}${url.search}${url.hash}`
}

export function previewUrl(site: string, locale: Locale) {
  const url = new URL("https://chatbot-preview.apps.grok.bot/")
  if (site.trim()) url.searchParams.set("site", site.trim())
  url.searchParams.set("lang", locale)
  return url.toString()
}

export function whatsappUrl(locale: Locale) {
  const text =
    locale === "ar"
      ? "مرحباً، أود مناقشة مشروع مع AICore Digital."
      : locale === "fr"
        ? "Bonjour, je souhaite parler d’un projet avec AICore Digital."
        : "Hello, I would like to discuss a project with AICore Digital."
  return `https://wa.me/18044853384?text=${encodeURIComponent(text)}`
}
