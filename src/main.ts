import './style.css';
import { initHeroConsole } from './modules/heroConsole';
import { renderSkills } from './modules/renderSkills';
import { renderProjects } from './modules/renderProjects';
import { renderExperience, renderEducation } from './modules/renderExperience';
import { initScrollReveal } from './modules/scrollReveal';

document.addEventListener('DOMContentLoaded', () => {
  renderSkills('skills-grid');
  renderProjects('projects-list');
  renderExperience('experience-list');
  renderEducation('education-list');

  window.setTimeout(initHeroConsole, 300);

  initScrollReveal('.reveal');
});
