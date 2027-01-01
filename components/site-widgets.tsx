"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

const Concierge = dynamic(() => import("@/components/concierge").then((mod) => mod.Concierge), { ssr: false })
const RobotGuide = dynamic(() => import("@/components/robot-guide").then((mod) => mod.RobotGuide), { ssr: false })
const AgentReady = dynamic(() => import("@/components/agent-ready").then((mod) => mod.AgentReady), { ssr: false })

export function SiteWidgets() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 1200)
    return () => window.clearTimeout(id)
  }, [])
  if (!ready) return null
  return (
    <>
      <AgentReady />
      <RobotGuide />
      <Concierge />
    </>
  )
}
