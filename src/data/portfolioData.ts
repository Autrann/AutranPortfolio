import type { Language } from '../i18n/translations'

export interface LocalizedText {
  es: string
  en: string
}

export interface ExperienceEntry {
  id: string
  company: LocalizedText
  role: string
  period: LocalizedText
  location: string
  focus: LocalizedText
  highlights: {
    es: readonly string[]
    en: readonly string[]
  }
  /** Edita esta lista para agregar o quitar herramientas en segundos */
  tools: readonly string[]
}

export interface TechCategory {
  id: string
  title: LocalizedText
  /** Edita esta lista para actualizar el Stack Técnico automáticamente */
  tools: readonly string[]
}

export interface RecognitionItem {
  id: string
  issuer: string
  title: LocalizedText
}

export interface EducationProfile {
  degree: LocalizedText
  institution: string
  period: string
  location: string
  recognitions: readonly RecognitionItem[]
}

/**
 * Helper para resolver texto localizado según el idioma activo.
 */
export function localize(text: LocalizedText, lang: Language): string {
  return text[lang]
}

// ============================================================================
// EXPERIENCIA PROFESIONAL
// ============================================================================
export const EXPERIENCE_DATA: readonly ExperienceEntry[] = [
  {
    id: 'flecha-amarilla',
    company: {
      es: 'Flecha Amarilla',
      en: 'Flecha Amarilla',
    },
    role: 'Data Analytics & Operations Supervisor',
    period: {
      es: 'Mar 2026 — Presente',
      en: 'Mar 2026 — Present',
    },
    location: 'San Luis Potosí, MX',
    focus: {
      es: 'Integridad de datos y flujo estratégico junto a un equipo nacional de analistas y 7 bases regionales de supervisión en México.',
      en: 'Data integrity and strategic operational flow alongside a national analyst team and 7 regional supervision bases across Mexico.',
    },
    highlights: {
      es: [
        'Diseño de un algoritmo de proximidad espacial y probabilidad cruzando telemetría de abordaje y boletaje, detectando fugas físicas y recuperando $800 – $1,600 MXN por viaje.',
        'Automatización de extracción masiva de reportes de campo (PDF/Excel) con Python y SQL.',
        'Dashboards ejecutivos en Power BI, Tableau y Excel para dirección.',
      ],
      en: [
        'Designed a spatial-proximity and probability algorithm cross-referencing boarding telemetry with ticketing data, detecting physical revenue leakage and recovering $800 – $1,600 MXN per trip.',
        'Automated large-scale extraction of field reports (PDF/Excel) using Python and SQL.',
        'Built executive dashboards in Power BI, Tableau, and Excel for leadership decision-making.',
      ],
    },
    tools: ['Python', 'SQL', 'Power BI', 'Tableau', 'Data Pipelines'],
  },
  {
    id: 'uaslp',
    company: {
      es: 'UASLP — Depto. de Analítica y Desarrollo',
      en: 'UASLP — Analytics & Development Dept.',
    },
    role: 'Junior Fullstack Developer',
    period: {
      es: 'Jun 2024 — Oct 2025',
      en: 'Jun 2024 — Oct 2025',
    },
    location: 'San Luis Potosí, MX',
    focus: {
      es: 'Desarrollo y mantenimiento de sistemas web en producción sobre Ubuntu Server.',
      en: 'Development and maintenance of production web systems running on Ubuntu Server.',
    },
    highlights: {
      es: [
        'Desarrollo frontend y backend con Laravel y React, pruebas de APIs REST, manejo de tokens y debugging.',
        'Análisis de comportamiento de usuarios y flujos del sistema con Python y Excel.',
        'Prototipado en Figma y trabajo ágil con GitLab y ClickUp.',
      ],
      en: [
        'Fullstack development with Laravel and React, REST API testing, token handling, and production debugging.',
        'User behavior and system flow analysis with Python and Excel.',
        'Interface prototyping in Figma and agile delivery with GitLab and ClickUp.',
      ],
    },
    tools: ['Laravel', 'React', 'Ubuntu Server', 'REST APIs', 'Python', 'Figma'],
  },
  {
    id: 'viesa',
    company: {
      es: 'Abastecedora Industrial Viesa',
      en: 'Abastecedora Industrial Viesa',
    },
    role: 'Applications & Servers Analyst',
    period: {
      es: 'May 2023 — May 2024',
      en: 'May 2023 — May 2024',
    },
    location: 'San Luis Potosí, MX',
    focus: {
      es: 'Infraestructura de servidores Linux e integración de bases de datos para sistemas de inventario, clientes y proveedores.',
      en: 'Linux server infrastructure and database integration for inventory, client, and supplier systems.',
    },
    highlights: {
      es: [
        'Implementación y administración de servidores Linux.',
        'Integración de bases de datos MySQL con herramientas internas en .NET.',
        'Supervisión de mantenimiento preventivo y correctivo.',
      ],
      en: [
        'Deployment and administration of Linux servers.',
        'MySQL database integration with internal .NET tools.',
        'Oversight of preventive and corrective infrastructure maintenance.',
      ],
    },
    tools: ['Linux', 'MySQL', '.NET', 'Server Admin'],
  },
]

// ============================================================================
// STACK TÉCNICO (POR CATEGORÍA)
// ============================================================================
export const TECH_STACK_DATA: readonly TechCategory[] = [
  {
    id: 'engineering',
    title: {
      es: 'Ingeniería & Desarrollo',
      en: 'Engineering & Development',
    },
    tools: [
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
    title: {
      es: 'Datos & Automatización',
      en: 'Data & Automation',
    },
    tools: [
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
    title: {
      es: 'Infraestructura & Flujo',
      en: 'Infrastructure & Workflow',
    },
    tools: [
      'Linux / Ubuntu Server',
      'Git / GitLab',
      'Figma',
      'ClickUp',
      'Agile',
    ],
  },
]

// ============================================================================
// EDUCACIÓN, RECONOCIMIENTOS Y CERTIFICACIONES
// ============================================================================
export const EDUCATION_DATA: EducationProfile = {
  degree: {
    es: 'Ingeniería en Computación — Especialidad en Desarrollo de Software',
    en: 'Computer Engineering — Software Development Specialization',
  },
  institution: 'Universidad Autónoma de San Luis Potosí (UASLP)',
  period: '2020 — 2025',
  location: 'San Luis Potosí, MX',
  recognitions: [
    {
      id: 'icpc',
      issuer: 'ICPC (International Collegiate Programming Contest)',
      title: {
        es: 'Participante Regional',
        en: 'Regional Competitor',
      },
    },
    {
      id: 'google-cyber',
      issuer: 'Google Careers',
      title: {
        es: 'Cybersecurity, Networking & Information Security',
        en: 'Cybersecurity, Networking & Information Security',
      },
    },
    {
      id: 'ibm-python',
      issuer: 'IBM',
      title: {
        es: 'Web Development with Python',
        en: 'Web Development with Python',
      },
    },
  ],
}
