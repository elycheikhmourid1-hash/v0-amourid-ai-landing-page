"use client"

import { Component, useEffect, useRef, useState, type ReactNode } from "react"
import dynamic from "next/dynamic"
import { RobotPoster } from "@/components/alive/robot-poster"
import { canUseHeavyMotion, isLowEndDevice, prefersReducedMotion } from "@/lib/perf"

const HeroRobotScene = dynamic(() => import("@/components/alive/hero-robot-scene"), {
  ssr: false,
  loading: () => null,
})

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
  } catch {
    return false
  }
}

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}

export function HeroRobot() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const interact = useRef(0)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(true)
  const [use3d, setUse3d] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion() || isLowEndDevice() || !hasWebGL()) return
    const start = () => setUse3d(true)
    const idle = window.requestIdleCallback?.(start, { timeout: 900 })
    const fallback = window.setTimeout(start, 700)
    return () => {
      if (idle) window.cancelIdleCallback?.(idle)
      window.clearTimeout(fallback)
    }
  }, [])

  useEffect(() => {
    const node = wrapRef.current
    if (!node) return

    const onPointer = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect()
      pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.current.y = ((event.clientY - rect.top) / rect.height) * 2 - 1
    }

    const onTilt = (event: DeviceOrientationEvent) => {
      if (event.gamma == null || event.beta == null) return
      pointer.current.x = Math.max(-1, Math.min(1, event.gamma / 30))
      pointer.current.y = Math.max(-1, Math.min(1, (event.beta - 45) / 30))
    }

    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.15 })
    io.observe(node)
    window.addEventListener("pointermove", onPointer, { passive: true })
    window.addEventListener("deviceorientation", onTilt)
    return () => {
      io.disconnect()
      window.removeEventListener("pointermove", onPointer)
      window.removeEventListener("deviceorientation", onTilt)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      role="button"
      tabIndex={0}
      onClick={() => {
        interact.current += 1
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          interact.current += 1
        }
      }}
      className="relative mx-auto block aspect-[3/4] w-full max-w-none cursor-pointer overflow-hidden rounded-[1.4rem] border border-white/10 bg-[radial-gradient(circle_at_50%_28%,rgba(168,85,247,0.22),transparent_58%),#0b0912] text-left lg:aspect-[4/5] lg:max-w-[440px] lg:rounded-[2rem]"
      aria-label="AICore android. Tap to wave."
    >
      <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}>
        <RobotPoster />
      </div>
      {use3d ? (
        <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
          <SceneBoundary
            onError={() => {
              setUse3d(false)
              setReady(false)
            }}
          >
            <HeroRobotScene pointer={pointer} interact={interact} active={active && canUseHeavyMotion()} />
          </SceneBoundary>
          <ReadyProbe onReady={() => setReady(true)} />
        </div>
      ) : null}
    </div>
  )
}

function ReadyProbe({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    const id = window.setTimeout(onReady, 180)
    return () => window.clearTimeout(id)
  }, [onReady])
  return null
}
