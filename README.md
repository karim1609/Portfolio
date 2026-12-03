# Karim Erradi — Premium 3D Portfolio

An immersive, production-quality 3D developer portfolio for **Karim Erradi**
(software engineering student, ENSAH — Engineering Cycle in Computer Science,
First Year; Morocco).

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + Three.js +
React Three Fiber + Drei + Framer Motion + Lenis**.

Content source of truth: [`cv.md`](./cv.md).
Real portrait: [`pic.HEIC`](./pic.HEIC) (original preserved; optimized WebP
derivatives generated into `public/portrait/`).

> No professional experience, certifications, achievements, statistics, or
> external URLs (GitHub / LinkedIn / live demos) are invented. Links are added
> only when verified URLs are provided.

---

## Run locally

```bash
# 1. Install dependencies (Node 18+ recommended; tested on Node 24)
npm install

# 2. Start the dev server (Vite) → http://localhost:5173
npm run dev
```

## Production build

```bash
npm run build      # typecheck (tsc -b) + vite build → dist/
npm run preview    # serve the production build → http://localhost:4173
```

## Quality checks

```bash
npm run typecheck   # strict TypeScript (tsc -b)
npm run lint        # ESLint
npm test            # Vitest unit tests
npm run build && node scripts/smoke.mjs   # headless browser smoke test (Playwright + Chromium)
```

Install the browser once for the smoke test:

```bash
npx playwright install chromium
```

## Asset pipeline

Original `pic.HEIC` is left untouched. Optimized web assets are generated with
`sharp` + `heic-convert` (WASM libheif/libde265, because sharp's prebuilt
binaries don't ship an HEVC decoder on every platform):

```bash
node scripts/process-images.mjs     # pic.HEIC → public/portrait/*.webp + favicon + og-image
node scripts/gen-tech-icons.mjs     # regenerate the bundled simple-icons subset
```

---

## Architecture

```
src/
  components/
    layout/        SkipLink · SmoothScroll · Footer
    navigation/    Navigation · Logo
    hero/          Hero · HeroFallback · ScrollIndicator
    about/         About
    experience/    Experience · DataPipeline
    projects/      Projects · FlagshipProject · SmartRecruitViz · CBIRViz · TawkitKiosk · SecondaryViz · ArchitectureFlow
    skills/        Skills
    education/     Education
    contact/       Contact · ContactVisual
    three/         HeroScene · EngineeringCore · PortraitPanel · Particles · StudioEnvironment
    ui/            Reveal · Section · Button · TechIcon · ErrorBoundary
  data/            profile · experience · projects · skills · education · navigation  (content separate from UI)
  hooks/           useMediaQuery · usePrefersReducedMotion · useDeviceTier · useWebGLSupport · useActiveSection · useScrolled · useCopyToClipboard
  lib/             cn · scroll · techIconsData (generated)
  styles/          globals.css (design tokens + atmosphere + motion)
```

### Sections
Home · About · Experience (Ailand / SOLID) · Projects (SmartRecruit, CBIR
E-Commerce, Tawkit + 4 secondary) · Skills · Education & Certifications ·
Contact.

### 3D & motion
- **Lazy-loaded** hero scene (`React.lazy` + `Suspense`, code-split).
- **R3F + Three.js** scene: metallic engineering core, wireframe shell,
  rotating orbital rings, luminous connected node network, floating geometric
  elements, subtle particle shell, offline `RoomEnvironment` PMREM studio
  lighting, contact shadows, mouse-parallax, smooth damping.
- **Real portrait** on a 1:1 framed 3D panel (no face distortion).
- **Responsive rendering**: DPR clamping, shadow/particle toggles,
  device-tier detection (`deviceMemory`, `hardwareConcurrency`, pointer,
  data-saver, reduced-motion).
- **Reduced-motion**: JS + CSS (`prefers-reduced-motion`); 3D disabled, native
  scrolling, no non-essential animation.
- **WebGL fallback**: capability probe + error boundary + lightweight CSS
  fallback; nothing breaks without WebGL.
- **Cleanup**: R3F disposal + manual disposal of PMREM/env resources.
- **Smooth scrolling**: Lenis (disabled under reduced motion), Lenis-aware
  anchor navigation, active-section tracking.
- **Lightweight** project-specific visualizations are CSS/SVG, not extra
  WebGL scenes (data pipeline, recruitment vector space, CBIR workflow,
  Tawkit kiosk, monitoring, packet analyzer, …).

### Performance
Semantic HTML, skip-link, keyboard navigation, `aria-*`, focus-visible,
responsive typography, no layout-thrash, `loading="lazy"`, image `width`/
`height`, code-splitting + manual chunks, tree-shaken icon subset, no external
runtime assets beyond Google Fonts, no unnecessary dependencies.

### SEO / social
Title, meta description, canonical, Open Graph, Twitter Card, `theme-color`,
`robots`, `lang`, favicon + apple-touch-icon + `site.webmanifest`, generated
`og-image.png`, `aria` labels, heading hierarchy.

---

## Content source of truth

All professional information, project names, technologies, dates, education
level, coursework, certifications, and contact details are taken verbatim
from `cv.md`. Optional/explored items are labeled honestly (e.g. Neo4j =
"explored / planned integration"; Tawkit optional weather/location; CBIR
catalog "initially populated from DummyJSON"). Illustrative visualizations are
labeled as such.
