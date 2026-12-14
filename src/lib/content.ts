import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/ui';
import { getEntryLocale, getEntrySlug, getLocalizedPath, getOtherLocale } from '../i18n/utils';

export type BlogEntry = CollectionEntry<'blog'>;
export type ProjectEntry = CollectionEntry<'projects'>;

/**
 * En producción (`npm run build`) oculta cualquier entrada marcada como `draft: true`.
 * En desarrollo local (`npm run dev`) permite listar y previsualizar borradores.
 */
export function isEntryVisible(draft: boolean): boolean {
  return import.meta.env.PROD ? !draft : true;
}

export async function getBlogPosts(locale: Locale): Promise<BlogEntry[]> {
  const entries = await getCollection('blog', (entry) => {
    const isLocaleMatch = getEntryLocale(entry.id) === locale;
    return isLocaleMatch && isEntryVisible(entry.data.draft);
  });

  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProjects(locale: Locale): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects', (entry) => {
    const isLocaleMatch = getEntryLocale(entry.id) === locale;
    return isLocaleMatch && isEntryVisible(entry.data.draft);
  });

  return entries.sort((a, b) => {
    if (a.data.featured !== b.data.featured) {
      return a.data.featured ? -1 : 1;
    }
    return String(b.data.year).localeCompare(String(a.data.year));
  });
}

export async function getAlternateBlogPath(
  entry: BlogEntry,
  currentLocale: Locale
): Promise<string> {
  const targetLocale = getOtherLocale(currentLocale);
  if (!entry.data.translationKey) {
    return getLocalizedPath(targetLocale, 'blog');
  }

  const targetPosts = await getBlogPosts(targetLocale);
  const match = targetPosts.find(
    (candidate) => candidate.data.translationKey === entry.data.translationKey
  );

  return match
    ? getLocalizedPath(targetLocale, 'blog', getEntrySlug(match.id))
    : getLocalizedPath(targetLocale, 'blog');
}

export async function getAlternateProjectPath(
  entry: ProjectEntry,
  currentLocale: Locale
): Promise<string> {
  const targetLocale = getOtherLocale(currentLocale);
  if (!entry.data.translationKey) {
    return getLocalizedPath(targetLocale, 'projects');
  }

  const targetProjects = await getProjects(targetLocale);
  const match = targetProjects.find(
    (candidate) => candidate.data.translationKey === entry.data.translationKey
  );

  return match
    ? getLocalizedPath(targetLocale, 'projects', getEntrySlug(match.id))
    : getLocalizedPath(targetLocale, 'projects');
}
