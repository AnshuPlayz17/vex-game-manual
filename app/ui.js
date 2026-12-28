(function () {
  const E = Engine, { manual, rules } = RULES, { units, refs } = COURSE;
  const $ = s => document.querySelector(s);
  const view = $('#view'), top = $('#top'), tabs = $('#tabs');
  const ruleBy = Object.fromEntries(rules.map(r => [r.id, r]));
  const lessons = units.flatMap(u => u.lessons);
  const qBy = Object.fromEntries([...lessons.flatMap(l => l.questions), ...refs].map(q => [q.id, q]));

  const KEY = 'cite-it';
  let state = E.blank();
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (_) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const label = id => (ruleBy[id] || {}).label || `&lt;${esc(id)}&gt;`;
  const tag = id => `<span class="tag">${label(id)}</span>`;
  // In authored text, [[SG10]] becomes a rule tag.
  const rich = s => esc(s).replace(/\[\[(\w+)\]\]/g, (_, id) => ruleBy[id] ? `<a class="tag" href="#rule-${id}">${label(id)}</a>` : tag(id));
  const flat = s => esc(s).replace(/\[\[(\w+)\]\]/g, (_, id) => tag(id));

  const ICON = {
    learn: '<path d="M5 20c0-5 14-3 14-8S5 9 5 4"/><circle cx="5" cy="20" r="1.5"/>',
    refs: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
    review: '<path d="M4 12a8 8 0 1 0 3-6M7 2v4h4"/>',
    rules: '<path d="M5 4h14v16H5zM9 4v16M12 9h4M12 13h4"/>',
    check: '<path d="M5 13l4 4L19 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', play: '<path d="M9 6l9 6-9 6z" fill="currentColor"/>'
  };
  const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

  function chrome(name) {
    const inSession = name === 'play';
    top.hidden = tabs.hidden = inSession;
    if (inSession) return;
    const s = E.streak(state, Date.now()), n = E.due(state, Date.now()).filter(id => qBy[id]).length;
    top.innerHTML = `<a class="brand" href="#learn"><i class="stripes"></i>Cite It</a>
      <span class="stat"><b>${s}</b> day streak</span><span class="stat"><b>${state.xp}</b> XP</span>`;
    tabs.innerHTML = [['learn', 'Learn'], ['refs', 'Ref talk'], ['review', 'Review'], ['rules', 'Rules']].map(([k, t]) =>
      `<a href="#${k}" ${k === name ? 'aria-current="page"' : ''}>${icon(k)}<span>${t}</span>${k === 'review' && n ? `<em aria-label="${n} due">${n}</em>` : ''}</a>`).join('');
  }

  /* ---------- pages ---------- */
  function learn() {
    const next = lessons.find(l => !(l.id in state.done));
    view.innerHTML = units.map((u, i) => `
      <section class="unit">
        <div class="unit-head"><h2>${esc(u.title)}</h2><p>${esc(u.blurb)}</p></div>
        <ol class="path">${u.lessons.map((l, j) => {
          const d = state.done[l.id], cls = d != null ? 'done' : l === next ? 'next' : '';
          return `<li style="--x:${[0, 1, 1.6, 1, 0, -1, -1.6, -1][(j + i * 2) % 8]}"><a class="node ${cls}" href="#lesson-${l.id}">
            <span class="disc">${icon(d != null ? 'check' : 'play')}</span>
            <span class="lbl"><b>${esc(l.title)}</b><small>${d != null ? `Best ${d}%` : l === next ? 'Start here' : l.rules.map(label).join(' ')}</small></span></a></li>`;
        }).join('')}</ol>
      </section>`).join('') + versionNote();
  }

  const versionNote = () => `<p class="note">Quotes are from manual version ${manual.version} (${manual.date}). A new version replaces it during the season, so check the <a href="${manual.url}">current manual</a> before an event. This is an unofficial study app with no connection to VEX Robotics or event organizers.</p>`;
  const day = iso => { const [y, m, d] = iso.split('-'); return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); };
  const lateNote = v => `<div class="upd late"><b>This app still uses manual ${manual.version}</b><p>Version ${v.version} was due out on ${day(v.release)}. Events use it from ${day(v.effective)}. Check the <a href="${manual.url}">current manual</a> before you quote a rule.</p></div>`;
  const updated = r => r.changed ? `<div class="upd"><b>Changed in ${esc(r.changed)}</b><p>${rich(r.now)}</p></div>` : '';

  function refPage() {
    const t = COURSE.talk;
    view.innerHTML = `<h1>Ref talk</h1><p class="lead">${rich(t.lead)}</p>
      <div class="panel"><h2>Before you say anything</h2><ul class="list">${t.how.map(x => `<li>${rich(x)}</li>`).join('')}</ul></div>
      <h2>Practice a call</h2><p>Sometimes the ref is right. Part of the skill is spotting that.</p>
      <ul class="rows">${refs.map(q => `<li><a href="#ref-${q.id}"><span>${esc(q.title)}</span>${state.done[q.id] != null ? `<span class="ok">${icon('check')}</span>` : ''}</a></li>`).join('')}</ul>`;
  }

  function reviewPage() {
    const now = Date.now(), all = Object.keys(state.miss).filter(id => qBy[id]), due = E.due(state, now).filter(id => qBy[id]);
    const soon = all.length ? Math.min(...all.map(id => state.miss[id].due)) : 0;
    view.innerHTML = `<h1>Review</h1>` + (due.length
      ? `<p class="lead">${due.length === 1 ? '1 question you missed is' : due.length + ' questions you missed are'} ready to try again.</p><a class="btn" href="#play-review">Start review</a>`
      : all.length ? `<p class="lead">Nothing is due. Your next review opens ${new Date(soon).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}.</p>`
        : `<p class="lead">Questions you miss come back here, first right away, then after 1, 3 and 7 days. You haven't missed any yet.</p>`)
      + `<h2>Mixed practice</h2><p>Ten random questions from every unit.</p><a class="btn alt" href="#play-mix">Start mixed practice</a>`;
  }

  function rulesPage() {
    view.innerHTML = `<h1>Rules</h1>
      <label class="search"><span class="sr">Search rules</span><input id="q" type="search" placeholder="SG10, pinning, entanglement" autocomplete="off" autocapitalize="off"></label>
      <div id="hits"></div>${versionNote()}`;
    const draw = () => {
      const hits = E.search(rules, $('#q').value);
      $('#hits').innerHTML = hits.length
        ? `<ul class="rows">${hits.map(r => `<li><a href="#rule-${r.id}">${tag(r.id)}<span>${esc(r.title)}</span>${r.changed ? '<small class="chg">Changed</small>' : ''}</a></li>`).join('')}</ul>`
        : `<p>No rule here matches that. Try a rule number or one plain word, or check the <a href="${esc(manual.url)}">full manual</a>.</p>`;
    };
    $('#q').oninput = draw; draw();
  }

  const quotes = r => r.quotes.map(q => `<blockquote><p>${esc(q.text)}</p><cite>${label(r.id)}${q.part ? ', ' + esc(q.part) : ''}. Version ${manual.version}, p. ${esc(q.page)}</cite></blockquote>`).join('');

  function rulePage(id) {
    const r = ruleBy[id];
    if (!r) return location.replace('#rules');
    view.innerHTML = `<a class="back" href="#rules">All rules</a>
      <h1>${tag(r.id)} ${esc(r.title)}</h1><p class="lead">${rich(r.plain)}</p>
      <h2>Quote it</h2>${quotes(r)}${updated(r)}
      ${r.legal ? `<h2>What it doesn't ban</h2><ul class="list">${r.legal.map(x => `<li>${rich(x)}</li>`).join('')}</ul>` : ''}
      ${r.penalty ? `<h2>What it costs</h2><p>${rich(r.penalty)}</p>` : ''}
      ${r.qa ? `<h2>Official Q&amp;A</h2><ul class="list">${r.qa.map(x => `<li><b>Q&amp;A ${x.id}.</b> ${rich(x.text)}</li>`).join('')}</ul>` : ''}
      <p><a href="${manual.url}">Read the full rule in the manual</a></p>`;
  }

  /* ---------- sessions ---------- */
  function lessonIntro(id) {
    const l = lessons.find(x => x.id === id);
    if (!l) return location.replace('#learn');
    chrome('play');
    view.innerHTML = `<div class="session"><div class="bar"><a class="quit" href="#learn" aria-label="Quit lesson">${icon('x')}</a></div>
      <h1>${esc(l.title)}</h1><p class="lead">Read these first. The questions use this wording.</p>
      ${l.rules.map(x => ruleBy[x]).map(r => `<article class="panel"><h2>${tag(r.id)} ${esc(r.title)}</h2><p>${flat(r.plain)}</p>${quotes(r)}${updated(r)}</article>`).join('')}</div>
      <div class="foot"><div><button class="btn" id="go">Start questions</button></div></div>`;
    $('#go').onclick = () => session(E.shuffle(l.questions), { lessonId: l.id, home: '#learn' });
  }

  function session(list, opt) {
    chrome('play');
    if (!list.length) return location.replace(opt.home);
    const total = list.length, queue = list.map(q => ({ q, retry: false }));
    let cleared = 0, firstTry = 0;

    function next() {
      if (!queue.length) return end();
      const { q, retry } = queue.shift();
      view.innerHTML = `<div class="session"><div class="bar"><a class="quit" href="${opt.home}" aria-label="Quit">${icon('x')}</a>
        <div class="meter" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${cleared}"><i style="transform:scaleX(${cleared / total})"></i></div></div>
        <div id="q">${retry ? '<p class="again">One you missed. Try again.</p>' : ''}</div></div><div class="foot" id="foot" aria-live="polite"></div>`;
      scrollTo(0, 0);
      (q.type === 'match' ? match : q.type === 'argue' ? argue : choice)(q, $('#q'), right => {
        if (right) { cleared++; if (!retry) firstTry++; }
        else queue.push({ q, retry: true });
        E.record(state, q, right, Date.now(), opt.review && !retry);
        save();
        verdict(q, right);
      });
      view.focus({ preventScroll: true });
    }

    function verdict(q, right) {
      const r = ruleBy[q.rule], f = $('#foot');
      f.className = 'foot ' + (right ? 'good' : 'bad');
      f.innerHTML = `<div><h2>${right ? 'Correct' : 'Not quite'}</h2><p>${flat(q.why)}</p>
        ${r ? `<p class="cite">Cite ${tag(r.id)}, ${esc(r.title)}</p>` : ''}<button class="btn" id="go">Continue</button></div>`;
      $('#go').onclick = next; $('#go').focus({ preventScroll: true });
      // Leave room so the fixed footer never hides the last answer.
      view.style.setProperty('--foot', f.offsetHeight + 'px');
    }

    function end() {
      const xp = E.finish(state, opt.lessonId, firstTry, total, Date.now());
      save();
      const s = E.streak(state, Date.now());
      view.innerHTML = `<div class="session end"><i class="stripes big"></i><h1>${firstTry === total ? 'Clean run' : 'Done'}</h1>
        <p class="lead">${firstTry} of ${total} right first time. You earned ${xp} XP and your streak is ${s} ${s === 1 ? 'day' : 'days'}.</p>
        ${firstTry < total ? '<p>The ones you missed are waiting in Review.</p>' : ''}</div>
        <div class="foot"><div><a class="btn" href="${opt.home}">Continue</a></div></div>`;
      view.focus({ preventScroll: true });
    }
    next();
  }

  function pick(box, options, done) {
    // Shared by single questions and each step of an argument.
    box.innerHTML = options.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${flat(o.text)}</span></button>`).join('');
    const bs = [...box.children];
    bs.forEach((b, i) => b.onclick = () => {
      bs.forEach((x, j) => { x.disabled = true; if (options[j].right) x.classList.add('right'); });
      if (!options[i].right) b.classList.add('wrong');
      done(options[i].right, options[i]);
    });
  }

  function choice(q, box, done) {
    let opts, head;
    if (q.type === 'call') {
      const legal = q.answer === 'legal';
      opts = [{ text: 'Legal', right: legal }, { text: 'Violation', right: !legal }];
      head = `<p class="ask">What's the call?</p><h1 class="scene">${flat(q.prompt)}</h1>`;
    } else {
      opts = E.mix(q.options);
      head = q.type === 'cloze'
        ? `<p class="ask">Complete the rule ${q.hideRule ? '' : tag(q.rule)}</p><blockquote class="cloze"><p>${esc(q.text).replace('___', '<span class="gap"><span class="sr">blank</span></span>')}</p></blockquote>`
        : `<h1 class="scene">${flat(q.prompt)}</h1>`;
    }
    box.insertAdjacentHTML('beforeend', head + `<div class="opts ${q.type}"></div>`);
    pick(box.querySelector('.opts'), opts, (right) => {
      const g = box.querySelector('.gap'); if (g) { g.textContent = q.options[0]; g.classList.add('full'); }
      done(right);
    });
  }

  function match(q, box, done) {
    const ids = E.shuffle(q.rules), names = E.shuffle(q.rules);
    box.insertAdjacentHTML('beforeend', `<h1 class="scene">Match each number to its rule</h1><div class="match">
      <div>${ids.map(i => `<button class="opt" data-k="id" data-v="${i}">${label(i)}</button>`).join('')}</div>
      <div>${names.map(i => `<button class="opt" data-k="name" data-v="${i}">${esc(ruleBy[i].short || ruleBy[i].title)}</button>`).join('')}</div></div>`);
    let sel = null, left = q.rules.length, slips = 0;
    box.querySelectorAll('.match .opt').forEach(b => b.onclick = () => {
      if (!sel || sel.dataset.k === b.dataset.k) {
        if (sel) { sel.classList.remove('sel'); sel.setAttribute('aria-pressed', 'false'); }
        sel = sel === b ? null : b;
        if (sel) { sel.classList.add('sel'); sel.setAttribute('aria-pressed', 'true'); }
        return;
      }
      const a = sel; sel = null; a.classList.remove('sel'); a.setAttribute('aria-pressed', 'false');
      if (a.dataset.v === b.dataset.v) {
        [a, b].forEach(x => { x.disabled = true; x.classList.add('right'); });
        if (!--left) done(slips < 2);
      } else {
        slips++;
        [a, b].forEach(x => { x.classList.add('wrong'); setTimeout(() => x.classList.remove('wrong'), 500); });
      }
    });
  }

  function argue(q, box, done) {
    box.insertAdjacentHTML('beforeend', `<p class="ask">${flat(q.scene)}</p>
      <div class="talk"><div class="say ref"><i class="stripes" title="Head Referee"></i><p>${flat(q.ref)}</p></div></div>
      <h1 class="scene step"></h1><div class="opts"></div>`);
    const talk = box.querySelector('.talk'); let i = 0, clean = true;
    (function step() {
      const s = q.steps[i];
      box.querySelector('.step').textContent = s.prompt;
      pick(box.querySelector('.opts'), E.mix(s.options), right => {
        if (!right) clean = false;
        const last = i === q.steps.length - 1;
        setTimeout(() => {
          if (!box.isConnected) return;
          if (s.say !== false) talk.insertAdjacentHTML('beforeend', `<div class="say you"><p>${flat(s.options[0])}</p></div>`);
          if (s.reply) talk.insertAdjacentHTML('beforeend', `<div class="say ref"><i class="stripes"></i><p>${flat(s.reply)}</p></div>`);
          if (last) { box.querySelector('.step').remove(); box.querySelector('.opts').remove(); done(clean); }
          else { i++; step(); }
        }, right ? 500 : 1800);
      });
    })();
  }

  /* ---------- router ---------- */
  function route() {
    const [, name, arg] = /^([a-z]*)-?(.*)$/.exec(location.hash.slice(1)) || [];
    view.style.removeProperty('--foot');
    if (name === 'lesson') lessonIntro(arg);
    else if (name === 'ref') { const q = refs.find(x => x.id === arg); q ? session([q], { lessonId: q.id, home: '#refs' }) : location.replace('#refs'); }
    else if (name === 'play') arg === 'review'
      ? session(E.due(state, Date.now()).map(id => qBy[id]).filter(Boolean).slice(0, 15), { review: true, home: '#review' })
      : session(E.shuffle(lessons.flatMap(l => l.questions)).slice(0, 10), { home: '#review' });
    else {
      chrome(name === 'rule' ? 'rules' : name || 'learn');
      ({ learn, refs: refPage, review: reviewPage, rules: rulesPage, rule: () => rulePage(arg) }[name] || learn)();
      const late = E.overdue(manual, Date.now());
      if (late) view.insertAdjacentHTML('afterbegin', lateNote(late));
    }
    scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  addEventListener('keydown', e => {
    if (e.target.matches('input') || e.metaKey || e.ctrlKey || e.altKey) return;
    const b = document.querySelectorAll('.opts .opt:not(:disabled)')[+e.key - 1];
    if (b) b.click();
  });
  route();
  if ('serviceWorker' in navigator && location.protocol.startsWith("http") && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
