/** Non-WebGL fallback for the hero 3D scene. Bright studio composition. */
export function HeroFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="relative h-[min(72vw,26rem)] w-[min(72vw,26rem)]">
        {/* orbital rings */}
        <div className="absolute inset-[8%] rounded-full border border-accent/35" />
        <div className="absolute inset-[18%] rounded-full border border-line-strong" />
        <div className="absolute inset-0 rounded-full border border-dashed border-accent-soft/25" />
        {/* luminous studio glow */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.20),transparent_62%)]" />
        {/* framed portrait */}
        <div className="absolute inset-[20%] overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-glow">
          <img
            src="/portrait/portrait-512.webp"
            alt="Karim Erradi"
            className="h-full w-full object-cover"
            width={512}
            height={512}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}
