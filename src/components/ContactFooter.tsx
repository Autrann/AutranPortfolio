import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { CONTACT_DATA } from '../data/portfolioData'
import { Magnetic } from './Magnetic'

gsap.registerPlugin(ScrollTrigger)

interface ContactFooterProps {
  onBackToTop: () => void
}

interface RollLinkProps {
  href: string
  label: string
  external?: boolean
  download?: boolean
  icon?: ReactNode
  className?: string
}

function RollLink({
  href,
  label,
  external = false,
  download = false,
  icon,
  className = '',
}: RollLinkProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      download={download || undefined}
      className={`group inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${className}`.trim()}
    >
      <span className="relative inline-grid overflow-hidden leading-tight">
        <span className="col-start-1 row-start-1 block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] md:group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="col-start-1 row-start-1 block translate-y-full text-[var(--accent)] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] md:group-hover:translate-y-0"
        >
          {label}
        </span>
      </span>
      {icon && (
        <span className="shrink-0 transition-transform duration-300 ease-out md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5 md:group-hover:text-[var(--accent)]">
          {icon}
        </span>
      )}
    </a>
  )
}

function formatSlpClock(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Mexico_City',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

export function ContactFooter({ onBackToTop }: ContactFooterProps) {
  const { language, t } = useLanguage()
  const footerRef = useRef<HTMLElement | null>(null)
  const curvePathRef = useRef<SVGPathElement | null>(null)
  const headlineRef = useRef<HTMLHeadingElement | null>(null)
  const copyBtnRef = useRef<HTMLButtonElement | null>(null)
  const liquidFillRef = useRef<HTMLDivElement | null>(null)
  const brandWordmarkRef = useRef<HTMLParagraphElement | null>(null)
  const copyTimerRef = useRef<number | null>(null)

  const [copied, setCopied] = useState(false)
  const [isButtonHovered, setIsButtonHovered] = useState(false)
  const [localTime, setLocalTime] = useState(() => formatSlpClock(new Date()))

  const headlineWords = useMemo(
    () => t.contact.headline.split(' '),
    [t.contact.headline],
  )

  // Live San Luis Potosí clock
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setLocalTime(formatSlpClock(new Date()))
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [])

  // Clear copy timeout on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  // Scroll-linked SVG curtain curve, 3D kinetic words & giant brand parallax
  useEffect(() => {
    const footer = footerRef.current
    const curvePath = curvePathRef.current
    const headline = headlineRef.current
    const brandWordmark = brandWordmarkRef.current
    const liquidFill = liquidFillRef.current
    if (!footer) return

    const wordNodes = headline
      ? Array.from(headline.querySelectorAll<HTMLSpanElement>('[data-contact-word]'))
      : []

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const curvedPath = 'M0 0 L1440 0 L1440 16 Q720 124 0 16 Z'
    const flatPath = 'M0 0 L1440 0 L1440 0 Q720 0 0 0 Z'

    const ctx = gsap.context(() => {
      if (liquidFill) {
        gsap.set(liquidFill, { yPercent: 108, scale: 0.85 })
      }

      if (prefersReducedMotion) {
        if (curvePath) gsap.set(curvePath, { attr: { d: flatPath } })
        if (wordNodes.length > 0) {
          gsap.set(wordNodes, { opacity: 1, y: 0, rotateX: 0 })
        }
        if (brandWordmark) gsap.set(brandWordmark, { yPercent: 0, opacity: 1 })
        return
      }

      // 1. Scroll-linked SVG curve flattening (echo of Preloader)
      if (curvePath) {
        gsap.fromTo(
          curvePath,
          { attr: { d: curvedPath } },
          {
            attr: { d: flatPath },
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top bottom',
              end: 'top 22%',
              scrub: true,
            },
          },
        )
      }

      // 2. 3D kinetic word-by-word headline scrub
      if (headline && wordNodes.length > 0) {
        gsap.fromTo(
          wordNodes,
          {
            opacity: 0.15,
            y: 35,
            rotateX: 20,
            transformOrigin: 'center bottom',
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: headline,
              start: 'top 88%',
              end: 'top 38%',
              scrub: 0.8,
            },
          },
        )
      }

      // 3. Giant brand closing parallax reveal
      if (brandWordmark) {
        gsap.fromTo(
          brandWordmark,
          { yPercent: 48 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: brandWordmark,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          },
        )
      }
    }, footer)

    return () => ctx.revert()
  }, [language])

  // Liquid fill hover enter / exit (Dennis Snellenberg style)
  const handleButtonEnter = useCallback(() => {
    const fill = liquidFillRef.current
    if (!fill) return
    setIsButtonHovered(true)

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) {
      gsap.set(fill, { yPercent: 0, scale: 1.15 })
      return
    }

    gsap.fromTo(
      fill,
      { yPercent: 108, scale: 0.85 },
      {
        yPercent: 0,
        scale: 1.18,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      },
    )
  }, [])

  const handleButtonLeave = useCallback(() => {
    const fill = liquidFillRef.current
    if (!fill) return
    setIsButtonHovered(false)

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) {
      gsap.set(fill, { yPercent: 108, scale: 0.85 })
      return
    }

    gsap.to(fill, {
      yPercent: -115,
      scale: 0.85,
      duration: 0.4,
      ease: 'power3.in',
      overwrite: 'auto',
    })
  }, [])

  const handleCopyEmail = useCallback(async () => {
    const email = CONTACT_DATA.email
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    const btn = copyBtnRef.current
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (btn && !prefersReducedMotion) {
      gsap.fromTo(
        btn,
        { scale: 0.9 },
        { scale: 1, duration: 0.65, ease: 'elastic.out(1, 0.35)' },
      )
    }

    setCopied(true)
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false)
    }, 2000)
  }, [])

  return (
    <footer
      ref={footerRef}
      id="contact"
      aria-labelledby="contact-heading"
      data-xray="<ContactFooter /> • SVG Morph + RollLink"
      className="relative w-full overflow-x-hidden bg-transparent text-[var(--text-primary)] transition-colors duration-500"
    >
      {/* 1. Scroll-linked SVG curtain curve transition (echo of Preloader) */}
      <div
        className="pointer-events-none relative h-16 w-full overflow-hidden sm:h-24"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 124"
          preserveAspectRatio="none"
          className="block h-full w-full fill-[var(--bg-secondary)]/55 transition-colors duration-500"
        >
          <path
            ref={curvePathRef}
            d="M0 0 L1440 0 L1440 16 Q720 124 0 16 Z"
          />
        </svg>
      </div>

      {/* Main editorial footer container */}
      <div className="px-5 pt-10 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-10 sm:pt-16 lg:px-14 lg:pt-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 sm:gap-20">
          {/* Top CTA: availability + 3D kinetic headline + liquid-fill magnetic button */}
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl space-y-6">
              {/* Eyebrow + live availability badge */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs tracking-[0.16em] uppercase">
                <span className="text-[var(--text-secondary)]">
                  {t.contact.eyebrow}
                </span>
                <span className="inline-flex items-center gap-2 text-[var(--text-primary)]">
                  <span
                    className="relative flex h-2 w-2 shrink-0"
                    aria-hidden="true"
                  >
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                  </span>
                  <span>{t.hero.availability}</span>
                </span>
              </div>

              {/* 2. 3D kinetic word-by-word headline */}
              <div className="[perspective:1000px]">
                <h2
                  ref={headlineRef}
                  id="contact-heading"
                  className="max-w-4xl text-balance text-[clamp(2.25rem,6vw,5.25rem)] leading-[1.03] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500"
                >
                  {headlineWords.map((word, idx) => (
                    <span
                      key={`${language}-${idx}`}
                      data-contact-word
                      className="inline-block will-change-transform"
                    >
                      {word}
                      {idx < headlineWords.length - 1 ? '\u00A0' : ''}
                    </span>
                  ))}
                </h2>
              </div>
            </div>

            {/* 3. Magnetic circular button with Dennis Snellenberg liquid fill */}
            <div className="flex items-center justify-start lg:justify-end">
              <Magnetic strength={0.35}>
                <button
                  ref={copyBtnRef}
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={handleButtonEnter}
                  onMouseLeave={handleButtonLeave}
                  aria-live="polite"
                  className="relative flex h-32 w-32 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[var(--accent)] p-4 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:h-40 sm:w-40"
                >
                  {/* Rising/exiting circular liquid fill */}
                  <div
                    ref={liquidFillRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-[var(--text-primary)] will-change-transform"
                  />

                  <span
                    className={`relative z-10 flex flex-col items-center gap-1.5 transition-colors duration-300 ${
                      isButtonHovered
                        ? 'text-[var(--bg-primary)]'
                        : 'text-[#F2F2EE]'
                    }`}
                  >
                    {copied ? (
                      <Check
                        className="h-5 w-5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                    <span className="font-mono text-xs font-medium tracking-[0.12em] uppercase">
                      {copied ? t.contact.copied : t.contact.copyEmail}
                    </span>
                  </span>
                </button>
              </Magnetic>
            </div>
          </div>

          {/* 4. Text-Roll links: Direct email, GitHub, LinkedIn & Download CV */}
          <div className="grid gap-8 border-t border-[var(--border-color)] pt-10 md:grid-cols-12 md:items-center">
            {/* Large direct mailto */}
            <div className="space-y-2 md:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                {t.contact.directEmailLabel}
              </p>
              <RollLink
                href={`mailto:${CONTACT_DATA.email}`}
                label={CONTACT_DATA.email}
                className="text-lg font-medium tracking-[-0.01em] text-[var(--text-primary)] sm:text-2xl"
              />
            </div>

            {/* Socials with RollLink */}
            <div className="space-y-2 md:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                {t.contact.socialsLabel}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <RollLink
                  href={CONTACT_DATA.githubUrl}
                  label="GitHub"
                  external
                  icon={
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-60"
                      aria-hidden="true"
                    />
                  }
                  className="text-sm font-medium text-[var(--text-primary)] sm:text-base"
                />

                <RollLink
                  href={CONTACT_DATA.linkedinUrl}
                  label="LinkedIn"
                  external
                  icon={
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-60"
                      aria-hidden="true"
                    />
                  }
                  className="text-sm font-medium text-[var(--text-primary)] sm:text-base"
                />
              </div>
            </div>

            {/* Download CV button with RollLink */}
            <div className="flex md:col-span-3 md:justify-end">
              <Magnetic strength={0.22}>
                <RollLink
                  href={CONTACT_DATA.cvPath}
                  label={t.contact.downloadCv}
                  download
                  icon={
                    <Download
                      className="h-3.5 w-3.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  }
                  className="rounded-full border border-[var(--text-primary)] px-5 py-3 font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors duration-300 hover:border-[var(--accent)]"
                />
              </Magnetic>
            </div>
          </div>

          {/* Metadata bar: Local time + Back to top */}
          <div className="flex flex-col gap-5 border-t border-[var(--border-color)] pt-6 font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[var(--text-primary)]">© Luis Autran</span>
              <span className="opacity-35" aria-hidden="true">
                ·
              </span>
              <span>
                {CONTACT_DATA.location} — {t.contact.localTimeLabel}:{' '}
                <span className="tabular-nums text-[var(--text-primary)]">
                  {localTime} CST
                </span>
              </span>
            </div>

            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={onBackToTop}
                className="group inline-flex cursor-pointer items-center gap-2 text-[var(--text-primary)] transition-colors duration-300 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <span>{t.contact.backToTop}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-color)] transition-colors duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#F2F2EE]">
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            </Magnetic>
          </div>

          {/* 5. Massive editorial brand closing with scroll-linked parallax */}
          <div className="overflow-hidden pt-4 sm:pt-6" aria-hidden="true">
            <p
              ref={brandWordmarkRef}
              className="w-full text-center text-[clamp(3rem,13vw,12rem)] leading-[0.84] font-semibold tracking-tighter text-[var(--text-primary)]/[0.08] uppercase will-change-transform select-none"
            >
              LUIS AUTRAN
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
