/* ===== Pass från veckans tema hamnar på rätt dag =====
 * Tidigare fick ett pass byggt från vecka 4 dagens datum och saknade övningen som stod bredvid knappen.
 * Nu öppnas ett utkast för rätt vecka: tränaren väljer träningsdag (förvald från lagets träningsdagar),
 * och veckans övning tas med om tränaren vill. Knappen heter ”Bygg pass från veckans tema”;
 * övningen bredvid heter ”Veckans övning” och öppnar övningen. */
let WP_UTKAST = null;   /* { date, exId } medan passet byggs */
/* Måndagen i ISO-vecka w, i planens närhet (veckor strax bakåt räknas bakåt, övriga framåt) */
function veckaMandag(w) {
  const d = new Date(); const w0 = isoWeek(d); const V = ofV();
  let diff = (w - w0 + V) % V; if (diff > V - 8) diff -= V;
  const m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7) + diff * 7, 12);
  return m;
}
const lagDagar = () => { const o = ST.seDays || {}; return Array.isArray(o.dagar) ? o.dagar : []; };
function wpDialog(el) {
  const p = ((ST.season || {}).periods || []).find(x => x.id === el.dataset.pid); if (!p) return;
  const w = Number(el.dataset.w), i = Number(el.dataset.i);
  const mon = veckaMandag(w); const idag = todayStr(); const dag = [];
  for (let k = 0; k < 7; k++) { const d = new Date(mon); d.setDate(mon.getDate() + k); dag.push(d); }
  const L = lagDagar(); const ok = d => seYmd(d) >= idag;
  const forval = dag.find(d => L.includes(d.getDay()) && ok(d)) || dag.find(ok) || dag[0];
  const prog = p.lp ? lpProgression(p, weekRange(p).length, ST.n) : progression(p.stage, weekRange(p).length, ST.n);
  const ov = prog[i];
  WP_UTKAST = { pid: p.id, w, i, date: seYmd(forval), exId: ov ? ov.id : '' , med: !!ov };
  const r = $('#m2-root'); if (!r) return;
  r.innerHTML = '<div class="modal-wrap" role="dialog" aria-modal="true" aria-labelledby="wp-h"><div class="modal wp">'
    + '<h2 id="wp-h">Bygg pass från veckans tema</h2><p class="small muted">Vecka ' + w + ' · ' + esc(p.lp ? lpThemeName(p.lp) : p.stage) + '</p>'
    + '<span class="label">Träningsdag</span><div class="wp-dagar" role="group" aria-label="Välj träningsdag">'
    + dag.map(d => '<button type="button" class="chip' + (seYmd(d) === WP_UTKAST.date ? ' on' : '') + (L.includes(d.getDay()) ? ' lag' : '') + '" data-a="wpDag" data-d="' + seYmd(d) + '"' + (ok(d) ? '' : ' disabled') + ' aria-pressed="' + (seYmd(d) === WP_UTKAST.date) + '">' + seDagNamn(d).slice(0, 3) + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + '</button>').join('') + '</div>'
    + '<p class="tiny muted">' + (L.length ? 'Markerade dagar är lagets träningsdagar (' + SE_DAGAR.filter(x => L.includes(x[0])).map(x => x[1].toLowerCase()).join(', ') + '). Ändra dem under Säsong → träningsdagar.' : 'Tips: ange lagets träningsdagar under Säsong så föreslås rätt dag direkt.') + '</p>'
    + (ov ? '<label class="wp-ov"><input type="checkbox" data-wp-med ' + (WP_UTKAST.med ? 'checked' : '') + '> Ta med veckans övning: <b>' + esc(ov.name) + '</b></label>' : '')
    + '<div class="up-btns"><button type="button" class="btn primary" data-a="wpBygg">Bygg passet</button><button type="button" class="btn ghost" data-a="wpStang">Avbryt</button></div></div></div>';
  r.querySelector('[data-wp-med]')?.addEventListener('change', e => { if (WP_UTKAST) WP_UTKAST.med = e.target.checked; });
}
const __weekPassWP = A.weekPass;
const __buildSessionWP = buildSession;
buildSession = async function () {
  const u = WP_UTKAST; const s = await __buildSessionWP.apply(this, arguments);
  if (!s || !u || !u.bygger) return s;
  s.date = u.date;
  if (u.med && u.exId && !s.blocks.some(b => b.ex && (b.ex.basedOn === u.exId || b.ex.id === 'bank-' + u.exId))) {
    const b = bankById(u.exId); const blk = s.blocks.find(x => x.kind === 'main') || s.blocks.find(x => x.kind !== 'warm');
    if (b && blk) { blk.ex = snapEx(bankToEx(b)); blk.note = 'Veckans övning'; delete blk.kpSwap; }
    kpEnsure(s);
  }
  saveSess(s); if (SOPEN === s.id) openSess(s.id, true);
  return s;
};
Object.assign(A, {
  weekPass: el => wpDialog(el),
  wpDag: el => { if (!WP_UTKAST) return; WP_UTKAST.date = el.dataset.d; $('#m2-root').querySelectorAll('[data-a=wpDag]').forEach(b => { const on = b.dataset.d === WP_UTKAST.date; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); },
  wpStang: () => { WP_UTKAST = null; closeM2(); },
  wpBygg: async () => {
    const u = WP_UTKAST; if (!u) return; u.bygger = true; closeM2();
    const knapp = document.createElement('button'); knapp.dataset.pid = u.pid; knapp.dataset.w = u.w; knapp.dataset.i = u.i;
    try { await __weekPassWP(knapp); } finally { WP_UTKAST = null; }
    const s = sessList().find(x => x.week === u.w && x.periodId === u.pid);
    if (s && s.date !== u.date) { s.date = u.date; saveSess(s); }
    if (s) toast('Passet ligger ' + fmtDate(s.date).replace(/\.$/, '') + ' (v.' + u.w + ')');
  },
});
/* Knapptexterna i säsongen */
const __seasonHTMLWP = seasonHTML;
seasonHTML = function () {
  return __seasonHTMLWP.apply(this, arguments)
    .replace(/(data-a="weekPass"[^>]*>)Skapa pass</g, '$1Bygg pass från veckans tema<')
    .replace(/<br><button type="button" class="link-b" data-a="open"/g, '<br><span class="tiny muted">Veckans övning: </span><button type="button" class="link-b" data-a="open"');
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.wp-dagar{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.wp-dagar .chip.lag{border-color:#1f7a4d;font-weight:700}.wp-dagar .chip:disabled{opacity:.4}'
    + '.wp-ov{display:flex;gap:8px;align-items:flex-start;margin:10px 0;font-size:15px}.wp-ov input{margin-top:4px}';
  document.head.appendChild(css);
})();
