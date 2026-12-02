import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { MutableRefObject, ReactNode, RefObject } from 'react'

interface NavMorphContextValue {
  /** false mientras las 5 esferas orbitan en el Hero; true cuando se condensan en el botón menú */
  isMenuCondensed: boolean
  setMenuCondensed: (condensed: boolean) => void
  /** Progreso mutable 0..1 actualizado por GSAP ScrollTrigger sin disparar re-renders por frame */
  morphProgress: MutableRefObject<number>
  /** Ref al contenedor reservado del botón circular del menú en Navigation.tsx */
  menuButtonRef: RefObject<HTMLDivElement | null>
  /** Ref sincronizado con el estado abierto del menú lateral para no revertir mientras está abierto */
  isDrawerOpenRef: MutableRefObject<boolean>
}

const NavMorphContext = createContext<NavMorphContextValue | null>(null)

export function NavMorphProvider({ children }: { children: ReactNode }) {
  const [isMenuCondensed, setIsMenuCondensed] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const morphProgress = useRef(0)
  const menuButtonRef = useRef<HTMLDivElement | null>(null)
  const isDrawerOpenRef = useRef(false)

  const setMenuCondensed = useCallback((condensed: boolean) => {
    setIsMenuCondensed((prev) => (prev === condensed ? prev : condensed))
  }, [])

  const value = useMemo<NavMorphContextValue>(
    () => ({
      isMenuCondensed,
      setMenuCondensed,
      morphProgress,
      menuButtonRef,
      isDrawerOpenRef,
    }),
    [isMenuCondensed, setMenuCondensed],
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
