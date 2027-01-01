"use client"

import { useMemo, useRef, type MutableRefObject } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Lightformer, MeshReflectorMaterial, Sparkles } from "@react-three/drei"
import { Bloom, EffectComposer } from "@react-three/postprocessing"
import * as THREE from "three"
import { canUseHeavyMotion } from "@/lib/perf"

type Pointer = { x: number; y: number }

function useMats() {
  return useMemo(() => {
    const armor = new THREE.MeshPhysicalMaterial({
      color: "#1b1726",
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.7,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.35,
    })
    const plate = new THREE.MeshPhysicalMaterial({
      color: "#2a2438",
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.45,
      envMapIntensity: 1.2,
    })
    const joint = new THREE.MeshPhysicalMaterial({
      color: "#0e0c14",
      metalness: 0.7,
      roughness: 0.32,
      envMapIntensity: 0.9,
    })
    const visor = new THREE.MeshPhysicalMaterial({
      color: "#07060c",
      metalness: 0.4,
      roughness: 0.08,
      transmission: 0.15,
      transparent: true,
      opacity: 0.92,
      envMapIntensity: 1.6,
    })
    return { armor, plate, joint, visor }
  }, [])
}

function Panel({
  position,
  size,
  material,
}: {
  position: [number, number, number]
  size: [number, number, number]
  material: THREE.Material
}) {
  return (
    <mesh position={position} material={material}>
      <boxGeometry args={size} />
    </mesh>
  )
}

function Joint({ position, radius = 0.055 }: { position: [number, number, number]; radius?: number }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 16, 16]} />
      <meshPhysicalMaterial color="#121018" metalness={0.8} roughness={0.28} />
    </mesh>
  )
}

function RobotModel({
  pointer,
  animate,
  interact,
}: {
  pointer: MutableRefObject<Pointer>
  animate: boolean
  interact: MutableRefObject<number>
}) {
  const mats = useMats()
  const root = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const armR = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const visor = useRef<THREE.Group>(null)
  const seen = useRef(0)
  const reactUntil = useRef(0)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (interact.current !== seen.current) {
      seen.current = interact.current
      reactUntil.current = t + 1.35
    }
    const reacting = t < reactUntil.current
    const reactT = reacting ? 1 - (reactUntil.current - t) / 1.35 : 0

    if (root.current && animate) {
      root.current.position.y = -0.18 + Math.sin(t * 1.05) * 0.045
      root.current.rotation.y = Math.sin(t * 0.28) * 0.08
    }
    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, pointer.current.x * 0.42, 0.08)
      head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, -pointer.current.y * 0.22, 0.08)
    }
    if (armR.current) {
      const wave = reacting ? Math.sin(reactT * Math.PI * 4) * 0.55 : Math.sin(t * 1.1) * 0.04
      armR.current.rotation.z = THREE.MathUtils.lerp(armR.current.rotation.z, -0.18 + wave, 0.18)
      armR.current.rotation.x = reacting ? -0.35 : -0.08
    }
    if (core.current) {
      const mat = core.current.material as THREE.MeshStandardMaterial
      const pulse = animate ? 1.6 + Math.sin(t * 2.4) * 0.55 : 1.8
      mat.emissiveIntensity = reacting ? 4.2 : pulse
      const s = reacting ? 1.18 : 1 + (animate ? Math.sin(t * 2.4) * 0.06 : 0)
      core.current.scale.setScalar(s)
    }
    if (visor.current) {
      const blink = reacting && reactT > 0.12 && reactT < 0.28 ? 0.08 : 1
      visor.current.scale.y = THREE.MathUtils.lerp(visor.current.scale.y, blink, 0.35)
      visor.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh
        const mat = mesh.material as THREE.MeshStandardMaterial
        if (!mat?.emissiveIntensity) return
        const scan = animate ? 0.55 + Math.abs(Math.sin(t * 2.2 + i * 0.45)) * 1.4 : 1.2
        mat.emissiveIntensity = reacting ? 3.4 : scan
      })
    }
  })

  return (
    <group ref={root} position={[0, -0.18, 0]} scale={0.98}>
      {/* pelvis */}
      <mesh position={[0, -0.18, 0]} material={mats.plate}>
        <capsuleGeometry args={[0.2, 0.16, 6, 16]} />
      </mesh>
      <Panel position={[0, -0.18, 0.18]} size={[0.28, 0.08, 0.03]} material={mats.joint} />

      {/* torso */}
      <mesh position={[0, 0.28, 0]} material={mats.armor}>
        <capsuleGeometry args={[0.28, 0.42, 8, 20]} />
      </mesh>
      <mesh position={[0, 0.3, 0.24]} material={mats.plate}>
        <boxGeometry args={[0.38, 0.46, 0.08]} />
      </mesh>
      <Panel position={[0, 0.46, 0.29]} size={[0.3, 0.012, 0.01]} material={mats.joint} />
      <Panel position={[0, 0.18, 0.29]} size={[0.26, 0.012, 0.01]} material={mats.joint} />
      <Panel position={[-0.12, 0.32, 0.29]} size={[0.012, 0.28, 0.01]} material={mats.joint} />
      <Panel position={[0.12, 0.32, 0.29]} size={[0.012, 0.28, 0.01]} material={mats.joint} />

      <mesh ref={core} position={[0, 0.32, 0.3]}>
        <circleGeometry args={[0.075, 24]} />
        <meshStandardMaterial color="#22d3ee" emissive="#67e8f9" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.32, 0.295]}>
        <ringGeometry args={[0.09, 0.115, 28]} />
        <meshStandardMaterial color="#a855f7" emissive="#c084fc" emissiveIntensity={1.3} toneMapped={false} />
      </mesh>

      {/* neck */}
      <Joint position={[0, 0.62, 0]} radius={0.07} />
      <mesh position={[0, 0.7, 0]} material={mats.joint}>
        <cylinderGeometry args={[0.07, 0.085, 0.1, 16]} />
      </mesh>

      {/* head */}
      <group ref={head} position={[0, 0.96, 0]}>
        <mesh material={mats.armor}>
          <sphereGeometry args={[0.26, 28, 28]} />
        </mesh>
        <mesh position={[0, 0.02, 0.08]} scale={[1.05, 0.92, 0.9]} material={mats.plate}>
          <sphereGeometry args={[0.24, 24, 24]} />
        </mesh>
        <mesh position={[0, 0.02, 0.255]} material={mats.visor}>
          <boxGeometry args={[0.4, 0.1, 0.05]} />
        </mesh>
        <group ref={visor} position={[0, 0.02, 0.285]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.32, 0.022, 0.014]} />
            <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={2.8} toneMapped={false} />
          </mesh>
          {[-0.12, -0.04, 0.04, 0.12].map((x) => (
            <mesh key={x} position={[x, 0, 0.008]}>
              <boxGeometry args={[0.05, 0.034, 0.01]} />
              <meshStandardMaterial color="#f0abfc" emissive="#e879f9" emissiveIntensity={2.2} toneMapped={false} />
            </mesh>
          ))}
        </group>
        <Panel position={[0, 0.16, 0.16]} size={[0.22, 0.012, 0.02]} material={mats.joint} />
        <mesh position={[0, 0.28, 0]} material={mats.plate}>
          <cylinderGeometry args={[0.018, 0.018, 0.1, 10]} />
        </mesh>
        <mesh position={[0, 0.35, 0]}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.4} toneMapped={false} />
        </mesh>
      </group>

      {/* left arm */}
      <group position={[-0.4, 0.46, 0]}>
        <Joint position={[0, 0, 0]} radius={0.07} />
        <mesh position={[-0.02, -0.2, 0]} rotation={[0, 0, 0.18]} material={mats.armor}>
          <capsuleGeometry args={[0.065, 0.26, 6, 12]} />
        </mesh>
        <Joint position={[-0.06, -0.4, 0]} radius={0.05} />
        <mesh position={[-0.08, -0.58, 0.02]} material={mats.plate}>
          <capsuleGeometry args={[0.055, 0.22, 6, 12]} />
        </mesh>
        <mesh position={[-0.09, -0.74, 0.03]} material={mats.joint}>
          <boxGeometry args={[0.08, 0.1, 0.05]} />
        </mesh>
      </group>

      {/* right arm — waves on tap */}
      <group ref={armR} position={[0.4, 0.46, 0]}>
        <Joint position={[0, 0, 0]} radius={0.07} />
        <mesh position={[0.02, -0.2, 0]} rotation={[0, 0, -0.18]} material={mats.armor}>
          <capsuleGeometry args={[0.065, 0.26, 6, 12]} />
        </mesh>
        <Joint position={[0.06, -0.4, 0]} radius={0.05} />
        <mesh position={[0.08, -0.58, 0.02]} material={mats.plate}>
          <capsuleGeometry args={[0.055, 0.22, 6, 12]} />
        </mesh>
        <mesh position={[0.09, -0.74, 0.03]} material={mats.joint}>
          <boxGeometry args={[0.08, 0.1, 0.05]} />
        </mesh>
      </group>

      {/* legs */}
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[0.13 * side, -0.34, 0]}>
          <Joint position={[0, 0, 0]} radius={0.06} />
          <mesh position={[0, -0.2, 0]} material={mats.armor}>
            <capsuleGeometry args={[0.07, 0.24, 6, 12]} />
          </mesh>
          <Joint position={[0, -0.4, 0]} radius={0.052} />
          <mesh position={[0, -0.58, 0]} material={mats.plate}>
            <capsuleGeometry args={[0.06, 0.22, 6, 12]} />
          </mesh>
          <mesh position={[0, -0.74, 0.04]} material={mats.joint}>
            <boxGeometry args={[0.12, 0.06, 0.2]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Stage({ heavy }: { heavy: boolean }) {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.18, 0]}>
        <circleGeometry args={[1.05, 48]} />
        {heavy ? (
          <MeshReflectorMaterial
            blur={[280, 80]}
            resolution={256}
            mixBlur={0.8}
            mixStrength={0.55}
            roughness={0.35}
            depthScale={0.6}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.2}
            color="#120f1a"
            metalness={0.7}
            mirror={0.35}
          />
        ) : (
          <meshPhysicalMaterial color="#14101c" metalness={0.85} roughness={0.22} />
        )}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.17, 0]}>
        <ringGeometry args={[0.42, 0.78, 48]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.165, 0]}>
        <circleGeometry args={[0.42, 32]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.1} />
      </mesh>
    </>
  )
}

export default function HeroRobotScene({
  pointer,
  active,
  interact,
}: {
  pointer: MutableRefObject<Pointer>
  active: boolean
  interact: MutableRefObject<number>
}) {
  const heavy = typeof window !== "undefined" ? canUseHeavyMotion() : false
  const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, heavy ? 1.5 : 1.15) : 1

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.18, 3.85], fov: 32 }}
      gl={{
        antialias: heavy,
        alpha: true,
        powerPreference: heavy ? "high-performance" : "low-power",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <color attach="background" args={["#0b0912"]} />
      <hemisphereLight args={["#f5f3ff", "#1e1b4b", 0.55]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[2.2, 3.4, 2.6]} intensity={1.35} color="#ffffff" />
      <spotLight position={[-2.4, 1.6, 1.8]} intensity={18} color="#e879f9" angle={0.55} penumbra={0.7} distance={9} />
      <spotLight position={[2.5, 0.8, 1.4]} intensity={16} color="#22d3ee" angle={0.5} penumbra={0.8} distance={9} />
      <Environment resolution={64} frames={1}>
        <Lightformer intensity={2.4} position={[0, 2.2, 2]} scale={[4, 1.2, 1]} color="#f5f3ff" />
        <Lightformer intensity={1.8} position={[-2.4, 0.4, 1]} scale={[1.4, 2.4, 1]} color="#e879f9" />
        <Lightformer intensity={1.6} position={[2.4, 0.2, 1]} scale={[1.4, 2.4, 1]} color="#22d3ee" />
      </Environment>
      {heavy ? <Sparkles count={28} scale={[2.4, 2.8, 1.6]} size={2.2} speed={0.35} color="#c4b5fd" opacity={0.55} /> : null}
      <RobotModel pointer={pointer} animate={active} interact={interact} />
      <Stage heavy={heavy} />
      {heavy ? (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom luminanceThreshold={0.22} luminanceSmoothing={0.2} intensity={0.85} mipmapBlur />
        </EffectComposer>
      ) : null}
    </Canvas>
  )
}
