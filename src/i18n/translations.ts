export type Language = 'es' | 'en'

export interface TranslationDictionary {
  nav: {
    signatureDefault: string
    signatureHover: string
    openMenu: string
    closeMenu: string
    drawerLabel: string
    drawerHeading: string
    primaryNavLabel: string
    links: {
      home: string
      about: string
      work: string
      underTheHood: string
      contact: string
    }
    switchToLight: string
    switchToDark: string
    themeLight: string
    themeDark: string
    switchLanguage: string
  }
  hero: {
    sectionLabel: string
    location: string
    availability: string
    disciplines: {
      software: {
        title: string
        description: string
      }
      data: {
        title: string
        description: string
      }
    }
    scrollCue: string
  }
  about: {
    eyebrow: string
    manifesto: string
    caption: string
  }
  experience: {
    eyebrow: string
    heading: string
    highlightsLabel: string
  }
  stack: {
    eyebrow: string
    heading: string
  }
  education: {
    eyebrow: string
    recognitionsLabel: string
  }
  projects: {
    eyebrow: string
    heading: string
    viewBadge: string
    tapToExplore: string
    closeModal: string
    visitLive: string
    openFigma: string
    problemLabel: string
    solutionLabel: string
    stackLabel: string
    interactiveDemoLabel: string
    figmaNotice: string
    figmaLoading: string
    galleryPrev: string
    galleryNext: string
    galleryFallbackTitle: string
    galleryFallbackHint: string
    workflowInstruction: string
    workflowFrontend: string
    workflowBackend: string
    metaTeaserLabel: string
    metaTeaserTitle: string
    metaTeaserBody: string
    metaTeaserCta: string
  }
}

export const translations: Record<Language, TranslationDictionary> = {
  es: {
    nav: {
      signatureDefault: 'Luis Autran',
      signatureHover: 'Código por Luis',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      drawerLabel: 'Navegación del sitio',
      drawerHeading: 'Navegación',
      primaryNavLabel: 'Navegación principal',
      links: {
        home: 'Inicio',
        about: 'Sobre mí',
        work: 'Proyectos',
        underTheHood: 'Bajo el Capó',
        contact: 'Contacto',
      },
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      switchLanguage: 'Cambiar idioma a inglés',
    },
    hero: {
      sectionLabel: 'Introducción',
      location: 'San Luis Potosí, MX',
      availability: 'Disponible para proyectos',
      disciplines: {
        software: {
          title: 'Ingeniero de Software',
          description: 'Sistemas fullstack, apps móviles y APIs escalables',
        },
        data: {
          title: 'Analista de Datos y Operaciones',
          description: 'Pipelines analíticos, automatización y modelos predictivos',
        },
      },
      scrollCue: 'Desliza',
    },
    about: {
      eyebrow: 'Sobre mí',
      manifesto:
        'Diseño y construyo software escalable, automatizaciones y pipelines de datos que convierten operaciones complejas en decisiones claras y medibles.',
      caption:
        'Uniendo arquitectura fullstack con rigor analítico para resolver problemas reales en producción.',
    },
    experience: {
      eyebrow: 'Experiencia Profesional',
      heading: 'Trayectoria en sistemas, datos y operación.',
      highlightsLabel: 'Impacto clave',
    },
    stack: {
      eyebrow: 'Stack Técnico',
      heading: 'Herramientas y tecnologías en producción.',
    },
    education: {
      eyebrow: 'Educación',
      recognitionsLabel: 'Reconocimientos & Certificaciones',
    },
    projects: {
      eyebrow: 'Proyectos Seleccionados',
      heading: 'Sistemas, aplicaciones y experimentos interactivos.',
      viewBadge: 'Ver',
      tapToExplore: 'Explorar caso',
      closeModal: 'Cerrar visor de proyecto',
      visitLive: 'Abrir sistema en vivo',
      openFigma: 'Abrir en Figma',
      problemLabel: 'Reto',
      solutionLabel: 'Solución',
      stackLabel: 'Tecnologías',
      interactiveDemoLabel: 'Demo & Arquitectura',
      figmaNotice:
        'Vista directa e interactiva del prototipo en Figma — puedes navegar las pantallas aquí mismo. Puede tardar unos segundos en cargar.',
      figmaLoading: 'Cargando prototipo interactivo de Figma…',
      galleryPrev: 'Pantalla anterior',
      galleryNext: 'Pantalla siguiente',
      galleryFallbackTitle: 'Captura pendiente',
      galleryFallbackHint: 'Coloca tu imagen en',
      workflowInstruction: 'Selecciona cada fase para inspeccionar el flujo técnico',
      workflowFrontend: 'Frontend',
      workflowBackend: 'Backend & Servidor',
      metaTeaserLabel: 'Próxima sección técnica',
      metaTeaserTitle: 'Desglose interactivo en construcción',
      metaTeaserBody:
        'El análisis completo de arquitectura, sincronización Lenis + GSAP, iluminación procedural de Three.js y métricas de rendimiento se desplegará en la sección "Bajo el Capó".',
      metaTeaserCta: 'Ir a Bajo el Capó',
    },
  },
  en: {
    nav: {
      signatureDefault: 'Luis Autran',
      signatureHover: 'Code by Luis',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      drawerLabel: 'Site navigation',
      drawerHeading: 'Navigation',
      primaryNavLabel: 'Primary navigation',
      links: {
        home: 'Home',
        about: 'About',
        work: 'Work',
        underTheHood: 'Under the Hood',
        contact: 'Contact',
      },
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      themeLight: 'Light',
      themeDark: 'Dark',
      switchLanguage: 'Switch language to Spanish',
    },
    hero: {
      sectionLabel: 'Introduction',
      location: 'San Luis Potosí, MX',
      availability: 'Available for projects',
      disciplines: {
        software: {
          title: 'Software Engineer',
          description: 'Fullstack systems, mobile apps & scalable APIs',
        },
        data: {
          title: 'Data & Operations Analyst',
          description: 'Analytics pipelines, automation & predictive models',
        },
      },
      scrollCue: 'Scroll',
    },
    about: {
      eyebrow: 'About',
      manifesto:
        'I design and build scalable software, automation, and data pipelines that turn complex operations into clear, measurable business decisions.',
      caption:
        'Bridging fullstack architecture with analytical rigor to solve real-world production challenges.',
    },
    experience: {
      eyebrow: 'Professional Experience',
      heading: 'Track record across systems, data, and operations.',
      highlightsLabel: 'Key impact',
    },
    stack: {
      eyebrow: 'Technical Stack',
      heading: 'Tools and technologies in production.',
    },
    education: {
      eyebrow: 'Education',
      recognitionsLabel: 'Recognitions & Certifications',
    },
    projects: {
      eyebrow: 'Selected Work',
      heading: 'Systems, applications, and interactive builds.',
      viewBadge: 'View',
      tapToExplore: 'Explore case',
      closeModal: 'Close project viewer',
      visitLive: 'Open live system',
      openFigma: 'Open in Figma',
      problemLabel: 'Challenge',
      solutionLabel: 'Solution',
      stackLabel: 'Technologies',
      interactiveDemoLabel: 'Demo & Architecture',
      figmaNotice:
        'Live interactive Figma prototype — you can navigate the screens right here. It may take a few seconds to load.',
      figmaLoading: 'Loading interactive Figma prototype…',
      galleryPrev: 'Previous screen',
      galleryNext: 'Next screen',
      galleryFallbackTitle: 'Screenshot pending',
      galleryFallbackHint: 'Place your image at',
      workflowInstruction: 'Select any stage to inspect the technical flow',
      workflowFrontend: 'Frontend',
      workflowBackend: 'Backend & Server',
      metaTeaserLabel: 'Upcoming technical deep-dive',
      metaTeaserTitle: 'Interactive breakdown coming next',
      metaTeaserBody:
        'The complete breakdown of architecture, Lenis + GSAP ticker sync, procedural Three.js lighting, and frame-rate budgets lives in the "Under the Hood" section.',
      metaTeaserCta: 'Jump to Under the Hood',
    },
  },
}
