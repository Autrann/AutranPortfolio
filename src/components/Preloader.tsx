import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const GREETINGS = [
  'Hola',
  'Hello',
  'Bonjour',
  'Ciao',
  'こんにちは',
  'Bienvenido',
] as const

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const textRef = useRef<HTMLParagraphElement | null>(null)
  const pathRef = useRef<SVGPathElement | null>(null)

  const [index, setIndex] = useState(0)
  const [dimensions, setDimensions] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }))
  const [isDone, setIsDone] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Step through the greeting sequence (or complete immediately under reduced motion)
  useEffect(() => {
    if (isDone) {
      onComplete()
      return
    }

    if (index >= GREETINGS.length - 1) return

    const delay = index === 0 ? 600 : 150
    const timeoutId = window.setTimeout(() => {
      setIndex((prev) => prev + 1)
    }, delay)

    return () => window.clearTimeout(timeoutId)
  }, [index, isDone, onComplete])

  // Fade in the initial greeting cleanly
  useEffect(() => {
    const textEl = textRef.current
    if (!textEl) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textEl,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' },
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  // Trigger curved curtain exit once the last greeting has settled
  useEffect(() => {
    if (index !== GREETINGS.length - 1) return

    const containerEl = containerRef.current
    const pathEl = pathRef.current
    const textEl = textRef.current
    if (!containerEl || !pathEl) return

    const width = window.innerWidth
    const height = window.innerHeight
    const targetPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 0`

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay: 0.25,
        onComplete: () => {
          setIsDone(true)
          onComplete()
        },
      })

      if (textEl) {
        tl.to(
          textEl,
          {
            opacity: 0,
            y: -24,
            duration: 0.4,
            ease: 'power3.in',
          },
          0,
        )
      }

      tl.to(
        containerEl,
        {
          y: -height,
          duration: 0.9,
          ease: 'power4.inOut',
        },
        0.08,
      ).to(
        pathEl,
        {
          attr: { d: targetPath },
          duration: 0.9,
          ease: 'power4.inOut',
        },
        0.08,
      )
    }, containerRef)

    return () => ctx.revert()
  }, [index, onComplete])

  if (isDone) return null

  const { width, height } = dimensions
  const curveDepth = Math.min(300, Math.round(height * 0.32))
  const initialPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + curveDepth} 0 ${height} L0 0`

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[80] flex h-[100svh] w-screen items-center justify-center will-change-transform"
    >
      {/* Liquid curved curtain backdrop */}
      <svg
        className="pointer-events-none absolute top-0 left-0 w-full fill-[#111111]"
        style={{ height: `calc(100svh + ${curveDepth}px)` }}
        viewBox={`0 0 ${width} ${height + curveDepth}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path ref={pathRef} d={initialPath} />
      </svg>

      {/* Greeting sequence */}
      <p
        ref={textRef}
        className="relative z-10 flex items-center gap-3.5 text-[clamp(2rem,4vw,3.25rem)] font-medium tracking-[-0.03em] text-[#F2F2EE] select-none"
      >
        <span
          className="inline-block h-2.5 w-2.5 rounded-full bg-[#F2F2EE]"
          aria-hidden="true"
        />
        <span>{GREETINGS[index]}</span>
      </p>
    </div>
  )
}
