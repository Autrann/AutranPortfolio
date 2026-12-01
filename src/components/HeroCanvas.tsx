import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../context/ThemeContext'

interface SculptureProps {
  isMobile: boolean
  isDark: boolean
  prefersReducedMotion: boolean
}

const LIGHT_CORE_COLOR = new THREE.Color('#DCDCD6')
const DARK_CORE_COLOR = new THREE.Color('#1D1D22')
const LIGHT_WIRE_COLOR = new THREE.Color('#111111')
const DARK_WIRE_COLOR = new THREE.Color('#F2F2EE')

function Sculpture({ isMobile, isDark, prefersReducedMotion }: SculptureProps) {
  const groupRef = useRef<THREE.Group | null>(null)
  const wireframeRef = useRef<THREE.Mesh | null>(null)
  const coreMatRef = useRef<THREE.MeshStandardMaterial | null>(null)
  const wireMatRef = useRef<THREE.MeshBasicMaterial | null>(null)
  const ringMatRef = useRef<THREE.MeshBasicMaterial | null>(null)
  const pointerRef = useRef({ x: 0, y: 0 })

  const initialCoreColor = useMemo(
    () => (isDark ? DARK_CORE_COLOR.clone() : LIGHT_CORE_COLOR.clone()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )
  const initialWireColor = useMemo(
    () => (isDark ? DARK_WIRE_COLOR.clone() : LIGHT_WIRE_COLOR.clone()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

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
    // Smoothly transition sculpture materials when theme switches
    const colorLerpFactor = Math.min(1, delta * 6)
    const targetCore = isDark ? DARK_CORE_COLOR : LIGHT_CORE_COLOR
    const targetWire = isDark ? DARK_WIRE_COLOR : LIGHT_WIRE_COLOR

    if (coreMatRef.current) {
      coreMatRef.current.color.lerp(targetCore, colorLerpFactor)
      coreMatRef.current.roughness = THREE.MathUtils.damp(
        coreMatRef.current.roughness,
        isDark ? 0.52 : 0.82,
        6,
        delta,
      )
      coreMatRef.current.metalness = THREE.MathUtils.damp(
        coreMatRef.current.metalness,
        isDark ? 0.38 : 0.08,
        6,
        delta,
      )
    }

    if (wireMatRef.current) {
      wireMatRef.current.color.lerp(targetWire, colorLerpFactor)
    }

    if (ringMatRef.current) {
      ringMatRef.current.color.lerp(targetWire, colorLerpFactor)
    }

    const group = groupRef.current
    if (!group || prefersReducedMotion) return

    const elapsed = state.clock.getElapsedTime()

    if (isMobile) {
      group.rotation.y = elapsed * 0.2
      group.rotation.x = Math.sin(elapsed * 0.35) * 0.22
    } else {
      const targetX =
        -pointerRef.current.y * 0.45 + Math.sin(elapsed * 0.3) * 0.08
      const targetY = pointerRef.current.x * 0.65 + elapsed * 0.14

      group.rotation.x = THREE.MathUtils.damp(
        group.rotation.x,
        targetX,
        3.2,
        delta,
      )
      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        targetY,
        3.2,
        delta,
      )
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y = -elapsed * 0.07
      wireframeRef.current.rotation.z = elapsed * 0.04
    }
  })

  const scale = isMobile ? 0.64 : 1.06
  const position: [number, number, number] = isMobile
    ? [0, 0.25, 0]
    : [0, 0.04, 0]

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.4}
      rotationIntensity={prefersReducedMotion ? 0 : 0.24}
      floatIntensity={prefersReducedMotion ? 0 : 0.4}
      floatingRange={[-0.08, 0.08]}
    >
      <group
        ref={groupRef}
        scale={scale}
        position={position}
        rotation={[0.35, 0.5, 0.1]}
      >
        {/* Core matte sculptural icosahedron (ceramic in light, graphite in dark) */}
        <mesh>
          <icosahedronGeometry args={[1.26, 1]} />
          <meshStandardMaterial
            ref={coreMatRef}
            color={initialCoreColor}
            metalness={isDark ? 0.38 : 0.08}
            roughness={isDark ? 0.52 : 0.82}
            flatShading
          />
        </mesh>

        {/* Ultra-subtle architectural wireframe */}
        <mesh ref={wireframeRef} scale={1.12}>
          <icosahedronGeometry args={[1.26, 1]} />
          <meshBasicMaterial
            ref={wireMatRef}
            color={initialWireColor}
            wireframe
            transparent
            opacity={0.08}
          />
        </mesh>

        {/* Minimal equatorial hairline ring */}
        <mesh rotation={[Math.PI / 2.35, 0.25, 0]}>
          <torusGeometry args={[1.7, 0.005, 16, 120]} />
          <meshBasicMaterial
            ref={ringMatRef}
            color={initialWireColor}
            transparent
            opacity={0.08}
          />
        </mesh>
      </group>
    </Float>
  )
}

export function HeroCanvas() {
  const { isDark } = useTheme()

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
      data-xray="<HeroCanvas /> • Three.js R3F • WebGL"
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
        <ambientLight intensity={isDark ? 0.35 : 0.9} />
        <directionalLight
          position={[5, 6, 5]}
          intensity={isDark ? 1.5 : 1.15}
          color="#FFFFFF"
        />
        <directionalLight
          position={[-5, -3, -3]}
          intensity={isDark ? 0.9 : 0.4}
          color={isDark ? '#F2F2EE' : '#D4D4CC'}
        />

        {/* Procedural studio lighting tailored for matte ceramic (light) and rim-lit graphite (dark) */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={isDark ? 2.2 : 1.4}
            position={[0, 5, 3]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 4, 1]}
            color="#FFFFFF"
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 1.4 : 0.9}
            position={[-6, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[6, 6, 1]}
            color="#F2F2EE"
          />
          <Lightformer
            form="ring"
            intensity={isDark ? 1.2 : 0.35}
            position={[5, -2, -2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[4, 4, 1]}
            color={isDark ? '#EC4899' : '#EAEAE4'}
          />
        </Environment>

        <Sculpture
          isMobile={isMobile}
          isDark={isDark}
          prefersReducedMotion={prefersReducedMotion}
        />
      </Canvas>
    </div>
  )
}
