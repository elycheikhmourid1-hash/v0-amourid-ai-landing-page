"use client"

import { useEffect, useState } from "react"
import { LeadFormDialog } from "@/components/lead-form-dialog"

export function FloatingCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 transition-all duration-300 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <LeadFormDialog>
        <button type="button" className="btn-primary min-h-11 px-5 text-sm shadow-lg">
          Book a call
        </button>
      </LeadFormDialog>
    </div>
  )
}
