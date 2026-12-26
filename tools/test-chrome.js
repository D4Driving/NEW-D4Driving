/* Checks the shared menu in a real browser: node tools/test-chrome.js
   Needs playwright. Every outside address is blocked. */
'use strict';
const fs = require('fs');
const http = require('http');
const path = require('path');
const assert = require('assert');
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
let failed = 0, passed = 0;

server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  const PAGES = ['terms.html', 'book-assessment.html', 'routes.html', 'nauka-jazdy-peterborough.html', '10-driving-test-day-tips-that-really-help.html', 'theory-quiz.html', 'some/dead/address'];
  async function open(url, width, fn) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block' });
    ctx.setDefaultTimeout(6000);
    const page = await ctx.newPage();
    await page.route((u) => !u.href.startsWith(base), (r) => r.abort());
    await page.goto(`${base}/${url}`, { waitUntil: 'load' });
    try { await fn(page); } finally { await ctx.close(); }
  }
  async function test(name, fn) {
    try { await fn(); passed++; } catch (e) { failed++; console.log(`FAIL ${name}: ${e.message.split('\n').slice(0, 3).join(' ')}`); }
  }
  const state = (p) => p.evaluate(() => {
    const s = document.getElementById('site-more'), r = s.getBoundingClientRect(), t = document.querySelector('.site-tabs').getBoundingClientRect();
    return { hidden: s.hidden, top: r.top, left: r.left, right: r.right, bottom: r.bottom, tabsTop: t.top, tabsBottom: t.bottom, focus: document.activeElement.textContent.trim(),
      inBody: s.parentElement === document.body, locked: getComputedStyle(document.documentElement).overflowY,
      onTop: s.hidden || s.contains(document.elementFromPoint(100, 300)), inert: document.querySelectorAll('body > [inert]').length };
  });

  await Promise.all(PAGES.flatMap((url) => [
    test(`${url}: phone menu covers the screen halfway down the page`, () => open(url, 390, async (p) => {
      await p.evaluate(() => window.scrollTo({ top: document.body.scrollHeight / 2, behavior: 'instant' }));
      const more = p.locator('.site-tabs [data-menu]');
      await more.click();
      let s = await state(p);
      assert.deepStrictEqual([s.hidden, s.top, s.left, s.right, s.inBody, s.onTop, s.locked], [false, 0, 0, 390, true, true, 'hidden']);
      assert(Math.abs(s.bottom - s.tabsTop) < 1 && s.tabsBottom === 800, 'menu and bar do not fill the screen');
      assert(s.inert > 0, 'the page behind can still be reached');
      await p.keyboard.press('Escape');
      s = await state(p);
      assert.deepStrictEqual([s.hidden, s.inert], [true, 0]);
      assert(/^(More|Więcej)$/.test(s.focus), `focus went to "${s.focus}"`);
      await more.click(); await more.click();
      assert.strictEqual((await state(p)).hidden, true, 'pressing More again does not close it');
      await more.click(); await p.locator('[data-close]').click();
      assert.strictEqual((await state(p)).hidden, true, 'Close does not close it');
    })),
    test(`${url}: the phone bar never hides the end of the footer`, () => open(url, 390, async (p) => {
      // twice, because some pages are still growing while they load
      for (let i = 0; i < 2; i++) { await p.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })); await p.waitForTimeout(150); }
      const gap = await p.evaluate(() => { const a = [...document.querySelectorAll('.site-foot a')].pop(); return document.querySelector('.site-tabs').getBoundingClientRect().top - a.getBoundingClientRect().bottom; });
      assert(gap >= 0, `last footer link is ${-gap}px under the bar`);
    })),
    test(`${url}: wide menu opens one panel at a time and stays in view`, () => open(url, 1280, async (p) => {
      await p.evaluate(() => window.scrollTo({ top: document.body.scrollHeight / 2, behavior: 'instant' }));
      const b = p.locator('.site-nav button');
      await b.nth(0).click(); await b.nth(1).click();
      assert.deepStrictEqual(await b.evaluateAll((x) => x.map((e) => e.getAttribute('aria-expanded'))), ['false', 'true', 'false']);
      const box = await p.locator('#site-free').boundingBox();
      assert(box.y > 0 && box.y < 200, `panel at ${box.y}`);
      const top = await p.locator('.site-top').boundingBox();
      assert.strictEqual(Math.round(top.y), 0, 'top bar does not stay in view');
      await p.keyboard.press('Escape');
      assert.strictEqual(await p.locator('#site-free').isVisible(), false);
    })),
  ]).concat([
    test('current page is marked', () => open('terms.html', 1280, async (p) => {
      assert(await p.locator('.site-foot [aria-current=page]').innerText() === 'Terms');
    })),
    test('on a dead address every menu link and picture still starts at the root', () => open('some/dead/address', 1280, async (p) => {
      const bad = await p.evaluate(() => [...document.querySelectorAll('.site-c a, .site-c img')].map((e) => e.getAttribute('href') || e.getAttribute('src')).filter((h) => !/^(\/|#|https:|tel:|mailto:)/.test(h)));
      assert.deepStrictEqual(bad, []);
      assert(await p.evaluate(() => document.querySelector('.site-logo img').naturalWidth > 0), 'logo missing');
    })),
    test('without JavaScript the footer still has every link', async () => {
      const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } });
      const p = await ctx.newPage();
      await p.route((u) => !u.href.startsWith(base), (r) => r.abort());
      await p.goto(`${base}/terms.html`);
      assert(await p.locator('.site-foot a').count() > 25);
      assert(await p.locator('.site-foot a[href="/prices.html"]').isVisible());
      await ctx.close();
    }),
  ]));
  await browser.close(); server.close();
  console.log(failed ? `${failed} failed, ${passed} passed` : `OK: ${passed} menu checks`);
  process.exit(failed ? 1 : 0);
});
