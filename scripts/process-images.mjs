/**
 * Image pipeline.
 *
 * - Reads the original `pic.HEIC` (left untouched in the repo root).
 * - Converts HEIC -> PNG using `heic-convert` (WASM libheif + libde265),
 *   because sharp's prebuilt binaries do not ship an HEVC decoder on all
 *   platforms.
 * - Emits optimized WebP variants into `public/portrait/`.
 * - Generates favicon + apple-touch-icon + a social share image.
 *
 * Run with: node scripts/process-images.mjs
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';
import heicConvert from 'heic-convert';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const SRC_HEIC = resolve(ROOT, 'pic.HEIC');
const OUT_DIR = resolve(ROOT, 'public', 'portrait');
const PUBLIC_DIR = resolve(ROOT, 'public');

const SITE = {
  name: 'Karim Erradi',
  role: 'Software Engineering Student · ENSAH',
  accent: '#36e2ff',
  bg: '#0a0c10',
};

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const heic = await readFile(SRC_HEIC);
  const png = await heicConvert({ buffer: heic, format: 'PNG' });

  // Full portrait, aspect preserved, capped width. Portrait is very tall;
  // we keep it intact (no face distortion) and let CSS crop it safely.
  await sharp(png)
    .rotate() // honor EXIF orientation if present
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(resolve(OUT_DIR, 'portrait.webp'));

  // Square variant with sharp's "attention" smart crop, which keeps the
  // salient region (typically the face). Best effort; CSS still uses
  // object-fit: cover.
  await sharp(png)
    .rotate()
    .resize(900, 900, { fit: 'cover', position: sharp.strategy.attention })
    .webp({ quality: 82 })
    .toFile(resolve(OUT_DIR, 'portrait-square.webp'));

  // Smaller square for 3D texture + avatars.
  await sharp(png)
    .rotate()
    .resize(512, 512, { fit: 'cover', position: sharp.strategy.attention })
    .webp({ quality: 80 })
    .toFile(resolve(OUT_DIR, 'portrait-512.webp'));

  // Favicon: "KE" monogram on dark square.
  const faviconSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill="${SITE.bg}"/>
      <rect x="1" y="1" width="62" height="62" rx="13" fill="none" stroke="${SITE.accent}" stroke-opacity="0.55"/>
      <text x="50%" y="50%" dy="0.36em" text-anchor="middle"
            font-family="monospace" font-size="26" font-weight="700"
            fill="${SITE.accent}">KE</text>
    </svg>`;
  await writeFile(resolve(PUBLIC_DIR, 'favicon.svg'), faviconSvg.trim());
  await sharp(Buffer.from(faviconSvg)).resize(180, 180).png().toFile(resolve(PUBLIC_DIR, 'apple-touch-icon.png'));

  // Social share image 1200x630.
  const ogSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <defs>
        <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.04"/>
        </pattern>
      </defs>
      <rect width="1200" height="630" fill="${SITE.bg}"/>
      <rect width="1200" height="630" fill="url(#grid)"/>
      <circle cx="1010" cy="150" r="220" fill="${SITE.accent}" fill-opacity="0.06"/>
      <rect x="72" y="96" width="120" height="4" fill="${SITE.accent}"/>
      <text x="72" y="172" font-family="monospace" font-size="24" fill="${SITE.accent}" letter-spacing="4">SOFTWARE ENGINEER · CREATIVE DEVELOPER</text>
      <text x="72" y="300" font-family="sans-serif" font-size="104" font-weight="700" fill="#f5f7fa">KARIM</text>
      <text x="72" y="410" font-family="sans-serif" font-size="104" font-weight="700" fill="#f5f7fa">ERRADI</text>
      <text x="72" y="500" font-family="sans-serif" font-size="30" fill="#9aa4b2">${SITE.role}</text>
      <text x="72" y="545" font-family="sans-serif" font-size="24" fill="#6b7686">Morocco · ENSAH</text>
    </svg>`;
  await sharp(Buffer.from(ogSvg)).png().toFile(resolve(PUBLIC_DIR, 'og-image.png'));

  console.log('Images processed ->', OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
