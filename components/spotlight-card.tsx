"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { prefersReducedMotion } from "@/lib/perf"

export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const onTilt = (event: DeviceOrientationEvent) => {
      const node = ref.current
      if (!node || event.gamma == null || event.beta == null) return
      const ry = Math.max(-8, Math.min(8, event.gamma / 4))
      const rx = Math.max(-8, Math.min(8, (event.beta - 45) / 6))
      node.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`
    }
    window.addEventListener("deviceorientation", onTilt)
    return () => window.removeEventListener("deviceorientation", onTilt)
  }, [])

  return (
    <div
      ref={ref}
      className={`spotlight-card ${className}`}
      onPointerMove={(event) => {
        if (prefersReducedMotion()) return
        const node = ref.current
        if (!node) return
        const rect = node.getBoundingClientRect()
        node.style.setProperty("--sx", `${event.clientX - rect.left}px`)
        node.style.setProperty("--sy", `${event.clientY - rect.top}px`)
        const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -6
        const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 6
        node.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = ""
      }}
    >
      {children}
    </div>
  )
}
