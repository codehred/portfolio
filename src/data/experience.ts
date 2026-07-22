import type { Language } from '../modules/i18n';

export interface ExperienceEntry {
  period: string;
  role: string;
  org: string;
  description: string;
}

export const experienceEs: ExperienceEntry[] = [
  {
    period: 'Feb 2026 — Abr 2026',
    role: 'Practicante de Ingeniería de Software',
    org: 'COIINSOFT S.A.S DE C.V.',
    description:
      'Desarrollo de un sistema de gestión de inventario de 6 módulos para un cliente real, desde el levantamiento de requerimientos hasta la entrega en producción.',
  },
];

export const experienceEn: ExperienceEntry[] = [
  {
    period: 'Feb 2026 — Apr 2026',
    role: 'Software Engineering Intern',
    org: 'COIINSOFT S.A.S DE C.V.',
    description:
      'Development of a 6-module inventory management system for a real client, from requirements gathering to production delivery.',
  },
];

export function getExperience(lang: Language = 'es'): ExperienceEntry[] {
  return lang === 'en' ? experienceEn : experienceEs;
}
