import { useCallback, useState } from 'react'
import { Hero } from './components/Hero'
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

      <main className="w-full bg-[#F2F2EE] text-[#111111]">
        <Hero ready={!isPreloading} />

        {/* Dark placeholder section to verify scroll transition & Hero exit */}
        <section
          id="about"
          aria-label="Next section placeholder"
          className="flex min-h-[100svh] w-full items-center justify-center bg-[#0D0D0F] px-6 text-[#F2F2EE]"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-[#F2F2EE]/45 uppercase">
            02 // About — Coming Next
          </p>
        </section>
      </main>
    </>
  )
}
