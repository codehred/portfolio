import type { Language } from '../modules/i18n';

export interface EducationEntry {
  period: string;
  title: string;
  org: string;
  description: string;
}

export const educationEs: EducationEntry[] = [
  {
    period: 'Graduación esperada: Junio 2027',
    title: 'Ingeniería en Sistemas Computacionales',
    org: 'Universidad Hipócrates · Doble modalidad con Hybridge Education',
    description:
      'Formación en desarrollo de software, sistemas distribuidos, ciencia de datos y hardware embebido, combinada con proyectos aplicados con clientes e instituciones reales.',
  },
];

export const educationEn: EducationEntry[] = [
  {
    period: 'Expected graduation: June 2027',
    title: 'Computer Systems Engineering',
    org: 'Universidad Hipócrates · Dual modality with Hybridge Education',
    description:
      'Training in software development, distributed systems, data science, and embedded hardware, combined with applied projects for real clients and institutions.',
  },
];

export function getEducation(lang: Language = 'es'): EducationEntry[] {
  return lang === 'en' ? educationEn : educationEs;
}
