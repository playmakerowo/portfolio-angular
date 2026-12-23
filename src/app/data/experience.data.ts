/**
 * Contenido de la sección "Experiencia" (ExperienciaComponent y sus paneles).
 * Añadir una entrada: agregar un objeto al array correspondiente; el orden del array es el de la página.
 */

/** Logro destacado sobre los paneles. */
export interface Achievement {
  /** Se muestra como prefijo animado "+N" antes del titular (appCountUp). */
  count: number;
  /** Titular tras el número (p. ej. "años creando software"). */
  headline: string;
  /** Antetítulo/etiqueta del logro. */
  credential: string;
  /** Frase de apoyo bajo el titular. */
  detail: string;
}

/** Logro mostrado en la cabecera de Experiencia. */
export const ACHIEVEMENT: Achievement = {
  count: 3,
  headline: 'años creando software',
  credential: 'Experiencia profesional',
  detail: 'Desarrollando soluciones de software de manera full stack.',
};

/** Empleo de la línea de tiempo "Trayectoria". */
export interface Job {
  /** Cargo. */
  role: string;
  /** Empresa. */
  company: string;
  /** Periodo legible (p. ej. "mar. 2024 – actualidad"). */
  period: string;
  /** Fecha de inicio para máquinas (`YYYY-MM`), usada en `<time datetime>`. */
  start: string;
  /** Fecha de fin (`YYYY-MM`); se omite si es el empleo actual. */
  end?: string;
  /** Modalidad o ciudad. */
  location: string;
  /** Resumen orientado a logros, en primera persona. */
  summary: string;
  /** Tecnologías mostradas como chips. */
  tags: readonly string[];
}

/** Empleos, del más reciente al más antiguo. */
export const JOBS: readonly Job[] = [
  {
    role: 'Desarrollador Full Stack',
    company: 'Pulse IT',
    period: 'mar. 2024 – actualidad',
    start: '2024-03',
    location: 'Remoto',
    summary: 'Desarrollo full stack con metodología ágil usando .NET, Angular, PostgreSQL y Docker.',
    tags: ['.NET', 'Angular', 'PostgreSQL', 'Docker', 'Agile'],
  },
  {
    role: 'Desarrollador Full Stack (consultor Pulse IT)',
    company: 'BCI Seguros',
    period: 'jul. 2024 – dic. 2026',
    start: '2024-07',
    end: '2026-12',
    location: 'Remoto',
    summary:
      'Resolví problemas de software en proyectos de la compañía trabajando con microservicios, .NET / .NET Core, Angular, Oracle y SQL Server, con Jira y Git en equipos ágiles.',
    tags: ['Microservicios', '.NET Core', 'Angular', 'Oracle', 'SQL Server', 'Jira', 'Git'],
  },
  {
    role: 'Desarrollador Full Stack',
    company: 'Prime Group',
    period: 'ago. 2023 – sep. 2023',
    start: '2023-08',
    end: '2023-09',
    location: 'Remoto',
    summary: 'Desarrollo full stack con Java (Spring Boot) y MySQL en metodología ágil.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'Agile'],
  },
];

/** Entrada del panel "Formación". */
export interface Education {
  /** Título o estudio. */
  title: string;
  /** Institución o examen. */
  institution: string;
  /** Fecha de titulación o nivel alcanzado. */
  status: string;
  /** Descripción opcional. */
  detail?: string;
}

/** Formación, en orden de importancia. */
export const EDUCATION: readonly Education[] = [
  {
    title: 'Titulado en Ingeniería en Informática',
    institution: 'Instituto Profesional Duoc UC',
    status: 'dic. 2023',
    detail: 'Proyectos en frontend, backend, machine learning, DevOps y seguridad.',
  },
  { title: 'Inglés intermedio', institution: 'TOEIC', status: 'Nivel B1' },
];

/** Certificación individual o grupo de certificaciones. */
export interface Certification {
  /** Emisor (antetítulo de la tarjeta). */
  issuer: string;
  /** Nombre de la certificación o del grupo. */
  name: string;
  /** Fecha legible (p. ej. "nov. 2026"). */
  date: string;
  /** Enlace público a la credencial; se omite si no existe. SECURITY: se abre con rel="noopener noreferrer". */
  url?: string;
  /**
   * URL del iframe oficial del emisor; abre la credencial en el modal. Debe estar en la lista blanca
   * (demo-modal/embed-allowlist.ts) y en la CSP frame-src de index.html; si no, se usa `url`.
   */
  embed?: string;
  /**
   * Captura del certificado (en assets/img/certificates/) para emisores no incrustables; se muestra
   * en el modal. `src` en WebP y `fallback` en PNG.
   */
  image?: { src: string; fallback?: string; width: number; height: number; alt: string };
  /** Si existe, la tarjeta agrupa varias certificaciones mostradas como chips (a todo el ancho). */
  items?: readonly string[];
}

/**
 * Certificaciones, de la más reciente a la más antigua.
 * freeCodeCamp no permite iframe (X-Frame-Options SAMEORIGIN): se muestra `image` en el modal y `url`
 * queda como enlace "Verificar credencial"; sin `image`, "Ver credencial" abre `url` en pestaña nueva.
 */
export const CERTIFICATIONS: readonly Certification[] = [
  {
    issuer: 'HackerRank',
    name: 'REST API (Intermediate)',
    date: 'nov. 2026',
    url: 'https://www.hackerrank.com/certificates/0e66e7e96819',
    embed: 'https://www.hackerrank.com/certificates/iframe/0e66e7e96819',
  },
  {
    issuer: 'HackerRank',
    name: 'SQL (Basic)',
    date: 'nov. 2026',
    url: 'https://www.hackerrank.com/certificates/f4df37838df4',
    embed: 'https://www.hackerrank.com/certificates/iframe/f4df37838df4',
  },
  {
    issuer: 'HackerRank',
    name: 'C# (Basic)',
    date: 'nov. 2026',
    url: 'https://www.hackerrank.com/certificates/5b5044560da1',
    embed: 'https://www.hackerrank.com/certificates/iframe/5b5044560da1',
  },
  {
    issuer: 'freeCodeCamp',
    name: 'Responsive Web Design',
    date: 'ene. 2024',
    url: 'https://www.freecodecamp.org/certification/jorgevillagra/responsive-web-design',
    image: {
      src: 'assets/img/certificates/fcc-responsive-web-design.webp',
      fallback: 'assets/img/certificates/fcc-responsive-web-design.png',
      width: 1223,
      height: 823,
      alt: 'Certificado de freeCodeCamp Responsive Web Design a nombre de Jorge Villagra, enero de 2024',
    },
  },
  {
    issuer: 'Duoc UC',
    name: 'Certificaciones de módulo',
    date: 'ene. 2024',
    items: [
      'Análisis y desarrollo de modelos de datos',
      'Programación de software',
      'Análisis y planificación de requerimientos informáticos',
      'Arquitectura de software',
      'Gestión de proyectos informáticos',
      'Inglés intermedio alto (certificación internacional)',
      'Inteligencia de negocios',
      'Calidad de software',
    ],
  },
];
