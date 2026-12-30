// Saves a finished copy of every page after `vite build`, for search engines and link previews.
// Also writes sitemap.xml and 404.html. Used for the SiteGround build only (see README-SEO.md).
//
// Run from artifacts/binchoyaki-site after the build:
//   node scripts/prerender.mjs
// Needs Playwright and Chrome on the machine running it. Set PLAYWRIGHT_MODULE to its path if it is
// not installed in this project, and CHROME_PATH to use an installed Chrome.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(here, '../dist/public');
const SITE_URL = 'https://binchoyaki.com';
// Keep in step with src/lib/seo.ts (PAGES) and src/App.tsx (ROUTES).
const ROUTES = ['/', '/menu', '/grill', '/story', '/people', '/visit', '/catering', '/privacy', '/terms', '/accessibility'];
const PRIORITY = { '/': '1.0', '/menu': '0.9', '/visit': '0.9', '/grill': '0.8', '/catering': '0.8', '/story': '0.7', '/people': '0.7' };

const modPath = process.env.PLAYWRIGHT_MODULE;
const pw = await import(modPath ? pathToFileURL(createRequire(import.meta.url).resolve(modPath)).href : 'playwright');
const chromium = pw.chromium ?? pw.default.chromium;

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
if (template.includes('<div id="root" data-prerendered')) throw new Error('dist/public/index.html is already prerendered. Run the build again first.');

const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.join(DIST, url);
  if (url !== '/' && file.startsWith(DIST) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
    return;
  }
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end(template);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const templatePreloads = new Set([...template.matchAll(/<link rel="modulepreload"[^>]*href="([^"]+)"/g)].map((m) => m[1]));

async function snapshot(route) {
  // Phone width, kept in step with SAVED_WIDTH in src/lib/boot.ts. Normal motion, so every block ends fully shown.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => { window.__PRERENDER__ = true; });
  await page.route(/fonts\.googleapis\.com|fonts\.gstatic\.com|widgets\.resy\.com/, (r) => r.abort());
  const scripts = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin === origin && u.pathname.endsWith('.js')) scripts.push(u.pathname); });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(origin + route, { waitUntil: 'networkidle' });
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 400) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(2000);
  if (errors.length) throw new Error(`${route}: ${errors.join(' | ')}`);
  const html = await page.evaluate(({ keep, chunks }) => {
    document.querySelectorAll('script[src*="resy.com"]').forEach((s) => s.remove());
    document.querySelectorAll('link[rel="modulepreload"]').forEach((l) => { if (!keep.includes(l.getAttribute('href'))) l.remove(); });
    // Ask the browser to fetch this page's own code early.
    const entry = document.querySelector('script[type="module"][src]');
    for (const c of chunks) {
      if (keep.includes(c) || c === entry?.getAttribute('src')) continue;
      const l = document.createElement('link'); l.rel = 'modulepreload'; l.crossOrigin = ''; l.href = c;
      entry?.before(l);
    }
    const root = document.getElementById('root');
    // The pages sit inside one loading boundary (Suspense in src/App.tsx). React marks a finished
    // boundary with these two comments when it takes over a saved page, so add them around the page.
    // React keeps two pieces of text side by side apart with an empty comment, so they stay separate when read back.
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    for (const t of texts) if (t.nextSibling && t.nextSibling.nodeType === Node.TEXT_NODE) t.after(document.createComment(' '));
    root.prepend(document.createComment('$'));
    root.append(document.createComment('/$'));
    root.setAttribute('data-prerendered', '');
    return '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
  }, { keep: [...templatePreloads], chunks: [...new Set(scripts)] });
  await ctx.close();
  return html;
}

const written = [];
for (const route of ROUTES) {
  const html = await snapshot(route);
  const out = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  fs.writeFileSync(path.join(DIST, out), html);
  written.push(out);
}
fs.writeFileSync(path.join(DIST, '404.html'), await snapshot('/this-page-does-not-exist'));
written.push('404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod><priority>${PRIORITY[r] ?? '0.3'}</priority></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);

await browser.close();
server.close();
console.log(`Saved ${written.length} pages (${written.join(', ')}) and sitemap.xml`);
