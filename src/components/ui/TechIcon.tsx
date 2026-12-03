import { TECH_ICONS, type TechIconGlyph } from '@/lib/techIconsData';

/**
 * Map a display name to candidate icon keys in our bundled subset.
 * We bundle only the icons we need (see scripts/gen-tech-icons.mjs) so the
 * full simple-icons set is never shipped to the browser.
 */
const KEY_MAP: Record<string, string[]> = {
  // languages
  C: ['siC'],
  'C++': ['siCplusplus'],
  Java: ['siOpenjdk'],
  Python: ['siPython'],
  PHP: ['siPhp'],
  TypeScript: ['siTypescript'],
  JavaScript: ['siJavascript'],
  'Java 21': ['siOpenjdk'],
  'C++17': ['siCplusplus'],
  // web
  HTML: ['siHtml5'],
  CSS: ['siCss3'],
  React: ['siReact'],
  Laravel: ['siLaravel'],
  Bootstrap: ['siBootstrap'],
  'Tailwind CSS': ['siTailwindcss'],
  FastAPI: ['siFastapi'],
  'Django REST Framework': ['siDjango'],
  'Spring Framework': ['siSpring'],
  Vite: ['siVite'],
  // backend
  'Spring Boot': ['siSpringboot'],
  Django: ['siDjango'],
  // databases
  PostgreSQL: ['siPostgresql'],
  MySQL: ['siMysql'],
  SQLite: ['siSqlite'],
  MongoDB: ['siMongodb'],
  Redis: ['siRedis'],
  Neo4j: ['siNeo4j'],
  // systems
  Linux: ['siLinux'],
  // devops
  Docker: ['siDocker'],
  'Docker Compose': ['siDocker'],
  Nginx: ['siNginx'],
  OCI: ['siOracle'],
  'Oracle Cloud Infrastructure': ['siOracle'],
  // monitoring
  Datadog: ['siDatadog'],
  // security
  OpenSSL: ['siOpenssl'],
  // desktop
  GTK3: ['siGtk'],
  'GTK 3': ['siGtk'],
  // misc
  Git: ['siGit'],
  GitHub: ['siGithub'],
};

function resolveIcon(name: string): TechIconGlyph | undefined {
  const candidates = KEY_MAP[name] ?? [];
  for (const key of candidates) {
    const found = TECH_ICONS[key];
    if (found) return found;
  }
  return undefined;
}

function monogram(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9+#.]/g, ' ').trim();
  if (/^[a-zA-Z]/.test(cleaned) && cleaned.length <= 4) return cleaned;
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return cleaned.slice(0, 2).toUpperCase() || name.slice(0, 2).toUpperCase();
}

interface TechIconProps {
  name: string;
  className?: string;
  size?: number;
}

/** Brand icon when available; otherwise a clean monogram chip. */
export function TechIcon({ name, className, size = 18 }: TechIconProps) {
  const icon = resolveIcon(name);

  if (icon) {
    return (
      <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
        <path d={icon.path} />
      </svg>
    );
  }

  return (
    <span
      aria-label={name}
      role="img"
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size + 4,
        height: size + 4,
        fontFamily: 'var(--font-mono)',
        fontSize: Math.max(9, size * 0.5),
        fontWeight: 600,
        letterSpacing: '0.02em',
        lineHeight: 1,
        borderRadius: 4,
        border: '1px solid currentColor',
        opacity: 0.85,
      }}
    >
      {monogram(name)}
    </span>
  );
}
