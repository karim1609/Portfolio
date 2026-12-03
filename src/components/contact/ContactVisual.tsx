/** Animated closing visual — luminous communication network on a bright surface. */
export function ContactVisual() {
  const nodes = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return { x: 150 + Math.cos(a) * 96, y: 150 + Math.sin(a) * 96 };
  });

  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <div className="absolute inset-0 bg-grid opacity-55" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.18),rgba(79,70,229,0.05)_50%,transparent_72%)]"
        aria-hidden
      />

      <svg viewBox="0 0 300 300" className="relative z-10 h-full w-full" role="img" aria-label="Animated communication network">
        {/* orbiting rings */}
        <g className="origin-center animate-[kp-spin_22s_linear_infinite]" style={{ transformOrigin: '150px 150px' }}>
          <circle cx="150" cy="150" r="118" fill="none" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="3 6" />
        </g>
        <circle cx="150" cy="150" r="72" fill="none" stroke="#e2e8f0" strokeWidth="1.2" />

        {/* spokes */}
        <g stroke="#0284c7" strokeOpacity="0.22" strokeWidth="1.2">
          {nodes.map((n, i) => (
            <line key={i} x1="150" y1="150" x2={n.x} y2={n.y} />
          ))}
        </g>

        {/* center */}
        <circle cx="150" cy="150" r="35" fill="#ffffff" stroke="#0284c7" strokeOpacity="0.55" strokeWidth="1.5" />
        <text x="150" y="154" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#0284c7">
          LET’S
        </text>

        {/* nodes */}
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={i % 3 === 0 ? 4 : 3} fill={i % 2 === 0 ? '#0284c7' : '#4f46e5'} fillOpacity="0.85" />
        ))}

        {/* traveling pulse along a spoke */}
        <circle r="3.5" fill="#38bdf8">
          <animateMotion dur="3.6s" repeatCount="indefinite" path={`M150 150 L${nodes[0].x} ${nodes[0].y}`} />
        </circle>
      </svg>

      {/* label */}
      <span className="absolute bottom-3 left-3 z-10 rounded-md border border-line bg-surface/90 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted backdrop-blur-xs">
        open to collaborate
      </span>
    </div>
  );
}
