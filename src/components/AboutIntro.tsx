import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../context/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

export function AboutIntro() {
  const { language, t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const manifestoRef = useRef<HTMLParagraphElement | null>(null)

  const words = useMemo(
    () => t.about.manifesto.split(' '),
    [t.about.manifesto],
  )

  useEffect(() => {
    const section = sectionRef.current
    const manifesto = manifestoRef.current
    if (!section || !manifesto) return

    const wordNodes = Array.from(
      manifesto.querySelectorAll<HTMLSpanElement>('[data-word]'),
    )
    if (wordNodes.length === 0) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(wordNodes, { opacity: 1 })
        return
      }

      gsap.fromTo(
        wordNodes,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: manifesto,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: 0.5,
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [language])

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="w-full border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-5 py-24 text-[var(--text-primary)] transition-colors duration-500 sm:px-10 sm:py-32 lg:px-14 lg:py-44"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 lg:grid lg:grid-cols-12 lg:gap-12">
        {/* Eyebrow column */}
        <div className="lg:col-span-3">
          <h2
            id="about-heading"
            className="font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors duration-500"
          >
            {t.about.eyebrow}
          </h2>
        </div>

        {/* Kinetic reading manifesto */}
        <div className="space-y-8 lg:col-span-9">
          <p
            ref={manifestoRef}
            className="text-[clamp(1.5rem,3.5vw,3rem)] leading-[1.2] font-medium tracking-[-0.025em] text-[var(--text-primary)] transition-colors duration-500"
          >
            {words.map((word, index) => (
              <span
                key={`${language}-${index}`}
                data-word
                className="inline-block will-change-[opacity]"
              >
                {word}
                {index < words.length - 1 ? '\u00A0' : ''}
              </span>
            ))}
          </p>

          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] transition-colors duration-500 sm:text-base">
            {t.about.caption}
          </p>
        </div>
      </div>
    </section>
  )
}
