"use client"

import { useEffect, useState } from "react"
import { prefersReducedMotion } from "@/lib/perf"

const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

export function ScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const [shown, setShown] = useState(text)

  useEffect(() => {
    if (prefersReducedMotion() || /[^\u0000-\u007f]/.test(text)) {
      setShown(text)
      return
    }
    let frame = 0
    const id = window.setInterval(() => {
      frame += 1
      setShown(
        text
          .split("")
          .map((char, index) => {
            if (char === " " || index < frame / 2) return char
            return glyphs[Math.floor(Math.random() * glyphs.length)]
          })
          .join(""),
      )
      if (frame > text.length * 2) {
        setShown(text)
        window.clearInterval(id)
      }
    }, 28)
    return () => window.clearInterval(id)
  }, [text])

  return <span className={className}>{shown}</span>
}
