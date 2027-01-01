"use client"

import { useEffect, useRef } from "react"
import { canUseHeavyMotion, prefersReducedMotion } from "@/lib/perf"

const SITES = [
  { x: 0.18, y: 0.32, label: "TX-14" },
  { x: 0.38, y: 0.58, label: "EN-07" },
  { x: 0.62, y: 0.28, label: "MW-22" },
  { x: 0.78, y: 0.62, label: "DS-03" },
  { x: 0.5, y: 0.74, label: "PV-11" },
]

export function FleetMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduce = prefersReducedMotion()
    const heavy = canUseHeavyMotion()
    let raf = 0
    let running = true
    let visible = true
    const robots = SITES.map((site, i) => ({
      ...site,
      px: site.x,
      py: site.y,
      phase: i * 1.3,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, heavy ? 1.5 : 1)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      if (!running) return
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)

      ctx.fillStyle = "rgba(12, 10, 20, 0.2)"
      ctx.fillRect(0, 0, width, height)

      ctx.strokeStyle = "rgba(168, 85, 247, 0.12)"
      ctx.lineWidth = 1
      for (let x = 0; x < width; x += 36) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 0; y < height; y += 36) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      ctx.strokeStyle = "rgba(34, 211, 238, 0.18)"
      ctx.beginPath()
      SITES.forEach((site, i) => {
        const x = site.x * width
        const y = site.y * height
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.stroke()

      const t = time / 1000
      robots.forEach((robot, i) => {
        if (!reduce) {
          robot.px = robot.x + Math.cos(t * 0.35 + robot.phase) * 0.035
          robot.py = robot.y + Math.sin(t * 0.42 + robot.phase) * 0.03
        }
        const x = robot.px * width
        const y = robot.py * height
        const pulse = reduce ? 0.5 : (Math.sin(t * 2 + i) + 1) / 2

        ctx.fillStyle = `rgba(34, 211, 238, ${0.15 + pulse * 0.35})`
        ctx.beginPath()
        ctx.arc(robot.x * width, robot.y * height, 16 + pulse * 8, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = "#c4b5fd"
        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = "#22d3ee"
        ctx.beginPath()
        ctx.arc(x + 7, y - 6, 2.2, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = "rgba(255,255,255,0.7)"
        ctx.font = "11px ui-monospace, monospace"
        ctx.fillText(robot.label, robot.x * width + 12, robot.y * height - 12)
      })

      if (!reduce && visible) raf = requestAnimationFrame(draw)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reduce) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(draw)
      }
    })

    resize()
    raf = requestAnimationFrame(draw)
    io.observe(canvas)
    window.addEventListener("resize", resize)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <div className="surface relative overflow-hidden rounded-3xl">
      <canvas ref={canvasRef} className="h-[280px] w-full md:h-[380px]" aria-hidden="true" />
      <p className="sr-only">Stylized map of remote telecom and energy sites with a simulated robot fleet.</p>
    </div>
  )
}
