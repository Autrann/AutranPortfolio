import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../context/LanguageContext'
import { EDUCATION_DATA, TECH_STACK_DATA, localize } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

export function TechStack() {
  const { language, t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const rowRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const rows = rowRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    )
    if (rows.length === 0) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(rows, { opacity: 1, y: 0 })
        return
      }

      gsap.fromTo(
        rows,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [language])

  return (
    <section
      ref={sectionRef}
      id="under-the-hood"
      aria-labelledby="stack-heading"
      className="w-full border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-5 py-20 text-[var(--text-primary)] transition-colors duration-500 sm:px-10 sm:py-28 lg:px-14 lg:py-36"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section header */}
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 lg:max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors duration-500">
            {t.stack.eyebrow}
          </p>
          <h2
            id="stack-heading"
            className="text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.08] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500"
          >
            {t.stack.heading}
          </h2>
        </div>

        {/* Interactive editorial list (no generic cards) */}
        <div className="divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
          {TECH_STACK_DATA.map((category, index) => (
            <div
              key={category.id}
              ref={(el) => {
                rowRefs.current[index] = el
              }}
              className="group -mx-3 grid gap-4 rounded-lg px-3 py-8 transition-colors duration-300 sm:-mx-5 sm:px-5 sm:py-10 md:grid-cols-12 md:items-baseline md:gap-8 md:hover:bg-[var(--bg-secondary)]/75"
            >
              {/* Category title */}
              <div className="md:col-span-5">
                <h3 className="text-[clamp(1.35rem,2.4vw,2rem)] leading-tight font-medium tracking-tight text-[var(--text-primary)] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] md:group-hover:translate-x-3">
                  {localize(category.title, language)}
                </h3>
              </div>

              {/* Technologies list */}
              <div className="md:col-span-7">
                <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs leading-relaxed tracking-[0.03em] text-[var(--text-secondary)] transition-colors duration-300 sm:text-sm md:group-hover:text-[var(--text-primary)]">
                  {category.tools.map((tech, tIdx) => (
                    <li key={tech} className="inline-flex items-center gap-3">
                      <span className="transition-colors duration-300 md:group-hover:text-[var(--text-primary)]">
                        {tech}
                      </span>
                      {tIdx < category.tools.length - 1 && (
                        <span
                          className="text-[var(--accent)] opacity-45 transition-opacity duration-300 md:group-hover:opacity-100"
                          aria-hidden="true"
                        >
                          /
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Discreet education footer */}
        <div className="mt-10 flex flex-col gap-1.5 sm:mt-12 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
            {t.education.eyebrow}
          </span>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] transition-colors duration-500 sm:text-right">
            {localize(EDUCATION_DATA.degree, language)} — {EDUCATION_DATA.institution}
          </p>
        </div>
      </div>
    </section>
  )
}
