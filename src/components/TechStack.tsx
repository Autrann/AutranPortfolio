import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../context/LanguageContext'
import { TECH_STACK_DATA, localize } from '../data/portfolioData'
import { Magnetic } from './Magnetic'

gsap.registerPlugin(ScrollTrigger)

export function TechStack() {
  const { language, t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const colRefs = useRef<Array<HTMLDivElement | null>>([])
  const [hoveredKey, setHoveredKey] = useState<string | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cols = colRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    )
    if (cols.length === 0) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(cols, { opacity: 1, y: 0, rotateX: 0 })
    })

    // Mobile: 3D staggered tilt entrance + alternating horizontal scroll drift
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      cols.forEach((col, idx) => {
        gsap.fromTo(
          col,
          {
            rotateX: 25,
            y: 25,
            opacity: 0,
            transformOrigin: 'center bottom',
          },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: col,
              start: 'top 88%',
              once: true,
            },
          },
        )

        const driftList = col.querySelector<HTMLElement>(
          '[data-mobile-stack-drift]',
        )
        if (driftList) {
          const direction = idx % 2 === 0 ? -1 : 1
          gsap.fromTo(
            driftList,
            { x: direction * 10 },
            {
              x: direction * -10,
              ease: 'none',
              scrollTrigger: {
                trigger: col,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            },
          )
        }
      })
    })

    // Desktop: clean staggered entrance (unchanged)
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        cols,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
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
      id="tech-stack"
      aria-labelledby="stack-heading"
      data-xray="<TechStack /> • Data-Driven Grid"
      className="relative w-full overflow-x-hidden border-t border-[var(--border-color)] bg-transparent px-5 py-16 text-[var(--text-primary)] transition-colors duration-500 sm:px-10 sm:py-20 lg:px-14 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Compact section header */}
        <div className="mb-10 flex flex-col gap-3 sm:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2.5">
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors duration-500">
              {t.stack.eyebrow}
            </p>
            <h2
              id="stack-heading"
              className="text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.08] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500"
            >
              {t.stack.heading}
            </h2>
          </div>
        </div>

        {/* Compact 3-column editorial grid focused directly on the tools */}
        <div
          onMouseLeave={() => setHoveredKey(null)}
          className="grid grid-cols-1 gap-8 [perspective:1000px] md:grid-cols-3 lg:gap-10"
        >
          {TECH_STACK_DATA.map((category, index) => (
            <div
              key={category.id}
              ref={(el) => {
                colRefs.current[index] = el
              }}
              className="flex flex-col gap-4 border-t border-[var(--border-color)] pt-5 transition-colors duration-500 will-change-transform"
            >
              <h3 className="text-sm font-semibold tracking-[-0.01em] text-[var(--text-primary)] transition-colors duration-500 sm:text-base">
                {localize(category.title, language)}
              </h3>

              <ul
                data-mobile-stack-drift
                className="flex flex-wrap gap-2 will-change-transform"
              >
                {category.tools.map((tool) => {
                  const key = `${category.id}-${tool}`
                  const isActive = hoveredKey === key
                  const isDimmed = hoveredKey !== null && !isActive

                  return (
                    <li key={key}>
                      <Magnetic strength={0.2}>
                        <span
                          onMouseEnter={() => setHoveredKey(key)}
                          onMouseLeave={() => setHoveredKey(null)}
                          className={`inline-flex cursor-default items-center rounded-full border px-3.5 py-1.5 font-mono text-xs tracking-[0.02em] transition-all duration-300 sm:text-[13px] ${
                            isActive
                              ? 'border-[var(--accent)] bg-[var(--accent)]/8 text-[var(--accent)]'
                              : isDimmed
                                ? 'border-[var(--border-color)] text-[var(--text-secondary)] opacity-35'
                                : 'border-[var(--border-color)] bg-[var(--surface-layer-1)] text-[var(--text-primary)]'
                          }`}
                        >
                          {tool}
                        </span>
                      </Magnetic>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
