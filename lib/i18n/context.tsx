"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { type Locale, defaultLocale, isRtl } from "./config"
import { type TranslationKey, getTranslation } from "./translations"

type LanguageContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: TranslationKey) => string
  isRtl: boolean
  dir: "ltr" | "rtl"
}

const LanguageContext = createContext<LanguageContextType | null>(null)

const STORAGE_KEY = "aicore-locale"

export function LanguageProvider({ children, initialLocale = defaultLocale }: { children: ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)
  const [mounted, setMounted] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const fromUrl = params.get("lang") as Locale | null
    if (fromUrl && ["en", "ar", "fr"].includes(fromUrl) && fromUrl !== locale) {
      setLocaleState(fromUrl)
    }
    setMounted(true)
  }, [locale])

  // Update document direction and lang when locale changes
  useEffect(() => {
    if (!mounted) return
    const rtl = isRtl(locale)
    document.documentElement.setAttribute("dir", rtl ? "rtl" : "ltr")
    document.documentElement.setAttribute("lang", locale)
  }, [locale, mounted])

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem(STORAGE_KEY, newLocale)
    document.cookie = `aicore-locale=${newLocale}; path=/; max-age=31536000; samesite=lax`
    const url = new URL(window.location.href)
    url.searchParams.set("lang", newLocale)
    window.history.replaceState({}, "", url)
  }, [])

  const t = useCallback(
    (key: TranslationKey) => getTranslation(locale, key),
    [locale]
  )

  const rtl = isRtl(locale)

  // Prevent hydration mismatch by rendering with default locale until mounted
  const value: LanguageContextType = {
    locale,
    setLocale,
    t,
    isRtl: rtl,
    dir: rtl ? "rtl" : "ltr",
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

export function useTranslation() {
  const { t, locale, isRtl, dir } = useLanguage()
  return { t, locale, isRtl, dir }
}
