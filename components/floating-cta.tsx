"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"
import { LeadFormDialog } from "@/components/lead-form-dialog"
import { useLanguage } from "@/lib/i18n"
import { floatCopy, pickLocale } from "@/lib/copy/site"

export function FloatingCta() {
  const [visible, setVisible] = useState(false)
  const { locale } = useLanguage()
  const text = pickLocale(locale, floatCopy)

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={`fixed bottom-6 end-6 z-50 transition-all duration-300 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <LeadFormDialog>
        <Button
          size="lg"
          className="gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 hover:bg-accent/90"
        >
          <Sparkles className="h-4 w-4" />
          <span className="hidden sm:inline">{text.long}</span>
          <span className="sm:hidden">{text.short}</span>
        </Button>
      </LeadFormDialog>
    </div>
  )
}
