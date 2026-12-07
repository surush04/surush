import type { LucideIconData } from 'lucide-angular';

export type Lang = 'en' | 'ru' | 'tj';
export type Theme = 'dark' | 'light';

export type SectionId = 'home' | 'about' | 'experience' | 'skills' | 'projects' | 'contact';

export interface NavItem {
  id: SectionId;
}

export interface Profile {
  fullName: string;
  firstName: string;
  initials: string;
  email: string;
  phone: string;
  phoneHref: string;
  telegram: string;
  telegramUrl: string;
  whatsappUrl: string;
  /**
   * Path to the real portrait (served from /public).
   * Drop your photo at `public/images/surushi.jpg` — every section picks it up.
   * When the file is missing an elegant placeholder is rendered instead.
   */
  photo: string;
  photoAbout: string;
  photoWork: string;
}

/** Keys reference translated content in `translations.ts`. */
export interface ExperienceItem {
  key: 'mdo' | 'fly';
  company: string;
  current: boolean;
  stack: string[];
}

export interface SkillGroup {
  key: 'frontend' | 'state' | 'ui' | 'backend' | 'database' | 'tools' | 'api';
  icon: LucideIconData;
  skills: string[];
}

export type ProjectMockup = 'crm' | 'travel' | 'business' | 'workforce' | 'ai';

export interface Project {
  key: 'furuz' | 'sayohon' | 'buzines' | 'workforce' | 'adolat';
  name: string;
  tech: string[];
  mockup: ProjectMockup;
  /** Unique visual identity for each project */
  palette: { from: string; to: string; accent: string };
}

export interface EducationItem {
  key: 'softclub' | 'university' | 'accounting';
  icon: LucideIconData;
}
