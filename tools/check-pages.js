/* Opens pages in a real browser at five widths and looks for faults.
 *
 *   node tools/check-pages.js                    the main pages and two articles
 *   node tools/check-pages.js prices.html ...    only these
 *
 * Fails on a page error, sideways scrolling or a WCAG 2.1 A/AA fault.
 * Needs playwright and axe-core. If axe-core is not installed next to the repo,
 * give its axe.min.js in AXE_PATH. Nothing leaves this machine: every outside
 * address is blocked, so no booking or message can be sent.
 */
'use strict';
const fs = require('fs');
const http = require('http');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const AXE = fs.readFileSync(process.env.AXE_PATH || require.resolve('axe-core/axe.min.js'), 'utf8');
const WIDTHS = [360, 390, 768, 900, 1440];
const AXE_WIDTHS = [390, 1440];
const DEFAULT = ['index.html', 'prices.html', 'book.html', 'driving-lessons.html', 'instructors.html', 'reviews.html',
  'questions.html', 'ready-check.html', 'routes.html', 'book-assessment.html', 'waiting-list.html', 'stuart-janiak.html',
  'gift-cards.html', 'theory-quiz.html', 'manoeuvres-quiz.html', 'test-ready.html', 'mock-test.html', 'starter-pack.html',
  'nauka-jazdy-peterborough.html', 'blog.html', 'terms.html', 'privacy.html', '404.html',
  'automatic-or-manual-lessons-in-peterborough.html', '10-driving-test-day-tips-that-really-help.html'];

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.jpg': 'image/jpeg' };

function serve() {
  return new Promise((done) => {
    const s = http.createServer((q, r) => {
      let p = decodeURIComponent(q.url.split('?')[0]);
      if (p.endsWith('/')) p += 'index.html';
      const file = path.join(ROOT, path.normalize(p));
      fs.readFile(file, (e, d) => {
        if (e || !file.startsWith(ROOT)) { r.writeHead(404, { 'content-type': 'text/plain' }); return r.end('not found'); }
        r.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
        r.end(d);
      });
    }).listen(0, () => done(s));
  });
}

/* Outside scripts the pages call at load, replaced by harmless stand-ins. */
const STUB = `
  window.supabase = { createClient: () => ({ auth: { getSession: async () => ({ data: { session: null } }), onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }) },
    from: () => new Proxy(function () {}, { get: (t, k, r) => k === 'then' ? (ok) => ok({ data: [], error: null }) : () => r }) }) };
  (() => { const chain = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === 'then' ? undefined : chain(), apply: () => chain(), construct: () => chain() });
    window.L = chain(); window.maplibregl = chain(); })();`;

(async () => {
  const wanted = process.argv.slice(2);
  const files = (wanted.length ? wanted : DEFAULT).filter((f) => fs.existsSync(path.join(ROOT, f)));
  const server = await serve();
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  const jobs = files.flatMap((f) => WIDTHS.map((w) => ({ f, w })));
  const total = jobs.length;
  const problems = new Set();

  async function check({ f, w }) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 861 ? 800 : 900 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    ctx.setDefaultTimeout(8000);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => problems.add(`${f} at ${w}px: page error: ${e.message.split('\n')[0]}`));
    await page.addInitScript(STUB);
    await page.route((u) => !u.href.startsWith(base), (r) => r.abort());
    page.on('response', (r) => { if (r.status() === 404 && r.url().startsWith(base)) problems.add(`${f}: missing file ${r.url().slice(base.length)}`); });
    try {
      await page.goto(`${base}/${f}`, { waitUntil: 'load' });
      await page.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important}*,*::before,*::after{transition:none!important;animation:none!important}' });
      await page.waitForTimeout(150);
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (wide > 0) problems.add(`${f} at ${w}px: scrolls sideways by ${wide}px`);
      if (AXE_WIDTHS.includes(w)) {
        await page.evaluate(AXE);
        const found = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'], resultTypes: ['violations'] })
          .then((r) => r.violations.map((v) => `${v.id} x${v.nodes.length}, first: ${v.nodes[0].target.join(' ')}`)));
        for (const v of found) problems.add(`${f} at ${w}px: ${v}`);
      }
    } catch (e) { problems.add(`${f} at ${w}px: ${e.message.split('\n')[0]}`); }
    await ctx.close();
  }
  await Promise.all(Array.from({ length: 6 }, async () => { while (jobs.length) await check(jobs.shift()); }));
  await browser.close();
  server.close();
  [...problems].sort().forEach((p) => console.log(p));
  console.log(problems.size ? `${problems.size} problem(s)` : `OK: ${files.length} pages at ${WIDTHS.length} widths (${total} views)`);
  process.exit(problems.size ? 1 : 0);
})();
