/* Granskningen: ”Anpassa efter dagens närvaro”. Ett planerat pass kan byggas om för det antal spelare som kommer i dag.
 * Datum, tid, lag och namn behålls. Passet byggs med samma regler som passbyggaren, så att inget block kräver
 * fler spelare eller målvakter än som finns. Genomförda pass ändras aldrig. */
const __sessHTMLNarvaro = sessHTML;
function narvaroHTML(s) {
  const n = Number(s.players) || ST.n || 12;
  return '<section class="of-narvaro" aria-labelledby="narvaro-h-' + esc(s.id) + '"><h3 id="narvaro-h-' + esc(s.id) + '">Dagens närvaro</h3>'
    + '<p class="small muted">Kommer fler eller färre än planerat? Ange antalet och passet byggs om för dem. Datum, tid och namn behålls.</p>'
    + '<div class="of-narvaro-row"><label for="narvaro-' + esc(s.id) + '">Antal spelare</label>'
    + '<input id="narvaro-' + esc(s.id) + '" type="number" inputmode="numeric" min="4" max="30" value="' + n + '">'
    + '<button type="button" class="btn" data-a="sessNarvaro" data-id="' + esc(s.id) + '">Anpassa passet</button></div></section>';
}
sessHTML = function (s) {
  let h = __sessHTMLNarvaro.apply(this, arguments);
  if (!s || s.completedAt || !Array.isArray(s.blocks) || !s.blocks.length || !s.date || s.date < todayStr()) return h;
  const marker = '<div class="of-section-head"><h2>Passets upplägg';
  const i = h.indexOf(marker);
  return i >= 0 ? h.slice(0, i) + narvaroHTML(s) + h.slice(i) : narvaroHTML(s) + h;
};
A.sessNarvaro = el => {
  const s = SESS[el.dataset.id]; if (!s || s.completedAt) return;
  const inp = document.getElementById('narvaro-' + s.id);
  const n = Math.round(Number(inp && inp.value));
  if (!(n >= 4 && n <= 30)) { toast('Ange mellan 4 och 30 spelare'); return; }
  const dur = s.dur || sessTotal(s) || ST.passDur || 75;
  /* Samma väg som passbyggaren: bygg, och låt kpEnsure ta bort eller byta block som inte går att köra för n spelare */
  const gammalt = { players: s.players, gk: s.gk, blocks: s.blocks };
  s.players = n; s.gk = typeof s.gk === 'number' ? Math.min(s.gk, Math.max(0, n - 2)) : ST.gk;
  s.blocks = localBuild(s.q || '', dur, n, s.stage || null);
  try { kpEnsure(s); } catch (e) { s.blocks = []; }
  if (!s.blocks || !s.blocks.length) { Object.assign(s, gammalt); toast('Det gick inte att bygga om passet för ' + n + ' spelare. Passet är oförändrat.'); return; }
  s.narvaroAt = Date.now();
  saveSess(s); persist();
  toast('Passet är anpassat för ' + n + ' spelare');
  if (SOPEN === s.id) openSess(s.id, true); else render();
};
