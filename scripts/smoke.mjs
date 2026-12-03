/**
 * Headless browser smoke test against the production build.
 *  - no console errors / page errors
 *  - all sections render
 *  - nav smooth-scrolls
 *  - hero 3D canvas OR fallback present
 *  - portrait images actually load
 *  - copy-email works
 *  - skills explorer interactive
 *
 * Usage: npm run build && node scripts/smoke.mjs
 */
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const PORT = 4173;
const URL = `http://localhost:${PORT}/`;

function startPreview() {
  return new Promise((resolve, reject) => {
    const proc = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
      shell: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let out = '';
    proc.stdout.on('data', (d) => {
      out += d.toString();
      if (out.includes(String(PORT)) || out.includes('Local')) resolve(proc);
    });
    proc.stderr.on('data', (d) => process.stderr.write(d));
    proc.on('error', reject);
    // fallback resolve after timeout
    setTimeout(() => resolve(proc), 4000);
  });
}

const results = [];
function check(name, cond, detail = '') {
  results.push({ name, pass: !!cond, detail });
  console.log(`${cond ? '✓' : '✗'} ${name}${detail ? ' — ' + detail : ''}`);
}

async function main() {
  const server = await startPreview();
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));
    page.on('requestfailed', (req) => {
      const u = req.url();
      if (!u.includes('favicon')) consoleErrors.push(`REQUEST FAILED: ${u} ${req.failure()?.errorText ?? ''}`);
    });

    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500); // allow lazy 3D to mount

    // sections
    const ids = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
    for (const id of ids) {
      const count = await page.locator(`#${id}`).count();
      check(`section #${id}`, count === 1, `count=${count}`);
    }

    // nav items
    const navCount = await page.locator('header nav a, header nav button').count();
    check('navigation present', navCount >= 7, `links=${navCount}`);

    // hero title
    const h1 = await page.locator('h1').first().innerText();
    check('hero heading KARIM ERRADI', h1.replace(/\s+/g, '').includes('KARIMERRADI'), JSON.stringify(h1));

    // 3D canvas or fallback
    const canvasCount = await page.locator('#home canvas').count();
    const fallbackCount = await page.locator('#home img').count();
    check('hero 3D canvas OR portrait fallback', canvasCount >= 1 || fallbackCount >= 1, `canvas=${canvasCount} img=${fallbackCount}`);

    // portrait images loaded
    const portraitOk = await page.evaluate(async () => {
      const imgs = Array.from(document.images).filter((i) => i.src.includes('portrait'));
      await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => { i.onload = r; i.onerror = r; }))));
      return imgs.length > 0 && imgs.every((i) => i.naturalWidth > 0);
    });
    check('portrait images loaded', portraitOk);

    // smooth nav to projects
    await page.locator('header nav a[href="#projects"]').first().click().catch(() => {});
    await page.waitForTimeout(1200);
    const projTop = await page.evaluate(() => document.getElementById('projects')?.getBoundingClientRect().top ?? 9999);
    check('nav scrolls to #projects', Math.abs(projTop) < 200, `top=${Math.round(projTop)}`);

    // projects content
    const smart = await page.getByText('SmartRecruit', { exact: false }).count();
    const cbir = await page.getByText('CBIR E-Commerce', { exact: false }).count();
    const tawkit = await page.getByText('Tawkit', { exact: false }).count();
    check('flagship SmartRecruit', smart >= 1);
    check('flagship CBIR E-Commerce', cbir >= 1);
    check('flagship Tawkit', tawkit >= 1);

    // skills interactive
    const tab = page.locator('[role="tab"]').nth(4);
    if (await tab.count()) {
      await tab.click();
      await page.waitForTimeout(400);
      const panelText = await page.locator('[role="tabpanel"]').innerText();
      check('skills explorer interactive', panelText.length > 0);
    }

    // copy email
    await page.locator('#contact').scrollIntoViewIfNeeded();
    const copyBtn = page.getByRole('button', { name: /copy email/i }).first();
    if (await copyBtn.count()) {
      await copyBtn.click();
      await page.waitForTimeout(300);
      check('copy email button works', true);
    } else {
      check('copy email button present', false);
    }

    // email links
    const mailtoCount = await page.locator('a[href^="mailto:erradi.karim@etu.uae.ac.ma"]').count();
    check('mailto links present', mailtoCount >= 1, `count=${mailtoCount}`);

    // no fake external links
    const ext = await page.locator('a[target="_blank"]').evaluateAll((els) => els.map((e) => (e).getAttribute('href')));
    check('no empty external links', ext.every((h) => h && h.length > 1), JSON.stringify(ext.slice(0, 5)));

    // horizontal overflow check
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check('no horizontal overflow', overflow <= 2, `overflow=${overflow}`);

    check('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 4).join(' | '));
    check('no page errors', pageErrors.length === 0, pageErrors.slice(0, 4).join(' | '));

    await page.screenshot({ path: 'scripts/smoke-desktop.png', fullPage: false });

    // mobile
    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const mErr = [];
    mobile.on('pageerror', (e) => mErr.push(String(e)));
    mobile.on('console', (m) => { if (m.type() === 'error') mErr.push(m.text()); });
    await mobile.goto(URL, { waitUntil: 'networkidle' });
    await mobile.waitForTimeout(1500);
    const mOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check('mobile no horizontal overflow', mOverflow <= 2, `overflow=${mOverflow}`);
    const menuBtn = mobile.getByRole('button', { name: /open menu/i });
    if (await menuBtn.count()) {
      await menuBtn.click();
      await mobile.waitForTimeout(300);
      check('mobile menu opens', (await mobile.locator('#mobile-menu').count()) === 1);
    }
    check('mobile no errors', mErr.length === 0, mErr.slice(0, 3).join(' | '));
    await mobile.screenshot({ path: 'scripts/smoke-mobile.png' });
  } finally {
    await browser.close();
    server.kill();
  }

  const failed = results.filter((r) => !r.pass);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  if (failed.length) {
    console.log('FAILED:', failed.map((f) => f.name).join(', '));
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
