/* Checks every public page for mistakes a visitor, or Google, would meet.
 *
 *   node tools/check-site.js            all checks
 *   node tools/check-site.js --bodies   also: article text is unchanged from origin/main
 *
 * Prints one line per problem and exits 1 if there are any. Reads files only.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const problems = [];
const fail = (file, text) => problems.push(`${file}: ${text}`);
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });

// Private pages, templates and fragments: only the form and payment checks apply.
const NOT_PUBLIC = new Set(['admin.html', 'brain.html', 'mock-test-consent.html', 'theory_quiz_promo.html',
  'article-template.html', 'blog-template.html']);

const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['tools', 'node_modules', 'docs', 'dl25'].includes(e.name)) continue;
    const rel = dir ? `${dir}/${e.name}` : e.name;
    if (e.isDirectory()) walk(rel);
    else if (e.name.endsWith('.html')) pages.push(rel);
  }
})('');
pages.sort();
const html = Object.fromEntries(pages.map((f) => [f, read(f)]));
const isRedirect = (f) => html[f].includes('http-equiv="refresh"');
const isPublic = (f) => !NOT_PUBLIC.has(f) && !isRedirect(f);
const visible = (s) => s.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');

/* Forms must send somewhere. From April to December 2026 the homepage form said
   "Message sent!" and threw the message away; so did "Notify me" on routes.html. */
function checkForms(f) {
  for (const name of ['handleForm', 'notifyMe']) {
    if (html[f].includes(name)) fail(f, `${name}() shows a success message but sends nothing`);
  }
  const scripts = [...html[f].matchAll(/<script\b[^>]*\bsrc="([^":]+)"/g)]
    .map((m) => path.join(ROOT, m[1].replace(/^\//, '').split('?')[0]))
    .filter((p) => fs.existsSync(p)).map((p) => fs.readFileSync(p, 'utf8')).join('');
  for (const tag of html[f].match(/<form\b[^>]*>/g) || []) {
    if (!/\baction=/.test(tag) && !/\bfetch\(|\.auth\./.test(html[f] + scripts)) fail(f, `form sends nothing: ${tag.slice(0, 80)}`);
  }
}

/* Links to our own pages, files and #sections must exist. */
let forwarded = 0;
// Old homepage #sections that index.html sends on to their new page
const moved = [...html['index.html'].match(/var to = \{([\s\S]*?)\};/)[1].matchAll(/([\w-]+)'?: '([^'#]+)(?:#([^']+))?'/g)]
  .map(([, from, page, id]) => { if (!html[page] || (id && !html[page].includes(`id="${id}"`))) fail('index.html', `#${from} leads nowhere: ${page}`); return from; });
const idCache = {};
const ids = (f) => idCache[f] || (idCache[f] = new Set([...html[f].matchAll(/\b(?:id|name)="([^"]+)"/g)].map((m) => m[1])));
function checkLinks(f) {
  const seen = new Set();
  for (const m of visible(html[f]).matchAll(/\b(?:href|src)="([^"]*)"/g)) {
    let u = m[1].replace(/&amp;/g, '&');
    if (seen.has(u)) continue;
    seen.add(u);
    const own = u.match(/^https?:\/\/(www\.)?d4driving\.co\.uk(\/.*)?$/);
    if (own) u = own[2] || '/';
    else if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.startsWith('//')) continue;
    if (u === '' || u.includes('${')) continue;
    const [p, hash] = u.split('#');
    const file = p.split('?')[0];
    let target = file === '' ? f : decodeURIComponent(file.startsWith('/') ? file.slice(1) : path.posix.join(path.posix.dirname(f), file));
    if (target === '' || target === '.' || target.endsWith('/')) target = path.posix.join(target, 'index.html');
    if (!fs.existsSync(path.join(ROOT, target))) {
      // Old Wix addresses inside article text: 404.html forwards them, and the
      // local SEO work owns that text (CLAUDE.md), so they are counted, not failed.
      if (/^(post|service-page)\//.test(target) && (articleBody(html[f]) || '').includes(m[1])) forwarded++;
      else fail(f, `broken link: ${m[1]}`);
      continue;
    }
    if (f === '404.html' && !/^(\/|#|https?:)/.test(m[1])) fail(f, `link must start with / on this page: ${m[1]}`);
    if (target === 'index.html' && moved.includes(hash)) {
      if ((articleBody(html[f]) || '').includes(m[1])) forwarded++;
      else fail(f, `link straight to the new page, not ${m[1]}`);
      continue;
    }
    if (hash && html[target] && !ids(target).has(decodeURIComponent(hash))) fail(f, `no such section: ${m[1]}`);
  }
}

function checkSeo(f) {
  const h = html[f];
  const h1 = (visible(h).match(/<h1\b/g) || []).length;
  if (h1 !== 1) fail(f, `${h1} main headings (h1), needs 1`);
  if (!/<title>[^<]+<\/title>/.test(h)) fail(f, 'no title');
  for (const m of h.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { fail(f, `structured data does not parse: ${e.message}`); }
  }
  if (f === '404.html' || /<meta[^>]+name="robots"[^>]+noindex/.test(h)) return;
  if (!/<meta\s+name="description"\s+content="[^"]{50,}/.test(h)) fail(f, 'no description');
  const c = (h.match(/<link\s+rel="canonical"\s+href="([^"]+)"/) || [])[1];
  const want = `https://d4driving.co.uk/${f === 'index.html' ? '' : f}`;
  if (c !== want) fail(f, `canonical is ${c || 'missing'}, should be ${want}`);
}

/* Prices on the pages that sell. Everything here comes from lesson-calc.js,
   except the assessment, test preparation and semi-intensive prices. */
const OK_PRICES = new Set(['42', '60', '80', '200', '390', '560', '740', '40', '39', '37.33', '37.00', '37', '45', '160', '840']);
const SELLS = ['index.html', 'prices.html', 'book.html', 'driving-lessons.html', 'questions.html', 'instructors.html',
  'book-assessment.html', 'nauka-jazdy-peterborough.html'];
function checkPrices(f) {
  const text = visible(html[f]).replace(/<sup>£<\/sup>/g, '£').replace(/ id="calc-save">£\d+/, '');
  for (const m of text.matchAll(/£\s?(\d+(?:\.\d+)?)/g)) if (!OK_PRICES.has(m[1])) fail(f, `unknown price £${m[1]}`);
}

/* Payment links: none may appear that are not already on the live site. */
function checkPayments() {
  let live;
  try { live = git('grep', '-hoE', 'buy\\.stripe\\.com/[A-Za-z0-9_]+', 'origin/main', '--', '*.html', '*.js'); } catch (e) { fail('git', 'cannot read origin/main'); return; }
  const known = new Set(live.split('\n'));
  for (const f of pages) for (const m of html[f].matchAll(/buy\.stripe\.com\/[A-Za-z0-9_]+/g)) if (!known.has(m[0])) fail(f, `payment link not on the live site: ${m[0]}`);
}

/* sw.js serves CSS, JS and pictures from its cache first, so a change to one
   only reaches returning visitors when CACHE changes. */
function checkCache() {
  const sw = read('sw.js');
  const name = (s) => (s.match(/const CACHE = '([^']+)'/) || [])[1];
  const list = sw.match(/const PRECACHE = \[([\s\S]*?)\];/)[1];
  for (const m of list.matchAll(/'(\/[^']*)'/g)) {
    if (!fs.existsSync(path.join(ROOT, m[1] === '/' ? 'index.html' : m[1]))) fail('sw.js', `PRECACHE file missing: ${m[1]}`);
  }
  const changed = git('diff', '--name-only', 'origin/main').split('\n')
    .filter((f) => /\.(css|js|webp|png|jpe?g|svg|woff2|mp4)$/.test(f) && !/^(tools|dl25)\//.test(f) && f !== 'sw.js');
  if (changed.length && name(sw) === name(git('show', 'origin/main:sw.js'))) fail('sw.js', `CACHE not changed, but ${changed[0]} did`);
}

/* The text of every article must stay exactly as it is on the live site. */
function articleBody(s) {
  const at = s.indexOf('<div class="article-content');
  if (at < 0) return null;
  let depth = 0;
  for (const m of s.slice(at).matchAll(/<(\/?)div\b[^>]*>/g)) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return s.slice(at, at + m.index);
  }
  return s.slice(at);
}
function checkBodies() {
  let n = 0;
  for (const f of pages.filter((x) => !x.includes('/'))) {
    const body = articleBody(html[f]);
    let live = null;
    try { live = articleBody(git('show', `origin/main:${f}`)); } catch (e) { /* new page */ }
    if (live === null) continue;
    n++;
    if (body !== live) fail(f, 'article text differs from origin/main');
  }
  if (n < 70) fail('--bodies', `only ${n} articles found, expected 74 or more`);
  console.log(`${n} article texts compared with origin/main`);
}

for (const f of pages) {
  checkForms(f);
  if (/rakesh/i.test(visible(html[f])) && !isRedirect(f)) fail(f, 'names the former franchisee');
  if (!isPublic(f)) continue;
  checkLinks(f);
  checkSeo(f);
  if (SELLS.includes(f)) checkPrices(f);
}
checkPayments();
checkCache();
if (process.argv.includes('--bodies')) checkBodies();

if (forwarded) console.log(`${forwarded} old addresses in article text rely on the forwarders in 404.html and index.html`);
problems.forEach((p) => console.log(p));
console.log(problems.length ? `${problems.length} problem(s)` : `OK: ${pages.length} pages checked`);
process.exit(problems.length ? 1 : 0);
