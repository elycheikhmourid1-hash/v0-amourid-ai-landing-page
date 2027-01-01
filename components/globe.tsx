"use client"

import { useEffect, useRef } from "react"
import { prefersReducedMotion } from "@/lib/perf"

const points = [
  { lat: 18.07, lon: -15.96, label: "Nouakchott" },
  { lat: 14.72, lon: -17.47, label: "Dakar" },
  { lat: 12.64, lon: -8.0, label: "Bamako" },
  { lat: 9.54, lon: -13.68, label: "Conakry" },
  { lat: 5.36, lon: -4.01, label: "Abidjan" },
  { lat: 37.54, lon: -77.43, label: "Virginia" },
]

function project(lat: number, lon: number, rot: number, radius: number, cx: number, cy: number) {
  const phi = (lat * Math.PI) / 180
  const lambda = ((lon + rot) * Math.PI) / 180
  const x = Math.cos(phi) * Math.sin(lambda)
  const y = Math.sin(phi)
  const z = Math.cos(phi) * Math.cos(lambda)
  return { x: cx + x * radius, y: cy - y * radius, z }
}

export function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rot = useRef(20)
  const drag = useRef<{ x: number; rot: number } | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    let frame = 0
    let raf = 0
    const reduce = prefersReducedMotion()

    const draw = () => {
      const size = canvas.clientWidth
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = size * dpr
      canvas.height = size * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)
      const cx = size / 2
      const cy = size / 2
      const radius = size * 0.38
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 1.15)
      glow.addColorStop(0, "rgba(34,211,238,0.16)")
      glow.addColorStop(1, "rgba(168,85,247,0)")
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "rgba(255,255,255,0.16)"
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.stroke()

      for (const point of points) {
        const p = project(point.lat, point.lon, rot.current, radius, cx, cy)
        if (p.z < 0) continue
        ctx.fillStyle = point.label === "Virginia" ? "#e879f9" : "#67e8f9"
        ctx.beginPath()
        ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduce && !drag.current) rot.current += 0.12
      frame += 1
      raf = window.requestAnimationFrame(draw)
    }
    raf = window.requestAnimationFrame(draw)
    return () => window.cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="mx-auto aspect-square w-full max-w-[320px] touch-none"
      aria-label="Globe showing West Africa and Virginia"
      onPointerDown={(event) => {
        drag.current = { x: event.clientX, rot: rot.current }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        if (!drag.current) return
        rot.current = drag.current.rot + (event.clientX - drag.current.x) * 0.4
      }}
      onPointerUp={() => {
        drag.current = null
      }}
    />
  )
}
