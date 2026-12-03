import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Maximize2, Layers, Target } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { TechIcon } from '@/components/ui/TechIcon';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import type { FlagshipProject as FlagshipProjectData } from '@/data/projects';
import { SmartRecruitViz } from './SmartRecruitViz';
import { CBIRViz } from './CBIRViz';
import { TawkitKiosk } from './TawkitKiosk';

type TabKey = 'overview' | 'details' | 'stack';

function Visualization({ project }: { project: FlagshipProjectData }) {
  switch (project.kind) {
    case 'smartrecruit':
      return <SmartRecruitViz groups={project.architecture ?? []} />;
    case 'cbir':
      return <CBIRViz />;
    case 'tawkit':
      return <TawkitKiosk />;
    default:
      return null;
  }
}

interface FlagshipProjectProps {
  project: FlagshipProjectData;
  onInspect: (project: FlagshipProjectData) => void;
}

/** Dedicated anchored section for each flagship project with interactive detail tabs & modal. */
export function FlagshipProject({ project, onInspect }: FlagshipProjectProps) {
  const reduced = usePrefersReducedMotion();
  const [tab, setTab] = useState<TabKey>('overview');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'overview', label: 'Overview & Purpose' },
    { key: 'details', label: `Contributions (${project.contributions.length})` },
    { key: 'stack', label: `Tech Stack (${project.tech.length})` },
  ];

  return (
    <section
      id={`project-${project.slug}`}
      aria-labelledby={`proj-${project.slug}-title`}
      className="scroll-mt-28"
    >
      <SpotlightCard as="article" lift={false} className="p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          {/* Text + interactive details column */}
          <div className="order-2 flex flex-col lg:order-1">
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 font-mono text-xs text-faint">
                  <span className="rounded-md bg-accent/12 px-2 py-0.5 font-semibold text-accent">{project.number}</span>
                  <span className="h-px w-6 bg-line-strong" aria-hidden />
                  <span className="uppercase tracking-[0.14em]">{project.category}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onInspect(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface-2 px-3 py-1.5 font-mono text-[0.68rem] font-medium text-fg transition-all hover:border-accent hover:bg-accent/10 hover:text-accent"
                >
                  <Maximize2 size={12} />
                  Full Project View
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.04}>
              <h3
                id={`proj-${project.slug}-title`}
                className="mt-4 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl lg:text-[2.65rem]"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-accent">{project.subtitle}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted">{project.description}</p>
            </Reveal>

            {/* Interactive project detail tabs */}
            <div className="mt-6">
              <div
                role="tablist"
                aria-label={`${project.title} details`}
                className="inline-flex flex-wrap gap-1.5 rounded-xl border border-line bg-ink p-1.5"
              >
                {tabs.map((item) => {
                  const active = tab === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(item.key)}
                      className={[
                        'relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                        active ? 'text-fg' : 'text-muted hover:text-fg',
                      ].join(' ')}
                    >
                      {active && (
                        <motion.span
                          layoutId={`proj-tab-${project.slug}`}
                          transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-lg bg-surface shadow-xs ring-1 ring-line"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 min-h-[15.5rem]">
                <AnimatePresence mode="wait">
                  {tab === 'overview' && (
                    <motion.div
                      key="overview"
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: reduced ? 0.1 : 0.22 }}
                      className="space-y-4"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-line bg-ink/60 p-3.5">
                          <p className="flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-accent">
                            <Target size={12} /> Purpose
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-fg/90">{project.purpose}</p>
                        </div>
                        <div className="rounded-xl border border-line bg-ink/60 p-3.5">
                          <p className="flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-accent">
                            <Layers size={12} /> Role
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-fg/90">{project.role}</p>
                        </div>
                      </div>

                      <div className="rounded-xl border-l-2 border-accent bg-accent/6 px-4 py-3">
                        <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent">
                          Main technical challenge
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-fg/90">{project.challenge}</p>
                      </div>

                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-fg/90">
                            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  {tab === 'details' && (
                    <motion.div
                      key="details"
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: reduced ? 0.1 : 0.22 }}
                      className="rounded-xl border border-line bg-ink/50 p-4"
                    >
                      <p className="mb-3 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-accent">
                        Project Implementation & Contributions (CV)
                      </p>
                      <ul className="space-y-2.5">
                        {project.contributions.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-fg/90">
                            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  {tab === 'stack' && (
                    <motion.div
                      key="stack"
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: reduced ? 0.1 : 0.22 }}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => {
                          const explored = t === 'Neo4j';
                          return (
                            <span
                              key={t}
                              className={[
                                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                                explored
                                  ? 'border-dashed border-line-strong bg-ink text-faint'
                                  : 'border-line bg-surface-2 text-fg hover:border-accent/40',
                              ].join(' ')}
                            >
                              <TechIcon name={t} size={13} className={explored ? 'text-faint' : 'text-accent'} />
                              {t}
                              {explored && <span className="text-[0.58rem] uppercase tracking-wide text-accent">explored</span>}
                            </span>
                          );
                        })}
                      </div>

                      {(project.note || project.disclaimer) && (
                        <div className="space-y-1.5 rounded-xl border border-line bg-ink/50 p-3.5 text-xs leading-relaxed text-faint">
                          {project.note && <p>{project.note}</p>}
                          {project.disclaimer && <p className="italic">{project.disclaimer}</p>}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer line */}
            <div className="mt-auto pt-5">
              <p className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink px-3 py-1.5 font-mono text-[0.66rem] text-faint">
                <ArrowUpRight size={12} />
                No public repository or live-demo URL provided.
              </p>
            </div>
          </div>

          {/* Visualization column */}
          <div className="order-1 lg:order-2">
            <Reveal delay={0.08} y={24}>
              <Visualization project={project} />
            </Reveal>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
