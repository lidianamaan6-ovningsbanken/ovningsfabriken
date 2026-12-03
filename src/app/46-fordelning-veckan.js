/* ===== 40/60 förklarat för lagets riktiga veckoschema =====
 * Ålderskortets passfördelning (t.ex. 40 % färdighet, 60 % spel) gäller veckans träning, inte varje pass.
 * Under stapeln räknas den om till minuter för lagets träningsdagar och passlängd, visas per pass,
 * och jämförs med hur lagets egna pass faktiskt är fördelade. */
const fvTal = x => Number(String(x || '').split(/[-–]/)[0]) || 0;
const fvFard = b => b.kind === 'warm' || b.kind === 'skill';
const fvSpel = b => b.kind === 'main' || b.kind === 'game';
function fvSchema(sup) {
  const o = ST.seDays || {}; const dagar = Array.isArray(o.dagar) ? o.dagar : [];
  if (dagar.length) return { n: dagar.length, min: Number(o.min) || 60, eget: true, namn: SE_DAGAR.filter(x => dagar.includes(x[0])).map(x => x[1].toLowerCase()).join(' och ') };
  return { n: fvTal(sup.traningar_per_vecka) || 2, min: fvTal(sup.traningslangd_min) || 60, eget: false, namn: '' };
}
/* Lagets egna pass: den här veckan, annars de kommande två veckorna */
function fvLagetsPass() {
  const t = todayStr(); const w = isoWeek(new Date()); let L = vkVecka(w).pass.filter(s => !s.installt);
  let nar = 'den här veckan';
  if (!L.length) { L = sessList().filter(s => s.date && s.date >= t && s.date <= addDays(t, 14) && !s.installt && s.blocks && s.blocks.length && vkTeam(s)); nar = 'de kommande två veckorna'; }
  const f = L.reduce((a, s) => a + s.blocks.filter(fvFard).reduce((x, b) => x + (Number(b.min) || 0), 0), 0);
  const sp = L.reduce((a, s) => a + s.blocks.filter(fvSpel).reduce((x, b) => x + (Number(b.min) || 0), 0), 0);
  return { n: L.length, f, sp, nar };
}
const fvRund = x => Math.round(x / 5) * 5;
function fvHTML(age) {
  const K = lpCard(age); const sup = LP.sup[lpSf(age)] || {}; if (!K || !K.passfordelning) return '';
  const pf = K.passfordelning.fardighetstraning, ps = K.passfordelning.speltraning;
  const S = fvSchema(sup); const tot = S.n * S.min;
  const fMin = fvRund(tot * pf / 100), sMin = tot - fMin; const pF = fvRund(S.min * pf / 100);
  const rek = fvTal(sup.traningar_per_vecka);
  let h = '<div class="fv card"><p class="small"><b>Vad betyder ' + pf + '/' + ps + ' för er vecka?</b> '
    + (S.eget ? 'Ni tränar ' + S.n + ' pass i veckan (' + esc(S.namn) + ') à ' + S.min + ' min' : 'Ålderskortet räknar med ' + S.n + ' pass à ' + S.min + ' min') + ' = <b>' + tot + ' min</b>. '
    + 'Det blir ungefär <b>' + fMin + ' min färdighet</b> och <b>' + sMin + ' min spel</b> i veckan.</p>'
    + '<p class="small">Per pass: cirka <b>' + pF + ' min</b> uppvärmning och lilla problemet (färdighet), och <b>' + (S.min - pF) + ' min</b> större problemet och spelform (spel). '
    + 'Fördelningen gäller veckan – ett lär-in-pass kan ha mer färdighet och ett tävla-pass mer spel.</p>';
  if (S.eget && rek && S.n < rek) h += '<p class="small muted">Ålderskortet räknar med ' + esc(String(sup.traningar_per_vecka).replace('-', '–')) + ' pass i veckan. Med ' + S.n + ' pass blir det färre minuter totalt – behåll fördelningen hellre än att korta spelet.</p>';
  if (!S.eget) h += '<p class="small muted">Ange lagets träningsdagar och passlängd under Säsong så räknas det om för just er vecka.</p>';
  const L = fvLagetsPass();
  if (L.n && L.f + L.sp) {
    const andel = Math.round(100 * L.f / (L.f + L.sp)); const diff = andel - pf;
    h += '<p class="small fv-era"><b>Era ' + L.n + ' pass ' + L.nar + ':</b> ' + andel + ' % färdighet / ' + (100 - andel) + ' % spel (' + L.f + ' + ' + L.sp + ' min). '
      + (Math.abs(diff) <= 10 ? 'Det ligger nära ålderskortet.' : diff > 0 ? 'Mer färdighet än ålderskortet – lägg mer tid på spelformen.' : 'Mer spel än ålderskortet – lägg mer tid på lilla problemet.') + '</p>';
  }
  return h + '</div>';
}
const __lpViewHTMLFv = lpViewHTML;
lpViewHTML = function () {
  const h = __lpViewHTMLFv.apply(this, arguments);
  const m = h.match(/<div class="lp-split"[\s\S]*?<\/div>/); if (!m) return h;
  return h.replace(m[0], m[0] + fvHTML(lpAge()));
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.fv{padding:10px 12px;display:grid;gap:6px;margin:8px 0;box-shadow:none}.fv p{margin:0}.fv-era{padding-top:6px;border-top:1px solid var(--line,#d8ddd4)}';
  document.head.appendChild(css);
})();
