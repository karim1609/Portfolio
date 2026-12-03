import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface RevealProps {
  children: ReactNode;
  /** stagger delay in seconds */
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  as?: 'div' | 'section' | 'li' | 'span' | 'p' | 'h2' | 'h3';
}

const makeVariants = (y: number, reduced: boolean): Variants => ({
  hidden: reduced ? { opacity: 0 } : { opacity: 0, y, scale: 0.985 },
  visible: reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 },
});

/** Smooth GPU-accelerated scroll-triggered reveal, reduced-motion aware. */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
  once = true,
  as = 'div',
}: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const MotionTag = motion[as];
  const variants = makeVariants(y, reduced);

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '0px 0px -8% 0px' }}
      transition={
        reduced
          ? { duration: 0.18, delay }
          : { type: 'spring', stiffness: 220, damping: 26, mass: 0.85, delay }
      }
    >
      {children}
    </MotionTag>
  );
}
