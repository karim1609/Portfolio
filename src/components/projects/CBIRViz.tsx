import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const WORKFLOW = [
  'USER QUERY IMAGE',
  'IMAGE PREPROCESSING',
  'DINOv2 FEATURE EXTRACTION',
  'IMAGE EMBEDDING',
  'FAISS SIMILARITY SEARCH',
  'RETRIEVED PRODUCTS',
  'ECOMMERCE INTERFACE',
];

const SAMPLES = [
  {
    id: 'sneaker',
    label: 'Query A',
    bars: Array.from({ length: 20 }, (_, i) => 0.25 + (((i * 2654435761) % 1000) / 1000) * 0.7),
    ranks: [0.92, 0.85, 0.79, 0.73, 0.68, 0.61],
  },
  {
    id: 'watch',
    label: 'Query B',
    bars: Array.from({ length: 20 }, (_, i) => 0.28 + (((i * 1597334677) % 1000) / 1000) * 0.68),
    ranks: [0.95, 0.88, 0.81, 0.74, 0.66, 0.59],
  },
  {
    id: 'bag',
    label: 'Query C',
    bars: Array.from({ length: 20 }, (_, i) => 0.22 + (((i * 381242341) % 1000) / 1000) * 0.74),
    ranks: [0.91, 0.86, 0.82, 0.76, 0.71, 0.63],
  },
];

/**
 * Interactive visual-search experience. Switch sample query images to watch
 * DINOv2 embeddings & FAISS retrieval ranking update smoothly.
 * Illustrative only — no fabricated product screenshots or accuracy claims.
 */
export function CBIRViz() {
  const reduced = usePrefersReducedMotion();
  const [sampleIdx, setSampleIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const sample = SAMPLES[sampleIdx];

  return (
    <div className="space-y-4">
      {/* Interactive query switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-ink/80 px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent">
          <Sparkles size={12} /> Interactive query simulation
        </span>
        <div className="flex items-center gap-1.5">
          {SAMPLES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSampleIdx(idx)}
              className={[
                'rounded-md px-2.5 py-1 font-mono text-[0.66rem] transition-all',
                sampleIdx === idx
                  ? 'bg-accent text-white shadow-xs'
                  : 'border border-line bg-surface text-muted hover:border-accent/40 hover:text-fg',
              ].join(' ')}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* query image -> embedding -> results */}
      <div className="grid gap-3 sm:grid-cols-3">
        <Reveal className="rounded-xl border border-line bg-ink/80 p-4">
          <p className="mb-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-faint">Query image</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={sample.id}
              initial={reduced ? undefined : { opacity: 0.4, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="grid aspect-square place-items-center rounded-lg border border-dashed border-accent/40 bg-surface"
            >
              <svg viewBox="0 0 64 64" className="h-14 w-14 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <rect x="8" y="14" width="48" height="36" rx="4" />
                <circle cx={20 + sampleIdx * 6} cy="26" r="4" />
                <path d={`M12 44l${10 + sampleIdx * 3}-12 9 8 8-7 13 11`} />
              </svg>
            </motion.div>
          </AnimatePresence>
          <p className="mt-2 text-[0.66rem] text-faint">OpenCV preprocessed input</p>
        </Reveal>

        <Reveal delay={0.06} className="rounded-xl border border-line bg-ink/80 p-4">
          <p className="mb-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-faint">DINOv2 embedding</p>
          <div className="flex h-28 items-end gap-[3px]" aria-hidden>
            {sample.bars.map((b, i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-accent to-glow"
                animate={{ height: `${b * 100}%`, opacity: 0.45 + b * 0.5 }}
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 22, delay: i * 0.01 }}
              />
            ))}
          </div>
          <p className="mt-2 font-mono text-[0.66rem] text-faint">Feature vector</p>
        </Reveal>

        <Reveal delay={0.12} className="rounded-xl border border-line bg-ink/80 p-4">
          <p className="mb-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-faint">Similar products</p>
          <div className="grid grid-cols-3 gap-2" aria-hidden>
            {sample.ranks.map((s, i) => (
              <div key={i} className="rounded-md border border-line bg-surface p-1.5 shadow-xs">
                <div className="aspect-square rounded-sm bg-gradient-to-br from-surface-2 to-surface-3" />
                <motion.div
                  className="mt-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent to-accent-soft"
                  animate={{ width: `${s * 100}%` }}
                  transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 200, damping: 22 }}
                />
              </div>
            ))}
          </div>
          <p className="mt-2 text-[0.66rem] text-faint">FAISS-ranked · DummyJSON catalog</p>
        </Reveal>
      </div>

      {/* interactive workflow */}
      <div className="rounded-xl border border-line bg-ink/80 p-4">
        <p className="mb-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
          Content-based image retrieval pipeline
        </p>
        <ol className="flex flex-wrap items-center gap-2">
          {WORKFLOW.map((step, i) => {
            const isSelected = activeStep === i;
            return (
              <li key={step} className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveStep(i)}
                  className={[
                    'rounded-md border px-2.5 py-1.5 font-mono text-[0.65rem] transition-all',
                    isSelected
                      ? 'border-accent bg-accent/12 font-semibold text-accent shadow-xs'
                      : 'border-line bg-surface text-fg hover:border-accent/40',
                  ].join(' ')}
                >
                  {step}
                </button>
                {i < WORKFLOW.length - 1 && <span className="text-xs text-accent">→</span>}
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-[0.66rem] leading-relaxed text-faint">
          Illustrative visual-search flow. No fabricated product screenshots or model-accuracy statistics.
        </p>
      </div>
    </div>
  );
}
