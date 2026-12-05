/* ===== Kvalitetsgräns för övningar som föreslås =====
 * Två steg:
 * 1. Automatisk kontroll (kvKoll) – det koden kan avgöra: att övningen beskriver hur den går till, att roller och antal
 *    går att läsa ut och stämmer med spelarintervallet, att uppställningen går att bygga, och att coachpunkterna är
 *    övningens egna och går att säga på planen (inte generiska mallpunkter, inte fysövningar, inte för långa).
 * 2. Manuell granskning (KV_GRANSKADE) – en människa har läst övningen och bekräftat roller och antal, uppställning,
 *    vad bilden/filmen visar och coachpunkterna. Bara övningar som klarar båda heter ”Kontrollerad” och föreslås
 *    i ”Tre bra val”. Övriga ligger kvar i banken som inspiration.
 * Den automatiska kontrollen styr också vad passbyggaren och säsongen väljer automatiskt. */
/* Manuellt granskade 2026-12-03: text, uppställning för 12 och 16 spelare, bild/film och coachpunkter lästa en och en.
 * Inte godkända trots att de klarar automatkontrollen, t.ex.: w46 (blir ”4 mot 7” fast övningen är 5 mot 3), w51 (3 mot 7),
 * t30, t66, t68, t67, b04, k05, w40 (anpassningen ändrar övningen för mycket), mk08 och fi06 (smålagsövning som blir 6 mot 6),
 * t22 (gjord för exakt 8), g07 och wm03 (3 mot 3 på flera planer som med 12 spelare blir ett 6 mot 6). */
const KV_DATUM = '3 dec 2026';
const KV_GRANSKADE = {'b14':1,'sd31':1,'sd26':1,'sd27':1,'sd32':1,'b16':1,'fb03':1,'ve09':1,'g03':1,'dd03':1,'t24':1,'wb11':1,'ve05':1,'w11':1,'t11':1,'sd11':1,'sd09':1,'sd13':1,'sd14':1,'k04':1,'k06':1,'b01':1,'pj09':1,'ps07':1,'ve04':1,'t35':1,'t40':1,'lb06':1,'t13':1,'sd23':1,'pl11':1,'b07':1,'pj04':1,'ff09':1,'b27':1,'b18':1,'sd16':1,'w50':1,'b26':1,'ae3':1,'ff08':1,'xx02':1,'of3':1,'t04':1,'wm04':1,'kk1':1,'sd06':1,'pj14':1,'if09':1,'b29':1,'sb01':1,'cu04':1,'sd20':1,'sd21':1,'fc03':1,'wb05':1,'fb01':1,'w02':1,'ff01':1,'fi13':1,'t09':1,'st01':1,'fi02':1,'pj08':1,'cu03':1};
const KV_FYS = /h[öo]ftlyft|handpromenad|plankan|skorpionen|squat to stand|flygplanet|gungande vader|härma olika djur|baksida lår med|knäböj,|in och ut, korsa/i;
let KV_GENERISK = null;
function kvGeneriska() {
  if (KV_GENERISK) return KV_GENERISK;
  const n = new Map(); BANK.forEach(b => { const k = (b.points || []).join('|'); if (k) n.set(k, (n.get(k) || 0) + 1); });
  KV_GENERISK = new Set([...n].filter(([, c]) => c >= 6).map(([k]) => k)); return KV_GENERISK;
}
const KV_MEMO = new Map();
const KV_UTAN_LAG = new Set(['lek', 'fys', 'prev']);
function kvKoll(b) {
  if (KV_MEMO.has(b.id)) return KV_MEMO.get(b.id);
  const fel = [], varn = [];
  const P = b.points || []; const c = catOf(b);
  if (!String(b.org || '').trim() && !String(b.rules || '').trim()) fel.push('Beskriver inte hur övningen går till');
  if (P.length < 2) fel.push('Har färre än två coachpunkter');
  if (kvGeneriska().has(P.join('|'))) fel.push('Coachpunkterna är generiska och hör inte till just den här övningen');
  if (P.some(p => KV_FYS.test(p))) fel.push('Coachpunkterna innehåller fysövningar');
  if (P.some(p => p.length > 130) || P.length > 6) fel.push('Coachpunkterna är för många eller för långa för att säga på planen');
  /* roller och antal */
  const ex = bankToEx(b); const k = kpKit(ex); const mitt = Math.max(b.min, Math.min(b.max, Math.round((b.min + b.max) / 2)));
  let S = null; try { S = kpSetup(ex, mitt, mitt, null); } catch (e) { }
  const lagLika = !KV_UTAN_LAG.has(c) && /\blag\b|lagen|anfallande|försvarande|försvarare|mot\b/i.test([b.name, b.orig, b.org].join(' '));
  /* roller namngivna med positioner (mittback, sexan, kantspelare …) räknas som utlästa */
  const rollOrd = /mittback|ytterback|forward|kantspelare|mittfältare|målvakt|sexan|nian|\b(en|två|tre|fyra|fem|sex|\d+)\s+(anfallare|försvarare|pressare|spelare)/i.test([b.orig, b.org].join(' '));
  if (S && (S.mode === 'alla' || S.mode === 'lek') && lagLika && !(k && k.players) && !rollOrd) fel.push('Roller och antal går inte att läsa ut');
  if (k && k.players && k.players > b.max * 1.5 && S && S.mode !== 'ko') fel.push('Antal i uppställningen (' + k.players + ') stämmer inte med ' + b.min + '–' + b.max + ' spelare');
  const namnMot = /skapa|överläge/i.test(b.name) ? [] : (b.name.match(/(\d{1,2})\s*mot\s*(\d{1,2})/) || []);
  if (namnMot.length && S && S.ok && ['fast', 'grupp', 'spel'].includes(S.mode) && (S.grupper || []).length) {
    const a = +namnMot[1], bb = +namnMot[2]; const g = S.grupper[0].st || {};
    if (a + bb <= 4 && (g.a || 0) + (g.b || 0) > 2 * (a + bb)) fel.push('Namnet säger ' + a + ' mot ' + bb + ' men uppställningen blir ' + S.grupper[0].t);
  }
  if (!S || !S.ok) fel.push('Uppställningen går inte att bygga för ' + mitt + ' spelare' + (S && S.why ? ': ' + S.why : ''));
  if (!/(\d{1,3})\s*[x×]\s*(\d{1,3})/.test([b.orig, b.org].join(' ')) && !KV_UTAN_LAG.has(c)) varn.push('Ytan står inte i övningen');
  const st = exerciseAnimationState(ex).level; if (st === 'text') varn.push('Har ingen bild eller animation');
  const r = { ok: !fel.length, fel, varn, granskad: !!KV_GRANSKADE[b.id] };
  r.kontrollerad = r.ok && r.granskad;
  KV_MEMO.set(b.id, r); return r;
}
/* Kontrollerad = klarar automatkontrollen och är granskad av en människa */
const kvKontrollerad = b => kvKoll(b).kontrollerad;

/* ---------- Banken: märkning, detaljvy och sortering ---------- */
const __passarIdagKv = passarIdag;
passarIdag = function (b, n, gk) {
  const r = __passarIdagKv.apply(this, arguments);
  /* alla tillsammans fungerar bara upp till övningens spelarantal, utom lekar, fys och skadeförebyggande */
  if (r.status !== 'inte' && r.S && (r.S.mode === 'alla' || r.S.mode === 'lek') && !KV_UTAN_LAG.has(catOf(b)) && r.n > b.max) {
    return Object.assign({}, r, { status: 'inte', why: 'Övningen är gjord för ' + b.min + '–' + b.max + ' spelare och har ingen uppdelning för ' + r.n });
  }
  return r;
};
const __detHTMLKv = detHTML;
detHTML = function (ex) {
  let h = __detHTMLKv.apply(this, arguments);
  const b = bankById(ex.basedOn || String(ex.id).replace(/^bank-/, '')); if (!b) return h;
  const K = kvKoll(b); const R = passarIdag(b);
  const sec = '<section class="det-sec kv-det"><div class="spread"><h3>Kvalitetskontroll</h3>' + (K.kontrollerad ? '<span class="pi pi-direkt">Kontrollerad grundövning</span>' : '<span class="pi kv-insp">Inspiration</span>') + '</div>'
    + (K.kontrollerad ? '<p class="small"><b>Grundövningen granskad</b> ' + KV_DATUM + ': roller och antal stämmer, uppställningen går att bygga, ' + (R.anpassad && R.bas ? 'bilden visar grundövningen (' + esc(R.bas) + ')' : 'bilden visar samma uppställning') + ' och coachpunkterna går att säga på planen.</p>'
      + (R.status === 'inte' ? '<p class="small"><b>Dagens variant:</b> går inte att köra med ' + R.n + ' spelare. ' + esc(R.why || '') + '</p>' : R.anpassad ? '<p class="small"><b>Dagens variant inte granskad:</b> ' + esc(R.grupper) + ' är räknat automatiskt för ' + R.n + ' spelare. Läs igenom den innan ni kör.</p>' : '<p class="small"><b>Dagens variant:</b> samma som grundövningen.</p>')
      : '<p class="small">Föreslås inte automatiskt till ett körklart pass.</p>' + (K.fel.length ? '<ul class="small kv-fel">' + K.fel.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>' : '<p class="small muted">Klarar den automatiska kontrollen men är inte granskad än.</p>'))
    + (K.varn.length ? '<p class="tiny muted">' + K.varn.map(esc).join(' · ') + '</p>' : '') + '</section>';
  const i = h.indexOf('<button type="button" class="btn ghost sm ar-fel"'); return i >= 0 ? h.slice(0, i) + sec + h.slice(i) : h + sec;
};
const __bankCardsKv = workspaceBankCards;
workspaceBankCards = function () {
  let h = __bankCardsKv.apply(this, arguments);
  /* märk kontrollerade kort */
  return h.replace(/(<article class="of-exercise[^"]*">[\s\S]*?data-id="bank-([^"]+)"[\s\S]*?<span class="pi pi-)/g, (m, pre, id) => {
    const b = bankById(id); return b && kvKontrollerad(b) ? m.replace('<span class="pi pi-', '<span class="pi kv-ok">✓ Granskad grundövning</span><span class="pi pi-') : m;
  });
};
/* Kontrollerade först bland lika bra träffar */
const __searchBankKv = searchBank;
searchBank = function (q, pool, limit) {
  const L = __searchBankKv.call(this, q, pool, (pool || BANK).length);
  const pos = new Map(L.map((b, i) => [b, i]));
  return L.slice().sort((a, b) => (pos.get(a) - (kvKontrollerad(a) ? 3 : 0)) - (pos.get(b) - (kvKontrollerad(b) ? 3 : 0))).slice(0, limit || 8);
};
/* Automatiska förslag (passbyggaren, säsongen, byt övning) väljer bara övningar som klarar automatkontrollen */
const __passOkKv = passOk;
passOk = function (b) { return __passOkKv.apply(this, arguments) && kvKoll(b).ok; };
(function () {
  const css = document.createElement('style');
  css.textContent = '.kv-ok{background:#1f7a4d;color:#fff}.kv-insp{background:#ece8df;color:#5a4a2e}.kv-fel{margin:4px 0;padding-left:18px}.kv-det{border-top:1px solid var(--line,#d8ddd4)}';
  document.head.appendChild(css);
})();
