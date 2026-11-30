import { useCallback, useEffect, useRef, useState } from 'react'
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
  const headlineRef = useRef<HTMLDivElement | null>(null)
  const copyTimerRef = useRef<number | null>(null)

  const [copied, setCopied] = useState(false)
  const [localTime, setLocalTime] = useState(() => formatSlpClock(new Date()))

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

  // Mobile 3D perspective entrance for the contact headline
  useEffect(() => {
    const footer = footerRef.current
    const headline = headlineRef.current
    if (!footer || !headline) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        headline,
        {
          y: 32,
          rotateX: 12,
          opacity: 0,
          transformOrigin: 'center bottom',
        },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 84%',
            once: true,
          },
        },
      )
    })

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        headline,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 82%',
            once: true,
          },
        },
      )
    })

    return () => mm.revert()
  }, [language])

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
      className="relative w-full border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-5 pt-20 pb-[calc(2rem+env(safe-area-inset-bottom))] text-[var(--text-primary)] transition-colors duration-500 sm:px-10 sm:pt-28 lg:px-14 lg:pt-36"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 sm:gap-20">
        {/* Top high-impact CTA block */}
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-5 [perspective:1000px] lg:max-w-3xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors duration-500">
              {t.contact.eyebrow}
            </p>
            <div ref={headlineRef} className="will-change-transform">
              <h2
                id="contact-heading"
                className="text-[clamp(2.2rem,6vw,5.5rem)] leading-[1.02] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500"
              >
                {t.contact.headline}
              </h2>
            </div>
          </div>

          {/* Primary circular magnetic copy-email button */}
          <div className="flex items-center justify-start lg:justify-end">
            <Magnetic strength={0.35}>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="group relative flex h-32 w-32 cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--accent)] p-4 text-center text-[#F2F2EE] transition-transform duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00] sm:h-40 sm:w-40"
              >
                <span className="relative z-10 flex flex-col items-center gap-1.5">
                  {copied ? (
                    <Check className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span className="font-mono text-xs font-medium tracking-[0.12em] uppercase">
                    {copied ? t.contact.copied : t.contact.copyEmail}
                  </span>
                </span>
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Direct mailto + Download CV + Social links */}
        <div className="grid gap-8 border-t border-[var(--border-color)] pt-10 md:grid-cols-12 md:items-center">
          {/* Direct mailto */}
          <div className="space-y-2 md:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              {t.contact.directEmailLabel}
            </p>
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="group relative inline-block text-lg font-medium tracking-[-0.01em] text-[var(--text-primary)] transition-colors duration-300 hover:text-[var(--accent)] sm:text-xl"
            >
              <span>{CONTACT_DATA.email}</span>
              <span
                className="block h-px w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Socials */}
          <div className="space-y-2 md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              {t.contact.socialsLabel}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={CONTACT_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-base"
              >
                <span className="relative">
                  GitHub
                  <span
                    className="block h-px w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-base"
              >
                <span className="relative">
                  LinkedIn
                  <span
                    className="block h-px w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Download CV button */}
          <div className="flex md:col-span-3 md:justify-end">
            <Magnetic strength={0.22}>
              <a
                href={CONTACT_DATA.cvPath}
                download
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--text-primary)] px-5 py-3 font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#F2F2EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{t.contact.downloadCv}</span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Bottom metadata bar: Local time + Back to top */}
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
              className="group inline-flex cursor-pointer items-center gap-2 text-[var(--text-primary)] transition-colors duration-300 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00]"
            >
              <span>{t.contact.backToTop}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-color)] transition-colors duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#F2F2EE]">
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
