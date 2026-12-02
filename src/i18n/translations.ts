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
      experience: string
      projects: string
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
    viewGithub: string
    confidentialCode: string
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
  underTheHood: {
    eyebrow: string
    heading: string
    subtitle: string
    fpsLabel: string
    viewportLabel: string
    velocityLabel: string
    xrayLabel: string
    xrayActive: string
    xrayInactive: string
    labEyebrow: string
    scrubberLabel: string
    scrubberCurveDepth: string
    scrubberFlat: string
    scrubberCurved: string
    webglThemeLabel: string
    webglDprLabel: string
    webglMaterialLight: string
    webglMaterialDark: string
    scrollPipelineLabel: string
    magneticPadLabel: string
    magneticPadHint: string
    pointerFine: string
    pointerCoarse: string
  }
  contact: {
    eyebrow: string
    headline: string
    copyEmail: string
    copied: string
    directEmailLabel: string
    downloadCv: string
    socialsLabel: string
    localTimeLabel: string
    backToTop: string
  }
  xray: {
    toggleLabel: string
    exitButton: string
    bezierActive: string
    scrollLabel: string
    inspectingLabel: string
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
        experience: 'Experiencia',
        projects: 'Proyectos',
        underTheHood: '¿Qué estoy viendo?',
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
          description: 'Sistemas web fullstack, apps móviles y diseño de sistemas',
        },
        data: {
          title: 'Analista de Datos & operaciones',
          description: 'Pipelines, automatización y modelos predictivos',
        },
      },
      scrollCue: 'Desliza',
    },
    about: {
      eyebrow: 'Sobre mí',
      manifesto:
        'Diseño y construyo software escalable, automatizaciones y pipelines de datos que convierten operaciones complejas en decisiones claras y medibles.',
      caption:
        'Uniendo arquitectura fullstack con rigor analítico para resolver problemas y traducir los hallazgos a información fácil de entender.',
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
      viewGithub: 'Ver código en GitHub',
      confidentialCode: 'Código confidencial (Institucional)',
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
      metaTeaserLabel: 'Sección técnica',
      metaTeaserTitle: 'Desglose interactivo',
      metaTeaserBody:
        'El análisis completo de arquitectura, sincronización Lenis + GSAP, iluminación procedural de Three.js y métricas de rendimiento se desplegará en la sección "¿Qué estoy viendo?.',
      metaTeaserCta: '¿Qué estoy viendo?',
    },
    underTheHood: {
      eyebrow: '¿Qué estoy viendo?',
      heading: 'Este portafolio, diseccionado como sistema.',
      subtitle:
        'Telemetría en tiempo real y laboratorio interactivo con la ingeniería detrás de las animaciones, el 3D y el rendimiento a 60 FPS.',
      fpsLabel: 'FPS',
      viewportLabel: 'Viewport',
      velocityLabel: 'Scroll',
      xrayLabel: 'X-Ray',
      xrayActive: 'Activo',
      xrayInactive: 'Inactivo',
      labEyebrow: 'Laboratorio de Arquitectura',
      scrubberLabel: 'Deforma la curva Bézier de la cortina en vivo',
      scrubberCurveDepth: 'Curvatura',
      scrubberFlat: 'Plano',
      scrubberCurved: 'Curva',
      webglThemeLabel: 'Tema activo',
      webglDprLabel: 'Límite DPR',
      webglMaterialLight: 'Cerámica mate #DCDCD6 · Wire 8%',
      webglMaterialDark: 'Grafito mate #1D1D22 · Wire 8%',
      scrollPipelineLabel: 'Pipeline sincronizado por frame',
      magneticPadLabel: 'Prueba el retorno elástico',
      magneticPadHint: 'Mueve el cursor sobre el nodo',
      pointerFine: 'Puntero fino (Desktop)',
      pointerCoarse: 'Puntero táctil (Desactivado)',
    },
    contact: {
      eyebrow: 'Contacto',
      headline: 'Hablemos de tu próximo proyecto.',
      copyEmail: 'Copiar correo',
      copied: '¡Copiado!',
      directEmailLabel: 'O escríbeme directo a',
      downloadCv: 'Descargar CV',
      socialsLabel: 'Redes',
      localTimeLabel: 'Hora local',
      backToTop: 'Volver arriba',
    },
    xray: {
      toggleLabel: 'Modo X-Ray',
      exitButton: 'SALIR X-RAY',
      bezierActive: 'Cuerda Bézier',
      scrollLabel: 'Scroll',
      inspectingLabel: 'Inspector',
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
        experience: 'Experience',
        projects: 'Projects',
        underTheHood: 'What am I looking at?',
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
          description: 'Fullstack systems, mobile apps & system design',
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
        'Bridging fullstack architecture with analytical rigor to solve production challenges and translate the data into easy to understand information.',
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
      eyebrow: 'Selected Projects',
      heading: 'Systems, applications, and interactive builds.',
      viewBadge: 'View',
      tapToExplore: 'Explore case',
      closeModal: 'Close project viewer',
      visitLive: 'Open live system',
      openFigma: 'Open in Figma',
      viewGithub: 'View on GitHub',
      confidentialCode: 'Confidential Code (Institutional)',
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
        'The complete breakdown of architecture, Lenis + GSAP ticker sync, procedural Three.js lighting, and frame-rate budgets lives in the "What am I looking at?" section.',
      metaTeaserCta: 'Jump to "What am I looking at?"',
    },
    underTheHood: {
      eyebrow: 'What am I looking at?',
      heading: 'This portfolio, dissected as an engineering system.',
      subtitle:
        'Live runtime telemetry and an interactive lab breaking down the motion math, WebGL sculpture, and 60 FPS architecture powering this site.',
      fpsLabel: 'FPS',
      viewportLabel: 'Viewport',
      velocityLabel: 'Scroll',
      xrayLabel: 'X-Ray',
      xrayActive: 'Active',
      xrayInactive: 'Off',
      labEyebrow: 'Architecture Lab',
      scrubberLabel: 'Deform the curtain Bézier curve live',
      scrubberCurveDepth: 'Curve depth',
      scrubberFlat: 'Flat',
      scrubberCurved: 'Curved',
      webglThemeLabel: 'Active theme',
      webglDprLabel: 'DPR cap',
      webglMaterialLight: 'Matte ceramic #DCDCD6 · 8% wire',
      webglMaterialDark: 'Matte graphite #1D1D22 · 8% wire',
      scrollPipelineLabel: 'Per-frame synchronized pipeline',
      magneticPadLabel: 'Test elastic spring-back',
      magneticPadHint: 'Move cursor over the node',
      pointerFine: 'Fine pointer (Desktop)',
      pointerCoarse: 'Coarse touch (Disabled)',
    },
    contact: {
      eyebrow: 'Contact',
      headline: "Let's talk about your next project.",
      copyEmail: 'Copy email',
      copied: 'Copied!',
      directEmailLabel: 'Or reach out directly at',
      downloadCv: 'Download CV',
      socialsLabel: 'Socials',
      localTimeLabel: 'Local time',
      backToTop: 'Back to top',
    },
    xray: {
      toggleLabel: 'X-Ray Mode',
      exitButton: 'EXIT X-RAY',
      bezierActive: 'Bézier String',
      scrollLabel: 'Scroll',
      inspectingLabel: 'Inspect',
    },
  },
}
