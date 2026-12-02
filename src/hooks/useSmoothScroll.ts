import { useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

interface UseSmoothScrollOptions {
  locked?: boolean
}

const SOFT_SCROLL_DURATION = 1.8

function softEaseInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function useSmoothScroll({ locked = false }: UseSmoothScrollOptions = {}) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      return
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis

    const handleScroll = () => {
      ScrollTrigger.update()
    }

    lenis.on('scroll', handleScroll)

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(onTick)
      lenis.off('scroll', handleScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current

    if (locked) {
      lenis?.stop()
      document.documentElement.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
    } else {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      lenis?.start()
      ScrollTrigger.refresh()
    }

    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [locked])

  const scrollToSection = useCallback((href: string) => {
    if (!href.startsWith('#')) return

    if (href === '#home') {
      window.requestAnimationFrame(() => {
        const lenis = lenisRef.current
        if (lenis) {
          lenis.start()
          lenis.scrollTo(0, {
            duration: SOFT_SCROLL_DURATION,
            easing: softEaseInOut,
          })
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' })
        }
      })
      return
    }

    const target = document.querySelector<HTMLElement>(href)
    if (!target) return

    window.requestAnimationFrame(() => {
      const lenis = lenisRef.current
      if (lenis) {
        lenis.start()
        lenis.scrollTo(target, {
          duration: SOFT_SCROLL_DURATION,
          easing: softEaseInOut,
        })
      } else {
        target.scrollIntoView({ behavior: 'auto' })
      }
    })
  }, [])

  const scrollToTop = useCallback(() => {
    scrollToSection('#home')
  }, [scrollToSection])

  return {
    lenisRef,
    scrollToSection,
    scrollToTop,
  }
}
