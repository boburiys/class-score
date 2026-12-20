/* ---------- TEST STUDIO (#/ts, #/ts/<code>, #/ts/<code>/class) ----------
   A separate grammar studio. It only READS the app's grammar notes (G(), ITEMS, CURRICULUM) and never writes
   to the app's data. Two sides per topic:
     Teacher (#/ts/<code>)        : the 2-minute brief before the lesson, everything the teacher needs and nothing more.
     Class   (#/ts/<code>/class)  : what the room sees. Built only from student-safe fields (examples, the form table,
                                    wrong/right pairs revealed on tap). Teacher notes, CCQ answers, tips and the
                                    "why" of each trap are never put in the class DOM.
   Its own state lives in localStorage 'nl.ts' (seen topics, last topic). Classes are prefixed tq-. */
const TS_VERSION = '1.3';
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

function tqTeacher(code) {
  const e = G()[code], it = item(code); if (!e || !it) { location.hash = '#/ts'; return; }
  const st = tqState(); st.last = code; tqSave(st);
  app.innerHTML = `<div class="top"><a class="ibtn" href="#/ts" aria-label="Back">‹</a><h1>${esc(tqPlain(e.t))}<small>${esc(label(it))} · teacher brief</small></h1></div>
    <div class="card"><p>${tqMark(e.gist)}</p></div>
    <a class="btn" href="#/ts/${code}/class">${NL.ic('screens')} Open the class view</a>`;
}

function tqClass(code) {
  const e = G()[code], it = item(code); if (!e || !it) { location.hash = '#/ts'; return; }
  app.innerHTML = `<div class="top"><a class="ibtn" href="#/ts/${code}" aria-label="Back">‹</a><h1>${esc(tqPlain(e.t))}<small>${esc(label(it))} · class</small></h1></div>
    <div class="card">${(e.ex || []).map(x => `<p class="tq-ex">${tqMark(x)}</p>`).join('')}</div>`;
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
@media (min-width:1024px){.tq-units{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:0 18px}}
.tq-ex{font-size:18px;margin:6px 0}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
