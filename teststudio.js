/* ---------- TEST STUDIO (#/ts, #/ts/<code>, #/ts/<code>/class) ----------
   A separate grammar studio. It only READS the app's grammar notes (G(), ITEMS, CURRICULUM) and never writes
   to the app's data. Two sides per topic:
     Teacher (#/ts/<code>)        : the 2-minute brief before the lesson, everything the teacher needs and nothing more.
     Class   (#/ts/<code>/class)  : what the room sees. Built only from student-safe fields (examples, the form table,
                                    wrong/right pairs revealed on tap). Teacher notes, CCQ answers, tips and the
                                    "why" of each trap are never put in the class DOM.
   Its own state lives in localStorage 'nl.ts' (seen topics, last topic). Classes are prefixed tq-. */
const TS_VERSION = '4.3';
const tqState = () => { try { return JSON.parse(localStorage.getItem('nl.ts')) || {}; } catch (e) { return {}; } };
const tqSave = s => { try { localStorage.setItem('nl.ts', JSON.stringify(s)); } catch (e) {} };
/* the topics this level has notes for, in course order */
function tqTopics() { const g = G(); return ITEMS.filter(it => g[it.c] && !g[it.c].cafe); }
/* **bold** → the target form, *x* → plain (the notes use *…* for example phrases) */
const tqMark = s => esc(String(s || '')).replace(/\*\*(.+?)\*\*/g, '<b class="tq-hl">$1</b>').replace(/\*(.+?)\*/g, '$1');
const tqPlain = s => String(s || '').replace(/\*\*?/g, '');

function renderTS(arg, mode) {
  if (arg) return mode === 'class' ? tqClass(arg) : tqTeacher(arg);
  const tops = tqTopics(), now = kitCode(), cur = tops.find(t => t.c === now) || tops.find(t => ITEMS.indexOf(t) >= ITEMS.indexOf(item(now))) || tops[0];
  const st = tqState(), seen = st.seen || {};
  const units = [...new Set(tops.map(t => t.unit.n))];
  app.innerHTML = `<div class="top"><h1>Test Studio<small>Grammar, as simple as it gets · v${TS_VERSION}</small></h1></div>
    ${cur ? `<a class="tq-now" href="#/ts/${cur.c}" style="--uh:${hue(cur.unit.n)}"><span class="tq-k">Next lesson · ${esc(label(cur))}</span><b>${esc(tqPlain(G()[cur.c].t))}</b><span class="tq-go">Open the brief ›</span></a>` : ''}
    <div class="tq-units">${units.map(n => `<section><h3>Unit ${n}</h3><div class="card tq-list">${tops.filter(t => t.unit.n === n).map(t => `<a class="tq-row" href="#/ts/${t.c}"><span class="tq-code" style="--uh:${hue(n)}">${esc(t.c)}</span><span class="tq-t">${esc(tqPlain(G()[t.c].t))}</span>${seen[t.c] ? `<span class="tq-seen">${NL.ic('check')}</span>` : ''}</a>`).join('')}</div></section>`).join('')}</div>`;
}

/* a CCQ "Question? (answer)" → [question, answer] */
const tqCCQ = q => { const m = String(q).match(/^(.*?)\s*\(([^()]+)\)\s*$/); return m ? [m[1], m[2]] : [q, '']; };
/* the form table as a visual grid: one column per form, the target words as accent chips */
function tqPattern(f) {
  if (!f || !f.rows) return '';
  const head = f.head || [], cols = head.length || (f.rows[0] || []).length;
  return `<div class="tq-pat${cols - 1 > 2 ? ' wide' : ''}" style="--cols:${Math.max(1, cols - 1)}">
    ${head.length ? `<div class="tq-ph"><span></span>${head.slice(1).map(h => `<span>${esc(tqPlain(h))}</span>`).join('')}</div>` : ''}
    ${f.rows.map(r => `<div class="tq-pr"><span class="tq-pk">${esc(tqPlain(r[0]))}</span>${r.slice(1).map((c, i) => `<span class="tq-pc"><i class="tq-pl">${esc(tqPlain(head[i + 1] || ''))}</i>${tqMark(c)}</span>`).join('')}</div>`).join('')}</div>`;
}
/* previous / next topic, same side */
function tqNav(code, suffix) { const t = tqTopics(), i = t.findIndex(x => x.c === code), a = t[i - 1], b = t[i + 1];
  return `<div class="tq-nav">${a ? `<a href="#/ts/${a.c}${suffix}">‹ ${esc(a.c)} ${esc(tqPlain(G()[a.c].t))}</a>` : '<span></span>'}${b ? `<a href="#/ts/${b.c}${suffix}">${esc(b.c)} ${esc(tqPlain(G()[b.c].t))} ›</a>` : '<span></span>'}</div>`; }
function tqTeacher(code) {
  const e = G()[code], it = item(code); if (!e || !it) { location.hash = '#/ts'; return; }
  const st = tqState(); st.last = code; tqSave(st);
  const sec = (ic, t, body, cls = '') => body ? `<section class="tq-sec ${cls}"><h4>${NL.ic(ic)}${t}</h4>${body}</section>` : '';
  const traps = (e.traps || []).slice(0, 4), steps = e.teach || [], ccq = (e.ccq || []).map(tqCCQ);
  const scope = (e.scope || []).map(x => String(x).replace(/^(Do|Leave):\s*/i, (m, k) => `${k}|`).split('|'));
  app.innerHTML = `<div class="top"><a class="ibtn" href="#/ts" aria-label="Back">‹</a><h1>${esc(label(it))}<small>Teacher brief · about 2 minutes</small></h1></div>
    <div class="tq-hero" style="--uh:${hue(it.unit.n)}"><span class="tq-k">Unit ${it.unit.n} · ${esc(it.t)}</span><h2>${esc(tqPlain(e.t))}</h2><p>${tqMark(e.gist)}</p></div>
    ${sec('layers', 'The pattern', tqPattern(e.form))}
    ${sec('warn', 'They will say · you want', traps.length ? `<div class="tq-traps">${traps.map(([w, r, why]) => `<div class="tq-trap"><span class="tq-w">${esc(tqPlain(w))}</span><span class="tq-arr">→</span><span class="tq-r">${tqMark(r)}</span>${why ? `<small>${esc(tqPlain(why))}</small>` : ''}</div>`).join('')}</div>` : '')}
    ${sec('teach', `Teach it in ${steps.length} moves`, steps.length ? `<ol class="tq-steps">${steps.map(x => `<li>${tqMark(x)}</li>`).join('')}</ol>` : '')}
    ${sec('help', 'Check they get it', ccq.length ? `<div class="tq-ccq">${ccq.map(([q, a]) => `<p>${tqMark(q)}${a ? `<b>${esc(a)}</b>` : ''}</p>`).join('')}</div>` : '')}
    ${sec('target', 'Today · not today', scope.length ? `<div class="tq-scope">${scope.map(([k, v]) => `<p class="${/leave/i.test(k) ? 'no' : 'yes'}">${v == null ? tqMark(k) : `<b>${/leave/i.test(k) ? 'Not today' : 'Today'}</b>${tqMark(v)}`}</p>`).join('')}</div>` : '')}
    ${e.tip ? `<div class="tq-tip">${NL.ic('bulb')}<p>${tqMark(e.tip)}</p></div>` : ''}
    <button class="btn" id="tqReady">${NL.ic('check')} I'm ready · open the class view</button>
    ${tqNav(code, '')}`;
  $('#tqReady').onclick = () => { const s2 = tqState(); (s2.seen = s2.seen || {})[code] = today(); tqSave(s2); location.hash = `#/ts/${code}/class`; };
}

function tqShuffle(a, seed) { let h = 7; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const r = () => (h = (h * 1103515245 + 12345) >>> 0) / 4294967296; const o = a.slice();
  for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  if (o.join(' ') === a.join(' ') && o.length > 1) o.push(o.shift()); return o; }
/* student-safe slides: built ONLY from title, examples, the form table and wrong/right pairs */
function tqSlides(code) {
  const e = G()[code], S = [];
  S.push({ k: 'title', h: tqPlain(e.t) });
  (e.ex || []).forEach((x, i) => S.push({ k: 'look', n: i + 1, of: e.ex.length, x }));
  if (e.form && e.form.rows) S.push({ k: 'pattern', f: e.form });
  (e.traps || []).slice(0, 4).forEach(([w, r]) => { if (w && r) S.push({ k: 'spot', w: tqPlain(w), r }); });
  (e.ex || []).forEach(x => { const m = String(x).match(/\*\*(.+?)\*\*/); if (m && m[1].length <= 18) S.push({ k: 'gap', q: String(x).replace(m[0], '_____'), a: m[1], full: x }); });
  /* build it: up to two examples of 4–9 words, shuffled the same way every time (seeded by the sentence) */
  (e.ex || []).map(x => tqPlain(x).trim()).filter(x => { const n = x.split(/\s+/).length; return n >= 4 && n <= 9 && !/[\/…()]/.test(x); }).slice(0, 2)
    .forEach(x => S.push({ k: 'build', x, w: tqShuffle(x.split(/\s+/), x) }));
  S.push({ k: 'end', h: tqPlain(e.t) });
  return S;
}
/* tap the tiles in order; a wrong tile shakes, the right ones move up into the sentence */
function tqBuild(sl) {
  const want = sl.x.split(/\s+/), line = $('#tqLine'), got = [];
  const paint = () => { line.innerHTML = got.length ? got.map(w => `<span>${esc(w)}</span>`).join(' ') : '&nbsp;'; };
  app.querySelectorAll('.tq-tile').forEach(t => t.onclick = () => {
    if (t.dataset.w === want[got.length]) { got.push(t.dataset.w); t.classList.add('used'); t.disabled = true; paint(); NL.haptic && NL.haptic();
      if (got.length === want.length) { line.classList.add('done'); NL.sfx && NL.sfx('done'); } }
    else { t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); } });
}
function tqClass(code) {
  const e = G()[code], it = item(code); if (!e || !it) { location.hash = '#/ts'; return; }
  const S = tqSlides(code); let i = 0;
  const html = sl => {
    if (sl.k === 'title') return `<div class="tq-s tq-st"><span class="tq-sk">Today</span><h1>${esc(sl.h)}</h1></div>`;
    if (sl.k === 'look') return `<div class="tq-s"><span class="tq-sk">Look · ${sl.n} / ${sl.of}</span><p class="tq-big">${tqMark(sl.x)}</p></div>`;
    if (sl.k === 'pattern') return `<div class="tq-s"><span class="tq-sk">The pattern</span>${tqPattern(sl.f)}</div>`;
    if (sl.k === 'spot') return `<div class="tq-s"><span class="tq-sk">Right or wrong?</span><p class="tq-big tq-q">${esc(sl.w)}</p><button class="tq-rev">Show the answer</button><p class="tq-big tq-good" hidden>${tqMark(sl.r)}</p></div>`;
    if (sl.k === 'gap') return `<div class="tq-s"><span class="tq-sk">Your turn</span><p class="tq-big">${tqMark(sl.q).replace('_____', '<span class="tq-gap">_____</span>')}</p><button class="tq-rev">Show the answer</button><p class="tq-big tq-good" hidden>${tqMark(sl.full)}</p></div>`;
    if (sl.k === 'build') return `<div class="tq-s"><span class="tq-sk">Build it</span><p class="tq-big tq-line" id="tqLine">&nbsp;</p>
      <div class="tq-tiles">${sl.w.map((w, k) => `<button class="tq-tile" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>`;
    return `<div class="tq-s tq-st"><span class="tq-sk">Well done</span><h1>${esc(sl.h)}</h1><p class="tq-sub">Now use it: tell your partner three sentences.</p></div>`;
  };
  document.documentElement.classList.add('tq-full');
  app.innerHTML = `<div class="tq-stage" style="--uh:${hue(it.unit.n)}"><div class="tq-bar"><a class="tq-x" href="#/ts/${code}" aria-label="Close">×</a><div class="tq-dots">${S.map((_, k) => `<i data-k="${k}"></i>`).join('')}</div></div>
    <div class="tq-slide" id="tqSl"></div>
    <div class="tq-ctl"><button class="tq-b" id="tqP" aria-label="Back">‹</button><button class="tq-b tq-n" id="tqN" aria-label="Next">›</button></div></div>`;
  const show = () => { $('#tqSl').innerHTML = html(S[i]); app.querySelectorAll('.tq-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
    app.querySelectorAll('.tq-rev').forEach(b => b.onclick = () => { b.hidden = true; b.nextElementSibling.hidden = false; const q = b.parentNode.querySelector('.tq-q'); if (q) q.classList.add('tq-bad'); });
    if (S[i].k === 'build') tqBuild(S[i]); };
  const go = d => { const r = app.querySelector('.tq-rev:not([hidden])'); if (d > 0 && r) { r.click(); return; } i = Math.max(0, Math.min(S.length - 1, i + d)); show(); };
  $('#tqP').onclick = () => go(-1); $('#tqN').onclick = () => go(1);
  const key = ev => { if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') { ev.preventDefault(); go(1); } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') go(-1); else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); location.hash = `#/ts/${code}`; } };
  addEventListener('keydown', key, true);
  /* swipe, or tap the side edges of the slide (buttons inside the slide keep their own taps) */
  const sl = $('#tqSl'); let x0 = null, y0 = 0;
  sl.addEventListener('pointerdown', ev => { x0 = ev.clientX; y0 = ev.clientY; });
  sl.addEventListener('pointerup', ev => { if (x0 == null || ev.target.closest('button')) { x0 = null; return; } const dx = ev.clientX - x0, dy = ev.clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) { const w = sl.clientWidth; if (ev.clientX > w * .72) go(1); else if (ev.clientX < w * .28) go(-1); } });
  const prev = pageCleanup; pageCleanup = () => { removeEventListener('keydown', key, true); document.documentElement.classList.remove('tq-full'); prev && prev(); };
  show();
}

(function () {
  const css = `
.tq-now{display:flex;flex-direction:column;gap:4px;padding:18px;border-radius:20px;margin-bottom:8px;text-decoration:none;color:#fff;
  background:linear-gradient(150deg,hsl(var(--uh) 60% 46%),hsl(var(--uh) 55% 34%))}
.tq-now .tq-k{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.8}
.tq-now b{font-size:24px;line-height:1.15}.tq-now .tq-go{font-size:13px;font-weight:600;opacity:.85;margin-top:6px}
.tq-list{padding:4px 12px}
.tq-row{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line);color:inherit;text-decoration:none}
.tq-row:first-child{border-top:0}
.tq-code{flex:none;min-width:46px;text-align:center;padding:4px 8px;border-radius:999px;font-size:12px;font-weight:800;color:hsl(var(--uh) 55% 40%);background:hsl(var(--uh) 70% 50% / .12)}
.tq-t{flex:1;min-width:0;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:root[data-theme=dark] .tq-code{color:hsl(var(--uh) 80% 72%);background:hsl(var(--uh) 60% 50% / .18)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .tq-code{color:hsl(var(--uh) 80% 72%);background:hsl(var(--uh) 60% 50% / .18)}}
.tq-seen svg{width:18px;height:18px;stroke:var(--green);fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.tq-hl{color:var(--accent)}
.tq-hero{padding:20px;border-radius:20px;margin-bottom:14px;background:linear-gradient(150deg,hsl(var(--uh) 60% 46%),hsl(var(--uh) 55% 32%));color:#fff}
.tq-hero .tq-k{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.8}
.tq-hero h2{font-size:28px;line-height:1.1;margin:6px 0 8px}.tq-hero p{margin:0;font-size:15px;line-height:1.45;opacity:.95}
.tq-hero .tq-hl{color:#fff;background:rgba(255,255,255,.18);padding:0 4px;border-radius:5px}
.tq-sec{background:var(--card);border-radius:14px;padding:14px 16px;margin-bottom:12px}
.tq-sec h4{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;opacity:.65}
.tq-sec h4 svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tq-pat{display:flex;flex-direction:column;gap:6px}
.tq-ph,.tq-pr{display:grid;grid-template-columns:76px repeat(var(--cols),minmax(0,1fr));gap:8px;align-items:stretch}
.tq-pk{align-self:center}
.tq-ph span{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.55}
.tq-pk{font-weight:800;font-size:13px;opacity:.7}
.tq-pc{background:var(--card2);border-radius:10px;padding:8px 10px;font-size:15px;line-height:1.35}
.tq-pl{display:none;font-style:normal;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.5}
.tq-pc .tq-hl{background:color-mix(in srgb,var(--accent) 14%,transparent);padding:0 1px;border-radius:3px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
@media (max-width:560px){.tq-ph,.tq-pr{grid-template-columns:repeat(var(--cols),minmax(0,1fr))}.tq-ph span:first-child{display:none}.tq-pk{grid-column:1/-1;margin-top:4px}.tq-pc{font-size:14px;padding:7px 8px}
  .tq-pat.wide .tq-ph{display:none}.tq-pat.wide .tq-pr{grid-template-columns:1fr}.tq-pat.wide .tq-pl{display:block}}
.tq-traps{display:flex;flex-direction:column;gap:10px}
.tq-trap{display:grid;grid-template-columns:auto auto 1fr;gap:4px 8px;align-items:baseline}
.tq-w{color:var(--accent);text-decoration:line-through;text-decoration-thickness:2px;font-weight:600}
.tq-arr{opacity:.4}.tq-r{color:var(--green);font-weight:700}.tq-r .tq-hl{color:inherit;text-decoration:underline}
.tq-trap small{grid-column:1/-1;font-size:12.5px;opacity:.65}
.tq-steps{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px;font-size:14.5px;line-height:1.4}
.tq-ccq p{margin:0 0 8px;font-size:14.5px}.tq-ccq b{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;font-size:12.5px;background:color-mix(in srgb,var(--green) 16%,transparent);color:var(--green)}
.tq-scope{display:grid;gap:8px}.tq-scope p{margin:0;font-size:14px;line-height:1.4;padding:8px 10px;border-radius:10px;background:var(--card2)}
.tq-scope b{display:block;font-size:11px;letter-spacing:.07em;text-transform:uppercase;margin-bottom:2px}
.tq-scope .yes b{color:var(--green)}.tq-scope .no b{color:var(--amber)}
@media (min-width:700px){.tq-scope{grid-template-columns:1fr 1fr}}
.tq-nav{display:flex;justify-content:space-between;gap:12px;margin:14px 2px 0;font-size:13px}.tq-nav a{color:inherit;opacity:.65;text-decoration:none;max-width:48%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tq-nav a:last-child{text-align:right}
.tq-full .dock{display:none!important}
.tq-full body{padding-left:0!important}
.tq-stage{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;background:var(--bg);padding:max(12px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom))}
.tq-bar{display:flex;align-items:center;gap:14px}
.tq-x{font-size:30px;line-height:1;color:inherit;text-decoration:none;opacity:.5;width:36px}
.tq-dots{flex:1;display:flex;gap:4px}.tq-dots i{flex:1;height:4px;border-radius:4px;background:var(--line)}.tq-dots i.on{background:hsl(var(--uh) 60% 50%)}
.tq-slide{flex:1;touch-action:pan-y;user-select:none;-webkit-user-select:none;display:flex;align-items:center;justify-content:center;overflow:auto}
.tq-s{width:min(100%,980px);display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px}
.tq-sk{font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:hsl(var(--uh) 55% 45%)}
.tq-st h1{font-size:clamp(34px,8vw,84px);line-height:1.05;margin:0}
.tq-sub{font-size:clamp(16px,2.4vw,24px);opacity:.7;margin:0}
.tq-big{font-size:clamp(26px,5.2vw,60px);line-height:1.2;margin:0;font-weight:600}
.tq-big .tq-hl{color:hsl(var(--uh) 60% 45%)}
.tq-bad{text-decoration:line-through wavy color-mix(in srgb,var(--accent) 70%,transparent);text-decoration-thickness:2px}
.tq-good{color:var(--green)}.tq-good .tq-hl{color:inherit;text-decoration:underline}
.tq-gap{color:hsl(var(--uh) 60% 45%);letter-spacing:.05em}
.tq-rev{font:inherit;font-weight:700;font-size:15px;padding:10px 18px;border-radius:999px;border:1.5px dashed var(--line);background:transparent;color:inherit;cursor:pointer}
.tq-s .tq-pat{width:100%;text-align:left}.tq-s .tq-pc{font-size:clamp(16px,2.6vw,28px)}
.tq-line{min-height:1.3em;border-bottom:3px dashed var(--line);padding:0 12px;transition:color .3s}
.tq-line span{animation:tqIn .25s cubic-bezier(.2,.8,.2,1)}.tq-line.done{color:var(--green);border-color:transparent}
.tq-tiles{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.tq-tile{font:inherit;font-weight:700;font-size:clamp(18px,3.4vw,34px);padding:10px 18px;border-radius:14px;border:0;background:var(--card);color:inherit;box-shadow:0 2px 0 var(--line);cursor:pointer;transition:opacity .2s,transform .15s}
.tq-tile.used{opacity:.18;transform:scale(.92)}.tq-tile.nope{animation:tqNo .32s}
@keyframes tqIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes tqNo{0%,100%{transform:none}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@media (prefers-reduced-motion:reduce){.tq-line span,.tq-tile.nope{animation:none}}
:root[data-theme=dark] .tq-sk,.tq-big .tq-hl,.tq-gap{color:hsl(var(--uh) 75% 72%)}
:root[data-theme=dark] .tq-tile{background:#2a2925;box-shadow:0 2px 0 #3a3934}
:root[data-theme=dark] .tq-dots i.on{background:hsl(var(--uh) 70% 62%)}
:root[data-theme=dark] .tq-n{background:hsl(var(--uh) 60% 52%)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .tq-sk,.tq-big .tq-hl,.tq-gap{color:hsl(var(--uh) 75% 72%)}:root:not([data-theme=light]) .tq-tile{background:#2a2925;box-shadow:0 2px 0 #3a3934}:root:not([data-theme=light]) .tq-dots i.on{background:hsl(var(--uh) 70% 62%)}:root:not([data-theme=light]) .tq-n{background:hsl(var(--uh) 60% 52%)}}
.tq-ctl{display:flex;justify-content:space-between;gap:12px}
.tq-b{width:64px;height:64px;border-radius:50%;border:0;font-size:32px;background:var(--card);color:inherit;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.tq-n{background:hsl(var(--uh) 60% 48%);color:#fff}
.tq-tip{display:flex;gap:10px;align-items:flex-start;padding:14px 16px;border-radius:14px;margin-bottom:14px;background:color-mix(in srgb,var(--amber) 12%,var(--card));border:1px solid color-mix(in srgb,var(--amber) 35%,transparent)}
.tq-tip svg{width:20px;height:20px;flex:none;stroke:var(--amber);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.tq-tip p{margin:0;font-size:14.5px;line-height:1.4}
@media (min-width:1024px){.tq-units{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:0 18px}}
.tq-ex{font-size:18px;margin:6px 0}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
