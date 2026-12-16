/* ============ v8: markera spelare, material, sök, rita egna, importera från foto ============ */
document.body.insertAdjacentHTML('beforeend', '<div id="draw-root"></div>');

/* ---------- Markera en spelare ---------- */
const HL = {};
const TEAM_NAME = { a: 'Orange', b: 'Blå', gk: 'Målvakt', joker: 'Joker' };
function plFill(t) { return t === 'a' ? 'var(--bib-a)' : t === 'b' ? 'var(--bib-b)' : t === 'gk' ? 'var(--cone)' : '#fff'; }
function plText(t) { return t === 'b' ? '#fff' : '#121810'; }
function hlPathSVG(F, id) {
  const pts = F.map(f => f.pos[id]).filter(Boolean);
  const P = pts.filter((p, i) => i === 0 || p[0] !== pts[i - 1][0] || p[1] !== pts[i - 1][1]);
  if (P.length < 2) return '';
  let s = '<polyline points="' + P.map(p => p[0] + ',' + p[1]).join(' ') + '" fill="none" stroke="#FFE45C" stroke-width=".75" stroke-dasharray="1.6 1" stroke-linecap="round" stroke-linejoin="round"/>';
  P.forEach((p, i) => { if (i > 0) s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r=".9" fill="#FFE45C"/>'; });
  return '<g pointer-events="none">' + s + '</g>';
}
var animSVG; /* äldre version borttagen, den aktuella definieras längre ner */
function pitchInner(ex, u) {
  const an = getAnim(ex); const hl = an && HL[u] && (HL[u] in an.labels) ? HL[u] : null;
  return animSVG(ex, u) + (hl ? '<button type="button" class="hl-badge" data-a="hlClear" data-u="' + u + '" data-id="' + esc(ex.id) + '">Följer ' + esc(TEAM_NAME[teamOf(hl)] + ' ' + (an.labels[hl] || '')) + ' <span aria-hidden="true">✕</span></button>' : '');
}
function refreshPitch(u, exId) {
  const w = document.getElementById('PW-' + u); const ex = findEx(exId); if (!w || !ex) return;
  w.innerHTML = pitchInner(ex, u);
  if (ACT && ACT.u === u) { ACT.els = {}; animDraw(); }
}

function prettyCap(c, labels) {
  if (!c) return c;
  const out = String(c).replace(/\b([abgj])(\d{1,2})\b/g, (m, t, n) => { const id = t + n; if (!(id in labels)) return m; const tm = teamOf(id); const lb = labels[id] || n; return tm === 'gk' ? 'målvakten' : tm === 'joker' ? 'jokern' : (tm === 'a' ? 'orange ' : 'blå ') + lb; });
  return out.charAt(0).toUpperCase() + out.slice(1);
}
/* ---------- Material ---------- */
const KI = {
  bib: col => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3L3 6l2 5 2-1v11h10V10l2 1 2-5-5-3c-.6 1.6-2.1 2.6-4 2.6S8.6 4.6 8 3z" fill="' + col + '" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>',
  cone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3h4l5 16H5z" fill="var(--cone)" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/><path d="M3 20h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  ball: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5l3.8 2.8-1.4 4.4H9.6l-1.4-4.4z" fill="currentColor"/></svg>',
  goal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" aria-hidden="true"><path d="M3 19V6h18v13" stroke-width="2"/><path d="M3 6l3 4h12l3-4M6 10v9M10 10v9M14 10v9M18 10v9M6 14.5h12" stroke-width=".9"/></svg>',
};
function kitOf(ex) {
  const an = getAnim(ex); if (!an) return null;
  const ids = Object.keys(an.labels); const c = { a: 0, b: 0, gk: 0, joker: 0 }; ids.forEach(id => c[teamOf(id)]++);
  const st = animStatics(ex, an);
  let cones = st.filter(e => e.t === 'cone').length; const zones = st.filter(e => e.t === 'zone').length; const lines = st.filter(e => e.t === 'line').length;
  if (!cones) cones = zones * 4; cones += lines * 2;
  return { a: c.a, b: c.b, j: c.joker, gk: c.gk, cones, goals: st.filter(e => e.t === 'goal').length, balls: Math.max(6, Math.ceil(ids.length * 0.75)), players: ids.length };
}
var kitItems; /* äldre version borttagen, den aktuella definieras längre ner */
var kitRow; /* äldre version borttagen, den aktuella definieras längre ner */
const ownList = () => Object.values(SAVED).filter(x => x && !x.removed && x.own).sort((a, b) => b.savedAt - a.savedAt);
function packHTML() {
  const list = [...ownList(), ...savedList()]; if (!list.length) return '';
  const sel = (ST.today || []).filter(id => list.some(x => x.id === id));
  let h = '<details class="card pack"' + (ST.packOpen || sel.length ? ' open' : '') + '><summary><span class="grow"><span class="label">Packlista</span><b>' + (sel.length ? sel.length + (sel.length === 1 ? ' övning vald' : ' övningar valda') : 'Välj dagens övningar') + '</b></span><span class="pack-chev" aria-hidden="true">▾</span></summary>';
  h += '<div class="stack" style="gap:10px;padding-top:8px"><p class="small muted">Tryck på övningarna du ska köra idag, så ser du vad du behöver ta med.</p><div class="chips">' + list.map(x => '<button type="button" class="chip' + (sel.includes(x.id) ? ' on' : '') + '" data-a="today" data-id="' + esc(x.id) + '" aria-pressed="' + sel.includes(x.id) + '">' + esc(x.name) + '</button>').join('') + '</div>';
  if (sel.length) {
    const tot = { a: 0, b: 0, j: 0, gk: 0, cones: 0, goals: 0, balls: 0, players: 0 };
    sel.forEach(id => { const k = kitOf(list.find(x => x.id === id)); if (k) for (const key in tot) tot[key] = Math.max(tot[key], k[key]); });
    h += '<div class="pack-tot"><span class="label">Ta med</span>' + kitItems(tot) + '<p class="small muted">Räknat på den övning som kräver mest, eftersom ni kör dem efter varandra.</p></div>';
  }
  return h + '</div></details>';
}

/* ---------- Sök med egna ord ---------- */
const SYN = [
  [/tapp|förlor|bollförlust|motpress|kontrapress|vinna tillbaka|vinna bollen tillbaka|återer|gegenpress/, ['Återerövring', 'Omställning till försvar']],
  [/kontr|snabba anfall|snabbt framåt|djupled|bakom backlinjen|löpning i djup/, ['Kontring', 'Omställning till anfall']],
  [/omställ|vinner bollen|bollvinst/, ['Omställning till anfall', 'Omställning till försvar']],
  [/avslut|skjut|skott|göra mål|gör mål|gör inga mål|målchans|straffområde|boxen|inlägg|nick|vägg/, ['Komma till avslut och göra mål']],
  [/uppbygg|bygga|spela ut|bakifrån|backlinj|mittback|målvakten.*spel|ta oss förbi|första pressen|spelbar/, ['Speluppbyggnad']],
  [/press|högt försvar|stör|jaga|stänga|kompakt|förhindra uppbygg/, ['Förhindra speluppbyggnad', 'Återerövring']],
  [/släpp|insläpp|släpper in|rädda|blockera|försvara mål|försvara straff|skottlägen|målvakt/, ['Förhindra och rädda avslut']],
  [/innehav|behålla|rondo|possession|passningsspel|tappar bollen lätt|tempo i pass/, ['Speluppbyggnad']],
];
const TYPE_SYN = [[/rondo|behålla|innehav/, 'Rondo'], [/1 ?mot ?1|duell|dribbl|närkamp/, 'Duell (1 mot 1, 2 mot 2)'], [/överläg|övertal|fler än/, 'Överlägsenhet (t.ex. 3 mot 2)'], [/smålag|små spel|spela match|matchlik/, 'Smålagsspel'], [/avslut|skott|skjut/, 'Avslutsövning']];
const STOP = new Set(['vi', 'och', 'att', 'på', 'en', 'ett', 'det', 'som', 'för', 'med', 'är', 'har', 'inte', 'till', 'av', 'om', 'när', 'man', 'de', 'den', 'jag', 'mitt', 'mina', 'vår', 'våra', 'lag', 'laget', 'spelare', 'spelarna', 'övning', 'övningar', 'träna', 'vill', 'ska', 'kan', 'bra', 'mer', 'mycket', 'hur', 'ofta', 'alltid', 'aldrig', 'blir', 'får', 'våran', 'vårt', 'eller', 'sig', 'dem', 'hela', 'tiden', 'något', 'någon', 'bara', 'också', 'efter', 'under', 'över', 'från', 'sen', 'sedan', 'där', 'här', 'vara']);
const lc = s => String(s || '').toLowerCase();
const normQ = s => lc(s).replace(/[–—-]/g, ' ').replace(/(\d+)\s*(?:mot|v|vs|x)\s*(\d+)/g, '$1 mot $2').replace(/\s+/g, ' ').trim();
function searchBank(q, pool = BANK, limit = 8) {
  const t = normQ(q);
  const phrases = t.match(/\d+ mot \d+/g) || [];
  const rest = t.replace(/\d+ mot \d+/g, ' ');
  const words = rest.split(/[^a-zåäöé0-9]+/).filter(w => w.length > 2 && !STOP.has(w) && w !== 'mot' && w !== 'från');
  const toks = [...phrases.map(p => ({ w: p, stem: p, ph: true })), ...words.map(w => ({ w, stem: w.length > 5 ? w.slice(0, w.length - 2) : w }))];
  const stageHits = new Set(); SYN.forEach(([re, st]) => { if (re.test(t)) st.forEach(s => stageHits.add(s)); });
  const typeHits = new Set(); TYPE_SYN.forEach(([re, ty]) => { if (re.test(t)) typeHits.add(ty); });
  return pool.map(b => {
    const name = normQ(b.name); const tx = normQ([b.stage, b.phase, b.type, catName(catOf(b)), b.org, b.rules, (b.points || []).join(' '), b.orig].join(' '));
    let sc = 0, inName = 0, inAny = 0;
    if (t.length > 2) { if (name === t) sc += 200; else if (name.startsWith(t)) sc += 120; else if (name.includes(t)) sc += 100; }
    toks.forEach(k => {
      if (name.includes(k.stem)) { sc += k.ph ? 8 : 3; inName++; inAny++; }
      else if (tx.includes(k.stem)) { sc += k.ph ? 3 : 1; inAny++; }
    });
    if (toks.length) {
      if (inName === toks.length) sc += 20 + 5 * toks.length;
      else if (inAny === toks.length) sc += 4 + toks.length;
      else if (phrases.length && !phrases.every(p => name.includes(p) || tx.includes(p))) sc -= 6;
    }
    if (stageHits.has(b.stage)) sc += 7;
    if (typeHits.has(b.type)) sc += 2;
    if (toks.length && inAny < Math.ceil(toks.length / 2) && !(t.length > 2 && name.includes(t))) sc = 0;   /* G19: bara övningar där sökordet faktiskt finns */
    if (sc > 0 && ST.n >= b.min && ST.n <= b.max) sc += 0.5;
    return { b, sc };
  }).filter(x => x.sc >= 1).sort((x, y) => y.sc - x.sc || lc(x.b.name).localeCompare(lc(y.b.name), 'sv')).slice(0, limit).map(x => x.b);
}
let SEARCH = null;
var bankSearchHTML; /* äldre version borttagen, den aktuella definieras längre ner */
var bankListHTML; /* äldre version borttagen, den aktuella definieras längre ner */
function stagePhase(stage) { for (const k of ['att', 'def', 'tra']) if (PHASES[k].stages.includes(stage)) return PHASES[k].label; return 'Anfall'; }
function renderBankList() { const box = $('#bank-list'); if (box) box.innerHTML = bankListHTML(); if (ACT) setTimeout(animDraw, 0); }
async function aiSearch() {
  const inp = $('#bq'); if (inp) ST.bankQ = inp.value;
  const q = (ST.bankQ || '').trim(); if (q.length < 3) { toast('Beskriv problemet med några ord först'); if (inp) inp.focus(); return; }
  const sample = await useCap('sample'); if (!sample) { toast('AI-funktionen är inte tillgänglig här just nu'); return; }
  SEARCH = { q, busy: true, picks: [], tip: '', stage: '' }; persist(); renderBankList();
  const list = BANK.map(b => b.id + ' | ' + b.name + ' | ' + b.phase + ': ' + b.stage + ' | ' + b.type + ' | ' + b.min + '–' + b.max + ' spelare | ' + b.level).join('\n');
  const prompt = HEAD + MODEL_REF + '\n\nTRÄNARENS PROBLEM: "' + q + '"\nAntal spelare: ' + ST.n + '. Ålder: ' + ST.age + '.\n\nÖVNINGSBANK (id | namn | skede | typ | antal spelare | nivå):\n' + list +
    '\n\nUPPDRAG: Tolka problemet utifrån SvFF:s skeden och roller. Välj de 3–5 övningar ur banken som bäst tränar just detta, bäst först. Föredra övningar som passar antalet spelare. Skriv för varje övning en mening (högst 25 ord) om varför den hjälper mot problemet.' +
    '\n\nSvara endast med JSON: {"stage":"skedet problemet hör till, exakt enligt referensen","tip":"en kort coachtanke till tränaren, högst 25 ord","picks":[{"id":"b01","why":"..."}]}';
  try {
    const out = await sample.json(prompt, { cache: false });
    const picks = (Array.isArray(out && out.picks) ? out.picks : []).filter(p => p && bankById(String(p.id))).slice(0, 5).map(p => ({ id: String(p.id), why: String(p.why || '').slice(0, 220) }));
    if (!picks.length) throw { code: 'invalid_json' };
    SEARCH.picks = picks; SEARCH.tip = String(out.tip || '').slice(0, 220);
    const st = String(out.stage || ''); SEARCH.stage = allStages().some(x => x.stage === st) ? st : '';
  } catch (e) { SEARCH.err = aiError(e); }
  SEARCH.busy = false; renderBankList();
}

/* ---------- Rita egna övningar ---------- */
let DR = null; let IMG_OK = null; let IMP = null;
const DR_TOOLS = [
  ['move', 'Flytta', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg>'],
  ['a', 'Orange', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="var(--bib-a)" stroke="#fff" stroke-width="1.5"/></svg>'],
  ['b', 'Blå', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="var(--bib-b)" stroke="#fff" stroke-width="1.5"/></svg>'],
  ['joker', 'Joker', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="#fff" stroke="currentColor" stroke-width="1.5"/></svg>'],
  ['gk', 'Målvakt', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="var(--cone)" stroke="#fff" stroke-width="1.5"/></svg>'],
  ['ball', 'Boll', KI.ball],
  ['cone', 'Kon', KI.cone],
  ['goal', 'Mål', KI.goal],
  ['zone', 'Zon', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/></svg>'],
  ['erase', 'Sudda', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20H8l-5-5 10-10 8 8-6 6"/><path d="M8 10l7 7"/></svg>'],
];
const PRE = { a: 'a', b: 'b', gk: 'g', joker: 'j' };
function drBlank() { return { exId: null, name: '', phase: 'Anfall', stage: '', rules: '', organisation: '', points: '', labels: {}, s: [], frames: [{ c: '', p: {}, b: null }], k: 0, tool: 'a', hist: [], preview: false, details: false, dirty: false, note: '' }; }
function drFromAnim(an, meta) {
  const D = Object.assign(drBlank(), meta || {});
  const F = resolveAnim(an);
  D.labels = clone(an.labels); D.s = clone(an.s || []);
  D.frames = F.map(f => ({ c: f.c || '', p: clone(f.pos), b: Array.isArray(f.ball) ? f.ball.slice() : f.ball }));
  if (D.frames[0].c === 'Utgångsläge') D.frames[0].c = '';
  D.tool = 'move'; return D;
}
function drFromEx(ex) {
  const an = getAnim(ex);
  const meta = { name: ex.own ? ex.name : 'Min version: ' + ex.name, phase: ex.phase || 'Anfall', stage: ex.stage || '', rules: ex.rules || '', organisation: ex.organisation || '', points: (ex.coachingPoints || []).join('\n'), exId: ex.own ? ex.id : null };
  if (!an) return Object.assign(drBlank(), meta);
  const D = drFromAnim({ labels: an.labels, frames: an.frames, s: animStatics(ex, an) }, meta);
  return D;
}
function drAnim(D) {
  D = D || DR;
  return { labels: clone(D.labels), frames: D.frames.map((f, i) => ({ c: f.c || (i === 0 ? 'Utgångsläge' : 'Steg ' + (i + 1)), p: clone(f.p), b: Array.isArray(f.b) ? f.b.slice() : f.b })), s: clone(D.s) };
}
function drawEx() { if (!DR) return null; return { id: '__draw', name: DR.name || 'Min övning', phase: DR.phase, stage: DR.stage, sketch: [], anim: drAnim() }; }
function drCounts(D) { const c = { a: 0, b: 0, gk: 0, joker: 0 }; Object.keys(D.labels).forEach(id => c[teamOf(id)]++); return c; }
function drDivision(D) {
  const c = drCounts(D); const tot = c.a + c.b + c.gk + c.joker;
  const parts = [c.a && c.a + ' orange', c.b && c.b + ' blå', c.joker && c.joker + (c.joker > 1 ? ' jokrar' : ' joker'), c.gk && c.gk + (c.gk > 1 ? ' målvakter' : ' målvakt')].filter(Boolean);
  return parts.length ? parts.join(' + ') + ' = ' + tot : '';
}
function drSnap() { const D = DR; D.hist.push(JSON.stringify({ labels: D.labels, s: D.s, frames: D.frames, k: D.k })); if (D.hist.length > 50) D.hist.shift(); D.dirty = true; }
function drSaveDraft() { try { const D = Object.assign({}, DR); delete D.hist; ST.draft = D; persist(); } catch (e) { } }
function drBallPt(f) { if (typeof f.b === 'string' && f.p[f.b]) return [f.p[f.b][0] + 1.5, f.p[f.b][1] + 1.3]; if (Array.isArray(f.b)) return f.b; return null; }
function drArrow(p, q, cls) { const dx = q[0] - p[0], dy = q[1] - p[1]; const d = Math.hypot(dx, dy); if (d < 1.5) return ''; const k = Math.max(0, d - 3.2) / d; return '<line class="' + cls + '" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + (p[0] + dx * k).toFixed(2) + '" y2="' + (p[1] + dy * k).toFixed(2) + '" marker-end="url(#dr-ar-' + cls + ')"/>'; }
function drSVG() {
  const D = DR, f = D.frames[D.k], prev = D.k > 0 ? D.frames[D.k - 1] : null;
  let s = '<svg id="dr-svg" class="pitch dr-svg" viewBox="0 0 ' + BW + ' ' + BH + '" role="img" aria-label="Ritplan">';
  s += '<defs><marker id="dr-ar-run" viewBox="0 0 6 6" refX="1" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6z" fill="#fff"/></marker><marker id="dr-ar-pass" viewBox="0 0 6 6" refX="1" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6z" fill="#FFE45C"/></marker></defs>';
  s += staticSVG(D.s.filter(e => e.t === 'pm'), 'dr');
  D.s.forEach((e, i) => {
    if (e.t === 'zone') s += '<rect data-si="' + i + '" x="' + e.x + '" y="' + e.y + '" width="' + e.w + '" height="' + e.h + '" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.65)" stroke-width=".4" stroke-dasharray="1 1"/>';
    else if (e.t === 'line') s += '<line data-si="' + i + '" x1="' + e.x + '" y1="' + e.y + '" x2="' + e.x2 + '" y2="' + e.y2 + '" stroke="rgba(255,255,255,.7)" stroke-width=".6"/>';
    else if (e.t === 'arrow') s += '<g data-si="' + i + '"><line x1="' + e.x + '" y1="' + e.y + '" x2="' + e.x2 + '" y2="' + e.y2 + '" stroke="transparent" stroke-width="4"/>' + arrowSVG(e) + '</g>';
    if (DR.sel && DR.sel.si === i && e.t !== 'pm' && e.t !== 'sty') { const bb = e.t === 'zone' ? [e.x, e.y, e.w, e.h] : e.t === 'arrow' || e.t === 'line' ? [Math.min(e.x, e.x2), Math.min(e.y, e.y2), Math.abs(e.x2 - e.x), Math.abs(e.y2 - e.y)] : [e.x - 3, e.y - 3, 6, 6]; s += '<rect x="' + (bb[0] - 1) + '" y="' + (bb[1] - 1) + '" width="' + (bb[2] + 2) + '" height="' + (bb[3] + 2) + '" fill="none" stroke="#FFE45C" stroke-width=".4" stroke-dasharray="1 .6" pointer-events="none"/>'; }
  });
  D.s.forEach((e, i) => {
    if (e.t === 'cone') s += '<g data-si="' + i + '" transform="translate(' + e.x + ' ' + e.y + ')"><circle r="3.6" fill="transparent"/><path d="M0 -1.9L1.7 1.3L-1.7 1.3z" fill="var(--cone)"/></g>';
    else if (e.t === 'goal') s += '<g data-si="' + i + '" transform="translate(' + e.x + ' ' + e.y + ')"><rect x="-5.5" y="-3" width="11" height="6" fill="transparent"/><rect x="-4.5" y="-1" width="9" height="2" fill="none" stroke="#fff" stroke-width=".8"/></g>';
  });
  if (prev) {
    Object.keys(D.labels).forEach(id => { const p = prev.p[id], q = f.p[id]; if (p && q && (p[0] !== q[0] || p[1] !== q[1])) { const t = teamOf(id); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.7" fill="' + plFill(t) + '" opacity=".3" pointer-events="none"/>'; s += drArrow(p, q, 'run'); } });
    const bp = drBallPt(prev), bq = drBallPt(f);
    if (bp && bq && (prev.b !== f.b || (Array.isArray(f.b) && String(prev.b) !== String(f.b)))) {
      const fromP = typeof prev.b === 'string' && f.p[prev.b] ? [f.p[prev.b][0] + 1.5, f.p[prev.b][1] + 1.3] : bp;
      const pass = !(typeof prev.b === 'string' && prev.b === f.b);
      if (pass) s += drArrow(fromP, bq, 'pass');
    }
  }
  Object.keys(D.labels).forEach(id => {
    const p = f.p[id]; if (!p) return; const t = teamOf(id);
    s += '<g class="dr-pl" data-pid="' + id + '" transform="translate(' + p[0] + ' ' + p[1] + ')"><circle r="5.2" fill="transparent"/>' + (DR.sel && DR.sel.pid === id ? '<circle r="4.3" fill="none" stroke="#FFE45C" stroke-width=".6" stroke-dasharray="1 .6"/>' : '') + plMark(t, D.labels[id] || '', drSty(D.s), 2.9) + '</g>';
  });
  const bp = drBallPt(f);
  if (bp) s += '<g data-ball="1" transform="translate(' + bp[0] + ' ' + bp[1] + ')"><circle r="3.4" fill="transparent"/><circle r="1.45" fill="#fff" stroke="rgba(0,0,0,.6)" stroke-width=".35"/></g>';
  return s + '</svg>';
}
function drHint() {
  const D = DR, k = D.k, t = D.tool; const nPl = Object.keys(D.labels).length;
  if (D.note) return D.note;
  if (t === 'a' || t === 'b' || t === 'joker' || t === 'gk') return 'Tryck på planen för att lägga ut ' + ({ a: 'orange spelare', b: 'blå spelare', joker: 'jokrar', gk: 'målvakter' })[t] + '. Byt till Flytta när du är klar.';
  if (t === 'ball') return 'Tryck på spelaren som har bollen i steg ' + (k + 1) + '. Tryck på en tom yta för en passning in i ytan eller ett skott.';
  if (t === 'cone' || t === 'goal') return k > 0 ? 'Koner och mål ställer du ut i steg 1.' : 'Tryck på planen för att ställa ut ' + (t === 'cone' ? 'koner.' : 'mål.');
  if (t === 'zone') return k > 0 ? 'Zoner ritar du i steg 1.' : 'Dra med fingret från hörn till hörn för att rita en zon.';
  if (t === 'erase') return 'Tryck på det du vill ta bort.';
  if (!nPl) return 'Börja med att lägga ut spelare: välj Orange eller Blå och tryck på planen.';
  if (k === 0) return 'Steg 1 är utgångsläget. Dra spelare, koner och mål dit du vill ha dem. Tryck sedan på + Nytt steg.';
  return 'Steg ' + (k + 1) + ': dra spelarna dit de springer och ge bollen till rätt spelare med verktyget Boll. Svaga ringar visar var de stod innan.';
}
function drRenderPitch() { const w = $('#dr-pitch'); if (w) w.innerHTML = drSVG(); const h = $('#dr-hint'); if (h) h.textContent = drHint(); }
function openDraw(D) { DR = D; DR.hist = DR.hist || []; if (ACT) { animPause(); ACT = null; } document.body.style.overflow = 'hidden'; drRender(); drSaveDraft(); }
function drRender() {
  const D = DR; const root = $('#draw-root'); if (!D) { root.innerHTML = ''; return; }
  const n = D.frames.length; const f = D.frames[D.k]; const P = PHASES[phaseKey(D.phase)];
  let h = '<div class="draw" role="dialog" aria-label="Rita övning"><div class="draw-in">';
  h += '<div class="draw-top"><button type="button" class="btn sm ghost" data-a="drClose">Stäng</button><input type="text" id="dr-name" maxlength="80" placeholder="Namn på övningen" value="' + esc(D.name) + '" aria-label="Namn på övningen"><button type="button" class="btn sm primary" data-a="drSave">Spara</button></div>';
  if (D.banner) h += '<div class="draw-banner">' + esc(D.banner) + '</div>';
  h += '<div class="draw-tools" role="toolbar" aria-label="Verktyg">' + DR_TOOLS.map(([k, l, ic]) => '<button type="button" class="dtool' + (D.tool === k ? ' on' : '') + '" data-a="drTool" data-k="' + k + '" aria-pressed="' + (D.tool === k) + '">' + ic + '<span>' + l + '</span></button>').join('') + '</div>';
  h += '<div class="pitch-wrap draw-pitch" id="dr-pitch">' + drSVG() + '</div>';
  h += '<p class="draw-hint" id="dr-hint" aria-live="polite">' + esc(drHint()) + '</p>';
  h += '<div class="draw-steps"><span class="label">Steg</span><div class="steps-row">' + D.frames.map((fr, i) => '<button type="button" class="dstep' + (i === D.k ? ' on' : '') + '" data-a="drStep" data-i="' + i + '" aria-pressed="' + (i === D.k) + '">' + (i + 1) + (i === 0 ? '<small>Start</small>' : '') + '</button>').join('') + (n < 26 ? '<button type="button" class="dstep add" data-a="drAddStep" aria-label="Nytt steg">+ Nytt steg</button>' : '') + '</div></div>';
  h += '<div class="draw-cap"><input type="text" id="dr-cap" maxlength="90" placeholder="' + (D.k === 0 ? 'Bildtext, t.ex. Utgångsläge: 4 mot 2 i rutan' : 'Vad händer i steg ' + (D.k + 1) + '? t.ex. Passning till fri 3:e anfallare') + '" value="' + esc(f.c) + '" aria-label="Bildtext för steget"></div>';
  h += '<div class="row draw-act"><button type="button" class="btn sm" data-a="drUndo"' + (D.hist.length ? '' : ' disabled') + '>↶ Ångra</button>' + (D.k > 0 ? '<button type="button" class="btn sm" data-a="drDelStep">Ta bort steg ' + (D.k + 1) + '</button>' : '') + '<button type="button" class="btn sm' + (D.preview ? ' on' : '') + '" data-a="drPreview"' + (n < 2 ? ' disabled' : '') + '>' + (D.preview ? 'Dölj förhandsvisning' : '▶ Förhandsvisa') + '</button></div>';
  if (D.preview && n >= 2) h += '<div class="draw-prev">' + animBlock(drawEx(), 'dr', { noStatus: true }) + kitRow(drawEx()) + '</div>';
  h += '<details class="draw-det"' + (D.details ? ' open' : '') + '><summary>Skede, regler och coachning</summary><div class="stack" style="gap:12px;padding-top:10px">' +
    '<div class="seg">' + ['Anfall', 'Försvar', 'Omställning'].map(p => '<button type="button" data-a="drPhase" data-v="' + p + '" class="' + (D.phase === p ? 'on' : '') + '">' + p + '</button>').join('') + '</div>' +
    '<div class="chips">' + P.stages.map(s => '<button type="button" class="chip' + (D.stage === s ? ' on' : '') + '" data-a="drStage" data-v="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>' +
    '<label class="stack" style="gap:6px"><span class="label">Organisation</span><textarea id="dr-org" rows="3" maxlength="1200" placeholder="Yta, uppdelning och hur övningen startar">' + esc(D.organisation) + '</textarea></label>' +
    '<label class="stack" style="gap:6px"><span class="label">Regler och poäng</span><textarea id="dr-rules" rows="3" maxlength="800" placeholder="t.ex. Mål efter 5 passningar ger 2 poäng">' + esc(D.rules) + '</textarea></label>' +
    '<label class="stack" style="gap:6px"><span class="label">Coachpunkter (en per rad)</span><textarea id="dr-pts" rows="3" maxlength="600">' + esc(D.points) + '</textarea></label>' +
    '<button type="button" class="btn" data-a="drDescribe"' + (D.aiBusy || !Object.keys(D.labels).length ? ' disabled' : '') + '>' + (D.aiBusy ? BALL.replace('ball-spin', 'ball-spin sm') + ' AI:n skriver …' : IC_SPARK + 'Låt AI:n skriva texterna utifrån ritningen') + '</button>' +
    '</div></details>';
  h += '</div></div>';
  root.innerHTML = h;
  if (D.preview && ACT && ACT.u === 'dr') setTimeout(animDraw, 0);
}
function drReadInputs() {
  const D = DR; if (!D) return;
  const v = id => { const e = $('#' + id); return e ? e.value : null; };
  const nm = v('dr-name'); if (nm != null) D.name = nm;
  const cp = v('dr-cap'); if (cp != null) D.frames[D.k].c = cp;
  const o = v('dr-org'); if (o != null) D.organisation = o;
  const r = v('dr-rules'); if (r != null) D.rules = r;
  const p = v('dr-pts'); if (p != null) D.points = p;
  const det = $('.draw-det'); if (det) D.details = det.open;
}
function drPt(e) {
  const svg = $('#dr-svg'); if (!svg) return [50, 32]; const m = svg.getScreenCTM(); if (!m) return [50, 32];
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(m.inverse());
  return [clampX(q.x), clampY(q.y)];
}
let DRAG = null;
function drNewId(team) { const pre = PRE[team]; let i = 1; while (DR.labels[pre + i]) i++; return pre + i; }
function drLabel(team, id) { if (team === 'gk') return 'MV'; if (team === 'joker') return 'J'; return id.slice(1); }
function drDown(e) {
  const D = DR; if (!D || !e.target.closest('#dr-svg')) return;
  if (e.button != null && e.button !== 0) return;
  e.preventDefault(); D.note = '';
  const [x, y] = drPt(e); const tgt = e.target.closest('[data-pid],[data-si],[data-ball]');
  const pid = tgt && tgt.dataset.pid; const si = tgt && tgt.dataset.si != null ? Number(tgt.dataset.si) : null; const isBall = tgt && tgt.dataset.ball;
  const f = D.frames[D.k]; const t = D.tool;
  if (t === 'erase') {
    if (pid) { drSnap(); delete D.labels[pid]; D.frames.forEach(fr => { const p = fr.p[pid]; if (fr.b === pid) fr.b = p ? [p[0] + 1.5, p[1] + 1.3] : null; delete fr.p[pid]; }); }
    else if (si != null) { if (D.k > 0) D.note = 'Koner, mål och zoner tar du bort i steg 1.'; else { drSnap(); D.s.splice(si, 1); } }
    drAfter(); return;
  }
  if (t === 'ball') { drSnap(); const oldB = Array.isArray(f.b) ? f.b.slice() : f.b; f.b = pid ? pid : [x, y]; drPropagateBall(oldB); drAfter(); return; }
  if (isBall && (t === 'move')) { drSnap(); DRAG = { ball: true, oldB: Array.isArray(f.b) ? f.b.slice() : f.b }; return; }
  if (pid) {
    drSnap(); const old = f.p[pid].slice(); const idx = [D.k];
    for (let j = D.k + 1; j < D.frames.length; j++) { const q = D.frames[j].p[pid]; if (q && q[0] === old[0] && q[1] === old[1]) idx.push(j); else break; }
    DRAG = { pid, idx, dx: old[0] - x, dy: old[1] - y }; return;
  }
  if (si != null && (t === 'move' || t === 'cone' || t === 'goal' || t === 'zone')) {
    if (D.k > 0) { D.note = 'Koner, mål och zoner flyttar du i steg 1.'; drRenderPitch(); return; }
    drSnap(); const el = D.s[si]; DRAG = { si, dx: el.x - x, dy: el.y - y }; return;
  }
  if (t === 'a' || t === 'b' || t === 'joker' || t === 'gk') {
    if (Object.keys(D.labels).length >= 30) { D.note = 'Max 30 spelare på planen.'; drRenderPitch(); return; }
    if (t === 'gk' && drCounts(D).gk >= 4) { D.note = 'Max 4 målvakter.'; drRenderPitch(); return; }
    drSnap(); const id = drNewId(t); D.labels[id] = drLabel(t, id); D.frames.forEach(fr => fr.p[id] = [x, y]);
    if (!D.frames.some(fr => fr.b != null) && t !== 'gk') D.frames.forEach(fr => fr.b = id);
    drAfter(); return;
  }
  if (t === 'cone' || t === 'goal') { if (D.k > 0) { D.note = 'Koner och mål ställer du ut i steg 1.'; drRenderPitch(); return; } if (D.s.length >= 30) { D.note = 'Max 30 koner, mål och zoner.'; drRenderPitch(); return; } drSnap(); D.s.push({ t, x, y }); drAfter(); return; }
  if (t === 'zone') { if (D.k > 0) { D.note = 'Zoner ritar du i steg 1.'; drRenderPitch(); return; } drSnap(); D.s.push({ t: 'zone', x, y, w: 2, h: 2 }); DRAG = { zone: D.s.length - 1, x0: x, y0: y }; drRenderPitch(); return; }
  drRenderPitch();
}
function drPropagateBall(oldB) {
  const D = DR; const same = (a, b) => a === b || (Array.isArray(a) && Array.isArray(b) && a[0] === b[0] && a[1] === b[1]);
  const nb = D.frames[D.k].b;
  for (let j = D.k + 1; j < D.frames.length; j++) { if (same(D.frames[j].b, oldB)) D.frames[j].b = Array.isArray(nb) ? nb.slice() : nb; else break; }
}
function drMove(e) {
  if (!DRAG || !DR) return; e.preventDefault();
  const [x, y] = drPt(e); const D = DR;
  if (DRAG.pid) { const np = [clampX(x + DRAG.dx), clampY(y + DRAG.dy)]; DRAG.idx.forEach(j => D.frames[j].p[DRAG.pid] = np); DRAG.moved = true; }
  else if (DRAG.si != null) { const el = D.s[DRAG.si]; const nx = clampX(x + DRAG.dx), ny = clampY(y + DRAG.dy); if (el.t === 'zone') { el.x = Math.max(0, Math.min(BW - el.w, nx)); el.y = Math.max(0, Math.min(BH - el.h, ny)); } else if (el.t === 'line') { const ddx = nx - el.x, ddy = ny - el.y; el.x = nx; el.y = ny; el.x2 = clampX(el.x2 + ddx); el.y2 = clampY(el.y2 + ddy); } else { el.x = nx; el.y = ny; } DRAG.moved = true; }
  else if (DRAG.zone != null) { const z = D.s[DRAG.zone]; z.x = Math.min(DRAG.x0, x); z.y = Math.min(DRAG.y0, y); z.w = Math.max(2, Math.abs(x - DRAG.x0)); z.h = Math.max(2, Math.abs(y - DRAG.y0)); }
  else if (DRAG.ball) { D.frames[D.k].b = [x, y]; DRAG.pt = [x, y]; }
  drRenderPitch();
}
function drUp() {
  if (!DRAG || !DR) { DRAG = null; return; }
  const D = DR; const f = D.frames[D.k];
  if (DRAG.zone != null) { const z = D.s[DRAG.zone]; if (z.w < 4 || z.h < 4) { D.s.splice(DRAG.zone, 1); D.note = 'Dra längre för att rita en zon.'; } }
  if (DRAG.ball) { if (DRAG.pt) { let best = null, bd = 5; Object.keys(D.labels).forEach(id => { const p = f.p[id]; const d = Math.hypot(p[0] - DRAG.pt[0], p[1] - DRAG.pt[1]); if (d < bd) { bd = d; best = id; } }); if (best) f.b = best; drPropagateBall(DRAG.oldB); } else D.hist.pop(); }
  if (DRAG.pid && !DRAG.moved) D.hist.pop();
  DRAG = null; drAfter();
}
function drAfter() { drRenderPitch(); const u = $('[data-a="drUndo"]'); if (u) u.disabled = !DR.hist.length; if (DR.preview) { if (ACT && ACT.u === 'dr') { animPause(); ACT = null; } const pv = $('.draw-prev'); if (pv) pv.innerHTML = DR.frames.length >= 2 ? animBlock(drawEx(), 'dr', { noStatus: true }) + kitRow(drawEx()) : ''; } drSaveDraft(); }
document.addEventListener('pointerdown', e => { if (DR && e.target.closest && e.target.closest('#dr-svg')) drDown(e); });
window.addEventListener('pointermove', e => { if (DRAG) drMove(e); }, { passive: false });
window.addEventListener('pointerup', () => { if (DRAG) drUp(); });
window.addEventListener('pointercancel', () => { if (DRAG) drUp(); });
document.addEventListener('input', e => {
  if (!DR || !e.target.id || !e.target.id.startsWith('dr-')) return;
  drReadInputs(); DR.dirty = true; clearTimeout(drSaveDraft.t); drSaveDraft.t = setTimeout(drSaveDraft, 400);
});
function closeDraw() { DR = null; DRAG = null; if (ACT && ACT.u === 'dr') { animPause(); ACT = null; } $('#draw-root').innerHTML = ''; document.body.style.overflow = ''; }
function saveDraw() {
  drReadInputs(); const D = DR;
  const ids = Object.keys(D.labels);
  if (!ids.length) { D.note = 'Lägg ut minst en spelare först.'; drRenderPitch(); return; }
  if (D.frames.length < 2) { D.note = 'Lägg till minst ett steg till, så att något händer. Tryck på + Nytt steg.'; drRenderPitch(); return; }
  const an = cleanAnim({ players: ids.map(id => ({ id, n: D.labels[id] })), frames: drAnim(D).frames, s: D.s });
  if (!an) { D.note = 'Ritningen gick inte att spara. Kontrollera att spelarna står på planen.'; drRenderPitch(); return; }
  const old = D.exId && SAVED[D.exId] ? SAVED[D.exId] : null;
  const ex = Object.assign({}, old || {}, {
    id: D.exId || 'own-' + uid(), own: true, name: (D.name || '').trim() || 'Min övning', phase: D.phase, stage: D.stage, type: 'Egen övning',
    minutes: old ? old.minutes : ST.minutes, area: old ? old.area : '', division: drDivision(D), organisation: D.organisation.trim(), rules: D.rules.trim(),
    coachingPoints: D.points.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 6), questions: [], criteria: [], sketch: [], anim: an, players: ids.length,
    created: old ? old.created : Date.now(), fromPhoto: D.fromPhoto || (old && old.fromPhoto) || false
  });
  delete ex.removed; saveFav(ex); delete ST.draft; persist();
  closeDraw(); ST.view = 'draw'; render(); window.scrollTo(0, 0); toast(old ? 'Övningen är uppdaterad' : 'Övningen är sparad under Mina egna övningar');
}
async function drDescribe() {
  drReadInputs(); const D = DR;
  const sample = await useCap('sample'); if (!sample) { toast('AI-funktionen är inte tillgänglig här just nu'); return; }
  D.aiBusy = true; drRender();
  const an = drAnim(D);
  const players = Object.keys(D.labels).map(id => ({ id, lag: TEAM_NAME[teamOf(id)], n: D.labels[id] }));
  const prompt = HEAD + MODEL_REF + '\n\nEn tränare har ritat en egen övning på en taktiktavla. Planen är 100 bred och 64 hög. Spelarna: ' + JSON.stringify(players) + '. Fasta föremål (koner, mål, zoner): ' + JSON.stringify(D.s) +
    '. Stegen i ordning (p = positioner, b = spelaren med bollen eller [x,y] om bollen är fri, c = tränarens bildtext): ' + JSON.stringify(an.frames.map((f, i) => ({ steg: i + 1, c: D.frames[i].c || '', p: f.p, b: f.b }))) +
    (D.name ? '\nTränarens namn på övningen: ' + D.name : '') + (D.stage ? '\nSkede: ' + D.stage : '') +
    '\n\nUPPDRAG: Förstå vad övningen tränar utifrån rörelserna. Skriv en tydlig beskrivning på svenska som en tränare kan använda direkt. Ge varje steg en kort bildtext (högst 10 ord) som beskriver vad som händer.' +
    '\n\nSvara endast med JSON: {"name":"kort namn","phase":"Anfall|Försvar|Omställning","stage":"skedet exakt enligt referensen","organisation":"2–3 meningar om yta i meter, uppdelning och start","rules":"regler och poäng","coachingPoints":["...","...","..."],"captions":["Utgångsläge: ...","..."]}';
  try {
    const out = await sample.json(prompt, { cache: false }); if (!out || typeof out !== 'object') throw { code: 'invalid_json' };
    if (!DR) return;
    if (!D.name.trim() || /^Min version/.test(D.name)) D.name = String(out.name || D.name).slice(0, 80);
    if (['Anfall', 'Försvar', 'Omställning'].includes(out.phase)) D.phase = out.phase;
    if (PHASES[phaseKey(D.phase)].stages.includes(out.stage)) D.stage = out.stage;
    if (!D.organisation.trim()) D.organisation = String(out.organisation || '').slice(0, 1200);
    if (!D.rules.trim()) D.rules = String(out.rules || '').slice(0, 800);
    if (!D.points.trim() && Array.isArray(out.coachingPoints)) D.points = out.coachingPoints.slice(0, 4).map(s => String(s).slice(0, 160)).join('\n');
    if (Array.isArray(out.captions)) D.frames.forEach((f, i) => { if (!f.c && out.captions[i]) f.c = String(out.captions[i]).slice(0, 90); });
    D.details = true; D.dirty = true; toast('Texterna är klara. Kolla och ändra om du vill.');
  } catch (e) { toast(aiError(e)); }
  if (DR) { DR.aiBusy = false; drRender(); drSaveDraft(); }
}

/* ---------- Importera från foto ---------- */
const ANIM_RULES = '\n\nPLANEN: 100 bred (x) och 64 hög (y), alla koordinater inom 1–99 och 1–63. Vänd övningen så att planen blir liggande.' +
  '\nSPELARE: id "a1", "a2" … för lag A (orange), "b1" … för lag B (blå), "g1", "g2" för målvakter och "j1" … för jokrar eller neutrala. "n" är en kort etikett, till exempel siffra eller "MV".' +
  '\nFASTA FÖREMÅL i "s": mål {"t":"goal","x","y"}, koner {"t":"cone","x","y"}, zoner {"t":"zone","x","y","w","h"} och linjer {"t":"line","x","y","x2","y2"}.' +
  '\nBILDER: 8–16 nyckelbilder. Bild 1 har ALLA spelares positioner. Följande bilder har bara spelare som flyttar sig. En spelare flyttar högst cirka 12 enheter per bild. "b" är id på spelaren med bollen, eller [x,y] när bollen är på väg, fri eller i mål. "c" är en kort bildtext (högst 12 ord).';
function photoPrompt() {
  return HEAD + MODEL_REF + '\n\nBILDEN visar en fotbollsövning: en skiss, en sida ur en bok eller PDF, en whiteboard eller en skärmbild. Läs av den noga: planens form och mått, koner, mål, zoner, spelare (lag, färger och antal), pilar för passningar, löpningar och dribblingar, och all text.' +
    '\nOm bilden inte visar någon fotbollsövning, svara endast {"error":"kort förklaring"}.' +
    '\n\nUPPDRAG:\n1. "exercise": beskriv övningen på svenska. Använd texten i bilden om den finns.\n2. "anim": animera HELA aktionen. Placera spelare och föremål så som på bilden. Följ pilarna i rätt ordning (passning, löpning, dribbling) och fortsätt aktionen logiskt till ett tydligt slut, till exempel avslut, bollvinst eller ny start.' + ANIM_RULES +
    '\n\nSvara endast med JSON: {"exercise":{"name":"kort namn","phase":"Anfall|Försvar|Omställning","stage":"skedet exakt enligt referensen","organisation":"yta, uppdelning och start","rules":"regler och poäng","coachingPoints":["...","...","..."]},"anim":{"players":[{"id":"a1","n":"1"}],"s":[],"frames":[{"c":"Utgångsläge","p":{"a1":[20,40]},"b":"a1"}]}}';
}
function shrinkImage(file, maxBytes) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => {
      let w = img.naturalWidth, h = img.naturalHeight; const maxSide = 1600; const sc = Math.min(1, maxSide / Math.max(w, h)); w = Math.round(w * sc); h = Math.round(h * sc);
      const cv = document.createElement('canvas'); const tryQ = (q, s) => { cv.width = Math.round(w * s); cv.height = Math.round(h * s); const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height); cv.toBlob(b => { if (!b) { URL.revokeObjectURL(url); rej(new Error('blob')); return; } if (maxBytes && b.size > maxBytes && s > .3) tryQ(.75, s * .75); else { URL.revokeObjectURL(url); res(b); } }, 'image/jpeg', q); };
      tryQ(.86, 1);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('img')); };
    img.src = url;
  });
}
async function checkImages() { try { const s = await useCap('sample'); if (!s || !s.limits) { IMG_OK = false; return; } const l = await s.limits(); IMG_OK = !!(l && l.images); } catch (e) { IMG_OK = false; } if (ST.view === 'draw') render(); }
async function importPhoto(file) {
  if (!file) return;
  if (!/^image\//.test(file.type || 'image/')) { toast('Välj en bild, till exempel ett foto eller en skärmbild'); return; }
  const sample = await useCap('sample'); if (!sample) { toast('AI-funktionen är inte tillgänglig här just nu'); return; }
  let lim = null; try { lim = await sample.limits(); } catch (e) { }
  if (!lim || !lim.images) { IMP = { err: 'Bilder kan inte tolkas här just nu.' }; render(); return; }
  IMP = { busy: true, name: file.name || 'bild' }; render();
  try {
    const blob = await shrinkImage(file, lim.images.maxBytes);
    const out = await sample.json(photoPrompt(), { images: [blob], cache: false });
    if (out && out.error && !out.anim) throw { msg: 'AI:n hittade ingen övning i bilden: ' + String(out.error).slice(0, 160) };
    const an = cleanAnim(out && out.anim); if (!an) throw { code: 'invalid_json' };
    const x = (out && out.exercise) || {};
    const phase = ['Anfall', 'Försvar', 'Omställning'].includes(x.phase) ? x.phase : 'Anfall';
    const D = drFromAnim(an, { name: String(x.name || 'Övning från bild').slice(0, 80), phase, stage: PHASES[phaseKey(phase)].stages.includes(x.stage) ? x.stage : '', organisation: String(x.organisation || '').slice(0, 1200), rules: String(x.rules || '').slice(0, 800), points: (Array.isArray(x.coachingPoints) ? x.coachingPoints : []).slice(0, 4).map(s => String(s).slice(0, 160)).join('\n') });
    D.banner = 'AI:n har gjort om bilden till en animation. Kolla att spelarna står rätt, dra dem om något är fel, och tryck på Spara.';
    D.fromPhoto = true; D.preview = true; D.dirty = true;
    IMP = null; render(); openDraw(D);
  } catch (e) { IMP = { err: e && e.msg ? e.msg : aiError(e) }; render(); }
}
document.addEventListener('change', e => { if (e.target && e.target.id === 'imp-file') { const f = e.target.files && e.target.files[0]; e.target.value = ''; importPhoto(f); } });

/* ---------- Rita-fliken ---------- */
function drawTabHTML() {
  const own = ownList();
  let h = '<div class="stack" style="gap:4px"><h2>Rita och importera</h2><p class="muted small">' + (NO_AI ? 'Rita en egen övning steg för steg, eller ladda upp en bild av en övning du redan har – ett foto, en skärmbild eller en whiteboard.' : 'Rita en egen övning steg för steg, eller fota en övning från en bok, en PDF eller en whiteboard. Den blir en animation precis som övningarna i banken.') + '</p></div>';
  if (ST.draft && ST.draft.frames) h += '<div class="card draft"><div class="grow"><b>Osparat utkast</b><br><span class="small muted">' + esc(ST.draft.name || 'Namnlös övning') + ' · ' + ST.draft.frames.length + (ST.draft.frames.length === 1 ? ' steg' : ' steg') + '</span></div><button type="button" class="btn sm primary" data-a="drResume">Fortsätt</button><button type="button" class="btn sm ghost" data-a="drDiscard">Släng</button></div>';
  h += '<div class="cta-grid"><button type="button" class="cta" data-a="drNew"><span class="cta-ic"><svg viewBox="0 0 48 32" aria-hidden="true"><rect x="1" y="1" width="46" height="30" rx="3" fill="var(--pitch)"/><path d="M24 1v30" stroke="rgba(255,255,255,.6)" stroke-width="1"/><circle cx="24" cy="16" r="5" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1"/><circle cx="12" cy="11" r="3" fill="var(--bib-a)" stroke="#fff"/><circle cx="34" cy="20" r="3" fill="var(--bib-b)" stroke="#fff"/><path d="M14 13l15 6" stroke="#FFE45C" stroke-width="1.4" stroke-dasharray="2 1.5"/></svg></span><b>Rita ny övning</b><small>Lägg ut spelare, koner och mål. Dra dem steg för steg och se animationen.</small></button>';
  h += upCtaHTML() + (NO_AI || IMG_OK === false ? '</div>' :
    '<label class="cta' + (IMP && IMP.busy ? ' busy' : '') + '"><input type="file" id="imp-file" accept="image/*" hidden' + (IMP && IMP.busy ? ' disabled' : '') + '><span class="cta-ic">' + CAM + '</span><b>Fota eller ladda upp</b><small>En skiss, en sida ur en bok eller en whiteboard blir en animation.</small></label></div>');
  if (IMP && IMP.busy) h += '<div class="card phcard">' + BALL + '<div class="grow"><b>AI:n läser bilden …</b><br><span class="small muted">Spelare, pilar och text blir en animation. Det tar en halv minut eller så.</span></div></div>';
  else if (IMP && IMP.err) h += '<div class="err">' + esc(IMP.err) + '</div>';
  h += drMallarHTML();
  h += '<div class="spread" style="margin-top:6px"><h2>Mina egna övningar <span class="muted num" style="font-size:20px">' + own.length + '</span></h2><label class="btn sm up-own-btn"><input type="file" id="up-file3" accept="image/*,application/pdf,.pdf" hidden>+ Ladda upp bild eller PDF</label></div>';
  if (!own.length) h += '<div class="card empty"><h3 style="color:var(--ink)">Inga egna övningar än</h3><p>Övningar du ritar eller laddar upp hamnar här och synkas till dina andra enheter. Du kan också trycka på "Rita egen version" på en övning i banken.</p></div>';
  else h += '<div class="tiles">' + own.map(ex => exTile(ex)).join('') + '</div>';
  return h;
}
const CAM = '<svg viewBox="0 0 48 32" aria-hidden="true"><rect x="8" y="7" width="32" height="22" rx="4" fill="var(--surface-2)" stroke="currentColor" stroke-width="1.6"/><path d="M18 7l2.5-4h7L30 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="24" cy="18" r="6.5" fill="var(--pitch)" stroke="currentColor" stroke-width="1.6"/><circle cx="21.5" cy="16" r="1.6" fill="var(--bib-a)"/><circle cx="26.5" cy="20" r="1.6" fill="var(--bib-b)"/></svg>';

/* ---------- Händelser för v8 ---------- */
let bqT = 0;
document.addEventListener('input', e => { if (e.target.id === 'bq') { ST.bankQ = e.target.value; const cb = $('#bq-clear'); if (cb) cb.hidden = !e.target.value; clearTimeout(bqT); bqT = setTimeout(() => { persist(); renderBankList(); }, 220); } });
document.addEventListener('keydown', e => { if (e.target && e.target.id === 'bq' && e.key === 'Enter') { e.preventDefault(); aiSearch(); } });
document.addEventListener('toggle', e => { if (e.target.matches && e.target.matches('details.pack')) ST.packOpen = e.target.open; if (DR && e.target.matches && e.target.matches('details.draw-det')) DR.details = e.target.open; }, true);
Object.assign(A, {
  hl: el => { const u = el.dataset.u, id = el.dataset.pid; HL[u] = HL[u] === id ? null : id; refreshPitch(u, el.dataset.id); },
  hlClear: el => { HL[el.dataset.u] = null; refreshPitch(el.dataset.u, el.dataset.id); },
  today: el => { const id = el.dataset.id; const t = new Set(ST.today || []); if (t.has(id)) t.delete(id); else t.add(id); ST.today = [...t]; ST.packOpen = true; persist(); render(); },
  aiSearch: () => aiSearch(),
  clearSearch: () => { ST.bankQ = ''; SEARCH = null; persist(); render(); },
  searchMake: () => {
    const q = (ST.bankQ || '').trim(); if (!q || isBusy()) return;
    ST.extra = q.slice(0, 300); ST.moreOpen = true;
    if (SEARCH && SEARCH.q === q && SEARCH.stage) { const ph = stagePhase(SEARCH.stage); ST.phase = phaseKey(ph); ST.stage = SEARCH.stage; }
    ST.view = 'make'; ST.editOpen = false; persist(); generate(3); window.scrollTo(0, 0); toast('Skapar tre övningar för ditt problem');
  },
  drNew: () => openDraw(drBlank()),
  drResume: () => { const d = ST.draft; if (!d) return; openDraw(Object.assign(drBlank(), clone(d), { hist: [] })); },
  drDiscard: () => { if (A.drDiscard.armed) { delete ST.draft; persist(); render(); A.drDiscard.armed = false; toast('Utkastet är slängt'); } else { A.drDiscard.armed = true; toast('Tryck på Släng igen för att slänga utkastet'); setTimeout(() => A.drDiscard.armed = false, 3000); } },
  drEdit: el => { const ex = findEx(el.dataset.id); if (!ex) return; openDraw(drFromEx(ex)); },
  drClose: () => { drReadInputs(); drSaveDraft(); closeDraw(); if (ST.view === 'draw') render(); toast('Utkastet finns kvar under Rita'); },
  drSave: () => saveDraw(),
  drTool: el => { drReadInputs(); DR.tool = el.dataset.k; DR.note = ''; document.querySelectorAll('.dtool').forEach(b => { const on = b.dataset.k === DR.tool; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); drRenderPitch(); },
  drStep: el => { drReadInputs(); DR.k = Number(el.dataset.i); DR.note = ''; drRender(); },
  drAddStep: () => { drReadInputs(); if (DR.frames.length >= 26) return; drSnap(); const f = DR.frames[DR.k]; DR.frames.splice(DR.k + 1, 0, { c: '', p: clone(f.p), b: Array.isArray(f.b) ? f.b.slice() : f.b }); DR.k++; if (DR.tool !== 'ball') DR.tool = 'move'; DR.note = ''; drRender(); drSaveDraft(); },
  drDelStep: () => { drReadInputs(); if (DR.k === 0) return; drSnap(); DR.frames.splice(DR.k, 1); DR.k = Math.max(0, DR.k - 1); drRender(); drSaveDraft(); },
  drUndo: () => { const D = DR; if (!D.hist.length) return; const o = JSON.parse(D.hist.pop()); D.labels = o.labels; D.s = o.s; D.frames = o.frames; D.k = Math.min(o.k, o.frames.length - 1); D.note = ''; drRender(); drSaveDraft(); },
  drPreview: () => { drReadInputs(); DR.preview = !DR.preview; if (ACT && ACT.u === 'dr') { animPause(); ACT = null; } drRender(); if (DR.preview) setTimeout(() => animStart('dr', '__draw', 0), 60); },
  drPhase: el => { drReadInputs(); DR.phase = el.dataset.v; DR.stage = ''; DR.details = true; drRender(); },
  drStage: el => { drReadInputs(); DR.stage = DR.stage === el.dataset.v ? '' : el.dataset.v; DR.details = true; drRender(); },
  drDescribe: () => drDescribe(),
  ownDel: el => { const id = el.dataset.id; if (A.ownDel.armed === id) { unsaveFav(id); A.ownDel.armed = null; render(); toast('Övningen är borttagen'); } else { A.ownDel.armed = id; toast('Tryck på Ta bort igen för att radera övningen'); setTimeout(() => { if (A.ownDel.armed === id) A.ownDel.armed = null; }, 3000); } },
});
checkImages();

