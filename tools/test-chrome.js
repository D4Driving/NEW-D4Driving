/* Checks the shared menu in a real browser: node tools/test-chrome.js */
'use strict';
const assert = require('assert');
const PAGES = ['terms.html', 'book-assessment.html', 'routes.html', 'nauka-jazdy-peterborough.html', '10-driving-test-day-tips-that-really-help.html', 'theory-quiz.html', 'some/dead/address'];
  const state = (p) => p.evaluate(() => {
    const s = document.getElementById('site-more'), r = s.getBoundingClientRect(), t = document.querySelector('.site-tabs').getBoundingClientRect();
    return { hidden: s.hidden, top: r.top, left: r.left, right: r.right, bottom: r.bottom, tabsTop: t.top, tabsBottom: t.bottom, focus: document.activeElement.textContent.trim(),
      inBody: s.parentElement === document.body, locked: getComputedStyle(document.documentElement).overflowY,
      onTop: s.hidden || s.contains(document.elementFromPoint(100, 300)), inert: document.querySelectorAll('body > [inert]').length };
  });


require('./browser')('menu', ({ test, open }) => PAGES.flatMap((url) => [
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
      // Some pages still grow while they load: scroll until the height has stayed the same for half a second.
      for (let last = 0, same = 0, i = 0; same < 5 && i < 60; i++) {
        const h = await p.evaluate(() => { window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }); return document.body.scrollHeight; });
        same = h === last ? same + 1 : 0; last = h;
        await p.waitForTimeout(100);
      }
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
    test('without JavaScript the footer still has every link', () => open('terms.html', 390, async (p) => {
      assert(await p.locator('.site-foot a').count() > 25);
      assert(await p.locator('.site-foot a[href="/prices.html"]').isVisible());
    }, { js: false })),
  ]));
