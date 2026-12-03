import { useMediaQuery } from './useMediaQuery';

/** True when the user asks for reduced motion. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
