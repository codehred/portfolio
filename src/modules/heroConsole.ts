import { getHeroTechStack } from '../data/heroStack';
import { getCurrentLanguage } from './i18n';

const LINE_DELAY_MS = 380;
const START_DELAY_MS = 900;

let activeTimeouts: number[] = [];

/**
 * Simula una terminal "escribiendo" el stack técnico línea por línea.
 * Es el elemento de firma del sitio: lo primero que ve un reclutador,
 * y transmite "esto lo construyó alguien que vive en una terminal"
 * antes de leer una sola palabra de descripción.
 */
export function initHeroConsole(): void {
  activeTimeouts.forEach((id) => window.clearTimeout(id));
  activeTimeouts = [];

  const outputElement = document.getElementById('skills-output');
  if (!outputElement) return;

  outputElement.innerHTML = '';

  const initialTimeoutId = window.setTimeout(() => {
    outputElement.textContent = '';
    let delay = 0;

    getHeroTechStack(getCurrentLanguage()).forEach(({ label }) => {
      const lineTimeoutId = window.setTimeout(() => {
        const line = document.createElement('div');
        line.className = 'console-line console-result';
        line.innerHTML = `<span class="c-check">✔</span> ${label}`;
        outputElement.appendChild(line);
      }, delay);

      activeTimeouts.push(lineTimeoutId);
      delay += LINE_DELAY_MS;
    });

    const cursorTimeoutId = window.setTimeout(() => {
      const cursor = document.createElement('div');
      cursor.className = 'console-line c-cursor-line';
      cursor.innerHTML = `<span class="c-prompt">guest@karol:~$</span> <span class="c-cursor">▌</span>`;
      outputElement.appendChild(cursor);
    }, delay);

    activeTimeouts.push(cursorTimeoutId);
  }, START_DELAY_MS);

  activeTimeouts.push(initialTimeoutId);
}
