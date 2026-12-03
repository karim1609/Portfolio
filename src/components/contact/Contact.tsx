import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, ArrowRight, User, Send } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { contact } from '@/data/profile';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { ContactVisual } from './ContactVisual';

export function Contact() {
  const reduced = usePrefersReducedMotion();
  const { copied, copy } = useCopyToClipboard();
  const [announce, setAnnounce] = useState('');

  const handleCopy = async () => {
    const ok = await copy(contact.email);
    setAnnounce(ok ? 'Email address copied to clipboard.' : 'Could not copy. Please copy manually.');
    window.setTimeout(() => setAnnounce(''), 2000);
  };

  return (
    <Section id="contact" index="06" eyebrow="Contact" className="bg-ink-900 bg-noise">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* CTA + details */}
        <div>
          <Reveal>
            <h2 className="font-display text-balance text-4xl font-bold tracking-tight text-fg sm:text-5xl lg:text-6xl">
              Have an interesting idea?
              <br />
              <span className="lighting-text">Let’s build something meaningful.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted">
              Open to collaborations, internships, and thoughtful technical conversations. The fastest way to reach me is email.
            </p>
          </Reveal>

          {/* Primary CTAs */}
          <Reveal delay={0.12}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                href={`mailto:${contact.email}`}
                whileHover={reduced ? undefined : { y: -2, scale: 1.01 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-soft px-6 text-[0.95rem] font-medium text-white shadow-[0_12px_32px_-10px_rgba(2,132,199,0.55)] transition-all duration-300 hover:brightness-110"
              >
                <Mail size={17} />
                Email me
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
              <motion.button
                type="button"
                whileHover={reduced ? undefined : { y: -2, scale: 1.01 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                onClick={handleCopy}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-5 text-[0.95rem] font-medium text-fg shadow-xs transition-all duration-300 hover:border-accent/60 hover:text-accent"
                aria-label={copied ? 'Email copied' : `Copy email address ${contact.email}`}
              >
                {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy email'}
              </motion.button>
            </div>
          </Reveal>
          <p className="sr-only" role="status" aria-live="polite">{announce}</p>

          {/* Details */}
          <Reveal delay={0.18}>
            <dl className="mt-10 grid gap-3 sm:grid-cols-2">
              <SpotlightCard className="p-4">
                <dt className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-faint">
                  <User size={12} className="text-accent" /> Name
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-fg">{contact.name}</dd>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <dt className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-faint">
                  <Mail size={12} className="text-accent" /> Email
                </dt>
                <dd className="mt-1.5 break-all text-sm font-semibold">
                  <a href={`mailto:${contact.email}`} className="text-fg transition-colors hover:text-accent">
                    {contact.email}
                  </a>
                </dd>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <dt className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-faint">
                  <Phone size={12} className="text-accent" /> Phone
                </dt>
                <dd className="mt-1.5 text-sm font-semibold">
                  <a href={`tel:${contact.phoneHref}`} className="text-fg transition-colors hover:text-accent">
                    {contact.phone}
                  </a>
                </dd>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <dt className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-faint">
                  <MapPin size={12} className="text-accent" /> Location
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-fg">{contact.location}</dd>
              </SpotlightCard>
            </dl>
          </Reveal>

          <Reveal delay={0.24}>
            <a
              href={`mailto:${contact.email}`}
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              <Send size={12} />
              {contact.email}
            </a>
          </Reveal>
        </div>

        {/* Luminous animated closing visual */}
        <Reveal delay={0.1} className="lg:pt-4">
          <ContactVisual />
        </Reveal>
      </div>
    </Section>
  );
}
