import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ArchitectureGroup } from '@/data/projects';
import { Reveal } from '@/components/ui/Reveal';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Interactive connected architecture visualization.
 * Clicking or hovering nodes inspects their role; animated connectors show flow.
 */
export function ArchitectureFlow({ groups }: { groups: ArchitectureGroup[] }) {
  const reduced = usePrefersReducedMotion();
  const [selectedNote, setSelectedNote] = useState<{ label: string; note: string } | null>(null);

  return (
    <div className="space-y-3.5">
      {groups.map((group, gi) => (
        <Reveal key={group.title} delay={gi * 0.05}>
          <div className="rounded-xl border border-line bg-ink/80 p-4 transition-colors hover:border-accent/30">
            <p className="mb-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">{group.title}</p>
            <div className="flex flex-wrap items-stretch gap-2">
              {group.flow.map((node, i) => {
                const isSelected = selectedNote?.label === node.label;
                return (
                  <div key={node.label + i} className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileHover={reduced ? undefined : { y: -1.5, scale: 1.02 }}
                      whileTap={reduced ? undefined : { scale: 0.98 }}
                      onClick={() => {
                        if (node.note) {
                          setSelectedNote((cur) => (cur?.label === node.label ? null : { label: node.label, note: node.note! }));
                        }
                      }}
                      className={[
                        'group relative rounded-lg border px-3 py-2 text-left text-xs font-medium transition-all duration-200',
                        node.note ? 'cursor-pointer' : 'cursor-default',
                        isSelected ? 'ring-2 ring-accent/40' : '',
                        node.tone === 'accent'
                          ? 'border-accent/40 bg-accent/10 text-accent hover:bg-accent/15'
                          : node.tone === 'muted'
                            ? 'border-dashed border-line-strong bg-surface text-faint hover:text-muted'
                            : 'border-line bg-surface text-fg shadow-xs hover:border-accent/35',
                      ].join(' ')}
                    >
                      {node.label}
                      {node.note && (
                        <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" aria-hidden />
                      )}
                    </motion.button>
                    {i < group.flow.length - 1 && (
                      <span className="font-mono text-xs text-accent" aria-hidden>
                        →
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            {group.note && <p className="mt-3 text-[0.7rem] leading-relaxed text-faint">{group.note}</p>}
          </div>
        </Reveal>
      ))}

      <AnimatePresence mode="wait">
        {selectedNote && (
          <motion.div
            key={selectedNote.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            className="rounded-lg border border-accent/30 bg-accent/8 px-3.5 py-2.5 text-xs text-fg"
          >
            <span className="font-mono font-semibold text-accent">{selectedNote.label}:</span>{' '}
            <span className="text-muted">{selectedNote.note}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
