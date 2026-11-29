import { useCallback, useState } from 'react'
import { Navigation } from './components/Navigation'
import { Preloader } from './components/Preloader'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  const [isPreloading, setIsPreloading] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useSmoothScroll({ locked: isPreloading || isMenuOpen })

  const handlePreloaderComplete = useCallback(() => {
    setIsPreloading(false)
  }, [])

  return (
    <>
      {isPreloading && <Preloader onComplete={handlePreloaderComplete} />}

      <Navigation isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} />

      <main
        id="home"
        className="min-h-[200vh] w-full bg-[#F2F2EE] text-[#111111]"
      >
        <section className="flex min-h-[100svh] w-full items-center px-6 sm:px-12 lg:px-20">
          <h1 className="max-w-5xl text-[clamp(2.5rem,6.5vw,5.75rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-[#111111]">
            Luis Fernando Montes —{' '}
            <span className="text-[#555555]">Software &amp; Data Engineer</span>
          </h1>
        </section>
      </main>
    </>
  )
}
