import type { Language } from '../modules/i18n';

export interface TechEntry {
  label: string;
}

/**
 * Lista mostrada en la terminal animada del hero.
 * Mantener a 6-7 líneas: suficiente para transmitir amplitud de stack
 * sin que la animación se sienta larga antes de llegar al resto de la página.
 */
export const heroTechStackEs: TechEntry[] = [
  { label: 'TypeScript / Node.js / Express (APIs REST)' },
  { label: 'Python / Flask (Servicios backend asíncronos)' },
  { label: 'Flutter / Dart (Mobile & Wearables)' },
  { label: 'Phaser 3 (Desarrollo de videojuegos)' },
  { label: 'scikit-learn / Pandas (Machine Learning)' },
  { label: 'C++ / Arduino (Hardware & Telemetría IoT)' },
];

export const heroTechStackEn: TechEntry[] = [
  { label: 'TypeScript / Node.js / Express (REST APIs)' },
  { label: 'Python / Flask (Asynchronous backend services)' },
  { label: 'Flutter / Dart (Mobile & Wearables)' },
  { label: 'Phaser 3 (Game development)' },
  { label: 'scikit-learn / Pandas (Machine Learning)' },
  { label: 'C++ / Arduino (Hardware & IoT telemetry)' },
];

export function getHeroTechStack(lang: Language = 'es'): TechEntry[] {
  return lang === 'en' ? heroTechStackEn : heroTechStackEs;
}
