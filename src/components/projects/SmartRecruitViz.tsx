import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArchitectureFlow } from './ArchitectureFlow';
import type { ArchitectureGroup } from '@/data/projects';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const POINTS = [
  { id: 'cv', x: 70, y: 60, label: 'CV', detail: 'Candidate profile vector (Qdrant)', strong: true },
  { id: 'n1', x: 150, y: 95, label: 'Skills', detail: 'Extracted skill cluster', strong: false },
  { id: 'job', x: 215, y: 55, label: 'Job', detail: 'Job offer requirement vector', strong: true },
  { id: 'n2', x: 120, y: 150, label: 'Role', detail: 'Experience context', strong: false },
  { id: 'n3', x: 192, y: 168, label: 'Match', detail: 'Semantic similarity link', strong: false },
  { id: 'n4', x: 248, y: 132, label: 'Cache', detail: 'Redis cached query', strong: false },
  { id: 'n5', x: 92, y: 202, label: 'Auth', detail: 'JWT role context', strong: false },
  { id: 'n6', x: 222, y: 210, label: 'API', detail: 'FastAPI endpoint', strong: false },
];

/**
 * Interactive semantic recruitment vector visualization.
 * Hover or click nodes to inspect the illustrative vector relationships.
 */
export function SmartRecruitViz({ groups }: { groups: ArchitectureGroup[] }) {
  const reduced = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState<string>('cv');
  const activePoint = POINTS.find((p) => p.id === activeId) ?? POINTS[0];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-line bg-ink/80 p-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
            Semantic matching · vector space
          </p>
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[0.62rem] font-medium text-accent">
            Qdrant · interactive
          </span>
        </div>

        <svg viewBox="0 0 300 235" className="h-48 w-full" role="img" aria-label="Interactive semantic matching vector space">
          {/* connecting vectors */}
          <g stroke="#0284c7" strokeOpacity="0.22" strokeWidth="1.2">
            {POINTS.map((p, i) => (
              <line
                key={p.id}
                x1={p.x}
                y1={p.y}
                x2={POINTS[(i + 1) % POINTS.length].x}
                y2={POINTS[(i + 1) % POINTS.length].y}
              />
            ))}
            <line
              x1={70}
              y1={60}
              x2={215}
              y2={55}
              stroke="#0284c7"
              strokeOpacity="0.7"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              className="animate-dash"
            />
          </g>

          {POINTS.map((p) => {
            const isSelected = p.id === activeId;
            return (
              <g
                key={p.id}
                onMouseEnter={() => setActiveId(p.id)}
                onClick={() => setActiveId(p.id)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <motion.circle
                    cx={p.x}
                    cy={p.y}
                    r={14}
                    fill="#38bdf8"
                    fillOpacity={0.18}
                    stroke="#0284c7"
                    strokeOpacity={0.55}
                    initial={reduced ? undefined : { scale: 0.7 }}
                    animate={reduced ? undefined : { scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={p.strong ? 6.5 : 4.2}
                  fill={isSelected ? '#4f46e5' : p.strong ? '#0284c7' : '#38bdf8'}
                  fillOpacity={p.strong || isSelected ? 0.95 : 0.7}
                />
                <text
                  x={p.x}
                  y={p.y - 12}
                  textAnchor="middle"
                  fontSize={p.strong || isSelected ? '9.5' : '8'}
                  fontFamily="monospace"
                  fontWeight={isSelected ? '600' : '500'}
                  fill={isSelected ? '#0f172a' : '#475569'}
                >
                  {p.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5">
          <p className="font-mono text-[0.68rem] text-fg">
            <span className="text-accent">{activePoint.label}:</span> {activePoint.detail}
          </p>
          <p className="text-[0.64rem] text-faint">Illustrative vector space · no accuracy metrics claimed.</p>
        </div>
      </div>

      <ArchitectureFlow groups={groups} />
    </div>
  );
}
