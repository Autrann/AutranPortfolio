import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { MutableRefObject, ReactNode, RefObject } from 'react'
import gsap from 'gsap'

interface NavMorphContextValue {
  /** false mientras las 5 esferas orbitan en el Hero; true cuando se condensan en el botón menú */
  isMenuCondensed: boolean
  setMenuCondensed: (condensed: boolean) => void
  /** Progreso mutable 0..1 animado por GSAP sin disparar re-renders por frame */
  morphProgress: MutableRefObject<number>
  /** Lanza la condensación líquida con duración fija (0.8s) independiente de la velocidad de scroll */
  condenseToMenu: () => void
  /** Lanza la expansión inversa de las 5 esferas hacia su órbita (0.75s) */
  expandToOrbit: () => void
  /** Ref al contenedor reservado del botón circular del menú en Navigation.tsx */
  menuButtonRef: RefObject<HTMLDivElement | null>
  /** Ref sincronizado con el estado abierto del menú lateral para no revertir mientras está abierto */
  isDrawerOpenRef: MutableRefObject<boolean>
}

const NavMorphContext = createContext<NavMorphContextValue | null>(null)

function shouldStartCondensed(): boolean {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    window.scrollY > 100
  )
}

export function NavMorphProvider({ children }: { children: ReactNode }) {
  const [isMenuCondensed, setIsMenuCondensed] = useState(shouldStartCondensed)

  const morphProgress = useRef(shouldStartCondensed() ? 1 : 0)
  const menuButtonRef = useRef<HTMLDivElement | null>(null)
  const isDrawerOpenRef = useRef(false)

  const setMenuCondensed = useCallback((condensed: boolean) => {
    setIsMenuCondensed((prev) => (prev === condensed ? prev : condensed))
  }, [])

  const condenseToMenu = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      morphProgress.current = 1
      setMenuCondensed(true)
      return
    }

    gsap.killTweensOf(morphProgress)
    gsap.to(morphProgress, {
      current: 1,
      duration: 0.8,
      ease: 'power3.inOut',
      overwrite: true,
      onUpdate: () => {
        if (morphProgress.current >= 0.92) {
          setMenuCondensed(true)
        }
      },
      onComplete: () => {
        setMenuCondensed(true)
      },
    })
  }, [setMenuCondensed])

  const expandToOrbit = useCallback(() => {
    if (isDrawerOpenRef.current) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      morphProgress.current = 1
      setMenuCondensed(true)
      return
    }

    setMenuCondensed(false)
    gsap.killTweensOf(morphProgress)
    gsap.to(morphProgress, {
      current: 0,
      duration: 0.75,
      ease: 'power3.out',
      overwrite: true,
    })
  }, [setMenuCondensed])

  const value = useMemo<NavMorphContextValue>(
    () => ({
      isMenuCondensed,
      setMenuCondensed,
      morphProgress,
      condenseToMenu,
      expandToOrbit,
      menuButtonRef,
      isDrawerOpenRef,
    }),
    [isMenuCondensed, setMenuCondensed, condenseToMenu, expandToOrbit],
  )

  return (
    <NavMorphContext.Provider value={value}>
      {children}
    </NavMorphContext.Provider>
  )
}

export function useNavMorph(): NavMorphContextValue {
  const context = useContext(NavMorphContext)
  if (!context) {
    throw new Error('useNavMorph must be used within a NavMorphProvider')
  }
  return context
}
