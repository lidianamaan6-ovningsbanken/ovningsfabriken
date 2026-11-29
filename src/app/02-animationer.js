/* ============ Animationer: hela aktionen från start till slut ============ */
const FRAME_SEC = 1.15;
const ID_RE = /^[abgj]\d{1,2}$/;
const clampX = v => Math.max(1, Math.min(BW - 1, Math.round(Number(v) * 10) / 10));
const clampY = v => Math.max(1, Math.min(BH - 1, Math.round(Number(v) * 10) / 10));
const teamOf = id => id[0] === 'a' ? 'a' : id[0] === 'b' ? 'b' : id[0] === 'g' ? 'gk' : 'joker';

/* Tvätta AI:ns animation till ett säkert format */
function cleanStatic(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.filter(e => e && ['cone', 'goal', 'zone', 'line'].includes(e.t) && isFinite(+e.x) && isFinite(+e.y)).slice(0, 30).map(e => {
    const o = { t: e.t, x: clampX(e.x), y: clampY(e.y) };
    if (e.t === 'zone') { o.w = Math.max(2, Math.min(BW, Number(e.w) || 10)); o.h = Math.max(2, Math.min(BH, Number(e.h) || 10)); }
    if (e.t === 'line') { if (!isFinite(+e.x2) || !isFinite(+e.y2)) return null; o.x2 = clampX(e.x2); o.y2 = clampY(e.y2); }
    return o;
  }).filter(Boolean);
}
function cleanAnim(raw) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.frames) || raw.frames.length < 2) return null;
  const labels = {}; (Array.isArray(raw.players) ? raw.players : []).forEach(p => { if (p && ID_RE.test(String(p.id))) labels[p.id] = String(p.n ?? '').slice(0, 3); });
  const frames = raw.frames.slice(0, 26).map(f => {
    const p = {}; const src = f && f.p && typeof f.p === 'object' ? f.p : {};
    for (const id in src) { const v = src[id]; if (ID_RE.test(id) && Array.isArray(v) && isFinite(+v[0]) && isFinite(+v[1])) p[id] = [clampX(v[0]), clampY(v[1])]; }
    let b = null; if (typeof f.b === 'string' && ID_RE.test(f.b)) b = f.b; else if (Array.isArray(f.b) && isFinite(+f.b[0]) && isFinite(+f.b[1])) b = [clampX(f.b[0]), clampY(f.b[1])];
    return { c: String(f.c || '').slice(0, 90), p, b };
  });
  const ids = new Set(); frames.forEach(f => Object.keys(f.p).forEach(id => ids.add(id)));
  if (!ids.size) return null;
  ids.forEach(id => { if (!(id in labels)) labels[id] = ''; });
  return { labels, frames, s: cleanStatic(raw.s) };
}

/* Fyll i alla positioner i varje bild och tolka bollen */
function resolveAnim(an) {
  const ids = Object.keys(an.labels); const first = {};
  an.frames.forEach(f => ids.forEach(id => { if (!first[id] && f.p[id]) first[id] = f.p[id]; }));
  let cur = {}; ids.forEach(id => cur[id] = first[id] || [50, 32]);
  let ball = null;
  const out = an.frames.map((f, i) => {
    cur = Object.assign({}, cur, f.p);
    if (f.b != null) ball = f.b; else if (i === 0) ball = ids[0];
    if (typeof ball === 'string' && !cur[ball]) ball = [50, 32];
    return { pos: cur, ball, c: prettyCap(f.c, an.labels), dur: 1 };
  });
  for (let k = 1; k < out.length; k++) { let m = 0; ids.forEach(id => { const p = out[k - 1].pos[id], q = out[k].pos[id]; if (p && q) m = Math.max(m, Math.hypot(q[0] - p[0], q[1] - p[1])); }); out[k].dur = Math.min(2.6, Math.max(1, m / 11)); }
  return out;
}

/* Automatisk animation från skissen (alla övningar får en direkt) */
function autoAnim(sketch) {
  sketch = Array.isArray(sketch) ? sketch : [];
  const players = sketch.filter(e => ['a', 'b', 'gk', 'joker'].includes(e.t));
  if (!players.length) return null;
  const cnt = { a: 0, b: 0, gk: 0, joker: 0 }; const pre = { a: 'a', b: 'b', gk: 'g', joker: 'j' };
  const labels = {}; const pos = {};
  players.forEach(e => { const id = pre[e.t] + (++cnt[e.t]); labels[id] = e.t === 'gk' ? 'MV' : e.t === 'joker' ? 'J' : String(cnt[e.t]); pos[id] = [e.x, e.y]; });
  const ids = Object.keys(pos); const d2 = (p, x, y) => (p[0] - x) ** 2 + (p[1] - y) ** 2;
  const nearest = (x, y, filt) => { let best = null, bd = Infinity; ids.forEach(id => { if (filt && !filt(id)) return; const d = d2(pos[id], x, y); if (d < bd) { bd = d; best = id; } }); return { id: best, d: Math.sqrt(bd) }; };
  const ballEl = sketch.find(e => e.t === 'ball');
  let owner = ballEl ? nearest(ballEl.x, ballEl.y).id : ids.find(id => id[0] === 'a') || ids[0]; let ballPt = null;
  const frames = [{ c: 'Utgångsläge', p: Object.assign({}, pos), b: owner }];
  const goals = sketch.filter(e => e.t === 'goal');
  const react = (bx, by, attTeam) => {
    const moved = {};
    ids.forEach(id => {
      const t = teamOf(id); if (t === attTeam || t === 'joker' || t === 'gk') return;
      const p = pos[id]; const dx = bx - p[0], dy = by - p[1]; const d = Math.hypot(dx, dy); if (d > 30 || d < 3) return;
      const k = Math.min(7, d * 0.35) / d; const np = [clampX(p[0] + dx * k), clampY(p[1] + dy * k)]; pos[id] = np; moved[id] = np;
    });
    return moved;
  };
  sketch.filter(e => ['pass', 'run', 'drib'].includes(e.t)).forEach(m => {
    if (m.t === 'pass') {
      const from = nearest(m.x, m.y); if (from.id) owner = from.id; ballPt = null;
      const ownerTeam = teamOf(owner);
      const to = nearest(m.x2, m.y2, id => id !== owner);
      const nearGoal = goals.some(g => Math.hypot(g.x - m.x2, g.y - m.y2) < 7);
      if (to.id && to.d < 9 && !nearGoal) {
        pos[to.id] = [m.x2, m.y2]; const p = { [to.id]: pos[to.id] }; Object.assign(p, react(m.x2, m.y2, ownerTeam));
        frames.push({ c: 'Passning till nästa spelare', p, b: to.id }); owner = to.id;
      } else {
        frames.push({ c: nearGoal ? 'Avslut mot mål' : 'Passning in i ytan', p: react(m.x2, m.y2, ownerTeam), b: [m.x2, m.y2] }); ballPt = [m.x2, m.y2]; owner = null;
        if (nearGoal) frames.push({ c: 'Mål! Ny start från utgångsläget', p: {}, b: [m.x2, m.y2] });
      }
    } else {
      const who = m.t === 'drib' && owner ? owner : nearest(m.x, m.y).id; if (!who) return;
      const reaches = ballPt && Math.hypot(ballPt[0] - m.x2, ballPt[1] - m.y2) < 7;
      pos[who] = [m.x2, m.y2]; const p = { [who]: pos[who] };
      if (m.t === 'drib') { owner = who; Object.assign(p, react(m.x2, m.y2, teamOf(who))); frames.push({ c: 'Spelaren driver bollen framåt', p, b: who }); }
      else if (reaches && frames.length && Array.isArray(frames[frames.length - 1].b) && frames[frames.length - 1].b[0] === ballPt[0] && frames[frames.length - 1].b[1] === ballPt[1]) { const lf = frames[frames.length - 1]; lf.p[who] = pos[who]; lf.b = who; lf.c = 'Passning i djupled till löpande spelare'; owner = who; ballPt = null; }
      else if (reaches) { owner = who; ballPt = null; Object.assign(p, react(m.x2, m.y2, teamOf(who))); frames.push({ c: 'Löpning in i ytan och mottagning', p, b: who }); }
      else { const ball = owner && pos[owner] ? pos[owner] : (ballPt || [50, 32]); Object.assign(p, react(ball[0], ball[1], teamOf(owner || who))); frames.push({ c: 'Löpning in i fri yta', p, b: owner || ballPt }); }
    }
  });
  if (frames.length < 2 && owner && pos[owner]) frames.push({ c: 'Försvararna flyttar mot bollen', p: react(pos[owner][0], pos[owner][1], teamOf(owner)), b: owner });
  if (frames.length < 2) return null;
  return { labels, frames, s: [], auto: true };
}
const REVIEWED_ANIMATIONS = new Set(['b01', 'b02', 'b03', 'sd04']);
const getAnim = ex => (ex?.fromBank && REVIEWED_ANIMATIONS.has(ex.basedOn) ? ANIMS[ex.basedOn] : ex?.anim)
  || (ex?.fromBank ? ANIMS[ex.basedOn] : null) || autoAnim(ex?.sketch);
var staticSVG; /* äldre version borttagen, den aktuella definieras längre ner */
function animStatics(ex, an) { const fromSketch = (ex.sketch || []).filter(e => ['cone', 'goal', 'zone', 'line'].includes(e.t)); return (an && an.s && an.s.length) ? an.s : fromSketch; }
function ballXY(F, k, posOverride) {
  const fr = F[k]; const b = fr.ball; const pos = posOverride || fr.pos;
  if (typeof b === 'string' && pos[b]) return [pos[b][0] + 1.5, pos[b][1] + 1.3];
  if (Array.isArray(b)) return b; return [50, 32];
}
const easeIO = a => a < .5 ? 2 * a * a : 1 - Math.pow(-2 * a + 2, 2) / 2;
const lerp = (p, q, a) => [p[0] + (q[0] - p[0]) * a, p[1] + (q[1] - p[1]) * a];

/* Uppspelare (en åt gången) */
let ACT = null;
var animBlock; /* äldre version borttagen, den aktuella definieras längre ner */
function findAnimEx(id) { return findEx(id); }
function animStart(u, id, from) {
  const ex = findAnimEx(id); const an = getAnim(ex); if (!an) return;
  if (ACT && ACT.u !== u) animPause();
  if (!ACT || ACT.u !== u) ACT = { u, id, F: resolveAnim(an), t: 0, speed: 1, playing: false, raf: 0, last: 0, els: {} };
  if (from != null) ACT.t = from;
  if (ACT.t >= ACT.F.length - 1.001) ACT.t = 0;
  ACT.playing = true; ACT.last = performance.now();
  try { if (navigator.wakeLock && !wakeLock) navigator.wakeLock.request('screen').then(l => wakeLock = l).catch(() => { }); } catch (e) { }
  setBtn(); cancelAnimationFrame(ACT.raf); ACT.raf = requestAnimationFrame(animTick);
}
function animPause() { if (!ACT) return; ACT.playing = false; cancelAnimationFrame(ACT.raf); setBtn(); }
function setBtn() { if (!ACT) return; const b = document.getElementById('PB-' + ACT.u); if (!b) return; const end = ACT.t >= ACT.F.length - 1.001; b.textContent = ACT.playing ? '❚❚ Paus' : end ? '↺ Spela igen' : '▶ Spela'; const sp = document.getElementById('SP-' + ACT.u); if (sp) sp.textContent = (ACT.speed === .5 ? '½' : ACT.speed) + '×'; }
var animTick; /* äldre version borttagen, den aktuella definieras längre ner */
function animEl(u, key) { const k = key; if (!ACT.els[k] || !ACT.els[k].isConnected) ACT.els[k] = document.getElementById(k); return ACT.els[k]; }
var animDraw; /* äldre version borttagen, den aktuella definieras längre ner */
function animPrompt(ex) {
  const statics = (ex.sketch || []).filter(e => ['cone', 'goal', 'zone', 'line'].includes(e.t));
  const starters = (ex.sketch || []).filter(e => ['a', 'b', 'gk', 'joker'].includes(e.t));
  const info = { name: ex.name, phase: ex.phase, stage: ex.stage, division: ex.division, area: ex.area, organisation: ex.organisation, setup: ex.setup, rules: ex.rules, coachingPoints: ex.coachingPoints };
  return 'Du är en fotbollstränare som animerar övningar för en taktiktavla. Svara på svenska.\n\nÖVNING:\n' + JSON.stringify(info) +
    '\n\nUPPDRAG: Animera HELA aktionen från start till slut, som en riktig repetition av övningen: utgångsläget, hur bollen flyttas mellan spelarna, hur ALLA spelare rör sig (även försvarare och spelare utan boll), avslutet eller bollvinsten och vad som händer direkt efter (till exempel omställning, poäng, rotation eller ny start).' +
    '\n\nPLANEN: 100 bred (x) och 64 hög (y), alla koordinater inom 1–99 och 1–63. Mål ritas som korta streck vid kanten.' +
    (statics.length ? '\nFasta föremål som redan finns (lägg inte till fler): ' + JSON.stringify(statics) : '\nLägg fasta föremål i "s": mål {"t":"goal","x","y"}, koner {"t":"cone","x","y"}, zoner {"t":"zone","x","y","w","h"} och linjer {"t":"line","x","y","x2","y2"}.') +
    (starters.length ? '\nSkissens spelare som utgångspunkt: ' + JSON.stringify(starters) : '') +
    '\n\nSPELARE: id "a1", "a2" … för lag A (orange), "b1" … för lag B (blå), "g1", "g2" för målvakter och "j1" … för jokrar. "n" är en kort etikett, till exempel tröjnummer eller "MV". Ta med alla spelare som är på planen samtidigt enligt uppdelningen.' +
    '\nBILDER: 10–16 nyckelbilder, ungefär en sekund var. Bild 1 ska ha ALLA spelares positioner. Följande bilder har bara spelare som flyttar sig. En spelare flyttar högst cirka 12 enheter per bild. Bollen kan flyttas längre i en passning.' +
    '\n"b" är id på spelaren som har bollen, eller [x,y] när bollen är på väg, fri eller i mål. "c" är en kort bildtext (högst 12 ord) om vad som händer.' +
    '\nVisa minst 3–6 passningar eller drivningar, hur försvararna pressar och flyttar, och ett tydligt slut. Rörelserna ska vara realistiska och följa övningens regler och coachpunkter.' +
    '\n\nSvara endast med JSON: {"players":[{"id":"a1","n":"4"}],"s":[],"frames":[{"c":"Målvakten spelar ut till vänsterbacken","p":{"a1":[20,40]},"b":"a1"}]}';
}
async function requestAnim(ex, silent) {
  const sample = await useCap('sample'); if (!sample || !ex) return;
  ex.animStatus = 'pending'; delete ex.animErr; if (!silent) rerenderCards();
  try {
    const out = await sample.json(animPrompt(ex), { cache: false });
    const an = cleanAnim(out); if (!an) throw { code: 'invalid_json' };
    if (ACT && ACT.id === ex.id) { animPause(); ACT = null; }
    ex.anim = an; ex.animStatus = 'done';
    if (SAVED[ex.id] && !SAVED[ex.id].removed) { SAVED[ex.id].anim = an; saveFav(SAVED[ex.id]); }
  } catch (e) { ex.animStatus = 'failed'; ex.animErr = aiError(e) + ' Den enkla animationen visas så länge.'; }
  persist(); rerenderCards();
}
function rerenderCards() { if (ST.view === 'make' && !ST.editOpen) renderResults(); else render(); if ($('#board-root').innerHTML && BOARD_ID) { const ex = findEx(BOARD_ID); if (ex) openBoard(ex); } if (ACT) animDraw(); }
async function requestBankAnim(b) {
  const sample = await useCap('sample'); if (!sample) { toast('AI är inte tillgängligt här'); return; }
  ST.bankAnimBusy = b.id; render();
  const pseudo = { id: 'bank-' + b.id, name: b.name, phase: b.phase, stage: b.stage, division: b.orig, area: '', organisation: b.org, setup: '', rules: b.rules, coachingPoints: b.points, sketch: [] };
  try { const out = await sample.json(animPrompt(pseudo), { cache: false }); const an = cleanAnim(out); if (!an) throw { code: 'invalid_json' }; ST.bankAnims = ST.bankAnims || {}; ST.bankAnims[b.id] = an; persist(); }
  catch (e) { toast(aiError(e)); }
  ST.bankAnimBusy = ''; render();
}
document.addEventListener('input', e => {
  const u = e.target.dataset && e.target.dataset.scrub; if (!u) return;
  if (!ACT || ACT.u !== u) { animStart(u, e.target.dataset.id, 0); animPause(); }
  animPause(); ACT.t = Number(e.target.value); animDraw(); setBtn();
});

