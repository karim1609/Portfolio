import type { ProjectKind } from '@/data/projects';

/** Crisp technical illustration per secondary project, tuned for luminous light surfaces. */
export function SecondaryViz({ kind }: { kind: ProjectKind }) {
  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-ink transition-colors group-hover/spot:border-accent/30" aria-hidden>
      <svg viewBox="0 0 220 138" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`grad-${kind}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="220" height="138" fill={`url(#grad-${kind})`} />

        {kind === 'zabbix' && (
          <g>
            {[22, 42, 62, 82, 102].map((y, i) => (
              <g key={y}>
                <rect x="16" y={y} width="128" height="7" rx="3.5" fill="#e2e8f0" />
                <rect x="16" y={y} width={118 - i * 14} height="7" rx="3.5" fill="#0284c7" fillOpacity={0.78 - i * 0.1} />
              </g>
            ))}
            <polyline points="158,98 168,82 178,90 190,64 204,76" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
            <circle cx="204" cy="76" r="3" fill="#4f46e5" />
            <text x="16" y="126" fontSize="7.5" fontFamily="monospace" fill="#475569">
              CPU · MEM · DISK · NET · ALERTS
            </text>
          </g>
        )}

        {kind === 'wireshark' && (
          <g fontFamily="monospace" fontSize="7" fill="#334155">
            {['TCP', 'UDP', 'ICMP', 'HTTP'].map((p, i) => (
              <g key={p}>
                <rect x="14" y={18 + i * 24} width="192" height="18" rx="4" fill="#ffffff" stroke="#e2e8f0" />
                <rect x="18" y={21 + i * 24} width="26" height="12" rx="2.5" fill="#0284c7" fillOpacity="0.14" />
                <text x="23" y={29.5 + i * 24} fill="#0284c7" fontWeight="600">
                  {p}
                </text>
                <text x="52" y={29.5 + i * 24}>192.168.1.{10 + i} → 10.0.0.{i + 1}</text>
                <line x1="176" y1={27 + i * 24} x2={196 - i * 3} y2={27 + i * 24} stroke="#4f46e5" strokeWidth="1.5" />
              </g>
            ))}
            <text x="14" y="127" fontSize="7.5" fill="#475569">
              C++17 · Qt MVC · CSV/JSON Export
            </text>
          </g>
        )}

        {kind === 'sultan' && (
          <g>
            <g stroke="#0284c7" strokeOpacity="0.45" fill="none" strokeWidth="1.1">
              <rect x="166" y="18" width="38" height="38" rx="5" fill="#ffffff" fillOpacity="0.8" />
              <path d="M166 37h38M185 18v38M172 24l26 26M198 24l-26 26" />
            </g>
            <rect x="16" y="20" width="96" height="10" rx="3" fill="#0284c7" fillOpacity="0.55" />
            <rect x="16" y="38" width="70" height="7" rx="3" fill="#64748b" fillOpacity="0.35" />
            <rect x="16" y="64" width="130" height="36" rx="6" fill="#ffffff" stroke="#cbd5e1" />
            <rect x="24" y="74" width="66" height="16" rx="4" fill="#0284c7" fillOpacity="0.12" stroke="#0284c7" strokeOpacity="0.45" />
            <text x="31" y="85" fontSize="7.5" fontFamily="monospace" fill="#0284c7" fontWeight="600">
              Hotels API
            </text>
            <text x="16" y="124" fontSize="7.5" fontFamily="monospace" fill="#475569">
              Laravel · Tailwind · Live Hotel Data
            </text>
          </g>
        )}

        {kind === 'student' && (
          <g fontFamily="monospace">
            <rect x="16" y="16" width="188" height="90" rx="6" fill="#ffffff" stroke="#cbd5e1" />
            {['Name', 'Grade', 'ID', 'AES-256'].map((h, i) => (
              <text key={h} x={24 + i * 44} y="32" fontSize="6.5" fontWeight="600" fill="#0284c7">
                {h}
              </text>
            ))}
            {[0, 1, 2].map((r) => (
              <g key={r}>
                {[0, 1, 2, 3].map((c) => (
                  <rect key={c} x={22 + c * 44} y={42 + r * 17} width="35" height="10" rx="2" fill="#edf2fa" />
                ))}
              </g>
            ))}
            <g transform="translate(174,88)">
              <rect x="0" y="6" width="16" height="11" rx="2.5" fill="#0284c7" fillOpacity="0.2" stroke="#0284c7" />
              <path d="M4 6V4a4 4 0 0 1 8 0v2" fill="none" stroke="#0284c7" strokeWidth="1.4" />
            </g>
            <text x="16" y="124" fontSize="7.5" fill="#475569">
              C · GTK3 · OpenSSL AES-256
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
