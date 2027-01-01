/* Checks the homepage in a real browser: the "When can you start?" box, how it
   hands over to the booking page, and what it says about Robert's diary.
   node tools/test-home.js */
'use strict';
const assert = require('assert');
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
const FN = 'assessment-availability';
const diary = (body, status = 200, log) => ({ [FN]: (r) => { if (log) log.push(r.request().url()); return r.fulfill({ status, contentType: 'application/json', headers: cors, body: JSON.stringify(body) }); } });
const SLOTS = { covered: true, slots: [{ start: '2027-01-12T10:00:00.000Z', end: '2027-01-12T11:30:00.000Z', date: '2027-01-12' }] };
const FULL = { covered: true, slots: [] };
const fill = async (p, car, pc) => { await p.locator(`#start label:has(input[value="${car}"])`).click(); await p.locator('#start-postcode').fill(pc); await p.locator('#start button[type=submit]').click(); };
const said = (p, what) => p.locator(`[data-diary="${what}"]`);
const stored = (p, k) => p.evaluate((x) => sessionStorage.getItem(x), k);

require('./browser')('homepage', ({ test, open, base }) => [
  test('postcode and car carry over and the check runs by itself', () => open('', 390, async (p) => {
    const seen = []; p.on('framenavigated', (f) => seen.push(f.url()));
    await fill(p, 'automatic', 'PE2 8AA');
    await p.locator('#step-time').waitFor();
    assert.strictEqual(await p.locator('#postcode').inputValue(), 'PE2 8AA');
    assert(await p.locator('#step-car input[value="automatic"]').isChecked());
    assert.strictEqual(await p.locator('#days .time').count(), 1);
    assert(seen.length && !seen.some((u) => /PE2|8AA/i.test(u)), 'the postcode is in the address');
    assert.strictEqual(await stored(p, 'd4-start'), null);
  }, { routes: diary(SLOTS) })),
  test('after going back, the car can be changed', () => open('', 1280, async (p) => {
    await fill(p, 'manual', 'PE1 1HF');
    await p.locator('#step-time .back').click();
    assert(await p.locator('#step-car').isVisible());
  }, { routes: diary(SLOTS) })),
  test('an empty postcode is asked for', () => open('', 390, async (p) => {
    await p.locator('#start button[type=submit]').click();
    assert(await p.getByText('Please enter your postcode.').isVisible());
    assert(await p.locator('#start-postcode').evaluate((x) => x === document.activeElement && x.getAttribute('aria-invalid') === 'true'));
    assert.strictEqual(new URL(p.url()).pathname, '/');
  }, { routes: diary(SLOTS) })),
  test('outside the area: the existing message', () => open('', 390, async (p) => {
    await fill(p, 'manual', 'CB1 1AA'); await p.locator('#step-outside').waitFor();
  }, { routes: diary({ covered: false }) })),
  test('full diary, manual: Stuart', () => open('', 1280, async (p) => {
    await fill(p, 'manual', 'PE1 1HF'); await p.waitForURL(`${base}/stuart-janiak.html?from=full`);
  }, { routes: diary(FULL) })),
  test('full diary, automatic: waiting list with the answers kept', () => open('', 1280, async (p) => {
    await fill(p, 'automatic', 'PE1 1HF'); await p.waitForURL(`${base}/waiting-list.html?from=full#wl-form`);
    await p.locator('#full-note').waitFor();
  }, { routes: diary(FULL) })),
  test('the diary cannot be read: the booking page says so', () => open('', 390, async (p) => {
    await fill(p, 'manual', 'PE1 1HF'); await p.locator('#postcode-status:not(:empty)').waitFor();
    assert(await p.locator('#step-postcode').isVisible());
  }, { routes: diary({ error: 'diary_unavailable' }, 503) })),
  test('a normal visit to the booking page starts empty', () => {
    const log = [];
    return open('book-assessment.html', 390, async (p) => {
      assert(await p.locator('#step-postcode').isVisible());
      assert.strictEqual(await p.locator('#postcode').inputValue(), ''); assert.strictEqual(log.length, 0);
    }, { routes: diary(SLOTS, 200, log) });
  }),

  test('free times: the next one is named', () => open('', 1280, async (p) => {
    await said(p, 'open').first().waitFor();
    assert((await said(p, 'open').first().innerText()).includes('Next free time: Tue 12 January'));
    assert.strictEqual(await said(p, 'full').first().isVisible(), false);
  }, { routes: diary(SLOTS) })),
  test('full: says so and offers the waiting list', () => open('', 1280, async (p) => {
    await said(p, 'full').first().waitFor();
    assert(/full for the next 45 days/i.test(await p.locator('.who [data-diary="full"]').innerText()));
    assert(await p.locator('.who [data-diary="full"] a[href*="waiting-list.html"]').isVisible());
    assert.strictEqual(await said(p, 'open').first().isVisible(), false);
  }, { routes: diary(FULL) })),
  ...[['an error', diary({ error: 'x' }, 503)], ['no answer', {}]].map(([n, routes]) => test(`${n}: no claim about the diary`, () => open('', 1280, async (p) => {
    await p.waitForTimeout(1500);
    for (const s of ['open', 'full']) assert.strictEqual(await said(p, s).first().isVisible(), false);
  }, { routes }))),
  test('the diary is asked once in 10 minutes', () => {
    const log = [];
    return open('', 1280, async (p) => {
      await said(p, 'open').first().waitFor(); await p.reload(); await said(p, 'open').first().waitFor();
      assert.strictEqual(log.length, 1); assert(log[0].includes('PE1'));
      await p.evaluate(() => { const d = JSON.parse(sessionStorage.getItem('d4-diary')); d.at -= 11 * 60e3; sessionStorage.setItem('d4-diary', JSON.stringify(d)); });
      await p.reload(); await said(p, 'open').first().waitFor();
      assert.strictEqual(log.length, 2);
    }, { routes: diary(SLOTS, 200, log) });
  }),

  test('roundabout: each exit shows its own answer', () => open('', 390, async (p) => {
    const ex = p.locator('[data-exit]');
    assert.strictEqual(await ex.count(), 3);
    for (let i = 0; i < 3; i++) {
      await ex.nth(i).click();
      assert.strictEqual(await p.locator('[data-exit][aria-pressed="true"]').count(), 1);
      assert.strictEqual(await p.locator('[data-answer]:visible').count(), 1);
      assert.strictEqual(await p.locator('[data-answer]:visible').getAttribute('data-answer'), await ex.nth(i).getAttribute('data-exit'));
    }
  })),
  ...[1280, 820, 390].map((w) => test(`road at ${w}: signs light in order, the car backs up, the L-plates come off`, () => open('', w, async (p) => {
    const lit = () => p.locator('.stop.lit').count();
    const to = async (i, n) => {
      await p.evaluate((k) => { const r = document.querySelectorAll('.stop .sign')[k].getBoundingClientRect(); scrollTo({ top: scrollY + r.top + r.height / 2 - innerHeight * .5, behavior: 'instant' }); }, i);
      await p.waitForFunction((k) => document.querySelectorAll('.stop.lit').length === k, n);
    };
    assert.strictEqual(await lit(), 0);
    for (let i = 0; i < 5; i++) await to(i, i + 1);
    await p.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await p.locator('.road.passed').waitFor();
    await to(1, 2);
    assert.strictEqual(await p.locator('.road.passed').count(), 0);
    const hit = await p.evaluate(() => {
      const path = document.querySelector('.rd-base'), box = document.querySelector('.road').getBoundingClientRect(), half = parseFloat(path.style.strokeWidth) / 2, n = path.getTotalLength();
      const signs = [...document.querySelectorAll('.stop .sign, .mile')].map((s) => s.getBoundingClientRect());
      for (let l = 0; l <= n; l += 5) { const q = path.getPointAtLength(l), x = q.x + box.left, y = q.y + box.top; if (signs.some((r) => x + half > r.left && x - half < r.right && y > r.top && y < r.bottom)) return Math.round(l); }
      return null;
    });
    assert.strictEqual(hit, null, 'the road runs under a sign');
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'the page scrolls sideways');
  }))),
  test('road: the car keeps left', () => open('', 1280, async (p) => {
    const [x, mid] = await p.evaluate(() => [new DOMMatrix(getComputedStyle(document.querySelector('.rd-car')).transform).e || document.querySelector('.rd-car').transform.baseVal.consolidate().matrix.e, document.querySelector('.rd-base').getPointAtLength(36).x]);
    assert(x > mid, 'heading down the page, the left of the road is on the right of the screen');
  })),
  test('road with reduced motion: finished at once', () => open('', 390, async (p) => {
    await p.locator('.road.passed').waitFor(); assert.strictEqual(await p.locator('.stop.lit').count(), 5);
  }, { before: (p) => p.emulateMedia({ reducedMotion: 'reduce' }) })),
  test('road after turning the phone: redrawn to fit', () => open('', 390, async (p) => {
    await p.setViewportSize({ width: 1000, height: 600 });
    await p.waitForFunction(() => { const b = document.querySelector('.rd').viewBox.baseVal, r = document.querySelector('.road').getBoundingClientRect(); return Math.abs(b.width - r.width) < 1 && Math.abs(b.height - r.height) < 1; });
  })),
  test('road without JavaScript: five signs, no drawing', () => open('', 390, async (p) => {
    assert.strictEqual(await p.locator('.stop .sign:visible').count(), 5); assert(!await p.locator('.rd').isVisible());
  }, { js: false })),
  test('films play on the page', () => open('', 390, async (p) => {
    await p.locator('.film').first().click(); await p.locator('.films iframe').waitFor();
  }, { routes: { 'youtube-nocookie': (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '' }) } })),
  test('without JavaScript: booking, prices, phone and all three answers', () => open('', 390, async (p) => {
    assert(await p.locator('#start a[href*="book-assessment.html"]').isVisible());
    assert.strictEqual(await p.locator('[data-answer]:visible').count(), 3);
    for (const t of ['£42', '£60', '£80']) assert(await p.locator('.board').getByText(t, { exact: true }).isVisible());
    assert(await p.locator('a[href="tel:07872347686"]:visible').count());
  }, { js: false })),
]);
