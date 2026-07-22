export type Language = 'es' | 'en';

const STORAGE_KEY = 'karol-portfolio-language';
let currentLanguage: Language = 'es';

const translations: Record<string, { es: string; en: string }> = {
  'nav.stack': { es: 'Stack', en: 'Stack' },
  'nav.proyectos': { es: 'Proyectos', en: 'Projects' },
  'nav.experiencia': { es: 'Experiencia', en: 'Experience' },
  'nav.contacto': { es: 'Contacto', en: 'Contact' },

  'hero.description': {
    es: 'Ingeniero de Software especializado en Sistemas Distribuidos, Ecosistemas Móviles y Arquitecturas de Alta Concurrencia.',
    en: 'Software Engineer specialized in Distributed Systems, Mobile Ecosystems, and High-Concurrency Architectures.',
  },
  'hero.scrollCue': {
    es: '↓ scroll para ver el stack completo y los proyectos',
    en: '↓ scroll to see the full stack and the projects',
  },
  'hero.loadingSkills': {
    es: 'Cargando habilidades del núcleo...',
    en: 'Loading the core skills...',
  },
  'projects.challengeLabel': {
    es: 'Reto de ingeniería resuelto:',
    en: 'Engineering challenge solved:',
  },

  'section.stack.eyebrow': { es: 'cat stack.json', en: 'cat stack.json' },
  'section.stack.title': { es: 'Stack técnico', en: 'Technical stack' },
  'section.projects.eyebrow': { es: 'ls proyectos/', en: 'ls projects/' },
  'section.projects.title': { es: 'Casos de estudio destacados', en: 'Featured case studies' },
  'section.experience.eyebrow': { es: 'cat experiencia.log', en: 'cat experience.log' },
  'section.experience.title': { es: 'Experiencia profesional', en: 'Professional experience' },
  'section.education.eyebrow': { es: 'cat educacion.log', en: 'cat education.log' },
  'section.education.title': { es: 'Formación académica', en: 'Academic training' },

  'footer.command': { es: '$ echo $CONTACTO', en: '$ echo $CONTACT' },
  'footer.title': {
    es: 'Construyamos algo juntos',
    en: 'Let\'s build something together',
  },
  'footer.subtitle': {
    es: 'Abierto a oportunidades de prácticas profesionales y puestos junior en desarrollo de software.',
    en: 'Open to internship opportunities and junior roles in software development.',
  },
  'footer.copyright': {
    es: '© 2026 — construido con TypeScript + Vite',
    en: '© 2026 — built with TypeScript + Vite',
  },

  'meta.description': {
    es: 'Portafolio de Karol — desarrollo full stack, IoT, videojuegos con Phaser y machine learning aplicado.',
    en: 'Karol portfolio — full stack development, IoT, Phaser games, and applied machine learning.',
  },
};

export function getCurrentLanguage(): Language {
  return currentLanguage;
}

export function getInitialLanguage(): Language {
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') {
      return stored;
    }
  }

  if (typeof navigator !== 'undefined') {
    const browserLanguage = navigator.language || navigator.languages?.[0] || '';
    if (browserLanguage.toLowerCase().startsWith('en')) {
      return 'en';
    }
  }

  return 'es';
}

export function setLanguage(lang: Language, onLanguageChange?: () => void): void {
  currentLanguage = lang;
  persistLanguage(lang);
  applyTranslations();
  onLanguageChange?.();
}

export function initLanguageSwitcher(onLanguageChange?: () => void): void {
  const switcher = document.getElementById('lang-switch');
  if (!switcher) return;

  switcher.addEventListener('click', () => {
    const nextLanguage: Language = currentLanguage === 'es' ? 'en' : 'es';
    setLanguage(nextLanguage, onLanguageChange);
  });

  applyTranslations();
}

function applyTranslations(): void {
  document.documentElement.lang = currentLanguage;

  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.setAttribute('content', getText('meta.description'));
  }

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (key) {
      element.textContent = getText(key);
    }
  });

  const switcher = document.getElementById('lang-switch');
  if (switcher) {
    switcher.textContent = currentLanguage === 'es' ? 'ES / EN' : 'EN / ES';
    switcher.setAttribute('aria-label', currentLanguage === 'es' ? 'Switch to English' : 'Cambiar a español');
  }

  const consoleOutput = document.getElementById('skills-output');
  if (consoleOutput && consoleOutput.textContent?.includes('Cargando habilidades del núcleo') || consoleOutput?.textContent?.includes('Loading the core skills')) {
    consoleOutput.textContent = getText('hero.loadingSkills');
  }
}

export function getText(key: string): string {
  return translations[key]?.[currentLanguage] ?? translations[key]?.es ?? '';
}

function persistLanguage(lang: Language): void {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, lang);
  }
}
