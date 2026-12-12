// Small browser helpers shared by client scripts.

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Stop page scrolling (Lenis and native) while a modal is open. */
export function lockScroll() {
  (window as any).__lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
}

export function unlockScroll() {
  (window as any).__lenis?.start();
  document.documentElement.style.overflow = '';
}
