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

export type ProjectDemoType = 'workflow' | 'figma' | 'gallery' | 'meta'

export interface WorkflowStep {
  id: string
  title: LocalizedText
  summary: LocalizedText
  frontend: LocalizedText
  backend: LocalizedText
}

export interface ProjectEntry {
  id: string
  title: LocalizedText
  role: LocalizedText
  year: string
  description: LocalizedText
  problem: LocalizedText
  solution: LocalizedText
  /** Edita esta lista para agregar o quitar herramientas del proyecto */
  tools: readonly string[]
  demoType: ProjectDemoType
  /** URL en vivo del proyecto (si aplica) */
  liveUrl?: string
  /** URL del prototipo interactivo de Figma (si aplica) */
  figmaUrl?: string
  /** URL del repositorio en GitHub (si el código es público) */
  githubUrl?: string
  /** Marca el proyecto como código privado/confidencial institucional */
  isConfidential?: boolean
  /** Rutas de capturas dentro de public/ (ej. '/projects/gofitSS1.jpg') */
  images?: readonly string[]
  /** Imagen principal de preview (usada en mobile y fallback visual si no existe aún) */
  previewImage?: string
  /** Pasos interactivos para demos tipo 'workflow' */
  workflowSteps?: readonly WorkflowStep[]
  /** Tono de superficie mate para la vista previa flotante */
  previewSurface: string
  /** Etiqueta técnica corta mostrada en el preview */
  previewMeta: LocalizedText
}

export type ArchitectureModuleId =
  | 'curtain'
  | 'webgl'
  | 'scroll'
  | 'magnetic'

export interface ArchitectureModule {
  id: ArchitectureModuleId
  title: LocalizedText
  tag: string
  summary: LocalizedText
  details: {
    es: readonly string[]
    en: readonly string[]
  }
  snippet: string
}

export interface ContactProfile {
  email: string
  location: string
  githubUrl: string
  linkedinUrl: string
  cvPath: string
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
      es: 'Supervisor de la integridad de datos coordinado junto a un equipo nacional de analistas y 7 bases regionales de supervisión en México.',
      en: 'Supervisor of the Data integrity and strategic operational flow alongside a national analyst team and 7 regional supervision bases across Mexico.',
    },
    highlights: {
      es: [
        'Diseño de un algoritmo de proximidad espacial y probabilidad cruzando telemetría de abordaje y boletaje, detectando fugas físicas y recuperando $800 – $1,600 MXN por viaje.',
        'Automatización de extracción masiva de reportes de campo (PDF/Excel) con Python y SQL.',
        'Dashboards ejecutivos en Power BI, Tableau y Excel para la toma de decisiones.',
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
      es: 'Desarrollo y mantenimiento de sistemas web en producción manejados con VMware y Ubuntu Server.',
      en: 'Development and maintenance of production web systems running on VMware and Ubuntu Server.',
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

// ============================================================================
// PROYECTOS DESTACADOS (SHOWCASE + CASE STUDY MODAL)
// ============================================================================
export const PROJECTS_DATA: readonly ProjectEntry[] = [
  {
    id: 'uaslp-constancias',
    title: {
      es: 'Sistema de Constancias UASLP',
      en: 'UASLP Certificates System',
    },
    role: {
      es: 'Fullstack Web System — Producción Institucional',
      en: 'Fullstack Web System — Institutional Production',
    },
    year: '2025',
    description: {
      es: 'Plataforma oficial para que alumnos de la Facultad de Ingeniería UASLP soliciten y gestionen sus constancias de estudios completamente en línea.',
      en: 'Official platform enabling UASLP Faculty of Engineering students to request and manage academic certificates completely online.',
    },
    problem: {
      es: 'El trámite tradicional requería filas presenciales, validación manual de estatus académico y seguimiento fragmentado en ventanilla escolar.',
      en: 'The traditional process required in-person queues, manual academic status checks, and fragmented follow-up at administrative desks.',
    },
    solution: {
      es: 'Arquitectura web en producción sobre Ubuntu Server con autenticación institucional, generación de solicitudes trazables, validación en base de datos y emisión digital automatizada.',
      en: 'Production web architecture on Ubuntu Server with institutional authentication, traceable requests, database validation, and automated digital certificate issuance.',
    },
    tools: ['PHP', 'Laravel', 'MySQL', 'Ubuntu Server', 'JavaScript'],
    demoType: 'workflow',
    liveUrl:
      'https://servicios.ing.uaslp.mx/gtm/projects/constancias/views/login.php',
    isConfidential: true,
    previewImage: '/projects/uaslpPreview.png',
    previewSurface: '#17191E',
    previewMeta: {
      es: 'Producción · Facultad de Ingeniería',
      en: 'Production · Faculty of Engineering',
    },
    workflowSteps: [
      {
        id: 'auth',
        title: {
          es: 'Autenticación',
          en: 'Authentication',
        },
        summary: {
          es: 'El alumno ingresa con sus credenciales institucionales UASLP en una sesión protegida.',
          en: 'Students sign in with their UASLP institutional credentials inside a protected session.',
        },
        frontend: {
          es: 'Formulario validado en cliente con feedback inmediato de errores y protección contra envíos duplicados.',
          en: 'Client-validated login form with immediate error feedback and duplicate-submit protection.',
        },
        backend: {
          es: 'Verificación de credenciales, emisión de sesión segura y consulta del perfil académico activo en MySQL.',
          en: 'Credential verification, secure session issuance, and active academic profile lookup in MySQL.',
        },
      },
      {
        id: 'request',
        title: {
          es: 'Solicitud en Línea',
          en: 'Online Request',
        },
        summary: {
          es: 'Selección del tipo de constancia requerida con previsualización de datos del estudiante.',
          en: 'Selection of the required certificate type with live preview of student metadata.',
        },
        frontend: {
          es: 'Selector dinámico de trámites y resumen en tiempo real antes de confirmar el folio.',
          en: 'Dynamic certificate selector and real-time summary before confirming the request ticket.',
        },
        backend: {
          es: 'Registro transaccional del folio en MySQL, control de duplicados y bitácora de auditoría.',
          en: 'Transactional ticket creation in MySQL, duplicate guards, and audit logging.',
        },
      },
      {
        id: 'validation',
        title: {
          es: 'Validación Institucional',
          en: 'Institutional Validation',
        },
        summary: {
          es: 'Verificación automática de inscripción vigente, créditos y reglas administrativas de la facultad.',
          en: 'Automated verification of active enrollment, credits, and faculty administrative rules.',
        },
        frontend: {
          es: 'Indicador claro de estado del trámite con actualización sin recargar toda la vista.',
          en: 'Clear status tracker updating request progress without full page reloads.',
        },
        backend: {
          es: 'Reglas de negocio en PHP/Laravel validando estatus escolar y firma de integridad en servidor Ubuntu.',
          en: 'PHP/Laravel business rules validating enrollment status and integrity signatures on Ubuntu Server.',
        },
      },
      {
        id: 'issuance',
        title: {
          es: 'Emisión Digital',
          en: 'Digital Issuance',
        },
        summary: {
          es: 'Generación del documento oficial listo para descarga y verificación administrativa.',
          en: 'Generation of the official document ready for download and administrative verification.',
        },
        frontend: {
          es: 'Descarga directa del comprobante e historial consultable desde cualquier dispositivo.',
          en: 'Direct document download and accessible request history across desktop and mobile.',
        },
        backend: {
          es: 'Renderizado estructurado del documento, sellado con identificador único y archivo histórico.',
          en: 'Structured document rendering, unique identifier stamping, and historical archival.',
        },
      },
    ],
  },
  {
    id: 'pennypal',
    title: {
      es: 'PennyPal',
      en: 'PennyPal',
    },
    role: {
      es: 'Mobile App — Flutter',
      en: 'Mobile App — Flutter',
    },
    year: '2025',
    description: {
      es: 'Aplicación móvil de finanzas personales para niños y adolescentes. Con manejo y gestión de usuarios, consumo de APIs y base de datos.',
      en: 'Personal finance mobile application for kids and teenagers. With user management, REST API consumption, and database persistence.',
    },
    problem: {
      es: 'En las escuelas no se le enseña sobre salud financiera a los niños ni a los adolescentes',
      en: 'Kids and teenagers are not getting involved in the healthy financial life in schools.',
    },
    solution: {
      es: 'Experiencia móvil fluida en Flutter centrada en registro rápido de ingresos y egresos, cuentas sincronizadas mediante APIs REST y visualización clara de presupuestos.',
      en: 'Streamlined Flutter mobile experience focused on rapid expense logging, REST API-synced accounts, and clear budget visibility.',
    },
    tools: ['Flutter', 'Dart', 'REST APIs', 'Database', 'Figma'],
    demoType: 'figma',
    figmaUrl:
      'https://www.figma.com/proto/yiUZuEBQ16H5hMqLWgCjdx/PennyPal?node-id=4-19&t=I99KydMoaX4if3Ex-1&starting-point-node-id=4%3A19',
    githubUrl: 'https://github.com/Autrann/_PennyPal',
    previewImage: '/projects/pennypalPreview.png',
    previewSurface: '#181D1A',
    previewMeta: {
      es: 'Prototipo Interactivo · Figma',
      en: 'Interactive Prototype · Figma',
    },
  },
  {
    id: 'gofit',
    title: {
      es: 'GoFit',
      en: 'GoFit',
    },
    role: {
      es: 'Mobile App — React Native',
      en: 'Mobile App — React Native',
    },
    year: '2024',
    description: {
      es: 'Aplicación móvil fitness con gestión de base de datos, rutinas y notificaciones push.',
      en: 'Fitness mobile application with database management, workout routines, and push notifications.',
    },
    problem: {
      es: 'Mantener consistencia en rutinas de entrenamiento requiere seguimiento ágil de sesiones y recordatorios oportunos sin fricción.',
      en: 'Staying consistent with training routines requires fast session tracking and timely, frictionless reminders.',
    },
    solution: {
      es: 'App construida en React Native y TypeScript con rutinas estructuradas, persistencia en base de datos y sistema de notificaciones push para hábitos diarios.',
      en: 'Built with React Native and TypeScript featuring structured workout routines, database persistence, and push notifications for daily habits.',
    },
    tools: ['React Native', 'TypeScript', 'Database', 'Push Notifications'],
    demoType: 'gallery',
    githubUrl: 'https://github.com/Autrann/GoFit_App',
    images: [
      '/projects/gofitSS1.jpeg',
      '/projects/gofitSS2.jpeg',
      '/projects/gofitSS3.jpeg',
      '/projects/gofitSS4.jpeg',
      '/projects/gofitSS5.jpeg',
    ],
    previewImage: '/projects/previewGoFitt.jpg',
    previewSurface: '#1D1A18',
    previewMeta: {
      es: 'Galería Móvil · React Native',
      en: 'Mobile Gallery · React Native',
    },
  },
  {
    id: 'meta-portfolio',
    title: {
      es: 'Este Portafolio',
      en: 'This Portfolio',
    },
    role: {
      es: 'Creative Development / Interactive Web',
      en: 'Creative Development / Interactive Web',
    },
    year: '2026',
    description: {
      es: 'Caso de estudio técnico sobre la arquitectura, animaciones GSAP, Three.js y rendimiento de este mismo sitio.',
      en: 'Technical case study on the architecture, GSAP choreography, Three.js sculpture, and performance of this very site.',
    },
    problem: {
      es: 'Actualizar mi portafolio :)',
      en: 'Give my portfolio an update :)',
    },
    solution: {
      es: 'Sistema modular en React + TypeScript con GSAP ScrollTrigger sincronizado al ticker de Lenis, escultura 3D reactiva al tema y variables CSS nativas.',
      en: 'Modular React + TypeScript architecture syncing GSAP ScrollTrigger to the Lenis ticker, theme-reactive 3D sculpture, and native CSS theme tokens.',
    },
    tools: ['React', 'TypeScript', 'GSAP', 'Three.js', 'Lenis'],
    demoType: 'meta',
    githubUrl: 'https://github.com/Autrann/AutranPortfolio',
    previewImage: '/projects/portfolioPreview.png',
    previewSurface: '#141416',
    previewMeta: {
      es: 'Arquitectura · 60 FPS WebGL + GSAP',
      en: 'Architecture · 60 FPS WebGL + GSAP',
    },
  },
]

// ============================================================================
// UNDER THE HOOD — PILARES DE ARQUITECTURA DE ESTE PORTAFOLIO
// ============================================================================
export const ARCHITECTURE_MODULES: readonly ArchitectureModule[] = [
  {
    id: 'curtain',
    title: {
      es: 'Curtain Morphing',
      en: 'Curtain Morphing',
    },
    tag: 'SVG + GSAP',
    summary: {
      es: 'El preloader y el menú lateral deforman una curva Bézier cuadrática (Q) mientras se trasladan en GPU, logrando un borde líquido que se aplana al salir.',
      en: 'Both the preloader and side drawer morph a quadratic Bézier curve (Q) while translating on the GPU, creating a liquid edge that flattens on exit.',
    },
    details: {
      es: [
        'Misma estructura de comandos SVG (M L L Q L) para interpolación directa con gsap.to(..., { attr: { d } }).',
        'Contenedor animado únicamente con transform (y / xPercent) para mantener 60 FPS sin reflujos.',
        'Bloqueo sincronizado de Lenis durante el preloader y liberación automática al completar.',
      ],
      en: [
        'Matching SVG command topology (M L L Q L) enables direct interpolation via gsap.to(..., { attr: { d } }).',
        'Container translates strictly via GPU transform (y / xPercent) for 60 FPS with zero layout thrash.',
        'Lenis scroll is locked during the preloader and released automatically on timeline completion.',
      ],
    },
    snippet: `M0 0 L\${w} 0 L\${w} \${h} Q\${w/2} \${h + depth} 0 \${h} Z`,
  },
  {
    id: 'webgl',
    title: {
      es: 'WebGL & Colorimetría',
      en: 'WebGL & Colorimetry',
    },
    tag: 'Three.js / R3F',
    summary: {
      es: 'Escultura geométrica en React Three Fiber con iluminación procedural sin HDR externos y transición suave de materiales según el tema Claro/Oscuro.',
      en: 'Geometric sculpture in React Three Fiber with procedural studio lighting (zero external HDR fetches) and smooth material transitions synced to Light/Dark theme.',
    },
    details: {
      es: [
        'Throttling adaptativo de densidad de píxeles: dpr={[1, 1.5]} en mobile y dpr={[1, 2]} en desktop.',
        'Interpolación en tiempo real de color y roughness (cerámica #DCDCD6 en claro vs. grafito #1D1D22 en oscuro).',
        'Rotación con THREE.MathUtils.damp siguiendo el puntero en desktop y deriva orgánica en pantallas táctiles.',
      ],
      en: [
        'Adaptive pixel ratio throttling: dpr={[1, 1.5]} on mobile and dpr={[1, 2]} on desktop.',
        'Real-time color and roughness lerping (matte ceramic #DCDCD6 in light vs. graphite #1D1D22 in dark).',
        'Frame-rate-independent THREE.MathUtils.damp pointer tracking on desktop and organic drift on touch screens.',
      ],
    },
    snippet: `coreMat.color.lerp(isDark ? DARK_CORE : LIGHT_CORE, delta * 6)`,
  },
  {
    id: 'scroll',
    title: {
      es: 'Coreografía de Scroll',
      en: 'Scroll Choreography',
    },
    tag: 'Lenis + ScrollTrigger',
    summary: {
      es: 'Un solo bucle de animación gobierna toda la página: Lenis alimenta a ScrollTrigger dentro del ticker de GSAP y gsap.matchMedia() separa físicas desktop y mobile.',
      en: 'A single animation loop drives the entire site: Lenis feeds ScrollTrigger inside GSAP’s ticker, while gsap.matchMedia() isolates desktop and mobile 3D physics.',
    },
    details: {
      es: [
        'gsap.ticker.add((t) => lenis.raf(t * 1000)) con lagSmoothing(0) elimina desfasamientos entre scroll y triggers.',
        'Apilamiento físico en ExperienceStack con sticky + transformOrigin: center top y perspectiva 3D en mobile.',
        'Limpieza garantizada con gsap.context() y mm.revert(), más soporte total a prefers-reduced-motion.',
      ],
      en: [
        'gsap.ticker.add((t) => lenis.raf(t * 1000)) with lagSmoothing(0) eliminates scroll-to-trigger drift.',
        'Physical deck stacking in ExperienceStack with sticky + transformOrigin: center top and 3D perspective on mobile.',
        'Guaranteed cleanup via gsap.context() and mm.revert(), plus full prefers-reduced-motion compliance.',
      ],
    },
    snippet: `lenis.on('scroll', ScrollTrigger.update); gsap.ticker.lagSmoothing(0)`,
  },
  {
    id: 'magnetic',
    title: {
      es: 'Física Magnética & iOS',
      en: 'Magnetic Physics & iOS',
    },
    tag: 'quickTo + 100dvh',
    summary: {
      es: 'Atracción táctil con gsap.quickTo y retorno elástico en desktop, desactivación automática en touch y soporte real de viewport dinámico y safe areas en iOS.',
      en: 'Tactile attraction via gsap.quickTo with elastic spring-back on desktop, automatic disable on touch, and dynamic viewport + iOS safe-area handling.',
    },
    details: {
      es: [
        'gsap.quickTo reutiliza tweens internos con elastic.out(1, 0.3) sin crear instancias en cada mousemove.',
        'Detección de (pointer: coarse) para desactivar el magnetismo en celular y proteger gestos de scroll/tap.',
        'Modales y menú en h-[100dvh] con viewport-fit=cover y padding calc(... + env(safe-area-inset-bottom)).',
      ],
      en: [
        'gsap.quickTo reuses internal tweens with elastic.out(1, 0.3) without allocating new tweens per mousemove.',
        '(pointer: coarse) detection automatically disables magnetism on touch devices to protect scroll/tap gestures.',
        'Overlays use h-[100dvh], viewport-fit=cover, and calc(... + env(safe-area-inset-bottom)) for iOS Safari.',
      ],
    },
    snippet: `gsap.quickTo(el, 'x', { duration: 1, ease: 'elastic.out(1, 0.3)' })`,
  },
]

// ============================================================================
// CONTACTO, REDES Y CV (CENTRALIZADO PARA EDICIÓN RÁPIDA)
// ============================================================================
export const CONTACT_DATA: ContactProfile = {
  email: 'luis.autran@hotmail.com',
  location: 'San Luis Potosí, MX',
  githubUrl: 'https://github.com/Autrann',
  linkedinUrl: 'https://www.linkedin.com/in/luisautran/',
  cvPath: '/CV.pdf',
}

export const PORTFOLIO_REPO_URL = 'https://github.com/Autrann/AutranPortfolio'
