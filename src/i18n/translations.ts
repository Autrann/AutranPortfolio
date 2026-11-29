export type Language = 'es' | 'en'

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  location: string
  focus: string
  highlights: readonly string[]
  tags: readonly string[]
}

export interface TechStackCategory {
  id: string
  title: string
  items: readonly string[]
}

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
    items: readonly ExperienceItem[]
  }
  stack: {
    eyebrow: string
    heading: string
    categories: readonly TechStackCategory[]
    educationLabel: string
    education: string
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
      items: [
        {
          id: 'flecha-amarilla',
          company: 'Flecha Amarilla',
          role: 'Data Analytics & Operations Supervisor',
          period: 'Mar 2026 — Presente',
          location: 'San Luis Potosí, MX',
          focus:
            'Integridad de datos y flujo estratégico junto a un equipo nacional de analistas y 7 bases regionales de supervisión en México.',
          highlights: [
            'Diseño de un algoritmo de proximidad espacial y probabilidad cruzando telemetría de abordaje y boletaje, detectando fugas físicas y recuperando $800 – $1,600 MXN por viaje.',
            'Automatización de extracción masiva de reportes de campo (PDF/Excel) con Python y SQL.',
            'Dashboards ejecutivos en Power BI, Tableau y Excel para dirección.',
          ],
          tags: ['Python', 'SQL', 'Power BI', 'Tableau', 'Data Pipelines'],
        },
        {
          id: 'uaslp',
          company: 'UASLP — Depto. de Analítica y Desarrollo',
          role: 'Junior Fullstack Developer',
          period: 'Jun 2024 — Oct 2025',
          location: 'San Luis Potosí, MX',
          focus:
            'Desarrollo y mantenimiento de sistemas web en producción sobre Ubuntu Server.',
          highlights: [
            'Desarrollo frontend y backend con Laravel y React, pruebas de APIs REST, manejo de tokens y debugging.',
            'Análisis de comportamiento de usuarios y flujos del sistema con Python y Excel.',
            'Prototipado en Figma y trabajo ágil con GitLab y ClickUp.',
          ],
          tags: ['Laravel', 'React', 'Ubuntu Server', 'REST APIs', 'Python', 'Figma'],
        },
        {
          id: 'viesa',
          company: 'Abastecedora Industrial Viesa',
          role: 'Applications & Servers Analyst',
          period: 'May 2023 — May 2024',
          location: 'San Luis Potosí, MX',
          focus:
            'Infraestructura de servidores Linux e integración de bases de datos para sistemas de inventario, clientes y proveedores.',
          highlights: [
            'Implementación y administración de servidores Linux.',
            'Integración de bases de datos MySQL con herramientas internas en .NET.',
            'Supervisión de mantenimiento preventivo y correctivo.',
          ],
          tags: ['Linux', 'MySQL', '.NET', 'Server Admin'],
        },
      ],
    },
    stack: {
      eyebrow: 'Stack Técnico',
      heading: 'Herramientas y tecnologías en producción.',
      categories: [
        {
          id: 'engineering',
          title: 'Ingeniería & Desarrollo',
          items: [
            'React',
            'React Native',
            'Flutter',
            'TypeScript',
            'Laravel',
            'PHP',
            'C# / .NET',
            'REST APIs',
          ],
        },
        {
          id: 'data',
          title: 'Datos & Automatización',
          items: [
            'Python',
            'SQL',
            'MySQL',
            'Power BI',
            'Tableau',
            'Excel',
            'Data Visualization',
            'Pipeline Automation',
          ],
        },
        {
          id: 'infra',
          title: 'Infraestructura & Flujo',
          items: [
            'Linux / Ubuntu Server',
            'Git / GitLab',
            'Figma',
            'ClickUp',
            'Agile',
          ],
        },
      ],
      educationLabel: 'Formación',
      education:
        'Ingeniería en Computación (Especialidad en Desarrollo de Software) — UASLP | Participante Regional ICPC',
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
      items: [
        {
          id: 'flecha-amarilla',
          company: 'Flecha Amarilla',
          role: 'Data Analytics & Operations Supervisor',
          period: 'Mar 2026 — Present',
          location: 'San Luis Potosí, MX',
          focus:
            'Data integrity and strategic operational flow alongside a national analyst team and 7 regional supervision bases across Mexico.',
          highlights: [
            'Designed a spatial-proximity and probability algorithm cross-referencing boarding telemetry with ticketing data, detecting physical revenue leakage and recovering $800 – $1,600 MXN per trip.',
            'Automated large-scale extraction of field reports (PDF/Excel) using Python and SQL.',
            'Built executive dashboards in Power BI, Tableau, and Excel for leadership decision-making.',
          ],
          tags: ['Python', 'SQL', 'Power BI', 'Tableau', 'Data Pipelines'],
        },
        {
          id: 'uaslp',
          company: 'UASLP — Analytics & Development Dept.',
          role: 'Junior Fullstack Developer',
          period: 'Jun 2024 — Oct 2025',
          location: 'San Luis Potosí, MX',
          focus:
            'Development and maintenance of production web systems running on Ubuntu Server.',
          highlights: [
            'Fullstack development with Laravel and React, REST API testing, token handling, and production debugging.',
            'User behavior and system flow analysis with Python and Excel.',
            'Interface prototyping in Figma and agile delivery with GitLab and ClickUp.',
          ],
          tags: ['Laravel', 'React', 'Ubuntu Server', 'REST APIs', 'Python', 'Figma'],
        },
        {
          id: 'viesa',
          company: 'Abastecedora Industrial Viesa',
          role: 'Applications & Servers Analyst',
          period: 'May 2023 — May 2024',
          location: 'San Luis Potosí, MX',
          focus:
            'Linux server infrastructure and database integration for inventory, client, and supplier systems.',
          highlights: [
            'Deployment and administration of Linux servers.',
            'MySQL database integration with internal .NET tools.',
            'Oversight of preventive and corrective infrastructure maintenance.',
          ],
          tags: ['Linux', 'MySQL', '.NET', 'Server Admin'],
        },
      ],
    },
    stack: {
      eyebrow: 'Technical Stack',
      heading: 'Tools and technologies in production.',
      categories: [
        {
          id: 'engineering',
          title: 'Engineering & Development',
          items: [
            'React',
            'React Native',
            'Flutter',
            'TypeScript',
            'Laravel',
            'PHP',
            'C# / .NET',
            'REST APIs',
          ],
        },
        {
          id: 'data',
          title: 'Data & Automation',
          items: [
            'Python',
            'SQL',
            'MySQL',
            'Power BI',
            'Tableau',
            'Excel',
            'Data Visualization',
            'Pipeline Automation',
          ],
        },
        {
          id: 'infra',
          title: 'Infrastructure & Workflow',
          items: [
            'Linux / Ubuntu Server',
            'Git / GitLab',
            'Figma',
            'ClickUp',
            'Agile',
          ],
        },
      ],
      educationLabel: 'Education',
      education:
        'B.S. in Computer Engineering (Software Development Specialization) — UASLP | ICPC Regional Competitor',
    },
  },
}
