/* Puts the shared menu and footer into every page that has the markers.
 *
 *   node tools/build-chrome.js           stamp the pages
 *   node tools/build-chrome.js --check   change nothing; exit 1 if a page is out of date
 *
 * Edit tools/chrome/ and run this, never the menu inside a page:
 *   header.html, footer.html, head.html   the markup
 *   menus.json    the links: [key, address, text, small text]
 *   pages.json    which link is "this page", and which menu it sits in
 *   pl.json       Polish words for the Polish page; a missing word stops the build
 *
 * Run it before pushing. The site itself still has no build step.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const DIR = path.join(__dirname, 'chrome');
const text = (f) => fs.readFileSync(path.join(DIR, f), 'utf8').trim();
const PAGES = JSON.parse(text('pages.json'));
const MENUS = JSON.parse(text('menus.json'));
const PL = JSON.parse(text('pl.json'));
const PARTS = { head: text('head.html'), header: text('header.html'), footer: text('footer.html') };

function item([key, href, label, small], plain) {
  const out = href.startsWith('/') ? '' : ' target="_blank" rel="noopener"';
  return `<li><a href="${href}"${out}${key ? ` data-cur="${key}"` : ''}>${label}${plain ? '' : `<small>${small}</small>`}</a></li>`;
}

function render(part, file) {
  const page = PAGES[file] || PAGES['*'];
  let s = PARTS[part]
    .replace(/\{\{(lessons|free|about)(:plain)?\}\}/g, (m, name, plain) => MENUS[name].map((i) => item(i, plain)).join('\n'))
    .replace(/\{\{book\}\}/g, page.book || '/book-assessment.html');
  if (page.lang === 'pl') {
    s = s.replace(/>([^<>]*[A-Za-z][^<>]*)</g, (m, words) => {
      const w = words.trim();
      if (/^[\w.]+@[\w.]+$/.test(w)) return m;
      if (!PL[w]) throw new Error(`pl.json has no Polish for "${w}"`);
      return m.replace(w, PL[w]);
    }).replace('aria-label="Main, phone"', 'aria-label="Menu, telefon"').replace('aria-label="Main"', 'aria-label="Menu główne"')
      .replace('your local driving school: home', 'strona główna');
  }
  return s.replace(/ data-cur="([^"]+)"/g, (m, k) => (k === page.current ? ' aria-current="page"' : ''))
    .replace(/ data-in="([^"]+)"/g, (m, k) => (k === page.in ? ' class="site-in"' : ''));
}

function stamp(file, html) {
  let out = html;
  for (const part of ['head', 'header', 'footer']) {
    const re = new RegExp(`<!-- chrome:${part} -->[\\s\\S]*?<!-- /chrome:${part} -->`);
    if (!re.test(out)) throw new Error(`${file}: no chrome:${part} markers`);
    out = out.replace(re, () => `<!-- chrome:${part} -->\n${render(part, file)}\n<!-- /chrome:${part} -->`);
  }
  return out;
}

module.exports = { stamp };
if (require.main !== module) return;

const check = process.argv.includes('--check');
let n = 0, stale = 0;
for (const file of fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'))) {
  const full = path.join(ROOT, file);
  const html = fs.readFileSync(full, 'utf8');
  if (!html.includes('<!-- chrome:')) continue;
  n++;
  const out = stamp(file, html);
  if (out === html) continue;
  stale++;
  if (check) console.log(`${file}: menu or footer is out of date`);
  else fs.writeFileSync(full, out);
}
if (!n) { console.log('no pages have the markers'); process.exit(1); }
console.log(check ? (stale ? `${stale} of ${n} pages out of date: run node tools/build-chrome.js` : `OK: ${n} pages up to date`) : `${stale} of ${n} pages changed`);
process.exit(check && stale ? 1 : 0);
