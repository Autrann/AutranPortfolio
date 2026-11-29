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
  },
}
