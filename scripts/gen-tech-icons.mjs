/**
 * Regenerate src/lib/techIconsData.ts with only the simple-icons we bundle.
 * Run: node scripts/gen-tech-icons.mjs
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import * as simpleIcons from 'simple-icons';

const __dirname = dirname(fileURLToPath(import.meta.url));

const KEYS = [
  'siC', 'siCplusplus', 'siOpenjdk', 'siPython', 'siPhp', 'siTypescript', 'siJavascript',
  'siHtml5', 'siCss3', 'siReact', 'siLaravel', 'siBootstrap', 'siTailwindcss', 'siFastapi',
  'siDjango', 'siSpring', 'siSpringboot', 'siMongodb', 'siPostgresql', 'siMysql', 'siSqlite',
  'siRedis', 'siDocker', 'siNginx', 'siLinux', 'siGit', 'siGithub', 'siVite', 'siNeo4j',
  'siDatadog', 'siOracle', 'siOpenssl', 'siGtk', 'siThreedotjs',
];

const out = {};
for (const k of KEYS) {
  const icon = simpleIcons[k];
  if (icon) out[k] = { title: icon.title, path: icon.path, hex: icon.hex };
  else console.warn('MISSING', k);
}

const header =
  '// AUTO-GENERATED subset of simple-icons (build-time). Only icons used by TechIcon are bundled.\n' +
  '// Regenerate via scripts/gen-tech-icons.mjs.\n' +
  'export interface TechIconGlyph { title: string; path: string; hex: string }\n' +
  'export const TECH_ICONS: Record<string, TechIconGlyph> = ';

await writeFile(resolve(__dirname, '..', 'src', 'lib', 'techIconsData.ts'), header + JSON.stringify(out, null, 2) + ';\n');
console.log('wrote', Object.keys(out).length, 'icons');
