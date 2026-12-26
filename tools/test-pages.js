/* Checks the pages that replaced the long homepage, in a real browser:
   old addresses, the block price picker, free lesson times, the ready check.
   node tools/test-pages.js */
'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const ROOT = path.join(__dirname, '..');

const OLD = {
  prices: 'prices.html', booking: 'book.html', availability: 'book.html', fleet: 'driving-lessons.html#cars',
  coverage: 'driving-lessons.html#areas', about: 'instructors.html', reviews: 'reviews.html', passes: 'reviews.html#passes',
  faq: 'questions.html', contact: 'questions.html#contact', youtube: 'routes.html', blog: 'blog.html',
  'theory-quiz-promo': 'theory-quiz.html', ready: 'ready-check.html', play: 'ready-check.html#play',
  journey: 'driving-lessons.html#steps', car: 'ready-check.html#examiner',
};
const STRIPE = {
  5: 'https://buy.stripe.com/7sY5kEfi24MZ7YCfx5bII08', 10: 'https://buy.stripe.com/dRm5kEfi23IVa6KacLbII04',
  15: 'https://buy.stripe.com/bJe5kE4DogvHbaOdoXbII05', 20: 'https://buy.stripe.com/4gMcN62vg4MZ7YCet1bII06',
};
const day = (n, h) => { const d = new Date(Date.now() + n * 864e5); d.setUTCHours(h, 0, 0, 0); return d.toISOString(); };
const slot = (n, h, len) => ({ date: day(n, h).slice(0, 10), start: day(n, h), end: new Date(+new Date(day(n, h)) + len * 36e5).toISOString() });
const FEED = 'workers.dev', json = (o) => (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(o) });
const LIVE = { generated: new Date().toISOString(), user: 'd4driving', slots: [slot(5, 10, 1)], options: [
  { minutes: 60, label: '1 hour', slug: '1hr-driving', slots: [slot(5, 10, 1), slot(12, 12, 1)] },
  { minutes: 120, label: '2 hours', slug: '2hr-driving', slots: [slot(7, 9, 4)] }] };

require('./browser')('page', ({ test, open, base }) => [
  ...Object.entries(OLD).map(([hash, to]) => test(`old address /#${hash}`, () => open(`#${hash}`, 1280, async (p) => {
    await p.waitForURL(`${base}/${to}`);
    if (to.includes('#')) assert(await p.locator(`#${to.split('#')[1]}`).count() === 1, 'no such section');
  }))),
  test('any other # stays on the homepage', () => open('#start', 1280, async (p) => assert.strictEqual(p.url(), `${base}/#start`))),
  test('old Wix folders and the 404 page go straight to the new pages', async () => {
    const files = ['about', 'book-online', 'contact', 'faq', 'lessons', 'plans-pricing', 'testimonials', 'news/check-my-you-tube-channel-!',
      ...fs.readdirSync(path.join(ROOT, 'service-page')).map((d) => `service-page/${d}`)].map((d) => `${d}/index.html`);
    for (const f of [...files, '404.html']) assert(!/(co\.uk|')\/#/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')), `${f} still points at a homepage section`);
  }),

  test('areas: regular lessons and postcode button first, then the five test centres', () => open('driving-lessons.html#areas', 390, async (p) => {
    const t = (await p.locator('#areas').innerText()).replace(/\s+/g, ' ');
    const at = (x) => { const i = t.indexOf(x); assert(i >= 0, `missing: ${x}`); return i; };
    const order = ['Areas we cover', 'Peterborough and surrounding areas', 'Check your postcode', 'Test centres covered', 'Grantham', 'Kettering', 'Boston', 'King\u2019s Lynn', '450+ local passes'].map(at);
    assert.deepStrictEqual(order, [...order].sort((a, b) => a - b), t);
    assert(/test days and 4-hour test preparation/.test(t), t);
    assert(!/Hampton Vale|Whittlesey|Yaxley/.test(t), 'regular lessons should name no villages');
    assert.strictEqual(await p.getByRole('link', { name: 'Check your postcode' }).getAttribute('href'), '/book-assessment.html');
  })),
  test('regular lessons only in and around Peterborough; King\u2019s Lynn is coming soon', async () => {
    const text = async (page, sel) => open(page, 390, async (p) => { seen = (await p.locator(sel).first().textContent()).replace(/\s+/g, ' '); });
    let seen = '';
    for (const [page, sel] of [['prices.html', 'main'], ['driving-lessons.html', '#test-preparation'], ['driving-lessons.html', '#areas'], ['index.html', '[data-answer=test]'], ['book.html', 'main'], ['routes.html', 'main .tint >> nth=-1'], ['questions.html', 'main']]) {
      await text(page, sel); assert(/King\u2019s Lynn[^.]{0,20}coming soon/i.test(seen), `${page} ${sel}: ${seen.slice(0, 300)}`);
    }
    await text('starter-pack.html', 'main'); assert(/lesson, manual or automatic, in Peterborough and surrounding areas\./.test(seen)); assert(!/Grantham|Kettering|Boston/.test(seen));
    await text('book.html', 'main'); assert(/Regular lessons in Peterborough and surrounding areas\./.test(seen));
    await text('questions.html', 'main'); assert(/regular lessons in Peterborough and surrounding areas\./.test(seen)); assert(!/Whittlesey/.test(seen));
  }),
  test('local passes read 450+ everywhere, with the same four areas', () => {
    for (const f of ['index.html', 'driving-lessons.html']) {
      const h = fs.readFileSync(path.join(ROOT, f), 'utf8');
      const rows = [...h.match(/<h2>450\+ local passes<\/h2><dl>[\s\S]*?<\/dl>/)[0].matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/g)].map((m) => `${m[1]} ${m[2]}`);
      assert.deepStrictEqual(rows, ['Hamptons 142+', 'Werrington 131+', 'The Ortons 83+', 'Stanground 74+'], f);
    }
    for (const f of fs.readdirSync(ROOT).filter((x) => x.endsWith('.html'))) assert(!/4[34]0(\+|<span>\+)/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')), `${f} has an old passes count`);
  }),

  // Prices
  ...Object.entries(STRIPE).map(([h, link]) => test(`${h}-hour block opens its own payment page`, () => open('prices.html', 1280, async (p) => {
    await p.locator(`.seg label:has(input[value="${h}"])`).click();
    assert.strictEqual(await p.locator('#calc-book').getAttribute('href'), link);
    assert((await p.locator('#calc-book').innerText()).includes(`${h}-hour block`));
    assert.strictEqual(await p.locator('#calc-hours').inputValue(), h);
  }))),
  test('23 hours is priced as a mix and leads to booking', () => open('prices.html', 390, async (p) => {
    await p.locator('#calc-hours').fill('23');
    assert.strictEqual(await p.locator('#calc-total').innerText(), '£860');
    assert.strictEqual(await p.locator('#calc-mix').innerText(), '1 × 20-hour block + 2 × 1.5-hour lessons');
    assert.strictEqual(await p.locator('#calc-book').getAttribute('href'), '/book.html');
    assert.strictEqual(await p.locator('.seg input:checked').count(), 0);
  })),
  test('without JavaScript every block can still be bought', () => open('prices.html', 390, async (p) => {
    for (const link of Object.values(STRIPE)) assert(await p.locator(`.block-card a[href="${link}"]`).isVisible());
  }, { js: false })),

  // Free lesson times
  test('free times come from the live calendar', () => open('book.html', 390, async (p) => {
    await p.locator('.avail-book').first().waitFor();
    assert.strictEqual(await p.locator('.avail-book').count(), 2);
    assert(/^https:\/\/cal\.com\/d4driving\/1hr-driving\?month=.*&slot=/.test(await p.locator('.avail-book').first().getAttribute('href')));
    await p.locator('.avail-dur', { hasText: '2 hours' }).click();
    const a = await p.locator('.avail-book').first().getAttribute('href');
    assert(a.includes('/2hr-driving?') && !a.includes('slot='), `a range should open that day, got ${a}`);
    assert.strictEqual(await p.locator('.avail-stale').count(), 0);
  }, { routes: { [FEED]: json(LIVE) } })),
  test('if the live calendar is down, old times say they are old', () => open('book.html', 390, async (p) => {
    await p.locator('.avail-stale').waitFor();
    assert(await p.locator('.avail-book').count() > 0);
  }, { before: (p) => p.route('**/availability.json*', json({ generated: new Date(Date.now() - 6 * 36e5).toISOString(), slots: [slot(5, 10, 1)] })) })),
  test('no free times: the waiting list is offered', () => open('book.html', 390, async (p) => {
    await p.locator('.avail-empty a[href="/waiting-list.html"]').waitFor();
  }, { routes: { [FEED]: json({ generated: new Date().toISOString(), slots: [], options: [] }) } })),

  // Ready check
  test('ready check gives an answer and can start again', () => open('ready-check.html', 390, async (p) => {
    for (let i = 0; i < 6; i++) await p.locator('#ready-quiz .quiz-opt').nth(2).click();
    assert.strictEqual(await p.locator('#ready-quiz h3').innerText(), 'You sound nearly test-ready.');
    assert.strictEqual(await p.locator('#ready-quiz a').getAttribute('href'), '/book-assessment.html');
    await p.locator('#ready-quiz [data-restart]').click();
    assert.strictEqual(await p.locator('#ready-quiz .quiz-progress').innerText(), 'Question 1 of 6');
  })),
  test('theory questions keep score', () => open('ready-check.html', 1280, async (p) => {
    for (let i = 0; i < 8; i++) { await p.locator('#theory-game .quiz-opt').nth(1).click(); await p.locator('#theory-game .btn').click(); }
    assert.strictEqual(await p.locator('#theory-game h3').innerText(), 'You scored 5 out of 8');
    assert.strictEqual(await p.locator('#theory-game a').getAttribute('href'), '/theory-quiz.html');
  })),
  test('road signs can all be matched', () => open('ready-check.html', 1280, async (p) => {
    for (const k of ['stop', 'giveway', 'noentry', 'limit30', 'roundabout', 'national']) for (const i of [0, 1]) await p.locator(`.mem-card[data-k="${k}"]`).nth(i).click();
    assert(/^All six matched in 6 moves/.test(await p.locator('#memory-game .play-msg').innerText()));
  })),
]);
