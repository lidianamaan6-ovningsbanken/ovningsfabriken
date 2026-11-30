
/* ===== Säsong utifrån träningsdagar =====
 * Tränaren väljer träningsdagar (t.ex. mån, ons, tors, sön), startdatum, antal veckor, veckor per tema och passlängd.
 * Appen lägger ut teman vecka för vecka (från ålderskortet för JFA, annars spelets skeden) och skapar alla pass
 * direkt i kalendern med rätt datum. Under veckan trappas passen upp: första dagen introducerar temat,
 * dagarna i mitten fördjupar och sista dagen är matchlik. Lovveckor kan hoppas över. Allt går att ändra efteråt. */
const SE_DAGAR = [[1, 'Mån', 'måndag'], [2, 'Tis', 'tisdag'], [3, 'Ons', 'onsdag'], [4, 'Tors', 'torsdag'], [5, 'Fre', 'fredag'], [6, 'Lör', 'lördag'], [0, 'Sön', 'söndag']];
const seYmd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const seNextMonday = () => { const d = new Date(); d.setDate(d.getDate() + (((8 - d.getDay()) % 7) || 7)); return seYmd(d); };
const seLov = w => w === 44 || w === 52 || w === 53 || w === 1 || w === 9 || (w >= 26 && w <= 32);   // v.53 finns vissa år (t.ex. 2026) och ligger i jullovet
const seLovNamn = w => w === 44 ? 'höstlov' : (w === 52 || w === 53 || w === 1) ? 'jullov' : w === 9 ? 'sportlov' : 'sommaruppehåll';
function seOpt() {
  const o = Object.assign({ dagar: [1, 3], min: 60, start: seNextMonday(), lov: true }, ST.seDays || {});
  o.veckor = ST.lpWeeks || 12; o.len = ST.lpLen || 2;
  if (o.start < seYmd(new Date())) o.start = seNextMonday();
  return o;
}
function seSet(k, v) { ST.seDays = Object.assign({}, ST.seDays || {}, { [k]: v }); persist(); render(); }
/* Veckorna i säsongen (måndagen i varje vecka), lovveckor bortplockade om tränaren vill det */
function seWeeks(o) {
  const out = [], skip = []; const d = new Date(o.start + 'T12:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  for (let g = 0; out.length < o.veckor && g < 80; g++) { const w = isoWeek(d); if (o.lov && seLov(w)) skip.push(w); else out.push({ w, mon: new Date(d) }); d.setDate(d.getDate() + 7); }
  return { weeks: out, skip };
}
function seDates(o, mon) {
  return o.dagar.map(g => { const d = new Date(mon); d.setDate(d.getDate() + ((g + 6) % 7)); return d; }).filter(d => seYmd(d) >= o.start).sort((a, b) => a - b);
}
const seStep = (i, k) => k === 1 ? ['Fördjupa', 'spelövning i temat'] : i === 0 ? ['Introducera', 'färdighet och lilla problemet'] : i === k - 1 ? ['Matchlikt', 'spel där temat uppstår ofta'] : ['Fördjupa', 'fler beslut, riktning och samarbete'];
function seThemes() {
  if (ofIsJfa()) { const age = lpAge(); const th = lpThemes(age); if (th.length) return th.map(t => Object.assign({ age }, t)); }
  const a = PHASES.att.stages, d = PHASES.def.stages; const out = [];
  for (let i = 0; i < Math.max(a.length, d.length); i++) { if (a[i]) out.push({ stage: a[i] }); if (d[i]) out.push({ stage: d[i] }); }
  return out;
}
/* Bygg ett pass ur banken för temat – övningar som redan använts i säsongen hamnar sist, så att passen varierar */
function seBuild(p, step, o, used) {
  const th = { fard: p.lp && p.lp.fard, spel: p.lp && p.lp.spel, stage: p.stage }; const age = p.lp ? p.lp.age : 0;
  const q = [th.fard && lpName(th.fard), th.spel && lpName(th.spel), p.stage, step[0] === 'Introducera' ? 'färdighet passning mottagning' : step[0] === 'Matchlikt' ? 'smålagsspel matchlikt spel' : 'spelövning'].filter(Boolean).join(' ');
  const orig = BANK.slice(); const __ok = passOk;
  BANK.sort((a, b) => (used.has(a.id) ? 1 : 0) - (used.has(b.id) ? 1 : 0) || (p.lp ? lpScore(b, th, age) - lpScore(a, th, age) : 0) || orig.indexOf(a) - orig.indexOf(b));
  const fresh = BANK.filter(b => __ok(b) && !used.has(b.id)).length;
  if (fresh > 30) passOk = b => __ok(b) && !used.has(b.id);
  let blocks = [];
  try { blocks = localBuild(q, o.min, ST.n, p.stage); } finally { passOk = __ok; BANK.splice(0, BANK.length, ...orig); }
  blocks.forEach(b => { if (b.ex && b.ex.basedOn) used.add(b.ex.basedOn); else if (b.ex && b.ex.id) used.add(String(b.ex.id).replace(/^bank-/, '')); });
  return { blocks, th, age };
}
function seMake() {
  const o = seOpt();
  if (!o.dagar.length) { toast('Välj minst en träningsdag'); return; }
  const { weeks } = seWeeks(o); if (!weeks.length) { toast('Hittade inga veckor'); return; }
  const old = sessList().filter(s => s.seAuto);
  if (old.length && !confirm('Det finns ' + old.length + ' pass från en tidigare säsongsplan. Ersätt dem med den nya planen?\n\nPass du har skapat själv påverkas inte.')) return;
  old.forEach(s => { SESS[s.id] = { id: s.id, removed: true, updatedAt: Date.now() }; if (db) db.doc('sessions/' + s.id).set(SESS[s.id]).catch(() => { }); });
  /* Teman: ett tema per ”veckor per tema”, i ordning från ålderskortet */
  const se = ST.season || (ST.season = { periods: [] });
  se.periods = se.periods.filter(p => !p.auto && !p.lp);
  const th = seThemes(); let k = 0;
  for (let i = 0; i < weeks.length; i += o.len) {
    const g = weeks.slice(i, i + o.len); const t = th[k++ % th.length];
    se.periods.push({ id: 'per-' + uid(), from: g[0].w, to: g[g.length - 1].w, stage: t.stage, auto: true, weeks: g.map(x => x.w), lp: t.fard || t.spel ? { age: t.age, fard: t.fard, spel: t.spel } : undefined });
  }
  saveSeason();
  /* Passen: ett per träningsdag, med datum */
  const used = new Set(); let n = 0;
  weeks.forEach(({ w, mon }) => {
    const p = se.periods.find(x => x.auto && (x.weeks || weekRange(x)).includes(w)); if (!p) return;
    const ds = seDates(o, mon);
    ds.forEach((d, i) => {
      const step = seStep(i, ds.length); const { blocks, th: T, age } = seBuild(p, step, o, used);
      if (!blocks.length) return;
      const tema = p.lp ? lpThemeName(p.lp) : p.stage; const dag = SE_DAGAR.find(x => x[0] === d.getDay());
      const s = newSess(tema + ' – ' + step[0].toLowerCase());
      s.date = seYmd(d); s.dur = o.min; s.week = w; s.periodId = p.id; s.seAuto = true; s.blocks = blocks;
      s.focus = tema + ' · ' + (dag ? dag[2] : '') + ' v.' + w + ' · ' + step[0] + ': ' + step[1];
      if (p.lp) {
        s.lp = { age, fard: T.fard, spel: T.spel, stage: p.stage, step: step[0] };
        const mains = s.blocks.filter(b => b.kind === 'main'); const game = s.blocks.find(b => b.kind === 'game');
        if (mains[0] && T.fard) mains[0].note = 'Lilla problemet – ' + lpName(T.fard) + ': ' + lpGoal('fard', T.fard, age);
        if ((mains[1] || game) && T.spel) (mains[1] || game).note = 'Större problem – ' + lpName(T.spel) + ': ' + lpGoal('spel', T.spel, age);
        s.coach = lpGoal('fard', T.fard, age) || lpGoal('spel', T.spel, age) || '';
      }
      SESS[s.id] = Object.assign(s, { updatedAt: Date.now() }); if (db) db.doc('sessions/' + s.id).set(s).catch(() => { });
      n++;
    });
  });
  persistSess(); render();
  toast(n + ' pass skapade – från ' + weeks[0].mon.toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' }) + ', ' + weeks.length + ' veckor');
}
function seCardHTML() {
  const o = seOpt(); const { weeks, skip } = seWeeks(o);
  const nPass = weeks.reduce((a, x) => a + seDates(o, x.mon).length, 0);
  const nTema = Math.ceil(weeks.length / o.len);
  const startTxt = new Date(o.start + 'T12:00').toLocaleDateString('sv-SE', { weekday: 'short', day: 'numeric', month: 'short' });
  const has = sessList().filter(s => s.seAuto).length;
  return '<section class="card se-card"><span class="label">Säsong</span><h3>Planera utifrån dina träningsdagar</h3>'
    + '<div class="se-row"><span class="label">Träningsdagar</span><div class="se-dagar" role="group" aria-label="Träningsdagar">' + SE_DAGAR.map(([g, kort, lang]) => '<button type="button" class="chip' + (o.dagar.includes(g) ? ' on' : '') + '" data-a="seDag" data-v="' + g + '" aria-pressed="' + o.dagar.includes(g) + '" aria-label="' + lang + '">' + kort + '</button>').join('') + '</div></div>'
    + '<div class="se-grid">'
    + '<label class="se-row"><span class="label">Första träningen</span><input type="date" data-se="start" value="' + o.start + '" min="' + seYmd(new Date()) + '"></label>'
    + '<div class="se-row"><span class="label">Passlängd</span><div class="mini-seg">' + [45, 60, 75, 90].map(x => '<button type="button" data-a="seMin" data-v="' + x + '" class="' + (o.min === x ? 'on' : '') + '">' + x + ' min</button>').join('') + '</div></div>'
    + '<div class="se-row"><span class="label">Antal veckor</span><div class="mini-seg">' + [4, 8, 12, 16, 20].map(x => '<button type="button" data-a="lpWeeks" data-v="' + x + '" class="' + (o.veckor === x ? 'on' : '') + '">' + x + '</button>').join('') + '</div></div>'
    + '<div class="se-row"><span class="label">Veckor per tema</span><div class="mini-seg">' + [1, 2, 3, 4].map(x => '<button type="button" data-a="lpLen" data-v="' + x + '" class="' + (o.len === x ? 'on' : '') + '">' + x + '</button>').join('') + '</div></div>'
    + '</div>'
    + '<label class="se-lov"><input type="checkbox" data-se="lov"' + (o.lov ? ' checked' : '') + '> Hoppa över lovveckor (höstlov, jullov, sportlov, sommar)</label>'
    + '<p class="se-sum"><b>' + nPass + ' pass</b> · ' + o.dagar.length + ' dagar i veckan × ' + weeks.length + ' veckor · ' + nTema + ' teman · ' + o.min + ' min · start ' + esc(startTxt)
    + (skip.length ? '<br><span class="small muted">Hoppar över v.' + skip.join(', ') + ' (' + [...new Set(skip.map(seLovNamn))].join(', ') + ')</span>' : '') + '</p>'
    + '<p class="small muted">Varje vecka trappas upp: första passet introducerar temat, passen i mitten fördjupar och sista passet är matchlikt. Övningarna väljs efter lagets ålder, spelform och antal spelare, och varieras mellan passen.</p>'
    + '<button type="button" class="btn primary" data-a="seMake"' + (o.dagar.length ? '' : ' disabled') + '>' + (has ? 'Skapa om säsongen (' + nPass + ' pass)' : 'Skapa säsongen med ' + nPass + ' pass') + '</button>'
    + (has ? '<p class="tiny muted">Nu finns ' + has + ' pass från säsongsplanen. Pass du skapat själv påverkas inte.</p>' : '') + '</section>';
}
const __seasonHTMLDagar = seasonHTML;
seasonHTML = function () {
  const h = __seasonHTMLDagar.apply(this, arguments);
  const i = h.indexOf('<p class="small muted wk-legend">');
  return i >= 0 ? h.slice(0, i) + seCardHTML() + h.slice(i) : seCardHTML() + h;
};
/* JFA-kortets egna val av veckor och teman finns nu i kortet ovan */
const __lpSeasonCardDagar = lpSeasonCard;
lpSeasonCard = function () { const h = __lpSeasonCardDagar.apply(this, arguments); return h.replace(/<div class="lp-opts">[\s\S]*?<\/section>$/, '<p class="small muted">Välj träningsdagar och antal veckor i kortet nedan.</p></section>'); };
Object.assign(A, {
  seDag: el => { const g = Number(el.dataset.v); const o = seOpt(); const d = o.dagar.includes(g) ? o.dagar.filter(x => x !== g) : o.dagar.concat(g); seSet('dagar', d.sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7))); },
  seMin: el => seSet('min', Number(el.dataset.v)),
  seMake: () => seMake()
});
document.addEventListener('change', e => {
  const k = e.target && e.target.dataset && e.target.dataset.se; if (!k) return;
  if (k === 'start' && e.target.value) seSet('start', e.target.value);
  if (k === 'lov') seSet('lov', !!e.target.checked);
});
(function () {
  const css = document.createElement('style');
  css.textContent = '.se-card h3{margin:2px 0 12px}.se-row{display:flex;flex-direction:column;gap:6px;margin:0 0 12px}.se-dagar{display:flex;flex-wrap:wrap;gap:6px}.se-dagar .chip{min-width:52px;justify-content:center}'
    + '.se-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:4px 16px}.se-row input[type=date]{font:inherit;padding:8px 10px;border:1px solid var(--line,#ddd);border-radius:10px;background:var(--surface,#fff);color:inherit;max-width:220px}'
    + '.se-lov{display:flex;gap:8px;align-items:center;margin:4px 0 12px;font-size:14px}.se-sum{margin:8px 0;padding:10px 12px;border-radius:12px;background:var(--surface-2,#f1f4ef)}';
  document.head.appendChild(css);
})();
