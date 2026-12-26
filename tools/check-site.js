/* Checks every public page for mistakes a visitor would meet.
 *
 *   node tools/check-site.js
 *
 * Prints one line per problem and exits 1 if there are any.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const problems = [];
const fail = (file, text) => problems.push(`${file}: ${text}`);

const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();

/* Forms must send somewhere. From April to December 2026 the homepage form said
   "Message sent!" and threw the message away; so did "Notify me" on routes.html. */
function checkForms(file, html) {
  for (const name of ['handleForm', 'notifyMe']) {
    if (html.includes(name)) fail(file, `${name}() shows a success message but sends nothing`);
  }
  const forms = html.match(/<form\b[^>]*>/g) || [];
  for (const tag of forms) {
    if (!/\baction=/.test(tag) && !/\bfetch\(|\.auth\./.test(html)) fail(file, `form sends nothing: ${tag.slice(0, 80)}`);
  }
}

for (const file of pages) checkForms(file, fs.readFileSync(path.join(ROOT, file), 'utf8'));

problems.forEach((p) => console.log(p));
console.log(problems.length ? `${problems.length} problem(s)` : `OK: ${pages.length} pages checked`);
process.exit(problems.length ? 1 : 0);
