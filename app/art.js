// Small drawings of the field and game pieces, one for each unit. currentColor is the dark ink.
var ART = (function () {
  const R = 'var(--red)', B = 'var(--blue)', Y = 'var(--pin)', G = 'var(--cup)';
  const at = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r || 0})">${s}</g>`;
  const pin = (x, y, a, b, r) => at(x, y, r, `<path d="M-6 0v-13a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5V0z" fill="${a}"/><path d="M-6 0v13a5 5 0 0 0 5 5h2a5 5 0 0 0 5-5V0z" fill="${b}"/>`);
  const cup = (x, y) => at(x, y, 0, `<path d="M-14-11h28L10 0h-20z" fill="${G}" opacity=".55"/><path d="M-10 0h20l4 11h-28z" fill="${G}"/>`);
  const goal = (x, y) => at(x, y, 0, '<path d="M-15 0h30l7 7v7h-44V7z" fill="currentColor"/>');
  const bot = (x, y, c) => at(x, y, 0, `<rect x="-4" y="-30" width="8" height="24" rx="2" fill="currentColor"/><rect x="-19" y="-12" width="38" height="17" rx="5" fill="${c}"/><circle cx="-11" cy="7" r="6" fill="currentColor"/><circle cx="11" cy="7" r="6" fill="currentColor"/>`);
  const line = (d, c, x) => `<path d="${d}" fill="none" stroke="${c || 'currentColor'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${x || ''}/>`;
  const art = {
    stack: goal(48, 76) + pin(48, 66, Y, R) + cup(48, 46) + pin(48, 27, B, Y),
    size: line('M12 28V12h16M68 12h16v16M84 68v16H68M28 84H12V68') + bot(48, 60, R) + pin(48, 27, Y, B),
    auto: `<rect x="12" y="12" width="72" height="72" rx="10" fill="${G}" opacity=".35"/>` + line('M16 80L80 16')
      + `<rect x="21" y="25" width="22" height="22" rx="5" fill="${R}"/><rect x="53" y="49" width="22" height="22" rx="5" fill="${B}"/>` + [30, 48, 66].map(n => `<circle cx="${n}" cy="${96 - n}" r="5" fill="${Y}"/>`).join(''),
    contact: bot(24, 68, R) + bot(72, 68, B) + line('M48 44V32M38 47l-7-9M58 47l7-9'),
    load: line('M12 84h72V12') + line('M38 84L84 38', R, 'stroke-dasharray="7 8"') + `<path d="M50 22l16-12 22 30-16 12z" fill="${G}" opacity=".6"/>` + pin(67, 31, Y, B, -36) + bot(32, 72, R),
    score: goal(30, 80) + pin(30, 70, Y, R) + pin(30, 34, B, R) + line('M58 26h26M58 48h18M58 70h22'),
    start: line('M14 14h68v68H14z', G) + line('M48 14v68M14 48h68', G) + bot(32, 74, R) + bot(66, 38, B),
    bot: `<rect x="16" y="44" width="64" height="30" rx="8" fill="${R}"/><circle cx="30" cy="78" r="10" fill="currentColor"/><circle cx="66" cy="78" r="10" fill="currentColor"/><rect x="42" y="12" width="12" height="34" rx="4" fill="currentColor"/><rect x="28" y="52" width="24" height="13" rx="3" fill="${Y}"/>`,
    bracket: line('M12 16h22v26H12M12 58h22v26H12M34 29h18v42H34M52 50h12') + `<circle cx="76" cy="50" r="11" fill="${Y}"/>`,
    skills: `<circle cx="48" cy="52" r="34" fill="${G}" opacity=".35"/>` + line('M48 52V32M48 52l12 8M48 18v-8M40 9h16') + `<circle cx="48" cy="52" r="5" fill="${R}"/>`,
    link: bot(30, 78, B) + line('M24 32a10 10 0 0 1 12 0M17 22a22 22 0 0 1 26 0') + `<rect x="58" y="54" width="28" height="22" rx="7" fill="currentColor"/>` + line('M62 26l20 20M82 26L62 46', R),
    ref: `<clipPath id="shirt"><path d="M34 16L10 30l9 18 9-4v40h40V44l9 4 9-18-24-14q-14 12-28 0z"/></clipPath><g clip-path="url(#shirt)"><path d="M8 8h80v80H8z" fill="#fff"/><path d="M12 8h7v80h-7zM26 8h7v80h-7zM40 8h7v80h-7zM54 8h7v80h-7zM68 8h7v80h-7zM82 8h7v80h-7z" fill="#17181a"/></g>`
      + line('M34 16L10 30l9 18 9-4v40h40V44l9 4 9-18-24-14q-14 12-28 0z') + `<circle cx="50" cy="60" r="9" fill="${Y}" stroke="#17181a" stroke-width="3"/><path d="M50 51h17v7h-9" fill="${Y}" stroke="#17181a" stroke-width="3" stroke-linejoin="round"/>`
  };
  return n => `<svg class="art" viewBox="0 0 96 96" aria-hidden="true">${(art[n] || '').replace(/shirt/g, 'shirt' + ART.n++)}</svg>`;
})();
ART.n = 0;
