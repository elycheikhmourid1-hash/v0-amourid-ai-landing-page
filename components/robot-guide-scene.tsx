"use client"

import { useRef, type MutableRefObject } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

export type GuidePose = {
  wave: number
  tilt: number
  spin: number
  point: number
}

function GuideBot({ pose }: { pose: MutableRefObject<GuidePose> }) {
  const root = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const arm = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (root.current) {
      root.current.rotation.y = Math.sin(t * 0.6) * 0.15 + pose.current.spin
      root.current.position.y = Math.sin(t * 1.4) * 0.04
    }
    if (head.current) head.current.rotation.z = pose.current.tilt
    if (arm.current) arm.current.rotation.z = -0.4 - pose.current.wave * 0.8 - pose.current.point * 0.5
    if (pose.current.spin > 0) pose.current.spin *= 0.92
    if (pose.current.wave > 0) pose.current.wave = Math.max(0, pose.current.wave - 0.02)
  })

  return (
    <group ref={root}>
      <mesh position={[0, 0.55, 0]}>
        <sphereGeometry args={[0.28, 12, 12]} />
        <meshStandardMaterial color="#2a2438" metalness={0.7} roughness={0.25} emissive="#4c1d95" emissiveIntensity={0.25} />
      </mesh>
      <group ref={head} position={[0, 1.05, 0]}>
        <mesh>
          <sphereGeometry args={[0.26, 12, 12]} />
          <meshStandardMaterial color="#1b1726" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.02, 0.2]}>
          <boxGeometry args={[0.28, 0.06, 0.04]} />
          <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={1.4} />
        </mesh>
      </group>
      <mesh position={[0, 0.15, 0]}>
        <capsuleGeometry args={[0.22, 0.35, 4, 8]} />
        <meshStandardMaterial color="#241c33" metalness={0.65} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.18, 0.2]}>
        <sphereGeometry args={[0.07, 10, 10]} />
        <meshStandardMaterial color="#e879f9" emissive="#d946ef" emissiveIntensity={1.2} />
      </mesh>
      <group ref={arm} position={[0.32, 0.28, 0]}>
        <mesh>
          <capsuleGeometry args={[0.05, 0.32, 3, 6]} />
          <meshStandardMaterial color="#2a2438" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    </group>
  )
}

export default function RobotGuideScene({ pose, active }: { pose: MutableRefObject<GuidePose>; active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "demand"}
      dpr={[1, 1.25]}
      camera={{ position: [0, 0.7, 2.6], fov: 40 }}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[2, 3, 2]} intensity={1.4} />
      <pointLight position={[-1, 1, 2]} color="#67e8f9" intensity={1.2} />
      <GuideBot pose={pose} />
    </Canvas>
  )
}
