import { useCallback, useState } from 'react'
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { Preloader } from './components/Preloader'
import { useLanguage } from './context/LanguageContext'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  const { t } = useLanguage()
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

      <main className="w-full bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-500">
        <Hero ready={!isPreloading} />

        {/* Placeholder section to verify scroll transition & Hero exit */}
        <section
          id="about"
          aria-label={t.placeholder.nextSection}
          className="flex min-h-[100svh] w-full items-center justify-center border-t border-[var(--border-color)] bg-[var(--bg-secondary)] px-6 text-[var(--text-secondary)] transition-colors duration-500"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase">
            {t.placeholder.nextSection}
          </p>
        </section>
      </main>
    </>
  )
}
