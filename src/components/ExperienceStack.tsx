import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../context/LanguageContext'
import { EXPERIENCE_DATA, localize } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

const LAYER_BACKGROUNDS = [
  'bg-[var(--surface-layer-1)]',
  'bg-[var(--surface-layer-2)]',
  'bg-[var(--surface-layer-3)]',
] as const

export function ExperienceStack() {
  const { language, t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const wrapperRefs = useRef<Array<HTMLDivElement | null>>([])
  const cardRefs = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const wrappers = wrapperRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    )
    const cards = cardRefs.current.filter(
      (el): el is HTMLElement => el !== null,
    )

    const mm = gsap.matchMedia()

    // Mobile: physical 3D deck tilt-back as the next panel rises over the previous one
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      cards.forEach((card, index) => {
        const nextWrapper = wrappers[index + 1]
        if (!nextWrapper) return

        gsap.to(card, {
          rotateX: -6,
          scale: 0.9,
          opacity: 0.5,
          transformOrigin: 'center top',
          ease: 'none',
          scrollTrigger: {
            trigger: nextWrapper,
            start: 'top 90%',
            end: 'top 18%',
            scrub: true,
          },
        })
      })
    })

    // Desktop: clean scale + opacity depth (unchanged)
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      cards.forEach((card, index) => {
        const nextWrapper = wrappers[index + 1]
        if (!nextWrapper) return

        gsap.to(card, {
          scale: 0.93,
          opacity: 0.45,
          transformOrigin: 'center top',
          ease: 'none',
          scrollTrigger: {
            trigger: nextWrapper,
            start: 'top 88%',
            end: 'top 18%',
            scrub: true,
          },
        })
      })
    })

    return () => mm.revert()
  }, [language])

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      data-xray="<ExperienceStack /> • Sticky 3D Stack"
      className="relative w-full border-t border-[var(--border-color)] bg-transparent px-4 py-20 text-[var(--text-primary)] transition-colors duration-500 sm:px-8 sm:py-28 lg:px-14 lg:py-36"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section header */}
        <div className="mb-14 flex flex-col gap-4 sm:mb-20 lg:max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors duration-500">
            {t.experience.eyebrow}
          </p>
          <h2
            id="experience-heading"
            className="text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[1.06] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500"
          >
            {t.experience.heading}
          </h2>
        </div>

        {/* Stacking architectural panels */}
        <div className="relative flex flex-col gap-6 sm:gap-8 lg:gap-10">
          {EXPERIENCE_DATA.map((item, index) => {
            const bgClass =
              LAYER_BACKGROUNDS[index % LAYER_BACKGROUNDS.length]

            return (
              <div
                key={item.id}
                ref={(el) => {
                  wrapperRefs.current[index] = el
                }}
                className="sticky top-14 [perspective:1000px] md:top-16"
                style={{
                  zIndex: index + 1,
                }}
              >
                <article
                  ref={(el) => {
                    cardRefs.current[index] = el
                  }}
                  data-xray="Panel • Scale/Depth Scrub"
                  className={`relative flex w-full flex-col justify-between gap-4 rounded-2xl border border-[var(--border-color)] p-5 transition-colors duration-500 will-change-transform sm:gap-5 sm:rounded-3xl sm:p-8 lg:max-h-[82svh] lg:min-h-[56svh] lg:gap-4 lg:px-11 lg:py-8 ${bgClass}`}
                >
                  {/* Top metadata & role header */}
                  <div className="space-y-2.5 lg:space-y-3">
                    <div className="flex flex-col gap-1 font-mono text-[11px] tracking-[0.14em] uppercase sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-[var(--accent)]">
                        {localize(item.period, language)}
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        {item.location}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-[clamp(1.45rem,2.8vw,2.45rem)] leading-[1.08] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500">
                        {localize(item.company, language)}
                      </h3>
                      <p className="text-sm font-medium text-[var(--text-secondary)] transition-colors duration-500 sm:text-lg">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  {/* Focus & key achievements */}
                  <div className="grid gap-5 border-t border-[var(--border-color)] pt-4 sm:pt-5 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-5">
                      <p className="text-sm leading-relaxed text-[var(--text-primary)] transition-colors duration-500 sm:text-base">
                        {localize(item.focus, language)}
                      </p>
                    </div>

                    <div className="space-y-2.5 lg:col-span-7">
                      <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                        {t.experience.highlightsLabel}
                      </p>
                      <ul className="space-y-2 lg:space-y-2.5">
                        {item.highlights[language].map((highlight, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2.5 text-sm leading-snug text-[var(--text-secondary)] transition-colors duration-500"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Technical tools in JetBrains Mono */}
                  <div className="flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-4">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[var(--border-color)] px-3 py-1 font-mono text-[11px] tracking-[0.04em] text-[var(--text-primary)] transition-colors duration-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
