import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../context/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

export function AboutIntro() {
  const { language, t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const dividerRef = useRef<HTMLDivElement | null>(null)
  const manifestoBoxRef = useRef<HTMLDivElement | null>(null)
  const manifestoRef = useRef<HTMLParagraphElement | null>(null)

  const words = useMemo(
    () => t.about.manifesto.split(' '),
    [t.about.manifesto],
  )

  useEffect(() => {
    const section = sectionRef.current
    const manifesto = manifestoRef.current
    const divider = dividerRef.current
    const manifestoBox = manifestoBoxRef.current
    if (!section || !manifesto) return

    const wordNodes = Array.from(
      manifesto.querySelectorAll<HTMLSpanElement>('[data-word]'),
    )
    if (wordNodes.length === 0) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(wordNodes, { opacity: 1 })
      if (divider) gsap.set(divider, { scaleX: 1 })
      if (manifestoBox) gsap.set(manifestoBox, { y: 0, rotateX: 0, opacity: 1 })
    })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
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

      if (divider) {
        gsap.fromTo(
          divider,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              end: 'top 45%',
              scrub: 0.6,
            },
          },
        )
      }
    })

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      if (manifestoBox) {
        gsap.fromTo(
          manifestoBox,
          { y: 28, rotateX: 10, transformOrigin: 'center bottom' },
          {
            y: 0,
            rotateX: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              end: 'center center',
              scrub: 0.7,
            },
          },
        )
      }
    })

    return () => mm.revert()
  }, [language])

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      data-xray="<AboutIntro /> • ScrollTrigger Scrub"
      className="relative w-full bg-transparent px-5 py-24 text-[var(--text-primary)] transition-colors duration-500 sm:px-10 sm:py-32 lg:px-14 lg:py-44"
    >
      {/* Scroll-drawn hairline divider */}
      <div
        ref={dividerRef}
        aria-hidden="true"
        className="absolute top-0 left-0 h-px w-full bg-[var(--border-color)] will-change-transform"
      />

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

        {/* Kinetic reading manifesto with mobile 3D perspective */}
        <div className="[perspective:1000px] lg:col-span-9">
          <div ref={manifestoBoxRef} className="space-y-8 will-change-transform">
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
      </div>
    </section>
  )
}
