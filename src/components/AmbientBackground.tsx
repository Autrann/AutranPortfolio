import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useTheme } from '../context/ThemeContext'

gsap.registerPlugin(ScrollTrigger)

function buildStringPath(progress: number, velocityOffset: number, time: number): string {
  // Subtle diagonal-vertical thread with organic resting sway + scroll-velocity deflection
  const phase = progress * Math.PI * 5 + time * 0.45
  const restAmp = 24
  const vel = Math.max(-120, Math.min(120, velocityOffset))

  const x0 = 1120 + Math.sin(phase * 0.5) * 16
  const x1 = 980 + Math.sin(phase) * restAmp + vel * 0.65
  const x2 = 1210 + Math.cos(phase * 1.15) * restAmp - vel * 0.85
  const x3 = 1040 + Math.sin(phase * 1.3 + 1.1) * restAmp + vel * 0.7
  const x4 = 1160 + Math.cos(phase * 0.7 + 0.5) * 18

  return [
    `M ${x0.toFixed(1)},-20`,
    `C ${(x1 - 40).toFixed(1)},210 ${(x2 + 30).toFixed(1)},360 ${((x1 + x2) / 2).toFixed(1)},470`,
    `S ${(x3 - 30).toFixed(1)},720 ${x4.toFixed(1)},920`,
  ].join(' ')
}

export function AmbientBackground() {
  const { isDark } = useTheme()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const wash1Ref = useRef<HTMLDivElement | null>(null)
  const wash2Ref = useRef<HTMLDivElement | null>(null)
  const wash3Ref = useRef<HTMLDivElement | null>(null)
  const stringPathRef = useRef<SVGPathElement | null>(null)

  useEffect(() => {
    const root = rootRef.current
    const stringPath = stringPathRef.current
    if (!root) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      if (stringPath) {
        stringPath.setAttribute('d', buildStringPath(0.2, 0, 0))
      }
      return
    }

    let targetProgress = 0
    let smoothProgress = 0
    let targetVelocity = 0
    let smoothVelocity = 0
    let onTick: ((time: number) => void) | undefined

    const ctx = gsap.context(() => {
      const scrollConfig = {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
      }

      if (wash1Ref.current) {
        gsap.to(wash1Ref.current, {
          xPercent: -16,
          yPercent: 40,
          rotation: 26,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: scrollConfig,
        })
      }

      if (wash2Ref.current) {
        gsap.to(wash2Ref.current, {
          xPercent: 20,
          yPercent: -34,
          rotation: -22,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: scrollConfig,
        })
      }

      if (wash3Ref.current) {
        gsap.to(wash3Ref.current, {
          xPercent: -12,
          yPercent: -26,
          rotation: 16,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: scrollConfig,
        })
      }

      // Track real-time scroll progress & velocity for the taut SVG string
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          targetProgress = self.progress
          targetVelocity = self.getVelocity() * 0.04
        },
      })

      onTick = (time: number) => {
        if (!stringPath) return

        // Smoothly lerp toward current scroll state and decay velocity back to calm sway
        smoothProgress += (targetProgress - smoothProgress) * 0.08
        smoothVelocity += (targetVelocity - smoothVelocity) * 0.1
        targetVelocity *= 0.88

        stringPath.setAttribute(
          'd',
          buildStringPath(smoothProgress, smoothVelocity, time),
        )
      }

      gsap.ticker.add(onTick)
    }, root)

    return () => {
      if (onTick) gsap.ticker.remove(onTick)
      ctx.revert()
    }
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1: Subtle pink & lavender/purple editorial color washes */}
      <div
        ref={wash1Ref}
        className={`absolute -top-[18%] right-[-10%] h-[42rem] w-[42rem] rounded-full bg-[#F472B6] blur-[120px] transition-opacity duration-500 will-change-transform ${
          isDark ? 'opacity-[0.13]' : 'opacity-[0.10]'
        }`}
      />

      <div
        ref={wash2Ref}
        className={`absolute top-[36%] left-[-14%] h-[38rem] w-[38rem] rounded-full bg-[#A855F7] blur-[120px] transition-opacity duration-500 will-change-transform ${
          isDark ? 'opacity-[0.11]' : 'opacity-[0.08]'
        }`}
      />

      <div
        ref={wash3Ref}
        className={`absolute -bottom-[16%] right-[6%] h-[44rem] w-[44rem] rounded-full bg-[#8B5CF6] blur-[120px] transition-opacity duration-500 will-change-transform ${
          isDark ? 'opacity-[0.14]' : 'opacity-[0.10]'
        }`}
      />

      {/* Layer 2: Single fine scroll-reactive undulating SVG string */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className={`h-full w-full transition-opacity duration-500 ${
          isDark
            ? 'opacity-[0.22] md:opacity-[0.34]'
            : 'opacity-[0.18] md:opacity-[0.28]'
        }`}
      >
        <defs>
          <linearGradient
            id="ambient-string-gradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.2" />
            <stop offset="30%" stopColor="#F472B6" stopOpacity="1" />
            <stop offset="70%" stopColor="#A855F7" stopOpacity="1" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <path
          ref={stringPathRef}
          d={buildStringPath(0, 0, 0)}
          fill="none"
          stroke="url(#ambient-string-gradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
