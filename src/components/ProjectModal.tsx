import { useCallback, useEffect, useRef, useState } from 'react'
import type { TouchEvent as ReactTouchEvent } from 'react'
import gsap from 'gsap'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Lock,
  X,
} from 'lucide-react'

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
import { localize } from '../data/portfolioData'
import type { ProjectEntry } from '../data/portfolioData'
import { Magnetic } from './Magnetic'

interface ProjectModalProps {
  project: ProjectEntry | null
  onClose: () => void
  onNavigateToSection: (href: string) => void
}

function FigmaDemo({
  figmaUrl,
  title,
  notice,
  loadingLabel,
  openLabel,
}: {
  figmaUrl: string
  title: string
  notice: string
  loadingLabel: string
  openLabel: string
}) {
  const [isLoaded, setIsLoaded] = useState(false)
  const embedSrc = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Discreet live-embed notice bar */}
      <div className="flex w-full max-w-xl items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface-layer-1)] px-4 py-3 text-left">
        <span className="relative mt-1 flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-70 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
        </span>
        <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
          {notice}
        </p>
      </div>

      {/* Minimalist smartphone frame */}
      <div className="relative w-full max-w-[360px] rounded-[2.6rem] border-[6px] border-[#1F1F24] bg-[#0D0D0F] p-2.5 shadow-2xl">
        {/* Top speaker notch */}
        <div
          className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-[#2A2A30]"
          aria-hidden="true"
        />

        <div className="relative aspect-[9/18.5] w-full overflow-hidden rounded-[2rem] bg-[#141416]">
          {!isLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#141416] p-6 text-center">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#F2F2EE]/20 border-t-[var(--accent)]" />
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#F2F2EE]/60 uppercase">
                {loadingLabel}
              </p>
            </div>
          )}

          <iframe
            title={`${title} — Figma Prototype`}
            src={embedSrc}
            onLoad={() => setIsLoaded(true)}
            allowFullScreen
            className={`h-full w-full border-0 transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>

      <Magnetic strength={0.2}>
        <a
          href={figmaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span>{openLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </Magnetic>
    </div>
  )
}

function GalleryDemo({
  images,
  title,
  prevLabel,
  nextLabel,
  fallbackTitle,
  fallbackHint,
}: {
  images: readonly string[]
  title: string
  prevLabel: string
  nextLabel: string
  fallbackTitle: string
  fallbackHint: string
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})
  const frameContentRef = useRef<HTMLDivElement | null>(null)
  const touchStartXRef = useRef<number | null>(null)

  const total = images.length
  const activeSrc = images[currentIndex] ?? ''
  const hasFailed = Boolean(failedImages[activeSrc])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total)
  }, [total])

  useEffect(() => {
    const contentEl = frameContentRef.current
    if (!contentEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentEl,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          scale: 1.06,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 0.55,
          ease: 'power3.out',
        },
      )
    }, contentEl)

    return () => ctx.revert()
  }, [currentIndex])

  const handleTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current
    const endX = event.changedTouches[0]?.clientX
    touchStartXRef.current = null
    if (startX === null || endX === undefined) return

    const delta = endX - startX
    if (Math.abs(delta) > 40) {
      if (delta < 0) goToNext()
      else goToPrev()
    }
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex w-full items-center justify-center gap-4 sm:gap-8">
        <Magnetic strength={0.25} className="hidden sm:inline-block">
          <button
            type="button"
            onClick={goToPrev}
            aria-label={prevLabel}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </Magnetic>

        {/* Mobile mockup */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-[320px] rounded-[2.6rem] border-[6px] border-[#1F1F24] bg-[#0D0D0F] p-2.5 shadow-2xl"
        >
          <div
            className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-[#2A2A30]"
            aria-hidden="true"
          />

          <div className="relative aspect-[9/18.5] w-full overflow-hidden rounded-[2rem] bg-[#141416]">
            <div ref={frameContentRef} className="h-full w-full">
              {hasFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#F2F2EE]">
                  <ImageOff
                    className="h-7 w-7 text-[var(--accent)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs tracking-[0.14em] text-[#F2F2EE]/80 uppercase">
                    {fallbackTitle}
                  </p>
                  <p className="text-xs leading-relaxed text-[#F2F2EE]/55">
                    {fallbackHint}{' '}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-[#F2F2EE]">
                      public{activeSrc}
                    </code>
                  </p>
                </div>
              ) : (
                <img
                  src={activeSrc}
                  alt={`${title} — ${currentIndex + 1} / ${total}`}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeSrc]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>

        <Magnetic strength={0.25} className="hidden sm:inline-block">
          <button
            type="button"
            onClick={goToNext}
            aria-label={nextLabel}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </Magnetic>
      </div>

      {/* Mobile controls & slide dots */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={goToPrev}
          aria-label={prevLabel}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] sm:hidden"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`${idx + 1} / ${total}`}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-7 bg-[var(--accent)]'
                  : 'w-2 bg-[var(--border-color)] hover:bg-[var(--text-secondary)]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goToNext}
          aria-label={nextLabel}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] sm:hidden"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

function WorkflowDemo({
  project,
  language,
  instruction,
  frontendLabel,
  backendLabel,
  visitLiveLabel,
}: {
  project: ProjectEntry
  language: 'es' | 'en'
  instruction: string
  frontendLabel: string
  backendLabel: string
  visitLiveLabel: string
}) {
  const steps = project.workflowSteps ?? []
  const [activeIndex, setActiveIndex] = useState(0)
  const detailRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef<HTMLSpanElement | null>(null)

  const activeStep = steps[activeIndex]

  useEffect(() => {
    const detailEl = detailRef.current
    const progressEl = progressRef.current
    if (!detailEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      if (progressEl && steps.length > 0) {
        gsap.to(progressEl, {
          scaleX: (activeIndex + 1) / steps.length,
          duration: prefersReducedMotion ? 0 : 0.45,
          ease: 'power3.out',
        })
      }

      if (!prefersReducedMotion) {
        gsap.fromTo(
          detailEl,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
        )
      }
    }, detailEl)

    return () => ctx.revert()
  }, [activeIndex, steps.length])

  if (!activeStep) return null

  return (
    <div className="space-y-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-layer-1)] p-5 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
          {instruction}
        </p>

        {project.liveUrl && (
          <Magnetic strength={0.2}>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.12em] text-[#F2F2EE] uppercase transition-opacity duration-300 hover:opacity-90"
            >
              <span>{visitLiveLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Magnetic>
        )}
      </div>

      {/* Step selector nodes */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left transition-colors duration-300 ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--accent)]/8 text-[var(--text-primary)]'
                    : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--text-primary)]/35 hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="text-sm font-medium">
                  {localize(step.title, language)}
                </span>
                <ArrowRight
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${
                    isSelected
                      ? 'translate-x-0.5 text-[var(--accent)]'
                      : 'opacity-35'
                  }`}
                  aria-hidden="true"
                />
              </button>
            )
          })}
        </div>

        {/* Animated progress rail */}
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-color)]">
          <span
            ref={progressRef}
            className="block h-full w-full origin-left bg-[var(--accent)]"
            style={{ transform: `scaleX(${(activeIndex + 1) / steps.length})` }}
          />
        </div>
      </div>

      {/* Active step technical breakdown */}
      <div ref={detailRef} className="space-y-5 pt-2">
        <p className="text-base leading-relaxed font-medium text-[var(--text-primary)] sm:text-lg">
          {localize(activeStep.summary, language)}
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--accent)] uppercase">
              {frontendLabel}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {localize(activeStep.frontend, language)}
            </p>
          </div>

          <div className="space-y-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--accent)] uppercase">
              {backendLabel}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {localize(activeStep.backend, language)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectModal({
  project,
  onClose,
  onNavigateToSection,
}: ProjectModalProps) {
  const { language, t } = useLanguage()
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const isClosingRef = useRef(false)

  const handleAnimatedClose = useCallback(
    (afterClose?: () => void) => {
      if (isClosingRef.current) return
      isClosingRef.current = true

      const overlayEl = overlayRef.current
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (!overlayEl || prefersReducedMotion) {
        isClosingRef.current = false
        onClose()
        afterClose?.()
        return
      }

      gsap.to(overlayEl, {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 0.55,
        ease: 'power4.inOut',
        onComplete: () => {
          isClosingRef.current = false
          onClose()
          afterClose?.()
        },
      })
    },
    [onClose],
  )

  // GSAP entrance animation when a project opens
  useEffect(() => {
    if (!project) return
    isClosingRef.current = false

    const overlayEl = overlayRef.current
    const contentEl = contentRef.current
    if (!overlayEl || !contentEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(overlayEl, { clipPath: 'inset(0% 0% 0% 0%)' })
        gsap.set(contentEl, { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline()
      tl.fromTo(
        overlayEl,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.72,
          ease: 'power4.out',
        },
        0,
      ).fromTo(
        contentEl,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
        },
        0.18,
      )
    }, overlayEl)

    return () => ctx.revert()
  }, [project])

  // Escape key dismissal
  useEffect(() => {
    if (!project) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleAnimatedClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [project, handleAnimatedClose])

  if (!project) return null

  const externalUrl = project.liveUrl ?? project.figmaUrl
  const externalLabel = project.liveUrl
    ? t.projects.visitLive
    : t.projects.openFigma

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] h-[100dvh] w-full bg-[var(--bg-primary)] text-[var(--text-primary)] will-change-[clip-path]"
    >
      {/* Fixed magnetic close button */}
      <div className="fixed top-[calc(1.25rem+env(safe-area-inset-top))] right-5 z-[60] sm:top-7 sm:right-8">
        <Magnetic strength={0.35}>
          <button
            type="button"
            onClick={() => handleAnimatedClose()}
            aria-label={t.projects.closeModal}
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#F2F2EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:h-14 sm:w-14"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </Magnetic>
      </div>

      {/* Smooth internal scroll area respecting iOS safe areas */}
      <div
        data-lenis-prevent
        className="h-full w-full overflow-x-hidden overflow-y-auto px-5 pt-[calc(5rem+env(safe-area-inset-top))] pb-[calc(2.5rem+env(safe-area-inset-bottom))] sm:px-10 sm:pt-24 lg:px-14"
      >
        <div
          ref={contentRef}
          className="mx-auto flex w-full max-w-5xl flex-col gap-12 sm:gap-14"
        >
          {/* Editorial header */}
          <header className="space-y-6 border-b border-[var(--border-color)] pb-8 sm:pb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              <span className="text-[var(--accent)]">{project.year}</span>
              <span className="opacity-35" aria-hidden="true">
                ·
              </span>
              <span>{localize(project.role, language)}</span>
            </div>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2
                id="project-modal-title"
                className="max-w-3xl text-[clamp(2rem,5vw,4.25rem)] leading-[1.04] font-semibold tracking-tight text-[var(--text-primary)]"
              >
                {localize(project.title, language)}
              </h2>

              {(externalUrl || project.githubUrl || project.isConfidential) && (
                <div className="flex flex-wrap items-center gap-3">
                  {externalUrl && (
                    <Magnetic strength={0.22}>
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--text-primary)] px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#F2F2EE]"
                      >
                        <span>{externalLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Magnetic>
                  )}

                  {project.githubUrl && (
                    <Magnetic strength={0.22}>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface-layer-1)] px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{t.projects.viewGithub}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                      </a>
                    </Magnetic>
                  )}

                  {project.isConfidential && (
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-color)] px-4 py-2.5 font-mono text-[11px] tracking-[0.1em] text-[var(--text-secondary)] uppercase opacity-80 select-none">
                      <Lock className="h-3.5 w-3.5 opacity-75" strokeWidth={1.75} aria-hidden="true" />
                      <span>{t.projects.confidentialCode}</span>
                    </span>
                  )}
                </div>
              )}
            </div>

            <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {localize(project.description, language)}
            </p>

            {/* Tech chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="mr-2 font-mono text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                {t.projects.stackLabel}:
              </span>
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[var(--border-color)] bg-[var(--surface-layer-1)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </header>

          {/* Problem / Solution editorial split */}
          <div className="grid gap-8 sm:grid-cols-2 lg:gap-12">
            <div className="space-y-2.5">
              <p className="font-mono text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                {t.projects.problemLabel}
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                {localize(project.problem, language)}
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                {t.projects.solutionLabel}
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                {localize(project.solution, language)}
              </p>
            </div>
          </div>

          {/* Interactive Demo Zone */}
          <section className="space-y-6 border-t border-[var(--border-color)] pt-8 sm:pt-10">
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase">
              {t.projects.interactiveDemoLabel}
            </p>

            {project.demoType === 'figma' && project.figmaUrl && (
              <FigmaDemo
                figmaUrl={project.figmaUrl}
                title={localize(project.title, language)}
                notice={t.projects.figmaNotice}
                loadingLabel={t.projects.figmaLoading}
                openLabel={t.projects.openFigma}
              />
            )}

            {project.demoType === 'gallery' && project.images && (
              <GalleryDemo
                images={project.images}
                title={localize(project.title, language)}
                prevLabel={t.projects.galleryPrev}
                nextLabel={t.projects.galleryNext}
                fallbackTitle={t.projects.galleryFallbackTitle}
                fallbackHint={t.projects.galleryFallbackHint}
              />
            )}

            {project.demoType === 'workflow' && (
              <WorkflowDemo
                project={project}
                language={language}
                instruction={t.projects.workflowInstruction}
                frontendLabel={t.projects.workflowFrontend}
                backendLabel={t.projects.workflowBackend}
                visitLiveLabel={t.projects.visitLive}
              />
            )}

            {project.demoType === 'meta' && (
              <div className="flex flex-col gap-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-layer-1)] p-6 sm:p-10">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--accent)] uppercase">
                  {t.projects.metaTeaserLabel}
                </p>
                <h3 className="text-[clamp(1.4rem,2.6vw,2.2rem)] leading-tight font-semibold tracking-tight text-[var(--text-primary)]">
                  {t.projects.metaTeaserTitle}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {t.projects.metaTeaserBody}
                </p>
                <div className="pt-2">
                  <Magnetic strength={0.2}>
                    <button
                      type="button"
                      onClick={() =>
                        handleAnimatedClose(() =>
                          onNavigateToSection('#under-the-hood'),
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-mono text-xs font-medium tracking-[0.12em] text-[#F2F2EE] uppercase transition-opacity duration-300 hover:opacity-90"
                    >
                      <span>{t.projects.metaTeaserCta}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </Magnetic>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
