import type { Language } from '../modules/i18n';

export interface SkillCategory {
  command: string;
  title: string;
  items: string[];
}

/**
 * Cada categoría se presenta como si fuera la salida de un comando,
 * coherente con la metáfora de terminal usada en todo el sitio.
 */
export const skillCategoriesEs: SkillCategory[] = [
  {
    command: 'ls backend/',
    title: 'Backend & APIs',
    items: ['Node.js', 'Express', 'Python', 'Flask', 'REST APIs', 'JWT Auth', 'SQLAlchemy'],
  },
  {
    command: 'ls frontend/',
    title: 'Frontend & Mobile',
    items: ['TypeScript', 'Flutter / Dart', 'Tailwind CSS', 'React', 'Alpine.js', 'Chart.js', 'Vite'],
  },
  {
    command: 'ls data-science/',
    title: 'Data Science & ML',
    items: ['Pandas', 'scikit-learn', 'Random Forest', 'XGBoost', 'OpenCV'],
  },
  {
    command: 'ls tools/',
    title: 'Herramientas & DevOps',
    items: ['Git / GitHub', 'Docker', 'SQLite / PostgreSQL', 'Vercel / Render', 'Postman'],
  },
  {
    command: 'ls game-dev/',
    title: 'Desarrollo de videojuegos',
    items: ['Phaser 3', 'Unity', 'Diseño de sistemas de juego', 'Game loops & estado'],
  },
];

export const skillCategoriesEn: SkillCategory[] = [
  {
    command: 'ls backend/',
    title: 'Backend & APIs',
    items: ['Node.js', 'Express', 'Python', 'Flask', 'REST APIs', 'JWT Auth', 'SQLAlchemy'],
  },
  {
    command: 'ls frontend/',
    title: 'Frontend & Mobile',
    items: ['TypeScript', 'Flutter / Dart', 'Tailwind CSS', 'React', 'Alpine.js', 'Chart.js', 'Vite'],
  },
  {
    command: 'ls data-science/',
    title: 'Data Science & ML',
    items: ['Pandas', 'scikit-learn', 'Random Forest', 'XGBoost', 'OpenCV'],
  },
  {
    command: 'ls tools/',
    title: 'Tools & DevOps',
    items: ['Git / GitHub', 'Docker', 'SQLite / PostgreSQL', 'Vercel / Render', 'Postman'],
  },
  {
    command: 'ls game-dev/',
    title: 'Game development',
    items: ['Phaser 3', 'Unity', 'Game systems design', 'Game loops & state'],
  },
];

export function getSkillCategories(lang: Language = 'es'): SkillCategory[] {
  return lang === 'en' ? skillCategoriesEn : skillCategoriesEs;
}
