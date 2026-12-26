/* Browser tests for the quizzes, forms and offers: theory-quiz, manoeuvres-quiz, mock-test,
   terms, christmas and black-friday. Every request is answered here: nothing is sent.
   Run: node tools/test-tools.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
const BANK = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'questions.json'), 'utf8'));
const KEY = Object.fromEntries(BANK.map((q) => [q.question, q.options[q.correct]]));

/* Answers both places a form goes to, and keeps what they were sent. */
function receiver({ email = 200, record = 200 } = {}) {
  const got = {};
  const reply = (name, status) => (r) => {
    if (r.request().method() === 'POST') got[name] = r.request().postData();
    return r.fulfill({ status, headers: CORS, contentType: 'application/json', body: '{"ok":true}' });
  };
  return { got, routes: { 'formspree.io': reply('email', email), 'consent-submit': reply('record', record) } };
}
const field = (body, name) => (body.match(new RegExp(`name="${name}"\\r?\\n\\r?\\n([^\\r\\n]*)`)) || [])[1];
const says = (p, said) => p.on('dialog', (d) => { said.push(d.message()); d.accept(); });

require('./browser')('tools', ({ test, open }) => {
  async function answer(p, right) {
    const q = await p.locator('#qtext').innerText();
    const opts = await p.locator('.opt').evaluateAll((x) => x.map((e) => e.lastElementChild.textContent));
    const good = opts.indexOf(BANK.find((b) => b.question === q && b.options.every((o) => opts.includes(o))).options.find((o) => o === KEY[q]));
    await p.locator('.opt').nth(right ? good : (good + 1) % opts.length).click();
  }
  const fillMock = async (p) => {
    await p.fill('[name=name]', 'Test Learner'); await p.fill('[name=phone]', '07000 000000'); await p.fill('[name=email]', 'a@example.com');
    await p.locator('label[for=auto]').click(); await p.locator('[name=experience]').selectOption({ index: 2 });
    await p.check('#consent'); await p.locator('form [type=submit]').click();
  };
  const fillTerms = async (p) => {
    await p.fill('#student-name', 'Test Learner'); await p.fill('#student-email', 'a@example.com'); await p.check('#agree'); await p.click('#tc-submit');
  };
  const at = (iso) => (p) => p.clock.install({ time: new Date(iso) });
  const buys = (p) => p.locator('#bf-grid a[href*="buy.stripe.com"]').count();

  return [
    test('theory: a full mock test, 45 right, is a pass and is remembered', () => open('theory-quiz.html', 390, async (p) => {
      await p.waitForFunction((n) => document.getElementById('bank-count').textContent === String(n), BANK.length);
      await p.click('#start-mock');
      assert(await p.locator('#timer').isVisible());
      for (let i = 0; i < 50; i++) { await answer(p, i >= 5); await p.click('#next'); }
      assert.strictEqual(await p.locator('#r-title').innerText(), 'Pass: well done!');
      assert.strictEqual(await p.locator('#r-score').innerText(), '45 / 50');
      assert.strictEqual(await p.locator('.ritem:visible').count(), 50);
      await p.click('#r-wrong-only'); assert.strictEqual(await p.locator('.ritem:visible').count(), 5);
      await p.click('#r-home');
      assert(/5 questions/.test(await p.locator('#weak-desc').innerText()));
      assert(/45 \/ 50/.test(await p.locator('#stats').innerText()));
    })),
    test('theory: flag a question, jump back to it, finish early after a warning', () => open('theory-quiz.html', 1280, async (p) => {
      const said = []; says(p, said);
      await p.waitForFunction(() => document.querySelectorAll('#topic-select option').length === 15);
      await p.click('#start-mock'); const first = await p.locator('#qtext').innerText();
      await p.click('#flag'); await p.click('#next'); await p.locator('#grid button').first().click();
      assert.strictEqual(await p.locator('#qtext').innerText(), first);
      await p.locator('#grid button').last().click(); await p.click('#next');
      assert(/50 unanswered questions.*1 flagged/.test(said[0]), said[0]);
      assert.strictEqual(await p.locator('#r-title').innerText(), 'Not a pass this time');
    })),
    test('theory: practice explains each answer before moving on', () => open('theory-quiz.html', 390, async (p) => {
      await p.waitForFunction(() => document.querySelectorAll('#topic-select option').length === 15);
      await p.locator('#count-select').selectOption('10'); await p.click('#start-topic');
      assert(await p.locator('#next').isDisabled());
      await answer(p, false);
      assert(/Not quite/.test(await p.locator('#feedback').innerText()));
      assert.strictEqual(await p.locator('.opt.right').count(), 1); assert.strictEqual(await p.locator('.opt.wrong').count(), 1);
      assert(await p.locator('#next').isEnabled()); assert(!(await p.locator('#timer').isVisible()));
    })),
    test('manoeuvres: every question answered right scores 100%', () => open('manoeuvres-quiz.html', 390, async (p) => {
      const key = await p.evaluate(() => Object.fromEntries(ALL_QS.map((q) => [q.q, q.a])));
      const n = Object.keys(key).length;
      assert(new RegExp(`${n} multiple-choice`).test(await p.locator('body').innerText()), 'question count');
      await p.getByRole('button', { name: /Start quiz/ }).click();
      for (let i = 0; i < n; i++) {
        const a = key[await p.locator('.qz-question').innerText()];
        const texts = await p.locator('.qz-btn').allInnerTexts();
        await p.locator('.qz-btn').nth(texts.findIndex((t) => t.replace(/\s+/g, ' ').trim().endsWith(a))).click();
        assert(/Correct!/.test(await p.locator('#feedback').innerText()), a);
        await p.click('#nxt');
      }
      const end = await p.locator('#app').innerText();
      assert(end.includes('100%') && end.includes(`${n}/${n}`), end);
    })),
    test('manoeuvres: a wrong answer shows the right one', () => open('manoeuvres-quiz.html', 1280, async (p) => {
      const key = await p.evaluate(() => Object.fromEntries(ALL_QS.map((q) => [q.q, q.a])));
      await p.getByRole('button', { name: /Start quiz/ }).click();
      const a = key[await p.locator('.qz-question').innerText()];
      const texts = await p.locator('.qz-btn').allInnerTexts();
      await p.locator('.qz-btn').nth(texts.findIndex((t) => !t.replace(/\s+/g, ' ').trim().endsWith(a))).click();
      assert((await p.locator('#feedback').innerText()).includes(a));
      assert.strictEqual(await p.locator('.qz-btn.reveal').count(), 1);
    })),
    test('mock test form: goes by email and to the consent record', () => {
      const { got, routes } = receiver();
      return open('mock-test.html', 390, async (p) => {
        await fillMock(p); await p.locator('#form-ok').waitFor();
        assert.strictEqual(field(got.email, 'transmission'), 'Automatic');
        assert(/^Intermediate/.test(field(got.email, 'experience')));
        assert.strictEqual(field(got.email, 'admin_record'), 'Saved in the Consents tab');
        assert.deepStrictEqual(JSON.parse(got.record), { kind: 'mock_test', version: 'v1.1 December 2026', agreed: true, name: 'Test Learner', email: 'a@example.com', phone: '07000 000000' });
      }, { routes });
    }),
    test('mock test form: says so when it did not go through', () => {
      const { routes } = receiver({ email: 500 }); const said = [];
      return open('mock-test.html', 1280, async (p) => {
        says(p, said); await fillMock(p);
        await p.waitForFunction(() => !document.querySelector('form [type=submit]').disabled);
        assert(/Something went wrong/.test(said[0])); assert(!(await p.locator('#form-ok').isVisible()));
      }, { routes });
    }),
    test('terms: an adult can accept, photos and video default to no', () => {
      const { got, routes } = receiver();
      return open('terms.html', 390, async (p) => {
        assert(!(await p.locator('#guardian-fields').isVisible())); assert(!(await p.locator('#guardian-media').isVisible()));
        await fillTerms(p); await p.locator('#tc-success').waitFor();
        assert(!(await p.locator('#tc-form').isVisible()));
        assert.deepStrictEqual(JSON.parse(got.record), { kind: 'terms', version: 'v2.2 December 2026', agreed: true, name: 'Test Learner', email: 'a@example.com', under_18: false, guardian_name: '', guardian_email: '', guardian_consent: false, photo: false, video: false });
        assert.strictEqual(field(got.email, 'consent_pass_photo'), 'no');
      }, { routes });
    }),
    test('terms: under 18 needs a guardian, also for photos', () => {
      const { got, routes } = receiver(); const said = [];
      return open('terms.html', 1280, async (p) => {
        says(p, said);
        await p.check('#age-minor'); await fillTerms(p); assert(!got.record, 'sent without a guardian');
        await p.fill('#guardian-name', 'Test Parent'); await p.fill('#guardian-email', 'b@example.com');
        await p.check('[name=consent_pass_photo][value=yes]'); assert(await p.locator('#guardian-media').isVisible());
        await p.click('#tc-submit'); assert(/guardian needs to tick/.test(said[0])); assert(!got.record);
        await p.check('#guardian-media-consent'); await p.click('#tc-submit'); await p.locator('#tc-success').waitFor();
        const sent = JSON.parse(got.record);
        assert(sent.under_18 && sent.guardian_consent && sent.photo && !sent.video);
      }, { routes });
    }),
    test('Christmas: on sale until midnight on Boxing Day', () => open('christmas.html', 390, async (p) => {
      assert.strictEqual(await buys(p), 4); assert(!(await p.locator('#bf-ended').isVisible()));
    }, { before: at('2026-12-26T23:58:00Z') })),
    test('Christmas: nothing can be bought after that, and it says why', () => open('christmas.html', 390, async (p) => {
      assert.strictEqual(await buys(p), 0); assert(await p.locator('#bf-ended').isVisible());
    }, { before: at('2026-12-27T00:00:10Z') })),
    test('Black Friday: taken down, the old address goes to the prices, a copy is saved', () => {
      assert(fs.readFileSync(path.join(ROOT, '_saved-offers/black-friday.html'), 'utf8').includes('id="bf-ended"'));
      return open('black-friday.html', 390, (p) => p.waitForURL(/\/prices\.html$/));
    }),
  ];
});
