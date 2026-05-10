import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'
import type { Mesh } from 'three'

function RotatingGlassCube() {
  const meshRef = useRef<Mesh>(null)

  useFrame((_, delta) => {
    const m = meshRef.current
    if (!m) return
    m.rotation.x += delta * 0.35
    m.rotation.y += delta * 0.55
  })

  return (
    <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[2.4, 2.4, 2.4]} />
        <meshPhysicalMaterial
          color="#c4b5fd"
          metalness={0.85}
          roughness={0.18}
          transmission={0.22}
          thickness={0.6}
          clearcoat={1}
          clearcoatRoughness={0.12}
          ior={1.45}
          emissive="#6d28d9"
          emissiveIntensity={0.15}
        />
      </mesh>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 8, 4]} intensity={1.1} color="#faf5ff" />
      <pointLight position={[-6, -2, 4]} intensity={2.4} color="#22d3ee" />
      <pointLight position={[4, -6, -2]} intensity={1.6} color="#a855f7" />
      <RotatingGlassCube />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.65} />
    </>
  )
}

function CanvasFallback() {
  return (
    <div className="flex h-full min-h-[260px] w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5">
      <div className="h-36 w-36 animate-pulse rounded-2xl bg-gradient-to-br from-violet-500/40 to-cyan-400/20 blur-0" />
    </div>
  )
}

export function Hero3D() {
  return (
    <div className="relative h-[min(58vw,380px)] w-full min-h-[240px] max-w-xl sm:h-[min(52vw,400px)] sm:min-h-[260px] md:h-[420px]">
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-tr from-violet-600/25 via-transparent to-cyan-400/20 blur-2xl" />
      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          className="rounded-3xl ring-1 ring-inset ring-zinc-200/90 shadow-[0_24px_64px_rgb(0_0_0/0.08),0_0_40px_rgb(139_92_246/0.15)] dark:ring-white/[0.08] dark:shadow-[0_24px_64px_rgb(0_0_0/0.45),0_0_48px_rgb(139_92_246/0.12)]"
          camera={{ position: [0, 0, 7.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, 2]}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  )
}
