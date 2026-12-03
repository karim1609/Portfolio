import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal, Globe, Server, Cpu, Workflow, Database, Network, Cloud, Activity, ShieldCheck, type LucideIcon,
} from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { TechIcon } from '@/components/ui/TechIcon';
import { skillCategories } from '@/data/skills';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const iconMap: Record<string, LucideIcon> = {
  Terminal, Globe, Server, Cpu, Workflow, Database, Network, Cloud, Activity, ShieldCheck,
};

export function Skills() {
  const reduced = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active = useMemo(() => skillCategories.find((c) => c.id === activeId) ?? skillCategories[0], [activeId]);
  const ActiveIcon = iconMap[active.icon] ?? Cpu;

  const total = useMemo(() => skillCategories.reduce((n, c) => n + c.items.length, 0), []);

  return (
    <Section
      id="skills"
      index="04"
      eyebrow="Skills"
      title="A technical toolkit, organized."
      intro="No arbitrary percentages — just the technologies and craft, grouped by the engineering work they support."
      className="bg-ink-900 bg-noise"
    >
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Category rail */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {skillCategories.map((cat) => {
              const Icon = iconMap[cat.icon] ?? Cpu;
              const isActive = cat.id === active.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  id={`tab-${cat.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${cat.id}`}
                  type="button"
                  onClick={() => setActiveId(cat.id)}
                  className={[
                    'group relative flex shrink-0 items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-200',
                    isActive
                      ? 'border-accent/45 bg-surface shadow-glow'
                      : 'border-line bg-surface/80 hover:border-line-strong hover:bg-surface',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors',
                      isActive
                        ? 'border-accent/40 bg-accent/10 text-accent'
                        : 'border-line bg-ink text-muted group-hover:text-accent',
                    ].join(' ')}
                  >
                    <Icon size={15} />
                  </span>
                  <span className="flex-1">
                    <span className={['block text-sm font-medium', isActive ? 'text-fg' : 'text-muted'].join(' ')}>
                      {cat.label}
                    </span>
                    <span className="block font-mono text-[0.66rem] text-faint">{cat.items.length} technologies</span>
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="skill-rail"
                      className="absolute right-3 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_8px_rgba(2,132,199,0.5)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 28, duration: reduced ? 0 : undefined }}
                    />
                  )}
                </button>
              );
            })}
            <div className="hidden rounded-xl border border-line bg-surface px-4 py-3.5 shadow-card lg:block">
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-faint">Total mapped</span>
              <span className="mt-1 block font-display text-2xl font-bold text-fg">{total}</span>
            </div>
          </div>

          {/* Active panel */}
          <SpotlightCard lift={false} className="p-6 sm:p-8">
            <div
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
            >
              <div className="flex items-center gap-3 border-b border-line pb-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <ActiveIcon size={20} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-fg">{active.label}</h3>
                  <p className="font-mono text-[0.68rem] text-faint">{active.items.length} technologies</p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={active.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduced ? 0.12 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                >
                  {active.items.map((item, idx) => {
                    const note = active.notes?.[item];
                    return (
                      <motion.li
                        key={item}
                        initial={reduced ? undefined : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: reduced ? 0 : idx * 0.025 }}
                        whileHover={reduced ? undefined : { y: -2 }}
                        className="group flex items-center gap-3 rounded-xl border border-line bg-ink/70 px-3.5 py-3 transition-colors hover:border-accent/40 hover:bg-surface-2"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-surface text-accent shadow-xs transition-colors group-hover:border-accent/45">
                          <TechIcon name={item} size={15} />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-fg">{item}</span>
                          {note && <span className="block text-[0.66rem] text-faint">{note}</span>}
                        </span>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </div>
      </Reveal>
    </Section>
  );
}
