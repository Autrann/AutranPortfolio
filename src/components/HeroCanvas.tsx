import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

interface SculptureProps {
  isMobile: boolean
  prefersReducedMotion: boolean
}

function Sculpture({ isMobile, prefersReducedMotion }: SculptureProps) {
  const groupRef = useRef<THREE.Group | null>(null)
  const wireframeRef = useRef<THREE.Mesh | null>(null)
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (isMobile || prefersReducedMotion) return

    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    const handlePointerLeave = () => {
      pointerRef.current.x = 0
      pointerRef.current.y = 0
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [isMobile, prefersReducedMotion])

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group || prefersReducedMotion) return

    const elapsed = state.clock.getElapsedTime()

    if (isMobile) {
      group.rotation.y = elapsed * 0.22
      group.rotation.x = Math.sin(elapsed * 0.35) * 0.25
    } else {
      const targetX = -pointerRef.current.y * 0.45 + Math.sin(elapsed * 0.3) * 0.08
      const targetY = pointerRef.current.x * 0.65 + elapsed * 0.14

      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 3.2, delta)
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetY, 3.2, delta)
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y = -elapsed * 0.08
      wireframeRef.current.rotation.z = elapsed * 0.05
    }
  })

  const scale = isMobile ? 0.68 : 1.08
  const position: [number, number, number] = isMobile ? [0, 0.35, 0] : [0, 0.05, 0]

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.5}
      rotationIntensity={prefersReducedMotion ? 0 : 0.28}
      floatIntensity={prefersReducedMotion ? 0 : 0.45}
      floatingRange={[-0.1, 0.1]}
    >
      <group
        ref={groupRef}
        scale={scale}
        position={position}
        rotation={[0.35, 0.5, 0.1]}
      >
        {/* Core matte dark metallic faceted icosahedron */}
        <mesh>
          <icosahedronGeometry args={[1.28, 1]} />
          <meshStandardMaterial
            color="#1a1a1d"
            metalness={0.84}
            roughness={0.34}
            flatShading
          />
        </mesh>

        {/* Fine technical wireframe cage in accent #FF4D00 */}
        <mesh ref={wireframeRef} scale={1.12}>
          <icosahedronGeometry args={[1.28, 1]} />
          <meshBasicMaterial
            color="#FF4D00"
            wireframe
            transparent
            opacity={isMobile ? 0.22 : 0.3}
          />
        </mesh>

        {/* Subtle equatorial architectural ring */}
        <mesh rotation={[Math.PI / 2.35, 0.25, 0]}>
          <torusGeometry args={[1.72, 0.006, 16, 120]} />
          <meshBasicMaterial color="#111111" transparent opacity={0.18} />
        </mesh>
      </group>
    </Float>
  )
}

export function HeroCanvas() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.innerWidth < 768 ||
        window.matchMedia('(pointer: coarse)').matches
      : false,
  )

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px), (pointer: coarse)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateMobile = () => setIsMobile(mobileQuery.matches)
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches)

    mobileQuery.addEventListener('change', updateMobile)
    motionQuery.addEventListener('change', updateMotion)

    return () => {
      mobileQuery.removeEventListener('change', updateMobile)
      motionQuery.removeEventListener('change', updateMotion)
    }
  }, [])

  return (
    <div
      className="absolute inset-0 z-0 h-full w-full overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 5.2], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#F2F2EE" />
        <directionalLight position={[-4, -3, -2]} intensity={0.7} color="#FF4D00" />

        {/* Procedural studio lighting for clean metallic reflections without external HDR fetches */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[0, 5, 3]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 4, 1]}
            color="#FFFFFF"
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            position={[-6, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[6, 6, 1]}
            color="#F2F2EE"
          />
          <Lightformer
            form="ring"
            intensity={1.6}
            position={[5, -2, 1]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[4, 4, 1]}
            color="#FF4D00"
          />
        </Environment>

        <Sculpture
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />
      </Canvas>
    </div>
  )
}
