import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

/** Smooth-scroll to an element id, accounting for fixed header offset. */
export function scrollToSection(id: string, offset = -88): void {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(id);
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset, duration: 1.1 });
    return;
  }
  // Native fallback
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
}
