import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'

interface MagneticProps {
  children: ReactNode
  strength?: number
  className?: string
}

export function Magnetic({
  children,
  strength = 0.35,
  className = '',
}: MagneticProps) {
  const magneticRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const element = magneticRef.current
    if (!element) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    const isFinePointer = window.matchMedia('(pointer: fine)').matches

    if (prefersReducedMotion || isCoarsePointer || !isFinePointer) return

    let cleanupListeners: (() => void) | undefined

    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(element, 'x', {
        duration: 1,
        ease: 'elastic.out(1, 0.3)',
      })
      const yTo = gsap.quickTo(element, 'y', {
        duration: 1,
        ease: 'elastic.out(1, 0.3)',
      })

      const handleMouseMove = (event: MouseEvent) => {
        const { clientX, clientY } = event
        const { height, width, left, top } = element.getBoundingClientRect()
        const x = (clientX - (left + width / 2)) * strength
        const y = (clientY - (top + height / 2)) * strength
        xTo(x)
        yTo(y)
      }

      const handleMouseLeave = () => {
        xTo(0)
        yTo(0)
      }

      element.addEventListener('mousemove', handleMouseMove)
      element.addEventListener('mouseleave', handleMouseLeave)

      cleanupListeners = () => {
        element.removeEventListener('mousemove', handleMouseMove)
        element.removeEventListener('mouseleave', handleMouseLeave)
      }
    }, element)

    return () => {
      cleanupListeners?.()
      ctx.revert()
    }
  }, [strength])

  return (
    <div
      ref={magneticRef}
      data-xray-hitbox="Magnetic • GSAP quickTo"
      className={`inline-block will-change-transform ${className}`.trim()}
    >
      {children}
    </div>
  )
}
