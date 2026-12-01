import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight, Moon, ScanLine, Sun } from 'lucide-react'

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  )
}
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import { useXRay } from '../context/XRayContext'
import {
  ARCHITECTURE_MODULES,
  PORTFOLIO_REPO_URL,
  localize,
} from '../data/portfolioData'
import type { ArchitectureModuleId } from '../data/portfolioData'
import { Magnetic } from './Magnetic'

gsap.registerPlugin(ScrollTrigger)

export function UnderTheHood() {
  const { language, t } = useLanguage()
  const { isDark, toggleTheme } = useTheme()
  const { isXRay, toggleXRay } = useXRay()

  const sectionRef = useRef<HTMLElement | null>(null)
  const telemetryRef = useRef<HTMLDivElement | null>(null)
  const labDetailRef = useRef<HTMLDivElement | null>(null)

  const [fps, setFps] = useState(60)
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }))
  const [scrollVelocity, setScrollVelocity] = useState(0)
  const [activeModuleId, setActiveModuleId] =
    useState<ArchitectureModuleId>('curtain')
  const [curveAmount, setCurveAmount] = useState(68)
  const [isCoarsePointer, setIsCoarsePointer] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: coarse)').matches
      : false,
  )

  const activeModule =
    ARCHITECTURE_MODULES.find((mod) => mod.id === activeModuleId) ??
    ARCHITECTURE_MODULES[0]

  // Live FPS calculation via requestAnimationFrame (throttled every ~350ms)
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

  // Live viewport dimensions & pointer capability
  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: coarse)')
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    const handlePointerChange = () => {
      setIsCoarsePointer(pointerQuery.matches)
    }

    window.addEventListener('resize', handleResize, { passive: true })
    pointerQuery.addEventListener('change', handlePointerChange)

    return () => {
      window.removeEventListener('resize', handleResize)
      pointerQuery.removeEventListener('change', handlePointerChange)
    }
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

  // Smooth GSAP transition when switching Architecture Lab pillars
  useEffect(() => {
    const detailEl = labDetailRef.current
    if (!detailEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        detailEl,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
      )
    }, detailEl)

    return () => ctx.revert()
  }, [activeModuleId])

  // Bézier curtain scrubber geometry
  const baseLineY = 92
  const controlY = Math.round(baseLineY + (curveAmount / 100) * 116)
  const apexY = Math.round((baseLineY + controlY) / 2)
  const liveCurvePath = `M0 0 L400 0 L400 ${baseLineY} Q200 ${controlY} 0 ${baseLineY} Z`
  const velocityBarWidth = Math.min(100, Math.round((scrollVelocity / 2400) * 100))

  return (
    <section
      ref={sectionRef}
      id="under-the-hood"
      aria-labelledby="under-the-hood-heading"
      data-xray="<What am I looking at? /> • Telemetry Lab"
      className="relative w-full border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/55 px-5 py-20 text-[var(--text-primary)] transition-colors duration-500 sm:px-10 sm:py-28 lg:px-14 lg:py-32"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-12">
        {/* Section header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="relative flex flex-col gap-4 lg:max-w-3xl">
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

          <Magnetic strength={0.2}>
            <a
              href={PORTFOLIO_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface-layer-1)] px-4 py-2.5 font-mono text-xs tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>{t.projects.viewGithub}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
          </Magnetic>
        </div>

        {/* Live Telemetry Bar */}
        <div className="[perspective:1000px]">
          <div
            ref={telemetryRef}
            className="relative grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--border-color)] will-change-transform lg:grid-cols-4"
          >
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
                    isXRay
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  {isXRay
                    ? t.underTheHood.xrayActive
                    : t.underTheHood.xrayInactive}
                </span>
              </div>

              <Magnetic strength={0.22}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isXRay}
                  aria-label={`${t.underTheHood.xrayLabel} blueprint mode`}
                  onClick={toggleXRay}
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                    isXRay
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[#F2F2EE]'
                      : 'border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  <ScanLine
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Interactive Architecture Lab */}
        <div className="relative flex flex-col gap-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-layer-1)] p-5 transition-colors duration-500 sm:p-8 lg:p-10">

          <div className="flex flex-col gap-4 border-b border-[var(--border-color)] pb-5">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
              {t.underTheHood.labEyebrow}
            </p>

            {/* Editorial pillar selector */}
            <div
              role="tablist"
              aria-label={t.underTheHood.labEyebrow}
              className="grid grid-cols-2 gap-2 lg:grid-cols-4"
            >
              {ARCHITECTURE_MODULES.map((mod) => {
                const isSelected = mod.id === activeModuleId
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveModuleId(mod.id)}
                    className={`flex cursor-pointer flex-col items-start gap-1 rounded-xl border px-3.5 py-3 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--accent)]/8 text-[var(--text-primary)]'
                        : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--text-primary)]/35 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--accent)] uppercase">
                      {mod.tag}
                    </span>
                    <span className="text-sm font-medium leading-snug">
                      {localize(mod.title, language)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Active pillar dissection + interactive sandbox */}
          <div
            ref={labDetailRef}
            role="tabpanel"
            className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10"
          >
            {/* Technical explanation */}
            <div className="relative space-y-5 lg:col-span-6">
              <p className="text-base leading-relaxed font-medium text-[var(--text-primary)] sm:text-lg">
                {localize(activeModule.summary, language)}
              </p>

              <ul className="space-y-3">
                {activeModule.details[language].map((detail, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 font-mono text-xs text-[var(--text-primary)]">
                <code>{activeModule.snippet}</code>
              </div>
            </div>

            {/* Interactive sandbox panel */}
            <div className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5 sm:p-6 lg:col-span-6">

              {/* 1. Curtain Morphing SVG Bézier Scrubber */}
              {activeModuleId === 'curtain' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                    <span>{t.underTheHood.scrubberLabel}</span>
                    <span className="tabular-nums text-[var(--accent)]">
                      Q 200 {controlY}
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
                    <svg
                      viewBox="0 0 400 175"
                      className="block h-44 w-full"
                      aria-label="Interactive Bézier curtain preview"
                    >
                      <path
                        d={liveCurvePath}
                        className="fill-[#141416] dark:fill-[#F2F2EE]"
                      />
                      {/* Bézier control guides */}
                      <line
                        x1="0"
                        y1={baseLineY}
                        x2="200"
                        y2={controlY}
                        stroke="var(--accent)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        opacity="0.7"
                      />
                      <line
                        x1="400"
                        y1={baseLineY}
                        x2="200"
                        y2={controlY}
                        stroke="var(--accent)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        opacity="0.7"
                      />
                      <circle cx="200" cy={apexY} r="3.5" fill="var(--accent)" />
                      <circle
                        cx="200"
                        cy={Math.min(168, controlY)}
                        r="4.5"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                      <span>{t.underTheHood.scrubberFlat} (0%)</span>
                      <span>
                        {t.underTheHood.scrubberCurveDepth}: {curveAmount}%
                      </span>
                      <span>{t.underTheHood.scrubberCurved} (100%)</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={curveAmount}
                      onChange={(e) => setCurveAmount(Number(e.target.value))}
                      aria-label={t.underTheHood.scrubberLabel}
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--border-color)] accent-[var(--accent)]"
                    />
                  </div>
                </div>
              )}

              {/* 2. WebGL & Dynamic Colorimetry */}
              {activeModuleId === 'webgl' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                        {t.underTheHood.webglThemeLabel}
                      </p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {isDark
                          ? t.underTheHood.webglMaterialDark
                          : t.underTheHood.webglMaterialLight}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-color)] px-3.5 py-2 font-mono text-[11px] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {isDark ? (
                        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{isDark ? t.nav.themeLight : t.nav.themeDark}</span>
                    </button>
                  </div>

                  {/* Material swatch comparison */}
                  <div className="grid grid-cols-2 gap-3">
                    <div
                      className={`rounded-xl border p-4 transition-colors duration-300 ${
                        !isDark
                          ? 'border-[var(--accent)]'
                          : 'border-[var(--border-color)] opacity-55'
                      }`}
                    >
                      <div className="mb-3 h-10 w-full rounded-lg border border-black/10 bg-[#DCDCD6]" />
                      <p className="font-mono text-[11px] text-[var(--text-primary)]">
                        Light · #DCDCD6
                      </p>
                      <p className="font-mono text-[10px] text-[var(--text-secondary)]">
                        roughness 0.82
                      </p>
                    </div>
                    <div
                      className={`rounded-xl border p-4 transition-colors duration-300 ${
                        isDark
                          ? 'border-[var(--accent)]'
                          : 'border-[var(--border-color)] opacity-55'
                      }`}
                    >
                      <div className="mb-3 h-10 w-full rounded-lg border border-white/10 bg-[#1D1D22]" />
                      <p className="font-mono text-[11px] text-[var(--text-primary)]">
                        Dark · #1D1D22
                      </p>
                      <p className="font-mono text-[10px] text-[var(--text-secondary)]">
                        roughness 0.52
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-secondary)]">
                    <span>{t.underTheHood.webglDprLabel}</span>
                    <span className="text-[var(--text-primary)]">
                      {viewport.width < 768 ? '[1, 1.5] Mobile' : '[1, 2] Desktop'}
                    </span>
                  </div>
                </div>
              )}

              {/* 3. Scroll Choreography Pipeline */}
              {activeModuleId === 'scroll' && (
                <div className="space-y-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                    {t.underTheHood.scrollPipelineLabel}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      'Lenis RAF',
                      'gsap.ticker',
                      'ScrollTrigger',
                      'matchMedia()',
                    ].map((stage, idx) => (
                      <div key={stage} className="flex items-center gap-2">
                        <span className="rounded-lg border border-[var(--border-color)] bg-[var(--surface-layer-1)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]">
                          {stage}
                        </span>
                        {idx < 3 && (
                          <ArrowRight
                            className="h-3.5 w-3.5 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 border-t border-[var(--border-color)] pt-4">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[var(--text-secondary)]">
                        {t.underTheHood.velocityLabel}
                      </span>
                      <span className="tabular-nums text-[var(--text-primary)]">
                        {scrollVelocity} px/s
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-color)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-150"
                        style={{ width: `${Math.max(4, velocityBarWidth)}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Magnetic Physics & Safe Areas */}
              {activeModuleId === 'magnetic' && (
                <div className="flex flex-col items-center gap-5 py-2 text-center">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                    {t.underTheHood.magneticPadLabel}
                  </p>

                  <Magnetic strength={0.45}>
                    <div className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--accent)]/10 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
                      quickTo
                    </div>
                  </Magnetic>

                  <p className="text-xs text-[var(--text-secondary)]">
                    {t.underTheHood.magneticPadHint}
                  </p>

                  <div className="flex w-full flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-secondary)]">
                    <span>
                      {isCoarsePointer
                        ? t.underTheHood.pointerCoarse
                        : t.underTheHood.pointerFine}
                    </span>
                    <span className="text-[var(--text-primary)]">
                      100dvh · safe-area
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
