import { experience } from '../data/experience';
import { education } from '../data/education';

export function renderExperience(containerId: string): void {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = experience
    .map(
      (entry) => `
      <div class="timeline-entry">
        <p class="timeline-period">${entry.period}</p>
        <h3 class="timeline-role">${entry.role}</h3>
        <p class="timeline-org">${entry.org}</p>
        <p class="timeline-description">${entry.description}</p>
      </div>
    `
    )
    .join('');
}

export function renderEducation(containerId: string): void {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = education
    .map(
      (entry) => `
      <div class="timeline-entry">
        <p class="timeline-period">${entry.period}</p>
        <h3 class="timeline-role">${entry.title}</h3>
        <p class="timeline-org">${entry.org}</p>
        <p class="timeline-description">${entry.description}</p>
      </div>
    `
    )
    .join('');
}
