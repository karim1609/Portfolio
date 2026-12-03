import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { scrollToSection } from '@/lib/scroll';
import { identity } from '@/data/profile';

/** Animated personal logo: KE. */
export function Logo() {
  const reduced = usePrefersReducedMotion();
  return (
    <button
      type="button"
      onClick={() => scrollToSection('home', 0)}
      aria-label={`${identity.name} — back to top`}
      className="group relative inline-flex items-center gap-2.5 rounded-md"
    >
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-[10px] border border-line-strong bg-surface shadow-xs transition-colors group-hover:border-accent/60">
        <motion.span
          aria-hidden
          className="absolute inset-0 -z-0 bg-[linear-gradient(110deg,transparent_30%,rgba(56,189,248,0.28)_50%,transparent_70%)]"
          initial={reduced ? undefined : { x: '-120%' }}
          whileHover={reduced ? undefined : { x: '120%' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
        <span className="relative z-10 font-display text-[0.82rem] font-bold tracking-tight text-accent">
          {identity.monogram}
        </span>
        <span
          aria-hidden
          className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow"
        />
      </span>
      <span className="hidden font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-fg sm:inline">
        {identity.name}
      </span>
    </button>
  );
}
