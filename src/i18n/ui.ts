export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

export const ui = {
  es: {
    site: {
      title: 'Diego Contreras Jiménez',
      description:
        'Currículum vitae, portfolio de proyectos y blog técnico de Diego Contreras Jiménez.',
      skipToContent: 'Saltar al contenido principal',
    },
    nav: {
      label: 'Navegación principal',
      home: 'Inicio',
      cv: 'CV',
      projects: 'Proyectos',
      blog: 'Blog',
      languageLabel: 'Cambiar idioma a inglés',
      switchTo: 'EN',
      themeToDark: 'Activar modo oscuro',
      themeToLight: 'Activar modo claro',
    },
    home: {
      eyebrow: 'CV · Portfolio · Blog',
      ctaCv: 'Ver currículum',
      ctaProjects: 'Explorar proyectos',
      featuredProjects: 'Proyectos destacados',
      latestPosts: 'Últimos artículos',
      viewAllProjects: 'Ver todos los proyectos',
      viewAllPosts: 'Ver todo el blog',
    },
    cv: {
      title: 'Currículum Vitae',
      subtitle: 'Resumen de experiencia profesional, formación académica y competencias técnicas.',
      printButton: 'Imprimir / Guardar PDF',
      experience: 'Experiencia',
      education: 'Formación',
      skills: 'Competencias y tecnologías',
      languages: 'Idiomas',
      contact: 'Contacto y perfiles',
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Selección de proyectos técnicos, arquitectura y herramientas desarrolladas.',
      backToList: 'Volver a proyectos',
      role: 'Rol',
      year: 'Año',
      stack: 'Tecnologías',
      repo: 'Código fuente',
      demo: 'Demo en vivo',
      empty: 'Todavía no hay proyectos publicados en este idioma.',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Notas breves sobre arquitectura web, ingeniería de software y herramientas.',
      backToList: 'Volver al blog',
      published: 'Publicado el',
      updated: 'Actualizado el',
      rss: 'Feed RSS',
      empty: 'Todavía no hay artículos publicados en este idioma.',
    },
    notFound: {
      title: 'Página no encontrada',
      description: 'La ruta solicitada no existe o ha sido movida.',
      backHome: 'Volver al inicio',
    },
    footer: {
      builtWith: 'Construido con Astro y CSS nativo.',
      rss: 'RSS',
    },
  },
  en: {
    site: {
      title: 'Diego Contreras Jiménez',
      description:
        'Curriculum vitae, project portfolio, and technical blog of Diego Contreras Jiménez.',
      skipToContent: 'Skip to main content',
    },
    nav: {
      label: 'Primary navigation',
      home: 'Home',
      cv: 'CV',
      projects: 'Projects',
      blog: 'Blog',
      languageLabel: 'Switch language to Spanish',
      switchTo: 'ES',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
    },
    home: {
      eyebrow: 'CV · Portfolio · Blog',
      ctaCv: 'View résumé / CV',
      ctaProjects: 'Browse projects',
      featuredProjects: 'Featured projects',
      latestPosts: 'Latest posts',
      viewAllProjects: 'View all projects',
      viewAllPosts: 'View all posts',
    },
    cv: {
      title: 'Curriculum Vitae',
      subtitle: 'Overview of professional experience, academic background, and technical skills.',
      printButton: 'Print / Save PDF',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills & technologies',
      languages: 'Languages',
      contact: 'Contact & profiles',
    },
    projects: {
      title: 'Projects',
      subtitle: 'Selected technical projects, architecture work, and tools.',
      backToList: 'Back to projects',
      role: 'Role',
      year: 'Year',
      stack: 'Tech stack',
      repo: 'Source code',
      demo: 'Live demo',
      empty: 'No projects have been published in this language yet.',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Short notes on web architecture, software engineering, and developer tools.',
      backToList: 'Back to blog',
      published: 'Published on',
      updated: 'Updated on',
      rss: 'RSS Feed',
      empty: 'No posts have been published in this language yet.',
    },
    notFound: {
      title: 'Page not found',
      description: 'The requested page does not exist or has been moved.',
      backHome: 'Back to home',
    },
    footer: {
      builtWith: 'Built with Astro and native CSS.',
      rss: 'RSS',
    },
  },
} as const;

export type UIStrings = (typeof ui)[Locale];
