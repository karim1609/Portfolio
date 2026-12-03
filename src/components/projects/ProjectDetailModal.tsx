import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Layers, Target, UserCheck, X, ArrowUpRight } from 'lucide-react';
import { TechIcon } from '@/components/ui/TechIcon';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import type { FlagshipProject, SecondaryProject } from '@/data/projects';

export type InspectableProject = FlagshipProject | SecondaryProject;

interface ProjectDetailModalProps {
  project: InspectableProject | null;
  onClose: () => void;
}

function isFlagship(p: InspectableProject): p is FlagshipProject {
  return 'challenge' in p;
}

/** Accessible, smooth modal showing every factual detail of a cv.md project. */
export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-fg/35 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.slug}
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
            transition={reduced ? { duration: 0.12 } : { type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-faint">
                  <span className="rounded-md bg-accent/10 px-2 py-0.5 font-semibold text-accent">
                    #{project.number}
                  </span>
                  <span className="uppercase tracking-[0.16em]">{project.category}</span>
                </div>
                <h3 id="modal-project-title" className="mt-2 font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-surface-2 text-muted transition-colors hover:border-accent/50 hover:text-fg"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6">
              <p className="text-pretty text-base leading-relaxed text-muted">{project.description}</p>

              {/* Purpose & Role */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-ink/70 p-4">
                  <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">
                    <Target size={13} /> Purpose
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-fg/90">{project.purpose}</p>
                </div>
                <div className="rounded-xl border border-line bg-ink/70 p-4">
                  <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">
                    <UserCheck size={13} /> Role & Contribution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-fg/90">{project.role}</p>
                </div>
              </div>

              {/* Technical challenge if flagship */}
              {isFlagship(project) && (
                <div className="rounded-xl border-l-2 border-accent bg-accent/6 px-4 py-3.5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">Main technical challenge</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg/90">{project.challenge}</p>
                </div>
              )}

              {/* All cv.md bullets */}
              <div>
                <p className="eyebrow mb-3 flex items-center gap-2">
                  <Layers size={13} /> Detailed Implementation ({project.contributions.length})
                </p>
                <ul className="space-y-2.5 rounded-xl border border-line bg-ink/50 p-4">
                  {project.contributions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-fg/90">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div>
                <p className="eyebrow mb-3">Technologies</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => {
                    const explored = t === 'Neo4j';
                    return (
                      <span
                        key={t}
                        className={[
                          'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium',
                          explored ? 'border-dashed border-line-strong bg-ink text-faint' : 'border-line bg-surface-2 text-fg',
                        ].join(' ')}
                      >
                        <TechIcon name={t} size={13} className={explored ? 'text-faint' : 'text-accent'} />
                        {t}
                        {explored && <span className="text-[0.6rem] uppercase tracking-wide text-accent">explored</span>}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Notes & Disclaimers */}
              {(project.note || (isFlagship(project) && project.disclaimer)) && (
                <div className="space-y-1.5 border-t border-line pt-4 text-xs leading-relaxed text-faint">
                  {project.note && <p>{project.note}</p>}
                  {isFlagship(project) && project.disclaimer && <p className="italic">{project.disclaimer}</p>}
                </div>
              )}

              {/* Honest link state */}
              <div className="flex items-center justify-between border-t border-line pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink px-3 py-1.5 font-mono text-[0.68rem] text-faint">
                  <ArrowUpRight size={12} />
                  No public repository or live-demo URL provided.
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg bg-fg px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
