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
  placeholder: {
    nextSection: string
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
    placeholder: {
      nextSection: 'Sobre mí — Próximamente',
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
    placeholder: {
      nextSection: 'About — Coming Next',
    },
  },
}
