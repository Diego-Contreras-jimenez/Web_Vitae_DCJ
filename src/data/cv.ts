import type { Locale } from '../i18n/ui';
import rawCv from './cv.json';

export interface ExperienceEntry {
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights?: string[];
}

export interface AcademicThesis {
  type: string;
  title: string;
  description: string;
  url?: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  location?: string;
  summary: string;
  highlights?: string[];
  thesis?: AcademicThesis;
}

export interface AwardEntry {
  year: string;
  title: string;
  issuer: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LanguageEntry {
  name: string;
  level: string;
}

export interface CourseEntry {
  title: string;
  institution: string;
  date: string;
  details?: string;
}

export interface CVData {
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  awards: AwardEntry[];
  languages: LanguageEntry[];
  skills: SkillGroup[];
  courses: CourseEntry[];
}

export const cvData: Record<Locale, CVData> = rawCv;
