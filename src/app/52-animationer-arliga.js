/* ===== Inga missvisande animationer =====
 * Orsak: animationerna i banken byggs från åtta mallar (duell, smålagsspel, lek, passning …). Övningar utan egna
 * positioner fick exakt samma rörelser – t.ex. visade ”Press 2 mot 2 med konmål” samma 1 mot 1 som ”Kontring 1 mot 1”
 * och 33 andra övningar, och ”Direkt återerövring 4 mot 2” samma rondo som ”Sulrondo”.
 * Regel: en animation som är identisk med en annan övnings animation, eller som bara bär mallens standardtexter,
 * visas inte. Då står det ”Textinstruktion · Ingen animation ännu” i stället. Filmerna är egna för varje övning och
 * påverkas inte. Handritade och genomgångna animationer visas alltid.
 * Övningar som redan ligger i sparade pass rättas när de visas, så att passet visar samma som banken. */
function anSig(an) {
  if (!an || !an.frames) return '';
  return an.frames.map(fr => Object.keys(fr.p || {}).sort().map(k => k + Math.round(fr.p[k][0]) + ',' + Math.round(fr.p[k][1])).join(';') + '|' + (typeof fr.b === 'string' ? fr.b : JSON.stringify(fr.b))).join('#') + '@' + JSON.stringify(an.s || []);
}
const anTexter = an => (an && an.frames ? an.frames.map(f => f.c).join('#') : '');

/* ---------- Tre handritade animationer som visar det övningen tränar ---------- */
const AN_GAMLA = {};   /* tidigare signatur → för att känna igen gamla kopior i sparade pass */
const AN_GAMLA_OBJ = {};   /* de gamla objekten (små) – används av testerna för att prova rättningen */
['sd31', 'sd23', 'sd32'].forEach(id => { if (ANIMS[id]) { AN_GAMLA[id] = anSig(ANIMS[id]); AN_GAMLA_OBJ[id] = ANIMS[id]; } });
/* Press 2 mot 2 med konmål: vem pressar och när – O1 startar när passningen rullar, sedan byter rollerna */
_AN('sd31', [_Z(25, 22, 50, 20), _C(25, 28), _C(25, 36), _C(75, 28), _C(75, 36)],
  { a1: [21, 32, 'X1'], a2: [40, 34, 'X2'], b1: [70, 30, 'O1'], b2: [79, 32, 'O2'] }, [
  ['Utgångsläge: X1 med boll vid ena kortsidan, O1 vid konmålet X2 ska anfalla', {}, 'a1'],
  ['X1 spelar till X2 – O1 startar pressen när bollen rullar', { b1: [58, 31] }, 'a2'],
  ['X2 driver mot konmålet. O1 bromsar in sidställd och styr mot kanten', { a2: [50, 36], b1: [55, 35] }, 'a2'],
  ['O1 vinner bollen', { a2: [51, 33], b1: [53, 36] }, 'b1'],
  ['O1 spelar till O2 – nu är det X1 som pressar', { a1: [34, 32] }, 'b2'],
  ['O2 driver åt andra hållet, X1 stänger avståndet', { b2: [62, 32], a1: [55, 32], a2: [48, 28], b1: [52, 39] }, 'b2'],
]);
/* Djupledslöpning bakom backlinjen: löpningen och passningen bakom linjen */
_AN('sd23', [_G(50, 3), _L(20, 24, 80, 24)],
  { g1: [50, 6], a1: [50, 44, 'M'], a2: [70, 50, 'P'], a3: [30, 33, 'L'], b1: [42, 26], b2: [58, 26] }, [
  ['Backlinjen 20 m från mål. Löparen står framför linjen', {}, 'a2'],
  ['Passning in till mittfältaren – löparen läser blicken', { a3: [32, 31] }, 'a1'],
  ['Löparen startar diagonalt när mittfältaren kan slå', { a3: [35, 27], b1: [44, 25] }, 'a1'],
  ['Passningen bakom backlinjen, framför löparen', { a3: [41, 17], b1: [45, 23] }, [47, 13]],
  ['Mottagning i full fart bakom linjen', { a3: [47, 13], b1: [44, 19] }, 'a3'],
  ['Avslut. Nästa gång: starta från andra sidan', { a3: [49, 10], b1: [45, 15], g1: [53, 6] }, [46, 3]],
]);
/* Direkt återerövring 4 mot 2: bollförlusten och reaktionen direkt efter */
_AN('sd32', [_Z(18, 6, 64, 52), ..._sq(40, 22, 60, 42)],
  { a1: [50, 22, 'X'], a2: [60, 32, 'X'], a3: [50, 42, 'X'], a4: [40, 32, 'X'], b1: [47, 30, 'O'], b2: [53, 35, 'O'], b3: [24, 12, 'O'], b4: [76, 12, 'O'], b5: [24, 52, 'O'], b6: [74, 50, 'O'] }, [
  ['Lag X håller bollen 4 mot 2 i mittrutan. Övriga O väntar ute', {}, 'a1'],
  ['X spelar runt – O pressar inne i rutan', { b1: [55, 29] }, 'a2'],
  ['Bollförlust: O bryter passningen', { b2: [54, 40] }, 'b2'],
  ['O spelar direkt ut till en medspelare', { b2: [58, 42], b6: [72, 49] }, 'b6'],
  ['Reaktionen direkt: närmaste X pressar, nästa stänger passningen', { a3: [63, 46], a2: [67, 38], a4: [52, 42], a1: [57, 31] }, 'b6'],
  ['X vinner tillbaka bollen inom några sekunder', { a3: [69, 48], b6: [72, 51] }, 'a3'],
]);
const AN_HAND = new Set(['sd31', 'sd23', 'sd32']);
AN_HAND.forEach(id => { ANIMS[id].handgjord = true; });

/* ---------- Hitta mallanimationer ---------- */
const AN_KIT = {};
const AN_MALL = new Set(); const AN_MALL_SIG = new Set(); const AN_MALL_TXT = new Set();
(function () {
  const sig = {}, txt = {};
  Object.keys(ANIMS).forEach(id => { const s = anSig(ANIMS[id]), t = anTexter(ANIMS[id]); (sig[s] = sig[s] || []).push(id); (txt[t] = txt[t] || []).push(id); });
  Object.keys(ANIMS).forEach(id => {
    if (AN_HAND.has(id) || REVIEWED_ANIMATIONS.has(id)) return;
    const s = anSig(ANIMS[id]), t = anTexter(ANIMS[id]);
    if (sig[s].length > 1) { AN_MALL.add(id); AN_MALL_SIG.add(s); }
    else if (txt[t].length >= 3) { AN_MALL.add(id); AN_MALL_TXT.add(t); }
  });
  /* Antal spelare och utrustning som uppställningen (Passar idag) räknats fram från behålls – bara bilden tas bort */
  AN_MALL.forEach(id => { const b = bankById(id); if (b) { try { AN_KIT[id] = kitOf(bankToEx(b)); } catch (e) { } } });
  AN_MALL.forEach(id => { delete ANIMS[id]; });
})();
const __kitOfAn = kitOf;
kitOf = function (ex) {
  const k = __kitOfAn.apply(this, arguments);
  if (ex && ex.fromBank && !getAnim(ex)) { const id = ex.basedOn || String(ex.id || '').replace(/^bank-/, ''); if (AN_KIT[id] && (!k || !k.players)) return AN_KIT[id]; }
  return k;
};
const anArMall = an => !!an && (AN_MALL_SIG.has(anSig(an)) || AN_MALL_TXT.has(anTexter(an)));

/* ---------- Sparade pass och övningar: samma animation som banken ---------- */
const AN_KOLLAD = new WeakSet();
function anRatta(ex) {
  if (!ex || typeof ex !== 'object' || AN_KOLLAD.has(ex)) return; AN_KOLLAD.add(ex);
  if (!ex.fromBank || !ex.anim) return;
  const id = ex.basedOn || String(ex.id || '').replace(/^bank-/, '');
  if (AN_HAND.has(id) && anSig(ex.anim) === AN_GAMLA[id]) ex.anim = ANIMS[id];
  else if (AN_MALL.has(id) && anArMall(ex.anim)) delete ex.anim;
}
function anRattaAlla() {
  try {
    Object.values(SESS || {}).forEach(s => (s && s.blocks || []).forEach(b => anRatta(b.ex)));
    Object.values(SAVED || {}).forEach(anRatta);
    (ST.results || []).forEach(anRatta);
  } catch (e) { }
}
const __renderAn = render;
render = function () { anRattaAlla(); return __renderAn.apply(this, arguments); };
const __openDetAn = openDet;
openDet = function () { anRattaAlla(); return __openDetAn.apply(this, arguments); };

/* ---------- Ärlig text när animation saknas ---------- */
const AN_INGEN = 'Textinstruktion · Ingen animation ännu';
const anHarFilm = ex => { const id = ex && (ex.basedOn || String(ex.id || '').replace(/^bank-/, '')); return !!id && OF_EXERCISE_FILM_IDS.has(id); };
const __animBlockAn = animBlock;
animBlock = function (ex) {
  const h = __animBlockAn.apply(this, arguments);
  if (h || !ex || !ex.fromBank || getAnim(ex)) return h;
  return '<div class="of-animation-head an-ingen"><strong>Textinstruktion</strong><span>Ingen animation ännu – följ texten nedan</span></div>';
};
const __bankCardsAn = workspaceBankCards;
workspaceBankCards = function () {
  const h = __bankCardsAn.apply(this, arguments);
  /* kort utan animation och utan film: säg det i stället för en tom ikon */
  return h.replace(/(<div class="of-exercise-visual of-exercise-cover"><button type="button" class="of-exercise-preview" data-a="open" data-id="bank-([^"]+)"[^>]*>)([\s\S]*?)(<\/button><\/div>)/g, (m, a, id, inner, z) =>
    OF_EXERCISE_FILM_IDS.has(id) ? m : a + inner + '<span class="an-ingen-kort">' + AN_INGEN + '</span>' + z);
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.an-ingen-kort{position:absolute;left:8px;right:8px;bottom:8px;font-size:12px;font-weight:700;text-align:center;background:rgba(255,255,255,.88);color:#24352a;border-radius:8px;padding:4px 6px}.of-exercise-preview{position:relative}.an-ingen span{font-weight:400}';
  document.head.appendChild(css);
})();
