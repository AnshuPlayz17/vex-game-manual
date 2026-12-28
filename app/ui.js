(function () {
  const E = Engine, { manual, rules } = RULES, { units, refs } = COURSE, cases = CASES;
  const $ = s => document.querySelector(s);
  const view = $('#view'), top = $('#top'), tabs = $('#tabs');
  const ruleBy = Object.fromEntries(rules.map(r => [r.id, r]));
  const lessons = units.flatMap(u => u.lessons.map(l => Object.assign(l, { art: u.art })));
  const questions = lessons.flatMap(l => l.questions);
  const qBy = Object.fromEntries([...questions, ...refs].map(q => [q.id, q]));

  const KEY = 'cite-it';
  let state = E.blank();
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (_) {}
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} };
  let later = 0, saved = '';
  const save = () => { state.at = Date.now(); write(); if (Account.user()) { clearTimeout(later); later = setTimeout(push, 1500); } };
  // Saves to the account. Without a connection it stays on this device and goes up next time.
  const push = () => Account.sync().then(() => { saved = Account.user() ? 'Saved to your account' : ''; }, () => { saved = 'Saved on this device. It goes to your account when you\'re back online.'; })
    .then(() => { const n = $('#saved'); if (n) n.textContent = saved; });
  Account.start({ get: () => state, set: s => { state = s; write(); } });
  const now = () => Date.now();
  const level = id => (state.known[id] || { level: 0 }).level;
  const dueIds = () => E.due(state, now()).filter(id => qBy[id]);

  /* ---------- text ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const label = id => esc((ruleBy[id] || {}).label || id);
  const tag = id => `<span class="tag">${label(id)}</span>`;
  // In authored text, [[SG10]] becomes a rule number.
  const rich = s => esc(s).replace(/\[\[(\w+)\]\]/g, (_, id) => ruleBy[id] ? `<a class="tag" href="#rule-${id}">${label(id)}</a>` : tag(id));
  const flat = s => esc(s).replace(/\[\[(\w+)\]\]/g, (_, id) => tag(id));
  const many = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;

  const ICON = {
    learn: '<path d="M4 6.5C6.5 5 9.5 5 12 7v12c-2.500-2-5.500-2-8-.5zM20 6.500C17.500 5 14.500 5 12 7v12c2.500-2 5.500-2 8-.5z"/>',
    drills: '<path d="M13 3L5 13.500h6L10 21l9-11h-6.500z"/>',
    refs: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-5 4v-4H6a2 2 0 0 1-2-2z"/>',
    rules: '<path d="M8 6h12M8 12h12M8 18h12M3.500 6h.01M3.500 12h.01M3.500 18h.01"/>',
    check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', next: '<path d="M9 5l7 7-7 7"/>', back: '<path d="M15 5l-7 7 7 7"/>',
    flag: '<path d="M6 21V4h12l-3 4.500L18 13H6"/>', flame: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2.500 1.500-4 2.500-5 .5 1.500 1.500 2 2 2C11 8 10.500 5.500 12 3z"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 2M9.500 2.500h5"/>', redo: '<path d="M4 12a8 8 0 1 0 2.500-5.800M6 2.500v4h4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>', search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>', dice: '<path d="M4 7h4l8 10h4M4 17h4l2.500-3M13.500 10L16 7h4M18 4.500L20.500 7 18 9.500M18 14.500l2.500 2.500-2.500 2.500"/>'
  };
  const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
  const bars = id => { const n = level(id); return `<span class="bars" role="img" aria-label="${n} of 3 days">${[1, 2, 3].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`; };

  /* ---------- frame ---------- */
  const TABS = [['learn', 'Learn'], ['drills', 'Drills'], ['refs', 'Ref talk'], ['rules', 'Look up']];
  function chrome(name) {
    document.body.classList.toggle('playing', name === 'play');
    top.hidden = tabs.hidden = name === 'play';
    if (name === 'play') return;
    const s = E.streak(state, now()), n = dueIds().length, brand = '<a class="brand" href="#learn"><i class="stripes"></i>Cite It</a>';
    top.innerHTML = `${brand}<span class="stat${s ? ' lit' : ''}">${icon('flame')}<b>${s}</b><span class="sr"> day streak</span></span><span class="stat"><b>${state.xp}</b> XP</span><a class="me" href="#account" aria-label="${Account.user() ? 'Your account' : 'Log in'}"${name === 'account' ? ' aria-current="page"' : ''}>${icon('user')}</a>`;
    tabs.innerHTML = brand + TABS.map(([k, t]) =>
      `<a href="#${k}"${k === name ? ' aria-current="page"' : ''}>${icon(k)}<span>${t}</span>${k === 'drills' && n ? `<em>${n}<span class="sr"> to review</span></em>` : ''}</a>`).join('');
  }
  const row = (href, lead, title, sub, end) => `<li><a class="row" href="${href}">${lead}<span class="grow"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${end || icon('next')}</a></li>`;
  const card = (href, ic, title, sub, end) => `<a class="card row" href="${href}"><span class="badge">${icon(ic)}</span><span class="grow"><b>${title}</b><small>${sub}</small></span>${end || icon('next')}</a>`;

  const day = iso => { const [y, m, d] = iso.split('-'); return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); };
  const lateNote = v => `<div class="notice"><b>This app still uses manual ${manual.version}</b><p>Version ${v.version} was due out on ${day(v.release)}. Events use it from ${day(v.effective)}. Check the <a href="${manual.url}">current manual</a> before you quote a rule.</p></div>`;
  const versionNote = () => `<p class="note">Quotes are from manual version ${manual.version} (${manual.date}). A new version replaces it during the season, so check the <a href="${manual.url}">current manual</a> before an event. This is an unofficial study app with no connection to VEX Robotics or event organizers.</p>`;

  /* ---------- tabs ---------- */
  function week() {
    const d = new Date(), start = new Date(d.getFullYear(), d.getMonth(), d.getDate() - d.getDay());
    return `<ol class="week" aria-label="This week">${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((n, i) => {
      const on = state.days[E.dayKey(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))];
      return `<li class="${on ? 'on' : ''}${i === d.getDay() ? ' today' : ''}"><span aria-hidden="true">${n[0]}</span><i>${on ? icon('check') : ''}</i><span class="sr">${n}: ${on ? 'practiced' : 'no practice'}</span></li>`;
    }).join('')}</ol>`;
  }

  function learn() {
    const next = lessons.find(l => !(l.id in state.done)), r = E.ruleOfDay(state, rules, now()), n = dueIds().length;
    view.innerHTML = `<h1 class="sr">Learn</h1>
      <a class="hero" href="${next ? '#lesson-' + next.id : '#play-mix'}"><span class="hero-text"><small>${next ? (Object.keys(state.done).length ? 'Up next' : 'Start here') : 'All lessons done'}</small>
        <b>${esc(next ? next.title : 'Mixed practice')}</b><span>${next ? many(next.questions.length, 'question') : '10 random questions'}</span><span class="pill">${next ? 'Start lesson' : 'Start'}</span></span>${ART(next ? next.art : 'ref')}</a>
      ${week()}
      <div class="stack">${card('#drill-' + r.id, 'drills', `Today's rule: ${label(r.id)}`, esc(r.short), bars(r.id))}
      ${n ? card('#play-review', 'redo', 'Review', many(n, 'question') + ' you missed') : ''}</div>
      <div class="units">${units.map(u => {
        const done = u.lessons.filter(l => l.id in state.done).length;
        return `<section class="unit"><header>${ART(u.art)}<div><h2>${esc(u.title)}</h2><p>${esc(u.blurb)}</p></div><span class="count">${done}/${u.lessons.length}<span class="sr"> lessons done</span></span></header>
        <ol class="path">${u.lessons.map(l => {
          const d = state.done[l.id], cls = d != null ? 'done' : l === next ? 'next' : '';
          return `<li><a class="node ${cls}" href="#lesson-${l.id}"><span class="dot">${d != null ? icon('check') : ''}</span><span class="grow"><b>${esc(l.title)}</b><small>${l.rules.map(label).join(', ')}</small></span>${d != null ? `<span class="score">${d}%</span>` : icon('next')}</a></li>`;
        }).join('')}</ol></section>`;
      }).join('')}</div>${versionNote()}`;
  }

  const GROUPS = [['SG', 'Game rules'], ['GG', 'General rules'], ['SC', 'Scoring'], ['T', 'Refs and appeals'], ['AppC', 'Violations'], ['S', 'Safety'], ['G', 'Conduct'], ['R', 'Robot rules'], ['RSC', 'Robot Skills']];
  const grouped = draw => GROUPS.map(([f, t]) => {
    const list = rules.filter(r => E.family(r.id) === f).sort((a, b) => a.id.slice(f.length) - b.id.slice(f.length));
    return `<section><h2 class="group">${t}</h2>${draw(list)}</section>`;
  }).join('');

  function drillsPage() {
    const due = dueIds().length, all = Object.keys(state.miss).filter(id => qBy[id]), cold = rules.filter(r => level(r.id) === 3).length;
    const soon = all.length && !due ? new Date(Math.min(...all.map(id => state.miss[id].due))).toLocaleDateString('en-US', { weekday: 'long' }) : '';
    view.innerHTML = `<h1>Drills</h1><p class="lead">Get rules to the top of your head.</p>
      <div class="stack">${card('#speed', 'clock', 'Speed round', state.best ? `60 seconds. Your best is ${state.best}` : '60 seconds. Match rules to numbers')}
      ${due ? card('#play-review', 'redo', 'Review', many(due, 'question') + ' you missed') : `<div class="card row plain"><span class="badge">${icon('redo')}</span><span class="grow"><b>Review</b><small>${soon ? `Nothing due. More on ${soon}` : 'Questions you miss come back here'}</small></span></div>`}
      ${card('#play-mix', 'dice', 'Mixed practice', '10 random questions')}</div>
      <div class="split"><h2>One rule at a time</h2><span class="count">${cold}/${rules.length} known</span></div>
      <p>Pass a rule's lesson on three different days to fill its bars.</p>
      ${grouped(list => `<div class="tiles">${list.map(r => `<a class="tile${level(r.id) === 3 ? ' cold' : ''}" href="#drill-${r.id}"><b>${r.label ? 'App. C' : r.id}</b><small>${esc(r.short)}</small>${bars(r.id)}</a>`).join('')}</div>`)}`;
  }

  function refPage() {
    const t = COURSE.talk;
    view.innerHTML = `<h1>Ref talk</h1><p class="lead">Practice the conversation. Sometimes the ref is right, and spotting that is part of the skill.</p>
      <ul class="list">${refs.map(q => { const d = state.done[q.id] != null; return row('#ref-' + q.id, '<i class="stripes"></i>', esc(q.title), '', d ? `<span class="tick">${icon('check')}<span class="sr">Done</span></span>` : ''); }).join('')}</ul>
      <h2>Before you say anything</h2><p>${rich(t.lead)}</p><ol class="steps">${t.how.map(x => `<li><span>${rich(x)}</span></li>`).join('')}</ol>`;
  }

  // Kept so Back returns to the same search.
  let asked = '', every = false;
  const num = r => `<span class="num">${r.label ? 'App. C' : r.id}</span>`;
  function rulesPage() {
    view.innerHTML = `<h1>Look up</h1><p class="lead">Find the rule and the line to say.</p><label class="search">${icon('search')}<span class="sr">Search situations and rules</span><input id="find" type="search" placeholder="What happened? Like: pinned us" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
      <div class="seg" role="group" aria-label="Show"><button data-all="">Situations</button><button data-all="1">All rules</button></div>
      <div id="hits" aria-live="polite"></div>
      <p class="note">During a Match, the manual lets you have a phone in the Alliance Station only in airplane mode. See ${rich('[[GG1]]')}.</p>${versionNote()}`;
    const ruleList = rs => `<ul class="list">${rs.map(r => row('#rule-' + r.id, num(r), esc(r.title), r.changed ? `Changed in ${esc(r.changed)}` : '')).join('')}</ul>`;
    const caseList = cs => `<ul class="list">${cs.map(c => row('#case-' + c.id, num(ruleBy[c.rule]), esc(c.title))).join('')}</ul>`;
    const part = (t, body) => `<section><h2 class="group">${t}</h2>${body}</section>`;
    const input = $('#find'), seg = view.querySelectorAll('.seg button');
    const draw = () => {
      asked = input.value;
      view.querySelector('.seg').hidden = !!asked.trim();
      seg.forEach(b => b.setAttribute('aria-pressed', !!b.dataset.all === every));
      if (!asked.trim()) { $('#hits').innerHTML = every ? grouped(ruleList) : [...new Set(cases.map(c => c.group))].map(g => part(g, caseList(cases.filter(c => c.group === g)))).join(''); return; }
      const cs = E.findCases(cases, asked), rs = E.search(rules, asked), found = [cs.length && part('Situations', caseList(cs)), rs.length && part('Rules', ruleList(rs))].filter(Boolean);
      if (/^\W*[a-z]{1,3}\d/i.test(asked)) found.reverse();
      $('#hits').innerHTML = found.join('') || `<div class="empty"><b>No match for "${esc(asked)}"</b><p>Try a rule number or one plain word, or look in the <a href="${manual.url}">full manual</a>.</p></div>`;
    };
    seg.forEach(b => b.onclick = () => { every = !!b.dataset.all; draw(); });
    input.value = asked; input.oninput = draw; draw();
  }

  // One situation: the line to say, the quote behind it, and when it holds up.
  function casePage(id) {
    const c = cases.find(x => x.id === id);
    if (!c) return location.replace('#rules');
    const r = ruleBy[c.rule];
    view.innerHTML = `<a class="back" href="#rules">${icon('back')}Look up</a><h1>${esc(c.title)}</h1>
      <h2 class="group">Say this</h2><p class="line">${rich(c.say)}</p>
      <div class="pair"><a class="btn" href="#show-${r.id}-${c.q}">Show the ref</a><a class="btn alt" href="#rule-${r.id}">Full rule</a></div>
      <h2 class="group">Only if</h2><p>${rich(c.only)}</p>
      ${c.they ? `<h2 class="group">If they push back</h2><div class="talk"><div class="say ref"><i class="stripes"></i><span class="sr">Ref: </span><p>${rich(c.they)}</p></div><div class="say you"><span class="sr">You: </span><p>${rich(c.back)}</p></div></div>` : ''}
      <h2 class="group">The rule</h2>${quote(r, r.quotes[c.q], true)}`;
  }

  // Large type to hold up to a ref.
  function showPage(arg) {
    const [id, n] = arg.split('-'), r = ruleBy[id], q = r && r.quotes[+n || 0];
    if (!q) return location.replace('#rules');
    chrome('play');
    view.innerHTML = `<div class="session show"><div class="bar"><a class="quit" href="#rule-${id}" aria-label="Close">${icon('x')}</a></div><div id="q"><p class="huge">${label(id)}</p><p class="ask">${esc(r.title)}</p>
      <blockquote><p>${esc(q.text)}</p></blockquote><p class="where"><b>Page ${esc(q.page)}</b>${q.part ? ', ' + esc(q.part) : ''}<br>Game Manual ${manual.version}, ${manual.date}</p></div>
      <div class="foot"><a class="btn alt" href="${manual.url}">Open the official manual</a></div></div>`;
    view.querySelector('.quit').onclick = e => { if (came) { e.preventDefault(); history.back(); } };
  }

  /* ---------- one rule ---------- */
  const quote = (r, q, big) => `<blockquote${big ? ' class="big"' : ''}><p>${esc(q.text)}</p><cite>${label(r.id)}${q.part ? ', ' + esc(q.part) : ''}, page ${esc(q.page)}</cite></blockquote>`;
  const changed = r => r.changed ? `<div class="notice"><b>Changed in ${esc(r.changed)}</b><p>${rich(r.now)}</p></div>` : '';

  function rulePage(id) {
    const r = ruleBy[id];
    if (!r) return location.replace('#rules');
    const [first, ...rest] = r.quotes;
    view.innerHTML = `<a class="back" href="#rules">${icon('back')}Rules</a>
      <p class="huge">${label(r.id)}</p><h1>${esc(r.title)}</h1><p class="lead">${rich(r.plain)}</p>
      ${quote(r, first, true)}
      <div class="pair"><a class="btn" href="#show-${r.id}-0">Show the ref</a><a class="btn alt" href="#drill-${r.id}">Drill it</a></div>
      ${changed(r)}
      ${r.legal ? `<h2>What it doesn't ban</h2><ul class="ticks">${r.legal.map(x => `<li>${icon('check')}<span>${rich(x)}</span></li>`).join('')}</ul>` : ''}
      ${r.penalty ? `<h2>What it costs</h2><p>${rich(r.penalty)}</p>` : ''}
      ${rest.length ? `<h2>More lines to quote</h2>${rest.map(q => quote(r, q)).join('')}` : ''}
      ${r.qa ? `<h2>Official Q&amp;A</h2><dl class="qa">${r.qa.map(x => `<dt>${x.id}</dt><dd>${rich(x.text)}</dd>`).join('')}</dl>` : ''}
      <p class="note"><a href="${manual.url}">Read the full rule in the manual</a></p>`;
  }

  /* ---------- account and data ---------- */
  let mode = 'in';
  function accountPage(note) {
    const u = Account.user(), off = !Account.on, up = mode === 'up';
    view.innerHTML = (u ? `<h1>Your account</h1><p class="lead">${esc(u.email)}</p><p class="note" id="saved" role="status">${esc(saved || 'Your progress saves to this account.')}</p><button class="btn alt" id="out">Log out</button>`
      : `<h1>${up ? 'Create an account' : 'Log in'}</h1><p class="lead">Keep your progress on every device. You can use the app without an account.</p>
        ${off ? '<div class="notice"><b>Login isn\'t set up yet</b><p>Your progress is saved on this device for now. The setup steps are in the project\'s README.</p></div>' : ''}
        <form class="form"><fieldset${off ? ' disabled' : ''}>
          <label>Email<input name="email" type="email" autocomplete="email" autocapitalize="off" spellcheck="false" required></label>
          <label>Password<input name="password" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" ${up ? 'minlength="8" ' : ''}required>${up ? '<small>At least 8 characters</small>' : ''}</label>
          <p class="msg" role="alert"></p>
          <button class="btn">${up ? 'Create account' : 'Log in'}</button>
          ${off ? '' : `<button class="btn quiet" type="button" id="swap">${up ? 'I already have an account' : 'Create an account'}</button>`}
          ${up || off ? '' : '<button class="btn quiet" type="button" id="forgot">Forgot password</button>'}</fieldset></form>`)
      + `<h2>Your progress</h2><dl class="facts"><div><dt>XP</dt><dd>${+state.xp || 0}</dd></div><div><dt>Lessons</dt><dd>${lessons.filter(l => l.id in state.done).length}/${lessons.length}</dd></div><div><dt>Rules known</dt><dd>${rules.filter(r => level(r.id) === 3).length}/${rules.length}</dd></div></dl>
      <button class="btn danger" id="reset">Reset all progress</button><p class="note done" role="status">${note || ''}</p>${u ? '<button class="btn quiet" id="remove">Delete account</button>' : ''}`;

    $('#reset').onclick = async () => {
      if (!await confirmIt('Reset all progress?', `This erases your XP, streak, lessons and known rules${u ? ' on every device' : ''}. You can't undo it.`, 'Reset', 'Keep my progress')) return;
      state = Object.assign(E.blank(), { reset: now() }); save(); chrome('account'); accountPage('Progress reset.');
    };
    if (u) {
      $('#out').onclick = async () => {
        $('#out').disabled = true;
        try { await Account.sync(); } catch (_) {
          if (!await confirmIt('Log out without saving?', 'Your latest progress couldn\'t reach your account. Logging out removes it from this device.', 'Log out', 'Stay logged in')) { $('#out').disabled = false; return; }
        }
        clearDevice(); chrome('account'); accountPage('You\'re logged out. Your progress is in your account.');
      };
      $('#remove').onclick = async () => {
        if (!await confirmIt('Delete your account?', 'This erases your login and all saved progress. You can\'t undo it.', 'Delete', 'Keep my account')) return;
        try { await Account.remove(); clearDevice(); chrome('account'); accountPage('Account deleted.'); } catch (e) { view.querySelector('.done').textContent = e.message; }
      };
      return;
    }
    if (off) return;
    const form = view.querySelector('form'), msg = form.querySelector('.msg'), field = form.querySelector('fieldset');
    const send = async job => {
      msg.textContent = ''; field.disabled = true;
      try { await job(); } catch (e) { msg.textContent = e.message; } finally { field.disabled = false; }
    };
    form.onsubmit = e => {
      e.preventDefault();
      const email = form.email.value.trim(), password = form.password.value;
      send(async () => { await (up ? Account.signUp : Account.logIn)(email, password); saved = ''; if (location.hash === '#account') { chrome('account'); accountPage(); } });
    };
    $('#swap').onclick = () => { const email = form.email.value; mode = up ? 'in' : 'up'; accountPage(); view.querySelector('[name=email]').value = email; };
    if (!up) $('#forgot').onclick = () => { if (form.email.reportValidity()) send(async () => { await Account.forgot(form.email.value.trim()); msg.textContent = 'If that email has an account, a reset link is on its way.'; }); };
  }
  function clearDevice() { clearTimeout(later); Account.leave(); state = E.blank(); write(); saved = ''; }

  /* ---------- sessions ---------- */
  let started = false, came = false; // started: leaving would lose answers. came: Back stays in the app
  const shell = (share, home, body, foot) => `<div class="session"><div class="bar"><a class="quit" href="${home}" aria-label="Close">${icon('x')}</a>
    <div class="meter" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(share * 100)}"><i style="transform:scaleX(${share})"></i></div></div>
    <div id="q">${body}</div><div class="foot" id="foot">${foot || ''}</div></div>`;

  // Rules are read one at a time, with the extra detail folded away.
  function read(list, opt, begin) {
    chrome('play');
    let i = 0;
    (function page() {
      const r = ruleBy[list[i]], last = i === list.length - 1, [first, ...rest] = r.quotes;
      view.innerHTML = shell(0, opt.home, `<p class="ask">${list.length > 1 ? `Rule ${i + 1} of ${list.length}` : 'Read this first'}</p><p class="huge">${label(r.id)}</p><h1>${esc(r.title)}</h1><p class="lead">${flat(r.plain)}</p>${quote(r, first, true)}
        ${rest.length || r.changed ? `<details><summary>More about ${label(r.id)}${icon('next')}</summary>${rest.map(q => quote(r, q)).join('')}${changed(r)}</details>` : ''}`,
        `<button class="btn" id="go">${last ? 'Start questions' : 'Next rule'}</button>${list.length > 1 && !last ? '<button class="btn quiet" id="skip">Skip to questions</button>' : ''}`);
      $('#go').onclick = () => { if (last) begin(); else { i++; page(); } };
      if ($('#skip')) $('#skip').onclick = begin;
      settle();
    })();
  }
  const settle = () => { scrollTo(0, 0); view.focus({ preventScroll: true }); };

  function lesson(id) {
    const l = lessons.find(x => x.id === id);
    if (!l) return location.replace('#learn');
    const opt = { lessonId: l.id, home: '#learn', again: l.title };
    read(l.rules, opt, () => session(E.shuffle(l.questions), opt));
  }

  function drillRule(id) {
    const r = ruleBy[id];
    if (!r) return location.replace('#drills');
    const opt = { rule: id, home: '#drills' }, lv = level(id);
    const begin = () => session(E.drill(r, rules, questions.filter(q => q.rule === id), lv), opt);
    if (lv) begin(); else read([id], opt, begin);
  }

  function session(list, opt) {
    chrome('play');
    if (!list.length) return location.replace(opt.home);
    const total = list.length, queue = list.map(q => ({ q, retry: false })), missed = [];
    let cleared = 0, firstTry = 0;
    started = false;

    function next() {
      if (!queue.length) return end();
      const { q, retry } = queue.shift();
      view.innerHTML = shell(cleared / total, opt.home, retry ? '<p class="ask again">You missed this one. Try again.</p>' : '');
      const kind = { match, argue, recall, order, number }[q.type] || choice;
      kind(q, $('#q'), right => {
        started = true;
        if (right) { cleared++; if (!retry) firstTry++; }
        else { queue.push({ q, retry: true }); if (q.rule && !missed.includes(q.rule)) missed.push(q.rule); }
        if (qBy[q.id]) E.record(state, q, right, now(), opt.review && !retry);
        save();
        if (q.type === 'recall') next(); else verdict(q, right);
      });
      settle();
    }

    function verdict(q, right) {
      const f = $('#foot');
      $('.meter i').style.transform = `scaleX(${cleared / total})`;
      f.className = 'foot ' + (right ? 'good' : 'bad');
      f.innerHTML = `<div role="status"><h2><span class="mark">${icon(right ? 'check' : 'x')}</span>${right ? 'Correct' : 'Not quite'}${ruleBy[q.rule] ? tag(q.rule) : ''}</h2><p>${flat(q.why)}</p></div><button class="btn" id="go">Continue</button>`;
      $('#go').onclick = next; $('#go').focus({ preventScroll: true });
      if (q.type === 'argue') scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }

    function end() {
      started = false;
      const xp = E.finish(state, opt.lessonId, firstTry, total, now()), before = opt.rule && level(opt.rule);
      const lv = opt.rule && E.learnRule(state, opt.rule, firstTry, total, now());
      save();
      const share = firstTry / total;
      let head = share === 1 ? 'Clean run' : share >= .8 ? 'Nice work' : 'Finished', line = '';
      if (opt.rule) {
        head = lv === 3 ? `You know ${label(opt.rule)}` : head;
        line = lv > before ? (lv === 3 ? 'That\'s three good days. Come back now and then to keep it.' : `Day ${lv} of 3. Do it again tomorrow so it sticks.`)
          : share < .8 ? 'Get 80% right first time to fill a bar.' : lv === 3 ? 'Still sharp.' : 'You already filled today\'s bar. Come back tomorrow.';
      } else if (missed.length) line = 'The questions you missed are waiting in Drills.';
      finish({ head: esc(head).replace(/&lt;|&gt;/g, ''), line, share, center: `${firstTry}<small>of ${total}</small>`, note: 'right first time', xp, extra: opt.rule ? `<div class="bars-big">${bars(opt.rule)}</div>` : '', missed: missed.filter(m => m !== opt.rule), home: opt.home });
    }
    next();
  }

  function finish(o) {
    const s = E.streak(state, now());
    view.innerHTML = `<div class="session end"><div id="q"><div class="ring" style="--p:${o.share}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="fill" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${o.share * 100} 100"/></svg><b>${o.center}</b></div>
      <p class="ask">${o.note}</p><h1>${o.head}</h1><p class="lead">${o.line}</p>${o.extra || ''}
      <p class="gains"><span><b>+${o.xp}</b> XP</span><span><b>${s}</b> day streak</span></p>
      ${o.missed.length ? `<section class="again-list"><h2 class="group">Worth a drill</h2><ul class="list">${o.missed.slice(0, 3).map(id => row('#drill-' + id, `<span class="num">${ruleBy[id].label ? 'App. C' : id}</span>`, esc(ruleBy[id].short))).join('')}</ul></section>` : ''}</div>
      <div class="foot"><a class="btn" href="${o.home}">Done</a></div></div>`;
    settle();
  }

  /* ---------- question types ---------- */
  function pick(box, options, done, draw) {
    box.innerHTML = options.map((o, i) => `<button class="opt" data-i="${i}">${draw ? draw(o, i) : `<span>${flat(o.text)}</span>`}</button>`).join('');
    const bs = [...box.children];
    bs.forEach((b, i) => b.onclick = () => {
      bs.forEach((x, j) => { x.disabled = true; if (options[j].right) mark(x, 'right'); });
      if (!options[i].right) mark(b, 'wrong');
      done(options[i].right);
    });
  }
  const mark = (b, c) => { b.classList.add(c); b.insertAdjacentHTML('beforeend', `<em>${icon(c === 'right' ? 'check' : 'x')}<span class="sr">${c === 'right' ? 'Right answer' : 'Your answer'}</span></em>`); };

  function choice(q, box, done) {
    if (q.type === 'call') {
      const legal = q.answer === 'legal';
      box.insertAdjacentHTML('beforeend', `<p class="ask">What's the call?</p><h1 class="scene">${flat(q.prompt)}</h1><div class="opts call"></div>`);
      return pick(box.querySelector('.opts'), [{ text: 'Legal', ic: 'check', right: legal }, { text: 'Violation', ic: 'flag', right: !legal }], done, o => `${icon(o.ic)}<span>${o.text}</span>`);
    }
    const cloze = q.type === 'cloze';
    box.insertAdjacentHTML('beforeend', (cloze
      ? `<p class="ask">Fill the gap in ${label(q.rule)}</p><h1 class="scene cloze">${esc(q.text).replace('___', '<span class="gap"><span class="sr">blank</span></span>')}</h1>`
      : `<h1 class="scene">${flat(q.prompt)}</h1>`) + `<div class="opts${cloze ? ' words' : ''}"></div>`);
    pick(box.querySelector('.opts'), E.mix(q.options), right => {
      const g = box.querySelector('.gap'); if (g) { g.textContent = q.options[0]; g.classList.add('full'); }
      done(right);
    });
  }

  function number(q, box, done) {
    box.insertAdjacentHTML('beforeend', `<p class="ask">Which rule is this?</p><h1 class="scene">${flat(q.prompt)}</h1><div class="opts numbers"></div>`);
    pick(box.querySelector('.opts'), E.mix(q.options), done, o => `<span>${label(o.text)}</span>`);
  }

  // Say it, then check yourself.
  function recall(q, box, done) {
    const r = ruleBy[q.rule], f = $('#foot');
    box.insertAdjacentHTML('beforeend', `<p class="ask">From memory</p><p class="huge">${label(r.id)}</p><h1 class="scene">Say what this rule covers and its key line, out loud or in your head.</h1><div class="answer" aria-live="polite"></div>`);
    f.innerHTML = '<button class="btn" id="show">Show the rule</button>';
    $('#show').onclick = () => {
      box.querySelector('.answer').innerHTML = `<p class="lead">${flat(r.plain)}</p>${quote(r, r.quotes[0], true)}`;
      f.innerHTML = '<div class="pair"><button class="btn alt" id="no">Not yet</button><button class="btn" id="go">I had it</button></div>';
      $('#no').onclick = () => done(false); $('#go').onclick = () => done(true);
      $('#go').focus({ preventScroll: true });
    };
  }

  // Put the quote back together.
  function order(q, box, done) {
    const f = $('#foot'), bank = E.shuffle(q.parts.map((t, i) => i)); let line = [];
    if (bank.every((v, i) => v === i)) bank.reverse();
    box.insertAdjacentHTML('beforeend', `<p class="ask">Rebuild the line from ${label(q.rule)}</p><div class="build" aria-label="Your line" role="group"></div><div class="bank" aria-label="Phrases" role="group"></div>`);
    const build = box.querySelector('.build'), pool = box.querySelector('.bank');
    f.innerHTML = '<button class="btn" id="check" disabled>Check</button>';
    pool.innerHTML = bank.map(i => `<button class="chip" data-i="${i}">${esc(q.parts[i])}</button>`).join('');
    const draw = () => {
      build.innerHTML = line.map(i => `<button class="chip" data-i="${i}">${esc(q.parts[i])}</button>`).join('') || '<span>Tap the phrases in order</span>';
      pool.querySelectorAll('.chip').forEach(c => c.disabled = line.includes(+c.dataset.i));
      $('#check').disabled = line.length < q.parts.length;
    };
    pool.onclick = e => { const c = e.target.closest('.chip'); if (c && !c.disabled) { line.push(+c.dataset.i); draw(); } };
    build.onclick = e => { const c = e.target.closest('.chip'); if (c && !c.disabled) { line = line.filter(i => i !== +c.dataset.i); draw(); } };
    $('#check').onclick = () => {
      const right = line.every((v, i) => v === i);
      build.querySelectorAll('.chip').forEach((c, i) => { c.disabled = true; c.classList.add(line[i] === i ? 'right' : 'wrong'); });
      pool.innerHTML = right ? '' : quote(ruleBy[q.rule], q.quote);
      done(right);
    };
    draw();
  }

  function match(q, box, done) {
    const ids = E.shuffle(q.rules), names = E.shuffle(q.rules);
    box.insertAdjacentHTML('beforeend', `<h1 class="scene">Match each number to its rule</h1><div class="match">
      <div>${ids.map(i => `<button class="opt" data-k="id" data-v="${i}">${label(i)}</button>`).join('')}</div>
      <div>${names.map(i => `<button class="opt" data-k="name" data-v="${i}">${esc(ruleBy[i].short)}</button>`).join('')}</div></div>`);
    let sel = null, left = q.rules.length, slips = 0;
    const hold = (b, on) => { b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); };
    box.querySelectorAll('.match .opt').forEach(b => b.onclick = () => {
      if (!sel || sel.dataset.k === b.dataset.k) {
        if (sel) hold(sel, false);
        sel = sel === b ? null : b;
        if (sel) hold(sel, true);
        return;
      }
      const a = sel; sel = null; hold(a, false);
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
    const say = (who, t) => `<div class="say ${who}">${who === 'ref' ? '<i class="stripes"></i><span class="sr">Ref: </span>' : '<span class="sr">You: </span>'}<p>${flat(t)}</p></div>`;
    box.insertAdjacentHTML('beforeend', `<p class="setting">${flat(q.scene)}</p><div class="talk" aria-live="polite">${say('ref', q.ref)}</div><h1 class="scene step"></h1><div class="opts"></div>`);
    const talk = box.querySelector('.talk'); let i = 0, clean = true;
    (function step() {
      const s = q.steps[i];
      box.querySelector('.step').textContent = s.prompt;
      pick(box.querySelector('.opts'), E.mix(s.options), right => {
        started = true;
        if (!right) clean = false;
        setTimeout(() => {
          if (!box.isConnected) return;
          if (s.say !== false) talk.insertAdjacentHTML('beforeend', say('you', s.options[0]));
          if (s.reply) talk.insertAdjacentHTML('beforeend', say('ref', s.reply));
          if (i === q.steps.length - 1) { box.querySelector('.step').remove(); box.querySelector('.opts').remove(); done(clean); }
          else { i++; step(); scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }
        }, right ? 600 : 1900);
      });
    })();
  }

  /* ---------- speed round ---------- */
  let clock = 0;
  function speed() {
    chrome('play');
    const TIME = 60000;
    view.innerHTML = shell(0, '#drills', `<div class="ready">${icon('clock')}<h1>Speed round</h1><p class="lead">You have 60 seconds. Pick the right rule as fast as you can.</p>${state.best ? `<p class="ask">Your best is ${state.best}</p>` : ''}</div>`, '<button class="btn" id="go">Start</button>');
    $('#go').onclick = () => {
      const until = now() + TIME, missed = []; let bag = [], score = 0, asked = 0, over = false;
      started = true;
      view.innerHTML = shell(1, '#drills', '').replace('</div></div>\n', '</div><b class="tally" aria-label="Score">0</b></div>\n').replace('aria-label="Progress"', 'aria-label="Time left"');
      clock = setInterval(() => {
        const left = Math.max(0, until - now());
        $('.meter i').style.transform = `scaleX(${left / TIME})`;
        if (!left) stop();
      }, 200);
      function stop() {
        if (over) return; over = true; clearInterval(clock); started = false;
        const record = score > state.best, xp = score;
        state.best = Math.max(state.best, score); state.xp += xp;
        if (score) { const k = E.dayKey(now()); state.days[k] = (state.days[k] || 0) + xp; }
        save();
        finish({ head: record ? 'New best' : 'Time\'s up', line: record ? `You got ${score} in 60 seconds.` : state.best ? `Your best is ${state.best}.` : 'Drill a few rules, then try again.', share: asked ? score / asked : 0, center: `${score}<small>right</small>`, note: `out of ${many(asked, 'answer')}`, xp, missed, home: '#drills' });
      }
      (function ask() {
        if (over || !view.querySelector('.tally')) return;
        if (!bag.length) bag = E.shuffle(rules);
        const r = bag.pop(), q = Math.random() < .5 ? E.askNumber(r, rules) : E.askName(r, rules), box = $('#q');
        box.innerHTML = '';
        ({ number })[q.type] ? number(q, box, after) : choice(q, box, after);
        function after(right) {
          if (over) return;
          asked++; if (right) score++; else if (!missed.includes(r.id)) missed.push(r.id);
          $('.tally').textContent = score;
          setTimeout(ask, right ? 250 : 1100);
        }
      })();
      settle();
    };
    settle();
  }

  /* ---------- router ---------- */

  function route() {
    const [, name, arg] = /^([a-z]*)-?(.*)$/.exec(location.hash.slice(1)) || [];
    started = false; clearInterval(clock);
    if (name === 'lesson') lesson(arg);
    else if (name === 'drill') drillRule(arg);
    else if (name === 'speed') speed();
    else if (name === 'show') showPage(arg);
    else if (name === 'ref') { const q = refs.find(x => x.id === arg); q ? session([q], { lessonId: q.id, home: '#refs' }) : location.replace('#refs'); }
    else if (name === 'play') arg === 'review'
      ? session(dueIds().map(id => qBy[id]).slice(0, 15), { review: true, home: '#drills' })
      : session(E.shuffle(questions).slice(0, 10), { home: '#drills' });
    else {
      const tab = { rule: 'rules', case: 'rules', review: 'drills', account: 'account' }[name] || (TABS.some(t => t[0] === name) ? name : 'learn');
      chrome(tab);
      if (name === 'rule') rulePage(arg); else if (name === 'case') casePage(arg); else if (tab === 'account') accountPage(); else ({ learn, drills: drillsPage, refs: refPage, rules: rulesPage })[tab]();
      const late = E.overdue(manual, now());
      if (late) view.insertAdjacentHTML('afterbegin', lateNote(late));
    }
    scrollTo(0, 0);
  }
  addEventListener('hashchange', () => { came = true; route(); });

  // Asks before anything that can't be undone. The first button is always the safe one.
  const box = $('#leave');
  function confirmIt(title, text, yes, no) {
    $('#leave-t').textContent = title; box.querySelector('p').textContent = text; $('#stay').textContent = no; $('#exit').textContent = yes;
    box.returnValue = ''; box.showModal();
    return new Promise(done => { box.onclose = () => done(box.returnValue === 'yes'); });
  }
  $('#stay').onclick = () => box.close(''); $('#exit').onclick = () => box.close('yes');
  view.addEventListener('click', async e => {
    const q = started && e.target.closest('.quit');
    if (!q) return;
    e.preventDefault();
    if (await confirmIt('Leave now?', 'You won\'t get XP for this round.', 'Leave', 'Keep going')) location.hash = q.getAttribute('href');
  });

  addEventListener('keydown', e => {
    if (e.target.matches('input') || e.metaKey || e.ctrlKey || e.altKey || box.open) return;
    const b = document.querySelectorAll('.opts .opt:not(:disabled)')[+e.key - 1];
    if (b) b.click();
  });
  route();
  if (Account.user()) push().then(() => { if (!document.body.classList.contains('playing') && !['#rules', '#account'].includes(location.hash)) route(); });
  addEventListener('online', () => { if (Account.user()) push(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
