import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useXRay } from '../context/XRayContext'

interface InspectedNode {
  label: string
  width: number
  height: number
  isHitbox: boolean
}

export function XRayHUD() {
  const { t } = useLanguage()
  const { setXRay } = useXRay()
  const hudRef = useRef<HTMLDivElement | null>(null)

  const [fps, setFps] = useState(60)
  const [scrollPercent, setScrollPercent] = useState(() => {
    if (typeof window === 'undefined') return 0
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    )
    return Math.min(100, Math.round((window.scrollY / maxScroll) * 100))
  })
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }))
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [inspected, setInspected] = useState<InspectedNode | null>(null)

  // Subtle entrance animation
  useEffect(() => {
    const hud = hudRef.current
    if (!hud) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        hud,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' },
      )
    }, hud)

    return () => ctx.revert()
  }, [])

  // Live FPS via requestAnimationFrame
  useEffect(() => {
    let rafId = 0
    let frames = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      frames += 1
      const elapsed = now - lastTime
      if (elapsed >= 350) {
        setFps(Math.min(240, Math.round((frames * 1000) / elapsed)))
        frames = 0
        lastTime = now
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  // Live Scroll %, Viewport & Desktop Mouse + Hover Inspector
  useEffect(() => {
    const isDesktopFine = window.matchMedia(
      '(min-width: 768px) and (pointer: fine)',
    ).matches

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      setScrollPercent(
        Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100))),
      )
    }

    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })
      handleScroll()
    }

    const handlePointerMove = (event: PointerEvent) => {
      setMouse({
        x: Math.round(event.clientX),
        y: Math.round(event.clientY),
      })

      const target = event.target as HTMLElement | null
      if (!target || hudRef.current?.contains(target)) {
        return
      }

      const hitboxEl = target.closest<HTMLElement>('[data-xray-hitbox]')
      const xrayEl = hitboxEl ?? target.closest<HTMLElement>('[data-xray]')

      if (!xrayEl) {
        setInspected(null)
        return
      }

      const isHitbox = Boolean(hitboxEl)
      const label =
        (isHitbox
          ? xrayEl.getAttribute('data-xray-hitbox')
          : xrayEl.getAttribute('data-xray')) ?? ''
      const rect = xrayEl.getBoundingClientRect()

      setInspected({
        label,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        isHitbox,
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })

    if (isDesktopFine) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
    }

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      if (isDesktopFine) {
        window.removeEventListener('pointermove', handlePointerMove)
      }
    }
  }, [])

  return (
    <aside
      ref={hudRef}
      role="status"
      aria-label="X-Ray Engineering Inspector HUD"
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-[70] w-[min(94vw,760px)] -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--accent)] bg-[#0D0D0F]/92 font-mono text-[11px] text-[#F2F2EE] shadow-2xl backdrop-blur-md"
    >
      {/* Desktop-only live hover inspector line */}
      {inspected && (
        <div className="hidden items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-4 py-1.5 md:flex">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                inspected.isHitbox ? 'bg-[#A855F7]' : 'bg-[var(--accent)]'
              }`}
              aria-hidden="true"
            />
            <span className="text-[10px] tracking-[0.12em] text-[#F2F2EE]/50 uppercase">
              {t.xray.inspectingLabel}:
            </span>
            <span className="truncate text-[#F2F2EE]">{inspected.label}</span>
          </div>
          <span className="shrink-0 tabular-nums text-[var(--accent)]">
            {inspected.width} × {inspected.height}px
          </span>
        </div>
      )}

      {/* Main compact telemetry bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3.5 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 tabular-nums">
          <span>
            <span className="text-[#F2F2EE]/45">FPS </span>
            <span className="text-[var(--accent)]">{fps}</span>
          </span>

          <span>
            <span className="text-[#F2F2EE]/45">{t.xray.scrollLabel} </span>
            <span>{scrollPercent}%</span>
          </span>

          <span>
            <span className="text-[#F2F2EE]/45">VP </span>
            <span>
              {viewport.width}×{viewport.height}
            </span>
          </span>

          <span className="hidden md:inline">
            <span className="text-[#F2F2EE]/45">XY </span>
            <span>
              {mouse.x},{mouse.y}
            </span>
          </span>

          <span className="hidden items-center gap-1.5 text-[10px] text-[#F2F2EE]/65 sm:inline-flex">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#EC4899] motion-safe:animate-pulse"
              aria-hidden="true"
            />
            <span>{t.xray.bezierActive}</span>
          </span>
        </div>

        {/* Quick exit button */}
        <button
          type="button"
          onClick={() => setXRay(false)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#FFFFFF] uppercase transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
          <span>{t.xray.exitButton}</span>
        </button>
      </div>
    </aside>
  )
}
