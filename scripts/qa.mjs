// Launch QA gate: Playwright (Apache-2.0) screenshots + axe-core
// (MPL-2.0) accessibility scan. Run after `npm run build`:
//   node scripts/qa.mjs [baseUrl] [outDir]
// Serves dist/ itself when no baseUrl is given.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import axe from 'axe-core';

const outDir = process.argv[3] || 'qa-screenshots';
mkdirSync(outDir, { recursive: true });
let base = process.argv[2];
let server;
if (!base) {
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2' };
  server = createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/pari-night-spa/, '');
    if (p.endsWith('/')) p += 'index.html';
    try {
      const body = await readFile(join('dist', p));
      res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
      res.end(body);
    } catch { res.writeHead(404); res.end('not found'); }
  });
  await new Promise((r) => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}/pari-night-spa`;
}
const exe = ['/home/hatch/.cache/ms-playwright/chromium_headless_shell-1260/chrome-linux/headless_shell',
  '/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux/chrome'].find(existsSync);
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const pages = ['/', '/spa/', '/hotel/', '/gallery/', '/contact/'];
let failures = 0;
for (const [name, width, height] of [['390', 390, 844], ['1280', 1280, 800]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  for (const path of pages) {
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await page.evaluate(axe.source);
    const axeResult = await page.evaluate(async () => {
      const r = await window.axe.run(document, { resultTypes: ['violations'] });
      return r.violations.map((v) => `${v.id}(${v.impact},${v.nodes.length})`);
    });
    const slug = path === '/' ? 'home' : path.replaceAll('/', '');
    await page.screenshot({ path: join(outDir, `${slug}-${name}.png`) });
    const bad = overflow > 0 || errors.length || axeResult.length;
    if (bad) failures++;
    console.log(`${slug} ${name}px overflow=${overflow} errors=${errors.length} axe=${axeResult.join(',') || '0'}`);
    page.removeAllListeners('pageerror');
  }
  await page.close();
}
await browser.close();
server?.close();
console.log(failures ? `QA FAIL ${failures}` : 'QA PASS');
process.exit(failures ? 1 : 0);
