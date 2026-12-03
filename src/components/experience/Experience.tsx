import { Briefcase, Check } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { TechIcon } from '@/components/ui/TechIcon';
import { experiences } from '@/data/experience';
import { DataPipeline } from './DataPipeline';

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="Where I’ve built real systems."
      intro="Practical experience in backend and frontend development, automated data collection, AI model integration, and containerized deployment."
      className="bg-ink-900 bg-noise"
    >
      <div className="space-y-8">
        {experiences.map((exp, expIndex) => (
          <SpotlightCard key={exp.company + exp.period} as="article" lift={false} className="p-0">
            <div className="grid gap-0 lg:grid-cols-[0.98fr_1.02fr]">
              {/* timeline + info */}
              <div className="p-7 sm:p-9">
                <Reveal>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                      <Briefcase size={17} />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-faint">
                      Internship · {exp.period}
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={0.06}>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">{exp.company}</h3>
                  <p className="mt-1 text-sm font-semibold text-accent">{exp.position}</p>
                </Reveal>

                <Reveal delay={0.1}>
                  <p className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line bg-ink px-3 py-1.5 font-mono text-xs font-medium text-fg">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                    {exp.projectTitle}
                  </p>
                  <p className="mt-4 text-pretty text-sm leading-relaxed text-muted">{exp.summary}</p>
                </Reveal>

                {/* technical timeline */}
                <Reveal delay={0.14}>
                  <ul className="mt-6 space-y-3.5 border-l-2 border-accent/30 pl-5">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="relative text-sm leading-relaxed text-fg/90">
                        <span
                          className="absolute -left-[1.45rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-surface"
                          aria-hidden
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.18}>
                  <div className="mt-7">
                    <p className="eyebrow mb-3">Technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-xs font-medium text-fg/90"
                        >
                          <TechIcon name={t} size={13} className="text-accent" />
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>

                {/* sources */}
                <Reveal delay={0.22}>
                  <div className="mt-7">
                    <p className="eyebrow mb-3">Integrated sources</p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.sources.map((s) => (
                        <span
                          key={s}
                          className="inline-flex items-center gap-1 rounded-full border border-line bg-ink px-2.5 py-1 text-[0.68rem] font-medium text-muted"
                        >
                          <Check size={10} className="text-accent" />
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* right side: interactive pipeline visualization */}
              <div className="border-t border-line bg-ink/65 p-7 sm:p-9 lg:border-l lg:border-t-0">
                <Reveal delay={0.1 + expIndex * 0.05}>
                  <DataPipeline
                    stages={exp.pipeline}
                    note="Illustrative representation of the data-collection flow — click any stage to inspect its tools."
                  />
                </Reveal>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </Section>
  );
}
