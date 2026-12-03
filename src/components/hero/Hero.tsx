import { lazy, Suspense, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { identity } from '@/data/profile';
import { scrollToSection } from '@/lib/scroll';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { useDeviceTier } from '@/hooks/useDeviceTier';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { HeroFallback } from './HeroFallback';
import { ScrollIndicator } from './ScrollIndicator';

// Lazy-load the heavy 3D scene (code-split + only on capable devices).
const HeroScene = lazy(() => import('@/components/three/HeroScene'));

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 220, damping: 24 },
  },
};

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();
  const tier = useDeviceTier();
  const isNarrow = useMediaQuery('(max-width: 820px)');
  const [cursor, setCursor] = useState({ x: 50, y: 40 });

  // Render real 3D only when supported + not reduced-motion + not ultra-light.
  const render3D = webgl && !reduced && tier !== 'low' && !isNarrow;

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      onMouseMove={onMouseMove}
      className="bg-noise relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-gradient-to-b from-surface via-ink to-ink"
    >
      {/* Luminous studio atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-75" aria-hidden />
      <div
        className="pointer-events-none absolute -z-10 h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),rgba(79,70,229,0.08)_46%,transparent_72%)] blur-2xl animate-aura left-1/2 top-1/2 lg:left-[70%] lg:top-[48%]"
        aria-hidden
      />
      {!reduced && (
        <div
          className="pointer-events-none absolute inset-0 -z-10 transition-[background] duration-300"
          style={{
            background: `radial-gradient(640px circle at ${cursor.x}% ${cursor.y}%, rgba(56, 189, 248, 0.11), rgba(79, 70, 229, 0.04) 45%, transparent 72%)`,
          }}
          aria-hidden
        />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ink to-transparent" aria-hidden />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 pt-24 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12 lg:pt-0">
        {/* LEFT */}
        <motion.div
          className="relative z-10 max-w-2xl"
          initial={reduced ? 'visible' : 'hidden'}
          animate="visible"
          transition={{ staggerChildren: reduced ? 0 : 0.08 }}
        >
          <motion.p
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-surface/90 px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent shadow-xs backdrop-blur-sm"
          >
            <Sparkles size={12} className="text-accent" aria-hidden />
            {identity.heroLabel}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display text-balance text-[clamp(3rem,11vw,7.5rem)] font-bold leading-[0.92] tracking-[-0.03em] text-fg"
          >
            KARIM
            <br />
            <span className="relative inline-block">
              ERRADI
              <span className="lighting-text">.</span>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            {identity.tagline}
          </motion.p>

          <motion.ul variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-faint">
            <li className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_rgba(2,132,199,0.5)]" aria-hidden />
              {identity.location}
            </li>
            <li className="inline-flex items-center gap-2">
              <span className="h-px w-3 bg-line-strong" aria-hidden />
              {identity.school}
            </li>
          </motion.ul>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            <motion.a
              href="#projects"
              whileHover={reduced ? undefined : { y: -2, scale: 1.01 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-soft px-6 text-[0.95rem] font-medium text-white shadow-[0_12px_32px_-10px_rgba(2,132,199,0.6)] transition-all duration-300 hover:brightness-110"
            >
              Explore My Work
              <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={reduced ? undefined : { y: -2, scale: 1.01 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface/90 px-6 text-[0.95rem] font-medium text-fg shadow-xs backdrop-blur-sm transition-all duration-300 hover:border-accent/60 hover:text-accent"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        {/* RIGHT / CENTER — 3D */}
        <div className="relative z-0 h-[52svh] min-h-[20rem] w-full lg:h-[82svh] lg:min-h-[34rem]">
          {render3D ? (
            <ErrorBoundary fallback={<HeroFallback />}>
              <Suspense fallback={<HeroFallback />}>
                <HeroScene />
              </Suspense>
            </ErrorBoundary>
          ) : (
            <HeroFallback />
          )}
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
