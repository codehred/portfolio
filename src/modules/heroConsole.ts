import { heroTechStack } from '../data/heroStack';

const LINE_DELAY_MS = 380;
const START_DELAY_MS = 900;

/**
 * Simula una terminal "escribiendo" el stack técnico línea por línea.
 * Es el elemento de firma del sitio: lo primero que ve un reclutador,
 * y transmite "esto lo construyó alguien que vive en una terminal"
 * antes de leer una sola palabra de descripción.
 */
export function initHeroConsole(): void {
  const outputElement = document.getElementById('skills-output');
  if (!outputElement) return;

  outputElement.innerHTML = '';

  window.setTimeout(() => {
    outputElement.textContent = '';
    let delay = 0;

    heroTechStack.forEach(({ label }) => {
      window.setTimeout(() => {
        const line = document.createElement('div');
        line.className = 'console-line console-result';
        line.innerHTML = `<span class="c-check">✔</span> ${label}`;
        outputElement.appendChild(line);
      }, delay);

      delay += LINE_DELAY_MS;
    });

    window.setTimeout(() => {
      const cursor = document.createElement('div');
      cursor.className = 'console-line c-cursor-line';
      cursor.innerHTML = `<span class="c-prompt">guest@karol:~$</span> <span class="c-cursor">▌</span>`;
      outputElement.appendChild(cursor);
    }, delay);
  }, START_DELAY_MS);
}
