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

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const wrappers = wrapperRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    )
    const cards = cardRefs.current.filter(
      (el): el is HTMLElement => el !== null,
    )

    const ctx = gsap.context(() => {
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
    }, section)

    return () => ctx.revert()
  }, [language])

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-20 text-[var(--text-primary)] transition-colors duration-500 sm:px-8 sm:py-28 lg:px-14 lg:py-36"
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
        <div className="relative flex flex-col gap-8 sm:gap-10 lg:gap-12">
          {EXPERIENCE_DATA.map((item, index) => {
            const bgClass =
              LAYER_BACKGROUNDS[index % LAYER_BACKGROUNDS.length]

            return (
              <div
                key={item.id}
                ref={(el) => {
                  wrapperRefs.current[index] = el
                }}
                className="sticky top-16 md:top-20"
                style={{
                  zIndex: index + 1,
                }}
              >
                <article
                  ref={(el) => {
                    cardRefs.current[index] = el
                  }}
                  className={`flex w-full flex-col justify-between gap-8 rounded-2xl border border-[var(--border-color)] p-6 transition-colors duration-500 will-change-transform sm:rounded-3xl sm:p-10 lg:min-h-[68svh] lg:p-14 ${bgClass}`}
                >
                  {/* Top metadata & role header */}
                  <div className="space-y-5">
                    <div className="flex flex-col gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-[var(--accent)]">
                        {localize(item.period, language)}
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        {item.location}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-[clamp(1.5rem,3.3vw,2.85rem)] leading-[1.08] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500">
                        {localize(item.company, language)}
                      </h3>
                      <p className="text-base font-medium text-[var(--text-secondary)] transition-colors duration-500 sm:text-xl">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  {/* Focus & key achievements */}
                  <div className="grid gap-8 border-t border-[var(--border-color)] pt-6 sm:pt-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                      <p className="text-base leading-relaxed text-[var(--text-primary)] transition-colors duration-500 sm:text-lg">
                        {localize(item.focus, language)}
                      </p>
                    </div>

                    <div className="space-y-4 lg:col-span-7">
                      <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                        {t.experience.highlightsLabel}
                      </p>
                      <ul className="space-y-3.5">
                        {item.highlights[language].map((highlight, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)] transition-colors duration-500 sm:text-[15px]"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Technical tools in JetBrains Mono */}
                  <div className="flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-5">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[var(--border-color)] px-3 py-1 font-mono text-[11px] tracking-[0.04em] text-[var(--text-secondary)] transition-colors duration-300"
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
