import { DEFAULT_LOCALE, ui, type Locale } from './ui';

export type RouteKey = 'home' | 'cv' | 'research' | 'blog' | 'projects' | 'contact';

const ROUTE_PATHS: Record<Locale, Record<RouteKey, string>> = {
  es: {
    home: '/',
    cv: '/cv/',
    research: '/investigacion/',
    blog: '/blog/',
    projects: '/proyectos/',
    contact: '/contacto/',
  },
  en: {
    home: '/en/',
    cv: '/en/cv/',
    research: '/en/research/',
    blog: '/en/blog/',
    projects: '/en/projects/',
    contact: '/en/contact/',
  },
};

export function getBasePath(): string {
  return import.meta.env.BASE_URL.replace(/\/+$/, '');
}

/**
 * Prefija una ruta interna o de `public/` con el `base` configurado en Astro.
 */
export function withBase(path: string): string {
  const base = getBasePath();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

/**
 * Devuelve la ruta localizada completa (incluyendo `base` y barra final).
 */
export function getLocalizedPath(locale: Locale, route: RouteKey, slug?: string): string {
  const baseRoute = ROUTE_PATHS[locale][route];
  if (!slug) {
    return withBase(baseRoute);
  }
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  return withBase(`${baseRoute}${cleanSlug}/`);
}

export function getRssPath(locale: Locale): string {
  return withBase(locale === 'es' ? '/rss.xml' : '/en/rss.xml');
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}

export function getUI(locale: Locale) {
  return ui[locale] ?? ui[DEFAULT_LOCALE];
}

/**
 * Extrae el slug limpio de un ID de colección con prefijo de idioma (ej. `es/mi-post` -> `mi-post`).
 */
export function getEntrySlug(id: string): string {
  return id.replace(/^(es|en)\//, '').replace(/\.md$/, '');
}

export function getEntryLocale(id: string): Locale {
  return id.startsWith('en/') ? 'en' : 'es';
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function toAbsoluteUrl(pathWithBase: string, site?: URL): string {
  const origin = site ?? new URL('https://diego-contreras-jimenez.github.io');
  return new URL(pathWithBase, origin).toString();
}
