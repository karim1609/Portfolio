import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, Maximize2, ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { TechIcon } from '@/components/ui/TechIcon';
import { flagshipProjects, secondaryProjects, type SecondaryProject } from '@/data/projects';
import { scrollToSection } from '@/lib/scroll';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FlagshipProject } from './FlagshipProject';
import { SecondaryViz } from './SecondaryViz';
import { ProjectDetailModal, type InspectableProject } from './ProjectDetailModal';

type FilterKey = 'all' | 'flagship' | 'systems' | 'web-desktop';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Projects (7)' },
  { key: 'flagship', label: 'Flagship (3)' },
  { key: 'systems', label: 'Systems & Infra (2)' },
  { key: 'web-desktop', label: 'Web & Desktop (2)' },
];

function SecondaryProjectCard({
  project,
  index,
  onInspect,
}: {
  project: SecondaryProject;
  index: number;
  onInspect: (project: SecondaryProject) => void;
}) {
  const reduced = usePrefersReducedMotion();
  const [expanded, setExpanded] = useState(true);

  return (
    <Reveal delay={(index % 2) * 0.06} className="h-full">
      <section id={`project-${project.slug}`} aria-labelledby={`proj-${project.slug}-title`} className="h-full scroll-mt-28">
        <SpotlightCard as="article" className="flex h-full flex-col p-6">
          {/* Header meta */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="rounded-md bg-accent/12 px-2 py-0.5 font-semibold text-accent">{project.number}</span>
              <span className="uppercase tracking-[0.14em] text-faint">{project.category}</span>
            </div>
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center gap-1 rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.65rem] text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Maximize2 size={11} />
              Inspect
            </button>
          </div>

          <div className="mt-4">
            <SecondaryViz kind={project.kind} />
          </div>

          <div className="mt-5">
            <h4 id={`proj-${project.slug}-title`} className="font-display text-xl font-bold tracking-tight text-fg">
              {project.title}
            </h4>
            <p className="mt-0.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent">{project.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
          </div>

          {/* Purpose & Role */}
          <div className="mt-4 rounded-lg border border-line bg-ink/60 p-3.5 text-xs">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-accent">Purpose & Role</p>
            <p className="mt-1 leading-relaxed text-fg/90">{project.purpose}</p>
            <p className="mt-1.5 text-muted">{project.role}</p>
          </div>

          {/* Expandable cv.md details */}
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="flex w-full items-center justify-between rounded-lg border border-line bg-surface-2 px-3 py-2 text-left font-mono text-[0.68rem] uppercase tracking-[0.14em] text-fg transition-colors hover:border-accent/40 hover:text-accent"
            >
              <span>Implementation details ({project.contributions.length})</span>
              <ChevronDown
                size={14}
                className={['transition-transform duration-300', expanded ? 'rotate-180 text-accent' : ''].join(' ')}
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.ul
                  initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: reduced ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-2.5 space-y-2 rounded-lg border border-line bg-ink/40 p-3.5">
                    {project.contributions.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs leading-relaxed text-fg/90">
                        <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </div>
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Tech stack */}
          <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-md border border-line bg-surface-2 px-2.5 py-1 text-[0.7rem] font-medium text-fg/90"
              >
                <TechIcon name={t} size={12} className="text-accent" />
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <span className="inline-flex items-center gap-1 font-mono text-[0.64rem] text-faint">
              <ArrowUpRight size={11} />
              No public repository URL provided.
            </span>
          </div>
        </SpotlightCard>
      </section>
    </Reveal>
  );
}

export function Projects() {
  const reduced = usePrefersReducedMotion();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [inspected, setInspected] = useState<InspectableProject | null>(null);

  const showFlagships = filter === 'all' || filter === 'flagship';
  const filteredSecondary = useMemo(() => {
    if (filter === 'flagship') return [];
    if (filter === 'all') return secondaryProjects;
    return secondaryProjects.filter((p) => p.filterGroup === filter);
  }, [filter]);

  const allNavigable = useMemo(
    () => [
      ...flagshipProjects.map((p) => ({ number: p.number, slug: p.slug, title: p.title })),
      ...secondaryProjects.map((p) => ({ number: p.number, slug: p.slug, title: p.title })),
    ],
    [],
  );

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Selected engineering work."
      intro="All seven projects from my CV — each in its own dedicated section with purpose, role, architecture, and implementation details."
    >
      {/* Interactive Project Navigator & Filter Bar */}
      <Reveal>
        <div className="mb-12 space-y-4 rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category">
              {FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.key)}
                    className={[
                      'relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors',
                      active ? 'text-white' : 'text-muted hover:bg-surface-2 hover:text-fg',
                    ].join(' ')}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent to-accent-soft shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-faint">
              Jump to project section ↓
            </span>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-line pt-3">
            {allNavigable.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => {
                  setFilter('all');
                  window.setTimeout(() => scrollToSection(`project-${item.slug}`, 96), 40);
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-ink px-2.5 py-1 font-mono text-[0.68rem] text-muted transition-all hover:border-accent/50 hover:bg-surface-2 hover:text-accent"
              >
                <span className="text-accent">{item.number}</span>
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Flagship projects */}
      {showFlagships && (
        <div className="space-y-12 lg:space-y-16">
          {flagshipProjects.map((p) => (
            <FlagshipProject key={p.slug} project={p} onInspect={(proj) => setInspected(proj)} />
          ))}
        </div>
      )}

      {/* Secondary projects */}
      {filteredSecondary.length > 0 && (
        <div className={showFlagships ? 'mt-20 border-t border-line pt-14 sm:mt-24' : ''}>
          <Reveal>
            <p className="eyebrow mb-2">Specialized &amp; Systems Projects</p>
            <h3 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
              Infrastructure, networking, web &amp; security systems.
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              Every project below includes its own dedicated section, full implementation bullets from my CV, and an inspector view.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredSecondary.map((p, i) => (
              <SecondaryProjectCard
                key={p.slug}
                project={p}
                index={i}
                onInspect={(proj) => setInspected(proj)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Full project detail modal */}
      <ProjectDetailModal project={inspected} onClose={() => setInspected(null)} />
    </Section>
  );
}
