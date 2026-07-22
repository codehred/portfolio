import { getSkillCategories } from '../data/skills';
import { getCurrentLanguage } from './i18n';

export function renderSkills(containerId: string): void {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = getSkillCategories(getCurrentLanguage())
    .map(
      (category) => `
      <article class="skill-card">
        <p class="skill-command">$ ${category.command}</p>
        <h3 class="skill-title">${category.title}</h3>
        <ul class="skill-list">
          ${category.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </article>
    `
    )
    .join('');
}
