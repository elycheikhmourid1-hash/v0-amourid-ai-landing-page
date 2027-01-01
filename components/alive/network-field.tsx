"use client"

import { useEffect, useRef } from "react"
import { canUseHeavyMotion, prefersReducedMotion } from "@/lib/perf"

type Node = { x: number; y: number; vx: number; vy: number }
type Pulse = { a: number; b: number; t: number; speed: number }

export function NetworkField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    const reduce = prefersReducedMotion()
    const heavy = canUseHeavyMotion()
    let raf = 0
    let running = true
    let visible = true
    const nodes: Node[] = []
    const pulses: Pulse[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, heavy ? 1.5 : 1)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const seed = () => {
      nodes.length = 0
      const { width, height } = canvas.getBoundingClientRect()
      const count = heavy ? (width < 768 ? 22 : 42) : 14
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (heavy ? 0.28 : 0.08),
          vy: (Math.random() - 0.5) * (heavy ? 0.28 : 0.08),
        })
      }
    }

    const draw = () => {
      if (!running) return
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)

      if (!reduce && visible) {
        for (const node of nodes) {
          node.x += node.vx
          node.y += node.vy
          if (node.x < 0 || node.x > width) node.vx *= -1
          if (node.y < 0 || node.y > height) node.vy *= -1
        }
      }

      const maxDist = width < 768 ? 110 : 150
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.hypot(dx, dy)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.28
            ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
            if (heavy && !reduce && pulses.length < 10 && Math.random() < 0.002) {
              pulses.push({ a: i, b: j, t: 0, speed: 0.012 + Math.random() * 0.02 })
            }
          }
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i]
        pulse.t += pulse.speed
        const a = nodes[pulse.a]
        const b = nodes[pulse.b]
        if (!a || !b || pulse.t >= 1) {
          pulses.splice(i, 1)
          continue
        }
        const x = a.x + (b.x - a.x) * pulse.t
        const y = a.y + (b.y - a.y) * pulse.t
        ctx.fillStyle = "rgba(34, 211, 238, 0.9)"
        ctx.beginPath()
        ctx.arc(x, y, 2.1, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const node of nodes) {
        ctx.fillStyle = "rgba(196, 181, 253, 0.85)"
        ctx.beginPath()
        ctx.arc(node.x, node.y, 1.6, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduce && visible) raf = requestAnimationFrame(draw)
    }

    const onVis = () => {
      visible = document.visibilityState === "visible"
      if (visible && !reduce) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(draw)
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && document.visibilityState === "visible"
        if (visible && !reduce) {
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(draw)
        }
      },
      { threshold: 0.05 },
    )

    resize()
    seed()
    draw()
    io.observe(canvas)
    window.addEventListener("resize", resize)
    document.addEventListener("visibilitychange", onVis)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  )
}
