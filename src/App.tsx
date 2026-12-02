import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AboutIntro } from './components/AboutIntro'
import { AmbientBackground } from './components/AmbientBackground'
import { ContactFooter } from './components/ContactFooter'
import { Education } from './components/Education'
import { ExperienceStack } from './components/ExperienceStack'
import { Hero } from './components/Hero'
import { HeroCanvas } from './components/HeroCanvas'
import { Navigation } from './components/Navigation'
import { Preloader } from './components/Preloader'
import { ProjectsShowcase } from './components/ProjectsShowcase'
import { TechStack } from './components/TechStack'
import { UnderTheHood } from './components/UnderTheHood'
import { XRayHUD } from './components/XRayHUD'
import { useXRay } from './context/XRayContext'
import type { ProjectEntry } from './data/portfolioData'
import { useSmoothScroll } from './hooks/useSmoothScroll'

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((module) => ({
    default: module.ProjectModal,
  })),
)

export default function App() {
  const { isXRay } = useXRay()
  const [isPreloading, setIsPreloading] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null)

  const lenisRef = useSmoothScroll({
    locked: isPreloading || isMenuOpen || activeProject !== null,
  })

  // Refresh ScrollTrigger measurements once web fonts finish loading
  useEffect(() => {
    let isMounted = true
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (isMounted) {
          ScrollTrigger.refresh()
        }
      })
    }
    return () => {
      isMounted = false
    }
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    setIsPreloading(false)
  }, [])

  const handleCloseProject = useCallback(() => {
    setActiveProject(null)
  }, [])

  const handleNavigate = useCallback(
    (href: string) => {
      if (!href.startsWith('#')) return
      const target = document.querySelector<HTMLElement>(href)
      if (!target) return

      window.requestAnimationFrame(() => {
        const lenis = lenisRef.current
        if (lenis) {
          lenis.start()
          lenis.scrollTo(target, {
            duration: 1.3,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          })
        } else {
          target.scrollIntoView({ behavior: 'auto' })
        }
      })
    },
    [lenisRef],
  )

  const handleBackToTop = useCallback(() => {
    const lenis = lenisRef.current
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [lenisRef])

  return (
    <>
      <AmbientBackground />

      <HeroCanvas
        onNavigate={handleNavigate}
        disabled={isPreloading || isMenuOpen || activeProject !== null}
      />

      {isPreloading && <Preloader onComplete={handlePreloaderComplete} />}

      <Navigation
        isOpen={isMenuOpen}
        onOpenChange={setIsMenuOpen}
        onNavigate={handleNavigate}
      />

      <main className="pointer-events-none relative z-20 w-full bg-transparent text-[var(--text-primary)] transition-colors duration-500">
        <Hero ready={!isPreloading} />

        <div className="pointer-events-auto relative z-20">
          <AboutIntro />
          <ExperienceStack />
          <TechStack />
          <Education />
          <ProjectsShowcase onSelectProject={setActiveProject} />
          <UnderTheHood />
          <ContactFooter onBackToTop={handleBackToTop} />
        </div>
      </main>

      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeProject}
            onClose={handleCloseProject}
            onNavigateToSection={handleNavigate}
          />
        </Suspense>
      )}

      {isXRay && <XRayHUD />}
    </>
  )
}
