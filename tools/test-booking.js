/* Browser tests for the booking journey: book-assessment.html, waiting-list.html and
   stuart-janiak.html. Every request is answered here: nothing is booked, sent or paid.
   Run: node tools/test-booking.js */
'use strict';
const assert = require('assert');
const PC = 'PE1 1HF';
const slot = (d, h) => ({ start: `2027-01-${d}T${h}:00:00Z`, date: `2027-01-${d}` });
const DAY = ['08', '09', '10', '11', '12', '13', '14', '15'].map((h) => slot(12, h));
const json = (body, status = 200) => (r) => r.fulfill({ status, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, contentType: 'application/json', body: JSON.stringify(body) });
const diary = (slots) => ({ 'assessment-availability': json({ covered: true, slots }) });
const shown = async (p) => (await p.locator('[id^="step-"]:visible').evaluateAll((x) => x.map((e) => e.id))).join();

require('./browser')('booking', ({ test, open }) => {
  async function choose(p, car) {
    await p.fill('#postcode', PC); await p.click('#postcode-go');
    await p.locator('#step-car').waitFor();
    await p.check(`[name=car][value=${car}]`); // waits until the page has stopped scrolling
    await p.click('#step-car [type=submit]');
  }
  async function toDetails(p) { await choose(p, 'manual'); await p.locator('.time').first().click(); await p.locator('#step-details').waitFor(); }
  async function toPay(p) {
    await toDetails(p);
    await p.fill('#name', 'Test Learner'); await p.fill('#email', 'a@example.com'); await p.fill('#phone', '07000000000'); await p.fill('#pickup', '1 Test Road');
    await p.check('#terms'); await p.click('#step-details [type=submit]'); await p.locator('#step-pay').waitFor();
  }
  const book = (name, routes, fn, width = 390) => test(name, () => open('book-assessment.html', width, fn, { routes }));

  // Payment return: the page asks every 2 seconds for up to 30, so its clock is hurried here.
  const back = (name, status, expected) => test(`back from payment, ${name}`, () => open('book-assessment.html?session_id=cs_test', 390, async (p) => {
    await p.locator(`#step-${expected}`).waitFor();
    assert.strictEqual(await shown(p), `step-${expected}`);
    if (expected === 'done') assert.strictEqual(await p.locator('#done-when').innerText(), 'Tuesday 12 January at 10:00');
  }, {
    routes: { 'assessment-availability': json({ status, start: '2027-01-12T10:00:00Z' }) },
    before: (p) => p.addInitScript(() => { const t = window.setTimeout; window.setTimeout = (f, ms, ...a) => t(f, ms === 2000 ? 5 : ms, ...a); }),
  }));

  return [
    book('full diary, automatic: waiting list, told why, answers kept', diary([]), async (p) => {
      await choose(p, 'automatic'); await p.waitForURL(/waiting-list\.html\?from=full/);
      assert(await p.locator('#full-note').isVisible());
      assert.strictEqual(await p.inputValue('#wl-area'), PC);
      assert(await p.isChecked('[name=transmission][value=automatic]'));
      assert(!/pe1/i.test(p.url()), 'postcode in the address');
    }),
    book('full diary, manual: Stuart, told why, can still wait for Robert', diary([]), async (p) => {
      await choose(p, 'manual'); await p.waitForURL(/stuart-janiak\.html\?from=full/);
      assert(await p.locator('#full-note').isVisible());
      await p.click('#full-note a'); await p.waitForURL(/waiting-list/);
      assert(await p.isChecked('[name=transmission][value=manual]'));
    }),
    ...['manual', 'automatic'].map((car) => book(`free times, ${car}: times are offered`, diary(DAY), async (p) => {
      await choose(p, car); await p.locator('.time').first().waitFor();
      assert.strictEqual(await p.locator('.time').count(), 6);
      await p.click('.more'); assert.strictEqual(await p.locator('.time').count(), 8);
      assert.strictEqual(await p.locator('#progress [aria-current=step]').innerText(), 'Time');
    })),
    ...['waiting-list', 'stuart-janiak'].map((f) => test(`${f}: a normal visit has no full-diary note`, () => open(`${f}.html`, 390, async (p) => {
      assert(!(await p.locator('#full-note').isVisible()));
      if (f === 'waiting-list') assert.strictEqual(await p.inputValue('#wl-area'), '');
    }))),
    book('details: empty fields are named and the first gets the focus', diary(DAY), async (p) => {
      await toDetails(p); await p.click('#step-details [type=submit]');
      for (const f of ['name', 'email', 'phone', 'pickup', 'terms']) assert(await p.locator(`#${f}-err`).isVisible(), f);
      assert.strictEqual(await p.evaluate(() => document.activeElement.id), 'name');
    }),
    test('payment: sends exactly what was entered', () => {
      let sent;
      return open('book-assessment.html', 390, async (p) => {
        await toPay(p);
        assert.strictEqual(await p.locator('#sum-when').innerText(), 'Tuesday 12 January at 08:00');
        await p.click('#pay-go'); await p.locator('#step-contact').waitFor();
        assert.deepStrictEqual(sent, { start: '2027-01-12T08:00:00Z', name: 'Test Learner', email: 'a@example.com', phone: '07000000000', transmission: 'manual', postcode: PC, pickup: '1 Test Road', termsAccepted: true });
      }, { routes: { ...diary(DAY), 'assessment-checkout': (r) => { if (r.request().method() === 'POST') sent = r.request().postDataJSON(); return json({ contact: true })(r); } } });
    }),
    book('payment: the time has gone, choose another', { ...diary(DAY), 'assessment-checkout': json({ error: 'slot_taken' }, 409) }, async (p) => {
      await toPay(p); await p.click('#pay-go'); await p.locator('#step-time').waitFor();
      assert(/just gone/.test(await p.locator('#time-status').innerText()));
    }),
    book('payment: the page cannot start, not charged', { ...diary(DAY), 'assessment-checkout': json({ error: 'checkout_unavailable' }, 503) }, async (p) => {
      await toPay(p); await p.click('#pay-go'); await p.waitForFunction(() => document.getElementById('pay-status').textContent);
      assert(/haven't been charged/.test(await p.locator('#pay-status').innerText()));
      assert(await p.locator('#pay-go').isEnabled());
    }),
    back('confirmed', 'paid', 'done'),
    back('time taken and refunded', 'refunded', 'refunded'),
    back('refund failed', 'refund_failed', 'refund-pending'),
    back('refund still going', 'refunding', 'refund-pending'),
    back('still pending', 'open', 'pending'),
    test('payment cancelled: says so', () => open('book-assessment.html?cancelled=1', 390, async (p) => {
      assert(/cancelled, and you haven't been charged/.test(await p.locator('#postcode-status').innerText()));
    })),
    test('waiting list: empty form names every problem, sends nothing', () => {
      let calls = 0;
      return open('waiting-list.html', 390, async (p) => {
        await p.click('#wl-submit');
        for (const f of ['name', 'phone', 'area', 'transmission', 'times', 'experience', 'consent']) assert(await p.locator(`#wl-${f}-err`).isVisible(), f);
        assert.strictEqual(await p.evaluate(() => document.activeElement.id), 'wl-name');
        assert.strictEqual(calls, 0);
      }, { routes: { 'waitlist-join': (r) => { calls++; return json({ ok: true })(r); } } });
    }),
    test('waiting list: sends the answers and confirms', () => {
      let sent;
      return open('waiting-list.html', 1280, async (p) => {
        await p.fill('#wl-name', 'Test Learner'); await p.fill('#wl-phone', '07000 000000'); await p.fill('#wl-area', 'PE2');
        await p.locator('label:has([value=either])').click(); await p.locator('label:has([value=saturday])').click(); await p.locator('label:has([value=beginner])').click();
        await p.check('#wl-consent'); await p.click('#wl-submit'); await p.locator('#wl-done').waitFor();
        assert(!(await p.locator('#wl-form').isVisible()));
        assert.deepStrictEqual(sent, { name: 'Test Learner', phone: '07000 000000', area: 'PE2', transmission: 'either', times: ['saturday'], experience: 'beginner', test_date: '', message: '', website: '', consent: true });
      }, { routes: { 'waitlist-join': (r) => { if (r.request().method() === 'POST') sent = r.request().postDataJSON(); return json({ ok: true })(r); } } });
    }),
    test('waiting list: the spam trap stays out of sight and reach', () => open('waiting-list.html', 390, async (p) => {
      const b = await p.locator('#wl-website').boundingBox();
      assert(!b || b.x + b.width <= 0 || b.width <= 1, 'spam trap is visible');
    })),
  ];
});
