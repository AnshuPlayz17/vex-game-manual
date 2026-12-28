// Run: node tests/check.js [manual.txt]
// Checks the content and the scoring logic. Given text extracted from the PDF, also checks every quote.
const assert = require('assert'), fs = require('fs');
const { rules } = require('../content/rules.js'), C = require('../content/course.js'), E = require('../app/engine.js'), cases = require('../content/cases.js');
const ids = new Set(rules.map(r => r.id));
assert.equal(ids.size, rules.length, 'duplicate rule id');
const lessons = C.units.flatMap(u => u.lessons), qs = [...lessons.flatMap(l => l.questions), ...C.refs];
assert.equal(new Set([...qs, ...lessons].map(q => q.id)).size, qs.length + lessons.length, 'duplicate question or lesson id');
const refsIn = s => [...s.matchAll(/\[\[(\w+)\]\]/g)].forEach(m => assert(ids.has(m[1]), 'unknown rule ' + m[1]));
refsIn(JSON.stringify([C, rules, cases]));
const flat = t => t.replace(/[“”"<>]/g, '').replace(/’/g, "'").toLowerCase(), book = rules.map(r => flat(r.quotes.map(q => q.text).join(' | '))).join(' | ');
assert.equal(new Set(cases.map(c => c.id)).size, cases.length, 'duplicate situation id');
for (const c of cases) {
  assert(rules.find(r => r.id === c.rule).quotes[c.q], c.id + ' quote');
  for (const t of [c.say, c.only, c.back || '']) for (const m of t.matchAll(/"([^"]+)"/g)) assert(book.includes(flat(m[1].replace(/\.$/, ''))), c.id + ' is not a quote: ' + m[1]);
}
lessons.forEach(l => l.rules.forEach(r => assert(ids.has(r), l.id + ' ' + r)));
const opts = (o, id) => { assert(o.length >= 2 && new Set(o).size === o.length, 'bad options ' + id); };
for (const q of qs) {
  assert(q.why, q.id);
  if (q.type === 'match') { q.rules.forEach(r => assert(ids.has(r), q.id)); continue; }
  assert(ids.has(q.rule), q.id + ' rule');
  if (q.type === 'call') assert(['legal', 'violation'].includes(q.answer), q.id);
  else if (q.type === 'argue') q.steps.forEach(s => opts(s.options, q.id));
  else opts(q.options, q.id);
  if (q.type === 'cloze') {
    assert(q.text.includes('___'), q.id);
    const full = q.text.replace('___', q.options[0]);
    assert(rules.find(r => r.id === q.rule).quotes.some(x => x.text.includes(full)), q.id + ' is not a quote');
  }
}

const DAY = 864e5, now = new Date(2026, 11, 28, 12).getTime(), s = E.blank(), q = { id: 'x' };
assert.equal(E.finish(s, 'l', 5, 5, now - DAY), 20); assert.equal(E.streak(s, now), 1, 'streak survives until today ends');
E.finish(s, 'l', 3, 5, now); assert.equal(E.streak(s, now), 2); assert.equal(s.done.l, 100, 'keeps best');
assert.equal(E.streak(s, now + 2 * DAY), 0);
E.record(s, q, false, now); assert.deepEqual(E.due(s, now), ['x']);
E.record(s, q, true, now, false); assert.deepEqual(E.due(s, now), ['x'], 'only reviews move a question on');
E.record(s, q, true, now, true); assert.deepEqual(E.due(s, now), []); assert.deepEqual(E.due(s, now + DAY), ['x']);
for (let i = 0; i < 4; i++) E.record(s, q, true, now, true);
assert(!s.miss.x, 'graduates');
assert.equal(E.search(rules, 'sg10')[0].id, 'SG10'); assert.equal(E.search(rules, '<SG1')[0].id.slice(0, 3), 'SG1');
assert.equal(E.search(rules, 'pinning')[0].id, 'GG17'); assert.equal(E.search(rules, 'zzz').length, 0);

for (const r of rules) {
  assert(r.short && r.plain && !/\[\[/.test(r.plain), r.id + ' plain text');
  assert.equal(E.chunk(r.quotes[0].text).join(' '), r.quotes[0].text, r.id + ' chunks');
  const own = qs.filter(x => x.rule === r.id && x.type !== 'argue'), d = E.drill(r, rules, own, 1);
  assert(d.length >= 5 && d[0].type === 'recall' && d[d.length - 1].type === 'recall', r.id + ' drill');
  d.filter(x => x.options).forEach(x => opts(x.options, x.id));
  assert(d.find(x => x.type === 'number').options[0] === r.id);
}
const k = E.blank();
assert.equal(E.ruleOfDay(k, rules, now).id, 'SG10');
assert.equal(E.learnRule(k, 'SG10', 5, 6, now), 1); assert.equal(E.learnRule(k, 'SG10', 6, 6, now), 1, 'once a day');
assert.notEqual(E.ruleOfDay(k, rules, now).id, 'SG10');
assert.equal(E.learnRule(k, 'SG10', 1, 6, now + DAY), 1); assert.equal(E.learnRule(k, 'SG10', 6, 6, now + DAY), 2);

const who = q => E.findCases(cases, q)[0].id;
assert.equal(who('they pinned us'), 'pinned'); assert.equal(who('we disconnected').slice(0, 2), 'dc'); assert.equal(who('DC').slice(0, 2), 'dc');
assert.equal(E.findCases(cases, 'zzz').length, 0);

const one = Object.assign(E.blank(), { xp: 50, days: { d1: 5 }, done: { a: 60 }, known: { SG10: { level: 2, day: 'x' } }, miss: { q: { box: 0, due: 1 } }, at: 1 });
const two = Object.assign(E.blank(), { xp: 30, days: { d2: 9 }, done: { a: 90 }, known: { SG10: { level: 1, day: 'y' } }, at: 2 }), both = E.merge(one, two);
assert.deepEqual([both.xp, both.days, both.done.a, both.known.SG10.level, both.miss], [50, { d1: 5, d2: 9 }, 90, 2, {}]);
assert.deepEqual(E.merge(one, two), E.merge(two, one)); assert.equal(E.merge(one, Object.assign(E.blank(), { reset: 9 })).xp, 0, 'a reset is not undone by another device');

const at = d => new Date(d + 'T12:00').getTime(), man = { version: '2.2', schedule: [{ version: '3.0', release: '2027-01-28' }, { version: '4.0', release: '2027-03-25' }] };
assert.equal(E.overdue(man, at('2027-01-28')), null); assert.equal(E.overdue(man, at('2027-01-29')).version, '3.0');
assert.equal(E.overdue(man, at('2027-04-01')).version, '4.0'); assert.equal(E.overdue({ ...man, version: '3.1' }, at('2027-02-10')), null);

if (process.argv[2]) {
  const norm = t => t.replace(/[“”]/g, '"').replace(/’/g, "'").replace(/[<>]/g, '').replace(/[\s-]+/g, '').toLowerCase();
  const pages = fs.readFileSync(process.argv[2], 'utf8').split('\f').map(p => norm(p
    .replace(/^.*VEX V5 Robotics Competition Override - Game Manual *$/m, '').replace(/^.*Copyright 2026, Innovation First.*$/m, '')));
  let bad = 0;
  for (const r of rules) for (const x of r.quotes) {
    // A quote belongs to the page it starts on and may run onto the next one.
    const q = norm(x.text), at = pages.map((p, i) => { const k = (p + (pages[i + 1] || '')).indexOf(q); return k >= 0 && k < p.length ? i + 1 : 0; }).filter(Boolean);
    if (!at.includes(x.page)) { bad++; console.log('QUOTE', r.id, 'p.' + x.page, 'found on', at, x.text.slice(0, 70)); }
  }
  assert.equal(bad, 0, bad + ' quotes do not match'); console.log('all quotes match the manual');
}
console.log(`ok: ${rules.length} rules, ${lessons.length} lessons, ${qs.length} questions`);
