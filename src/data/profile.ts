import type { Locale } from '../i18n/ui';
import rawProfile from './profile.json';

export interface ProfileLinks {
  linkedin: string;
  orcid: string;
  scopus: string;
  github: string;
  googleScholar?: string;
  researchGate?: string;
}

export interface LocalizedProfile {
  headline: string;
  bio: string;
  location: string;
  affiliation: string;
  availability: string;
  researchIntro: string;
  researchLines: string[];
}

export interface ProfileData {
  name: string;
  photoPath: string;
  email: string;
  cvPdfEs: string;
  cvPdfEn: string;
  web3formsAccessKey: string;
  links: ProfileLinks;
  es: LocalizedProfile;
  en: LocalizedProfile;
}

export interface SocialLinkItem {
  id: 'linkedin' | 'orcid' | 'scopus' | 'github' | 'googleScholar' | 'researchGate';
  label: string;
  href: string;
  isPlaceholder?: boolean;
}

export const siteProfile: ProfileData = rawProfile;

export function getProfile(locale: Locale) {
  const localized = siteProfile[locale];
  return {
    name: siteProfile.name,
    photoPath: siteProfile.photoPath,
    email: siteProfile.email,
    cvPdfPath: locale === 'es' ? siteProfile.cvPdfEs : siteProfile.cvPdfEn,
    web3formsAccessKey: siteProfile.web3formsAccessKey,
    links: siteProfile.links,
    ...localized,
  };
}

export function isPlaceholderUrl(url?: string): boolean {
  if (!url) return true;
  return url.includes('REPLACE_WITH_') || url.includes('PENDIENTE');
}

export function getPrimarySocialLinks(): SocialLinkItem[] {
  const links: SocialLinkItem[] = [];
  if (siteProfile.links.linkedin) {
    links.push({ id: 'linkedin', label: 'LinkedIn', href: siteProfile.links.linkedin });
  }
  if (siteProfile.links.orcid) {
    links.push({ id: 'orcid', label: 'ORCID', href: siteProfile.links.orcid });
  }
  if (siteProfile.links.scopus) {
    links.push({
      id: 'scopus',
      label: 'Scopus',
      href: siteProfile.links.scopus,
      isPlaceholder: isPlaceholderUrl(siteProfile.links.scopus),
    });
  }
  if (siteProfile.links.github) {
    links.push({ id: 'github', label: 'GitHub', href: siteProfile.links.github });
  }
  return links;
}

export function getResearchProfileLinks(): SocialLinkItem[] {
  const links: SocialLinkItem[] = [];
  if (siteProfile.links.orcid) {
    links.push({ id: 'orcid', label: 'ORCID', href: siteProfile.links.orcid });
  }
  if (siteProfile.links.scopus) {
    links.push({
      id: 'scopus',
      label: 'Scopus',
      href: siteProfile.links.scopus,
      isPlaceholder: isPlaceholderUrl(siteProfile.links.scopus),
    });
  }
  if (siteProfile.links.googleScholar) {
    links.push({
      id: 'googleScholar',
      label: 'Google Scholar',
      href: siteProfile.links.googleScholar,
    });
  }
  if (siteProfile.links.researchGate) {
    links.push({
      id: 'researchGate',
      label: 'ResearchGate',
      href: siteProfile.links.researchGate,
    });
  }
  return links;
}
