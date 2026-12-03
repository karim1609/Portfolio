import { ArrowUp } from 'lucide-react';
import { identity, contact } from '@/data/profile';
import { scrollToSection } from '@/lib/scroll';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div>
          <p className="font-display text-sm font-bold tracking-tight text-fg">{identity.name}</p>
          <p className="mt-1 font-mono text-xs text-muted">{identity.role}</p>
          <p className="mt-1 text-xs text-faint">
            {identity.location} · {contact.email}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href={`mailto:${contact.email}`} className="text-xs font-medium text-muted transition-colors hover:text-accent">
            Email
          </a>
          <span className="h-3 w-px bg-line-strong" aria-hidden />
          <button
            type="button"
            onClick={() => scrollToSection('home', 0)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            Back to top <ArrowUp size={12} />
          </button>
        </div>
      </div>
      <div className="border-t border-line bg-ink px-5 py-4 sm:px-8 lg:px-12">
        <p className="mx-auto max-w-7xl text-[0.68rem] text-faint">
          © {year} {identity.name}. Built with React, TypeScript, Three.js &amp; React Three Fiber. No external links are
          added without verified URLs.
        </p>
      </div>
    </footer>
  );
}
