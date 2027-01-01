"use client"

import dynamic from "next/dynamic"

const WebGpuField = dynamic(() => import("@/components/webgpu-field").then((mod) => mod.WebGpuField), { ssr: false })

export function HomeEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <WebGpuField />
    </div>
  )
}
