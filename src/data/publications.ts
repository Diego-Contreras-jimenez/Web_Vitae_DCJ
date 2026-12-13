import type { Locale } from '../i18n/ui';
import rawPublications from './publications.json';

export type PublicationType = 'journal' | 'conference';

export interface Publication {
  id: string;
  type: PublicationType;
  title: string;
  authors: string;
  authorsEn?: string;
  venue: string;
  year: number;
  dateLocation?: string;
  dateLocationEn?: string;
  doi?: string;
  abstract?: string;
}

export const publications: Publication[] = (rawPublications.publications as Publication[]).sort(
  (a, b) => b.year - a.year
);

export function getJournalPublications(): Publication[] {
  return publications.filter((pub) => pub.type === 'journal');
}

export function getConferencePublications(): Publication[] {
  return publications.filter((pub) => pub.type === 'conference');
}

export function getPublicationAuthors(pub: Publication, locale: Locale): string {
  if (locale === 'en' && pub.authorsEn) {
    return pub.authorsEn;
  }
  return pub.authors;
}

export function getPublicationDateLocation(pub: Publication, locale: Locale): string {
  if (locale === 'en' && pub.dateLocationEn) {
    return pub.dateLocationEn;
  }
  return pub.dateLocation ?? '';
}

export function getDoiUrl(doi?: string): string | undefined {
  if (!doi || !doi.trim()) return undefined;
  const clean = doi.trim().replace(/^https?:\/\/doi\.org\//i, '');
  return `https://doi.org/${clean}`;
}

/**
 * Divide la cadena de autores para resaltar el nombre de Diego Contreras en negrita sin usar innerHTML.
 */
export function splitAuthorsWithHighlight(
  authorsText: string
): Array<{ text: string; highlight: boolean }> {
  const regex = /(Diego Contreras Jiménez|Diego Contreras|D\. Contreras-Jimenez)/gi;
  const parts = authorsText.split(regex);
  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({
      text: part,
      highlight: /^(Diego Contreras Jiménez|Diego Contreras|D\. Contreras-Jimenez)$/i.test(part),
    }));
}
