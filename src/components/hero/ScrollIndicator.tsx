import { scrollToSection } from '@/lib/scroll';

/** Small scroll indicator at the bottom of the hero. */
export function ScrollIndicator() {
  return (
    <a
      href="#about"
      aria-label="Scroll to about"
      className="group absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-faint transition-colors hover:text-accent"
      onClick={(e) => {
        e.preventDefault();
        scrollToSection('about');
      }}
    >
      <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em]">Scroll</span>
      <span className="relative h-9 w-5 rounded-full border border-line-strong bg-surface/70 backdrop-blur-xs">
        <span className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent animate-blink" />
      </span>
    </a>
  );
}
