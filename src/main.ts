import './style.css';
import { initHeroConsole } from './modules/heroConsole';
import { renderSkills } from './modules/renderSkills';
import { renderProjects } from './modules/renderProjects';
import { renderExperience, renderEducation } from './modules/renderExperience';
import { initScrollReveal } from './modules/scrollReveal';
import { getInitialLanguage, initLanguageSwitcher, setLanguage, type Language } from './modules/i18n';

function renderAllContent(): void {
  renderSkills('skills-grid');
  renderProjects('projects-list');
  renderExperience('experience-list');
  renderEducation('education-list');
}

document.addEventListener('DOMContentLoaded', () => {
  renderAllContent();

  window.setTimeout(initHeroConsole, 300);

  initScrollReveal('.reveal');
  initLanguageSwitcher(() => {
    renderAllContent();
    initHeroConsole();
  });

  const initialLang = getInitialLanguage() as Language;
  setLanguage(initialLang, () => {
    renderAllContent();
    initHeroConsole();
  });
});
