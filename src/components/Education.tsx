import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../context/LanguageContext'
import { EDUCATION_DATA, localize } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

export function Education() {
  const { language, t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const degreeBlockRef = useRef<HTMLDivElement | null>(null)
  const recognitionRefs = useRef<Array<HTMLLIElement | null>>([])

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    const degreeBlock = degreeBlockRef.current
    if (!section || !content) return

    const recognitionItems = recognitionRefs.current.filter(
      (el): el is HTMLLIElement => el !== null,
    )

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(content, { opacity: 1, y: 0 })
      if (degreeBlock) gsap.set(degreeBlock, { clipPath: 'inset(0% 0% 0% 0%)' })
      gsap.set(recognitionItems, { opacity: 1, y: 0, rotateX: 0 })
    })

    // Mobile: cinematic clip-path reveal on degree block + staggered 3D entrance on recognitions
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      if (degreeBlock) {
        gsap.fromTo(
          degreeBlock,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: degreeBlock,
              start: 'top 85%',
              once: true,
            },
          },
        )
      }

      if (recognitionItems.length > 0) {
        gsap.fromTo(
          recognitionItems,
          {
            y: 24,
            rotateX: 18,
            opacity: 0,
            transformOrigin: 'center bottom',
          },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: recognitionItems[0],
              start: 'top 88%',
              once: true,
            },
          },
        )
      }
    })

    // Desktop: clean unified entrance (unchanged)
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        content,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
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
      id="education"
      aria-labelledby="education-heading"
      data-xray="<Education /> • Clip-Path Reveal"
      className="relative w-full border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/55 px-5 py-16 text-[var(--text-primary)] transition-colors duration-500 sm:px-10 sm:py-24 lg:px-14 lg:py-28"
    >
      <div
        ref={contentRef}
        className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-12 lg:gap-14"
      >
        {/* Left: Degree & Institution */}
        <div
          ref={degreeBlockRef}
          className="flex flex-col justify-between gap-6 will-change-[clip-path] lg:col-span-6"
        >
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors duration-500">
              {t.education.eyebrow}
            </p>
            <h2
              id="education-heading"
              className="text-[clamp(1.65rem,3vw,2.65rem)] leading-[1.1] font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-500"
            >
              {localize(EDUCATION_DATA.degree, language)}
            </h2>
          </div>

          <div className="space-y-1.5 border-t border-[var(--border-color)] pt-5">
            <p className="text-base font-medium text-[var(--text-primary)] transition-colors duration-500 sm:text-lg">
              {EDUCATION_DATA.institution}
            </p>
            <p className="flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase">
              <span className="text-[var(--accent)]">
                {EDUCATION_DATA.period}
              </span>
              <span className="opacity-35" aria-hidden="true">
                ·
              </span>
              <span>{EDUCATION_DATA.location}</span>
            </p>
          </div>
        </div>

        {/* Right: Recognitions & Certifications */}
        <div className="flex flex-col gap-5 [perspective:1000px] lg:col-span-6">
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors duration-500">
            {t.education.recognitionsLabel}
          </p>

          <ul className="divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
            {EDUCATION_DATA.recognitions.map((item, idx) => (
              <li
                key={item.id}
                ref={(el) => {
                  recognitionRefs.current[idx] = el
                }}
                className="group flex flex-col gap-1 py-4 transition-transform duration-300 ease-out will-change-transform sm:py-5 md:hover:translate-x-1.5"
              >
                <span className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item.issuer}</span>
                </span>
                <p className="pl-4 text-base font-medium tracking-[-0.01em] text-[var(--text-primary)] transition-colors duration-500 sm:text-lg">
                  {localize(item.title, language)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
