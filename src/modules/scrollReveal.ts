/**
 * Revela secciones suavemente al entrar en el viewport.
 * Respeta prefers-reduced-motion: si el usuario lo pidió, todo se
 * muestra de inmediato sin animación.
 */
export function initScrollReveal(selector: string): void {
  const elements = document.querySelectorAll<HTMLElement>(selector);
  if (elements.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}
