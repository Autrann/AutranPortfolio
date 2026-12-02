import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import gsap from 'gsap'
import { Moon, ScanLine, Sun } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useNavMorph } from '../context/NavMorphContext'
import { useTheme } from '../context/ThemeContext'
import { useXRay } from '../context/XRayContext'
import { Magnetic } from './Magnetic'

interface NavItemConfig {
  id: 'home' | 'about' | 'experience' | 'projects' | 'underTheHood' | 'contact'
  href: string
}

const NAV_ITEMS: readonly NavItemConfig[] = [
  { id: 'home', href: '#home' },
  { id: 'about', href: '#about' },
  { id: 'experience', href: '#experience' },
  { id: 'projects', href: '#projects' },
  { id: 'underTheHood', href: '#under-the-hood' },
  { id: 'contact', href: '#contact' },
]

interface NavigationProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  onNavigate?: (href: string) => void
}

export function Navigation({
  isOpen,
  onOpenChange,
  onNavigate,
}: NavigationProps) {
  const { language, setLanguage, toggleLanguage, t } = useLanguage()
  const { isDark, toggleTheme } = useTheme()
  const { isXRay, toggleXRay } = useXRay()
  const { isMenuCondensed, menuButtonRef, isDrawerOpenRef } = useNavMorph()

  const rootRef = useRef<HTMLDivElement | null>(null)
  const backdropRef = useRef<HTMLDivElement | null>(null)
  const panelRef = useRef<HTMLElement | null>(null)
  const curvePathRef = useRef<SVGPathElement | null>(null)
  const linkListRef = useRef<HTMLUListElement | null>(null)
  const linkItemRefs = useRef<Array<HTMLLIElement | null>>([])
  const indicatorRef = useRef<HTMLSpanElement | null>(null)
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null)
  const menuBtnAnimRef = useRef<HTMLDivElement | null>(null)
  const ctxRef = useRef<gsap.Context | null>(null)
  const hasMountedRef = useRef(false)
  const hasButtonMountedRef = useRef(false)

  const isButtonVisible = isMenuCondensed || isOpen

  // Keep drawer state synced in shared ref so Hero ScrollTrigger never hides button while open
  useEffect(() => {
    isDrawerOpenRef.current = isOpen
  }, [isOpen, isDrawerOpenRef])

  // Elastic pop-in when 5 spheres finish condensing, brisk shrink when scrolling back to Hero
  useEffect(() => {
    const btnWrap = menuBtnAnimRef.current
    if (!btnWrap) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (!hasButtonMountedRef.current) {
      hasButtonMountedRef.current = true
      gsap.set(btnWrap, {
        scale: isButtonVisible ? 1 : 0,
        opacity: isButtonVisible ? 1 : 0,
      })
      return
    }

    if (prefersReducedMotion) {
      gsap.set(btnWrap, {
        scale: isButtonVisible ? 1 : 0,
        opacity: isButtonVisible ? 1 : 0,
      })
      return
    }

    if (isButtonVisible) {
      gsap.fromTo(
        btnWrap,
        { scale: 0.35, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.85,
          ease: 'elastic.out(1.2, 0.4)',
          overwrite: 'auto',
        },
      )
    } else {
      gsap.to(btnWrap, {
        scale: 0,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
        overwrite: 'auto',
      })
    }
  }, [isButtonVisible])

  const [activeId, setActiveId] = useState<NavItemConfig['id']>(NAV_ITEMS[0].id)
  const [hoveredId, setHoveredId] = useState<NavItemConfig['id'] | null>(null)
  const [viewportHeight, setViewportHeight] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight : 900,
  )

  const currentIndicatorId = hoveredId ?? activeId

  const closeMenu = useCallback(() => {
    onOpenChange(false)
    toggleButtonRef.current?.focus()
  }, [onOpenChange])

  // Track viewport height for the left-edge SVG curve
  useEffect(() => {
    const handleResize = () => {
      setViewportHeight(window.innerHeight)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Close menu on Escape key
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, closeMenu])

  // Create a single GSAP context for the component lifecycle and set initial closed state
  useEffect(() => {
    const panel = panelRef.current
    const backdrop = backdropRef.current
    if (!panel || !backdrop) return

    const ctx = gsap.context(() => {
      gsap.set(panel, { xPercent: 100, x: 100 })
      gsap.set(backdrop, { opacity: 0, pointerEvents: 'none' })
    }, rootRef)

    ctxRef.current = ctx

    return () => {
      ctx.revert()
      ctxRef.current = null
    }
  }, [])

  // Animate drawer entry and exit with curved left SVG edge
  useEffect(() => {
    const panel = panelRef.current
    const backdrop = backdropRef.current
    const pathEl = curvePathRef.current
    const ctx = ctxRef.current
    if (!panel || !backdrop || !pathEl || !ctx) return

    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const h = window.innerHeight
    const curvedPath = `M100 0 L100 ${h} Q-100 ${h / 2} 100 0`
    const flatPath = `M100 0 L100 ${h} Q100 ${h / 2} 100 0`

    const linkElements = linkItemRefs.current.filter(
      (el): el is HTMLLIElement => el !== null,
    )

    ctx.add(() => {
      gsap.killTweensOf([panel, backdrop, pathEl, ...linkElements])

      if (prefersReducedMotion) {
        if (isOpen) {
          gsap.set(panel, { xPercent: 0, x: 0 })
          gsap.set(pathEl, { attr: { d: flatPath } })
          gsap.set(backdrop, { opacity: 1, pointerEvents: 'auto' })
          gsap.set(linkElements, { opacity: 1, x: 0 })
        } else {
          gsap.set(panel, { xPercent: 100, x: 100 })
          gsap.set(pathEl, { attr: { d: curvedPath } })
          gsap.set(backdrop, { opacity: 0, pointerEvents: 'none' })
        }
        return
      }

      if (isOpen) {
        gsap.set(pathEl, { attr: { d: curvedPath } })

        const tl = gsap.timeline()
        tl.to(
          backdrop,
          {
            opacity: 1,
            pointerEvents: 'auto',
            duration: 0.5,
            ease: 'power2.out',
          },
          0,
        )
          .to(
            panel,
            {
              xPercent: 0,
              x: 0,
              duration: 0.85,
              ease: 'power4.inOut',
            },
            0,
          )
          .to(
            pathEl,
            {
              attr: { d: flatPath },
              duration: 0.85,
              ease: 'power4.inOut',
            },
            0,
          )
          .fromTo(
            linkElements,
            { x: 64, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.055,
              ease: 'power3.out',
            },
            0.22,
          )
      } else {
        const tl = gsap.timeline()
        tl.to(
          backdrop,
          {
            opacity: 0,
            pointerEvents: 'none',
            duration: 0.45,
            ease: 'power2.inOut',
          },
          0,
        )
          .to(
            panel,
            {
              xPercent: 100,
              x: 100,
              duration: 0.75,
              ease: 'power4.inOut',
            },
            0,
          )
          .to(
            pathEl,
            {
              attr: { d: curvedPath },
              duration: 0.75,
              ease: 'power4.inOut',
            },
            0,
          )
      }
    })
  }, [isOpen])

  // Move the circular indicator smoothly to the active or hovered link
  useEffect(() => {
    const indicator = indicatorRef.current
    const ctx = ctxRef.current
    if (!indicator || !ctx) return

    const targetIndex = NAV_ITEMS.findIndex(
      (item) => item.id === currentIndicatorId,
    )
    const targetItem = linkItemRefs.current[targetIndex]
    if (!targetItem) return

    const targetY =
      targetItem.offsetTop +
      targetItem.offsetHeight / 2 -
      indicator.offsetHeight / 2

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    ctx.add(() => {
      gsap.to(indicator, {
        y: targetY,
        duration: prefersReducedMotion ? 0 : 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    })
  }, [currentIndicatorId, isOpen, language])

  const handleLinkClick = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    item: NavItemConfig,
  ) => {
    event.preventDefault()
    setActiveId(item.id)
    onOpenChange(false)
    onNavigate?.(item.href)
  }

  const handleHomeClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setActiveId('home')
    if (isOpen) onOpenChange(false)
    onNavigate?.('#home')
  }

  const initialCurvePath = `M100 0 L100 ${viewportHeight} Q-100 ${viewportHeight / 2} 100 0`

  return (
    <div ref={rootRef}>
      {/* Top-left minimalist editorial signature */}
      <header className="pointer-events-none fixed top-0 left-0 z-40 flex w-full items-center justify-between px-5 py-6 sm:px-10 sm:py-8">
        <Magnetic strength={0.22} className="pointer-events-auto">
          <a
            href="#home"
            onClick={handleHomeClick}
            className="group inline-flex items-center gap-2 text-sm font-medium tracking-[-0.01em] text-[var(--text-primary)] transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span
              className="inline-block text-base leading-none transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:rotate-[360deg]"
              aria-hidden="true"
            >
              ©
            </span>
            <span className="relative inline-grid h-5 overflow-hidden">
              <span className="col-start-1 row-start-1 flex items-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                {t.nav.signatureDefault}
              </span>
              <span
                className="col-start-1 row-start-1 flex translate-y-full items-center text-[var(--text-secondary)] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0"
                aria-hidden="true"
              >
                {t.nav.signatureHover}
              </span>
            </span>
          </a>
        </Magnetic>
      </header>

      {/* Top-right floating controls (desktop discreet toggles + circular magnetic menu button) */}
      <div className="pointer-events-none fixed top-5 right-5 z-50 flex items-center gap-4 sm:top-7 sm:right-8">
        {/* Desktop-only discreet language & theme controls */}
        <div
          className={`hidden items-center gap-3 transition-opacity duration-300 md:flex ${
            isOpen ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'
          }`}
        >
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.nav.switchLanguage}
              className="flex h-9 cursor-pointer items-center gap-1.5 px-2 font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase transition-colors duration-300 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <span
                className={
                  language === 'es'
                    ? 'font-medium text-[var(--text-primary)]'
                    : 'opacity-45'
                }
              >
                ES
              </span>
              <span className="opacity-30" aria-hidden="true">
                /
              </span>
              <span
                className={
                  language === 'en'
                    ? 'font-medium text-[var(--text-primary)]'
                    : 'opacity-45'
                }
              >
                EN
              </span>
            </button>
          </Magnetic>

          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </Magnetic>
        </div>

        {/* Reserved circular slot where the 5 Hero spheres condense into the menu button */}
        <div
          ref={menuButtonRef}
          className="relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16"
        >
          <div
            ref={menuBtnAnimRef}
            className={`will-change-transform ${
              isButtonVisible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <Magnetic strength={0.4}>
              <button
                ref={toggleButtonRef}
                type="button"
                tabIndex={isButtonVisible ? 0 : -1}
                aria-hidden={!isButtonVisible}
                onClick={() => onOpenChange(!isOpen)}
                aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
                aria-expanded={isOpen}
                aria-controls="site-navigation-drawer"
                className={`group relative flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-full border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:h-16 sm:w-16 ${
                  isOpen
                    ? 'border-[var(--accent)] bg-[var(--accent)]'
                    : isDark
                      ? 'border-[#F2F2EE]/15 bg-[#F2F2EE] hover:border-[var(--accent)]'
                      : 'border-[#111111]/10 bg-[#111111] hover:border-[var(--accent)]'
                }`}
              >
                {/* Hover fill sweep */}
                <span
                  className={`pointer-events-none absolute inset-0 rounded-full bg-[var(--accent)] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    isOpen ? 'scale-100' : 'scale-0 group-hover:scale-100'
                  }`}
                  aria-hidden="true"
                />

                {/* Minimalist 2-line hamburger -> X */}
                <span className="relative z-10 flex h-4 w-5 flex-col items-center justify-center">
                  <span
                    className={`block h-[1.5px] w-5 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                      isOpen
                        ? 'translate-y-[0.75px] rotate-45 bg-[#F2F2EE]'
                        : isDark
                          ? '-translate-y-1 bg-[#111111] group-hover:bg-[#F2F2EE]'
                          : '-translate-y-1 bg-[#F2F2EE]'
                    }`}
                  />
                  <span
                    className={`block h-[1.5px] w-5 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                      isOpen
                        ? '-translate-y-[0.75px] -rotate-45 bg-[#F2F2EE]'
                        : isDark
                          ? 'translate-y-1 bg-[#111111] group-hover:bg-[#F2F2EE]'
                          : 'translate-y-1 bg-[#F2F2EE]'
                    }`}
                  />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Dimmed backdrop */}
      <div
        ref={backdropRef}
        onClick={closeMenu}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-[#0D0D0F]/50 backdrop-blur-[2px]"
      />

      {/* Full-height right-side navigation panel with curved SVG left edge */}
      <aside
        ref={panelRef}
        id="site-navigation-drawer"
        role="dialog"
        aria-modal={isOpen}
        aria-hidden={!isOpen}
        aria-label={t.nav.drawerLabel}
        className={`fixed top-0 right-0 z-40 h-[100dvh] w-[100vw] max-w-full bg-[#141416] text-[#F2F2EE] will-change-transform sm:w-[min(540px,85vw)] ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Animated liquid curve on left edge */}
        <svg
          className="pointer-events-none absolute top-0 -left-[99px] h-full w-[100px] fill-[#141416]"
          viewBox={`0 0 100 ${viewportHeight}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path ref={curvePathRef} d={initialCurvePath} />
        </svg>

        <div
          data-lenis-prevent
          className="flex h-full w-full flex-col justify-between gap-8 overflow-x-hidden overflow-y-auto px-6 pt-[calc(5rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-14 sm:pt-32 sm:pb-12"
        >
          {/* Top editorial label */}
          <div className="border-b border-[#F2F2EE]/12 pb-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#F2F2EE]/45 uppercase">
              {t.nav.drawerHeading}
            </p>
          </div>

          {/* Main typographic navigation links */}
          <nav aria-label={t.nav.primaryNavLabel} className="my-auto py-8">
            <ul
              ref={linkListRef}
              onMouseLeave={() => setHoveredId(null)}
              className="relative flex flex-col gap-3 pl-5 sm:gap-4 sm:pl-6"
            >
              {/* Active / hover sliding circular indicator */}
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 rounded-full bg-[var(--accent)] will-change-transform"
              />

              {NAV_ITEMS.map((item, idx) => {
                const isCurrent = currentIndicatorId === item.id
                return (
                  <li
                    key={item.id}
                    ref={(el) => {
                      linkItemRefs.current[idx] = el
                    }}
                    onMouseEnter={() => setHoveredId(item.id)}
                    className="max-w-full will-change-transform"
                  >
                    <Magnetic strength={0.18}>
                      <a
                        href={item.href}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={(event) => handleLinkClick(event, item)}
                        onFocus={() => setHoveredId(item.id)}
                        onBlur={() => setHoveredId(null)}
                        className={`group inline-flex items-baseline py-1 text-[clamp(1.75rem,6.5vw,3.35rem)] leading-[1.1] font-medium tracking-[-0.03em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                          isCurrent
                            ? 'text-[#F2F2EE]'
                            : 'text-[#F2F2EE]/60 hover:text-[#F2F2EE]'
                        }`}
                      >
                        <span>{t.nav.links[item.id]}</span>
                      </a>
                    </Magnetic>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Bottom controls (visible on mobile inside drawer) + editorial footer */}
          <div className="space-y-5 border-t border-[#F2F2EE]/12 pt-5">
            <div className="flex items-center justify-between md:hidden">
              {/* Mobile Language Switcher */}
              <div
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase"
                role="group"
                aria-label="Language"
              >
                <button
                  type="button"
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => setLanguage('es')}
                  className={`cursor-pointer px-1.5 py-1 transition-colors ${
                    language === 'es'
                      ? 'text-[#F2F2EE]'
                      : 'text-[#F2F2EE]/40 hover:text-[#F2F2EE]/75'
                  }`}
                >
                  ES
                </button>
                <span className="text-[#F2F2EE]/25" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => setLanguage('en')}
                  className={`cursor-pointer px-1.5 py-1 transition-colors ${
                    language === 'en'
                      ? 'text-[#F2F2EE]'
                      : 'text-[#F2F2EE]/40 hover:text-[#F2F2EE]/75'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Mobile Theme Switcher */}
              <button
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={toggleTheme}
                aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
                className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#F2F2EE]/75 uppercase transition-colors hover:text-[var(--accent)]"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>{t.nav.themeLight}</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>{t.nav.themeDark}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#F2F2EE]/45 uppercase">
              <span>Luis Autran</span>
              <button
                type="button"
                role="switch"
                aria-checked={isXRay}
                tabIndex={isOpen ? 0 : -1}
                onClick={toggleXRay}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] tracking-[0.12em] transition-colors duration-300 ${
                  isXRay
                    ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                    : 'border-[#F2F2EE]/15 text-[#F2F2EE]/60 hover:border-[var(--accent)] hover:text-[#F2F2EE]'
                }`}
              >
                <ScanLine className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                <span>{t.xray.toggleLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
