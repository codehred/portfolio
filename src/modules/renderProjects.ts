import { getProjects } from '../data/projects';
import { getCurrentLanguage, getText } from './i18n';

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

export function renderProjects(containerId: string): void {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = getProjects(getCurrentLanguage())
    .map(
      (project) => `
      <article class="showcase-card">
        <p class="showcase-command">$ ${project.command}</p>

        <div class="badge-row">
          ${project.badges.map((badge) => `<span class="badge">${badge}</span>`).join('')}
        </div>

        <h3 class="showcase-title">${escapeHtml(project.title)}</h3>
        <p class="showcase-description">${escapeHtml(project.description)}</p>

        <p class="showcase-challenge">
          <span class="challenge-icon">💡</span>
          <span><strong>${escapeHtml(getText('projects.challengeLabel'))}</strong> ${escapeHtml(project.challenge)}</span>
        </p>

        ${
          project.metrics
            ? `<ul class="showcase-metrics">
                ${project.metrics.map((metric) => `<li>${escapeHtml(metric)}</li>`).join('')}
              </ul>`
            : ''
        }

        ${
          project.links
            ? `<div class="showcase-links">
                ${project.links
                  .map(
                    (link) =>
                      `<a href="${link.href}" target="_blank" rel="noopener noreferrer" class="showcase-link">${escapeHtml(link.label)}</a>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </article>
    `
    )
    .join('');
}
