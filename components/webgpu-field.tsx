"use client"

import { useEffect, useRef } from "react"
import { canUseHeavyMotion, prefersReducedMotion } from "@/lib/perf"

export function WebGpuField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || prefersReducedMotion() || !canUseHeavyMotion()) return
    let disposed = false
    let frame = 0

    async function start() {
      const nav = navigator as Navigator & { gpu?: unknown }
      if (nav.gpu) {
        try {
          const THREE = await import("three/webgpu")
          const renderer = new THREE.WebGPURenderer({ canvas, antialias: false, alpha: true })
          await renderer.init()
          if (disposed) {
            renderer.dispose()
            return
          }
          const scene = new THREE.Scene()
          const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 20)
          camera.position.z = 4
          const count = 180
          const positions = new Float32Array(count * 3)
          for (let i = 0; i < count; i += 1) {
            positions[i * 3] = (Math.random() - 0.5) * 8
            positions[i * 3 + 1] = (Math.random() - 0.5) * 5
            positions[i * 3 + 2] = (Math.random() - 0.5) * 3
          }
          const geometry = new THREE.BufferGeometry()
          geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
          const material = new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.035, transparent: true, opacity: 0.7 })
          const points = new THREE.Points(geometry, material)
          scene.add(points)
          const resize = () => {
            const { width, height } = canvas!.getBoundingClientRect()
            renderer.setSize(width, height, false)
            camera.aspect = width / Math.max(1, height)
            camera.updateProjectionMatrix()
          }
          resize()
          const tick = () => {
            if (disposed) return
            points.rotation.y += 0.0008
            renderer.render(scene, camera)
            frame = requestAnimationFrame(tick)
          }
          tick()
          window.addEventListener("resize", resize)
          return () => window.removeEventListener("resize", resize)
        } catch {
          // Fall through to WebGL points.
        }
      }

      const THREE = await import("three")
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 20)
      camera.position.z = 4
      const geometry = new THREE.BufferGeometry()
      const positions = new Float32Array(120 * 3)
      for (let i = 0; i < 120; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 8
        positions[i * 3 + 1] = (Math.random() - 0.5) * 5
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
      const points = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xc084fc, size: 0.03 }))
      scene.add(points)
      const resize = () => {
        const { width, height } = canvas!.getBoundingClientRect()
        renderer.setSize(width, height, false)
        camera.aspect = width / Math.max(1, height)
        camera.updateProjectionMatrix()
      }
      resize()
      const tick = () => {
        if (disposed) return
        points.rotation.y += 0.0008
        renderer.render(scene, camera)
        frame = requestAnimationFrame(tick)
      }
      tick()
    }

    void start()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full opacity-70" aria-hidden="true" />
}
