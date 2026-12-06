// Builds questions.json for theory-quiz.html from tools/theory-bank/*.txt
// Source format: "# Topic" headers, then one question per line:
//   question | correct answer | wrong | wrong | wrong | explanation
// Options are shuffled with a fixed seed, so the output is stable between runs.
// Usage: node tools/build-theory-bank.js
const fs = require('fs');
const path = require('path');

const TOPICS = [
  'Alertness', 'Attitude', 'Safety and your vehicle', 'Safety margins',
  'Hazard awareness', 'Vulnerable road users', 'Other types of vehicle',
  'Vehicle handling', 'Motorway rules', 'Rules of the road',
  'Road and traffic signs', 'Documents', 'Incidents, accidents and emergencies',
  'Vehicle loading',
];

let seed = 20261206;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);

const dir = path.join(__dirname, 'theory-bank');
const out = [];
const seen = new Set();
const errors = [];

for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.txt')).sort()) {
  let topic = null;
  fs.readFileSync(path.join(dir, file), 'utf8').split(/\r?\n/).forEach((line, i) => {
    const where = `${file}:${i + 1}`;
    line = line.trim();
    if (!line) return;
    if (line.startsWith('#')) {
      topic = line.slice(1).trim();
      if (!TOPICS.includes(topic)) errors.push(`${where} unknown topic "${topic}"`);
      return;
    }
    const f = line.split('|').map(s => s.trim());
    if (f.length !== 6 || f.some(x => !x)) return errors.push(`${where} needs 6 non-empty fields, has ${f.length}`);
    const [question, correct, ...rest] = f;
    const wrong = rest.slice(0, 3);
    const key = question.toLowerCase();
    if (seen.has(key)) return errors.push(`${where} duplicate question`);
    seen.add(key);
    if (new Set([correct, ...wrong].map(s => s.toLowerCase())).size !== 4) errors.push(`${where} duplicate options`);
    const options = [correct, ...wrong];
    for (let j = 3; j > 0; j--) { const k = Math.floor(rand() * (j + 1)); [options[j], options[k]] = [options[k], options[j]]; }
    out.push({ id: out.length + 1, topic, question, options, correct: options.indexOf(correct), explanation: f[5] });
  });
}

// Attach sign images (tools/theory-bank/sign-images.json: question start -> /theory-signs/<name>.webp)
const signs = JSON.parse(fs.readFileSync(path.join(dir, 'sign-images.json'), 'utf8'));
for (const [start, name] of Object.entries(signs)) {
  if (start.startsWith('_')) continue;
  const hits = out.filter(q => q.question.startsWith(start));
  if (hits.length !== 1) errors.push(`sign-images.json: "${start}" matches ${hits.length} questions`);
  else if (!fs.existsSync(path.join(__dirname, '..', 'theory-signs', /[.](svg|jpg|webp)$/.test(name) ? name : name + '.webp'))) errors.push(`missing theory-signs/${name}`);
  else hits[0].image = '/theory-signs/' + (/[.](svg|jpg|webp)$/.test(name) ? name : name + '.webp');
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(__dirname, '..', 'questions.json'), JSON.stringify(out, null, 1) + '\n');
const counts = {};
out.forEach(q => (counts[q.topic] = (counts[q.topic] || 0) + 1));
console.log(out.length + ' questions, ' + out.filter(q => q.image).length + ' with sign images');
TOPICS.forEach(t => console.log(String(counts[t] || 0).padStart(4), t));
