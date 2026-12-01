import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'

interface XRayContextValue {
  isXRay: boolean
  setXRay: (active: boolean) => void
  toggleXRay: () => void
}

const XRayContext = createContext<XRayContextValue | null>(null)

export function XRayProvider({ children }: { children: ReactNode }) {
  const [isXRay, setIsXRay] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('xray-active', isXRay)

    return () => {
      root.classList.remove('xray-active')
    }
  }, [isXRay])

  // Discreet desktop keyboard shortcut: Shift + X
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        !event.shiftKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.key.toLowerCase() !== 'x'
      ) {
        return
      }

      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }

      event.preventDefault()
      setIsXRay((prev) => !prev)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const setXRay = useCallback((active: boolean) => {
    setIsXRay(active)
  }, [])

  const toggleXRay = useCallback(() => {
    setIsXRay((prev) => !prev)
  }, [])

  const value = useMemo<XRayContextValue>(
    () => ({
      isXRay,
      setXRay,
      toggleXRay,
    }),
    [isXRay, setXRay, toggleXRay],
  )

  return <XRayContext.Provider value={value}>{children}</XRayContext.Provider>
}

export function useXRay(): XRayContextValue {
  const context = useContext(XRayContext)
  if (!context) {
    throw new Error('useXRay must be used within an XRayProvider')
  }
  return context
}
