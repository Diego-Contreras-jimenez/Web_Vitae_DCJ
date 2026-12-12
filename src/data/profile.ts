import type { Locale } from '../i18n/ui';

export interface SocialLink {
  label: string;
  href: string;
}

export interface ProfileContent {
  name: string;
  headline: string;
  bio: string;
  location: string;
  availability: string;
  email: string;
  socials: SocialLink[];
}

export const profile: Record<Locale, ProfileContent> = {
  es: {
    name: 'Diego Contreras Jiménez',
    headline: 'Ingeniero de software y arquitecto web orientado a sistemas limpios y mantenibles.',
    bio: 'Bienvenido a mi espacio personal. Aquí recopilo mi trayectoria profesional, una selección de proyectos técnicos y artículos sobre desarrollo web, buenas prácticas y herramientas ligeras.',
    location: 'España',
    availability: 'Abierto a colaboraciones y proyectos interesantes',
    email: 'contacto@ejemplo.com',
    socials: [
      { label: 'GitHub', href: 'https://github.com/diego-contreras-jimenez' },
      { label: 'GitLab', href: 'https://gitlab.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    ],
  },
  en: {
    name: 'Diego Contreras Jiménez',
    headline: 'Software engineer and web architect focused on clean, maintainable systems.',
    bio: 'Welcome to my personal site. Here you will find my résumé, a curated selection of technical projects, and short essays on web architecture, engineering practices, and lightweight tooling.',
    location: 'Spain',
    availability: 'Open to collaborations and interesting engineering challenges',
    email: 'contacto@ejemplo.com',
    socials: [
      { label: 'GitHub', href: 'https://github.com/diego-contreras-jimenez' },
      { label: 'GitLab', href: 'https://gitlab.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    ],
  },
};
