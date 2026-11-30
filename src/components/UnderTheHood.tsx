import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScanLine } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { Magnetic } from './Magnetic'

gsap.registerPlugin(ScrollTrigger)

export function UnderTheHood() {
  const { language, t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const telemetryRef = useRef<HTMLDivElement | null>(null)

  const [fps, setFps] = useState(60)
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }))
  const [scrollVelocity, setScrollVelocity] = useState(0)
  const [xrayMode, setXrayMode] = useState(false)

  // Live FPS calculation via requestAnimationFrame (throttled state update every ~350ms)
  useEffect(() => {
    let rafId = 0
    let frames = 0
    let lastSampleTime = performance.now()

    const tick = (now: number) => {
      frames += 1
      const elapsed = now - lastSampleTime
      if (elapsed >= 350) {
        const measured = Math.round((frames * 1000) / elapsed)
        setFps(Math.min(240, measured))
        frames = 0
        lastSampleTime = now
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  // Live viewport dimensions
  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Live scroll velocity (px/s) with idle decay back to 0
  useEffect(() => {
    let lastScrollY = window.scrollY
    let lastTime = performance.now()
    let decayTimeout = 0

    const handleScroll = () => {
      const now = performance.now()
      const currentY = window.scrollY
      const dt = Math.max(16, now - lastTime)
      const velocity = Math.round(Math.abs((currentY - lastScrollY) / dt) * 1000)

      lastScrollY = currentY
      lastTime = now
      setScrollVelocity(velocity)

      window.clearTimeout(decayTimeout)
      decayTimeout = window.setTimeout(() => {
        setScrollVelocity(0)
      }, 140)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.clearTimeout(decayTimeout)
    }
  }, [])

  // Mobile 3D perspective entrance for the telemetry block
  useEffect(() => {
    const section = sectionRef.current
    const telemetryEl = telemetryRef.current
    if (!section || !telemetryEl) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        telemetryEl,
        {
          y: 28,
          rotateX: 12,
          opacity: 0,
          transformOrigin: 'center bottom',
        },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: telemetryEl,
            start: 'top 88%',
            once: true,
          },
        },
      )
    })

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        telemetryEl,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: telemetryEl,
            start: 'top 84%',
            once: true,
          },
        },
      )
    })

    return () => mm.revert()
  }, [language])

  return (
    <section
      ref={sectionRef}
      id="under-the-hood"
      data-xray={xrayMode ? 'true' : 'false'}
      aria-labelledby="under-the-hood-heading"
      className="relative w-full border-t border-[var(--border-color)] bg-[var(--bg-secondary)] px-5 py-20 text-[var(--text-primary)] transition-colors duration-500 sm:px-10 sm:py-28 lg:px-14 lg:py-32"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-12">
        {/* Section header */}
        <div
          data-xray-box
          className="relative flex flex-col gap-4 lg:max-w-3xl"
        >
          {xrayMode && (
            <span className="pointer-events-none absolute -top-5 left-0 font-mono text-[10px] tracking-[0.12em] text-[var(--accent)] uppercase">
              &lt;Header · max-w-3xl&gt;
            </span>
          )}
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors duration-500">
            {t.underTheHood.eyebrow}
          </p>
          <h2
            id="under-the-hood-heading"
            className="text-[clamp(1.85rem,4vw,3.35rem)] leading-[1.06] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500"
          >
            {t.underTheHood.heading}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] transition-colors duration-500 sm:text-base">
            {t.underTheHood.subtitle}
          </p>
        </div>

        {/* Live Telemetry Bar */}
        <div className="[perspective:1000px]">
          <div
            ref={telemetryRef}
            data-xray-box
            className="relative grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--border-color)] will-change-transform lg:grid-cols-4"
          >
            {xrayMode && (
              <span className="pointer-events-none absolute top-1.5 right-2.5 z-10 font-mono text-[9px] tracking-[0.12em] text-[var(--accent)] uppercase">
                TelemetryBar · RAF
              </span>
            )}

            {/* FPS */}
            <div className="flex flex-col justify-between gap-2 bg-[var(--surface-layer-1)] px-4 py-4 sm:px-6 sm:py-5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                {t.underTheHood.fpsLabel}
              </span>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-xl font-medium tabular-nums text-[var(--text-primary)] sm:text-2xl">
                  {fps}
                </span>
                <span className="text-[11px] text-[var(--accent)]">Hz</span>
              </div>
            </div>

            {/* Viewport */}
            <div className="flex flex-col justify-between gap-2 bg-[var(--surface-layer-1)] px-4 py-4 sm:px-6 sm:py-5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                {t.underTheHood.viewportLabel}
              </span>
              <p className="font-mono text-base font-medium tabular-nums text-[var(--text-primary)] sm:text-xl">
                {viewport.width}
                <span className="mx-1 text-[var(--text-secondary)]">×</span>
                {viewport.height}
              </p>
            </div>

            {/* Scroll Velocity */}
            <div className="flex flex-col justify-between gap-2 bg-[var(--surface-layer-1)] px-4 py-4 sm:px-6 sm:py-5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                {t.underTheHood.velocityLabel}
              </span>
              <div className="flex items-baseline gap-1.5 font-mono">
                <span className="text-xl font-medium tabular-nums text-[var(--text-primary)] sm:text-2xl">
                  {scrollVelocity}
                </span>
                <span className="text-[11px] text-[var(--text-secondary)]">
                  px/s
                </span>
              </div>
            </div>

            {/* X-Ray / Blueprint Toggle */}
            <div className="flex items-center justify-between bg-[var(--surface-layer-1)] px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                  {t.underTheHood.xrayLabel}
                </span>
                <span
                  className={`font-mono text-xs uppercase ${
                    xrayMode
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  {xrayMode
                    ? t.underTheHood.xrayActive
                    : t.underTheHood.xrayInactive}
                </span>
              </div>

              <Magnetic strength={0.22}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={xrayMode}
                  aria-label={`${t.underTheHood.xrayLabel} blueprint mode`}
                  onClick={() => setXrayMode((prev) => !prev)}
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00] ${
                    xrayMode
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[#F2F2EE]'
                      : 'border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  <ScanLine className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
