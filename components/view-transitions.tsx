"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { prefersReducedMotion } from "@/lib/perf"

export function ViewTransitions() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (prefersReducedMotion()) return
      const link = (event.target as HTMLElement | null)?.closest("a")
      if (!link || link.target === "_blank" || event.metaKey || event.ctrlKey) return
      const href = link.getAttribute("href")
      if (!href || !href.startsWith("/") || href.startsWith("//")) return
      const doc = document as Document & { startViewTransition?: (cb: () => void) => void }
      if (!doc.startViewTransition) return
      event.preventDefault()
      doc.startViewTransition(() => {
        router.push(href)
      })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [router, pathname])

  return null
}
