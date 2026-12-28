// Pure logic: no DOM. Loaded by the browser and by tests/check.js.
(function (root) {
  const DAY = 864e5;
  const GAPS = [0, 1, 3, 7, 14]; // days until a missed question comes back

  const dayKey = t => { const d = new Date(t); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
  const prevDay = t => { const d = new Date(t); d.setDate(d.getDate() - 1); return d.getTime(); };

  function blank() { return { xp: 0, days: {}, done: {}, miss: {}, known: {}, best: 0, at: 0, reset: 0 }; }

  function streak(state, now) {
    let t = now, n = 0;
    if (!state.days[dayKey(t)]) t = prevDay(t); // today still open
    while (state.days[dayKey(t)]) { n++; t = prevDay(t); }
    return n;
  }

  function shuffle(a, rnd = Math.random) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Options are authored with the right answer first; keep track of it through the shuffle.
  function mix(options, rnd) { return shuffle(options.map((text, i) => ({ text, right: i === 0 })), rnd); }

  function record(state, q, right, now, reviewing) {
    const m = state.miss[q.id];
    if (!right) state.miss[q.id] = { box: 0, due: now };
    else if (m && reviewing) {
      m.box++;
      if (m.box >= GAPS.length) delete state.miss[q.id];
      else m.due = now + GAPS[m.box] * DAY;
    }
  }

  const due = (state, now) => Object.keys(state.miss).filter(id => state.miss[id].due <= now);

  function finish(state, lessonId, firstTry, total, now) {
    const xp = 10 + firstTry + (firstTry === total ? 5 : 0);
    state.xp += xp;
    const k = dayKey(now);
    state.days[k] = (state.days[k] || 0) + xp;
    if (lessonId) state.done[lessonId] = Math.max(state.done[lessonId] || 0, Math.round(100 * firstTry / total));
    return xp;
  }

  // "They pinned us" should find pinning: drop small words and common endings.
  const SMALL = new Set('a an and are at be by did do for from got had has have he her his i in is it me my of off on or our out she so that the their them they to too us was we were with you your ref said says'.split(' '));
  function terms(query) {
    const all = query.toLowerCase().replace(/[^a-z0-9.&\s]/g, ' ').split(/\s+/).filter(Boolean), big = all.filter(w => !SMALL.has(w));
    return (big.length ? big : all).map(w => w.length > 4 && !/\d/.test(w) ? w.replace(/(ing|ed|es|s)$/, '') : w);
  }
  // Items holding every word, best first. If none do, the ones holding the most words.
  function rank(items, query, text, title) {
    const q = terms(query), said = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!q.length) return items;
    const got = items.map(r => {
      const all = text(r).toLowerCase(), top = title(r).toLowerCase(), hits = q.filter(w => all.includes(w)).length;
      return { r, hits, s: hits * 100 + q.filter(w => top.includes(w)).length * 5 + said.filter(w => (' ' + top + ' ').includes(' ' + w + ' ')).length + (r.id.toLowerCase() === q[0] ? 60 : r.id.toLowerCase().startsWith(q[0]) ? 20 : 0) };
    }).filter(x => x.hits), most = Math.max(0, ...got.map(x => x.hits));
    return got.filter(x => x.hits === most && (most === q.length || most > 1)).sort((a, b) => b.s - a.s).map(x => x.r);
  }
  const search = (rules, query) => rank(rules, query, r => [r.id, r.label, r.title, r.short, r.plain, ...r.quotes.map(x => x.text), ...(r.tags || []), ...(r.qa || []).map(x => 'q&a ' + x.id + ' ' + x.text)].join(' '), r => r.title + ' ' + (r.tags || []).join(' '));
  const findCases = (cases, query) => rank(cases, query, c => [c.title, c.words, c.rule, c.say].join(' '), c => c.title);

  // Combine progress from two devices. A later reset wins over everything saved before it.
  function merge(a, b) {
    const num = v => Math.max(0, +v || 0), ra = num(a.reset), rb = num(b.reset);
    if (ra !== rb) return Object.assign(blank(), ra > rb ? a : b);
    const most = k => { const o = {}; for (const s of [a, b]) for (const [i, v] of Object.entries(s[k] || {})) o[i] = Math.max(o[i] || 0, num(v)); return o; };
    const known = {};
    for (const s of [a, b]) for (const [i, v] of Object.entries(s.known || {})) {
      const x = { level: Math.min(3, num(v.level)), day: String(v.day || '') }, o = known[i];
      if (!o || x.level > o.level || (x.level === o.level && x.day > o.day)) known[i] = x;
    }
    const newer = num(a.at) >= num(b.at) ? a : b;
    return { xp: Math.max(num(a.xp), num(b.xp)), best: Math.max(num(a.best), num(b.best)), days: most('days'), done: most('done'), known, miss: newer.miss || {}, at: Math.max(num(a.at), num(b.at)), reset: ra };
  }

  // The newest scheduled manual that is out (from the day after release) but not in the app yet.
  function overdue(manual, now) {
    const today = dayKey(now);
    return manual.schedule.filter(v => today > v.release && parseFloat(v.version) > parseFloat(manual.version)).pop() || null;
  }

  // Split a quote into 3 to 6 phrases to put back in order.
  function chunk(text) {
    const w = text.split(/\s+/), n = Math.max(3, Math.min(6, Math.round(w.length / 4))), out = [];
    for (let i = 0; i < n; i++) out.push(w.slice(Math.round(i * w.length / n), Math.round((i + 1) * w.length / n)).join(' '));
    return out;
  }

  const family = id => id.replace(/\d+$/, '');
  // Wrong answers come from the same rule family first, so the number itself has to be known.
  function decoys(rule, rules, n, rnd) {
    const rest = shuffle(rules.filter(r => r.id !== rule.id), rnd);
    return [...rest.filter(r => family(r.id) === family(rule.id)), ...rest.filter(r => family(r.id) !== family(rule.id))].slice(0, n);
  }
  const askNumber = (rule, rules, rnd) => ({ id: 'num:' + rule.id, rule: rule.id, type: 'number', prompt: rule.plain, options: [rule, ...decoys(rule, rules, 3, rnd)].map(r => r.id), why: rule.title + '.' });
  const askName = (rule, rules, rnd) => ({ id: 'name:' + rule.id, rule: rule.id, type: 'choice', prompt: 'What is [[' + rule.id + ']] about?', options: [rule, ...decoys(rule, rules, 3, rnd)].map(r => r.short), why: rule.plain });

  // A lesson on one rule. It ends with recall; once you know the rule a little, it starts with recall too.
  function drill(rule, rules, authored, level, rnd) {
    const recall = k => ({ id: k + ':' + rule.id, rule: rule.id, type: 'recall' });
    const order = { id: 'order:' + rule.id, rule: rule.id, type: 'order', quote: rule.quotes[0], parts: chunk(rule.quotes[0].text), why: 'That is the line to say to a ref, word for word.' };
    return [...(level ? [recall('first')] : []), order, askNumber(rule, rules, rnd), ...shuffle(authored, rnd).slice(0, 3), askName(rule, rules, rnd), recall('last')];
  }

  // Three good drills on three different days means you know it. Cramming in one day counts once.
  function learnRule(state, id, firstTry, total, now) {
    const k = state.known[id] || { level: 0, day: '' }, today = dayKey(now);
    if (firstTry / total >= 0.8 && k.day !== today) state.known[id] = { level: Math.min(3, k.level + 1), day: today };
    return (state.known[id] || k).level;
  }

  // The least known rule you haven't already moved up today.
  function ruleOfDay(state, rules, now) {
    const lv = r => (state.known[r.id] || { level: 0 }).level, today = dayKey(now);
    const open = rules.filter(r => (state.known[r.id] || {}).day !== today);
    return (open.length ? open : rules).reduce((a, b) => lv(b) < lv(a) ? b : a);
  }

  const api = { blank, streak, shuffle, mix, record, due, finish, search, findCases, merge, overdue, chunk, family, askNumber, askName, drill, learnRule, ruleOfDay, dayKey, GAPS };
  if (typeof module !== 'undefined') module.exports = api; else root.Engine = api;
})(this);
