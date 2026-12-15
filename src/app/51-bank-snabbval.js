/* ===== Övningsbanken: ”Vad vill ni träna?” och ”Tre bra val som skiljer sig åt” =====
 * – Snabbval överst (Press, Avslut, Knäkontroll …) fyller i sökningen med ett tryck. Tryck igen för att ta bort.
 * – När något är valt eller sökt visas tre olika förslag: en startövning, en huvudövning och ett spel där
 *   beteendet testas. Bara kontrollerade övningar som går att köra idag. Ingen futsal (om inte Futsal är valt)
 *   och inget som kräver fler målvakter än ni har. Saknas något står det vad som saknas – platsen fylls inte
 *   med något sämre. */
const SV_CHIPS = ['Press', 'Avslut', 'Knäkontroll', 'Rondo', 'Speluppbyggnad', '1 mot 1', 'Återerövring', 'Kontring', 'Försvar', 'Uppvärmning'];
const SV_PLATS = [
  { k: 'warm', t: 'Startövning', o: 'startövning', d: 'enkel start som väcker temat', fit: b => blockFit(b, 'warm') },
  { k: 'main', t: 'Huvudövning', o: 'huvudövning', d: 'tränar beteendet med många repetitioner', fit: (b, r) => blockFit(b, 'main') && !blockFit(b, 'game') && r.S.mode !== 'spel' },
  { k: 'game', t: 'Spel', o: 'spelövning', d: 'testar beteendet i spel', fit: (b, r) => blockFit(b, 'game') || (r.S.mode === 'spel' && !['lek', 'prev', 'fys'].includes(catOf(b))) },
];
function svUtrustning(b, r) {
  const k = r.S.kit || {}; const d = [];
  if (k.goals) d.push(k.goals + ' mål');
  if (k.cones) d.push(k.cones + ' koner');
  if (k.balls) d.push(k.balls + ' bollar');
  return d.length ? d.join(', ') : 'bollar och koner';
}
/* Bara övningar där ordet står i namnet, kategorin, övningstypen eller coachpunkterna – inte sådant som råkar nämna det i texten */
const SV_ORD = { 'Press': 'press', 'Avslut': 'avslut|skott|skjut|inlagg', 'Knäkontroll': 'knakontroll', 'Rondo': 'rondo|possession', 'Speluppbyggnad': 'speluppbygg|uppspel|bygger upp',
  '1 mot 1': '1 mot 1|utmana|dribbl', 'Återerövring': 'atererovr|kontrapress|gegenpress|bollforlust', 'Kontring': 'kontr|bollvinst', 'Försvar': 'forsvar|tack|styr', 'Uppvärmning': 'uppvarmning' };
const SV_RE = {}; Object.keys(SV_ORD).forEach(k => { SV_RE[sokFold(k)] = new RegExp('(?:^|[^a-z0-9])(?:' + SV_ORD[k] + ')'); });
function svRelevant(b, q) {
  const t = sokFold(q); const txt = sokIdx(b).name + ' ' + sokFold(catName(catOf(b)) + ' ' + (b.type || '') + ' ' + (b.points || []).join(' '));
  if (SV_RE[t]) return SV_RE[t].test(txt);
  const st = t.length > 5 ? t.slice(0, -2) : t; return txt.includes(st);
}
function svTreVal(matches, q) {
  const miljo = piMiljo(); const gk = piGk(); const valda = new Set(); const katVald = new Set();
  return SV_PLATS.map(p => {
    let iSlot = 0, okontr = 0, gar = 0, why = '';
    const kand = [];
    for (const b of matches) {
      if (!svRelevant(b, q)) continue;
      if (miljo !== 'futsal' && piFutsal(b)) continue;
      const r = passarIdag(b); if (!r.S || !p.fit(b, r)) continue;
      iSlot++;
      if (!kvKontrollerad(b)) { okontr++; continue; }
      if (r.status === 'inte' || (r.S.gkNeed || 0) > gk) { why = why || r.why; continue; }
      gar++; kand.push({ b, r });
    }
    const poang = x => kand.indexOf(x) + (x.r.status === 'direkt' ? 0 : 1) + (katVald.has(catOf(x.b)) ? 4 : 0);
    const P = new Map(kand.map(x => [x, poang(x)])); kand.sort((x, y) => P.get(x) - P.get(y));
    const val = kand.find(x => !valda.has(x.b.id));
    if (val) { valda.add(val.b.id); katVald.add(catOf(val.b)); return Object.assign({ p }, val); }
    const saknas = !iSlot ? 'Banken har ingen ' + p.o + ' för ”' + q + '”.'
      : okontr === iSlot ? okontr + (okontr === 1 ? ' övning finns' : ' övningar finns') + ' men ingen är kontrollerad än. De ligger kvar nedan som inspiration.'
      : gar ? 'Den enda som passar är redan vald ovan.'
      : 'De kontrollerade övningarna går inte att köra idag' + (why ? ': ' + why : '') + '.';
    return { p, saknas };
  });
}
function svTreHTML(matches, q) {
  if (!q) return '';
  const V = svTreVal(matches, q);
  if (V.every(v => !v.b)) return '<section class="sv-tre sv-tom" aria-labelledby="sv-h"><h2 id="sv-h">Tre bra val</h2><p class="small">Inga kontrollerade övningar för ”' + esc(q) + '” går att köra idag med ' + ST.n + ' spelare och ' + piGk() + ' MV. Träffarna nedan är inspiration – läs igenom dem innan ni kör.</p></section>';
  const antal = V.filter(v => v.b).length; const saknas = V.filter(v => !v.b);
  const rub = antal === 3 ? 'Tre bra val som skiljer sig åt' : antal === 2 ? 'Två bra val' : 'Ett bra val';
  return '<section class="sv-tre" aria-labelledby="sv-h"><h2 id="sv-h">' + rub + '</h2><p class="tiny muted">Kontrollerade övningar för ”' + esc(q) + '” som går att köra idag med ' + ST.n + ' spelare och ' + piGk() + ' MV' + (piMiljo() === 'futsal' ? '' : ', utan futsal') + '.</p><div class="sv-grid">'
    + V.map(v => {
      const head = '<span class="sv-plats">' + v.p.t + '</span><span class="tiny muted">' + v.p.d + '</span>';
      if (!v.b) return '';
      const ex = bankToEx(v.b); const id = esc(ex.id); const r = v.r;
      return '<article class="sv-val" data-plats="' + v.p.k + '">' + head
        + '<h3><button type="button" data-a="open" data-id="' + id + '">' + esc(v.b.name) + '</button></h3>' + piBadge(r)
        + '<ul class="sv-varfor small"><li><b>Grupper:</b> ' + esc(r.grupper) + '</li><li><b>Yta:</b> ' + esc(r.yta) + '</li><li><b>Utrustning:</b> ' + esc(svUtrustning(v.b, r)) + ', ' + esc(r.mv) + '</li>'
        + (v.b.points && v.b.points[0] ? '<li><b>Titta efter:</b> ' + esc(v.b.points[0]) + '</li>' : '') + '</ul>'
        + '<button type="button" class="btn sm" data-a="addTo" data-id="' + id + '" data-kind="' + v.p.k + '">Lägg i pass som ' + esc(kindName(v.p.k).toLowerCase()) + '</button></article>';
    }).join('') + '</div>' + (saknas.length ? '<ul class="small sv-saknas-l">' + saknas.map(v => '<li><b>' + v.p.t + ':</b> ' + esc(v.saknas) + '</li>').join('') + '</ul>' : '') + '</section>';
}
function svChipsHTML() {
  const q = (ST.bankQ || '').trim(); const lq = sokFold(q);
  return '<div class="sv-chips" role="group" aria-label="Vad vill ni träna?"><span>Vad vill ni träna?</span>'
    + SV_CHIPS.map(c => { const on = lq === sokFold(c); return '<button type="button" class="chip sv-chip' + (on ? ' on' : '') + '" data-a="svChip" data-v="' + esc(c) + '" aria-pressed="' + on + '">' + esc(c) + '</button>'; }).join('') + '</div>';
}
const __bankCardsSv = workspaceBankCards;
workspaceBankCards = function () {
  const h = __bankCardsSv.apply(this, arguments);
  const q = (ST.bankQ || '').trim();
  let lista = WS_BANK_MEMO.list || [];
  if (q && SV_RE[sokFold(q)]) { const har = new Set(lista); const cat = ST.bankCat || 'all'; const miljo = piMiljo();
    lista = lista.concat(BANK.filter(b => !har.has(b) && (cat === 'all' || catOf(b) === cat) && (miljo === 'alla' || (miljo === 'futsal') === piFutsal(b)) && svRelevant(b, q))); }
  const tre = q && lista.length ? svTreHTML(lista, q) : '';
  const i = h.indexOf('<p class="of-bank-count"');
  const insp = q && tre ? '<p class="tiny muted sv-alla">Alla träffar nedan. Kontrollerade står först – övriga är inspiration och föreslås inte automatiskt.</p>' : '';
  return i >= 0 ? svChipsHTML() + h.slice(0, i) + tre + h.slice(i).replace('</p>', '</p>' + insp) : svChipsHTML() + tre + h;
};
const __addToSv = A.addTo;
Object.assign(A, {
  svChip: el => {
    const v = el.dataset.v; const ny = sokFold((ST.bankQ || '').trim()) === sokFold(v) ? '' : v;
    ST.bankQ = ny; workspaceBankLimit = BANK_PAGE_SIZE; persist();
    const inp = $('#of-bank-query'); if (inp) inp.value = ny;
    refreshWorkspaceBank();
    $('#of-bank-results [data-a=svChip][data-v="' + v + '"]')?.focus();
  },
  addTo: el => {
    __addToSv(el);
    const k = el.dataset.kind;
    if (k && PI_ADD) { PI_ADD.kind = k; PI_ADD.min = PI_MIN[k] || PI_ADD.min; piVisa(); $('#m2-root [data-a=piTill]')?.focus(); }
  },
});
(function () {
  const css = document.createElement('style');
  css.textContent = '.sv-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0 8px}.sv-chips>span{font-weight:700;font-size:14px;margin-right:2px}.sv-chip{cursor:pointer;font:inherit;font-size:14px}.sv-chip.on{background:var(--ink,#16261c);color:#fff;border-color:transparent}'
    + '.sv-tre{margin:10px 0 14px;padding:12px;border:1px solid var(--line,#d8ddd4);border-radius:12px;background:var(--surface,#fff)}.sv-tre h2{font-size:17px;margin:0 0 2px}'
    + '.sv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:8px}.sv-val{display:flex;flex-direction:column;gap:4px;padding:10px;border-radius:10px;background:var(--bg2,#f4f6f1)}'
    + '.sv-val h3{font-size:15px;margin:2px 0}.sv-val h3 button{all:unset;cursor:pointer;text-decoration:underline;text-underline-offset:2px}.sv-plats{font-weight:800;text-transform:uppercase;font-size:12px;letter-spacing:.04em}'
    + '.sv-varfor{margin:2px 0 6px;padding-left:16px}.sv-varfor li{margin:1px 0}.sv-val .btn{align-self:flex-start;margin-top:auto}.sv-saknas{opacity:.9;border:1px dashed var(--line,#c9cfc4);background:none}'
    + '@media (max-width:700px){.sv-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;max-width:calc(100vw - 32px);min-width:0}.sv-chips::-webkit-scrollbar{display:none}.sv-chips>*{flex:0 0 auto}}';
  document.head.appendChild(css);
})();
