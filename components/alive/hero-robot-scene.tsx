"use client"

import { useMemo, useRef, type MutableRefObject } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { canUseHeavyMotion } from "@/lib/perf"

type Pointer = { x: number; y: number }

function GlowEye({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.085, 20, 20]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3.2} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.22} />
      </mesh>
    </group>
  )
}

function RobotModel({ pointer, animate }: { pointer: MutableRefObject<Pointer>; animate: boolean }) {
  const root = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const chest = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (root.current && animate) {
      root.current.position.y = -0.42 + Math.sin(t * 1.15) * 0.06
      root.current.rotation.y = Math.sin(t * 0.35) * 0.1
    }
    if (chest.current && animate) {
      const breath = 1 + Math.sin(t * 1.7) * 0.03
      chest.current.scale.set(1, breath, 1)
    }
    if (head.current) {
      const targetY = pointer.current.x * 0.5
      const targetX = -pointer.current.y * 0.28
      head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, targetY, 0.08)
      head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, targetX, 0.08)
    }
  })

  const body = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#3b3354", metalness: 0.42, roughness: 0.38 }),
    [],
  )
  const dark = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#221c33", metalness: 0.5, roughness: 0.34 }),
    [],
  )
  const accent = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#a855f7",
        emissive: "#a855f7",
        emissiveIntensity: 0.85,
        metalness: 0.3,
        roughness: 0.28,
      }),
    [],
  )

  return (
    <group ref={root} position={[0, -0.42, 0]} scale={0.92}>
      <mesh ref={chest} position={[0, 0.22, 0]} material={body}>
        <capsuleGeometry args={[0.4, 0.48, 8, 20]} />
      </mesh>
      <mesh position={[0, 0.34, 0.36]} material={accent}>
        <boxGeometry args={[0.36, 0.07, 0.04]} />
      </mesh>
      <mesh position={[0, 0.18, 0.36]}>
        <boxGeometry args={[0.2, 0.045, 0.03]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0.62, 0]} material={dark}>
        <cylinderGeometry args={[0.1, 0.12, 0.12, 16]} />
      </mesh>

      <group ref={head} position={[0, 0.98, 0]}>
        <mesh material={body}>
          <sphereGeometry args={[0.33, 28, 28]} />
        </mesh>
        <mesh position={[0, 0.01, 0.26]}>
          <boxGeometry args={[0.44, 0.18, 0.08]} />
          <meshStandardMaterial color="#14101f" metalness={0.45} roughness={0.28} />
        </mesh>
        <GlowEye position={[-0.11, 0.02, 0.32]} color="#22d3ee" />
        <GlowEye position={[0.11, 0.02, 0.32]} color="#e879f9" />
        <mesh position={[0, 0.38, 0]} material={accent}>
          <cylinderGeometry args={[0.022, 0.022, 0.2, 10]} />
        </mesh>
        <mesh position={[0, 0.51, 0]}>
          <sphereGeometry args={[0.05, 14, 14]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.6} toneMapped={false} />
        </mesh>
      </group>

      <mesh position={[-0.56, 0.22, 0]} rotation={[0, 0, 0.28]} material={dark}>
        <capsuleGeometry args={[0.095, 0.4, 6, 12]} />
      </mesh>
      <mesh position={[0.56, 0.22, 0]} rotation={[0, 0, -0.28]} material={dark}>
        <capsuleGeometry args={[0.095, 0.4, 6, 12]} />
      </mesh>
      <mesh position={[-0.18, -0.52, 0]} material={dark}>
        <capsuleGeometry args={[0.1, 0.34, 6, 12]} />
      </mesh>
      <mesh position={[0.18, -0.52, 0]} material={dark}>
        <capsuleGeometry args={[0.1, 0.34, 6, 12]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.78, 0]}>
        <circleGeometry args={[0.7, 32]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.16} />
      </mesh>
    </group>
  )
}

export default function HeroRobotScene({
  pointer,
  active,
}: {
  pointer: MutableRefObject<Pointer>
  active: boolean
}) {
  const heavy = typeof window !== "undefined" ? canUseHeavyMotion() : false
  const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, heavy ? 1.6 : 1.2) : 1

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.15, 4.7], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: heavy ? "high-performance" : "low-power" }}
      style={{ width: "100%", height: "100%" }}
    >
      <hemisphereLight args={["#f5f3ff", "#1e1b4b", 0.85]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[2.4, 3.2, 3]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-2, 1.2, 2]} intensity={10} color="#c084fc" distance={9} />
      <pointLight position={[2, 0.2, 1.6]} intensity={8} color="#22d3ee" distance={8} />
      <RobotModel pointer={pointer} animate={active} />
    </Canvas>
  )
}
