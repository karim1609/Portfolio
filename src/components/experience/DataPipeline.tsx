import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface DataPipelineProps {
  stages: string[];
  /** short caption note */
  note?: string;
}

const STAGE_DETAILS: Record<string, string> = {
  'DATA SOURCES': '11 integrated review & content platforms (Google Reviews, Trustpilot, G2, Capterra, Yelp, TripAdvisor, Amazon Reviews, Booking.com, App Store, Google Play, Hespress).',
  'WEB SCRAPERS': 'Custom Python scrapers built with Playwright for browser automation and dynamic content.',
  'DATA EXTRACTION': 'Structured parsing and extraction using BeautifulSoup across varied HTML structures.',
  NORMALIZATION: 'Cleaning and standardizing extracted records into a consistent schema.',
  'FUZZY MATCHING': 'Entity matching and deduplication mechanisms implemented with RapidFuzz.',
  'FASTAPI BACKEND': 'Python + FastAPI backend APIs, Docker containerization, and Nginx reverse proxy on Linux/VPS.',
};

/**
 * Interactive animated technical visualization of the data-collection pipeline.
 * Click any stage to inspect its role and tools from cv.md.
 */
export function DataPipeline({ stages, note }: DataPipelineProps) {
  const reduced = usePrefersReducedMotion();
  const [selected, setSelected] = useState<string>(stages[0] ?? 'DATA SOURCES');

  return (
    <div className="rounded-xl border border-line bg-surface p-5 shadow-card sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-accent">
          Data flow · interactive
        </p>
        <span className="flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/8 px-2.5 py-0.5 font-mono text-[0.65rem] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow" aria-hidden />
          streaming
        </span>
      </div>

      <ol className="relative space-y-2.5">
        {/* vertical animated connector */}
        <span aria-hidden className="absolute left-[1.05rem] top-4 bottom-4 w-px overflow-hidden bg-line-strong">
          <span className="block h-full w-full animate-flow bg-[linear-gradient(to_bottom,transparent,var(--color-accent),transparent)] [background-size:100%_60px]" />
        </span>

        {stages.map((stage, i) => {
          const isSelected = selected === stage;
          return (
            <Reveal key={stage} as="li" delay={i * 0.05}>
              <motion.button
                type="button"
                whileHover={reduced ? undefined : { x: 3 }}
                whileTap={reduced ? undefined : { scale: 0.99 }}
                onClick={() => setSelected(stage)}
                className={[
                  'group relative flex w-full items-center gap-3 rounded-lg border px-3.5 py-3 text-left transition-all',
                  isSelected
                    ? 'border-accent/50 bg-accent/8 shadow-xs'
                    : 'border-line bg-ink/60 hover:border-accent/40 hover:bg-surface-2',
                ].join(' ')}
              >
                <span
                  className={[
                    'relative z-10 grid h-[1rem] w-[1rem] shrink-0 place-items-center rounded-full border bg-surface',
                    isSelected ? 'border-accent' : 'border-accent/50',
                  ].join(' ')}
                >
                  <span className={['h-1.5 w-1.5 rounded-full', isSelected ? 'bg-accent' : 'bg-accent/70'].join(' ')} />
                </span>
                <span className="font-mono text-[0.78rem] font-medium tracking-wide text-fg">{stage}</span>
                {i < stages.length - 1 && <span className="ml-auto font-mono text-xs text-accent">↓</span>}
              </motion.button>
            </Reveal>
          );
        })}
      </ol>

      <AnimatePresence mode="wait">
        {STAGE_DETAILS[selected] && (
          <motion.div
            key={selected}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: reduced ? 0.1 : 0.2 }}
            className="mt-4 rounded-lg border border-accent/25 bg-accent/6 px-3.5 py-2.5 text-xs leading-relaxed text-fg/90"
          >
            <span className="font-mono font-semibold text-accent">{selected}: </span>
            <span className="text-muted">{STAGE_DETAILS[selected]}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {note && <p className="mt-4 border-t border-line pt-3 text-[0.72rem] leading-relaxed text-faint">{note}</p>}
    </div>
  );
}
