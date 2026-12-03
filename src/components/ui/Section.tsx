import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** editorial index number e.g. "01" */
  index?: string;
  /** small mono label */
  eyebrow?: string;
  /** section heading */
  title?: string;
  /** lead paragraph */
  intro?: string;
  labelledBy?: string;
}

/** Consistent section shell with accessible landmark labelling. */
export function Section({
  id,
  children,
  className,
  index,
  eyebrow,
  title,
  intro,
  labelledBy,
}: SectionProps) {
  const headingId = labelledBy ?? `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn('relative scroll-mt-24 py-24 sm:py-32 lg:py-40', className)}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {(index || eyebrow || title || intro) && (
          <header className="mb-12 max-w-3xl sm:mb-16">
            {(index || eyebrow) && (
              <p className="eyebrow mb-4 flex items-center gap-3">
                {index && <span className="text-accent">{index}</span>}
                {index && eyebrow && <span className="h-px w-8 bg-line-strong" aria-hidden />}
                {eyebrow && <span>{eyebrow}</span>}
              </p>
            )}
            {title && (
              <h2
                id={headingId}
                className="font-display text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-5xl"
              >
                {title}
              </h2>
            )}
            {intro && <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
