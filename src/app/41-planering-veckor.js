/* ===== Planering: säsongen räknar rätt på sin egen plan =====
 * 8 veckor med 3 veckor per tema blir 3 + 3 + 2 – inte tre hela teman (9 veckor).
 * Tränaren ser förslaget (3 + 3 + 2) och vad som händer med befintliga pass innan något sparas, och kan ångra.
 * Genomförda och passerade säsongspass behålls alltid – de är träningshistorik.
 * Skapas planen om och en vecka byter tema visas vilka befintliga pass som bygger på det gamla temat. */
const lpStartV = () => { const w0 = isoWeek(new Date()); return ((w0 - 1 + (ST.lpStart || 0)) % ofV()) + 1; };
function lpForslag() {
  const age = lpAge(); const th = lpThemes(age); const weeks = ST.lpWeeks || 16, len = ST.lpLen || 2;
  const own = ((ST.season || {}).periods || []).filter(p => !p.lp);
  const taken = new Set(own.flatMap(weekRange));
  const chunks = []; let cur = []; let w = lpStartV(); let free = 0, guard = 0;
  while (free < weeks && guard++ < 104) {
    if (taken.has(w)) { if (cur.length) { chunks.push(cur); cur = []; } }
    else { cur.push(w); free++; if (cur.length === len) { chunks.push(cur); cur = []; } }
    w = (w % ofV()) + 1;
  }
  if (cur.length) chunks.push(cur);
  return { age, weeks, len, th, perioder: chunks.map((ws, k) => ({ ws, t: th.length ? th[k % th.length] : null })).filter(x => x.t) };
}
lpMakeSeason = function () {
  const F = lpForslag(); if (!F.th.length) return 0;
  const se = ST.season || (ST.season = { periods: [] });
  se.periods = se.periods.filter(p => !p.lp);
  F.perioder.forEach(({ ws, t }) => se.periods.push({ id: 'per-' + uid(), from: ws[0], to: ws[ws.length - 1], stage: t.stage, lp: { age: F.age, fard: t.fard, spel: t.spel } }));
  saveSeason(); return F.perioder.length;
};
/* Pass som bygger på ett annat tema än det som nu gäller för deras vecka */
function lpPaverkade(F) {
  const ny = new Map(); F.perioder.forEach(({ ws, t }) => ws.forEach(w => ny.set(w, t)));
  return sessList().filter(s => s.lp && s.week && !s.completedAt && s.date >= todayStr()).map(s => {
    const t = ny.get(s.week); if (!t) return null;
    if (t.fard === s.lp.fard && t.spel === s.lp.spel) return null;
    return { s, fran: lpThemeName(s.lp), till: lpThemeName(t) };
  }).filter(Boolean);
}
/* Säsongskortet (det som visas under Säsong): förslaget i klartext och vad som påverkas, innan något sparas */
function seForslag() {
  const o = seOpt(); const { weeks } = seWeeks(o); const L = []; for (let i = 0; i < weeks.length; i += o.len) L.push(weeks.slice(i, i + o.len));
  return { o, weeks, L };
}
/* Säsongspass som redan är körda eller passerade behålls – de är träningshistorik */
const seBevaras = s => s.seAuto && (s.completedAt || (s.date && s.date < todayStr()) || (s.blocks || []).some(b => b.gjort));
function sePaverkas() { const A0 = sessList().filter(s => s.seAuto); return { behalls: A0.filter(seBevaras), ersatts: A0.filter(s => !seBevaras(s)) }; }
const __seKortHTMLV = seKortHTML;
seKortHTML = function () {
  const h = __seKortHTMLV.apply(this, arguments);
  const { o, weeks, L } = seForslag(); if (!weeks.length) return h;
  const kort = L.some(g => g.length < o.len);
  let f = '<p class="se-forslag small"><b>Förslag: ' + L.length + ' teman, ' + L.map(g => g.length).join(' + ') + ' = ' + weeks.length + ' veckor</b> (v.' + weeks[0].w + '–v.' + weeks[weeks.length - 1].w + ')'
    + (kort ? '. Sista temat blir kortare så att planen blir exakt ' + weeks.length + ' veckor.' : '') + '</p>';
  const P = sePaverkas();
  if (P.behalls.length || P.ersatts.length) f += '<div class="se-paverkas small" role="note"><b>Det här händer med passen du redan har:</b><ul>'
    + (P.behalls.length ? '<li>' + P.behalls.length + ' genomförda eller passerade pass behålls som de är – din träningshistorik ändras inte.</li>' : '')
    + (P.ersatts.length ? '<li>' + P.ersatts.length + ' kommande pass från förra planen ersätts. Du kan ångra direkt efteråt.</li>' : '') + '</ul></div>';
  return h.replace(/(<p class="se-sum">)/, f + '$1');
};
let SE_ANGRA = null;
const __seMakeV = seMake;
seMake = function () {
  const P = sePaverkas();
  if (P.ersatts.length && !confirm(P.ersatts.length + ' kommande pass från förra säsongsplanen ersätts av den nya planen.'
    + (P.behalls.length ? '\n' + P.behalls.length + ' genomförda eller passerade pass behålls.' : '') + '\n\nPass du har skapat själv påverkas inte. Du kan ångra direkt efteråt.')) return;
  const fore = { sess: P.ersatts.map(s => clone(s)), season: clone(ST.season || { periods: [] }), ids: new Set(sessList().map(s => s.id)) };
  /* de bevarade passen göms för den gamla funktionen så att de inte tas bort */
  P.behalls.forEach(s => { s.seAuto = false; s.seBevarad = true; });
  const c = window.confirm; window.confirm = () => true;
  let r; try { r = __seMakeV.apply(this, arguments); } finally { window.confirm = c; P.behalls.forEach(s => { s.seAuto = true; SESS[s.id] = Object.assign(s, { updatedAt: Date.now() }); }); persistSess(); }
  const nya = sessList().filter(s => !fore.ids.has(s.id)).map(s => s.id);
  if (nya.length) {
    SE_ANGRA = Object.assign(fore, { nya });
    const t = $('#toast-root'); t.innerHTML = '<div class="toast se-angra-t">' + nya.length + ' pass skapade' + (P.behalls.length ? ' · ' + P.behalls.length + ' äldre behölls' : '') + ' <button type="button" class="link-b" data-a="seAngra">Ångra</button></div>';
    clearTimeout(toast.t); toast.t = setTimeout(() => { t.innerHTML = ''; }, 9000);
  }
  return r;
};
Object.assign(A, {
  seAngra: () => {
    const u = SE_ANGRA; if (!u) return; SE_ANGRA = null;
    u.nya.forEach(id => { SESS[id] = { id, removed: true, updatedAt: Date.now() }; });
    u.sess.forEach(s => { SESS[s.id] = Object.assign(s, { updatedAt: Date.now() }); });
    ST.season = u.season; saveSeason(); persistSess(); persist(); render(); toast('Säsongsplanen är återställd');
  },
  lpSeason: () => {
    const F = lpForslag(); const P = lpPaverkade(F);
    if (P.length && !confirm('Planen ändrar tema för pass du redan har:\n\n' + P.slice(0, 6).map(x => '• ' + x.s.name + ' (v.' + x.s.week + '): ' + x.fran + ' → ' + x.till).join('\n')
      + '\n\nOK = skapa planen. Passen behålls och märks med att veckans tema har ändrats, så att du kan behålla eller bygga om dem.\nAvbryt = ändra ingenting.')) return;
    const n = lpMakeSeason();
    P.forEach(x => { x.s.temaAndrat = { fran: x.fran, till: x.till, at: Date.now() }; saveSess(x.s); });
    render(); toast(n ? n + ' teman, ' + F.perioder.map(p => p.ws.length).join(' + ') + ' veckor' + (P.length ? ' · ' + P.length + ' pass märkta med nytt tema' : '') : 'Hittade inga lediga veckor');
  },
  temaBehall: () => { const s = curSess(); if (!s) return; delete s.temaAndrat; saveSess(s); openSess(s.id, true); },
});
/* Passvyn: säg till när veckans tema har ändrats efter att passet byggdes */
const __sessHTMLTema = sessHTML;
sessHTML = function (s) {
  let h = __sessHTMLTema.apply(this, arguments); if (!s || !s.temaAndrat) return h;
  const box = '<div class="tema-andrat card" role="status"><p><b>Vecka ' + esc(String(s.week)) + ' har bytt tema:</b> ' + esc(s.temaAndrat.fran) + ' → ' + esc(s.temaAndrat.till) + '. Passet bygger på det gamla temat.</p>'
    + '<div class="row"><button type="button" class="btn sm" data-a="temaBehall">Behåll passet som det är</button><span class="tiny muted">Vill du anpassa: bygg ett nytt pass från veckan under Säsong.</span></div></div>';
  const i = h.indexOf('<div class="of-section-head"><h2>Passets upplägg'); return i >= 0 ? h.slice(0, i) + box + h.slice(i) : h;
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.se-forslag{margin:8px 0}.se-paverkas{margin:8px 0;padding:8px 12px;border-radius:12px;background:#fff6e5}.se-paverkas ul{margin:4px 0 0;padding-left:18px}.se-angra-t{pointer-events:auto}.se-angra-t .link-b{color:inherit;text-decoration:underline;font-weight:700;margin-left:8px}'
    + '.tema-andrat{padding:10px 14px;margin:12px 0;background:#fff6e5;border-color:#e7b85c}.tema-andrat p{margin:0 0 6px}';
  document.head.appendChild(css);
})();
