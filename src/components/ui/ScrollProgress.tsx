import { motion, useScroll, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/** Smooth luminous scroll progress ribbon across the top of the viewport. */
export function ScrollProgress() {
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-accent via-glow to-accent-soft shadow-[0_0_12px_rgba(56,189,248,0.65)]"
      />
    </div>
  );
}
