import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useTheme } from '../context/ThemeContext'

gsap.registerPlugin(ScrollTrigger)

export function AmbientBackground() {
  const { isDark } = useTheme()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const wash1Ref = useRef<HTMLDivElement | null>(null)
  const wash2Ref = useRef<HTMLDivElement | null>(null)
  const wash3Ref = useRef<HTMLDivElement | null>(null)
  const wave1Ref = useRef<SVGSVGElement | null>(null)
  const wave2Ref = useRef<SVGSVGElement | null>(null)
  const wave3Ref = useRef<SVGSVGElement | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const scrollConfig = {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
      }

      if (wash1Ref.current) {
        gsap.to(wash1Ref.current, {
          xPercent: -18,
          yPercent: 42,
          rotation: 28,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: scrollConfig,
        })
      }

      if (wash2Ref.current) {
        gsap.to(wash2Ref.current, {
          xPercent: 22,
          yPercent: -35,
          rotation: -24,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: scrollConfig,
        })
      }

      if (wash3Ref.current) {
        gsap.to(wash3Ref.current, {
          xPercent: -14,
          yPercent: -28,
          rotation: 18,
          scale: 1.15,
          ease: 'none',
          scrollTrigger: scrollConfig,
        })
      }

      if (wave1Ref.current) {
        gsap.to(wave1Ref.current, {
          xPercent: -8,
          yPercent: 26,
          rotation: 2.5,
          ease: 'none',
          scrollTrigger: scrollConfig,
        })
      }

      if (wave2Ref.current) {
        gsap.to(wave2Ref.current, {
          xPercent: 7,
          yPercent: -22,
          rotation: -2,
          ease: 'none',
          scrollTrigger: scrollConfig,
        })
      }

      if (wave3Ref.current) {
        gsap.to(wave3Ref.current, {
          xPercent: -6,
          yPercent: 18,
          rotation: 1.5,
          ease: 'none',
          scrollTrigger: scrollConfig,
        })
      }
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1: Subtle editorial color washes (terracotta, warm amber, cool slate) */}
      <div
        ref={wash1Ref}
        className={`absolute -top-[18%] right-[-10%] h-[42rem] w-[42rem] rounded-full bg-[#FF4D00] blur-[120px] transition-opacity duration-500 will-change-transform ${
          isDark ? 'opacity-[0.12]' : 'opacity-[0.09]'
        }`}
      />

      <div
        ref={wash2Ref}
        className={`absolute top-[38%] left-[-14%] h-[38rem] w-[38rem] rounded-full bg-[#F59E0B] blur-[120px] transition-opacity duration-500 will-change-transform ${
          isDark ? 'opacity-[0.10]' : 'opacity-[0.08]'
        }`}
      />

      <div
        ref={wash3Ref}
        className={`absolute -bottom-[16%] right-[8%] h-[44rem] w-[44rem] rounded-full bg-[#64748B] blur-[120px] transition-opacity duration-500 will-change-transform ${
          isDark ? 'opacity-[0.14]' : 'opacity-[0.10]'
        }`}
      />

      {/* Layer 2: Fine organic SVG waves moving gently with scroll */}
      <svg
        ref={wave1Ref}
        viewBox="0 0 1600 400"
        preserveAspectRatio="none"
        className={`absolute top-[12%] -left-[8%] h-[46vh] w-[116vw] fill-none transition-opacity duration-500 will-change-transform ${
          isDark ? 'opacity-[0.10]' : 'opacity-[0.08]'
        }`}
      >
        <path
          d="M0,210 C280,90 520,330 820,200 C1120,70 1340,280 1600,165"
          stroke="var(--accent)"
          strokeWidth="1"
        />
      </svg>

      <svg
        ref={wave2Ref}
        viewBox="0 0 1600 400"
        preserveAspectRatio="none"
        className={`absolute top-[46%] -left-[8%] h-[48vh] w-[116vw] fill-none transition-opacity duration-500 will-change-transform ${
          isDark ? 'opacity-[0.09]' : 'opacity-[0.07]'
        }`}
      >
        <path
          d="M0,180 C340,310 620,60 940,195 C1240,320 1420,120 1600,220"
          stroke="var(--text-secondary)"
          strokeWidth="1"
        />
      </svg>

      <svg
        ref={wave3Ref}
        viewBox="0 0 1600 400"
        preserveAspectRatio="none"
        className={`absolute bottom-[4%] -left-[8%] h-[42vh] w-[116vw] fill-none transition-opacity duration-500 will-change-transform ${
          isDark ? 'opacity-[0.08]' : 'opacity-[0.06]'
        }`}
      >
        <path
          d="M0,240 C300,140 660,340 980,175 C1260,30 1450,240 1600,150"
          stroke="var(--accent)"
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}
