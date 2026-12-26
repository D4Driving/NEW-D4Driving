/* Checks routes.html in a real browser: the filmed drives, the player, and the
   maps below them. node tools/test-routes-page.js */
'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'routes.html'), 'utf8');

const AREAS = { eye: 10, fletton: 6, stanground: 4, centre: 4, more: 2, grantham: 1 };
const json = (o) => (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: r.request().method() === 'OPTIONS' ? '' : JSON.stringify(o(r.request().url())) });
const row = (id, key, name, c = 'peterborough') => ({ id, key, name, centre_slug: c, difficulty: 'intermediate', description: `About ${name}`, distance_km: 10, waypoint_count: 2, has_video: true, is_free: true });
const LIST = [row(1, 'stop-sign', 'Stop Sign Route'), row(2, 'peterborough-dtc-old-fletton', 'Old Fletton'), row(3, 'pytchley', 'Pytchley', 'kettering')];
const DB = {
  routes_public: json(() => LIST), centres: json(() => []),
  waypoints: json(() => [{ seq: 0, lat: 52, lon: 0, name: 'Start' }, { seq: 1, lat: 52.1, lon: 0, name: 'Rdb' }]),
  'v1/routes?': json((u) => { const m = u.match(/id=eq\.(\d)/); return m ? [{ ...LIST[m[1] - 1], notes: ['Mind the lane'], youtube_id: m[1] === '1' ? 'knSsf0sarNA' : null, track: [[52, 0], [52.1, 0]] }] : LIST; }),
  'youtube-nocookie': (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'player' }),
};
const films = '.vl a[data-yt]';

require('./browser')('filmed routes', ({ test, open }) => [
  test('27 drives and 5 roundabout guides, none twice', () => open('routes.html', 1280, async (p) => {
    const ids = await p.locator(films).evaluateAll((a) => a.map((x) => x.dataset.yt));
    assert.strictEqual(ids.length, 32); assert.strictEqual(new Set(ids).size, 32);
    for (const [id, n] of Object.entries(AREAS)) {
      assert.strictEqual(await p.locator(`#${id} ${films}`).count(), n, id);
      assert.strictEqual(parseInt(await p.locator(`.areas a[href="#${id}"] b`).innerText(), 10), n, `sign for ${id}`);
    }
    assert.strictEqual(await p.locator(`#roundabouts ${films}`).count(), 5);
  }, { routes: DB })),
  test('every film links to its own YouTube page', () => {
    assert((SRC.match(/<a[^>]*data-yt="/g) || []).length >= 34);
    for (const m of SRC.matchAll(/<a[^>]*data-yt="([\w-]+)"[^>]*>/g)) assert(m[0].includes(`href="https://www.youtube.com/watch?v=${m[1]}"`), m[0]);
  }),
  test('nothing loads from YouTube until a film is pressed, and one plays at a time', () => {
    const asked = [];
    return open('routes.html', 390, async (p) => {
      p.on('request', (r) => { if (/youtu|ytimg/.test(new URL(r.url()).hostname)) asked.push(r.url()); });
      await p.locator('#route-tabs-peterborough button').first().waitFor();
      assert.strictEqual(await p.locator('iframe').count(), 0);
      const a = p.locator(films).nth(0), b = p.locator(films).nth(12), id = await b.getAttribute('data-yt');
      await a.click(); await p.locator('iframe').waitFor();
      await b.click();
      assert.strictEqual(await p.locator('iframe').count(), 1);
      const src = await p.locator('iframe').getAttribute('src');
      assert(src.startsWith(`https://www.youtube-nocookie.com/embed/${id}`), src);
      assert(await p.locator('iframe').getAttribute('title'));
      assert(await a.isVisible()); assert(!(await b.isVisible()));
      await p.getByRole('button', { name: 'Close video' }).click();
      assert.strictEqual(await p.locator('iframe').count(), 0); assert(await b.isVisible());
      assert(await b.evaluate((x) => x === document.activeElement), 'focus goes back to the film');
      assert(asked.length && asked.every((u) => u.includes('youtube-nocookie.com/embed/')), asked.join());
    }, { routes: DB });
  }),
  test('without JavaScript the films are plain links and the maps say why they are missing', () => open('routes.html', 390, async (p) => {
    assert(await p.locator(films).first().isVisible());
    assert(await p.locator('#maps noscript, #maps .no-js').count());
  }, { js: false })),
  test('films come before the maps', () => assert(SRC.indexOf('id="eye"') > 0 && SRC.indexOf('id="eye"') < SRC.indexOf('id="maps"'))),
  test('"Route map" opens that map', () => open('routes.html', 1280, async (p) => {
    await p.locator('#route-tabs-peterborough button').first().waitFor();
    const link = p.locator('a[data-map="peterborough-dtc-old-fletton"]');
    assert.strictEqual(await p.locator('a[data-map]').count(), 8);
    await link.click();
    await p.locator('.route-tab[aria-pressed="true"]', { hasText: 'Old Fletton' }).waitFor();
    await p.getByText('About Old Fletton').waitFor();
    await p.waitForFunction(() => Math.abs(document.getElementById('maps').getBoundingClientRect().top) < 300);
  }, { routes: DB })),
  test('the map shows details, turns, notes and its film', () => open('routes.html', 1280, async (p) => {
    await p.getByText('About Stop Sign Route').waitFor();
    assert.strictEqual(await p.locator('#stat-distance').innerText(), '6.2 mi');
    assert.strictEqual(await p.locator('#waypoint-list button').count(), 2);
    assert(await p.getByText('Mind the lane').isVisible());
    await p.locator('#video-container a[data-yt="knSsf0sarNA"]').click();
    await p.locator('#video-container iframe').waitFor();
    assert(await p.locator('#btn-gpx').isVisible());
    assert(await p.getByRole('button', { name: 'Play route' }).first().isVisible());
  }, { routes: DB })),
  test('other test centres: Kettering map, Boston message', () => open('routes.html', 390, async (p) => {
    await p.locator('#route-tabs-peterborough button').first().waitFor();
    await p.locator('.area-tab[data-area="kettering"]').click();
    await p.getByText('About Pytchley').waitFor();
    await p.locator('.area-tab[data-area="boston"]').click();
    assert(await p.locator('#panel-boston a[href*="wa.me"]').isVisible());
    assert(!(await p.locator('#panel-kettering').isVisible()));
  }, { routes: DB })),
  test('sign-in box opens, checks the email and closes with Escape', () => open('routes.html', 390, async (p) => {
    await p.locator('#auth-signin').click();
    await p.locator('#auth-email').fill('nonsense'); await p.locator('#auth-send').click();
    assert((await p.locator('#auth-msg').innerText()).includes('email address'));
    await p.keyboard.press('Escape');
    assert(!(await p.locator('#auth-email').isVisible()));
    assert(await p.locator('#auth-signin').evaluate((x) => x === document.activeElement));
  }, { routes: DB })),
  test('films still work when the maps cannot load', () => open('routes.html', 390, async (p) => {
    await p.getByText('Routes are temporarily unavailable').waitFor();
    await p.locator(films).first().click(); await p.locator('iframe').waitFor();
  }, { routes: { 'youtube-nocookie': DB['youtube-nocookie'] } })),
]);
