import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PROJECTS_DATA, localize } from '../data/portfolioData'
import type { ProjectEntry } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectEntry) => void
}

function ProjectPreviewVisual({
  project,
  language,
  enableParallax = false,
}: {
  project: ProjectEntry
  language: 'es' | 'en'
  enableParallax?: boolean
}) {
  const [imgFailed, setImgFailed] = useState(false)
  const showImage = Boolean(project.previewImage) && !imgFailed

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden text-[#F2F2EE]"
      style={{ backgroundColor: project.previewSurface }}
    >
      {/* Parallax inner media / editorial motif layer */}
      <div
        data-mobile-project-parallax={enableParallax ? 'true' : undefined}
        className="relative flex h-full w-full flex-col justify-between p-5 will-change-transform"
      >
        {showImage ? (
          <>
            <img
              src={project.previewImage}
              alt={localize(project.title, language)}
              onError={() => setImgFailed(true)}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/80 via-[#0D0D0F]/20 to-[#0D0D0F]/45"
              aria-hidden="true"
            />
          </>
        ) : (
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #F2F2EE 1px, transparent 1px), linear-gradient(to bottom, #F2F2EE 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
            aria-hidden="true"
          />
        )}

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#F2F2EE]/75 uppercase">
          <span>{localize(project.previewMeta, language)}</span>
          <span>{project.year}</span>
        </div>

        {/* Minimalist project-specific visual motif (fallback when screenshot not yet added) */}
        {!showImage && (
          <div className="relative z-10 my-auto flex items-center justify-center py-2">
            {project.demoType === 'workflow' && (
              <div className="flex w-full items-center justify-between gap-2 px-1">
                {['Auth', 'Form', 'SQL', 'PDF'].map((node, i) => (
                  <div key={node} className="flex flex-1 items-center gap-2">
                    <span className="flex h-9 w-full items-center justify-center rounded-md border border-[#F2F2EE]/18 bg-[#F2F2EE]/5 font-mono text-[10px] tracking-[0.08em] text-[#F2F2EE]/85 uppercase">
                      {node}
                    </span>
                    {i < 3 && (
                      <span className="h-px w-3 shrink-0 bg-[var(--accent)]/70" />
                    )}
                  </div>
                ))}
              </div>
            )}

            {project.demoType === 'figma' && (
              <div className="flex items-center gap-3">
                <div className="flex h-24 w-14 flex-col justify-between rounded-xl border border-[#F2F2EE]/22 bg-[#0D0D0F]/70 p-2">
                  <div className="mx-auto h-1 w-5 rounded-full bg-[#F2F2EE]/25" />
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-full rounded-sm bg-[var(--accent)]/80" />
                    <div className="h-1.5 w-3/4 rounded-sm bg-[#F2F2EE]/25" />
                    <div className="h-1.5 w-1/2 rounded-sm bg-[#F2F2EE]/15" />
                  </div>
                </div>
                <div className="space-y-1.5 font-mono text-[10px] text-[#F2F2EE]/70">
                  <p className="text-[#F2F2EE]">Flutter · Dart</p>
                  <p className="text-[#F2F2EE]/50">Live Figma Embed</p>
                </div>
              </div>
            )}

            {project.demoType === 'gallery' && (
              <div className="flex items-end gap-2.5">
                {[0.82, 1, 0.88].map((heightRatio, idx) => (
                  <div
                    key={idx}
                    className="flex w-12 flex-col justify-between rounded-lg border border-[#F2F2EE]/20 bg-[#0D0D0F]/70 p-1.5"
                    style={{ height: `${Math.round(88 * heightRatio)}px` }}
                  >
                    <div className="h-1 w-4 rounded-full bg-[#F2F2EE]/25" />
                    <div className="space-y-1">
                      <div
                        className={`h-1.5 w-full rounded-sm ${
                          idx === 1 ? 'bg-[var(--accent)]/85' : 'bg-[#F2F2EE]/20'
                        }`}
                      />
                      <div className="h-1 w-2/3 rounded-sm bg-[#F2F2EE]/15" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {project.demoType === 'meta' && (
              <div className="flex items-center gap-4">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#F2F2EE]/20">
                  <div className="h-10 w-10 rotate-45 border border-[var(--accent)]/75" />
                </div>
                <div className="space-y-1 font-mono text-[10px] text-[#F2F2EE]/70">
                  <p className="text-[#F2F2EE]">GSAP + Three.js</p>
                  <p className="text-[#F2F2EE]/50">Lenis · 60 FPS</p>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="relative z-10 flex flex-wrap gap-1.5">
          {project.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-[#F2F2EE]/20 bg-[#0D0D0F]/35 px-2 py-0.5 font-mono text-[10px] text-[#F2F2EE]/80 backdrop-blur-[2px]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const { language, t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)
  const rowRefs = useRef<Array<HTMLButtonElement | null>>([])
  const previewRef = useRef<HTMLDivElement | null>(null)
  const badgeRef = useRef<HTMLDivElement | null>(null)

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isPointerFine, setIsPointerFine] = useState(false)

  const isPreviewActive = hoveredIndex !== null && isPointerFine

  // Detect fine pointer + desktop width for floating cursor preview
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (pointer: fine)')
    const update = () => setIsPointerFine(query.matches)
    update()

    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // Responsive GSAP ScrollTrigger choreography (3D scrub + parallax on mobile, clean reveal on desktop)
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const rows = rowRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null,
    )
    if (rows.length === 0) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      const mobileCards = Array.from(
        section.querySelectorAll<HTMLElement>('[data-mobile-project-card]'),
      )

      mobileCards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            rotateX: 14,
            scale: 0.92,
            y: 40,
            transformOrigin: 'center bottom',
          },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 96%',
              end: 'center center',
              scrub: 0.8,
            },
          },
        )

        const parallaxInner = card.querySelector<HTMLElement>(
          '[data-mobile-project-parallax]',
        )
        if (parallaxInner) {
          gsap.fromTo(
            parallaxInner,
            { yPercent: -8, scale: 1.14 },
            {
              yPercent: 8,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        }
      })
    })

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        rows,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        },
      )
    })

    return () => mm.revert()
  }, [language])

  // Floating preview window + circular badge tracking cursor via gsap.quickTo (desktop only)
  useEffect(() => {
    if (!isPointerFine) return

    const listEl = listRef.current
    const previewEl = previewRef.current
    const badgeEl = badgeRef.current
    if (!listEl || !previewEl || !badgeEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let cleanupListeners: (() => void) | undefined

    const ctx = gsap.context(() => {
      gsap.set(previewEl, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 })
      gsap.set(badgeEl, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 })

      const previewX = gsap.quickTo(previewEl, 'x', {
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: 'power3.out',
      })
      const previewY = gsap.quickTo(previewEl, 'y', {
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: 'power3.out',
      })

      const badgeX = gsap.quickTo(badgeEl, 'x', {
        duration: prefersReducedMotion ? 0 : 0.35,
        ease: 'power3.out',
      })
      const badgeY = gsap.quickTo(badgeEl, 'y', {
        duration: prefersReducedMotion ? 0 : 0.35,
        ease: 'power3.out',
      })

      const handleMouseMove = (event: MouseEvent) => {
        previewX(event.clientX)
        previewY(event.clientY)
        badgeX(event.clientX)
        badgeY(event.clientY)
      }

      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      cleanupListeners = () => {
        window.removeEventListener('mousemove', handleMouseMove)
      }
    }, sectionRef)

    return () => {
      cleanupListeners?.()
      ctx.revert()
    }
  }, [isPointerFine])

  // Scale floating preview & badge in/out smoothly on hover state change
  useEffect(() => {
    if (!isPointerFine) return

    const previewEl = previewRef.current
    const badgeEl = badgeRef.current
    if (!previewEl || !badgeEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const duration = prefersReducedMotion ? 0 : 0.35

    gsap.to(previewEl, {
      scale: isPreviewActive ? 1 : 0,
      opacity: isPreviewActive ? 1 : 0,
      duration,
      ease: isPreviewActive ? 'power3.out' : 'power3.in',
      overwrite: 'auto',
    })

    gsap.to(badgeEl, {
      scale: isPreviewActive ? 1 : 0,
      opacity: isPreviewActive ? 1 : 0,
      duration: prefersReducedMotion ? 0 : 0.3,
      ease: isPreviewActive ? 'back.out(1.4)' : 'power3.in',
      overwrite: 'auto',
    })
  }, [isPreviewActive, isPointerFine])

  const activeSlideIndex = hoveredIndex ?? 0

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      data-xray="<ProjectsShowcase /> • Floating Preview / 3D Mobile"
      className="relative w-full border-t border-[var(--border-color)] bg-transparent px-5 py-20 text-[var(--text-primary)] transition-colors duration-500 sm:px-10 sm:py-28 lg:px-14 lg:py-36"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section header */}
        <div className="mb-12 flex flex-col gap-3 sm:mb-16 lg:max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors duration-500">
            {t.projects.eyebrow}
          </p>
          <h2
            id="projects-heading"
            className="text-[clamp(1.9rem,4.2vw,3.5rem)] leading-[1.06] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500"
          >
            {t.projects.heading}
          </h2>
        </div>

        {/* Full-width editorial project rows */}
        <div
          ref={listRef}
          onMouseLeave={() => setHoveredIndex(null)}
          className="divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]"
        >
          {PROJECTS_DATA.map((project, index) => {
            const isRowDimmed =
              hoveredIndex !== null && hoveredIndex !== index && isPointerFine

            return (
              <button
                key={project.id}
                ref={(el) => {
                  rowRefs.current[index] = el
                }}
                type="button"
                onClick={() => onSelectProject(project)}
                onMouseEnter={() => setHoveredIndex(index)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                className={`group flex w-full cursor-pointer flex-col gap-4 py-8 text-left transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:py-9 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-11 lg:active:scale-100 ${
                  isRowDimmed ? 'opacity-40' : 'opacity-100'
                }`}
              >
                {/* Mobile / tablet 3D perspective preview card with inner parallax */}
                <div className="w-full [perspective:1000px] lg:hidden">
                  <div
                    data-mobile-project-card
                    className="h-52 w-full overflow-hidden rounded-2xl border border-[var(--border-color)] will-change-transform sm:h-60"
                  >
                    <ProjectPreviewVisual
                      project={project}
                      language={language}
                      enableParallax
                    />
                  </div>
                </div>

                {/* Project title & role */}
                <div className="space-y-2 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] lg:group-hover:translate-x-4">
                  <h3 className="text-[clamp(1.5rem,3.4vw,3.15rem)] leading-[1.08] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-300">
                    {localize(project.title, language)}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] transition-colors duration-300 sm:text-base">
                    {localize(project.role, language)}
                  </p>
                </div>

                {/* Right metadata: discreet tags + mobile explore cue */}
                <div className="flex flex-wrap items-center justify-between gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] lg:flex-col lg:items-end lg:gap-2.5 lg:group-hover:-translate-x-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[var(--border-color)] px-2.5 py-0.5 font-mono text-[11px] tracking-[0.03em] text-[var(--text-secondary)] transition-colors duration-300 group-hover:border-[var(--text-primary)]/30 group-hover:text-[var(--text-primary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-[var(--accent)] uppercase lg:hidden">
                    <span>{t.projects.tapToExplore}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Desktop floating preview window (follows cursor via GSAP quickTo) */}
      {isPointerFine && (
        <>
          <div
            ref={previewRef}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-30 h-[230px] w-[340px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl will-change-transform"
          >
            <div
              className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
              style={{
                transform: `translateY(-${activeSlideIndex * 100}%)`,
              }}
            >
              {PROJECTS_DATA.map((project) => (
                <div key={project.id} className="h-full w-full">
                  <ProjectPreviewVisual project={project} language={language} />
                </div>
              ))}
            </div>
          </div>

          {/* Floating circular "Ver / View" badge */}
          <div
            ref={badgeRef}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-30 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent)] font-mono text-[11px] font-medium tracking-[0.14em] text-[#F2F2EE] uppercase will-change-transform"
          >
            {t.projects.viewBadge}
          </div>
        </>
      )}
    </section>
  )
}
