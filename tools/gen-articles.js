/* Writes articles.json from the list on blog.html. Each article's picture comes from its own page.
   Run after adding or changing an article:  node tools/gen-articles.js . */
'use strict';
const fs = require('fs');
const path = require('path');
const SITE = process.argv[2] || '.';
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(?:39|x27);/g, "'").replace(/&amp;/g, '&').trim();
const html = fs.readFileSync(path.join(SITE, 'blog.html'), 'utf8');
const ITEM = /<li data-topic="([^"]+)"><a href="([^"]+)"><h2>([\s\S]*?)<\/h2><p>([\s\S]*?)<\/p><\/a><small>[\s\S]*?<time datetime="(\d{4}-\d\d-\d\d)">/g;

const out = [...html.matchAll(ITEM)].map(([, category, url, title, excerpt, date]) => {
  const image = /og:image"\s+content="https:\/\/d4driving\.co\.uk\/([^"]+)"/.exec(fs.readFileSync(path.join(SITE, url), 'utf8'));
  if (!image) throw new Error(`${url} has no og:image on d4driving.co.uk`);
  return { title: decode(title), excerpt: decode(excerpt), url, date, image: image[1], category: decode(category) };
}).sort((a, b) => b.date.localeCompare(a.date));

const listed = (html.match(/<li data-topic=/g) || []).length;
if (!out.length || out.length !== listed) throw new Error(`read ${out.length} of ${listed} articles on blog.html: check the ones that look different`);
fs.writeFileSync(path.join(SITE, 'articles.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`${out.length} articles written, newest ${out[0].date}: ${out[0].title}`);
