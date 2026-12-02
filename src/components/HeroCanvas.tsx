import { useEffect, useMemo, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { useLanguage } from '../context/LanguageContext'
import { useNavMorph } from '../context/NavMorphContext'
import { useTheme } from '../context/ThemeContext'

type SphereId = 'about' | 'experience' | 'projects' | 'underTheHood' | 'contact'

interface SphereNavConfig {
  id: SphereId
  href: string
  /** Desktop angle around the wide peripheral ellipse (radians) */
  baseAngle: number
  /** Mobile normalized arc coordinates (fraction of viewport width/height) */
  mobilePos: readonly [number, number]
  /** Individual organic float phase */
  floatPhase: number
  /** Stagger offset during liquid condensation */
  stagger: number
}

const SPHERES: readonly SphereNavConfig[] = [
  {
    id: 'about',
    href: '#about',
    baseAngle: 0.72,
    mobilePos: [-0.28, 0.21],
    floatPhase: 0.0,
    stagger: 0.0,
  },
  {
    id: 'experience',
    href: '#experience',
    baseAngle: 2.38,
    mobilePos: [0.0, 0.27],
    floatPhase: 1.3,
    stagger: 0.04,
  },
  {
    id: 'projects',
    href: '#projects',
    baseAngle: 3.45,
    mobilePos: [0.28, 0.21],
    floatPhase: 2.6,
    stagger: 0.08,
  },
  {
    id: 'underTheHood',
    href: '#under-the-hood',
    baseAngle: 4.78,
    mobilePos: [-0.22, -0.11],
    floatPhase: 3.9,
    stagger: 0.12,
  },
  {
    id: 'contact',
    href: '#contact',
    baseAngle: 5.95,
    mobilePos: [0.22, -0.11],
    floatPhase: 5.1,
    stagger: 0.16,
  },
]

const LIGHT_REST_COLOR = new THREE.Color('#DCDCD6')
const DARK_REST_COLOR = new THREE.Color('#222229')
const LIGHT_ACCENT_COLOR = new THREE.Color('#DB2777')
const DARK_ACCENT_COLOR = new THREE.Color('#EC4899')
const ZERO_EMISSIVE = new THREE.Color('#000000')
const PROJ_VEC = new THREE.Vector3()

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

interface OrbitalSpheresSceneProps {
  isMobile: boolean
  isDark: boolean
  prefersReducedMotion: boolean
  hoveredId: SphereId | null
  onHoverChange: (id: SphereId | null) => void
  onLabelsHiddenChange: (hidden: boolean) => void
  labelRefs: RefObject<Array<HTMLButtonElement | null>>
  onNavigate?: (href: string) => void
}

function OrbitalSpheresScene({
  isMobile,
  isDark,
  prefersReducedMotion,
  hoveredId,
  onHoverChange,
  onLabelsHiddenChange,
  labelRefs,
  onNavigate,
}: OrbitalSpheresSceneProps) {
  const { viewport, camera, size } = useThree()
  const { morphProgress, menuButtonRef } = useNavMorph()

  const groupRefs = useRef<Array<THREE.Group | null>>([])
  const meshRefs = useRef<Array<THREE.Mesh | null>>([])
  const matRefs = useRef<Array<THREE.MeshStandardMaterial | null>>([])
  const ringRefs = useRef<Array<THREE.Mesh | null>>([])
  const ringMatRefs = useRef<Array<THREE.MeshBasicMaterial | null>>([])

  const orbitAngleRef = useRef(0)
  const orbitSpeedRef = useRef(0.085)
  const labelsHiddenRef = useRef(false)

  const initialRestColor = useMemo(
    () => (isDark ? DARK_REST_COLOR.clone() : LIGHT_REST_COLOR.clone()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )
  const initialAccentColor = useMemo(
    () => (isDark ? DARK_ACCENT_COLOR.clone() : LIGHT_ACCENT_COLOR.clone()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05)
    const elapsed = state.clock.getElapsedTime()
    const rawProgress = morphProgress.current

    // Fade labels rapidly once scrolling begins (> 0.12)
    const shouldHideLabels = rawProgress > 0.12
    if (shouldHideLabels !== labelsHiddenRef.current) {
      labelsHiddenRef.current = shouldHideLabels
      onLabelsHiddenChange(shouldHideLabels)
    }

    // Smoothly brake orbit when hovering a sphere on desktop for effortless clicking
    const targetOrbitSpeed =
      prefersReducedMotion || isMobile ? 0 : hoveredId !== null ? 0.008 : 0.085
    orbitSpeedRef.current = THREE.MathUtils.damp(
      orbitSpeedRef.current,
      targetOrbitSpeed,
      5,
      clampedDelta,
    )
    orbitAngleRef.current += orbitSpeedRef.current * clampedDelta

    // Compute exact 3D world-space target of the top-right circular menu button
    let targetX = viewport.width * 0.44
    let targetY = viewport.height * 0.42
    const btnEl = menuButtonRef.current
    if (btnEl && typeof window !== 'undefined' && window.innerWidth > 0) {
      const rect = btnEl.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const ndcX = (cx / window.innerWidth) * 2 - 1
      const ndcY = -(cy / window.innerHeight) * 2 + 1
      targetX = ndcX * (viewport.width / 2)
      targetY = ndcY * (viewport.height / 2)
    }

    // Wide peripheral ellipse around LUIS AUTRAN on desktop
    const rx = Math.min(viewport.width * 0.41, 3.85)
    const ry = Math.min(viewport.height * 0.34, 1.92)

    const restColor = isDark ? DARK_REST_COLOR : LIGHT_REST_COLOR
    const accentColor = isDark ? DARK_ACCENT_COLOR : LIGHT_ACCENT_COLOR
    const colorLerp = Math.min(1, clampedDelta * 7)

    SPHERES.forEach((sphere, idx) => {
      const group = groupRefs.current[idx]
      const mesh = meshRefs.current[idx]
      const mat = matRefs.current[idx]
      const ring = ringRefs.current[idx]
      const ringMat = ringMatRefs.current[idx]
      const labelEl = labelRefs.current?.[idx] ?? null
      if (!group || !mesh || !mat) return

      // Hide spheres completely once condensed into the menu button (>= 0.85)
      if (rawProgress >= 0.85) {
        group.visible = false
        return
      }
      group.visible = true

      // Base orbital / arc position
      const floatY = prefersReducedMotion
        ? 0
        : Math.sin(elapsed * 1.15 + sphere.floatPhase) * (isMobile ? 0.028 : 0.09)
      const floatZ =
        prefersReducedMotion || isMobile
          ? 0
          : Math.cos(elapsed * 0.9 + sphere.floatPhase) * 0.14

      let ox: number
      let oy: number
      if (isMobile) {
        ox = sphere.mobilePos[0] * viewport.width
        oy = sphere.mobilePos[1] * viewport.height + floatY
      } else {
        const angle = sphere.baseAngle + orbitAngleRef.current
        ox = Math.cos(angle) * rx
        oy = Math.sin(angle) * ry + floatY
      }

      // Staggered curved Bézier trajectory toward the top-right menu button (0 -> 0.85)
      const localRaw = Math.max(
        0,
        Math.min(1, (rawProgress - sphere.stagger) / (0.85 - sphere.stagger)),
      )
      const t = easeInOutCubic(localRaw)
      const inv = 1 - t

      // Outward/upward curve control point for organic slingshot motion
      const ctrlX = (ox + targetX) * 0.5 + (idx % 2 === 0 ? 0.55 : -0.45)
      const ctrlY = Math.max(oy, targetY) + 0.55

      const posX = inv * inv * ox + 2 * inv * t * ctrlX + t * t * targetX
      const posY = inv * inv * oy + 2 * inv * t * ctrlY + t * t * targetY
      const posZ = floatZ * inv

      group.position.set(posX, posY, posZ)

      // Hover & spotlight state (disabled once condensation starts)
      const isHovered = hoveredId === sphere.id && rawProgress < 0.12 && !isMobile
      const isDimmed =
        hoveredId !== null && !isHovered && rawProgress < 0.12 && !isMobile

      // Project sphere center (posX, posY, posZ) directly to exact 2D screen pixels
      if (labelEl) {
        PROJ_VEC.set(posX, posY, posZ).project(camera)
        const screenX = (PROJ_VEC.x * 0.5 + 0.5) * size.width
        const screenY = (-PROJ_VEC.y * 0.5 + 0.5) * size.height
        const offsetPx = isMobile ? 26 : isHovered ? 50 : 42
        labelEl.style.transform = `translate3d(${screenX.toFixed(1)}px, ${(screenY + offsetPx).toFixed(1)}px, 0) translate(-50%, 0)`
      }

      // Liquid anisotropic stretch during condensation flight
      const flightArc = Math.sin(t * Math.PI)
      const condenseShrink = Math.max(0.01, 1 - Math.pow(t, 2.6))

      if (t > 0.01) {
        const dx = targetX - posX
        const dy = targetY - posY
        const travelAngle = Math.atan2(dy, dx)
        mesh.rotation.z = travelAngle
        const stretchX = (1 + flightArc * 0.72) * condenseShrink
        const squashY = (1 - flightArc * 0.28) * condenseShrink
        mesh.scale.set(stretchX, squashY, squashY)
      } else {
        const targetScale = isHovered ? 1.38 : isDimmed ? 0.88 : 1
        const nextScale = THREE.MathUtils.damp(
          mesh.scale.x,
          targetScale,
          7,
          clampedDelta,
        )
        mesh.scale.set(nextScale, nextScale, nextScale)
        mesh.rotation.z = THREE.MathUtils.damp(mesh.rotation.z, 0, 6, clampedDelta)
      }

      // Material color, emissive & opacity transitions
      const targetColor = isHovered || t > 0.35 ? accentColor : restColor
      mat.color.lerp(targetColor, colorLerp)

      const targetEmissive = isHovered || t > 0.35 ? accentColor : ZERO_EMISSIVE
      mat.emissive.lerp(targetEmissive, colorLerp)
      mat.emissiveIntensity = THREE.MathUtils.damp(
        mat.emissiveIntensity,
        isHovered ? 0.55 : t > 0.35 ? 0.4 * flightArc : 0,
        7,
        clampedDelta,
      )
      mat.opacity = THREE.MathUtils.damp(
        mat.opacity,
        isDimmed ? 0.42 : 1,
        7,
        clampedDelta,
      )

      // Expanding orbital ring on hover
      if (ring && ringMat) {
        const targetRingScale = isHovered ? 1.52 : 0.55
        const nextRingScale = THREE.MathUtils.damp(
          ring.scale.x,
          targetRingScale,
          8,
          clampedDelta,
        )
        ring.scale.set(nextRingScale, nextRingScale, nextRingScale)
        ring.rotation.x = Math.PI / 2.6 + Math.sin(elapsed * 1.4) * 0.15
        ring.rotation.y = elapsed * 0.9
        ringMat.color.lerp(accentColor, colorLerp)
        ringMat.opacity = THREE.MathUtils.damp(
          ringMat.opacity,
          isHovered ? 0.88 : 0,
          8,
          clampedDelta,
        )
      }
    })
  })

  const sphereRadius = isMobile ? 0.195 : 0.31

  return (
    <>
      {SPHERES.map((sphere, idx) => (
        <group
          key={sphere.id}
          ref={(el) => {
            groupRefs.current[idx] = el
          }}
        >
          {/* Interactive 3D sphere */}
          <mesh
            ref={(el) => {
              meshRefs.current[idx] = el
            }}
            onPointerOver={(event) => {
              if (isMobile) return
              event.stopPropagation()
              onHoverChange(sphere.id)
            }}
            onPointerOut={() => {
              if (isMobile) return
              onHoverChange(null)
            }}
            onClick={(event) => {
              event.stopPropagation()
              onNavigate?.(sphere.href)
            }}
          >
            <sphereGeometry args={[sphereRadius, 36, 36]} />
            <meshStandardMaterial
              ref={(el) => {
                matRefs.current[idx] = el
              }}
              color={initialRestColor}
              emissive={ZERO_EMISSIVE}
              emissiveIntensity={0}
              metalness={isDark ? 0.42 : 0.12}
              roughness={isDark ? 0.32 : 0.62}
              transparent
              opacity={1}
            />
          </mesh>

          {/* Expanding fine orbital ring on desktop hover */}
          <mesh
            ref={(el) => {
              ringRefs.current[idx] = el
            }}
            scale={0.55}
          >
            <torusGeometry args={[sphereRadius * 1.12, 0.011, 16, 64]} />
            <meshBasicMaterial
              ref={(el) => {
                ringMatRefs.current[idx] = el
              }}
              color={initialAccentColor}
              transparent
              opacity={0}
            />
          </mesh>
        </group>
      ))}
    </>
  )
}

interface HeroCanvasProps {
  onNavigate?: (href: string) => void
  disabled?: boolean
}

export function HeroCanvas({
  onNavigate,
  disabled = false,
}: HeroCanvasProps) {
  const { isDark } = useTheme()
  const { t } = useLanguage()
  const { isMenuCondensed } = useNavMorph()
  const isInteractive = !isMenuCondensed && !disabled

  const labelRefs = useRef<Array<HTMLButtonElement | null>>([])
  const [hoveredId, setHoveredId] = useState<SphereId | null>(null)
  const [labelsHidden, setLabelsHidden] = useState(false)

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

  // Manage pointer cursor on desktop hover (always reset when non-interactive)
  useEffect(() => {
    if (isMobile || !isInteractive) {
      document.body.style.cursor = ''
      return
    }
    document.body.style.cursor = hoveredId !== null ? 'pointer' : ''
    return () => {
      document.body.style.cursor = ''
    }
  }, [hoveredId, isMobile, isInteractive])

  const labels = useMemo<Record<SphereId, string>>(
    () => ({
      about: t.nav.links.about,
      experience: t.nav.links.experience,
      projects: t.nav.links.projects,
      underTheHood: t.nav.links.underTheHood,
      contact: t.nav.links.contact,
    }),
    [t.nav.links],
  )

  return (
    <div
      data-xray="<HeroCanvas /> • 5 Orbital Nav Spheres • WebGL"
      className={`fixed inset-0 z-10 h-[100svh] w-full overflow-hidden ${
        isInteractive ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 38 }}
        style={{
          pointerEvents: isInteractive ? 'auto' : 'none',
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={isDark ? 0.45 : 0.9} />
        <directionalLight
          position={[5, 6, 5]}
          intensity={isDark ? 1.55 : 1.15}
          color="#FFFFFF"
        />
        <directionalLight
          position={[-5, -3, -3]}
          intensity={isDark ? 0.95 : 0.45}
          color={isDark ? '#EC4899' : '#D4D4CC'}
        />

        {/* Procedural studio lighting */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={isDark ? 2.2 : 1.5}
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
            intensity={isDark ? 1.4 : 0.35}
            position={[5, -2, -2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[4, 4, 1]}
            color={isDark ? '#EC4899' : '#EAEAE4'}
          />
        </Environment>

        <OrbitalSpheresScene
          isMobile={isMobile}
          isDark={isDark}
          prefersReducedMotion={prefersReducedMotion}
          hoveredId={hoveredId}
          onHoverChange={setHoveredId}
          onLabelsHiddenChange={setLabelsHidden}
          labelRefs={labelRefs}
          onNavigate={onNavigate}
        />
      </Canvas>

      {/* Pixel-exact 2D projected labels synced 1:1 to each 3D sphere */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {SPHERES.map((sphere, idx) => {
          const isHovered = hoveredId === sphere.id && !isMobile
          const isDimmed = hoveredId !== null && !isHovered && !isMobile
          const isVisible = !labelsHidden && isInteractive

          return (
            <button
              key={sphere.id}
              ref={(el) => {
                labelRefs.current[idx] = el
              }}
              type="button"
              tabIndex={isVisible ? 0 : -1}
              onClick={() => onNavigate?.(sphere.href)}
              onMouseEnter={() => {
                if (!isMobile) setHoveredId(sphere.id)
              }}
              onMouseLeave={() => {
                if (!isMobile) setHoveredId(null)
              }}
              style={{
                opacity: !isVisible
                  ? 0
                  : isHovered
                    ? 1
                    : isDimmed
                      ? 0.25
                      : isMobile
                        ? 0.95
                        : 0.9,
              }}
              className={`absolute top-0 left-0 flex cursor-pointer items-center gap-1.5 rounded-full font-mono whitespace-nowrap uppercase transition-[opacity,background-color,color,border-color] duration-200 will-change-transform ${
                isVisible ? 'pointer-events-auto' : 'pointer-events-none'
              } ${
                isMobile
                  ? 'border border-[var(--border-color)] bg-[var(--bg-primary)]/90 px-2 py-0.5 text-[9px] tracking-[0.11em] text-[var(--text-primary)] backdrop-blur-xs'
                  : isHovered
                    ? 'border border-transparent bg-[var(--accent)] px-3 py-1 text-xs font-medium tracking-[0.12em] text-[#FFFFFF] lg:text-sm'
                    : 'border border-[var(--border-color)] bg-[var(--bg-primary)]/80 px-2.5 py-0.5 text-xs font-medium tracking-[0.11em] text-[var(--text-primary)] backdrop-blur-xs lg:text-sm'
              }`}
            >
              <span>{labels[sphere.id]}</span>
              {isHovered && <span aria-hidden="true">↓</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
