import { motion } from 'framer-motion';
import { Cpu, Layers, ShieldCheck, Server, BrainCircuit, Database, Terminal, type LucideIcon } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { identity, profileSummary, focusAreas, principles, languages } from '@/data/profile';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const focusIcons: Record<string, LucideIcon> = {
  'Software Engineering': Terminal,
  'Backend Development': Server,
  'Artificial Intelligence': BrainCircuit,
  'Computer Vision': Cpu,
  'Data Engineering': Database,
  'Linux & Infrastructure': Layers,
  Cybersecurity: ShieldCheck,
};

export function About() {
  const reduced = usePrefersReducedMotion();

  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="Engineering ideas into intelligent systems."
    >
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Editorial intro */}
        <div>
          <Reveal>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-fg/90 sm:text-xl">
              {profileSummary}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-muted shadow-xs">
                {identity.location}
              </span>
              <span className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-muted shadow-xs">
                {identity.program}
              </span>
              <span className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-muted shadow-xs">
                {identity.schoolFull}
              </span>
            </div>
          </Reveal>

          {/* Interactive focus area cards */}
          <Reveal delay={0.14}>
            <ul className="mt-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {focusAreas.map((area) => {
                const Icon = focusIcons[area] ?? Cpu;
                return (
                  <li key={area}>
                    <SpotlightCard className="rounded-xl p-0">
                      <div className="group flex items-center gap-3 px-4 py-3.5">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-ink text-accent transition-colors group-hover:border-accent/50 group-hover:bg-accent/10">
                          <Icon size={16} />
                        </span>
                        <span className="text-sm font-medium text-fg">{area}</span>
                      </div>
                    </SpotlightCard>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* Portrait composition */}
        <Reveal delay={0.1} className="lg:pt-2">
          <figure className="relative mx-auto max-w-sm">
            <div
              className="absolute -inset-3 -z-10 rounded-2xl border border-accent/20 bg-gradient-to-br from-glow/15 via-surface to-accent-soft/10 blur-[1px]"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-glow">
              <motion.img
                src="/portrait/portrait-square.webp"
                alt={`Portrait of ${identity.name}`}
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover"
                whileHover={reduced ? undefined : { scale: 1.03 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
              <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-accent/80" aria-hidden />
              <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-accent/80" aria-hidden />
            </div>
            <figcaption className="mt-3 flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.16em] text-faint">
              <span>{identity.name}</span>
              <span className="font-semibold text-accent">ENSAH</span>
            </figcaption>
          </figure>

          {/* Languages */}
          <div className="mx-auto mt-8 max-w-sm">
            <p className="eyebrow mb-3">Languages</p>
            <ul className="grid grid-cols-3 gap-2.5">
              {languages.map((l) => (
                <li key={l.name}>
                  <SpotlightCard className="rounded-lg px-3 py-2.5 text-center">
                    <span className="block text-sm font-semibold text-fg">{l.name}</span>
                    <span className="block text-[0.7rem] text-muted">{l.level}</span>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* How I think about engineering */}
      <div className="mt-20 sm:mt-28">
        <Reveal>
          <p className="eyebrow mb-3">Principles</p>
          <h3 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">How I think about engineering</h3>
        </Reveal>

        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.index} as="li" delay={i * 0.08} className="h-full">
              <SpotlightCard className="flex h-full flex-col p-7">
                <span className="inline-flex w-fit rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                  {p.index}
                </span>
                <h4 className="mt-4 font-display text-lg font-semibold leading-snug text-fg">{p.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
