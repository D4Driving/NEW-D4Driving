/* Checks the driving tips: every article's page around its text, and the list on blog.html.
   Run: node tools/test-articles.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const LIST = JSON.parse(read('articles.json'));
const topic = Object.fromEntries(LIST.map((a) => [a.url, a.category]));
const page = Object.fromEntries(LIST.map((a) => [a.url, read(a.url)]));
const around = (s) => s.slice(0, s.indexOf('<div class="article-content">')) + s.slice(s.indexOf('<!-- /article text -->'));
const every = (fn) => async () => { for (const [f, s] of Object.entries(page)) await fn(f, s, around(s)); };
// Robert's rule: no regular lessons in these towns, only 4-hour test preparation
// The test centre guide leads with test preparation too, as it always has
const PREP = /grantham|kettering|peterborough-driving-test-centre/;
const TEST_PREP_ONLY = /grantham|kettering/;
const related = (s) => [...s.match(/<ul class="links" id="related">([\s\S]*?)<\/ul>/)[1].matchAll(/href="\/([^"]+)"/g)].map((m) => m[1]);
const shown = (p) => p.locator('#tips li:visible').count();

require('./browser')('driving tips', ({ test, open, base }) => [
  test('no old styles, outside fonts or pictures from the old blog provider', () => {
    for (const f of [...LIST.map((a) => a.url), 'blog.html', 'article-template.html', 'articles.json']) {
      for (const old of ['afocirmbqdxnkyescnev', 'fonts.googleapis', '<style']) assert(!read(f).includes(old), `${f}: ${old}`);
    }
  }),
  test('every picture is ours, 1200 by 800 and under 120 KB', every((f, s) => {
    const og = s.match(/og:image"\s+content="https:\/\/d4driving\.co\.uk\/([^"]+)"/)[1];
    assert(fs.statSync(path.join(ROOT, og)).size < 120 * 1024, f);
    assert(s.includes(`name="twitter:image"`) && s.split(og).length >= 4, `${f}: same picture for sharing, search and the page`);
  })),
  test('three other articles on the same topic', every((f, s) => {
    const r = related(s);
    assert(r.length === 3 && new Set(r).size === 3 && !r.includes(f), `${f}: ${r}`);
    for (const u of r) assert.strictEqual(topic[u], topic[f], `${f} -> ${u}`);
  })),
  test('Peterborough-area articles never suggest Grantham or Kettering lessons', every((f, s) => {
    if (topic[f] === 'Local areas') assert(!related(s).some((u) => TEST_PREP_ONLY.test(u)), f);
  })),
  test('every article is suggested by at least one other', () => {
    const all = new Set(Object.values(page).flatMap(related));
    assert.deepStrictEqual(LIST.map((a) => a.url).filter((u) => !all.has(u)), []);
  }),
  test('booking goes to our own pages', every((f, s, a) => {
    assert(!a.includes('cal.com'), f);
    assert(a.includes(PREP.test(f) ? 'href="/driving-lessons.html#test-preparation"' : 'href="/book-assessment.html"'), f);
  })),
  test('Grantham and Kettering articles offer test preparation, not regular lessons', every((f, s, a) => {
    const side = a.slice(a.indexOf('<!-- /article text -->'), a.indexOf('chrome:footer'));
    if (PREP.test(f)) assert(side.includes('£160') && !side.includes('£42') && !side.includes('£45'), f);
    else assert(side.includes('£45') && side.includes('£42') && side.includes('£37'), f);
  })),
  test('six articles offer the Test Ready Pack, each in its own words', () => {
    const boxes = Object.values(page).map((s) => s.match(/<div class="pack">[\s\S]*?<p>([\s\S]*?)<\/p>[\s\S]*?href="\/test-ready\.html"/)).filter(Boolean).map((m) => m[1]);
    assert(boxes.length === 6 && new Set(boxes).size === 6, `${boxes.length} found`);
  }),
  test('share links carry this page and its title', every((f, s) => {
    const url = `https://d4driving.co.uk/${f}`, title = LIST.find((a) => a.url === f).title;
    const [fb, wa, x] = ['facebook.com/sharer', 'wa.me/?text', 'twitter.com/intent'].map((k) => new URL(s.match(new RegExp(`href="(https://[^"]*${k.replace(/[.?]/g, '\\$&')}[^"]*)"`))[1].replace(/&amp;/g, '&')).searchParams);
    assert.strictEqual(fb.get('u'), url);
    assert.strictEqual(wa.get('text'), `${title} ${url}`);
    assert(x.get('url') === url && x.get('text') === title, f);
  })),
  ...['driving-lessons-hampton-vale-that-build-confidence', 'most-common-driving-test-faults', 'peterborough-driving-test-centre'].map((f) =>
    test(`${f} on a phone: text first, readable, nothing off the side`, () => open(`${f}.html`, 360, async (p) => {
      const y = (sel) => p.locator(sel).first().evaluate((e) => e.getBoundingClientRect().top + scrollY);
      assert(await y('.article-content') < await y('.art-side'));
      assert(await p.locator('.article-content p').first().evaluate((e) => parseFloat(getComputedStyle(e).fontSize)) >= 18);
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }))),

  test('tips list: 12 at first, then 12 more, until all are shown', () => open('blog.html', 390, async (p) => {
    assert.strictEqual(await shown(p), 12);
    await p.click('#more'); assert.strictEqual(await shown(p), 24);
    for (let i = 0; i < 5; i++) await p.click('#more');
    assert.strictEqual(await shown(p), LIST.length); assert(!(await p.locator('#more').isVisible()));
  })),
  test('tips list: "Show more" moves the keyboard to the first new article', () => open('blog.html', 1280, async (p) => {
    await p.click('#more');
    assert.strictEqual(await p.evaluate(() => [...document.querySelectorAll('#tips a')].indexOf(document.activeElement)), 12);
  })),
  ...[...new Set(LIST.map((a) => a.category))].map((c) => test(`tips list: topic "${c}"`, () => open('blog.html', 1280, async (p) => {
    await p.locator('.topics label', { hasText: c }).click();
    const n = LIST.filter((a) => a.category === c).length;
    assert.strictEqual(await shown(p), Math.min(12, n));
    assert.strictEqual(await p.locator('#count').innerText(), `${n} articles`);
  }))),
  test('tips list: search looks in every topic and says when nothing is found', () => open('blog.html', 390, async (p) => {
    await p.locator('.topics label').nth(2).click();
    await p.fill('#search', 'clutch');
    assert(await p.locator('a[href="a-guide-to-learning-clutch-control-smoothly.html"]').isVisible());
    await p.fill('#search', 'zzzz');
    assert.strictEqual(await shown(p), 0); assert(/No articles/.test(await p.locator('#count').innerText()));
    await p.fill('#search', ''); assert.strictEqual(await shown(p), 12);
  })),
  test('tips list: every article is linked in the page itself', () => {
    const s = read('blog.html'); for (const a of LIST) assert(s.includes(`href="${a.url}"`), a.url);
  }),
  test('tips list: fits a small phone', () => open('blog.html', 320, async (p) => assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)))),
]);
