import type { Locale } from '../i18n/ui';

export interface TimelineEntry {
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LanguageEntry {
  name: string;
  level: string;
}

export interface CVData {
  summary: string;
  experience: TimelineEntry[];
  education: TimelineEntry[];
  skills: SkillGroup[];
  languages: LanguageEntry[];
}

export const cvData: Record<Locale, CVData> = {
  es: {
    summary:
      'Perfil de ejemplo listo para personalizar con tu experiencia real. Sustituye estos bloques en src/data/cv.ts y src/data/profile.ts.',
    experience: [
      {
        role: 'Ingeniero de Software / Arquitecto Web (Ejemplo)',
        organization: 'Organización o Empresa',
        period: '2023 — Presente',
        location: 'Remoto / España',
        summary:
          'Diseño e implementación de aplicaciones web rápidas, accesibles y fáciles de mantener.',
        highlights: [
          'Definición de arquitecturas estáticas y pipelines de integración continua.',
          'Mejora de rendimiento web, accesibilidad (WCAG AA) y documentación técnica.',
        ],
      },
      {
        role: 'Desarrollador Full-Stack (Ejemplo)',
        organization: 'Proyecto / Consultora Anterior',
        period: '2020 — 2023',
        location: 'España',
        summary:
          'Desarrollo de servicios backend, APIs REST e interfaces web modulares.',
        highlights: [
          'Automatización de despliegues y pruebas de calidad en CI/CD.',
          'Colaboración con equipos multidisciplinares en diseño de producto.',
        ],
      },
    ],
    education: [
      {
        role: 'Grado / Titulación Universitaria (Ejemplo)',
        organization: 'Universidad',
        period: '2016 — 2020',
        summary:
          'Formación en fundamentos de ingeniería, sistemas de información y desarrollo de software.',
      },
    ],
    skills: [
      {
        category: 'Web & Frontend',
        items: ['HTML5 semántico', 'CSS moderno', 'TypeScript', 'Astro', 'Accesibilidad (WCAG)'],
      },
      {
        category: 'Backend & Datos',
        items: ['Python', 'Node.js', 'SQL', 'APIs REST'],
      },
      {
        category: 'DevOps & Flujo de trabajo',
        items: ['Git', 'GitHub Actions', 'GitHub Pages', 'GitLab Mirror', 'Markdown'],
      },
    ],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Profesional (B2 / C1)' },
    ],
  },
  en: {
    summary:
      'Sample profile ready to customize with your real background. Update these entries in src/data/cv.ts and src/data/profile.ts.',
    experience: [
      {
        role: 'Software Engineer / Web Architect (Sample)',
        organization: 'Company or Organization',
        period: '2023 — Present',
        location: 'Remote / Spain',
        summary:
          'Design and delivery of fast, accessible, and maintainable web applications.',
        highlights: [
          'Architected static-first web platforms and continuous deployment pipelines.',
          'Improved web performance, WCAG AA accessibility, and technical documentation.',
        ],
      },
      {
        role: 'Full-Stack Developer (Sample)',
        organization: 'Previous Company / Consultancy',
        period: '2020 — 2023',
        location: 'Spain',
        summary:
          'Built backend services, REST APIs, and modular web interfaces.',
        highlights: [
          'Automated CI/CD quality checks and reproducible builds.',
          'Collaborated across engineering and product design teams.',
        ],
      },
    ],
    education: [
      {
        role: 'University Degree (Sample)',
        organization: 'University',
        period: '2016 — 2020',
        summary:
          'Foundations in engineering, information systems, and software development.',
      },
    ],
    skills: [
      {
        category: 'Web & Frontend',
        items: ['Semantic HTML5', 'Modern CSS', 'TypeScript', 'Astro', 'Accessibility (WCAG)'],
      },
      {
        category: 'Backend & Data',
        items: ['Python', 'Node.js', 'SQL', 'REST APIs'],
      },
      {
        category: 'DevOps & Workflow',
        items: ['Git', 'GitHub Actions', 'GitHub Pages', 'GitLab Mirror', 'Markdown'],
      },
    ],
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Professional working proficiency' },
    ],
  },
};
