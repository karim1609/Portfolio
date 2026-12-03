import { GraduationCap, BadgeCheck, Award, Languages } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { education, certifications } from '@/data/education';
import { languages } from '@/data/profile';

export function Education() {
  return (
    <Section
      id="education"
      index="05"
      eyebrow="Education & Certifications"
      title="Foundations and credentials."
      intro="Engineering Cycle in Computer Science at ENSAH — first year — plus verified cloud certifications."
    >
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Education */}
        <Reveal className="h-full">
          <SpotlightCard as="article" className="flex h-full flex-col p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                <GraduationCap size={20} />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-fg">{education.school}</h3>
                <p className="text-sm font-medium text-accent">
                  {education.program} · {education.level}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              National School of Applied Sciences of Al Hoceima. Engineering Cycle in Computer Science, First Year.
            </p>

            <div className="mt-6">
              <p className="eyebrow mb-3">Relevant coursework</p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {education.coursework.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-[0.82rem] leading-snug text-fg/85">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Certifications + languages */}
        <div className="space-y-6">
          <Reveal>
            <SpotlightCard as="article" className="p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <BadgeCheck size={20} />
                </span>
                <h3 className="font-display text-lg font-bold tracking-tight text-fg">Certifications</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {certifications.map((c) => (
                  <li key={c.title} className="rounded-xl border border-line bg-ink/70 p-4 transition-colors hover:border-accent/30">
                    <div className="flex items-start gap-2.5">
                      <Award size={15} className="mt-0.5 shrink-0 text-accent" />
                      <div>
                        <p className="text-sm font-medium text-fg">{c.title}</p>
                        {c.issuer && <p className="mt-0.5 text-[0.78rem] text-muted">{c.issuer}</p>}
                        {c.detail && <p className="mt-1 text-[0.72rem] text-faint">{c.detail}</p>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.7rem] leading-relaxed text-faint">
                Only verified certifications are listed. No additional credentials are claimed.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08}>
            <SpotlightCard as="article" className="p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <Languages size={20} />
                </span>
                <h3 className="font-display text-lg font-bold tracking-tight text-fg">Languages</h3>
              </div>
              <ul className="mt-5 grid grid-cols-3 gap-2.5">
                {languages.map((l) => (
                  <li key={l.name} className="rounded-xl border border-line bg-ink/70 px-3 py-3 text-center">
                    <span className="block text-sm font-semibold text-fg">{l.name}</span>
                    <span className="block text-[0.7rem] text-muted">{l.level}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
