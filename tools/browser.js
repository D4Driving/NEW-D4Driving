/* Shared by the browser tests in this folder: a small copy of how GitHub Pages
   serves the site, plus a page opener that blocks every outside address. */
'use strict';
const fs = require('fs');
const http = require('http');
const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  fs.readFile(path.join(ROOT, path.normalize(p)), (e, d) => {
    // like GitHub Pages: a missing address is answered with 404.html
    r.writeHead(e ? 404 : 200, { 'content-type': e ? 'text/html' : TYPES[path.extname(p)] || 'application/octet-stream' });
    r.end(e ? fs.readFileSync(path.join(ROOT, '404.html')) : d);
  });
});

/* Stand-ins for the Supabase and map libraries, which are not downloaded in tests. */
const STUB = `
  window.supabase = { createClient: () => ({ auth: { getSession: async () => ({ data: { session: null } }), onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }) },
    from: () => new Proxy(function () {}, { get: (t, k, r) => k === 'then' ? (ok) => ok({ data: [], error: null }) : () => r }) }) };
  (() => { const chain = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === 'then' ? undefined : chain(), apply: () => chain(), construct: () => chain() });
    window.L = chain(); window.maplibregl = chain(); })();`;

/* run(async ({ test, open, base }) => [promises]) prints failures and exits. */
module.exports = function run(name, make) {
  server.listen(0, async () => {
    const base = `http://localhost:${server.address().port}`;
    const browser = await chromium.launch();
    let failed = 0, passed = 0;
    /* opts: js:false turns JavaScript off; routes: { 'part of address': (route) => … }; before(page) runs before loading */
    async function open(url, width, fn, opts = {}) {
      const ctx = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block', javaScriptEnabled: opts.js !== false });
      ctx.setDefaultTimeout(6000);
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.route((u) => !u.href.startsWith(base), (r) => {
        const k = Object.keys(opts.routes || {}).find((x) => r.request().url().includes(x));
        return k ? opts.routes[k](r) : r.abort();
      });
      if (opts.js !== false) await page.addInitScript(STUB);
      if (opts.before) await opts.before(page);
      try {
        await page.goto(`${base}/${url}`, { waitUntil: 'load' });
        await fn(page);
        if (errors.length) throw new Error(`page error: ${errors[0]}`);
      } finally { await ctx.close(); }
    }
    async function test(what, fn) {
      try { await fn(); passed++; } catch (e) { failed++; console.log(`FAIL ${what}: ${e.message.split('\n').slice(0, 4).join(' ')}`); }
    }
    await Promise.all(make({ test, open, base }));
    await browser.close(); server.close();
    console.log(failed ? `${failed} failed, ${passed} passed` : `OK: ${passed} ${name} checks`);
    process.exit(failed ? 1 : 0);
  });
};
module.exports.STUB = STUB;
