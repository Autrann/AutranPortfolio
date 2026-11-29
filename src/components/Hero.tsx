import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HeroCanvas } from './HeroCanvas'

gsap.registerPlugin(ScrollTrigger)

interface HeroProps {
  ready: boolean
}

function formatSlpTime(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Mexico_City',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const titleLineRefs = useRef<Array<HTMLSpanElement | null>>([])
  const metaRef = useRef<HTMLDivElement | null>(null)
  const bottomRef = useRef<HTMLDivElement | null>(null)
  const scrollCueRef = useRef<HTMLDivElement | null>(null)

  const [localTime, setLocalTime] = useState(() => formatSlpTime(new Date()))

  // Live local clock (San Luis Potosí, MX)
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setLocalTime(formatSlpTime(new Date()))
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [])

  // Kinetic entrance reveal triggered when Preloader completes
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const lines = titleLineRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null,
    )
    const metaEl = metaRef.current
    const bottomEl = bottomRef.current
    const scrollCueEl = scrollCueRef.current

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(lines, { yPercent: 0, opacity: 1 })
        if (metaEl) gsap.set(metaEl, { opacity: 1, y: 0 })
        if (bottomEl) gsap.set(bottomEl, { opacity: 1, y: 0 })
        if (scrollCueEl) gsap.set(scrollCueEl, { opacity: 1, y: 0 })
        return
      }

      if (!ready) {
        gsap.set(lines, { yPercent: 110 })
        if (metaEl) gsap.set(metaEl, { opacity: 0, y: 12 })
        if (bottomEl) gsap.set(bottomEl, { opacity: 0, y: 20 })
        if (scrollCueEl) gsap.set(scrollCueEl, { opacity: 0, y: 10 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo(
        lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.1,
        },
        0,
      )

      if (metaEl) {
        tl.fromTo(
          metaEl,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          0.25,
        )
      }

      if (bottomEl) {
        tl.fromTo(
          bottomEl,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          0.32,
        )
      }

      if (scrollCueEl) {
        tl.fromTo(
          scrollCueEl,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          0.55,
        )
      }
    }, section)

    return () => ctx.revert()
  }, [ready])

  // Fade out scroll indicator smoothly on scroll via ScrollTrigger
  useEffect(() => {
    const section = sectionRef.current
    const scrollCueEl = scrollCueRef.current
    if (!section || !scrollCueEl || !ready) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.to(scrollCueEl, {
        opacity: 0,
        y: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=200',
          scrub: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [ready])

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F2F2EE] text-[#111111]"
    >
      {/* Interactive Three.js sculpture layer */}
      <HeroCanvas />

      {/* Editorial foreground content (pointer-events-none so 3D remains interactive) */}
      <div className="pointer-events-none relative z-10 flex min-h-[100svh] w-full flex-col justify-between px-5 pt-24 pb-8 sm:px-10 sm:pt-28 sm:pb-10 lg:px-14">
        {/* Top metadata bar */}
        <div
          ref={metaRef}
          className="flex flex-col gap-2 border-t border-[#111111]/12 pt-4 font-mono text-[11px] tracking-[0.14em] text-[#555555] uppercase sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#FF4D00] opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF4D00]" />
            </span>
            <span>
              San Luis Potosí, MX{' '}
              <span className="hidden sm:inline">— Available for projects</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#555555]">
            <span className="hidden md:inline">22.1565° N, 100.9855° W</span>
            <span className="tabular-nums text-[#111111]">
              {localTime} <span className="text-[#555555]">CST</span>
            </span>
          </div>
        </div>

        {/* Center massive kinetic title */}
        <div className="my-auto flex flex-col items-center justify-center py-8 text-center sm:py-12">
          <h1 className="flex flex-col items-center text-[clamp(3.2rem,11vw,10rem)] leading-[0.88] font-semibold tracking-tighter text-[#111111] uppercase select-none">
            <span className="block overflow-hidden pb-[0.06em]">
              <span
                ref={(el) => {
                  titleLineRefs.current[0] = el
                }}
                className="block will-change-transform"
              >
                Luis
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span
                ref={(el) => {
                  titleLineRefs.current[1] = el
                }}
                className="block will-change-transform"
              >
                Montes
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom discipline blocks + discreet center scroll cue */}
        <div className="relative flex flex-col gap-6">
          <div
            ref={bottomRef}
            className="flex flex-col gap-5 border-t border-[#111111]/12 pt-5 md:flex-row md:items-end md:justify-between md:gap-8 md:pt-6"
          >
            {/* Block 01 */}
            <div className="max-w-xs space-y-1.5">
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#111111] uppercase">
                <span className="text-[#FF4D00]">01</span> / Software Engineering
              </p>
              <p className="text-sm leading-relaxed text-[#555555]">
                Fullstack systems, mobile apps &amp; scalable APIs
              </p>
            </div>

            {/* Block 02 */}
            <div className="max-w-xs space-y-1.5 border-t border-[#111111]/12 pt-5 md:border-t-0 md:pt-0 md:text-right">
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#111111] uppercase">
                <span className="text-[#FF4D00]">02</span> / Data &amp; Operations
              </p>
              <p className="text-sm leading-relaxed text-[#555555]">
                Analytics pipelines, automation &amp; predictive models
              </p>
            </div>
          </div>

          {/* Discreet scroll indicator */}
          <div
            ref={scrollCueRef}
            className="flex flex-col items-center gap-2 pt-1 md:pointer-events-none md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          >
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#555555] uppercase">
              ( Scroll )
            </span>
            <span className="relative block h-7 w-px overflow-hidden bg-[#111111]/15">
              <span className="hero-scroll-runner absolute top-0 left-0 h-1/2 w-full bg-[#FF4D00]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
