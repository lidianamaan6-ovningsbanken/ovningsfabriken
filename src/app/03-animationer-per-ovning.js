/* ============ Handritade animationer för varje övning i banken ============ */
const ANIMS = {};
const _C = (x, y) => ({ t: "cone", x, y }), _G = (x, y) => ({ t: "goal", x, y }), _Z = (x, y, w, h) => ({ t: "zone", x, y, w, h }), _L = (x, y, x2, y2) => ({ t: "line", x, y, x2, y2 });
const _sq = (x1, y1, x2, y2) => [_C(x1, y1), _C(x2, y1), _C(x1, y2), _C(x2, y2)];
function _AN(id, s, pl, fr) {
  const labels = {}, p0 = {};
  for (const k in pl) { labels[k] = pl[k][2] != null ? String(pl[k][2]) : (k[0] === 'g' ? 'MV' : k[0] === 'j' ? 'J' : k.slice(1)); p0[k] = [pl[k][0], pl[k][1]]; }
  ANIMS[id] = { labels, s, frames: fr.map((f, i) => ({ c: f[0], p: i === 0 ? Object.assign(p0, f[1] || {}) : (f[1] || {}), b: f[2] })) };
}
/* ---- Anfall: Speluppbyggnad ---- */
_AN('b01', _sq(36, 16, 64, 48), { a1: [50, 16], a2: [64, 27], a3: [64, 39], a4: [50, 48], a5: [36, 32], b1: [48, 30], b2: [54, 36] }, [
  ['Utgångsläge: fem runt rutan, två försvarare i mitten', {}, 'a1'],
  ['Passning 1. Orange 1 spelar ut till orange 2.', { b1: [55, 27], b2: [56, 35] }, 'a2'],
  ['Passning 2. Orange 2 spelar vidare till orange 3.', { b1: [59, 33], b2: [53, 39] }, 'a3'],
  ['Orange 5 flyttar längs kanten och blir spelbar.', { a5: [36, 26], b2: [50, 36] }, 'a3'],
  ['Passning 3. Orange 3 hittar orange 5 på motsatt sida.', { b1: [52, 30], b2: [47, 33] }, 'a5'],
  ['Passning 4. Orange 5 spelar till orange 4.', { b1: [45, 30], b2: [50, 39] }, 'a4'],
  ['Passning 5. Orange 4 spelar till orange 1. En poäng.', { b1: [46, 29], b2: [53, 41] }, 'a1'],
  ['Blå 2 bryter passningen mot orange 3. Försvararna får en poäng. Inför nästa runda går orange 1 in som försvarare.', { b2: [57, 30] }, 'b2'],
]);
_AN('b02', [_Z(17, 5, 66, 55), ..._sq(17, 5, 83, 60)], { j1: [17, 32], j2: [83, 32], j3: [50, 32], a1: [33, 18], a2: [33, 46], a3: [64, 16], a4: [64, 48], b1: [41, 26], b2: [42, 40], b3: [57, 24], b4: [58, 40] }, [
  ['4 mot 4. Jokrarna på kortsidorna och i mitten hjälper laget med boll.', {}, 'j1'],
  ['Vänster kortsidesjoker spelar till orange 1.', { b1: [37, 22], a1: [31, 16] }, 'a1'],
  ['Orange 1 spelar till mittjokern mellan försvararna.', { b3: [53, 28], b1: [44, 28], j3: [50, 31] }, 'j3'],
  ['Mittjokern tar emot och spelar på andra touchen till orange 4.', { a4: [67, 46], b4: [62, 44], b2: [50, 40] }, 'a4'],
  ['Orange 4 når jokern på motsatt kortsida. Det ger en poäng.', { b3: [66, 32], b4: [72, 40] }, 'j2'],
  ['Spelet fortsätter åt andra hållet via orange 3.', { a3: [66, 14], b3: [62, 20] }, 'a3'],
]);
_AN('b03', [
  _Z(28, 4, 44, 55), _Z(40, 49, 20, 10), _L(28, 31.5, 72, 31.5),
  _G(50, 59), _G(50, 4), { ..._G(32, 59), small: true }, { ..._G(68, 59), small: true }
], {
  g1: [50, 55, '1'], g2: [50, 8, '2'],
  a1: [36, 44], a2: [64, 44], a3: [48, 37], a4: [42, 25],
  a5: [62, 24], a6: [23, 35], a7: [77, 35],
  b1: [40, 40], b2: [60, 39], b3: [53, 30], b4: [37, 20],
  b5: [62, 18], b6: [23, 21], b7: [77, 21],
}, [
  ['16 spelare. På varje långsida står en orange och en blå spelare utanför planen. MV 1 börjar i den säkra zonen.', {}, 'g1'],
  ['MV 1 spelar till orange 1. Blå 1 pressar utanför zonen.', { a1: [35, 46], b1: [38, 42] }, 'a1'],
  ['Orange 3 gör sig spelbar centralt och tar emot från orange 1.', { a3: [46, 38], b3: [50, 33], b1: [41, 42] }, 'a3'],
  ['Orange 3 spelar ut till kantspelaren, orange 6.', { a6: [23, 30], b6: [23, 25], b4: [35, 22] }, 'a6'],
  ['Orange 4 löper bakom blå 4 och gör sig spelbar.', { a4: [43, 15], b4: [38, 20], b5: [56, 15] }, 'a6'],
  ['Kantspelaren spelar orange 4 i djupled.', {}, 'a4'],
  ['Orange 4 avslutar i det stora målet.', { g2: [52, 8] }, [48, 4]],
]);
_AN('b04', [_G(50, 2), _G(30, 62), _G(70, 62), _L(0, 21, 100, 21), _L(0, 42, 100, 42)], { g2: [50, 5], a1: [36, 55], a2: [64, 55], a3: [10, 45], a4: [90, 45], a5: [50, 46], a6: [30, 30], a7: [70, 30], a8: [16, 15], a9: [84, 15], b1: [42, 38], b2: [58, 38], b3: [30, 24], b4: [50, 27], b5: [70, 24], b6: [25, 10], b7: [42, 9], b8: [58, 9], b9: [75, 10] }, [
  ['Mittbacken a1 startar uppbyggnaden', {}, 'a1'],
  ['Försvaret pressar och stänger vänstersidan', { b1: [38, 48], b3: [16, 38], b4: [42, 32] }, 'a1'],
  ['a1 spelar inåt till a5', { a5: [48, 47] }, 'a5'],
  ['a5 vänder spelet till a2', { b2: [58, 46], b1: [46, 48] }, 'a2'],
  ['a2 till a4 på andra kanten: 1 poäng för vändning', { a4: [88, 38], b5: [80, 30] }, 'a4'],
  ['a4 hittar a7 innanför', { a7: [72, 22], b9: [76, 14], b4: [62, 26] }, 'a7'],
  ['Ny vändning på sista tredjedelen till a8', { a8: [18, 12], b6: [22, 12], b7: [36, 10] }, 'a8'],
  ['a8 slår in, a6 kommer på löpning', { a6: [42, 9], b7: [44, 8] }, 'a6'],
  ['Mål efter vändning = 3 poäng', { g2: [52, 5] }, [47, 3]],
]);
_AN('b05', [_G(50, 62), _G(50, 2), _L(0, 32, 100, 32)], { g1: [50, 59], g2: [50, 5], a1: [30, 52], a2: [70, 52], a3: [40, 42], a4: [60, 42], b1: [46, 46], b2: [56, 47], a5: [42, 22], a6: [58, 22], b3: [30, 16], b4: [70, 16], b5: [42, 10], b6: [58, 10] }, [
  ['4 mot 2 i egen halva, 2 mot 4 i motståndarhalvan', {}, 'a1'],
  ['a1 till a3, b1 pressar', { b1: [42, 44] }, 'a3'],
  ['a3 till a4 som har yta framför sig', { b2: [57, 44], b1: [50, 44] }, 'a4'],
  ['a4 driver bollen över mittlinjen', { a4: [60, 28], b2: [58, 36] }, 'a4'],
  ['Två följer med: nu 4 mot 4 framåt', { a2: [72, 25], a3: [45, 30], b3: [34, 20], b4: [66, 20] }, 'a4'],
  ['a4 hittar a6 i djupet', { a6: [62, 14], b6: [60, 12] }, 'a6'],
  ['a6 lägger in till a5 som avslutar', { a5: [46, 11], b5: [44, 9] }, 'a5'],
  ['Mål!', { g2: [52, 5] }, [50, 3]],
]);
/* ---- Anfall: Kontring ---- */
_AN('b06', [_G(50, 62), _G(50, 2), _L(30, 52, 70, 52), _L(30, 32, 70, 32), _L(30, 27, 70, 27), _Z(30, 27, 40, 5), ..._sq(30, 2, 70, 62)], { g1: [50, 58], g2: [50, 5], a1: [40, 46], a2: [50, 44], a3: [60, 46], b1: [50, 38], b2: [42, 16], b3: [58, 16], b4: [74, 20] }, [
  ['Utgångsläge: tre anfallare, en kontringsspelare per zon', {}, 'g1'],
  ['Målvakten spelar till a2 som faller ner i zon 1', { a2: [50, 54] }, 'a2'],
  ['a2 driver in i zon 2: 3 mot 1', { a2: [50, 46], b1: [50, 41] }, 'a2'],
  ['a2 lägger till a1', { a1: [38, 38], b1: [45, 39] }, 'a1'],
  ['a1 spelar a3 in i den säkra zonen', { a3: [60, 29], b1: [52, 36] }, 'a3'],
  ['Alla tre går in i sista zonen mot två', { a1: [42, 22], a2: [52, 24], a3: [60, 21], b2: [44, 17], b3: [56, 16] }, 'a3'],
  ['b3 vinner bollen', { b3: [59, 19] }, 'b3'],
  ['Kontring! Den väntande spelaren kliver in', { b4: [64, 30], b2: [44, 30], b3: [56, 33], a3: [62, 26] }, 'b3'],
  ['b3 spelar b4 i djupled', { b4: [60, 46], b2: [46, 46], a1: [44, 32] }, 'b4'],
  ['Avslut mot andra målet', { g1: [47, 58] }, [46, 61]],
]);
_AN('b07', [_G(50, 2), _G(50, 62), _L(0, 32, 100, 32)], { a1: [40, 50], a2: [60, 50], a3: [44, 38], a4: [58, 36], b1: [42, 24], b2: [60, 22], b3: [50, 14], b4: [34, 10] }, [
  ['Blått lag bygger i egen halva', {}, 'b1'],
  ['Orange pressar högt', { a3: [44, 28], a4: [58, 28], a1: [42, 40], a2: [58, 40] }, 'b1'],
  ['b1 spelar till b2', { a4: [60, 25] }, 'b2'],
  ['a4 vinner bollen i motståndarens halva', { a4: [61, 23], b2: [62, 20] }, 'a4'],
  ['a4 lägger direkt till a3 i fart', { a3: [48, 18], b3: [52, 12] }, 'a3'],
  ['Mål innan bollen når egen halva = 3 mål', {}, [49, 3]],
]);
/* ---- Anfall: Komma till avslut ---- */
const boxS = [_G(50, 2), ..._sq(25, 4, 75, 40)];
_AN('b08', boxS, { g1: [50, 5], j1: [35, 47], j2: [50, 49], j3: [65, 47], j4: [20, 14], j5: [20, 30], j6: [80, 14], j7: [80, 30], a1: [50, 32], b1: [40, 22], b2: [60, 22], b3: [50, 14] }, [
  ['Tre försvarare, en anfallare, stödspelare runt om', {}, 'j2'],
  ['Mittspelaren spelar in: mottagaren blir anfallare', { a1: [50, 34] }, 'a1'],
  ['a1 dribblar mot två försvarare', { a1: [40, 27], b1: [38, 24], b2: [47, 24] }, 'a1'],
  ['Väggspel med kantspelaren', { a1: [34, 21] }, 'j4'],
  ['Returen in i boxen', { a1: [38, 15], b3: [44, 13], b1: [36, 18] }, 'a1'],
  ['Avslut!', { g1: [46, 5] }, [44, 3]],
  ['Mål. Ny boll från mittspelarna', {}, [44, 3]],
]);
_AN('b09', boxS, { g1: [50, 5], j1: [35, 47], j2: [50, 49], j3: [65, 47], j4: [20, 14], j5: [20, 30], j6: [80, 14], j7: [80, 30], a1: [42, 34], a2: [58, 32], j8: [50, 24], b1: [44, 20], b2: [56, 18] }, [
  ['2 mot 2 plus en flytande spelare', {}, 'j2'],
  ['Inspel till a1: nu 3 mot 2', { a1: [45, 33] }, 'a1'],
  ['a1 hittar den flytande spelaren', { j8: [54, 25], b1: [49, 25] }, 'j8'],
  ['a2 löper bakom b2', { a2: [62, 14], b2: [58, 18] }, 'j8'],
  ['Passning in i löpningen', {}, 'a2'],
  ['Avslut på ett touch', { g1: [53, 5] }, [56, 3]],
]);
_AN('b10', boxS, { g1: [50, 5], j2: [50, 49], j4: [20, 14], j5: [20, 30], j6: [80, 14], j7: [80, 30], a1: [44, 32], a2: [56, 28], a3: [40, 20], a4: [60, 18], b1: [46, 24], b2: [54, 20], b3: [42, 14], b4: [58, 12] }, [
  ['4 mot 4 i boxen, kantspelare på båda sidor', {}, 'j2'],
  ['Inspel till a1', { a1: [48, 32] }, 'a1'],
  ['a1 spelar ut till kanten', { b1: [52, 26] }, 'j6'],
  ['Kantspelaren driver till kortlinjen', { j6: [80, 6], a2: [56, 12], a3: [44, 14], b2: [56, 10], b3: [44, 12], a4: [64, 10], b4: [62, 8] }, 'j6'],
  ['Cutback till a3 vid straffpunkten', { a3: [42, 11] }, 'a3'],
  ['Mål direkt på inlägg', { g1: [47, 5] }, [44, 3]],
]);
_AN('b11', [_G(50, 2), _G(50, 62), _L(0, 63, 100, 63)], { g2: [50, 4], b1: [30, 12], b2: [43, 11], b3: [57, 11], b4: [70, 12], b5: [28, 22], b6: [43, 21], b7: [57, 21], b8: [72, 22], b9: [44, 32], b10: [56, 32], g1: [50, 61], a1: [22, 52], a2: [40, 54], a3: [60, 54], a4: [78, 52], a5: [35, 41], a6: [50, 43], a7: [65, 41], a8: [12, 22], a9: [50, 18], a10: [88, 22] }, [
  ['4-3-3 mot ett lågt 4-4-2-block', {}, 'g1'],
  ['Målvakten spelar till a2', { a2: [38, 55] }, 'a2'],
  ['a2 hittar a5', { a5: [33, 37], b9: [39, 33] }, 'a5'],
  ['Bredd: a5 till kantspelaren a8, blocket flyttar', { a8: [12, 17], b5: [22, 19], b1: [25, 13], b6: [38, 21] }, 'a8'],
  ['a8 spelar in i fickan till a6', { a6: [48, 27], b6: [44, 24], b7: [54, 24] }, 'a6'],
  ['Väggspel med a9', { a9: [52, 15] }, 'a9'],
  ['a6 löper igenom backlinjen', { a6: [54, 8], b2: [46, 9], b3: [57, 9] }, 'a6'],
  ['Avslut!', { g2: [51, 4] }, [53, 3]],
]);
_AN('b12', [_G(50, 2), _C(35, 26), _C(50, 26), _C(65, 26)], { g1: [50, 5], j1: [50, 58], a1: [50, 38], j2: [30, 58], a2: [30, 42] }, [
  ['Tre stationer framför mål', {}, 'j1'],
  ['Station 1: ta emot med ryggen mot mål', { a1: [50, 40] }, 'a1'],
  ['Vänd och driv förbi dockan', { a1: [56, 22] }, 'a1'],
  ['Avslut', { g1: [47, 5] }, [44, 3]],
  ['Station 2: väggspel', {}, 'j2'],
  ['Mottagaren lägger tillbaka', { a2: [30, 44] }, 'a2'],
  ['Returen i löpningen', { a2: [36, 30] }, 'j2'],
  ['Passning tillbaka', {}, 'a2'],
  ['Driv och avslut', { a2: [40, 20] }, [56, 3]],
]);
_AN('b13', [_G(50, 2), _G(50, 62), _L(0, 32, 100, 32)], { g1: [50, 59], g2: [50, 5], a1: [40, 32], a2: [60, 32], b1: [42, 18], b2: [58, 16], j1: [42, 46], j2: [58, 46] }, [
  ['Tre par: ett anfaller, ett försvarar varje halva', {}, 'a1'],
  ['a1 spelar till a2', { a2: [62, 22], b2: [60, 20], a1: [44, 24], b1: [44, 21] }, 'a2'],
  ['a2 dribblar och skjuter', { a2: [56, 12] }, [54, 3]],
  ['Räddning', { g2: [53, 5] }, 'g2'],
  ['Målvakten spelar till försvararna, som blir anfallare', { b1: [42, 24] }, 'b1'],
  ['Nytt 2 mot 2 mot det tredje paret', { b1: [42, 40], b2: [58, 38], j1: [44, 46], j2: [56, 47], a1: [44, 30], a2: [56, 30] }, 'b1'],
  ['b1 spelar till b2', { b2: [60, 49] }, 'b2'],
  ['Avslut i andra målet', { g1: [52, 59] }, [53, 61]],
]);
/* ---- Försvar: Återerövring ---- */
_AN('b14', [..._sq(38, 20, 62, 44), _G(22, 8), _G(78, 8), _G(22, 56), _G(78, 56)], { a1: [50, 20], a2: [62, 28], a3: [62, 38], a4: [50, 44], a5: [38, 32], b1: [48, 30], b2: [54, 36] }, [
  ['Rondo 5 mot 2, småmål i den stora rutan', {}, 'a1'],
  ['a1 till a2', { b1: [56, 28] }, 'a2'],
  ['a2 försöker nå a4, b2 bryter', { b2: [56, 41] }, 'b2'],
  ['b2 anfaller ett småmål', { b2: [66, 48], b1: [60, 42] }, 'b2'],
  ['Kontrapress: närmaste två går direkt', { a3: [65, 46], a4: [61, 49] }, 'b2'],
  ['a3 vinner tillbaka bollen', { a3: [67, 47] }, 'a3'],
  ['Upp i fem passningar igen = 3 poäng', { a3: [62, 39], b2: [56, 36], b1: [50, 30] }, 'a2'],
]);
_AN('b15', [_G(50, 2), _G(50, 62), _L(0, 21, 100, 21), _L(0, 43, 100, 43)], { g1: [50, 59], g2: [50, 5], b1: [32, 12], b2: [68, 12], b3: [50, 22], b4: [28, 30], b5: [72, 30], a1: [40, 26], a2: [60, 26], a3: [50, 35], a4: [32, 45], a5: [68, 45] }, [
  ['Planen i tre zoner, blått bygger från målvakten', {}, 'g2'],
  ['Pressignal: passning ut till b1', { a1: [37, 17] }, 'b1'],
  ['a1 pressar från insidan, a3 stänger mitten', { a1: [34, 13], a3: [45, 24], a2: [54, 18] }, 'b1'],
  ['Tung touch – a1 vinner bollen i anfallszonen', { a1: [33, 11], b1: [30, 14] }, 'a1'],
  ['a1 spelar till a2', { a2: [52, 10] }, 'a2'],
  ['Mål efter bollvinst i anfallszonen = 3 poäng', { g2: [52, 5] }, [49, 3]],
]);
_AN('b16', [_G(50, 3), _G(50, 61), ..._sq(32, 2, 68, 62)], { a1: [42, 40], a2: [58, 44], a3: [46, 52], a4: [56, 30], b1: [44, 26], b2: [58, 22], b3: [50, 14], b4: [40, 34] }, [
  ['4 mot 4, tränaren spelar in', {}, [32, 32]],
  ['Bollen till a1', { a1: [40, 36] }, 'a1'],
  ['b4 pressar direkt, b1 täcker', { b4: [41, 39], b1: [46, 31] }, 'a1'],
  ['a1 spelar till a2: en passning klar', { a2: [58, 40], b2: [56, 33] }, 'a2'],
  ['a2 driver framåt', { a2: [55, 18], b3: [53, 15], b2: [57, 22] }, 'a2'],
  ['Avslut – nu får målet räknas', {}, [48, 3]],
]);
_AN('b17', [_G(50, 3), _G(50, 61), ..._sq(30, 2, 70, 62)], { a1: [40, 44], a2: [60, 44], a3: [50, 52], b1: [44, 24], b2: [58, 26], b3: [50, 14] }, [
  ['3 mot 3, blått har bollen', {}, 'b1'],
  ['b1 spelar till b2', { a2: [58, 34] }, 'b2'],
  ['a2 pressar inom en armlängd', { a2: [58, 28] }, 'b2'],
  ['a2 vinner bollen', { a2: [58, 27] }, 'a2'],
  ['Direkt mot mål – tre sekunder', { a2: [54, 14], b3: [52, 10] }, 'a2'],
  ['Mål inom tre sekunder = dubbelt', {}, [47, 3]],
]);
_AN('b18', [_C(46, 32), _C(54, 32), _C(86, 12)], { a1: [50, 52], b1: [50, 12] }, [
  ['Passaren har bollen, partnern väntar bakom grinden', {}, 'a1'],
  ['Passning genom grinden', {}, 'b1'],
  ['b1 driver mot konen, a1 springer', { b1: [66, 13], a1: [60, 26] }, 'b1'],
  ['a1 tar kortaste vägen', { b1: [78, 12], a1: [74, 16] }, 'b1'],
  ['Bromsa in och stäng', { b1: [83, 12], a1: [82, 15] }, 'b1'],
  ['Byt roller efter fem försök', { a1: [50, 12], b1: [50, 52] }, 'b1'],
]);
/* ---- Försvar: Förhindra speluppbyggnad ---- */
_AN('b19', [_G(50, 62), _L(0, 28, 100, 28), _L(0, 36, 100, 36)], { g1: [50, 59], a1: [28, 52], a2: [50, 54], a3: [72, 52], a4: [50, 44], a5: [50, 32], b1: [40, 46], b2: [60, 46], b3: [50, 40], b6: [40, 32] }, [
  ['Pressvåg: uppbyggande lag mot pressande lag', {}, 'a2'],
  ['Pass 1 till a1 – b1 pressar och styr', { b1: [33, 50], b3: [45, 44] }, 'a1'],
  ['Pass 2 tillbaka till a2', { b2: [55, 51] }, 'a2'],
  ['Pass 3 till a3 – nu får de vända', { b2: [66, 50], b3: [58, 45] }, 'a3'],
  ['a3 letar efter a5 i mitten – b3 skärmar', { b3: [60, 42] }, 'a3'],
  ['b3 vinner bollen', { b3: [62, 43] }, 'b3'],
  ['Pressande lag går direkt mot mål', { b3: [55, 52], b1: [44, 54], a2: [52, 56] }, 'b3'],
  ['Avslut', { g1: [52, 59] }, [46, 61]],
]);
_AN('b20', [_G(50, 62), _G(30, 2), _G(70, 2), _L(0, 30, 100, 30)], { g1: [50, 60], b1: [30, 54], b2: [50, 55], b3: [70, 54], b4: [18, 44], b5: [82, 44], b6: [50, 42], a1: [42, 46], a2: [58, 46], a3: [30, 38], a4: [70, 38], a5: [50, 34], a6: [36, 24], a7: [64, 24], a8: [50, 18] }, [
  ['8 pressar mot 6 som bygger från målvakten', {}, 'g1'],
  ['Utspel till b1 – a1 pressar i båge', { a1: [34, 50], a5: [45, 40] }, 'b1'],
  ['b1 till b4 – a3 kliver på, alla flyttar', { a3: [22, 42], a1: [28, 50], a2: [48, 48], a4: [58, 40] }, 'b4'],
  ['b4 försöker nå b6 – a5 skärmar', { a5: [47, 40] }, 'b4'],
  ['a5 vinner bollen', { a5: [46, 42] }, 'a5'],
  ['Omställning direkt mot mål', { a5: [50, 50], a2: [58, 52], b6: [50, 48] }, 'a5'],
  ['Avslut', { g1: [52, 60] }, [46, 61]],
]);
_AN('b21', [_Z(10, 28, 80, 8)], { a1: [25, 10], a2: [50, 8], a3: [75, 10], a4: [35, 21], a5: [65, 21], j1: [25, 54], j2: [50, 56], j3: [75, 54], j4: [35, 43], j5: [65, 43], b1: [40, 15], b2: [60, 15], b3: [50, 20], b4: [40, 32], b5: [60, 32] }, [
  ['Tre lag: två har bollen, blått pressar 5 mot 3', {}, 'a2'],
  ['a2 till a1, b1 pressar', { b1: [32, 13], b3: [44, 18] }, 'a1'],
  ['a1 till a4', { b1: [34, 18], b3: [40, 22] }, 'a4'],
  ['a4 till a5', { b2: [62, 18], b3: [56, 22] }, 'a5'],
  ['Vändning över mittzonen till vita laget', { j4: [36, 45] }, 'j4'],
  ['Närmaste försvarare flyttar över och pressar', { b4: [38, 45], b5: [46, 44], b3: [50, 31], b1: [40, 31], b2: [60, 31] }, 'j4'],
  ['Vita spelar vidare under press', { b4: [30, 50] }, 'j1'],
]);
_AN('b22', [_G(50, 2), _G(50, 62), _Z(30, 1, 40, 9), _Z(30, 54, 40, 9)], { g1: [50, 59], g2: [50, 5], a1: [30, 48], a2: [50, 50], a3: [70, 48], a4: [35, 36], a5: [65, 36], a6: [40, 24], a7: [60, 24], b1: [36, 42], b2: [64, 42], b3: [50, 40], b4: [40, 30], b5: [60, 30], b6: [42, 16], b7: [58, 16] }, [
  ['7 mot 7, mål görs i målvaktens händer', {}, 'g1'],
  ['Utspel till a1 – blått pressar som en enhet', { b1: [33, 45], b3: [44, 44], b4: [36, 36] }, 'a1'],
  ['a1 till a4', { b4: [36, 34], b1: [32, 42] }, 'a4'],
  ['b4 vinner bollen', { b4: [37, 35] }, 'b4'],
  ['b4 till b3', { b3: [46, 48] }, 'b3'],
  ['Passning i målvaktens händer = mål', {}, 'g1'],
]);
_AN('b23', [_G(50, 2)], { g2: [50, 5], a1: [15, 50], a2: [38, 54], a3: [62, 54], a4: [85, 50], a5: [25, 36], a6: [50, 40], a7: [75, 36], a8: [50, 27], b1: [30, 16], b2: [45, 14], b3: [55, 14], b4: [70, 16], b5: [35, 26], b6: [50, 28], b7: [65, 26], b8: [50, 36] }, [
  ['8 mot 8, blått försvarar i zon', {}, 'a2'],
  ['Bollen till vänster – hela laget glider', { b1: [22, 18], b2: [36, 16], b3: [47, 16], b4: [60, 18], b5: [26, 28], b6: [40, 30], b7: [54, 28], b8: [38, 38] }, 'a1'],
  ['Skärma passningen genom laget', { b5: [26, 31], b6: [34, 33] }, 'a5'],
  ['Tillbaka till a2', { b8: [44, 41] }, 'a2'],
  ['Spelvändning – glid över', { b1: [38, 18], b2: [50, 16], b3: [62, 16], b4: [74, 18], b5: [46, 28], b6: [58, 30], b7: [72, 28], b8: [60, 38] }, 'a4'],
  ['Styr ut i yttre korridor och vinn bollen', { b4: [82, 42], b7: [78, 42], a4: [86, 46] }, 'b4'],
]);
/* ---- Försvar: Förhindra och rädda avslut ---- */
_AN('b24', [_Z(0, 1, 100, 7), _Z(0, 56, 100, 7)], { a1: [30, 46], a2: [50, 48], a3: [70, 46], a4: [40, 36], a5: [60, 36], a6: [25, 26], a7: [50, 24], a8: [75, 26], b1: [30, 16], b2: [45, 14], b3: [55, 14], b4: [70, 16], b5: [38, 28], b6: [62, 28], b7: [50, 34], b8: [50, 20] }, [
  ['Ingen press på bollen', {}, 'a2'],
  ['Backlinjen faller djupare och skyddar ytan bakom', { b1: [30, 12], b2: [45, 10], b3: [55, 10], b4: [70, 12] }, 'a2'],
  ['b7 pressar bollhållaren', { b7: [50, 44] }, 'a2'],
  ['Tryck på bollen – backlinjen kliver upp', { b1: [30, 20], b2: [45, 18], b3: [55, 18], b4: [70, 20] }, 'a2'],
  ['a2 till a1, laget flyttar', { b5: [32, 36], b8: [40, 26] }, 'a1'],
  ['a7 springer bakom – b2 följer med', { a7: [44, 6], b2: [44, 8] }, 'a1'],
  ['Djupledsbollen – b2 vinner den', { b2: [44, 7] }, 'b2'],
]);
_AN('b25', [_G(50, 2), _Z(30, 1, 40, 16), _C(28, 44), _C(32, 44), _C(28, 40), _C(32, 40), _C(28, 36), _C(32, 36)], { g1: [50, 5], b1: [30, 47], j1: [44, 30], j2: [90, 12] }, [
  ['Mittbacken startar vid pinnarna', {}, 'j1'],
  ['Spring genom pinnarna', { b1: [30, 33] }, 'j1'],
  ['Tränaren kastar', { b1: [32, 31] }, 'b1'],
  ['Nick tillbaka', {}, 'j1'],
  ['Återhämtning in i boxen', { b1: [48, 12] }, 'j1'],
  ['Inlägg från kanten', {}, 'j2'],
  ['Bollen i luften', { b1: [52, 10] }, [53, 10]],
  ['Rensa högt och brett', {}, [10, 34]],
]);
_AN('b26', [_G(50, 2), _Z(30, 1, 40, 16)], { g1: [50, 5], b1: [42, 20], b2: [58, 20], a1: [44, 34], a2: [56, 34], j1: [44, 50], j3: [90, 26] }, [
  ['Två anfallare mot två mittbackar', {}, 'j1'],
  ['Passning till a1', { a1: [44, 38] }, 'a1'],
  ['Ut till kanten', { j3: [88, 20] }, 'j3'],
  ['Anfallarna löper in, mittbackarna följer', { a1: [46, 12], a2: [58, 9], b1: [46, 14], b2: [58, 11], j3: [86, 10] }, 'j3'],
  ['Inlägget', {}, [57, 9]],
  ['b2 rensar högt och brett', { b2: [57, 10] }, [82, 40]],
]);
_AN('b27', [_L(35, 1, 35, 63), _L(65, 1, 65, 63)], { b1: [50, 18], a1: [50, 56], a2: [44, 60] }, [
  ['Försvararen har bollen, anfallaren väntar', {}, 'b1'],
  ['Passning till anfallaren', {}, 'a1'],
  ['Försvararen stänger snabbt', { b1: [50, 40], a1: [50, 50] }, 'a1'],
  ['Bromsa in, sidställd, styr mot sidan', { a1: [58, 44], b1: [55, 42] }, 'a1'],
  ['Försvararen vinner bollen', { b1: [58, 43] }, 'b1'],
  ['Passning till nästa anfallare', { b1: [50, 40] }, 'a2'],
]);
/* ---- Omställning ---- */
_AN('b28', [_G(50, 2), _G(50, 62)], { j1: [2, 20], j2: [98, 20], j3: [2, 44], j4: [98, 44], a1: [35, 48], a2: [65, 48], a3: [50, 40], a4: [35, 30], a5: [65, 30], b1: [40, 20], b2: [60, 20], b3: [50, 28], b4: [30, 38], b5: [70, 38] }, [
  ['5 mot 5 med fyra neutrala runt planen', {}, 'a1'],
  ['Neutrala spelar med laget med boll', {}, 'j3'],
  ['Tillbaka in till a4', { a4: [32, 27], b4: [34, 31] }, 'a4'],
  ['b4 vinner bollen', { b4: [33, 29] }, 'b4'],
  ['Första passningen framåt, b5 löper', { b5: [68, 52], b1: [44, 40], a2: [62, 44] }, 'b5'],
  ['Mål inom fem sekunder = 2 poäng', {}, [52, 61]],
]);
_AN('b29', [..._sq(38, 20, 62, 44), _G(22, 8), _G(78, 8), _G(22, 56), _G(78, 56)], { a1: [50, 20], a2: [62, 28], a3: [62, 38], a4: [50, 44], a5: [38, 32], b1: [48, 30], b2: [54, 36] }, [
  ['Rondo 5 mot 2', {}, 'a5'],
  ['a5 till a4', { b2: [52, 40] }, 'a4'],
  ['b1 bryter nästa passning', { b1: [42, 38] }, 'b1'],
  ['b1 kontrar mot ett småmål', { b1: [30, 50], b2: [40, 46] }, 'b1'],
  ['Omställning: a4 och a5 stänger vägen', { a4: [32, 50], a5: [27, 46] }, 'b1'],
  ['Återerövring inom sex sekunder', { a4: [30, 51] }, 'a4'],
]);
_AN('b30', [_G(50, 2)], { g2: [50, 5], a1: [30, 30], a2: [50, 26], a3: [70, 30], a4: [40, 40], a5: [60, 40], a6: [25, 50], a7: [50, 52], a8: [75, 50], b1: [30, 14], b2: [45, 12], b3: [55, 12], b4: [70, 14], b5: [38, 22], b6: [62, 22], b7: [50, 32] }, [
  ['8 mot 8, orange anfaller', {}, 'a2'],
  ['Passningen till a3 bryts', { b6: [64, 26] }, 'b6'],
  ['Närmaste spelare pressar direkt', { a3: [66, 26], a5: [62, 33], a2: [57, 24] }, 'b6'],
  ['b6 tvingas spela bakåt', { b3: [57, 10] }, 'b3'],
  ['Laget blir kompakt bakom bollen', { a1: [38, 28], a4: [44, 36], a6: [34, 44], a7: [50, 42], a8: [64, 44] }, 'b3'],
]);
_AN('b31', [_G(50, 2), _G(50, 62)], { g1: [50, 59], g2: [50, 5], a1: [40, 34], a2: [50, 36], a3: [62, 34], b1: [50, 24], b2: [50, 50] }, [
  ['Bollen vunnen: 3 mot 1, en återhämtar bakifrån', {}, 'a2'],
  ['a2 driver, ytterspelarna breddar', { a2: [50, 28], a1: [36, 24], a3: [66, 24], b1: [50, 22], b2: [50, 40] }, 'a2'],
  ['a2 till a3', { a3: [66, 16], b1: [58, 18], b2: [50, 32] }, 'a3'],
  ['a3 till a1 på bortre sidan', { a1: [40, 12], b2: [50, 24] }, 'a1'],
  ['Avslut innan återhämtningen hinner fram', { g2: [48, 5] }, [46, 3]],
]);
/* ---- Spanien ---- */
_AN('e01', _sq(30, 12, 70, 52), { a1: [50, 12], a2: [70, 32], a3: [50, 52], a4: [30, 32], b1: [50, 32] }, [
  ['Rondo med positioner: fyra på fasta platser', {}, 'a4'],
  ['a4 spelar till a1, försvararen flyttar', { b1: [46, 26] }, 'a1'],
  ['Riktad första touch bort från pressen', { a1: [56, 12], b1: [52, 22] }, 'a1'],
  ['a1 till a2', { b1: [60, 30] }, 'a2'],
  ['a2 spelar genom mitten till a4', { b1: [58, 36] }, 'a4'],
  ['a4 till a3', { b1: [46, 44] }, 'a3'],
  ['Försvararen chansar – a3 spelar runt till a2', { b1: [52, 48] }, 'a2'],
]);
_AN('e02', [_L(35, 32, 65, 32), _L(35, 12, 65, 12), ..._sq(35, 2, 65, 62)], { a1: [40, 54], a2: [60, 54], a3: [41, 42], a4: [59, 42], b1: [48, 26], b2: [54, 32] }, [
  ['Tre zoner som blir mindre framåt', {}, 'a1'],
  ['a1 till a3', { b2: [46, 36] }, 'a3'],
  ['a3 till a4', { b1: [54, 30] }, 'a4'],
  ['Stängt – spela bakåt till a2', { b1: [56, 36] }, 'a2'],
  ['a4 tar yta i zon 2', { a4: [60, 24] }, 'a4'],
  ['Alla flyttar upp', { a1: [42, 26], a2: [52, 28], a3: [40, 20], b1: [50, 16], b2: [56, 20] }, 'a4'],
  ['Sista zonen: 3 mot 1', { a3: [40, 7], a1: [50, 8], b1: [48, 9] }, 'a3'],
  ['Bollen kontrollerad i zon 3 = poäng', {}, 'a1'],
]);
_AN('e03', [_Z(30, 2, 40, 24), _Z(30, 38, 40, 24), _Z(30, 26, 40, 12)], { a1: [34, 44], a2: [66, 44], a3: [34, 58], a4: [66, 58], b1: [44, 49], b2: [56, 53], b3: [42, 32], b4: [58, 32] }, [
  ['4 mot 2 nere, två stänger i mittkorridoren', {}, 'a1'],
  ['a1 till a3', { b1: [38, 53] }, 'a3'],
  ['a3 till a4 – locka pressen', { b2: [60, 56], b1: [48, 54] }, 'a4'],
  ['a2 springer upp i övre rutan', { a2: [60, 14] }, 'a4'],
  ['Passning mellan de två i korridoren', { b3: [46, 32], b4: [62, 32] }, 'a2'],
  ['Rollerna byts: korridorens spelare pressar uppe', { b3: [52, 18], b4: [62, 18], a1: [40, 12], a3: [38, 20], a4: [66, 22], b1: [44, 32], b2: [56, 32] }, 'a2'],
]);
_AN('e04', [_G(50, 4), _G(50, 60), _C(8, 28), _C(8, 36), _C(92, 28), _C(92, 36), ..._sq(8, 4, 92, 60)], { a1: [40, 30], a2: [60, 34], b1: [46, 24], b2: [56, 40], j1: [30, 44], j2: [70, 20] }, [
  ['2 mot 2 plus två jokrar, fyra mål', {}, 'a1'],
  ['a1 till joker 1', { b1: [38, 34] }, 'j1'],
  ['Jokern hittar a2', { a2: [62, 30], b2: [58, 36] }, 'a2'],
  ['Tränaren pekar ut övre målet', { a2: [62, 22] }, 'a2'],
  ['a2 till joker 2', { b2: [62, 26] }, 'j2'],
  ['Avslut i övre målet', { j2: [62, 12] }, [48, 4]],
]);
_AN('e05', [_G(50, 62), _G(20, 62), _G(80, 62), _L(0, 8, 100, 8)], { g1: [50, 59], a1: [30, 52], a2: [50, 54], a3: [70, 52], a4: [12, 40], a5: [88, 40], a6: [40, 38], a7: [60, 38], a8: [50, 26], b1: [42, 44], b2: [58, 44], b3: [30, 30], b4: [50, 32], b5: [70, 30], b6: [50, 18] }, [
  ['8 mot 6 på verkliga mått', {}, 'g1'],
  ['Målvakten till a2', {}, 'a2'],
  ['a2 till a1 – b1 pressar', { b1: [36, 48] }, 'a1'],
  ['a1 ut till a4 på kanten', { a4: [12, 36], b3: [20, 32] }, 'a4'],
  ['a4 in till a6', { a6: [38, 34], b4: [44, 32] }, 'a6'],
  ['a6 hittar a8 mellan linjerna', { a8: [52, 22], b6: [50, 16] }, 'a8'],
  ['a8 vänder och driver över linjen = poäng', { a8: [56, 6], b6: [54, 10] }, 'a8'],
]);
/* ---- Tyskland ---- */
_AN('g01', [..._sq(10, 14, 44, 50), ..._sq(56, 14, 90, 50), _Z(44, 14, 12, 36)], { a1: [27, 14], a2: [44, 32], a3: [27, 50], a4: [10, 32], b1: [24, 30], b2: [32, 34], j1: [50, 20], j2: [50, 44], a5: [73, 14], a6: [90, 32], a7: [73, 50], a8: [56, 32], b3: [70, 30], b4: [78, 34] }, [
  ['4 mot 2 i två rutor, målspelare i mitten', {}, 'a1'],
  ['Pass 1 – a1 till a2', { b2: [38, 30], b1: [30, 24] }, 'a2'],
  ['Pass 2 – a2 till a3', { b2: [34, 42] }, 'a3'],
  ['Pass 3 – a3 till a4', { b1: [18, 36] }, 'a4'],
  ['Efter åtta passningar: till målspelaren', { b2: [36, 36] }, 'j1'],
  ['1 poäng! Målspelaren spelar till andra rutan', { b3: [66, 22] }, 'a5'],
]);
_AN('g02', [_G(50, 2), _G(50, 62)], { g1: [50, 5], a1: [30, 52], a2: [50, 54], a3: [70, 52], a4: [35, 40], a5: [65, 40], a6: [42, 26], a7: [58, 26], b1: [40, 18], b2: [60, 18], b3: [50, 12], b4: [32, 30], b5: [68, 30], b6: [50, 34] }, [
  ['7 mot 6 – tomt mål bakom anfallarna', {}, 'a2'],
  ['a2 till a4', { b4: [34, 36] }, 'a4'],
  ['a4 försöker nå a6 – b6 bryter', { b6: [44, 32] }, 'b6'],
  ['Gegenpressing: tre närmaste sätter efter', { a4: [42, 36], a6: [44, 30], a2: [48, 40] }, 'b6'],
  ['b6 hinner inte – a6 vinner tillbaka', { a6: [44, 32] }, 'a6'],
  ['Direkt mot mål', { a6: [48, 18], a7: [56, 16] }, 'a7'],
  ['Mål', { g1: [52, 5] }, [54, 3]],
]);
_AN('g03', [_G(50, 2), _G(50, 62)], { g1: [50, 5], a1: [32, 48], a2: [50, 50], a3: [68, 48], a4: [40, 34], a5: [60, 34], a6: [50, 22], b1: [40, 16], b2: [60, 16], b3: [50, 28], b4: [30, 38], b5: [70, 38], b6: [50, 42], j1: [80, 28] }, [
  ['6 mot 6 + 1 neutral', {}, 'a2'],
  ['a2 till a5', { b5: [64, 36] }, 'a5'],
  ['a5 till den neutrala', {}, 'j1'],
  ['Neutrala försöker nå a6 – b3 bryter', { b3: [52, 24] }, 'b3'],
  ['Alla sätter efter direkt', { a6: [52, 26], a4: [46, 28], a5: [58, 28] }, 'b3'],
  ['Bollvinst!', { a6: [52, 25] }, 'a6'],
  ['Avslut', { g1: [48, 5] }, [46, 3]],
]);
_AN('g04', [_G(50, 2), _G(50, 62), _Z(26, 1, 16, 8), _Z(58, 1, 16, 8), _Z(26, 55, 16, 8), _Z(58, 55, 16, 8)], { g1: [50, 59], g2: [50, 5], a1: [38, 46], a2: [62, 46], a3: [40, 32], a4: [60, 30], b1: [42, 22], b2: [58, 20], b3: [44, 38], b4: [56, 40], a5: [32, 4], a6: [68, 4], b5: [32, 60], b6: [68, 60] }, [
  ['4 mot 4, egna anspelare bredvid motståndarens mål', {}, 'g1'],
  ['Målvakten till a1', {}, 'a1'],
  ['Direkt djupt till anspelaren', { b3: [40, 40] }, 'a5'],
  ['a3 löper, anspelaren spelar direkt', { a3: [42, 14], b1: [44, 16] }, 'a3'],
  ['Avslut direkt efter anspelarens passning = dubbelt', { g2: [47, 5] }, [46, 3]],
]);
_AN('g05', [_G(50, 2), ..._sq(20, 2, 80, 60)], { g1: [50, 5], a1: [30, 50], a2: [44, 48], a3: [56, 48], a4: [70, 50], b1: [42, 24], b2: [58, 24], b3: [84, 30] }, [
  ['4 mot 2 – första gruppen till mål vinner', {}, 'a2'],
  ['Tränarens signal: a2 till a3', { b1: [46, 30], b2: [56, 32] }, 'a3'],
  ['a3 till a4 som driver', { a4: [70, 36], b2: [64, 30] }, 'a4'],
  ['a4 till a1 som löpt på andra sidan', { a1: [36, 18], b1: [40, 20] }, 'a1'],
  ['Mål – nästa försvarare byts in', { g1: [47, 5], b3: [70, 28] }, [44, 3]],
]);
_AN('g06', [_G(50, 2), _C(20, 60), _C(35, 60), _C(50, 60), _C(65, 60), _C(80, 60)], { g1: [50, 5], a1: [30, 54], a2: [45, 56], a3: [55, 56], a4: [70, 54], b1: [40, 24], b2: [50, 20], b3: [60, 24] }, [
  ['4 mot 3, anfallet startar från kortlinjen', {}, 'a2'],
  ['a2 till a1', { b1: [36, 34] }, 'a1'],
  ['a1 försöker spela in till a3 – b2 bryter', { a3: [52, 36], b2: [50, 32] }, 'b2'],
  ['Kontring över konlinjen', { b2: [52, 52], a3: [52, 42], a2: [46, 50] }, 'b2'],
  ['Över linjen = kontringsmål, dubbelt', { b2: [52, 61] }, 'b2'],
]);
_AN('g07', [_G(30, 2), _G(70, 2), _G(30, 62), _G(70, 62), _L(0, 32, 100, 32), ..._sq(8, 2, 92, 62)], { a1: [40, 46], a2: [62, 48], a3: [50, 38], b1: [40, 24], b2: [60, 22], b3: [30, 30] }, [
  ['3 mot 3 till fyra småmål', {}, 'a1'],
  ['a1 dribblar framåt', { a1: [36, 36], b3: [34, 32] }, 'a1'],
  ['Vänstra målet stängs – a1 till a3', { b1: [32, 22] }, 'a3'],
  ['a3 ser att högra målet är öppet', { a3: [56, 28], a2: [72, 24] }, 'a2'],
  ['Mål i det öppna målet', { b2: [64, 14] }, [70, 2]],
  ['Byte efter mål: nya spelare in', { a1: [50, 52], a2: [60, 52], a3: [40, 52] }, [70, 2]],
]);
/* ---- Italien ---- */
_AN('i01', _sq(32, 14, 68, 50), { a1: [42, 26], a2: [56, 22], a3: [60, 40], a4: [44, 42], a5: [50, 32], b1: [48, 28], b2: [54, 38], j1: [28, 32], j2: [72, 32], j3: [50, 54] }, [
  ['Lejonburen: fem med boll, två lejon, tre utanför', {}, 'a1'],
  ['Lejonet b1 jagar a1', { b1: [44, 27] }, 'a1'],
  ['a1 skyddar bollen och byter riktning', { a1: [38, 32], b1: [42, 30] }, 'a1'],
  ['a1 passar till kompisen utanför', {}, 'j1'],
  ['De byter plats', { a1: [28, 32], j1: [38, 32] }, 'j1'],
  ['Nye spelaren driver vidare in i buren', { j1: [44, 24], b1: [46, 28] }, 'j1'],
]);
_AN('i02', [_G(50, 2), _Z(0, 30, 100, 4), _L(0, 30, 100, 30), _L(0, 34, 100, 34)], { g1: [50, 5], a1: [30, 46], a2: [44, 48], a3: [56, 48], a4: [70, 46], a5: [20, 58], a6: [80, 58], b1: [40, 20], b2: [50, 14], b3: [60, 20] }, [
  ['Anfallarna väljer själva: här 4 mot 3', {}, 'a2'],
  ['a2 till a1 på kanten – utnyttja bredden', { a1: [24, 36], b1: [32, 26] }, 'a1'],
  ['a1 driver, b1 kliver ut', { a1: [24, 24], b1: [28, 22] }, 'a1'],
  ['a1 lägger in till a3', { a3: [52, 22], b2: [52, 16] }, 'a3'],
  ['a3 till a4 som är fri', { a4: [64, 14], b3: [62, 18] }, 'a4'],
  ['Mål', { g1: [54, 5] }, [56, 3]],
]);
_AN('i03', [_Z(4, 4, 34, 56), _Z(62, 4, 34, 56), _G(21, 3), _G(79, 3)], { a1: [14, 50], a2: [28, 50], a3: [20, 36], b1: [18, 28], b2: [26, 18], j1: [50, 24], j2: [50, 44], a4: [70, 40], a5: [86, 40], a6: [78, 24], b3: [74, 18], b4: [84, 14] }, [
  ['Uppbyggnad i sidozon, två hjälpare i mitten', {}, 'a1'],
  ['a1 till a2', { b1: [24, 40] }, 'a2'],
  ['Stängt – a2 spelar till hjälparen = poäng', {}, 'j2'],
  ['Hjälparen vänder till högra zonen', {}, 'a4'],
  ['a4 till a6 mellan försvararna', { a6: [78, 18], b3: [72, 16] }, 'a6'],
  ['Avslut', {}, [80, 3]],
]);
_AN('i04', [_G(50, 62), _L(0, 8, 100, 8)], { g1: [50, 59], b1: [24, 50], b2: [42, 52], b3: [58, 52], b4: [76, 50], b5: [34, 40], b6: [50, 42], b7: [66, 40], b8: [50, 30], a1: [30, 34], a2: [44, 34], a3: [56, 34], a4: [70, 34], a5: [36, 24], a6: [50, 24], a7: [64, 24], a8: [42, 14], a9: [58, 14], a10: [50, 6] }, [
  ['10 pressar, 8 + målvakt håller bollen', {}, 'g1'],
  ['Utspel till b2 – signalen för press', { a1: [36, 44], a2: [44, 42], a5: [38, 32], a3: [52, 38] }, 'b2'],
  ['Kort och smalt: alla kliver samtidigt', { a6: [48, 32], a7: [58, 30], a4: [62, 38], a8: [44, 22], a9: [54, 22] }, 'b2'],
  ['b2 till b5 – a5 stänger', { a5: [36, 38] }, 'b5'],
  ['a5 och a1 vinner bollen', { a5: [35, 40], a1: [34, 42] }, 'a5'],
  ['Reaktion: direkt mot mål', { a5: [44, 52], a2: [50, 48] }, 'a2'],
  ['Avslut', {}, [47, 61]],
]);
_AN('i05', _sq(20, 10, 80, 54), { j1: [20, 32], j2: [80, 32], j3: [50, 10], j4: [50, 54], j5: [35, 54], a1: [35, 22], a2: [65, 22], a3: [50, 32], a4: [35, 42], a5: [65, 42], b1: [42, 28], b2: [58, 28], b3: [42, 38], b4: [58, 38], b5: [50, 20] }, [
  ['5 mot 5 + 5 jokrar runt ytan', {}, 'j1'],
  ['Joker till a1', { b1: [38, 24] }, 'a1'],
  ['Pendel: a3 sjunker och blir fri', { a3: [50, 36], b5: [50, 26] }, 'a1'],
  ['a1 till a3', {}, 'a3'],
  ['a3 hittar a5 mellan linjerna', { a5: [62, 38], b4: [56, 40] }, 'a5'],
  ['a5 till jokern: passningsserien fortsätter', {}, 'j2'],
]);
_AN('i06', [_G(50, 62), _G(50, 2), _L(0, 32, 100, 32)], { g1: [50, 59], a1: [30, 52], a2: [44, 54], a3: [56, 54], a4: [70, 52], a5: [40, 42], a6: [60, 42], b1: [22, 44], b2: [36, 46], b3: [50, 46], b4: [64, 46], b5: [78, 44], b6: [40, 36], b7: [60, 36], b8: [50, 40], a7: [30, 22], a8: [44, 20], a9: [56, 20], a10: [70, 22], b9: [44, 12], b10: [56, 12], g2: [50, 5] }, [
  ['6 + målvakt försvarar mot 8, fyra väntar framme', {}, 'b3'],
  ['b3 till b4', { a6: [62, 44] }, 'b4'],
  ['a6 och a3 vinner bollen', { a6: [64, 45], a3: [60, 50] }, 'a6'],
  ['Direkt framåt till de fyra', { a9: [58, 24] }, 'a9'],
  ['4 mot 2: a9 till a10', { a10: [72, 14], b10: [64, 12] }, 'a10'],
  ['a10 lägger in till a8', { a8: [48, 8], b9: [46, 10] }, 'a8'],
  ['Mål', { g2: [52, 5] }, [52, 3]],
]);
_AN('i07', [_G(50, 2), _Z(30, 1, 40, 16)], { g1: [50, 5], a1: [30, 34], a2: [44, 32], a3: [56, 32], a4: [70, 34], b1: [32, 22], b2: [44, 20], b3: [56, 20], b4: [68, 22], j1: [40, 46], j2: [60, 46] }, [
  ['Backlinje mot anfallare, två jokrar', {}, 'j1'],
  ['Joker till a2', { b2: [44, 26] }, 'a2'],
  ['a2 tillbaka till jokern', {}, 'j2'],
  ['a3 löper mellan backarna', { a3: [52, 12], b3: [56, 14] }, 'j2'],
  ['Passningen in bakom linjen', {}, 'a3'],
  ['Avslut', { g1: [48, 5] }, [46, 3]],
]);

/* ---------- Fler övningar: Soccer Coach Weekly och FIFA Training Centre ---------- */
Object.assign(SOURCES, {
  scw_ov: { org: 'Soccer Coach Weekly', title: 'Exploiting overloads', url: 'https://soccercoachweekly.net/drills-and-games/drills/exploiting-overloads-practice-1' },
  scw_bu: { org: 'Soccer Coach Weekly', title: 'Build up into attack', url: 'https://soccercoachweekly.net/drills-and-games/drills/build-up-into-attack' },
  scw_ro: { org: 'Soccer Coach Weekly', title: 'Rondo rondo rondo', url: 'https://soccercoachweekly.net/drills-and-games/warm-ups/rondo-rondo-rondo?Preview=1' },
  fifa_cp: { org: 'FIFA Training Centre', title: 'Session plan: counter-press', url: 'https://www.fifatrainingcentre.com/media/native/test/FIFA_Session_Plan_Pochert-counter-press.pdf' },
});
BANK.push(
  { id: 's01', name: 'Utnyttja överläget via kantneutral', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Överlägsenhet (t.ex. 3 mot 2)', min: 13, max: 17, ages: '11+', level: 'B', orig: 'Två lag om fem plus tre neutrala, plan i fyra delar med mål i båda ändar, 3 mot 2 i varje halva', org: 'En neutral rör sig fritt i mitten, två neutrala står på kanterna. Spelet startar alltid från målvakten.', rules: 'Laget tar sig framåt genom att driva över mittlinjen eller passa till kantneutralen i motsatt korridor, som direkt spelar vidare och skapar 3 mot 2. Mål inom 7 sekunder efter att laget kommit in i anfallshalvan ger 3 poäng.', points: ['Se överläget och spela snabbt innan försvaret hinner tillbaka', 'Kantneutralen spelar direkt', 'Avsluta inom sju sekunder'], src: 'scw_ov' },
  { id: 's02', name: 'Uppbyggnad genom tre zoner med extra mittfältare', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Spelövning med riktning', min: 15, max: 18, ages: '12+', level: 'B', orig: 'Ca 73 x 18 m i tre zoner (18, 37, 18 m), mål i båda ändar, 2 mot 2 i ytterzonerna och 3 mot 3 + neutral i mitten', org: 'Tränaren spelar till en målvakt som spelar ut till backarna. En mittfältare faller ner och skapar 3 mot 2, och går sedan tillbaka till mitten där den neutrala ger 4 mot 3.', rules: 'I sista zonen väljer tränaren 1 mot 1, 2 mot 2 eller att en mittfältare följer med för 3 mot 2.', points: ['Hitta den extra spelaren för att bryta linjer', 'Passningens tyngd och riktning', 'Mittfältaren faller ner i rätt tid'], src: 'scw_bu' },
  { id: 's03', name: 'Tre rondos med reaktionslek', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo', min: 12, max: 18, ages: '7+', level: 'C', orig: 'Tre rondos 4 mot 2 med en kon i mitten mellan dem', org: 'Varje rondo spelar vanligt bollinnehav. En kon står mitt emellan de tre rutorna.', rules: 'Ropar tränaren "försvarare" springer alla försvararpar till konen, först dit vinner. Ropar tränaren en siffra eller bokstav formar varje grupp den med kroppen.', points: ['Samarbete och kommunikation', 'Snabb reaktion på signalen', 'Byt roller när bollen vinns'], src: 'scw_ro' },
  { id: 'f01', name: '3 mot 1 med jagare som kommer in', phase: 'Försvar', stage: 'Återerövring', type: 'Rondo', min: 7, max: 14, ages: '10+', level: 'B', orig: 'Två rutor på 5 x 5 m med tre spelare i varje, kö bakom en kon 3 m från rutan', org: 'Tränaren spelar in en boll i en ruta. Först i kön sprintar in och pressar.', rules: 'Max två touch. När bollen vinns eller går ut sprintar pressaren ut och klappar nästa i kön. Byt roller efter fyra brytningar.', points: ['Pressa bollhållaren direkt', 'Läs passningen så att de inte hinner med andra touchen', 'Pressa mot den svaga foten'], harder: 'Bara ett touch', src: 'fifa_cp' },
  { id: 'f02', name: '4 mot 4 + 2 i fyra zoner', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Positionsspel', min: 12, max: 16, ages: '13+', level: 'B', orig: 'Tre lag om fyra plus två jokrar i en ruta på 20 x 20 m delad i fyra zoner', org: 'Två lag och jokrarna spelar i en zon. Tredje laget väntar utanför.', rules: 'Laget med boll har två touch och 6 mot 4 med jokrarna. Vid bollförlust flyttar spelet till en angränsande zon, men vinner laget tillbaka bollen direkt stannar spelet kvar. Tio passningar ger 1 poäng.', points: ['Pressa direkt efter bollförlust', 'Närmaste spelare sätter tonen för pressen', 'Ha en restförsvarsform som stänger passningsvägar'], src: 'fifa_cp' },
  { id: 'f03', name: '7 mot 7 med kontrapress och två mål', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Matchlikt spel', min: 16, max: 18, ages: '14+', level: 'A', orig: 'Halvplan, ett stort mål i ena änden och två stora mål i andra, konlinje 15 m från de två målen', org: 'Orange bygger upp från sin målvakt och anfaller de två målen. Blått försvarar och kontrar mot det ensamma målet.', rules: 'Orange får bara avsluta efter konlinjen. Vinner blått bollen kontrar de direkt. Vinner orange tillbaka bollen snabbt får de ett nytt anfall.', points: ['Bra avstånd mellan spelarna för att reagera vid omställning', 'Pressa direkt efter bollförlust', 'Går det inte: stäng passningsvägar och skydda mitten'], src: 'fifa_cp' },
);
_AN('s01', [_G(50, 2), _G(50, 62), _L(0, 32, 100, 32), _L(33, 1, 33, 63), _L(67, 1, 67, 63)], { g1: [50, 59], g2: [50, 5], a1: [36, 52], a2: [60, 52], a3: [48, 42], b1: [42, 44], b2: [58, 44], j1: [50, 32], j2: [2, 20], j3: [98, 44], a4: [40, 20], a5: [60, 18], b3: [42, 14], b4: [56, 12], b5: [50, 22] }, [
  ['3 mot 2 i varje halva, tre neutrala', {}, 'g1'],
  ['Målvakten till a1', {}, 'a1'],
  ['a1 slår till kantneutralen i motsatt korridor', { j2: [4, 22] }, 'j2'],
  ['Neutralen spelar direkt till a4: nu 3 mot 2', { a4: [36, 20], b3: [38, 16] }, 'a4'],
  ['a4 till a5', { a5: [62, 14], b4: [58, 12], j2: [16, 14] }, 'a5'],
  ['Mål inom 7 sekunder = 3 poäng', { g2: [54, 5] }, [56, 3]],
]);
_AN('s02', [_G(50, 2), _G(50, 62), _L(20, 14, 80, 14), _L(20, 50, 80, 50), ..._sq(20, 2, 80, 62)], { g1: [50, 59], g2: [50, 5], j9: [10, 32], a1: [40, 56], a2: [60, 56], b1: [42, 53], b2: [58, 53], a3: [36, 38], a4: [50, 30], a5: [64, 38], j1: [50, 42], b3: [40, 34], b4: [56, 34], b5: [50, 22], a6: [42, 8], a7: [58, 8], b6: [44, 10], b7: [56, 10] }, [
  ['Tre zoner, 2 mot 2 ute och 4 mot 3 i mitten', {}, 'j9'],
  ['Tränaren spelar till målvakten', {}, 'g1'],
  ['a3 faller ner: 3 mot 2 i första zonen', { a3: [32, 52] }, 'g1'],
  ['Utspel till a3', {}, 'a3'],
  ['a3 till a1 och tillbaka upp i mitten', { a3: [36, 40] }, 'a1'],
  ['Passning in i mitten till den neutrala', { b3: [46, 40] }, 'j1'],
  ['Neutralen hittar a4 som vänder', { a4: [54, 22], b5: [52, 18] }, 'a4'],
  ['Spelet in i sista zonen: a5 följer med, 3 mot 2', { a5: [64, 12], a6: [40, 6] }, 'a7'],
  ['Avslut', { g2: [53, 5] }, [54, 3]],
]);
_AN('s03', [..._sq(6, 6, 30, 30), ..._sq(70, 6, 94, 30), ..._sq(38, 38, 62, 62), _C(50, 30)], { a1: [18, 6], a2: [30, 18], a3: [18, 30], a4: [6, 18], b1: [16, 16], b2: [21, 20], a5: [82, 6], a6: [94, 18], a7: [82, 30], a8: [70, 18], b3: [80, 16], b4: [85, 20], j1: [50, 38], j2: [62, 50], j3: [50, 62], j4: [38, 50], b5: [48, 48], b6: [53, 52] }, [
  ['Tre rondos 4 mot 2', {}, 'a1'],
  ['Rondo spelar vanligt', { b1: [22, 12] }, 'a2'],
  ['a2 till a3', { b2: [18, 26] }, 'a3'],
  ['Tränaren ropar "försvarare"!', {}, 'a3'],
  ['Alla försvarare springer till konen', { b1: [46, 31], b2: [48, 33], b3: [54, 31], b4: [52, 33], b5: [49, 34], b6: [51, 35] }, 'a3'],
  ['Första paret vid konen vinner en poäng', {}, 'a3'],
]);
_AN('f01', [..._sq(26, 24, 46, 44), ..._sq(54, 24, 74, 44), _C(36, 54), _C(64, 54)], { a1: [30, 26], a2: [44, 30], a3: [34, 42], b1: [36, 56], b2: [36, 60], a4: [58, 26], a5: [72, 30], a6: [62, 42], b3: [64, 56] }, [
  ['3 mot 1: tränaren spelar in, först i kön pressar', {}, 'a1'],
  ['Pressaren sprintar in', { b1: [34, 36] }, 'a1'],
  ['a1 till a2 – två touch', { b1: [40, 32] }, 'a2'],
  ['a2 försöker nå a3 – pressaren bryter', { b1: [38, 38] }, 'b1'],
  ['Brytning! Sprint ut och klappa nästa', { b1: [36, 54], b2: [35, 44] }, 'b1'],
  ['Nästa pressare in mot ny boll', { b2: [36, 36] }, 'a3'],
]);
_AN('f02', [..._sq(20, 2, 80, 62), _L(50, 2, 50, 62), _L(20, 32, 80, 32)], { a1: [26, 8], a2: [44, 8], a3: [26, 26], a4: [44, 26], j1: [35, 4], j2: [35, 30], b1: [32, 14], b2: [38, 20], b3: [30, 20], b4: [40, 14] }, [
  ['6 mot 4 med jokrarna i en zon', {}, 'a1'],
  ['a1 till joker', { b1: [33, 8] }, 'j1'],
  ['Jokern till a4 – b2 bryter', { b2: [42, 24] }, 'b2'],
  ['Bollförlust: spelet ska flytta till nästa zon', { b2: [54, 24], b4: [56, 14] }, 'b2'],
  ['Kontrapress direkt – a4 och a2 jagar', { a4: [52, 22], a2: [52, 12] }, 'b2'],
  ['Vunnen direkt – spelet stannar i zonen', { a4: [53, 23] }, 'a4'],
]);
_AN('f03', [_G(50, 2), _G(25, 62), _G(75, 62), _L(0, 48, 100, 48)], { g1: [50, 5], g2: [25, 60], g3: [75, 60], a1: [30, 14], a2: [50, 12], a3: [70, 14], a4: [36, 28], a5: [64, 28], a6: [50, 38], a7: [50, 50], b1: [36, 20], b2: [64, 20], b3: [50, 26], b4: [30, 36], b5: [70, 36], b6: [42, 44], b7: [58, 44] }, [
  ['Orange bygger upp, blått försvarar', {}, 'g1'],
  ['Målvakten till a3', {}, 'a3'],
  ['a3 till a5', { b2: [66, 24] }, 'a5'],
  ['a5 försöker nå a7 – b7 bryter', { b7: [56, 46] }, 'b7'],
  ['Kontrapress: a6 och a7 jagar direkt', { a6: [56, 44], a7: [60, 50], a5: [60, 38] }, 'b7'],
  ['Orange vinner tillbaka – nytt anfall', { a7: [57, 47] }, 'a7'],
  ['Snabbt avslut mot andra målet', {}, [72, 61]],
]);

/* ---------- Tränarens egna övningar (från Trello-tavlan) ---------- */
STYLES.mine = { label: 'Mina övningar', short: 'Mina övningar', text: 'INSPIRATION – tränarens egna favoritövningar: lekar med reaktion och sprint, enkla passningsmönster med koner och käppar, rondos, presspel och roliga avslutsövningar. Håll organisationen enkel, mycket bollkontakt och lekfull tävling.' };
STYLE_HINT.mine = 'Utgår från dina egna övningar: lekar, passningsmönster, rondos och avslut.';
SOURCES.mine = { org: 'Egen tavla', title: 'Bilder på övningar / övningar att köra', url: 'https://trello.com/b/EXygMcJL/bilder-p%C3%A5-%C3%B6vningar-%C3%B6vningar-att-k%C3%B6ra' };
const _M = (o) => Object.assign({ style: 'mine', src: 'mine', level: 'C', ages: '7+' }, o);
BANK.push(
  _M({ id: 't01', name: 'Svansjage', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Lek med boll', min: 6, max: 20, orig: 'Ruta med koner, alla spelare har en boll och en väst instoppad som svans', org: 'Alla dribblar fritt i rutan med en väst nedstoppad i byxlinningen.', rules: 'Försök ta andras svansar utan att tappa din egen boll. Tar du en svans stoppar du den i fickan. Flest svansar efter 60 sekunder vinner.', points: ['Bollen nära foten', 'Lyft blicken och se var de andra är', 'Skydda bollen och svansen med kroppen'], easier: 'Utan boll', harder: 'Bara vänsterfoten', ages: '6+' }),
  _M({ id: 't02', name: 'Snurra flaskan', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Lek och reaktion', min: 6, max: 12, orig: 'Spelarna står i en ring i mitten, koner i fyra hörn och på sidorna', org: 'Tränaren snurrar en flaska eller boll i mitten av ringen.', rules: 'Den som flaskan pekar på tar bollen och dribblar runt valfri hörnkon och tillbaka. Alla andra sprintar runt närmaste kon. Den som är sist tillbaka får snurra nästa gång.', points: ['Reagera snabbt', 'Kort sväng runt konen', 'Första touchen framåt'], ages: '6+' }),
  _M({ id: 't03', name: 'Bollstaffet + tre i rad', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Lek och stafett', min: 6, max: 16, orig: 'Två lag på led, varsin bricka med 3 × 3 koner', org: 'Lagen står på led. Bollen skickas bakåt i leden över huvudet och mellan benen.', rules: 'När bollen når sista spelaren sprintar den till brickan och lägger en väst på en kon, och springer tillbaka först i leden. Först med tre i rad vinner.', points: ['Samarbete i leden', 'Snabb sprint', 'Tänk innan du lägger västen'] }),
  _M({ id: 't04', name: 'Kull + sprint', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Lek och reaktion', min: 8, max: 20, orig: 'Två lag på led bredvid varandra, röd konlinje till vänster och gul till höger, tränaren i mitten med en röd och en gul markering', org: 'Svart lag hör till den röda linjen och vitt lag till den gula.', rules: 'Tränaren visar en färg. Laget som hör till färgen sprintar hem till sin linje, och det andra laget försöker kulla dem innan de är framme. En poäng per kullad spelare.', points: ['Reagera på signalen', 'Explosiv första meter', 'Vänd snabbt åt rätt håll'], harder: 'Tränaren ropar i stället för att visa, eller med boll vid fötterna' }),
  _M({ id: 't05', name: 'Tappa inte bollen', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Teknik och samarbete', min: 8, max: 20, orig: 'Två grupper i varsin tät ring, en kon längre bort', org: 'Gruppen håller bollen i luften med fötter, lår och huvud.', rules: 'Gruppen ska ta sig fram till konen och tillbaka utan att bollen nuddar marken. Tappar ni den börjar ni om. Först tillbaka vinner.', points: ['Mjuka tillslag', 'Prata med varandra', 'Ta små steg framåt tillsammans'] }),
  _M({ id: 't06', name: 'Doppboll', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Smålagsspel', min: 6, max: 12, orig: 'Plan 20–25 × 10 m med en 2 m bred zon i varje kortände', org: 'Två lag spelar mot varandra, till exempel 4 mot 4.', rules: 'Poäng när en spelare tar emot en passning och stoppar bollen ("doppar") inne i motståndarnas zon. Ingen får stå och vänta i zonen.', points: ['Löp in i zonen i rätt ögonblick', 'Passa framför löpningen', 'Spela till fördel: 2 mot 1 runt bollen'], level: 'C', ages: '8+' }),
  _M({ id: 't07', name: 'Rolig avslutsövning i par', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', min: 8, max: 20, orig: 'Ett mål i mitten med målvakt, ett lag på led på varje sida', org: 'Vitt lag har bollarna och står vid straffområdet bakom målet. Svart lag står på led framför målet.', rules: 'Vit spelare slår en lång boll runt målet till första svarta spelaren, som avslutar direkt eller efter en touch. Byt led efter din aktion. Vilket lag gör flest mål efter 5 minuter?', points: ['Slå bollen med båge och rätt tyngd', 'Avsluta lågt och i hörnen', 'Följ upp returen'], ages: '9+' }),
  _M({ id: 't08', name: 'Huvud, axlar, knä och tå', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Lek och reaktion', min: 4, max: 20, orig: 'Spelarna i par mittemot varandra med en boll på en kon emellan', org: 'Tränaren ropar kroppsdelar som spelarna tar på.', rules: 'När tränaren ropar "boll" ska båda försöka ta bollen först. Den som vinner får en poäng.', points: ['Lyssna noga', 'Snabba fötter', 'Låg tyngdpunkt när du startar'], ages: '6+' }),
  _M({ id: 't09', name: 'Dribbla genom zonerna', phase: 'Anfall', stage: 'Kontring', type: 'Duell (1 mot 1, 2 mot 2)', min: 8, max: 16, orig: 'Tre zoner i rad (blå, grå och grön) och en startruta med bollar', org: 'Röda dribblar ut från startrutan. Blå försvarare står i den blå och den grå zonen.', rules: 'Röda ska dribbla genom alla zoner till den gröna. Försvararna får bara vara i sin zon. Tar sig en röd hela vägen blir det en poäng. Byt roller efter två minuter.', points: ['Hög fart in i ytan', 'Finta och byt riktning förbi försvararen', 'Utnyttja ytan där försvararen inte är'], ages: '8+' }),
  _M({ id: 't10', name: 'Spanska cirkeln', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Positionsspel', min: 14, max: 24, orig: 'Stor ring av koner runt mittcirkeln, spelare runt om, dribblare i ringen och försvarare i mittcirkeln', org: 'Röda dribblar i ringen. Spelarna runt om är väggspelare. Blå försvarare startar i mittcirkeln.', rules: 'Blå kliver ut och försöker vinna bollar. Röda kan spela vägg med en spelare utanför för att ta sig förbi. Vinner blå bollen byter de roll med den röda.', points: ['Se pressen komma', 'Spela väggen tidigt', 'Väggspelaren gör sig spelbar med vinkel'], level: 'B', ages: '10+' }),
  _M({ id: 't11', name: 'Passning i tre: A, B, C och D', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 6, max: 15, orig: 'Grupper om tre på rad: en på varje kant med boll och en i mitten', org: 'Mittspelaren jobbar och ytterspelarna passar. Flera grupper bredvid varandra.', rules: 'A: vänster passar till mitten och får tillbaka. B: samma åt höger. C: mitten tar emot från vänster och spelar långt till höger. D: lång passning tillbaka. Byt mittspelare efter 45 sekunder.', points: ['Öppen kroppsposition mot nästa passning', 'Mottagning med bortre foten', 'Passningen ska ha rätt tyngd'] }),
  _M({ id: 't12', name: 'Rondo i stor cirkel', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo', min: 12, max: 18, orig: '12 spelare runt en stor cirkel och 4 jagare i mitten', org: 'Blå står runt cirkeln, röda jagar inne i den.', rules: 'Blå håller bollen med max två touch. Bryter en röd byter den plats med den som slog passningen. 10 passningar i rad ger en poäng.', points: ['Passa förbi jagarna', 'Var redo innan bollen kommer', 'Jagarna jobbar ihop och stänger'], ages: '8+' }),
  _M({ id: 't13', name: 'Djupledspassningar med båglöpning', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Passningsövning', min: 7, max: 14, orig: 'Spelare vid mittcirkeln, i mitten, på kanterna vid käppar och vid straffområdet', org: 'Spelare 1 startar med boll. Spelare 2 står i mitten och spelare 3 ute på kanten.', rules: 'A: 1 passar till 2 och får tillbaka. B: 1 spelar ut till 3. 2 gör en båglöpning utanför, 3 spelar djupt in i löpningen och 2 slår bollen in i straffområdet. Alla går ett steg vidare.', points: ['Båglöpningen startar när passningen går', 'Djupledspassningen framför löparen', 'Hög fart in mot straffområdet'], level: 'B', ages: '10+' }),
  _M({ id: 't14', name: '4 mot 2 till 6 mot 4: presspel', phase: 'Försvar', stage: 'Återerövring', type: 'Rondo', min: 10, max: 10, orig: 'Kvadrat med 4 gula och 2 röda inne, 4 röda står utanför', org: 'Gula håller bollen inne i kvadraten. Två röda jagar.', rules: 'När röda vinner bollen eller den går ut ur kvadraten blir det 6 röda mot 4 gula som jagar i stället. Byt varje gång bollen byter lag.', points: ['Pressa direkt när bollen vinns eller tappas', 'Gula: ta vinklar och spela snabbt', 'Röda utanför gör planen stor direkt'], level: 'B', ages: '10+' }),
  _M({ id: 't15', name: 'Kvadrat med 2 jagare och 1 joker', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo', min: 6, max: 6, orig: 'Kvadrat med koner, 3 röda på sidorna, 1 joker och 2 jagare i mitten', org: 'Röda passar runt kvadraten, jokern i mitten spelar med det laget som har boll.', rules: 'Röda och jokern håller bollen mot de två jagarna. Fem passningar ger en poäng. Den som tappar bollen byter med jagaren som bröt.', points: ['Använd jokern för att spela igenom', 'Rör dig längs linjen för en ny vinkel', 'Max två touch'], ages: '9+' }),
  _M({ id: 't16', name: 'Passningsvariant med fem stationer', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 10, max: 15, orig: 'Fem stationer med käppar, två spelare vid varje', org: 'Bollen går 1, 2, 3, 4, 2, 5 och tillbaka till 1. Spelaren följer sin passning till nästa station.', rules: 'A: 1 till 2. B: 2 till 3. C: 3 långt till 4. D: 4 till 2. E: 2 till 5. F: 5 långt till 1. Ny boll startar när förra är vid 3.', points: ['Rör dig runt käppen innan mottagning', 'Ta emot med bortre foten', 'Spring efter din passning'], level: 'B', ages: '10+' }),
  _M({ id: 't17', name: 'Passningsspel i romb', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 8, max: 16, orig: 'Fyra käppar i en romb med spelare vid varje station', org: 'Spelaren kliver fram till käppen för att ta emot och spelar vidare till nästa station.', rules: 'Bollen går nedifrån till vänster, vidare upp, ner till höger och tillbaka. Följ din passning. Byt håll efter två minuter.', points: ['Kliv fram mot bollen', 'Öppen kroppsposition', 'Passa på rätt fot'] }),
  _M({ id: 't18', name: 'Y-passning dubbel med avslut', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Passningsövning', min: 12, max: 18, orig: 'Två Y-formationer med käppar på varsin planhalva, ett mål med målvakt i varje ände', org: 'Bollen går från mitten upp till en spelare som lägger av, ut på en kant och in till anfallaren som avslutar.', rules: 'Följ passningen till nästa station. Samma mönster åt båda hållen samtidigt. Vilket lag gör flest mål?', points: ['Lägg av med rätt tyngd', 'Anfallaren tajmar sin löpning', 'Avsluta på första eller andra touchen'], level: 'B', ages: '10+' }),
  _M({ id: 't19', name: 'Kort och lång passning', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 12, max: 24, orig: 'Åtta stationer (A–H) i en ring, två spelare vid varje', org: 'Varannan passning är kort till grannstationen och varannan lång tvärs över.', rules: 'A kort till B, B lång till C, C kort till D, D lång till G och så vidare. Följ din passning. Flera bollar samtidigt när det flyter.', points: ['Lång passning: lås fotleden och träffa mitt på bollen', 'Kort passning: insida och hård', 'Lyft blicken innan du passar'], level: 'B', ages: '11+' }),
  _M({ id: 't20', name: 'Bollinnehav 3 mot 1', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo', min: 8, max: 8, orig: 'Två rutor bredvid varandra, 3 mot 1 i varje', org: 'Vita har tre i vänster ruta med en röd jagare. Röda har tre i höger ruta med en vit jagare.', rules: 'Fem passningar ger en poäng, och då slås bollen långt över till andra rutan som startar sitt 3 mot 1. Vinner jagaren bollen byter den plats med den som tappade.', points: ['Triangel: alltid två passningsvägar', 'Rör dig när bollen rör sig', 'Jagaren styr åt ena hållet'] }),
);

_AN('t01', [..._sq(12, 6, 88, 58), _C(50, 6), _C(50, 58), _C(12, 32), _C(88, 32)], { a1: [26, 18], a2: [40, 16], a3: [64, 18], a4: [50, 30], a5: [72, 32], a6: [36, 42], a7: [24, 48], a8: [58, 46], a9: [74, 48] }, [
  ['Alla dribblar med en svans i byxlinningen', {}, 'a4'],
  ['Alla rör sig i rutan', { a1: [30, 24], a2: [46, 20], a3: [58, 24], a5: [66, 36], a6: [40, 38], a7: [30, 44], a8: [54, 42], a9: [70, 44] }, 'a4'],
  ['a4 dribblar fram mot a6', { a4: [44, 34], a6: [42, 40] }, 'a4'],
  ['a4 rycker svansen från a6', { a4: [42, 37] }, 'a4'],
  ['a6 skyddar bollen och jagar vidare', { a6: [52, 46], a8: [60, 40], a4: [36, 30] }, 'a4'],
  ['Flest svansar efter 60 sekunder vinner', { a1: [24, 20], a3: [66, 20], a7: [22, 50] }, 'a4'],
]);
_AN('t02', [..._sq(18, 6, 82, 58), _C(68, 30), _C(68, 42)], { a1: [44, 26], a2: [52, 24], a3: [58, 30], a4: [57, 38], a5: [50, 42], a6: [42, 38], a7: [40, 31], j1: [50, 33, 'T'] }, [
  ['Spelarna i en ring, tränaren snurrar flaskan', {}, 'j1'],
  ['Flaskan pekar på a3!', {}, 'j1'],
  ['a3 tar bollen och dribblar mot hörnkonen', { a3: [72, 18] }, 'a3'],
  ['Alla andra sprintar runt närmaste kon', { a1: [22, 10], a2: [50, 8], a6: [22, 54], a5: [50, 56], a4: [70, 44], a7: [20, 32] }, 'a3'],
  ['a3 rundar konen och dribblar tillbaka', { a3: [80, 8] }, 'a3'],
  ['Alla tillbaka i ringen – sist in snurrar', { a3: [58, 30], a1: [44, 26], a2: [52, 24], a6: [42, 38], a5: [50, 42], a4: [57, 38], a7: [40, 31] }, 'a3'],
]);
_AN('t03', [_C(24, 44), _C(30, 44), _C(36, 44), _C(24, 50), _C(30, 50), _C(36, 50), _C(24, 56), _C(30, 56), _C(36, 56), _C(64, 44), _C(70, 44), _C(76, 44), _C(64, 50), _C(70, 50), _C(76, 50), _C(64, 56), _C(70, 56), _C(76, 56), _C(30, 12), _C(70, 12)], { a1: [26, 8], a2: [26, 14], a3: [26, 20], a4: [26, 26], b1: [66, 8], b2: [66, 14], b3: [66, 20], b4: [66, 26] }, [
  ['Två lag på led, varsin bricka 3 × 3', {}, 'a1'],
  ['Bollen bakåt över huvudet', {}, 'a2'],
  ['…och mellan benen', { b1: [66, 8] }, 'a3'],
  ['Sista spelaren får bollen', {}, 'a4'],
  ['a4 sprintar till brickan och lägger en väst', { a4: [30, 50] }, 'a4'],
  ['Tillbaka först i leden – nästa omgång', { a4: [30, 4] }, 'a4'],
  ['Först med tre i rad vinner', { b4: [70, 44] }, 'b4'],
]);
_AN('t04', [_G(50, 2), _C(14, 18), _C(14, 26), _C(14, 34), _C(14, 42), _C(14, 50), _C(86, 18), _C(86, 26), _C(86, 34), _C(86, 42), _C(86, 50)], { j1: [50, 14, 'T'], b1: [40, 20], b2: [40, 28], b3: [40, 36], b4: [40, 44], b5: [40, 52], a1: [60, 20], a2: [60, 28], a3: [60, 36], a4: [60, 44], a5: [60, 52] }, [
  ['Blått lag hör till vänster linje, orange till höger', {}, 'j1'],
  ['Tränaren visar vänster färg!', {}, 'j1'],
  ['Blått sprintar hem – orange jagar', { b1: [28, 20], b2: [28, 28], b3: [28, 36], b4: [28, 44], b5: [28, 52], a1: [44, 22], a2: [44, 30], a3: [44, 38], a4: [44, 46], a5: [44, 52] }, 'j1'],
  ['a3 kullar b3 innan linjen', { b1: [16, 20], b2: [16, 28], b3: [22, 36], b4: [16, 44], b5: [16, 52], a1: [26, 22], a2: [24, 30], a3: [24, 37], a4: [26, 46], a5: [26, 52] }, 'j1'],
  ['En poäng – tillbaka till mitten', { b1: [40, 20], b2: [40, 28], b3: [40, 36], b4: [40, 44], b5: [40, 52], a1: [60, 20], a2: [60, 28], a3: [60, 36], a4: [60, 44], a5: [60, 52] }, 'j1'],
]);
_AN('t05', [_C(70, 16), _C(72, 46)], { a1: [14, 12], a2: [20, 10], a3: [24, 16], a4: [20, 22], a5: [14, 20], b1: [12, 42], b2: [18, 40], b3: [22, 46], b4: [18, 52], b5: [12, 50] }, [
  ['Två grupper håller bollen i luften', {}, 'a2'],
  ['Touch till nästa – bollen får inte nudda marken', {}, 'a4'],
  ['Gruppen flyttar sig mot konen', { a1: [32, 12], a2: [38, 10], a3: [42, 16], a4: [38, 22], a5: [32, 20], b1: [26, 42], b2: [32, 40], b3: [36, 46], b4: [32, 52], b5: [26, 50] }, 'a1'],
  ['Huvudet, låret, foten', { a1: [48, 12], a2: [54, 10], a3: [58, 16], a4: [54, 22], a5: [48, 20], b1: [38, 42], b2: [44, 40], b3: [48, 46], b4: [44, 52], b5: [38, 50] }, 'a3'],
  ['Blått tappade – tillbaka och börja om', { b1: [12, 42], b2: [18, 40], b3: [22, 46], b4: [18, 52], b5: [12, 50] }, 'a5'],
  ['Orange runt konen och hem', { a1: [62, 12], a2: [68, 8], a3: [72, 14], a4: [68, 22], a5: [62, 20] }, 'a2'],
]);
_AN('t06', [..._sq(10, 12, 90, 52), _L(18, 12, 18, 52), _L(82, 12, 82, 52), _Z(10, 12, 8, 40), _Z(82, 12, 8, 40)], { a1: [30, 24], a2: [34, 42], a3: [48, 30], a4: [60, 20], b1: [36, 30], b2: [52, 40], b3: [64, 28], b4: [70, 44] }, [
  ['4 mot 4 – poäng när bollen stoppas i zonen', {}, 'a1'],
  ['a1 till a3', { b1: [42, 28] }, 'a3'],
  ['a3 vänder och hittar a4', { a4: [68, 18], b3: [66, 22] }, 'a4'],
  ['a2 löper mot zonen bakom försvaret', { a2: [74, 38], b4: [76, 40], b2: [64, 38] }, 'a4'],
  ['a4 passar in framför löpningen', { a2: [84, 34] }, 'a2'],
  ['Dopp! a2 stoppar bollen i zonen – poäng', {}, 'a2'],
]);
_AN('t07', [_G(50, 32), _L(30, 6, 30, 24), _L(70, 6, 70, 24), _L(30, 24, 70, 24)], { g1: [50, 35], a1: [46, 14], a2: [52, 10], a3: [58, 8], a4: [64, 8], b1: [44, 50], b2: [48, 54], b3: [53, 57], b4: [58, 59] }, [
  ['Vitt (orange) har bollarna, blått står framför målet', {}, 'a1'],
  ['a1 slår en lång boll runt målet', {}, [30, 36]],
  ['Bollen landar framför b1', { b1: [42, 46] }, 'b1'],
  ['b1 avslutar direkt', { g1: [46, 35] }, [44, 33]],
  ['Mål! Spelarna byter led', { a1: [58, 59], b1: [64, 8], a2: [46, 14], b2: [44, 50] }, 'a2'],
]);
_AN('t08', [_C(50, 14), _C(50, 26), _C(50, 38), _C(50, 50)], { a1: [36, 14], a2: [36, 26], a3: [36, 38], a4: [36, 50], b1: [64, 14], b2: [64, 26], b3: [64, 38], b4: [64, 50], j1: [50, 60, 'T'] }, [
  ['Par mittemot varandra, en boll på konen emellan', {}, [50, 26]],
  ['"Huvud!" – alla tar på huvudet', {}, [50, 26]],
  ['"Knä!" – alla tar på knäna', {}, [50, 26]],
  ['"Boll!" – båda försöker ta bollen först', { a2: [45, 26], b2: [55, 26], a1: [45, 14], b1: [55, 14], a3: [45, 38], b3: [55, 38], a4: [45, 50], b4: [55, 50] }, [50, 26]],
  ['a2 hinner först – en poäng', { a2: [48, 26] }, 'a2'],
  ['Tillbaka till startläget', { a2: [36, 26], a1: [36, 14], b1: [64, 14], b2: [64, 26], a3: [36, 38], b3: [64, 38], a4: [36, 50], b4: [64, 50] }, [50, 26]],
]);
_AN('t09', [_Z(8, 10, 26, 44), _Z(34, 10, 26, 44), _Z(60, 10, 26, 44), _Z(86, 22, 12, 20), _L(34, 10, 34, 54), _L(60, 10, 60, 54)], { a1: [90, 26], a2: [90, 32], a3: [90, 38], b1: [68, 22], b2: [72, 40], b3: [46, 30], b4: [52, 44] }, [
  ['Röda (orange) startar i rutan, blå försvarar zonerna', {}, 'a2'],
  ['a2 dribblar in i den första zonen', { a2: [78, 32], b1: [72, 28], b2: [74, 36] }, 'a2'],
  ['Finta och fart förbi b1', { a2: [64, 22], b1: [70, 26] }, 'a2'],
  ['In i den grå zonen – b3 stänger', { a2: [52, 20], b3: [50, 24], b4: [52, 36] }, 'a2'],
  ['Riktningsbyte förbi b3', { a2: [40, 34], b3: [48, 26] }, 'a2'],
  ['Hela vägen till grön zon – poäng!', { a2: [20, 34], a1: [80, 26] }, 'a2'],
]);
_AN('t10', [_C(20, 18), _C(32, 8), _C(50, 6), _C(68, 8), _C(80, 18), _C(84, 32), _C(80, 46), _C(68, 56), _C(50, 58), _C(32, 56), _C(20, 46), _C(16, 32), _Z(40, 24, 20, 16)], { j1: [10, 22], j2: [26, 4], j3: [74, 4], j4: [90, 22], j5: [90, 44], j6: [74, 60], j7: [26, 60], j8: [10, 44], a1: [28, 20], a2: [70, 18], a3: [72, 44], a4: [28, 44], b1: [44, 28], b2: [56, 28], b3: [50, 36] }, [
  ['Röda (orange) dribblar i ringen, blå i mitten', {}, 'a1'],
  ['Alla dribblar runt i ringen', { a1: [36, 14], a2: [76, 26], a3: [62, 50], a4: [24, 36] }, 'a1'],
  ['b1 kliver ut och pressar a1', { b1: [38, 18] }, 'a1'],
  ['a1 spelar vägg med väggspelaren j2', { a1: [40, 12] }, 'j2'],
  ['Tillbaka förbi pressen', { a1: [52, 12], j2: [28, 6] }, 'a1'],
  ['b1 går tillbaka in i mitten', { b1: [44, 28], a1: [62, 14] }, 'a1'],
]);
_AN('t11', [_C(12, 18), _C(88, 18), _C(12, 46), _C(88, 46)], { a1: [10, 18], a2: [50, 18], a3: [90, 18], b1: [10, 46], b2: [50, 46], b3: [90, 46] }, [
  ['Grupper om tre, mitten jobbar', {}, 'a1'],
  ['A: vänster till mitten', { a2: [46, 18] }, 'a2'],
  ['…och tillbaka', {}, 'a1'],
  ['B: mitten vänder mot höger', { a2: [54, 18] }, 'a3'],
  ['…och tillbaka', {}, 'a2'],
  ['C: mitten tar emot från vänster…', { a2: [50, 18] }, 'a3'],
  ['D: lång passning tillbaka till vänster', {}, 'a1'],
]);
_AN('t12', [], { a1: [50, 6], a2: [66, 8], a3: [80, 16], a4: [86, 30], a5: [82, 44], a6: [70, 54], a7: [50, 58], a8: [30, 54], a9: [18, 44], a10: [14, 30], a11: [20, 16], a12: [34, 8], b1: [40, 22], b2: [54, 30], b3: [64, 24], b4: [40, 42] }, [
  ['12 runt cirkeln, 4 jagare i mitten', {}, 'a1'],
  ['a1 till a3', { b3: [70, 18] }, 'a3'],
  ['a3 hittar a6 genom jagarna', { b2: [60, 38], b3: [74, 26] }, 'a6'],
  ['a6 till a9', { b4: [32, 46], b2: [50, 42] }, 'a9'],
  ['a9 försöker nå a11 – b1 bryter', { b1: [24, 22] }, 'b1'],
  ['Byte: a9 in och jagar, b1 ut i cirkeln', { b1: [18, 44], a9: [36, 30] }, 'a11'],
]);
_AN('t13', [_G(50, 2), _L(30, 2, 30, 18), _L(70, 2, 70, 18), _L(30, 18, 70, 18), _C(24, 30), _C(24, 36), _C(76, 30), _C(76, 36)], { a1: [50, 56], a2: [50, 36], a3: [86, 32], a4: [14, 32], a5: [50, 10] }, [
  ['Spelare 1 med boll, 2 i mitten, 3 på kanten', {}, 'a1'],
  ['A: 1 passar till 2', { a2: [50, 40] }, 'a2'],
  ['…och får tillbaka', {}, 'a1'],
  ['B: 1 spelar ut till 3 – 2 startar båglöpningen', { a2: [62, 50] }, 'a3'],
  ['2 springer utanför i en båge', { a2: [78, 44] }, 'a3'],
  ['3 spelar djupt in i löpningen', { a2: [84, 24], a3: [78, 30] }, 'a2'],
  ['2 slår in bollen i straffområdet', { a5: [56, 12] }, 'a5'],
  ['Avslut – alla går ett steg vidare', {}, [54, 3]],
]);
_AN('t14', [..._sq(30, 14, 70, 50), _C(14, 6), _C(86, 6), _C(14, 58), _C(86, 58)], { a1: [38, 22], a2: [62, 22], a3: [38, 42], a4: [62, 42], b1: [48, 28], b2: [52, 38], b3: [20, 32], b4: [80, 32], b5: [50, 8], b6: [50, 56] }, [
  ['4 gula (orange) mot 2 röda (blå) i kvadraten', {}, 'a1'],
  ['a1 till a2', { b1: [56, 24] }, 'a2'],
  ['a2 till a4', { b2: [60, 38] }, 'a4'],
  ['a4 försöker nå a3 – b2 bryter', { b2: [52, 42] }, 'b2'],
  ['Byte! 6 röda mot 4 gula som jagar', { b3: [32, 32], b4: [68, 32], b5: [50, 16], b6: [50, 48], b1: [40, 22], a1: [44, 30], a3: [46, 40], a2: [56, 30], a4: [58, 40] }, 'b2'],
  ['Röda håller bollen – nu pressar gula', { b2: [48, 44] }, 'b4'],
]);
_AN('t15', [..._sq(22, 8, 78, 56)], { a1: [26, 12], a2: [74, 32], a3: [48, 54], j1: [50, 30], b1: [46, 24], b2: [58, 38] }, [
  ['3 röda (orange) + joker mot 2 jagare', {}, 'a2'],
  ['a2 till a3', { b2: [52, 46] }, 'a3'],
  ['a3 hittar jokern genom jagarna', { j1: [44, 34], b1: [40, 28] }, 'j1'],
  ['Jokern till a1', { a1: [26, 18], b1: [32, 20] }, 'a1'],
  ['a1 flyttar längs linjen och spelar a2', { a1: [24, 24], a2: [74, 26] }, 'a2'],
  ['Fem passningar – poäng!', {}, 'a2'],
]);
_AN('t16', [_C(84, 44), _C(46, 30), _C(18, 44), _C(78, 10), _C(26, 10)], { a1: [86, 46], a2: [48, 32], a3: [16, 46], a4: [80, 8], a5: [24, 8], b1: [90, 50], b2: [44, 28], b3: [12, 50], b4: [86, 6], b5: [20, 6] }, [
  ['Fem stationer med käppar, två vid varje', {}, 'a1'],
  ['A: 1 till 2 – 1 följer passningen', { a2: [50, 34], a1: [52, 36] }, 'a2'],
  ['B: 2 till 3', { a2: [22, 46] }, 'a3'],
  ['C: 3 långt till 4', { a3: [74, 10], a4: [76, 12] }, 'a4'],
  ['D: 4 tillbaka in till 2', { b2: [46, 32], a4: [48, 30] }, 'b2'],
  ['E: 2 till 5', { b2: [24, 12], a5: [26, 12] }, 'a5'],
  ['F: 5 långt till 1 – nytt varv', { a5: [82, 46], b1: [86, 46] }, 'b1'],
]);
_AN('t17', [_G(50, 2), _C(50, 18), _C(30, 32), _C(70, 32), _C(50, 46)], { a1: [50, 12], a2: [14, 32], a3: [86, 32], a4: [50, 56], b1: [46, 10], b2: [10, 32], b3: [90, 32], b4: [54, 58] }, [
  ['Fyra stationer runt käpparna', {}, 'a4'],
  ['a4 kliver fram, a2 rör sig mot sin käpp', { a4: [50, 50], a2: [26, 32] }, 'a4'],
  ['Passning till a2', {}, 'a2'],
  ['a2 spelar upp till a1', { a1: [50, 20], a4: [26, 30] }, 'a1'],
  ['a1 till a3 som kliver in', { a3: [74, 32], a2: [50, 16] }, 'a3'],
  ['a3 tillbaka ner – alla följer sin passning', { b4: [50, 50], a1: [74, 34], a3: [50, 48] }, 'b4'],
]);
_AN('t18', [_G(50, 2), _G(50, 62), _C(50, 40), _C(30, 26), _C(70, 26), _C(50, 14)], { g1: [50, 5], g2: [50, 59], a1: [50, 52], a2: [50, 42], a3: [26, 26], a4: [74, 26], a5: [50, 18] }, [
  ['Y-mönster: mitten, avläggare, två kanter och anfallare', {}, 'a1'],
  ['a1 spelar upp till a2', {}, 'a2'],
  ['a2 lägger av tillbaka till a1', { a2: [50, 38] }, 'a1'],
  ['a1 spelar ut till kanten a3', { a1: [50, 42] }, 'a3'],
  ['a3 till anfallaren som kommer mot bollen', { a5: [44, 20] }, 'a5'],
  ['Avslut! Följ passningen till nästa station', { g1: [48, 5], a3: [44, 18], a5: [50, 10] }, [46, 3]],
]);
_AN('t19', [], { a1: [36, 6, 'A'], a2: [64, 6, 'B'], a3: [86, 22, 'G'], a4: [86, 42, 'H'], a5: [64, 58, 'E'], a6: [36, 58, 'F'], a7: [14, 42, 'C'], a8: [14, 22, 'D'] }, [
  ['Åtta stationer A–H, två vid varje', {}, 'a1'],
  ['A kort till B', {}, 'a2'],
  ['B lång till C', {}, 'a7'],
  ['C kort till D', {}, 'a8'],
  ['D lång till G', {}, 'a3'],
  ['G kort till H', {}, 'a4'],
  ['H lång till F – och så vidare', {}, 'a6'],
]);
_AN('t20', [..._sq(8, 10, 48, 54), ..._sq(52, 10, 92, 54)], { a1: [14, 18], a2: [40, 22], a3: [20, 46], b1: [28, 32], b2: [60, 18], b3: [84, 26], b4: [74, 48], a4: [70, 32] }, [
  ['3 mot 1 i varje ruta', {}, 'a1'],
  ['a1 till a2', { b1: [32, 24] }, 'a2'],
  ['a2 till a3', { b1: [28, 40], a1: [12, 30] }, 'a3'],
  ['a3 till a1 – triangeln flyttar', { b1: [20, 36], a2: [42, 36] }, 'a1'],
  ['Poäng! Lång passning över till röda rutan', {}, 'b3'],
  ['Röda spelar sitt 3 mot 1', { a4: [78, 30], b2: [62, 26] }, 'b4'],
]);

BANK.push(
  _M({ id: 't21', name: 'Rondo 8 mot 2 med överflyttning', phase: 'Försvar', stage: 'Återerövring', type: 'Rondo', min: 16, max: 20, orig: 'Två stora kvadrater med 8 spelare från varje lag', org: 'Tränaren kastar ut en boll till antingen blått eller vitt lag.', rules: 'Får vitt bollen springer 2 blå direkt över och försöker vinna den medan de vita passar runt. Nuddar en blå bollen springer 2 vita snabbt över till den blå kvadraten och försöker vinna tillbaka den. De blå som jagade springer tillbaka till sin kvadrat och blir delaktiga i rondon.', points: ['Snabb reaktion när bollen byter lag', 'Jagarna samarbetar: en pressar, en täcker', 'Inte samma som jagar hela tiden'], easier: 'Två touch', harder: 'En extra jagare, eller mål efter ett visst antal tillslag', level: 'B', ages: '10+' }),
  _M({ id: 't22', name: 'Spelavstånd i speluppbyggnad', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 8, max: 8, orig: '8 spelare, yta 40 × 20 m, bollar och koner', org: 'Två spelare i varje hörn uppe, två centralt och en i varje hörn nere.', rules: 'X1 passar till X2 som gör tillbakaspel till X3. X3 passar till X4 som löper framåt i djupled och passar vidare till X5. Övningen vänder från andra hållet. Variera passningarna och byt de centrala spelarna efter en viss tid.', points: ['Spänn tillslagsfoten genom att vinkla tårna uppåt', 'Tajma löpning och passning i djupled', 'Variera längden på passningarna'], level: 'B', ages: '10+' }),
  _M({ id: 't23', name: 'Passning med väggspel', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 10, max: 24, orig: 'Tre stationer på rad över planen med käppar, spelare på led vid varje start', org: 'Bollen går upp, ut till spelaren vid käppen och tillbaka i ett väggspel, och sedan vidare till nästa station.', rules: 'A: 1 passar till 2. B: 2 passar till 3 vid käppen. C: 3 spelar vägg tillbaka till 2 som har löpt förbi. D: 2 passar vidare till nästa station. E: ny passning upp. Alla följer sin passning.', points: ['Väggspelet på ett tillslag', 'Löp direkt efter passningen', 'Passa i löpriktningen'], level: 'B', ages: '10+' }),
  _M({ id: 't24', name: 'Uppvärmning: passningsspel', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 10, max: 20, orig: 'Två banor, en på varje planhalva, med käppar och spelare på led', org: 'Varje lag kör sin bana. Bollen går fram och tillbaka och vidare runt käpparna.', rules: 'A: passa och få tillbaka. B: passa till spelaren som rör sig runt käppen. C: passning ner. D: lång passning till nästa led. Följ din passning.', points: ['Rör dig runt käppen innan du tar emot', 'Ta emot med bortre foten', 'Fart i passningarna'] }),
  _M({ id: 't25', name: 'Passningsvariant 1 (A–F)', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 8, max: 16, orig: 'Stationer A–F över en hel plan med käppar', org: 'A och C startar på vänster sida, B och D vid käppar, E och F i andra änden.', rules: 'A passar till B. B lägger upp till C som kommer framåt. C slår till D. D lägger tillbaka till A som har löpt fram. A slår långt till E, och A löper till F. Alla går en station vidare.', points: ['Rätt tajming på löpningarna', 'Lägg av med rätt tyngd', 'Lång passning: titta upp innan'], level: 'B', ages: '11+' }),
  _M({ id: 't26', name: 'Ajax uppvärmning', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 8, max: 14, orig: 'Halvplan med dockor (eller koner) och en hög bollar vid start', org: 'Spelarna står vid start med bollarna. Två spelare rör sig mellan dockorna.', rules: 'A: passning till spelaren som kommer fram mellan dockorna (B). C: vidare till nästa mellan dockorna. D: ny spelare kommer fram. E: passning upp till toppen. G: lång passning tillbaka till start. Alla följer sin passning.', points: ['Visa dig mellan dockorna', 'Vänd med första touchen', 'Lång passning med båge tillbaka'], level: 'B', ages: '11+' }),
  _M({ id: 't27', name: 'Passningsövning dubbel 1', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 8, max: 14, orig: 'Dockor centralt, spelare vid mål (1), centralt (2) och på kanterna (3), start vid mittcirkeln', org: 'Spelaren från start passar upp till 2 som rör sig runt dockan.', rules: 'Start passar till 2. 2 vänder och slår ut till 3 på kanten. 3 spelar diagonalt in till 1 vid målet. Alla följer passningen. Kör åt båda hållen.', points: ['Rör dig runt dockan innan mottagning', 'Öppen kroppsposition', 'Diagonalen med rätt tyngd'], level: 'B', ages: '11+' }),
  _M({ id: 't28', name: 'Passningsövning dubbel 2', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', min: 8, max: 14, orig: 'Dockor vid straffområdet och mittcirkeln, spelare runt om', org: 'Spelarna står vid koner runt straffområdet. En startar nere vid mittcirkeln.', rules: 'Vänster spelare passar kort upp. Mottagaren slår diagonalt ner i löpningen från spelaren som bågar runt dockan. Bollen går vidare till höger och in mellan dockorna. Följ din passning.', points: ['Båglöpning i rätt tid', 'Passa framför löparen', 'Lyft blicken'], level: 'B', ages: '11+' }),
  _M({ id: 't29', name: 'Rondo med rörelse', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo', min: 8, max: 24, orig: 'Flera ringar (cirklar) utspridda, 3 mot 1 i ringarna och några ringar tomma', org: 'Tre spelare och en jagare i varje ring. Tränaren står med bollar vid sidan.', rules: 'Spela 3 mot 1. På signal eller efter fem passningar löper en spelare till en tom ring, får en lång passning och de andra följer efter. Jagaren följer med och pressar i nya ringen.', points: ['Se den tomma ytan', 'Löp när passningen kan komma', 'Passa långt och följ med direkt'], ages: '9+' }),
);
_AN('t21', [..._sq(28, 3, 72, 25), ..._sq(28, 39, 72, 61)], { a1: [32, 6], a2: [50, 5], a3: [68, 6], a4: [70, 14], a5: [68, 22], a6: [50, 23], a7: [32, 22], a8: [30, 14], b1: [32, 42], b2: [50, 41], b3: [68, 42], b4: [70, 50], b5: [68, 58], b6: [50, 59], b7: [32, 58], b8: [30, 50], j1: [84, 32, 'T'] }, [
  ['Två kvadrater, 8 i varje lag', {}, 'j1'],
  ['Tränaren kastar ut till vitt (orange)', {}, 'a3'],
  ['2 blå springer direkt över och jagar', { b2: [46, 16], b3: [58, 12] }, 'a3'],
  ['Orange passar runt', { b3: [64, 16] }, 'a5'],
  ['a5 till a7', { b2: [40, 20] }, 'a7'],
  ['b2 nuddar bollen!', { b2: [34, 21] }, 'b2'],
  ['Bollen till blå kvadraten – 2 orange springer över', { a6: [50, 46], a7: [40, 50], b2: [46, 40], b3: [60, 40] }, 'b8'],
  ['Jagarna från blått tillbaka i rondon', { b2: [50, 41], b3: [68, 42], a7: [36, 52] }, 'b8'],
]);
_AN('t22', [_G(50, 2), _G(50, 62), _L(0, 32, 100, 32)], { a1: [18, 8], a2: [14, 6], a3: [50, 22], a4: [82, 8], a5: [86, 6], a6: [50, 38], a7: [16, 50], a8: [84, 50] }, [
  ['8 spelare, 40 × 20 m', {}, 'a1'],
  ['A: X1 passar till X2 i mitten', { a6: [50, 36] }, 'a6'],
  ['B: tillbakaspel till X3', {}, 'a3'],
  ['X4 startar löpningen i djupled', { a4: [82, 26] }, 'a3'],
  ['C: X3 passar framför löpningen', { a4: [82, 40] }, 'a4'],
  ['X4 passar vidare till X5', {}, 'a8'],
  ['Övningen vänder åt andra hållet', { a1: [18, 40], a2: [18, 8] }, 'a8'],
]);
_AN('t23', [_C(28, 40), _C(28, 46), _C(62, 40), _C(62, 46)], { a1: [8, 10], a2: [8, 50], a3: [30, 46], a4: [52, 46], a5: [48, 8], a6: [64, 46] }, [
  ['Tre stationer – bollen startar uppe', {}, 'a1'],
  ['A: 1 passar ner till 2', {}, 'a2'],
  ['B: 2 passar till 3 vid käppen', {}, 'a3'],
  ['2 löper förbi', { a2: [26, 58] }, 'a3'],
  ['C: 3 spelar vägg tillbaka till 2', {}, 'a2'],
  ['D: 2 passar vidare till nästa station', { a3: [40, 52] }, 'a4'],
  ['E: ny passning upp – alla följer passningen', { a2: [48, 46] }, 'a5'],
]);
_AN('t24', [_C(24, 22), _C(24, 30), _C(40, 24), _C(40, 36)], { a1: [10, 30], a2: [22, 30], a3: [24, 12], a4: [22, 56], a5: [46, 30] }, [
  ['Bana med käppar – bollen startar längst bak', {}, 'a1'],
  ['A: passa och få tillbaka', {}, 'a2'],
  ['…tillbaka', {}, 'a1'],
  ['B: passa till spelaren som rör sig runt käppen', { a3: [20, 18] }, 'a3'],
  ['C: passning ner', { a4: [24, 50] }, 'a4'],
  ['D: lång passning till nästa led', { a5: [44, 30] }, 'a5'],
  ['Alla följer sin passning', { a1: [22, 30], a2: [20, 14], a3: [24, 50], a4: [44, 34] }, 'a5'],
]);
_AN('t25', [_G(2, 32), _G(98, 32), _L(50, 2, 50, 62), _C(36, 28), _C(62, 26)], { a1: [14, 46, 'A'], a2: [38, 34, 'B'], a3: [14, 16, 'C'], a4: [60, 30, 'D'], a5: [84, 16, 'E'], a6: [86, 48, 'F'] }, [
  ['Stationer A–F', {}, 'a1'],
  ['A passar till B', {}, 'a2'],
  ['C kommer framåt – B lägger upp', { a3: [34, 18] }, 'a3'],
  ['C slår till D – A löper fram', { a1: [48, 46] }, 'a4'],
  ['D lägger tillbaka till A', { a1: [50, 44] }, 'a1'],
  ['A slår långt till E', { a3: [70, 18] }, 'a5'],
  ['A löper till F – alla en station vidare', { a1: [82, 50], a6: [86, 56] }, 'a5'],
]);
_AN('t26', [_G(2, 32), _L(50, 2, 50, 62), _C(26, 36), _C(32, 36), _C(46, 40), _C(52, 40)], { a1: [10, 56], a2: [28, 50], a3: [48, 50], a4: [56, 52], a5: [34, 14], a6: [14, 58] }, [
  ['Start med bollarna, dockor i mitten', {}, 'a1'],
  ['B: spelaren kommer fram mellan dockorna', { a2: [29, 40] }, 'a1'],
  ['A: passning in', {}, 'a2'],
  ['C: vidare till nästa mellan dockorna', { a3: [49, 42] }, 'a3'],
  ['D: ny spelare kommer fram', { a4: [52, 32] }, 'a3'],
  ['E: passning upp till toppen', {}, 'a5'],
  ['G: lång passning tillbaka till start', { a2: [34, 30] }, 'a6'],
]);
_AN('t27', [_G(50, 2), _L(28, 2, 28, 28), _L(72, 2, 72, 28), _L(28, 28, 72, 28), _C(42, 22), _C(58, 22), _C(44, 42), _C(56, 42), _C(18, 32), _C(82, 32)], { a1: [50, 58], a2: [50, 44], a3: [86, 34], a4: [14, 34], a5: [50, 8], a6: [50, 26] }, [
  ['Start vid mittcirkeln, 2 vid dockorna', {}, 'a1'],
  ['2 rör sig runt dockan', { a2: [40, 46] }, 'a1'],
  ['Passning upp till 2', {}, 'a2'],
  ['2 vänder och slår ut till 3 på kanten', {}, 'a3'],
  ['3 spelar diagonalt in till 1 vid målet', {}, 'a5'],
  ['Alla följer passningen – kör åt andra hållet', { a1: [40, 46], a2: [84, 36], a3: [52, 10] }, 'a5'],
]);
_AN('t28', [_G(50, 2), _L(24, 2, 24, 34), _L(76, 2, 76, 34), _L(24, 34, 76, 34), _C(42, 22), _C(58, 22), _C(46, 52)], { a1: [22, 38], a2: [32, 22], a3: [50, 56], a4: [82, 38], a5: [50, 24] }, [
  ['Spelare runt straffområdet', {}, 'a1'],
  ['Kort passning upp', {}, 'a2'],
  ['3 bågar runt dockan', { a3: [62, 54] }, 'a2'],
  ['Diagonal ner i löpningen', { a3: [70, 46] }, 'a3'],
  ['Vidare till höger', {}, 'a4'],
  ['In mellan dockorna', {}, 'a5'],
  ['Tillbaka till start – alla följer passningen', { a3: [80, 40], a4: [52, 26] }, 'a1'],
]);
_AN('t29', [_Z(40, 22, 20, 20), _Z(72, 22, 20, 20), _Z(40, 0, 20, 18), _Z(8, 22, 20, 20), _Z(40, 46, 20, 18)], { a1: [42, 26], a2: [58, 26], a3: [50, 40], b1: [50, 32], j1: [6, 58, 'T'] }, [
  ['3 mot 1 i ringen, tomma ringar runt om', {}, 'a1'],
  ['a1 till a3', { b1: [48, 36] }, 'a3'],
  ['a3 till a2', { b1: [54, 30] }, 'a2'],
  ['a1 löper till den tomma ringen', { a1: [76, 26] }, 'a2'],
  ['Lång passning in i nya ringen', { a3: [74, 38], a2: [88, 30] }, 'a1'],
  ['Jagaren följer med – nytt 3 mot 1', { b1: [80, 32] }, 'a1'],
]);

/* ---------- Avslutsövningar ---------- */
const _BOX = [_G(50, 2), _L(28, 2, 28, 20), _L(72, 2, 72, 20), _L(28, 20, 72, 20)];
const _A = (o) => _M(Object.assign({ phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', level: 'B', ages: '10+', cat: 'fin' }, o));
BANK.push(
  _A({ id: 't30', name: 'Avslutsträning med försvar', min: 10, max: 14, orig: 'Anfallare runt straffområdet vid koner, 2 försvarare i boxen och en målvakt', org: 'Rosa (orange) står på koner runt straffområdet. Två försvarare startar i boxen och en spelare i mitten startar med bollen.', rules: 'Anfallarna kombinerar runt boxen och försöker skapa ett avslut mot de två försvararna och målvakten. Vinner försvarar bollen spelar de ut till mittspelaren och laget börjar om. Mål = 1 poäng, mål på första touchen = 2.', points: ['Spela snabbt innan försvaret hinner flytta', 'Löp in i boxen när bollen är på kanten', 'Avsluta tidigt när det finns ett läge'], type: 'Matchlikt spel' }),
  _A({ id: 't31', name: 'Avsluta med fel fot', min: 8, max: 18, orig: 'Tre köer vid mittcirkeln, käppar och dockor framför straffområdet', org: 'Varje kö har bollar. Framför straffområdet står dockor och käppar som skapar portar.', rules: 'Spelaren driver bollen genom porten, förbi dockan, och avslutar med sin svaga fot. Mål med svaga foten ger 2 poäng. Kön till vänster avslutar med högerfoten och kön till höger med vänsterfoten.', points: ['Ta upp bollen på rätt fot innan avslutet', 'Stödjefoten bredvid bollen', 'Träffa bollen mitt på med fotens ovansida'], ages: '8+', level: 'C' }),
  _A({ id: 't32', name: 'Avslut efter kombination runt dockor (dubbel)', min: 10, max: 18, orig: 'Två mål i var sin ände, dockor i mitten, samma mönster åt båda hållen', org: 'A startar med boll. B och C står vid dockorna.', rules: 'A passar till B. B lägger av till C som kommer runt dockan. C vänder och avslutar. Samtidigt går samma mönster åt andra hållet. Alla går ett steg vidare.', points: ['Lägg av med rätt tyngd', 'Löp runt dockan i båge', 'Avsluta på första eller andra touchen'] }),
  _A({ id: 't33', name: '3 mot 5 anfallsspel', min: 9, max: 12, orig: 'Halvplan med ett stort mål, anfallare centralt och två kantspelare', org: 'Gult anfaller med tre centralt och två på kanterna. Rött försvarar med fyra plus målvakt.', rules: 'Gult ska göra mål på högst sex passningar. Kantspelarna får inte tacklas när de slår inlägg. Vinner rött bollen ska de spela ut över mittlinjen för en poäng.', points: ['Spela ut till kanten och löp in i boxen', 'Närmsta och bortre stolpen fylls', 'Inlägg innan försvaret hunnit hem'], type: 'Överlägsenhet (t.ex. 3 mot 2)' }),
  _A({ id: 't34', name: 'Överlapp med avslut', min: 12, max: 16, orig: 'Plan 60 × 45 m med två mål och målvakter, spel 6 mot 6', org: 'Två lag spelar på en mindre plan med målvakter.', rules: 'Mål efter ett överlapp på kanten (en spelare löper utanför bollhållaren och får bollen) ger 2 poäng. Övriga mål ger 1 poäng.', points: ['Bollhållaren driver inåt för att skapa ytan', 'Överlappet startar i rätt tid', 'Inlägget snabbt in framför målet'], type: 'Matchlikt spel', ages: '11+' }),
  _A({ id: 't35', name: 'Avslut efter inlägg (A, B, C)', min: 6, max: 14, orig: 'Tre koner (A, B, C) utanför straffområdet, kö till vänster', org: 'A har bollen, B och C står vid sina koner.', rules: 'A passar till B, B passar vidare till C. C driver längs kanten och slår inlägg. A och B löper in i straffområdet, en mot främre och en mot bortre stolpen, och avslutar. Byt plats medsols.', points: ['Löp i båge så att du möter bollen', 'En till främre och en till bortre stolpen', 'C: titta upp innan inlägget'], ages: '9+', level: 'C' }),
  _A({ id: 't36', name: 'Anfallsövning med ytterbackar', min: 10, max: 16, orig: '2 mittbackar, 2 ytterbackar, 2 yttermittfältare, 2 mittfältare och 1 anfallare mot 4 försvarare och målvakt', org: 'En av mittbackarna startar spelet.', rules: 'Mittbacken passar till mittfältaren, som passar vidare till sin lagkamrat. Ytterbackarna springer längs kanterna. Den andra mittfältaren slår en boll på kanten till den löpande ytterbacken, som springer mot hörnflaggan. Yttermittfältaren går först ut och sedan in i mitten av straffområdet, vänsterytter mot bortre stolpen och anfallaren mot främre. Mittfältaren som fick bollen går mot halvmånen för returer, den andra står kvar som ankare. Samma sak på andra sidan.', points: ['Yttermittfältaren ligger brett och startar först när ytterbacken springer med bollen', 'Fyll främre stolpe, bortre stolpe och halvmånen', 'Snacket, tilltal och var kliniska framför mål'], ages: '12+' }),
  _A({ id: 't37', name: 'Everton avslutsövning', min: 8, max: 14, orig: 'Kö vid mittcirkeln, spelare A–D vid koner och käppar framför straffområdet', org: 'A startar från kön med boll. B, C och D står vid sina koner.', rules: 'A passar till B. B lägger till C på vänsterkanten. C spelar tillbaka till A som har löpt fram. A slår ut till D på högerkanten. D slår inlägg medan B och C löper in i straffområdet och avslutar. Alla går en station vidare.', points: ['Tajma löpningarna in i boxen', 'Inlägg in i ytan mellan målvakt och försvar', 'Snabba passningar med få touch'] }),
  _A({ id: 't38', name: 'Man City avslutsövning', min: 6, max: 12, orig: 'Dockor i två rader framför straffområdet, A vid mittcirkeln, B centralt, C till höger och D till vänster', org: 'A startar med boll. Dockorna bildar en mur på var sida.', rules: 'A passar till B. B lägger ut till C. C slår en diagonal passning in mellan dockorna. D gör en båglöpning in i ytan, tar emot och avslutar. Byt station medsols.', points: ['D startar löpningen när C tar emot', 'Diagonalen framför löparen', 'Avsluta på första touchen när det går'], ages: '11+' }),
  _A({ id: 't39', name: 'Bayern avslutsövning', min: 8, max: 14, orig: 'Spelare A och B på varsin kant, C vid straffområdet och D vid mittcirkeln, käppar som portar', org: 'A startar på vänsterkanten med boll.', rules: 'A slår en lång passning till B på högerkanten. B spelar in till C vid straffområdet. C lägger av till A som har löpt fram. A spelar in i B:s löpning bakom försvaret och B avslutar. D spelar nästa boll.', points: ['Lång passning med rätt tyngd', 'Löp diagonalt bakom försvaret', 'Lägg av på ett touch'], ages: '11+' }),
  _A({ id: 't40', name: 'Avslut efter inlägg från båda kanter', min: 10, max: 18, orig: 'Stationer A–D på båda sidor med käppar, ett mål med målvakt och en tränare vid stolpen', org: 'Två banor samtidigt, en från vänster och en från höger. A startar i mitten med boll.', rules: 'A passar till B, B till C på kanten. C driver förbi käppen och slår inlägg. A och B löper in mot främre och bortre stolpen och avslutar. Tränaren spelar in en returboll. Sedan startar banan från andra kanten.', points: ['Fyll främre och bortre stolpen', 'Inlägget hårt och lågt', 'Var redo på returen'], ages: '11+' }),
  _A({ id: 't41', name: 'Tävling 1 mot 1 + avslut', min: 10, max: 16, orig: 'Två lag (vitt och rött) med varsitt passningsmönster, två småmål på kanterna och en ruta framför straffområdet', org: 'Båda lagen kör samma passningsmönster samtidigt på var sin sida. Mönstret slutar med en passning in i rutan.', rules: 'A passar till B, B till C, C ut till kanten. Kanten spelar in mot rutan där en spelare från varje lag möts i 1 mot 1. Först på bollen anfaller mot stora målet, den andra försvarar och kan kontra mot småmålen. Vinnande lag får 1 poäng.', points: ['Snabbt passningsspel ger första bollen', 'I 1 mot 1: fart mot försvararen och avsluta tidigt', 'Försvararen: styr bort från mitten'], type: 'Duell (1 mot 1, 2 mot 2)', ages: '11+' }),
  _A({ id: 't42', name: 'Avslut på djupled', min: 6, max: 12, orig: 'Spelare B vid mittcirkeln, A vid käppen, C vid straffområdet och D ute till vänster', org: 'B startar med boll.', rules: 'B passar till A. A spelar till C som kommer mot bollen. C lägger av till B som har löpt fram. B slår djupledspassningen till D som löper bakom käppen och avslutar. Alla går ett steg vidare.', points: ['D startar löpningen när B tar emot', 'Djupledspassningen framför löparen', 'Avsluta lågt i bortre hörnet'] }),
  _A({ id: 't43', name: 'City avslut – dubbel variant', min: 10, max: 18, orig: 'Två mål med målvakter på samma kortsida, planen delad i två korridorer, dockor, häckar och en tränare på varje sida', org: 'Två banor samtidigt, en mot varje mål. Spelaren vid dockan startar med boll.', rules: 'Spelaren passar till anfallaren som lägger av. Djupledspassning till en löpande spelare som avslutar. Tränaren slår direkt in en andra boll till nästa spelare som avslutar igen. Följ passningen.', points: ['Lägg av med rätt vinkel', 'Avsluta och var direkt redo för andra bollen', 'Hög fart i löpningen'], ages: '12+' }),
  _A({ id: 't44', name: 'Possession och omställning till avslut', min: 16, max: 22, orig: 'Mittzon med 3 mot 3 + 2 och fyra småmål, ändzoner med målvakt och försvarare', org: 'I mittzonen spelas 3 mot 3 med två jokrar. I varje ändzon väntar försvarare framför ett stort mål.', rules: 'Laget med boll håller den i mittzonen. Efter fem passningar får de anfalla in i ändzonen mot försvararna och avsluta. Tappar de bollen kontrar motståndarna mot småmålen.', points: ['Bollinnehav med syfte: leta efter vägen framåt', 'Snabb omställning när bollen vinns', 'Avsluta innan försvaret är på plats'], type: 'Positionsspel', phase: 'Omställning', stage: 'Omställning till anfall', ages: '12+' }),
  _A({ id: 't45', name: '3 mot 2 med kontring till småmål', min: 10, max: 16, orig: 'Zon framför straffområdet med tre korridorer, två småmål vid mittlinjen, köer vid sidan', org: 'Tre anfallare (6, 8, 9) startar med boll. Två försvarare och målvakt försvarar.', rules: 'Anfallarna försöker göra mål i stora målet. Vinner försvararna bollen kontrar de mot de två småmålen. Nästa grupp startar direkt när anfallet är slut.', points: ['Utnyttja överläget: dra en försvarare och spela till den fria', 'Avsluta innan försvaret hinner flytta', 'Försvararna: fördröj och styr ut'], type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '11+' }),
  _A({ id: 't46', name: '6 mot 4 till 6 mot 6', min: 14, max: 18, orig: 'Halvplan med stort mål, tränare med bollar vid mittlinjen, portar vid kanterna', org: 'Vitt anfaller med sex spelare mot fyra försvarare och målvakt. Två gula mittfältare väntar vid mittlinjen.', rules: 'Tränaren spelar in bollen och vitt anfaller 6 mot 4. Efter avslut eller bollvinst spelar tränaren in en ny boll och de två gula mittfältarna kommer in: nu 6 mot 6. Vinner gult bollen ska de dribbla eller spela genom en av portarna.', points: ['Spela snabbt medan överläget finns', 'Fyll boxen med minst tre spelare', 'Gult: kompakt och stäng mitten'], type: 'Matchlikt spel', ages: '12+' }),
);

_AN('t30', [..._BOX, _C(10, 10), _C(90, 10), _C(10, 30), _C(90, 30), _C(30, 42), _C(70, 42)], { g1: [50, 5], a1: [8, 8], a2: [10, 28], a3: [30, 44], a4: [70, 44], a5: [90, 28], a6: [92, 8], b1: [40, 14], b2: [60, 14], b3: [50, 34] }, [
  ['Anfallare runt boxen, 2 försvarare + målvakt', {}, 'b3'],
  ['Mittspelaren startar till a3', {}, 'a3'],
  ['a3 till a2 på kanten', { b1: [36, 16] }, 'a2'],
  ['a2 driver in – a1 löper mot främre stolpen', { a2: [18, 22], a1: [34, 8] }, 'a2'],
  ['Inspel till a4 som kommit in centralt', { a4: [56, 24], b2: [56, 16] }, 'a4'],
  ['Avslut!', { g1: [54, 5] }, [58, 3]],
]);
_AN('t31', [_BOX[0], _BOX[1], _BOX[2], _BOX[3], _C(22, 30), _C(40, 30), _C(60, 30), _C(78, 30), _C(30, 44), _C(50, 44), _C(70, 44)], { g1: [50, 5], a1: [14, 58], a2: [10, 60], a3: [50, 58], a4: [54, 60], a5: [86, 58], a6: [90, 60] }, [
  ['Tre köer, dockor framför boxen', {}, 'a1'],
  ['a1 driver mot porten', { a1: [26, 46] }, 'a1'],
  ['Förbi dockan', { a1: [32, 26] }, 'a1'],
  ['Avslut med svaga foten', { g1: [46, 5] }, [42, 3]],
  ['Nästa kö startar', { a3: [50, 46] }, 'a3'],
  ['Förbi dockan och avslut', { a3: [46, 24], g1: [52, 5] }, [56, 3]],
]);
_AN('t32', [_G(12, 2), _G(88, 62), _C(30, 22), _C(40, 22), _C(60, 42), _C(70, 42), _C(24, 40), _C(76, 24)], { g1: [12, 5], g2: [88, 59], a1: [16, 58, 'A'], a2: [36, 34, 'B'], a3: [22, 30, 'C'], b1: [84, 6, 'A'], b2: [64, 30, 'B'], b3: [78, 34, 'C'] }, [
  ['Samma mönster åt båda hållen', {}, 'a1'],
  ['A passar till B', {}, 'a2'],
  ['B lägger av till C som kommer runt dockan', { a3: [20, 22] }, 'a3'],
  ['C vänder och avslutar', { g1: [10, 5] }, [8, 3]],
  ['Samtidigt på andra sidan: A till B', {}, 'b2'],
  ['B till C – avslut i andra målet', { b3: [80, 44], g2: [90, 59] }, [92, 61]],
]);
_AN('t33', [..._BOX], { g1: [50, 5], a1: [22, 6], a2: [78, 6], a3: [28, 44], a4: [50, 50], a5: [72, 44], b1: [50, 24], b2: [34, 40], b3: [50, 44], b4: [68, 40] }, [
  ['Gult (orange) anfaller, rött (blått) försvarar', {}, 'a4'],
  ['a4 till a5', { b4: [70, 42] }, 'a5'],
  ['a5 ut till kanten a2', { a2: [80, 12] }, 'a2'],
  ['a3 och a4 löper in i boxen', { a3: [44, 16], a4: [56, 18], b1: [52, 14], b2: [40, 16] }, 'a2'],
  ['Inlägg till bortre stolpen', { a3: [42, 10] }, 'a3'],
  ['Avslut!', { g1: [46, 5] }, [44, 3]],
]);
_AN('t34', [_G(50, 2), _G(50, 62), _L(20, 2, 20, 62), _L(80, 2, 80, 62)], { g1: [50, 5], g2: [50, 59], a1: [40, 22], a2: [64, 22], a3: [64, 44], a4: [80, 46], a5: [26, 30], b1: [44, 30], b2: [60, 30], b3: [78, 30], b4: [42, 44], b5: [26, 40] }, [
  ['6 mot 6: mål efter överlapp ger 2 poäng', {}, 'a3'],
  ['a3 driver inåt och drar med sig b3', { a3: [68, 36], b3: [70, 32] }, 'a3'],
  ['a4 överlappar på utsidan', { a4: [84, 26] }, 'a3'],
  ['Passning till överlappet', {}, 'a4'],
  ['a4 driver mot kortlinjen – a1 och a2 in', { a4: [80, 10], a1: [46, 12], a2: [56, 10], b1: [48, 14] }, 'a4'],
  ['Inlägg och avslut', { a2: [54, 8], g1: [52, 5] }, [54, 3]],
]);
_AN('t35', [..._BOX, _C(26, 40), _C(52, 42), _C(80, 40)], { g1: [50, 5], a1: [24, 42, 'A'], a2: [54, 44, 'B'], a3: [78, 42, 'C'], a4: [6, 34], a5: [6, 40] }, [
  ['A, B och C vid konerna', {}, 'a1'],
  ['A passar till B', {}, 'a2'],
  ['B passar till C', {}, 'a3'],
  ['C driver längs kanten – A och B startar', { a3: [88, 22], a1: [34, 30], a2: [56, 32] }, 'a3'],
  ['A mot bortre, B mot främre stolpen', { a3: [90, 8], a1: [40, 12], a2: [60, 10] }, 'a3'],
  ['Inlägg – avslut!', { g1: [56, 5] }, 'a2'],
  ['Mål!', {}, [58, 3]],
]);
_AN('t36', [..._BOX, _L(0, 32, 100, 32)], { g1: [50, 5], b1: [32, 10], b2: [44, 10], b3: [56, 10], b4: [68, 10], a1: [42, 58], a2: [58, 58], a3: [10, 50], a4: [90, 50], a5: [42, 36], a6: [60, 34], a7: [16, 22], a8: [84, 22], a9: [50, 22] }, [
  ['Mittbacken startar spelet', {}, 'a1'],
  ['Till mittfältaren', {}, 'a5'],
  ['Vidare till den andra mittfältaren – ytterbackarna springer', { a4: [92, 36], a3: [8, 36] }, 'a6'],
  ['Boll på kanten till ytterbacken', { a4: [92, 22] }, 'a4'],
  ['Ytterbacken mot hörnflaggan – yttern går ut och sen in', { a4: [94, 8], a8: [76, 18], a6: [52, 24] }, 'a4'],
  ['Främre, bortre stolpe och halvmånen fylls', { a9: [58, 8], a7: [38, 8], a8: [50, 14], a6: [50, 22] }, 'a4'],
  ['Inlägg – avslut!', { g1: [56, 5] }, 'a9'],
  ['Mål!', {}, [58, 3]],
]);
_AN('t37', [..._BOX, _C(26, 36), _C(50, 44), _C(70, 36), _C(84, 20)], { g1: [50, 5], a1: [50, 58, 'A'], a2: [50, 42, 'B'], a3: [24, 34, 'C'], a4: [86, 22, 'D'], a5: [54, 60] }, [
  ['A startar från kön', {}, 'a1'],
  ['A passar till B', { a1: [54, 50] }, 'a2'],
  ['B lägger till C på kanten', {}, 'a3'],
  ['C tillbaka till A som löpt fram', { a1: [58, 40] }, 'a1'],
  ['A slår ut till D – B och C löper', { a2: [40, 26], a3: [30, 22] }, 'a4'],
  ['D slår inlägg', { a2: [44, 10], a3: [58, 12] }, 'a2'],
  ['Avslut!', { g1: [48, 5] }, [46, 3]],
]);
_AN('t38', [..._BOX, _C(22, 22), _C(26, 22), _C(30, 22), _C(34, 22), _C(66, 22), _C(70, 22), _C(74, 22), _C(78, 22)], { g1: [50, 5], a1: [46, 56, 'A'], a2: [52, 38, 'B'], a3: [80, 50, 'C'], a4: [22, 30, 'D'] }, [
  ['A, B, C och D – dockmurar framför boxen', {}, 'a1'],
  ['A passar till B', {}, 'a2'],
  ['B lägger ut till C', {}, 'a3'],
  ['D startar båglöpningen', { a4: [34, 28] }, 'a3'],
  ['C slår diagonalen mellan dockorna', { a4: [44, 18] }, 'a4'],
  ['D avslutar direkt', { g1: [46, 5] }, [44, 3]],
]);
_AN('t39', [..._BOX, _C(26, 30), _C(74, 30)], { g1: [50, 5], a1: [12, 46, 'A'], a2: [88, 46, 'B'], a3: [50, 24, 'C'], a4: [50, 56, 'D'] }, [
  ['A och B på kanterna, C vid boxen, D vid mitten', {}, 'a1'],
  ['A slår den långa passningen till B', {}, 'a2'],
  ['B spelar in till C', { a1: [36, 36] }, 'a3'],
  ['C lägger av till A som löpt fram', { a1: [44, 32] }, 'a1'],
  ['B löper bakom – A spelar in i löpningen', { a2: [62, 14] }, 'a2'],
  ['B avslutar', { g1: [54, 5] }, [56, 3]],
  ['D spelar nästa boll', {}, 'a4'],
]);
_AN('t40', [..._BOX, _C(16, 30), _C(84, 30)], { g1: [50, 5], j1: [76, 2, 'T'], a1: [44, 46, 'A'], a2: [30, 38, 'B'], a3: [12, 34, 'C'], b1: [58, 38, 'B'], b2: [88, 34, 'C'] }, [
  ['Två banor – A startar i mitten', {}, 'a1'],
  ['A passar till B', {}, 'a2'],
  ['B till C på kanten', {}, 'a3'],
  ['C driver förbi käppen – A och B in i boxen', { a3: [10, 14], a1: [56, 18], a2: [40, 18] }, 'a3'],
  ['Inlägg – avslut!', { a1: [56, 10], g1: [54, 5] }, 'a1'],
  ['Mål – tränaren spelar in returbollen', {}, [58, 3]],
  ['Returen till B som avslutar igen', { a2: [44, 12] }, 'a2'],
]);
_AN('t41', [..._BOX, _G(6, 26), _G(94, 26), _Z(30, 22, 40, 12), _C(46, 44), _C(54, 44)], { g1: [50, 5], a1: [30, 56, 'A'], a2: [24, 42, 'B'], a3: [40, 38, 'C'], a4: [8, 34, 'A'], a5: [46, 48], b1: [70, 56, 'A'], b2: [76, 42, 'B'], b3: [60, 38, 'C'], b4: [92, 34, 'A'], b5: [54, 48] }, [
  ['Två lag kör samma mönster samtidigt', {}, 'a1'],
  ['A till B – rött också', {}, 'a2'],
  ['B till C', {}, 'a3'],
  ['C ut till kanten', {}, 'a4'],
  ['Kanten spelar in mot rutan – två spelare sprintar', { a5: [46, 30], b5: [54, 30] }, [50, 28]],
  ['Vitt (orange) först på bollen: 1 mot 1', { a5: [48, 26], b5: [52, 24] }, 'a5'],
  ['Förbi försvararen och avslut', { a5: [42, 16], b5: [48, 18], g1: [46, 5] }, [44, 3]],
]);
_AN('t42', [..._BOX, _C(56, 44), _C(24, 22)], { g1: [50, 5], a1: [54, 56, 'B'], a2: [58, 42, 'A'], a3: [44, 24, 'C'], a4: [20, 26, 'D'] }, [
  ['B startar med boll', {}, 'a1'],
  ['B passar till A', {}, 'a2'],
  ['A spelar till C som kommer mot bollen', { a3: [46, 30] }, 'a3'],
  ['C lägger av till B som löpt fram', { a1: [52, 40] }, 'a1'],
  ['D startar löpningen bakom käppen', { a4: [26, 18] }, 'a1'],
  ['Djupledspassningen till D', { a4: [34, 12] }, 'a4'],
  ['Avslut lågt i bortre hörnet', { g1: [46, 5] }, [58, 3]],
]);
_AN('t43', [_G(25, 2), _G(75, 2), _L(50, 2, 50, 62), _C(52, 44)], { g1: [25, 5], g2: [75, 5], j1: [92, 32, 'T'], a1: [52, 52], a2: [64, 30], a3: [56, 36], a4: [80, 16], a5: [42, 20] }, [
  ['Två banor mot två mål – tränare vid sidan', {}, 'a1'],
  ['Passning till anfallaren', {}, 'a2'],
  ['Han lägger av', {}, 'a3'],
  ['Djupled till löparen', { a4: [78, 12] }, 'a4'],
  ['Avslut!', { g2: [72, 5] }, [70, 3]],
  ['Tränaren spelar direkt in en andra boll', { a3: [68, 20] }, 'j1'],
  ['Nästa spelare avslutar igen', {}, 'a3'],
  ['Mål!', { g2: [78, 5] }, [80, 3]],
]);
_AN('t44', [_G(4, 32), _G(96, 32), _Z(30, 10, 40, 44), _G(30, 14), _G(30, 50), _G(70, 14), _G(70, 50)], { g1: [6, 32], g2: [94, 32], a1: [38, 22], a2: [52, 18], a3: [60, 40], b1: [44, 32], b2: [56, 28], b3: [48, 44], j1: [34, 40], j2: [66, 22], b4: [16, 26], b5: [16, 38] }, [
  ['3 mot 3 + 2 jokrar i mittzonen', {}, 'a1'],
  ['a1 till a2', { b1: [48, 24] }, 'a2'],
  ['a2 till jokern', { b2: [62, 24] }, 'j2'],
  ['Jokern till a3 – fem passningar', { b3: [56, 42] }, 'a3'],
  ['Anfall in i ändzonen', { a3: [24, 40], a1: [24, 26], b4: [18, 30], b5: [18, 38] }, 'a3'],
  ['a3 till a1 – avslut!', { g1: [6, 28] }, 'a1'],
  ['Mål!', {}, [2, 28]],
]);
_AN('t45', [..._BOX, _L(20, 26, 80, 26), _L(40, 26, 40, 60), _L(60, 26, 60, 60), _G(30, 62), _G(70, 62)], { g1: [50, 5], a1: [32, 44, '6'], a2: [50, 46, '8'], a3: [66, 44, '9'], b1: [44, 20, '15'], b2: [56, 20, '17'], a4: [8, 50, '7'], a5: [92, 50, '10'] }, [
  ['3 mot 2 – försvararna kontrar mot småmålen', {}, 'a2'],
  ['8 passar till 9', { b2: [60, 24] }, 'a3'],
  ['9 drar försvararen och spelar 6', { a3: [64, 28], b1: [40, 24] }, 'a1'],
  ['6 driver in i boxen', { a1: [40, 16] }, 'a1'],
  ['Avslut!', { g1: [44, 5] }, [42, 3]],
  ['Nästa grupp startar direkt', { a4: [20, 44], a5: [80, 44] }, 'a4'],
]);
_AN('t46', [..._BOX, _L(0, 50, 100, 50), _C(8, 30), _C(8, 38), _C(92, 30), _C(92, 38)], { g1: [50, 5], j1: [50, 58, 'T'], a1: [22, 36], a2: [40, 34], a3: [60, 34], a4: [78, 36], a5: [44, 24], a6: [56, 26], b1: [34, 16], b2: [46, 16], b3: [56, 16], b4: [66, 16], b5: [30, 52, '8'], b6: [70, 52, '6'] }, [
  ['6 mot 4 – tränaren spelar in', {}, 'j1'],
  ['Till a2', {}, 'a2'],
  ['a2 ut till a1 – a5 löper', { a1: [18, 22], a5: [40, 12], b1: [28, 18] }, 'a1'],
  ['Inspel och avslut', { g1: [44, 5] }, 'a5'],
  ['Mål – ny boll, två gula kommer in: 6 mot 6', { b5: [36, 30], b6: [64, 30] }, 'j1'],
  ['Gult vinner bollen och spelar mot porten', { b6: [70, 36] }, 'b6'],
  ['Genom porten – poäng för gult', { b6: [90, 34] }, 'b6'],
]);

/* ---------- Possession ---------- */
const _P = (o) => _M(Object.assign({ phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Positionsspel', level: 'B', ages: '10+', cat: 'poss' }, o));
BANK.push(
  _P({ id: 't47', name: 'Possession med 3 lag – hörnor', min: 12, max: 20, orig: 'Kvadrat med två lag i mitten och en neutral spelare i varje hörn', org: 'Två lag spelar mot varandra i mitten. Fyra neutrala står i hörnen.', rules: 'Lagen försöker behålla bollen. Efter sex passningar i rad kan laget spela till en neutral i ett hörn och få tillbaka bollen för en poäng. Man får spela till hörnen innan sex passningar, men poäng ges först efter sex. Först till tre poäng vinner. Efter poäng fortsätter spelet och räkningen börjar om från noll.', points: ['Gör planen stor', 'Använd hörnspelarna för att lätta på pressen', 'Räkna högt tillsammans'] }),
  _P({ id: 't48', name: 'Possession med konportar längs kanterna', min: 12, max: 20, orig: 'Kvadrat med konportar längs kanterna, två lag i mitten', org: 'Två lag spelar mot varandra. Konportar står en bit innanför kanterna.', rules: 'Efter sex passningar i rad får laget spela bollen genom en konport till en lagkamrat för en poäng. Först till tre poäng vinner. Efter poäng fortsätter spelet och räkningen börjar om.', points: ['Rör dig mot en ledig port', 'Passningen genom porten i lagkamratens löpning', 'Byt sida när en port är stängd'] }),
  _P({ id: 't49', name: 'Possession med avslut', min: 14, max: 20, orig: 'Mittzon för bollinnehav, två ytterzoner med mål och målvakter, anfallare väntar i ytterzonerna', org: 'Bollen startar i mitten där lagen spelar "keep away". Varje lag har en anfallare i ytterzonen.', rules: 'Efter sex passningar i rad får laget spela till sin anfallare i ytterzonen, som försöker göra mål. När laget spelar ut bollen får de också ta med en extra spelare till ytterzonen. Försvararna får följa med en spelare.', points: ['Leta efter anfallaren när sex passningar är klara', 'Den extra spelaren löper direkt efter passningen', 'Avsluta snabbt innan försvaret hinner tillbaka'], ages: '11+' }),
  _P({ id: 't50', name: 'Uppbyggnad 6 mot 5 till tre småmål', min: 18, max: 22, orig: 'Två zoner: uppbyggnadszon 6 mot 5 och anfallszon 4 mot 4 med tre småmål', org: 'Blå bygger upp med sex spelare (backlinje + två mittfältare) mot fem vita. Blås fyra anfallare står i nästa zon mot fyra vita backar.', rules: 'Blå ska spela in bollen till anfallarna i nästa zon, och sedan göra mål i något av de tre småmålen. Vinner vitt bollen anfaller de det stora målet. Byt roller efter 6 minuter.', points: ['Hitta den fria spelaren i uppbyggnaden', 'Spela in i fötterna mellan linjerna', 'Anfallarna vänder och anfaller direkt'], level: 'A', ages: '13+' }),
  _P({ id: 't51', name: 'Possession 8 mot 8 + 1 joker', min: 17, max: 17, orig: 'Rektangel, två lag om 8 och en joker i mitten', org: 'Jokern spelar alltid med laget som har bollen, så det blir 9 mot 8 i anfall.', rules: 'Håll bollen så länge som möjligt med max två touch. Spelarna rör sig fritt men gör planen stor. Jokern är pivot i mitten. Vinner laget bollen blir de anfallande direkt, utan att spelet stannar. Vid bollförlust pressar alla aggressivt de första fem sekunderna, och om bollen inte vinns försvarar laget i zon.', points: ['Gör planen stor, samlas inte i mitten', 'Försvara inifrån och ut, tvinga spelet till kanten', 'Pressa hårt de fem första sekunderna efter bollförlust'], level: 'A', ages: '13+' }),
  _P({ id: 't52', name: 'Possession 4 mot 4 + 3 (två rutor och mittcirkel)', min: 11, max: 11, orig: 'Rektangel med en ruta i varje kortände och en cirkel i mitten, 4 mot 4 + 3 extra spelare', org: 'Ett anfallande lag med 4, ett försvarande med 4. En extra spelare i mitten och två på utsidan av planen.', rules: 'Det anfallande laget ska passa eller dribbla in i var och en av rutorna och in i mittcirkeln, med hjälp av de extra spelarna. Poäng varje gång laget går in i en ruta, eller för att ta bollen från en ruta till den motsatta. Vid bollförlust byter lagen roll direkt.', points: ['Effektivt bollinnehav', 'Använd de extra spelarna för att skapa överlägen', 'Snabba omställningar åt båda hållen'] }),
  _P({ id: 't53', name: 'Possession 4 mot 4 + 2 med fyra rutor', min: 10, max: 10, orig: 'Rektangel med en ruta i varje hörn och en cirkel i mitten', org: 'Två lag om 4 och två extra spelare: en i mitten och en på utsidan.', rules: 'Det anfallande laget ska passa eller dribbla in i rutorna och mittcirkeln. Poäng varje gång laget går in i en ruta, bonus om laget går in i alla fyra rutorna och cirkeln under en omgång. Vid bollförlust: aggressiv återerövring.', points: ['Håll planen stor', 'Snabba beslut och rörelser', 'Aggressiv återerövring vid bollförlust'] }),
  _P({ id: 't54', name: 'Possession 7 mot 7 + 2 – defensiv zon', min: 16, max: 16, orig: 'Rektangel i tre zoner: anfallszon A, centralzon och anfallszon B', org: 'I varje anfallszon: två anfallare, en joker och två försvarare. I centralzonen: fyra försvarare som en kompakt backlinje, och anfallare som rör sig mellan dem.', rules: 'Starta med 3 mot 2 i zon A och hitta en passning genom eller över linjen till zon B. När bollen når zon B går en mittback från centralzonen in där för 3 mot 2, och en försvarare från zon A går in i centralzonen och återställer fyrbackslinjen. Anfallare i centralzonen får inte ta emot bakom linjen (offside). Vinner försvarare bollen ska de slå två passningar i rad för poäng.', points: ['Passningar genom eller över linjen', 'Rörelser mellan försvararna skapar ytor', 'Försvaret: kompakt och synkroniserat'], level: 'A', ages: '14+', stage: 'Komma till avslut och göra mål' }),
  _P({ id: 't55', name: 'Possession 4 mot 4 + 1 joker med fyra mål', min: 9, max: 9, orig: 'Rektangel delad på mitten, två småmål i varje kortände', org: 'Två lag om 4 plus en joker som spelar med laget som har bollen.', rules: 'Det anfallande laget spelar bollen från spelaren längst bort från målen (backen) fram till anfallarna, och gör mål i något av de två småmålen. Jokern hjälper laget med boll. Vinner motståndarna bollen anfaller de åt andra hållet.', points: ['Spela upp i banan via jokern', 'Byt sida mot det fria målet', 'Omställning direkt vid bollvinst'] }),
);

_AN('t47', [..._sq(10, 6, 90, 58)], { j1: [8, 4], j2: [92, 4], j3: [8, 60], j4: [92, 60], a1: [30, 20], a2: [50, 30], a3: [70, 18], a4: [36, 44], a5: [64, 46], b1: [42, 24], b2: [58, 26], b3: [46, 40], b4: [62, 36], b5: [26, 34] }, [
  ['Två lag i mitten, neutrala i hörnen', {}, 'a2'],
  ['a2 till a3', { b2: [64, 22] }, 'a3'],
  ['a3 till a5', { b4: [64, 40] }, 'a5'],
  ['a5 till a4 – sex passningar!', { b3: [42, 42] }, 'a4'],
  ['Spela till hörnet…', { a4: [30, 50] }, 'j3'],
  ['…och få tillbaka: poäng!', {}, 'a4'],
]);
_AN('t48', [_C(16, 20), _C(16, 28), _C(84, 36), _C(84, 44), _C(40, 10), _C(48, 10), _C(52, 54), _C(60, 54), _L(4, 4, 96, 4), _L(4, 60, 96, 60), _L(4, 4, 4, 60), _L(96, 4, 96, 60)], { a1: [30, 30], a2: [50, 22], a3: [64, 30], a4: [44, 44], a5: [8, 40], b1: [38, 26], b2: [56, 30], b3: [48, 36], b4: [70, 40] }, [
  ['Två lag – konportar längs kanterna', {}, 'a2'],
  ['a2 till a3', { b2: [60, 26] }, 'a3'],
  ['a3 till a4', { b3: [46, 40] }, 'a4'],
  ['a4 till a1 – sex passningar klara', { b1: [34, 28] }, 'a1'],
  ['a5 rör sig mot porten', { a5: [8, 24] }, 'a1'],
  ['Passning genom porten – poäng!', {}, 'a5'],
]);
_AN('t49', [_G(2, 32), _G(98, 32), _L(22, 2, 22, 62), _L(78, 2, 78, 62)], { g1: [5, 32], g2: [95, 32], a1: [36, 22], a2: [52, 30], a3: [64, 42], a4: [40, 44], a5: [88, 24], b1: [44, 26], b2: [58, 36], b3: [48, 42], b4: [12, 40], b5: [84, 36] }, [
  ['Keep away i mitten, anfallare i ytterzonerna', {}, 'a2'],
  ['a2 till a1', { b1: [40, 24] }, 'a1'],
  ['a1 till a4', { b3: [44, 44] }, 'a4'],
  ['a4 till a3 – sex passningar', { b2: [62, 40] }, 'a3'],
  ['Passning ut till anfallaren – a3 följer med', { a3: [80, 40], b5: [86, 32] }, 'a5'],
  ['2 mot 1 i ytterzonen', { a5: [90, 28] }, 'a3'],
  ['Avslut!', { g2: [95, 36] }, [98, 38]],
]);
_AN('t50', [_G(30, 2), _G(50, 2), _G(70, 2), _G(50, 62), _L(10, 10, 90, 10), _L(10, 36, 90, 36)], { a1: [16, 50, '3'], a2: [36, 56, '4'], a3: [64, 56, '5'], a4: [84, 50, '2'], a5: [38, 44, '6'], a6: [62, 44, '8'], a7: [22, 26, '11'], a8: [44, 22, '9'], a9: [58, 28, '10'], a10: [78, 22, '7'], b1: [24, 40, '7'], b2: [40, 40, '10'], b3: [58, 40, '8'], b4: [76, 40, '11'], b5: [50, 48, '9'], b6: [24, 16, '2'], b7: [42, 14, '4'], b8: [58, 14, '5'], b9: [74, 16, '3'] }, [
  ['Orange (blå på bilden) bygger upp 6 mot 5', {}, 'a2'],
  ['4 till 3', { b1: [20, 44] }, 'a1'],
  ['3 in till 6 som är fri', { b2: [36, 42] }, 'a5'],
  ['6 spelar in mellan linjerna till 9', { b7: [44, 18] }, 'a8'],
  ['9 vänder och hittar 7', { a10: [80, 16], b9: [76, 18] }, 'a10'],
  ['Mål i småmålet!', {}, [70, 3]],
]);
_AN('t51', [..._sq(6, 4, 94, 60)], { j1: [50, 32], a1: [12, 50], a2: [26, 20], a3: [54, 52], a4: [70, 12], a5: [76, 42], a6: [92, 30], a7: [8, 8], a8: [40, 6], b1: [22, 36], b2: [36, 14], b3: [38, 40], b4: [60, 30], b5: [62, 46], b6: [74, 22], b7: [50, 14], b8: [88, 16] }, [
  ['8 mot 8 + joker (grön) i mitten', {}, 'a1'],
  ['a1 till jokern', { b1: [28, 38] }, 'j1'],
  ['Jokern till a5 – max två touch', { b4: [66, 36] }, 'a5'],
  ['a5 till a6 – gör planen stor', { b5: [72, 38] }, 'a6'],
  ['b8 bryter a6:s passning', { b8: [84, 22] }, 'b8'],
  ['Blått anfaller direkt – orange pressar i fem sekunder', { a6: [86, 24], a4: [78, 18], j1: [60, 26] }, 'b6'],
]);
_AN('t52', [_Z(40, 2, 20, 14), _Z(40, 48, 20, 14), _Z(43, 24, 14, 16)], { j1: [50, 32], j2: [6, 32], j3: [94, 32], a1: [24, 14], a2: [76, 14], a3: [24, 50], a4: [76, 50], b1: [48, 18], b2: [32, 32], b3: [68, 32], b4: [46, 46] }, [
  ['4 mot 4 + 3 extra: två rutor och en cirkel', {}, 'j2'],
  ['Ytterspelaren till a1', {}, 'a1'],
  ['a1 dribblar in i rutan – poäng', { a1: [44, 8], b1: [46, 14] }, 'a1'],
  ['Vidare till mittspelaren i cirkeln', {}, 'j1'],
  ['Ut till a4', { b4: [64, 46] }, 'a4'],
  ['Till motsatt ruta – poäng!', { a3: [52, 54] }, 'a3'],
]);
_AN('t53', [_Z(4, 4, 20, 14), _Z(76, 4, 20, 14), _Z(4, 46, 20, 14), _Z(76, 46, 20, 14), _Z(43, 24, 14, 16)], { j1: [50, 32], j2: [96, 30], a1: [12, 36], a2: [44, 8], a3: [62, 20], a4: [38, 56], b1: [22, 22], b2: [20, 36], b3: [46, 40], b4: [60, 10] }, [
  ['4 mot 4 + 2: fyra rutor och en cirkel', {}, 'a1'],
  ['a1 dribblar in i rutan nere – poäng', { a1: [12, 50], b2: [16, 44] }, 'a1'],
  ['Till a4', {}, 'a4'],
  ['a4 till jokern i cirkeln', { b3: [46, 36] }, 'j1'],
  ['Jokern till a3 som går in i rutan uppe', { a3: [84, 10], b4: [74, 12] }, 'a3'],
  ['Poäng – bonus om alla rutor tas', {}, 'a3'],
]);
_AN('t54', [_L(4, 22, 96, 22), _L(4, 42, 96, 42), ..._sq(4, 2, 96, 62)], { j1: [48, 4], j2: [44, 60], a1: [20, 12], a2: [72, 12], a3: [4, 32], a4: [94, 32], a5: [50, 30], a6: [24, 52], a7: [72, 52], b1: [38, 14], b2: [58, 14], b3: [20, 32], b4: [36, 32], b5: [56, 32], b6: [74, 32], b7: [30, 50], b8: [66, 50] }, [
  ['Zon A uppe, fyrbackslinje i mitten, zon B nere', {}, 'j1'],
  ['3 mot 2 i zon A', { b1: [30, 10] }, 'a1'],
  ['a1 till jokern', { b2: [52, 8] }, 'j1'],
  ['Passning genom linjen till zon B', { b4: [40, 30], b5: [52, 34] }, 'a7'],
  ['b5 går ner i zon B, b2 fyller i linjen', { b5: [56, 46], b2: [56, 30] }, 'a7'],
  ['a7 till a6 – nytt 3 mot 2', { b7: [26, 54] }, 'a6'],
]);
_AN('t55', [_L(50, 4, 50, 60), ..._sq(6, 4, 94, 60), _G(4, 14), _G(4, 50), _G(96, 14), _G(96, 50)], { j1: [52, 24], a1: [16, 34], a2: [36, 52], a3: [72, 40], a4: [66, 10], b1: [34, 18], b2: [26, 40], b3: [58, 30], b4: [80, 20] }, [
  ['4 mot 4 + joker – två småmål i varje ände', {}, 'a1'],
  ['Backen a1 startar till a2', { b2: [30, 46] }, 'a2'],
  ['a2 till jokern', { b3: [56, 28] }, 'j1'],
  ['Jokern till a3', { b4: [80, 34] }, 'a3'],
  ['a3 ser det fria målet – passning till a4', { a4: [84, 12] }, 'a4'],
  ['Mål!', {}, [96, 14]],
]);

/* ---------- Fler egna övningar (bildsamling, oktober 2026) ---------- */
BANK.push(
  _M({ id: "t56", name: "Lång och kort passning i fyra led", cat: "pass", phase: "Anfall", stage: "Speluppbyggnad", type: "Passningsövning", min: 8, max: 24, ages: "9+", orig: "Fyra led på rad över halva planen: C och D ytterst med bollar, A och B längre in med ett långt avstånd emellan", org: "Spelarna står i rader om fyra (C, A, B, D). Alla rader kör samtidigt, så flera bollar är i spel.", rules: "C spelar kort till A och får tillbaka, sedan tar A emot riktat och slår en lång passning till B. B spelar kort med D och slår sedan långt tillbaka till A. Byt plats mellan ytter- och innerspelare efter två minuter.", points: ["Kom mot bollen innan du tar emot", "Första touchen öppnar upp för den långa passningen", "Lång passning: lås fotleden och träffa mitt på bollen"], easier: "Kortare avstånd mellan A och B", harder: "Max två touch för A och B" }),
  _M({ id: "t57", name: "4 mot 4 + 1 till fyra småmål med väggspelare", cat: "spel", phase: "Anfall", stage: "Komma till avslut och göra mål", type: "Smålagsspel", min: 13, max: 17, ages: "10+", level: "B", orig: "Ruta med ett småmål i varje hörn, 4 mot 4 med en joker inne och fyra väggspelare på sidorna", org: "Två lag om fyra spelar i rutan. Jokern i mitten och väggspelarna på sidorna spelar alltid med laget som har bollen.", rules: "Mål görs i valfritt av de fyra småmålen. Mål direkt efter en passning från en väggspelare ger två poäng. Väggspelarna har två touch. Byt ut väggspelarna efter varje period.", points: ["Använd väggspelarna för att vända spelet", "Löp mot det mål som är öppet", "Vid bollförlust: närmaste spelare pressar direkt"] }),
  _M({ id: "t58", name: "Dubbelkvadrat + jokrar", cat: "poss", phase: "Anfall", stage: "Speluppbyggnad", type: "Positionsspel", min: 9, max: 12, ages: "11+", level: "B", orig: "Yta 40 × 20 m delad i två planhalvor (20 × 20), tre lag där ett lag är jokrar utanför", org: "Två lag spelar mot varandra. Det tredje laget står runt ytan som jokrar och spelar alltid med laget som har bollen, max två touch.", rules: "Laget med boll håller den inom laget i sin planhalva så länge som möjligt och försöker vinna tillbaka den direkt efter bollförlust. Det försvarande laget vinner bollen och flyttar spelet till den andra planhalvan där de försöker behålla den.", points: ["Teknik i passning och mottagning", "Orientera dig och använd första touchen åt det håll du vill passa", "Passa när medspelaren är redo – annars flytta bollen tills den är det"], harder: "Jokrarna får bara ett touch" }),
  _M({ id: "t59", name: "Ajax: mittzon och anfall i ändzonerna", cat: "spel", phase: "Anfall", stage: "Kontring", type: "Spelövning med riktning", min: 14, max: 20, ages: "12+", level: "B", orig: "Mittzon med 5 mot 5 eller 6 mot 6, ändzon med stort mål i varje ände (2 mot 1), fyra småmål vid mittzonens hörn och tränare med bollar på sidorna", org: "Båda lagen har två anfallare i ändzonen de anfaller och en försvarare i den andra. Tränarna slår in en ny boll så fort bollen är ute.", rules: "Laget med boll spelar in till sina anfallare i ändzonen, och passningsläggaren får följa med så att det blir 3 mot 1 mot mål. Laget som vinner bollen i mittzonen får göra mål direkt i ett av småmålen.", points: ["Spela framåt när anfallarna är spelbara", "Följ din passning in i ändzonen", "Vid bollvinst: titta direkt mot småmålen"] }),
  _M({ id: "t60", name: "Dortmund: fyra lag och fyra mål", cat: "spel", phase: "Anfall", stage: "Speluppbyggnad", type: "Smålagsspel", min: 16, max: 24, ages: "11+", level: "B", orig: "Fyra lag om 4–5 på en plan med ett mål på varje sida", org: "Två matcher pågår samtidigt korsvis på samma plan med två bollar: två lag spelar mot målen på kortsidorna och två mot målen på långsidorna.", rules: "Vanligt spel i båda matcherna. Spelarna måste hela tiden scanna för att undvika krockar och se var den andra matchen pågår. Byt motståndare efter fyra minuter.", points: ["Lyft blicken innan du tar emot", "Använd luckorna som den andra matchen skapar", "Prata med dina medspelare"] }),
  _M({ id: "t61", name: "Uppbyggnad genom tre zoner mot mål", cat: "spel", phase: "Anfall", stage: "Speluppbyggnad", type: "Spelövning med riktning", min: 16, max: 20, ages: "12+", level: "B", orig: "Halvplan delad i tre zoner, mål med målvakt i båda ändar. Gult: fyra i första zonen, två i mittkorridoren, två i sista zonen", org: "Gult bygger upp från egen målvakt: 4 mot 2 i första zonen, 2 mot 2 i mittzonen och 2 anfallare mot fem försvarare och målvakt i sista zonen.", rules: "Spelarna är låsta i sina zoner. En gul spelare får driva in i nästa zon och skapa överläge. Mål i stora målet ger tre poäng. Vinner svart bollen anfaller de målet i andra änden.", points: ["Använd överläget i första zonen", "Spela in i mittzonen när mittfältaren kan vända", "Anfallarna: en kommer mot och en går på djupet"] }),
  _M({ id: "t62", name: "Spelövertag 8 mot 5", cat: "poss", phase: "Anfall", stage: "Speluppbyggnad", type: "Överlägsenhet (t.ex. 3 mot 2)", min: 13, max: 15, ages: "10+", orig: "Ruta med koner och ett småmål på varje kortsida, 8 mot 5 eller 9 mot 6", org: "Överlagen håller bollen. Underlaget jagar.", rules: "Tio passningar i rad ger överlaget en poäng. Underlaget vinner bollen och får göra mål i valfritt småmål. Byt underlag efter tre minuter.", points: ["Gör planen stor med bollen", "Spela bort pressen med få touch", "Underlaget: pressa tillsammans och styr mot sidan"] }),
  _M({ id: "t63", name: "Överflyttning i försvar", cat: "press", phase: "Försvar", stage: "Förhindra speluppbyggnad", type: "Positionsspel", min: 18, max: 22, ages: "13+", level: "B", orig: "Rött i två linjer om fyra, vitt i tre linjer om fyra i zoner med koner", org: "Vitt passar bollen i sidled och mellan linjerna. Rött försvarar i två fyrbackslinjer.", rules: "Rött flyttar över mot bollsidan som en enhet och håller avstånden. Vitt får en poäng när de spelar igenom en röd linje. Rött får en poäng för varje bollvinst. Byt roller efter tre bollvinster.", points: ["Flytta över medan bollen rullar", "Håll lika avstånd i linjen – inga luckor", "Närmaste spelare kliver fram när bollen kommer in i din zon"] }),
  _M({ id: "t64", name: "Stor engelsk kvadrat", cat: "poss", phase: "Anfall", stage: "Speluppbyggnad", type: "Rondo", min: 15, max: 21, ages: "11+", level: "B", orig: "Tre zoner på halvplan, tre lag om 5–7: ett lag i varje zon", org: "Ytterlagen håller bollen i sina zoner. Mittlaget skickar in två pressare i zonen där bollen är.", rules: "Efter fem passningar spelar ytterlaget bollen över mittzonen till andra ytterlaget, vilket ger en poäng. Vinner pressarna bollen byter laget som tappade den plats med mittlaget.", points: ["Flytta bollen bort från pressen", "Se den långa passningen innan du får bollen", "Mittlaget: pressa så att den långa passningen stängs"] }),
  _M({ id: "t65", name: "3 mot 3 + 3: positionsspel mot återerövring", cat: "poss", phase: "Anfall", stage: "Speluppbyggnad", type: "Positionsspel", min: 9, max: 12, ages: "12+", level: "B", orig: "Yta på egen planhalva med dockor inne, 3 mot 3 och tre neutrala på kanterna", org: "Laget med boll spelar med de tre neutrala, som ger 6 mot 3. Dockorna stänger vissa passningsvägar.", rules: "Åtta passningar ger en poäng, en passning genom en lucka mellan dockorna till en medspelare ger en extra poäng. Laget som tappar bollen får en poäng om de vinner tillbaka den inom fem sekunder.", points: ["Ta position i luckorna mellan dockorna", "Scanna före mottagning", "Vid bollförlust: de tre närmaste pressar direkt"] }),
  _M({ id: "t66", name: "Speluppbyggnad mot anfall till småmål", cat: "spel", phase: "Anfall", stage: "Speluppbyggnad", type: "Spelövning med riktning", min: 10, max: 14, ages: "12+", level: "B", orig: "Egen planhalva med stort mål, dockor och två småmål vid mittlinjen. Rött numrerat 1–4 efter roll, tre blå pressare", org: "Rött bygger upp från målvakten med mittback (1), ytterback (2), mittfältare (3) och forwards vid mittlinjen (4).", rules: "Rött vill nå en 4:a med kontroll och sedan anfalla småmålen. Vinner blått bollen får de avsluta mot det stora målet inom åtta sekunder.", points: ["Bredd och djup i första passningen", "3:an tar position mellan pressarna", "4:an vänder upp direkt när det finns yta"] }),
  _M({ id: "t67", name: "Kontring från central tredjedel", cat: "spel", phase: "Anfall", stage: "Kontring", type: "Spelövning med riktning", min: 15, max: 20, ages: "13+", level: "B", orig: "Yta ca 65 × 65 m i tre tredjedelar, mål med målvakt", src: "mine", org: "Lag 1 är ett fullt lag och i överläge. Lag 2 är målvakt, backlinje och mittfält. Lag 2:s mittfält får bara vara i den centrala tredjedelen.", rules: "Målvakten spelar till lag 2:s mittfält som ska hålla bollen i den centrala tredjedelen. Lag 1 vinner bollen och kontrar mot sista tredjedelen där deras forwards möter lag 2:s backlinje. Vinner lag 2 bollen i egen tredjedel spelar de upp till mittfältet.", points: ["Bli spelbar direkt vid bollvinst", "Erbjud speldjup framåt och bakåt i flera korridorer", "Flytta upp laget och pressa direkt vid bollförlust"], harder: "Lag 2:s mittfält får komma tillbaka och försvara när bollen spelas in i deras första tredjedel" }),
  _M({ id: "t68", name: "Speluppbyggnad i tre korridorer", cat: "spel", phase: "Anfall", stage: "Speluppbyggnad", type: "Matchlikt spel", min: 16, max: 20, ages: "13+", level: "A", orig: "Halvplan indelad i tre korridorer, uppbyggande lag med målvakt mot pressande lag", org: "Blått bygger upp i sin spelform från målvakten. Svart (orange i skissen) pressar.", rules: "Max tre blå spelare i samma korridor. Blått får en poäng när de driver eller passar över sista linjen. Vinner svart bollen kontrar de mot målet.", points: ["Använd hela bredden innan du spelar framåt", "Byt korridor när motståndaren flyttat över", "Mittfältarna tar position mellan pressarna"] }),
  _M({ id: "t69", name: "Engelska kvadraten med mål", cat: "poss", phase: "Anfall", stage: "Speluppbyggnad", type: "Rondo", min: 14, max: 18, ages: "10+", orig: "Tre zoner, två mål rygg mot rygg med målvakter i mitten, tre lag och en tränare med bollar", org: "Gult och blått står i var sin ytterzon, rött i mitten. Två röda går in och pressar laget med boll.", rules: "Efter fem passningar får ytterlaget avsluta mot målet som vänder sig mot deras zon. Vinner rött bollen får de avsluta direkt. Laget som tappar bollen byter med mittlaget.", points: ["Gör ytan stor", "Avsluta snabbt när du har fått rätt", "Pressarna: stäng skottvägen först"] }),
  _M({ id: "t70", name: "Possession 5 mot 3 med spelvändning", cat: "poss", phase: "Anfall", stage: "Speluppbyggnad", type: "Rondo", min: 12, max: 16, ages: "10+", orig: "Två rutor bredvid varandra med koner, gult i överläge i ena och rött i den andra", org: "Gult håller bollen 5 mot 3 i vänster ruta. I höger ruta väntar rött med en gul spelare.", rules: "Efter sex passningar spelar gult långt till sin spelare i andra rutan, och tre gula följer efter. Vinner rött bollen spelar de över till sina medspelare och rollerna byts.", points: ["Spela bort pressen med få touch", "Se spelvändningen tidigt", "Flytta över snabbt efter den långa passningen"] }),
  _M({ id: "t71", name: "Possession med målvakter i mitten", cat: "poss", phase: "Anfall", stage: "Speluppbyggnad", type: "Rondo", min: 10, max: 16, ages: "9+", orig: "Ruta med två små rutor i mitten, en målvakt per lag i varsin liten ruta", org: "Två lag spelar keep away mot varandra, med varsin målvakt i en liten ruta i mitten.", rules: "Efter sex passningar i rad får laget passa till sin målvakt för en poäng. Målvakten spelar tillbaka till sina lagkamrater och spelet fortsätter. Först till tre poäng vinner.", points: ["Räkna passningarna högt", "Öppna upp så att målvakten syns", "Laget utan boll: stäng passningen till målvakten"] })
);
_AN("t56", [_L(16, 6, 16, 58), _L(50, 6, 50, 58), _L(84, 6, 84, 58)], { b1: [6, 18, "C"], a1: [26, 18, "A"], a2: [74, 18, "B"], b2: [94, 18, "D"], b3: [6, 32, "C"], a3: [26, 32, "A"], a4: [74, 32, "B"], b4: [94, 32, "D"], b5: [6, 46, "C"], a5: [26, 46, "A"], a6: [74, 46, "B"], b6: [94, 46, "D"] }, [
  ["Fyra led: C och D med bollar. Alla rader kör samtidigt", {}, "b1"],
  ["C passar kort till A som kommer mot bollen", { a1: [22, 18] }, "a1"],
  ["A spelar tillbaka till C", { a1: [24, 18] }, "b1"],
  ["C spelar igen – A tar emot riktat framåt", { a1: [26, 18] }, "a1"],
  ["A slår den långa passningen till B", { a2: [76, 18] }, "a2"],
  ["B lägger kort till D", { a2: [78, 18] }, "b2"],
  ["D spelar tillbaka till B", { a2: [76, 18] }, "a2"],
  ["B slår långt tillbaka till A", { a2: [74, 18] }, "a1"],
  ["A lägger av till C – nytt varv", { a1: [24, 18] }, "b1"],
]);
_AN("t57", [_Z(14, 6, 72, 52), _G(20, 8), _G(80, 8), _G(20, 56), _G(80, 56)], { a1: [40, 46], a2: [30, 30], a3: [62, 24], a4: [66, 42], b1: [36, 22], b2: [46, 36], b3: [58, 40], b4: [72, 30], j1: [52, 30], j2: [50, 3, "V"], j3: [50, 61, "V"], j4: [6, 32, "V"], j5: [94, 32, "V"] }, [
  ["4 mot 4 + joker. Väggspelare på alla sidor", {}, "a1"],
  ["a1 spelar till väggspelaren nedanför", { b2: [44, 44] }, "j3"],
  ["Väggspelaren lägger till jokern som vänder", { j1: [50, 40], b3: [54, 44] }, "j1"],
  ["Jokern spelar ut till a2", { a2: [26, 24], b1: [30, 26] }, "a2"],
  ["a2 till väggspelaren till vänster", { b1: [22, 28] }, "j4"],
  ["Väggspel i djupled – a2 löper mot småmålet", { a2: [22, 14] }, "a2"],
  ["Mål direkt efter väggspel – två poäng", {}, [20, 8]],
  ["Ny boll: blått vinner den och jokern byter sida", { b2: [44, 38], j1: [46, 32] }, "b2"],
]);
_AN("t58", [_Z(10, 8, 40, 48), _Z(50, 8, 40, 48)], { a1: [20, 18], a2: [38, 18], a3: [22, 44], a4: [40, 42], b1: [28, 26], b2: [32, 36], b3: [24, 34], b4: [70, 30], j1: [6, 32], j2: [94, 32], j3: [30, 59], j4: [70, 59] }, [
  ["Orange håller bollen i sin halva. Jokrarna spelar med bollhållande lag", {}, "a1"],
  ["a1 till a2 – blått flyttar mot bollen", { b1: [33, 20], b2: [34, 30] }, "a2"],
  ["a2 till a4", { b2: [38, 36], b3: [26, 38] }, "a4"],
  ["a4 lägger till jokern nedanför – max två touch", { b2: [36, 46] }, "j3"],
  ["Jokern till a3", { b3: [22, 40] }, "a3"],
  ["Blått vinner bollen", { b3: [21, 42] }, "b3"],
  ["Blått spelar direkt över till andra halvan", { b1: [42, 22], b2: [44, 38], b3: [30, 38] }, "b4"],
  ["Blått flyttar över – orange jagar bollen", { b1: [56, 20], b2: [58, 40], b3: [42, 34], a2: [46, 24], a4: [46, 40] }, "b4"],
  ["b4 till b1, jokern till höger hjälper", { j2: [94, 26] }, "b1"],
]);
_AN("t59", [_G(50, 2), _G(50, 62), _L(0, 16, 100, 16), _L(0, 48, 100, 48), _Z(18, 18, 64, 28), _G(12, 18), _G(88, 18), _G(12, 46), _G(88, 46)], { g1: [50, 5], g2: [50, 59], a1: [26, 40], a2: [42, 30], a3: [60, 40], a4: [72, 26], a5: [34, 22], b1: [34, 34], b2: [50, 36], b3: [66, 32], b4: [56, 24], b5: [44, 42], a6: [42, 10], a7: [58, 10], b6: [50, 12], b7: [42, 54], b8: [58, 54], a8: [50, 52], j1: [6, 32, "T"], j2: [94, 32, "T"] }, [
  ["5 mot 5 i mittzonen, 2 mot 1 i ändzonerna", {}, "j1"],
  ["Tränaren spelar in till blått", { a1: [24, 36] }, "a1"],
  ["a1 till a2 mellan linjerna", { b1: [38, 32], b2: [46, 32] }, "a2"],
  ["a2 till a4 som vänder", { b3: [68, 28], b4: [62, 22] }, "a4"],
  ["Instick till a7 i ändzonen – a4 följer med", { a4: [66, 16], b6: [56, 12] }, "a7"],
  ["3 mot 1: a7 lägger till a6", { a6: [44, 8], g1: [48, 5] }, "a6"],
  ["Avslut och mål", {}, [47, 2]],
  ["Tränaren spelar in en ny boll till rött", { a4: [70, 24] }, "j2"],
  ["Rött tar emot och kontrar direkt", { b3: [78, 40] }, "b3"],
  ["Mål i småmålet", {}, [88, 46]],
]);
_AN("t60", [_G(50, 2), _G(50, 62), _Z(1, 26, 3, 12), _Z(96, 26, 3, 12)], { a1: [44, 46], a2: [56, 50], a3: [50, 40], b1: [44, 20], b2: [56, 18], b3: [50, 28], j1: [20, 24, "1"], j2: [24, 40, "2"], j3: [34, 32, "3"], g1: [80, 24, "1"], g2: [76, 40, "2"], g3: [66, 32, "3"] }, [
  ["Två matcher korsvis: orange–blå och vit–gul", {}, "a1"],
  ["a1 till a3 – de andra lagen rör sig i samma yta", { a3: [50, 36], j3: [42, 30], g3: [58, 34], b3: [48, 30] }, "a3"],
  ["a3 vänder ut till a2", { a2: [60, 42], b2: [58, 26], j1: [28, 22], g2: [70, 38] }, "a2"],
  ["a2 driver framåt – scanna efter krockar", { a2: [62, 30], b2: [60, 22], g3: [54, 38] }, "a2"],
  ["Passning till a1 som löper in", { a1: [46, 22], b1: [44, 16], j2: [30, 36] }, "a1"],
  ["Avslut i målet", {}, [50, 2]],
]);
_AN("t61", [..._BOX, _G(50, 62), _L(0, 44, 100, 44), _L(0, 24, 100, 24), _Z(32, 24, 36, 20)], { g1: [50, 5], g2: [50, 59], a1: [14, 54], a2: [36, 52], a3: [64, 52], a4: [86, 54], a5: [42, 34], a6: [58, 34], a7: [42, 16], a8: [58, 16], b1: [44, 48], b2: [56, 48], b3: [44, 28], b4: [56, 28], b5: [30, 12], b6: [42, 8], b7: [58, 8], b8: [70, 12] }, [
  ["Orange bygger upp från målvakten: 4 mot 2 i första zonen", {}, "g2"],
  ["Målvakten till a2", { b1: [40, 50] }, "a2"],
  ["a2 till a1 på kanten", { a1: [12, 48], b1: [26, 50], b2: [44, 50] }, "a1"],
  ["a1 spelar in i mittzonen till a5", { a5: [38, 36], b3: [40, 32] }, "a5"],
  ["a5 lägger till a6 som vänder", { a6: [60, 32], b4: [54, 30] }, "a6"],
  ["Instick till a8 i sista zonen", { a8: [60, 18], b7: [58, 14] }, "a8"],
  ["a8 lägger snett bakåt till a7", { a7: [44, 18], b6: [46, 12] }, "a7"],
  ["Avslut och mål – tre poäng", {}, [47, 2]],
]);
_AN("t62", [_Z(6, 6, 88, 52), _Z(1, 28, 3, 8), _Z(96, 28, 3, 8)], { b1: [18, 16], b2: [40, 12], b3: [70, 14], b4: [86, 28], b5: [78, 48], b6: [52, 52], b7: [24, 48], b8: [46, 32], a1: [34, 24], a2: [58, 22], a3: [62, 40], a4: [36, 42], a5: [54, 34] }, [
  ["8 mot 5: blått håller bollen, orange jagar", {}, "b1"],
  ["b1 till b2", { a1: [38, 16] }, "b2"],
  ["b2 till b3 – spela bort pressen", { a2: [64, 18], a1: [46, 14] }, "b3"],
  ["b3 till b4", { a2: [72, 20] }, "b4"],
  ["b4 hittar b8 centralt", { b8: [50, 30], a5: [54, 32], a3: [56, 36] }, "b8"],
  ["Orange vinner bollen", { a5: [51, 30] }, "a5"],
  ["Orange kontrar direkt mot småmålet", { a5: [70, 32], a3: [76, 40] }, "a5"],
  ["Mål i småmålet – ny boll till blått", {}, [96, 32]],
]);
_AN("t63", [_C(18, 4), _C(82, 4), _C(18, 28), _C(82, 28), _C(18, 40), _C(82, 40), _C(18, 60), _C(82, 60)], { b1: [26, 10], b2: [42, 10], b3: [58, 10], b4: [74, 10], b5: [26, 34], b6: [42, 34], b7: [58, 34], b8: [74, 34], b9: [26, 56], b10: [42, 56], b11: [58, 56], b12: [74, 56], a1: [28, 22], a2: [42, 22], a3: [56, 22], a4: [70, 22], a5: [28, 46], a6: [42, 46], a7: [56, 46], a8: [70, 46] }, [
  ["Orange i två linjer om fyra, blått i tre linjer", {}, "b2"],
  ["Bollen ut till höger – orange flyttar över tillsammans", { a1: [34, 22], a2: [48, 22], a3: [62, 22], a4: [74, 20], a5: [32, 46], a6: [46, 46], a7: [60, 46], a8: [72, 46] }, "b4"],
  ["Tillbaka in – linjen glider med", { a1: [28, 22], a2: [42, 22], a3: [56, 22], a4: [68, 22], a5: [28, 46], a6: [42, 46], a7: [56, 46], a8: [68, 46] }, "b2"],
  ["Snabbt till vänster – orange glider över", { a1: [24, 20], a2: [36, 22], a3: [50, 22], a4: [62, 22], a5: [24, 46], a6: [36, 46], a7: [50, 46], a8: [62, 46] }, "b1"],
  ["b1 till b2 – a4 hänger efter", { a1: [28, 22], a2: [40, 21], a3: [52, 22] }, "b2"],
  ["Luckan för stor: blått spelar igenom till b7", {}, "b7"],
  ["Orange trycker ihop runt b7 framifrån och bakifrån", { a3: [56, 28], a7: [58, 40], a6: [48, 44], a8: [66, 44] }, "b7"],
  ["Orange vinner bollen – poäng", { a7: [58, 37] }, "a7"],
]);
_AN("t64", [_Z(4, 2, 92, 20), _Z(4, 22, 92, 20), _Z(4, 42, 92, 20)], { b1: [14, 8], b2: [34, 6], b3: [56, 8], b4: [80, 8], b5: [26, 18], b6: [66, 18], j1: [18, 32, "P"], j2: [36, 28, "P"], j3: [52, 34, "P"], j4: [68, 30, "P"], j5: [84, 34, "P"], a1: [14, 50], a2: [32, 56], a3: [52, 48], a4: [72, 56], a5: [86, 48], a6: [46, 58] }, [
  ["Tre lag i tre zoner. Ytterlagen håller bollen", {}, "b1"],
  ["Mittlaget skickar in två pressare", { j2: [30, 16], j3: [48, 14] }, "b1"],
  ["b1 till b5", { j2: [24, 16] }, "b5"],
  ["b5 till b6 – flytta bollen bort från pressen", { j3: [58, 14], j2: [34, 16] }, "b6"],
  ["b6 till b4", { j3: [70, 12] }, "b4"],
  ["Lång passning över mittzonen – poäng", { j4: [72, 32] }, "a5"],
  ["Två nya pressare går ner mot nedre laget", { j2: [36, 30], j3: [52, 32], j4: [74, 46], j5: [84, 42] }, "a5"],
  ["a5 till a3", { j4: [64, 48] }, "a3"],
]);
_AN("t65", [_Z(20, 8, 60, 48), _C(40, 22), _C(60, 22), _C(32, 36), _C(50, 36), _C(68, 36), _C(42, 48)], { b1: [34, 28], b2: [54, 16], b3: [62, 44], a1: [44, 30], a2: [58, 30], a3: [38, 44], j1: [34, 5], j2: [66, 5], j3: [50, 59] }, [
  ["3 mot 3 + 3 neutrala. Dockorna styr passningsvägarna", {}, "b1"],
  ["b1 ut till neutral", { a1: [40, 22] }, "j1"],
  ["In till b2 mellan dockorna", { b2: [50, 18], a2: [56, 22] }, "b2"],
  ["b2 vänder och hittar b3 genom luckan", { b3: [60, 42], a3: [50, 44] }, "b3"],
  ["b3 till neutral nedanför", { a3: [56, 50] }, "j3"],
  ["Passningen till b1 slarvas – orange vinner", { a1: [36, 32], b1: [32, 36] }, "a1"],
  ["Blått pressar direkt med de tre närmaste", { b1: [36, 34], b2: [42, 26], b3: [44, 38] }, "a1"],
  ["Bollen vunnen inom fem sekunder – poäng", { b1: [37, 32] }, "b1"],
]);
_AN("t66", [_G(50, 62), _L(28, 62, 28, 46), _L(72, 62, 72, 46), _L(28, 46, 72, 46), _L(0, 24, 100, 24), _G(30, 4), _G(70, 4), _C(44, 30), _C(56, 30)], { g1: [50, 59, "MV"], a1: [40, 50, "1"], a2: [16, 46, "2"], a3: [38, 36, "3"], a4: [62, 36, "3"], a5: [30, 20, "4"], a6: [70, 20, "4"], b1: [46, 40], b2: [56, 30], b3: [28, 30] }, [
  ["Orange bygger upp från målvakten mot tre blå", {}, "g1"],
  ["MV till 1:an", { b1: [44, 46] }, "a1"],
  ["1:an till 2:an på kanten", { a2: [14, 42], b1: [30, 46] }, "a2"],
  ["2:an hittar 3:an mellan pressarna", { a3: [32, 36], b3: [26, 34] }, "a3"],
  ["3:an spelar diagonalt till 4:an", { a5: [34, 18], b2: [44, 26] }, "a5"],
  ["4:an vänder och anfaller småmålet", { a5: [32, 10] }, "a5"],
  ["Mål i småmålet", {}, [30, 4]],
]);
_AN("t67", [_G(50, 2), _L(0, 22, 100, 22), _L(0, 44, 100, 44)], { g1: [50, 5, "MV"], b1: [24, 14], b2: [42, 12], b3: [58, 12], b4: [76, 14], b5: [30, 34], b6: [50, 30], b7: [70, 34], a1: [38, 16], a2: [62, 18], a3: [24, 38], a4: [40, 40], a5: [60, 40], a6: [76, 38] }, [
  ["Lag 2 (blå) bygger upp, lag 1 (orange) i överläge i mitten", {}, "g1"],
  ["MV till b6 i den centrala tredjedelen", { a4: [44, 36], a5: [56, 34] }, "b6"],
  ["b6 till b5 – orange pressar", { a3: [28, 34], a4: [36, 34] }, "b5"],
  ["Orange vinner bollen", { a3: [30, 34] }, "a3"],
  ["Direkt framåt till a1 som visar sig", { a1: [36, 22], b2: [40, 18], a4: [42, 28], a6: [70, 28] }, "a1"],
  ["a1 lägger till a4 som löper på djupet", { a4: [50, 16], b6: [50, 26] }, "a4"],
  ["a4 till a2 i fri yta", { a2: [64, 10], b3: [56, 12] }, "a2"],
  ["Avslut och mål", {}, [52, 2]],
]);
_AN("t68", [..._BOX, _L(33, 2, 33, 62), _L(67, 2, 67, 62)], { g1: [50, 5, "MV"], b1: [30, 12], b2: [70, 12], b3: [10, 26], b4: [90, 26], b5: [50, 26], b6: [40, 38], b7: [60, 38], b8: [14, 46], b9: [86, 46], a1: [50, 18], a2: [20, 30], a3: [80, 30], a4: [38, 40], a5: [62, 42], a6: [34, 54], a7: [66, 54] }, [
  ["Blått bygger upp i tre korridorer mot press", {}, "g1"],
  ["MV till b1", { a1: [40, 14] }, "b1"],
  ["b1 till b3 på kanten – pressen glider över", { a2: [14, 26], a4: [32, 34] }, "b3"],
  ["b3 spelar in i mittkorridoren till b6", { b6: [42, 34], a5: [56, 40] }, "b6"],
  ["b6 byter sida till b7", { b7: [62, 34], a3: [84, 34] }, "b7"],
  ["b7 till b9 i fri yta på högerkanten", { b9: [88, 44], a7: [74, 52] }, "b9"],
  ["b9 driver över sista linjen – poäng", { b9: [88, 60] }, "b9"],
]);
_AN("t69", [_Z(4, 2, 92, 20), _Z(4, 42, 92, 20), _L(40, 22, 40, 42), _L(60, 22, 60, 42), _G(50, 27), _G(50, 37)], { g1: [50, 24, "MV"], g2: [50, 40, "MV"], a1: [16, 8], a2: [36, 14], a3: [64, 8], a4: [84, 14], b1: [16, 56], b2: [36, 50], b3: [64, 56], b4: [84, 50], j1: [20, 32, "R"], j2: [32, 32, "R"], j3: [68, 32, "R"], j4: [80, 32, "R"], j5: [96, 32, "T"] }, [
  ["Orange uppe, blått nere, vita pressare i mitten", {}, "a1"],
  ["Två vita pressar orange", { j1: [24, 12], j2: [40, 10] }, "a2"],
  ["a2 till a3", { j2: [54, 10] }, "a3"],
  ["a3 till a4", { j2: [66, 12], j1: [36, 14] }, "a4"],
  ["a4 till a2 – femte passningen", { a2: [46, 16], j1: [34, 16] }, "a2"],
  ["Avslut mot målet i mitten", { g1: [48, 24] }, [52, 27]],
  ["Tränaren spelar till blått – två vita byter zon", { j1: [26, 30], j2: [42, 30], j3: [62, 46], j4: [76, 48] }, "b4"],
  ["b4 till b3", { j4: [70, 52] }, "b3"],
]);
_AN("t70", [_Z(6, 8, 42, 48), _Z(52, 8, 42, 48)], { a1: [10, 32], a2: [22, 14], a3: [40, 16], a4: [24, 50], a5: [40, 46], b1: [28, 24], b2: [34, 36], b3: [22, 40], b4: [66, 16], b5: [82, 26], b6: [64, 42], b7: [84, 46], a6: [74, 32] }, [
  ["Orange håller bollen 5 mot 3 i vänster ruta", {}, "a1"],
  ["a1 till a2", { b1: [24, 20] }, "a2"],
  ["a2 till a3", { b1: [32, 18], b2: [36, 30] }, "a3"],
  ["a3 till a5", { b2: [38, 40], b3: [30, 44] }, "a5"],
  ["a5 till a4", { b3: [26, 46] }, "a4"],
  ["a4 till a1 – sjätte passningen", { b1: [20, 28] }, "a1"],
  ["Spelvändning: lång boll till a6", { a6: [72, 30] }, "a6"],
  ["Tre orange följer med, blått pressar i nya rutan", { a3: [54, 22], a5: [56, 40], a2: [44, 14], b4: [68, 24], b6: [66, 36] }, "a6"],
]);
_AN("t71", [_Z(6, 6, 88, 52), _Z(28, 24, 14, 16), _Z(58, 24, 14, 16)], { g1: [35, 32, "MV"], g2: [65, 32, "MV"], b1: [16, 14], b2: [48, 10], b3: [80, 18], b4: [16, 44], b5: [50, 52], b6: [84, 46], a1: [30, 12], a2: [62, 14], a3: [20, 32], a4: [50, 32], a5: [76, 40], a6: [38, 50] }, [
  ["Keep away – varje lag har en målvakt i en liten ruta", {}, "b1"],
  ["b1 till b2", { a1: [36, 10] }, "b2"],
  ["b2 till b3", { a2: [70, 16] }, "b3"],
  ["b3 till b6", { a5: [80, 42] }, "b6"],
  ["b6 till b5", { a6: [46, 50] }, "b5"],
  ["b5 till b4", { a3: [18, 38] }, "b4"],
  ["b4 till b1 – sex passningar i rad", { b1: [20, 22] }, "b1"],
  ["Passning till egna målvakten – poäng", {}, "g1"],
  ["Målvakten spelar tillbaka och spelet fortsätter", { b4: [24, 42] }, "b4"],
]);

/* ---------- 51 övningar från webben (FIFA Training Centre, The FA, iCoachFootball, Soccer Tutor m.fl.) – egna formuleringar ---------- */
STYLES.web = { label: 'Andra länder', short: 'Webben', text: 'INSPIRATION – beprövade övningar från FIFA Training Centre, engelska FA och internationella tränarsajter: rondos med neutrala, smålagsspel med småmål, dueller, avslutsmönster och pressövningar. Tydlig organisation, mycket bollkontakt och poäng som belönar rätt beteende.' };
STYLE_HINT.web = 'Övningar från FIFA Training Centre, The FA och tränarsajter på webben.';
Object.assign(SOURCES, {
  fifa_2zone: { org: 'FIFA Training Centre', title: '2-zone transitional rondo: prioritising vertical play', url: 'https://www.fifatrainingcentre.com/en/practice/talent-coach-programme/build-and-progress/2-zone-transitional-rondo-prioritising-vertical-play.php' },
  fifa_8v6: { org: 'FIFA Training Centre', title: '8v6 small-sided game: attacking unbalanced overloads', url: 'https://fifatrainingcentre.com/en/practice/talent-coach-programme/create-and-finish/8v6-small-sided-game-attacking-unbalanced-overloads.php' },
  fifa_1v1d: { org: 'FIFA Training Centre', title: 'Defending in 1v1: orientating attackers away from goal', url: 'https://www.fifatrainingcentre.com/en/practice/talent-coach-programme/deny-and-protect/defending-in-1v1-orientating-attackers-away-from-goal.php' },
  fifa_1v2: { org: 'FIFA Training Centre', title: '1v2 attack v defence: defending outnumbered', url: 'https://www.fifatrainingcentre.com/en/practice/talent-coach-programme/block-and-prevent/1v2-attack-v-defence-defending-outnumbered.php' },
  once_esp: { org: 'Once Sport', title: 'Spain – SSG 4v4 + 3 on 4 small goals (Luis de la Fuente)', url: 'https://once.sport/drills/spain-ssg-4v4-3-on-4-small-goals-by-luis-de-la-fuente/' },
  st_rondo: { org: 'Soccer Tutor', title: 'Rondos från Guardiola, Klopp, De Zerbi och spanska förbundet', url: 'https://www.soccertutor.com/blogs/inside-football-coaching/rondo-football-drills-essential-guardiola-klopp-de-zerbi-spanish-fa' },
  fa_tunnel: { org: 'The FA · England Football Learning', title: 'Dribbling session: skills tunnel hat-trick', url: 'https://learn.englandfootball.com/sessions/resources/2022/Dribbling-session-skills-tunnel-hat-trick' },
  fa_1v1: { org: 'The FA · England Football Learning', title: '1v1 and score', url: 'https://learn.englandfootball.com/sessions/resources/2022/1v1-and-score' },
  fa_dare: { org: 'The FA · England Football Learning', title: 'Dribbling session: dare to dribble', url: 'https://learn.englandfootball.com/sessions/resources/2022/Dribbling-session-dare-to-dribble' },
  icoach: { org: 'iCoachFootball', title: '40 football training drills', url: 'https://www.icoachfootball.net/?p=670' },
  veo: { org: 'Veo', title: 'Football possession drills', url: 'https://www.veo.com/article/football-possession-drills' },
  sx_combo: { org: 'SoccerXpert', title: 'Combination shooting rotation', url: 'https://soccerxpert.com/drills/details/combination-shooting-rotation' },
  ssp_pass: { org: 'Sport Session Planner', title: 'Passing patterns (akademisessioner)', url: 'https://www.sportsessionplanner.com/s/cD8ab/Passing-Patterns.html' },
});
const _W = (o) => Object.assign({ style: 'web', level: 'C', ages: '8+' }, o);
const _LK = (o) => _W(Object.assign({ cat: 'lek', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Lek med boll', ages: '6+', src: 'fa_dare' }, o));
const _PS = (o) => _W(Object.assign({ cat: 'pass', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Passningsövning', src: 'ssp_pass' }, o));
const _RO = (o) => _W(Object.assign({ cat: 'poss', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo' }, o));
const _DU = (o) => _W(Object.assign({ cat: 'duel', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Duell (1 mot 1, 2 mot 2)' }, o));
BANK.push(
  // ---- Lekar ----
  _LK({ id: 'w01', name: 'Trafikljus', min: 4, max: 24, orig: 'Ruta med koner, alla spelare har en boll, tränaren visar färger', org: 'Alla dribblar fritt i rutan. Tränaren håller upp en grön, gul eller röd kon (eller ropar färgen).', rules: 'Grönt: dribbla i full fart. Gult: sakta, små touch. Rött: stoppa bollen med sulan och frys. Den som är sist att stanna gör en snabb uppgift, till exempel tio tåtoucher.', points: ['Bollen nära foten när det går fort', 'Lyft blicken för att se färgen', 'Stoppa med sulan, inte med handen'], harder: 'Lägg till färger: blått = byt fot, vitt = vänd' }),
  _LK({ id: 'w02', name: 'Pirater', min: 6, max: 24, orig: 'Ruta med koner, alla har boll utom två pirater', org: 'Dribblarna har varsin boll. Två pirater utan boll står inne i rutan.', rules: 'Piraterna försöker sparka ut bollarna ur rutan. Den som blir av med bollen blir ny pirat, och piraten får bollen. Vem har aldrig varit pirat efter två minuter?', points: ['Skydda bollen med kroppen', 'Dribbla bort från piraten', 'Titta upp så att du ser var piraterna är'], src: 'fa_dare' }),
  _LK({ id: 'w03', name: 'Tunnelsvansen', min: 6, max: 20, orig: 'Smal kanal, dubbelt så lång som bred, med en stöldzon i mitten', src: 'fa_tunnel', org: 'Alla dribblare har en väst nedstoppad som svans. En försvarare står i stöldzonen.', rules: 'Dribbla genom kanalen och tillbaka på utsidan. Försvararen tar svansar, inte bollen. Alla börjar med fem liv och tappar ett per stulen svans, men får ett tillbaka när de tar sig igenom. Byt försvarare efter 60–90 sekunder.', points: ['Byt tempo när du närmar dig försvararen', 'Välj när du går nära och när du accelererar förbi', 'Huvudet upp för att hitta en väg'], harder: 'Två försvarare i stöldzonen' }),
  _LK({ id: 'w04', name: 'Kungen av ringen', min: 6, max: 20, orig: 'Ruta eller cirkel, alla har en boll', org: 'Alla dribblar inne i ytan med varsin boll.', rules: 'Skydda din egen boll och försök peta ut andras ur ytan. Den som blir av med bollen gör en snabb uppgift utanför och kommer sedan tillbaka. Vem åker ut minst gånger på två minuter?', points: ['Kroppen mellan motståndaren och bollen', 'Små touch och snabba riktningsbyten', 'Våga attackera andras bollar'], ages: '7+' }),
  _LK({ id: 'w05', name: 'Brokull med boll', min: 8, max: 20, orig: 'Ruta, en eller två kullare, en boll per par', org: 'En kullare jagar. Spelarna springer fritt, och några av dem dribblar med boll.', rules: 'Den som blir kullad står bredbent. Man blir fri när en lagkamrat passar bollen mellan benen. Byt kullare varje minut.', points: ['Passa med insidan och rätt tyngd', 'Hjälp varandra snabbt', 'Titta var kullaren är innan du passar'] }),
  _LK({ id: 'w06', name: 'Fånga konen', min: 8, max: 16, orig: 'Plan med en zon i varje ände och två koner i varje zon', org: 'Två lag. Varje lag ska ta motståndarnas koner.', rules: 'Ett lag får poäng när en spelare driver in i motståndarnas zon och tar en kon. Laget kan passa och dribbla fritt. Ny start från mitten efter varje poäng.', points: ['Driv in i fri yta', 'Passa när du blir stoppad', 'Försvara som ett lag och hjälp varandra'], type: 'Lek och reaktion', ages: '7+' }),
  // ---- Passning ----
  _PS({ id: 'w07', name: 'Passningsfyrkant med väggspel', min: 6, max: 16, orig: 'Kvadrat 15 × 15 m med en spelare vid varje hörn och kö vid start', org: 'Spelarna står vid hörnen A, B, C och D, med kö och bollar vid A.', rules: 'A spelar på B som kommer emot och lägger tillbaka. A slår djupt till C, som spelar till D, som avslutar varvet tillbaka till A-kön. Alla följer sin passning till nästa hörn.', points: ['Kom mot bollen innan mottagning', 'Väggpassningen på ett touch', 'Passa framför löpningen'], harder: 'Två bollar samtidigt' }),
  _PS({ id: 'w08', name: 'Passa och följ i triangel', min: 4, max: 12, orig: 'Triangel med koner, 10–12 m mellan, en extra spelare vid start', org: 'En spelare vid varje kon och en extra i kö.', rules: 'Passa och spring efter din passning till nästa kon. Byt håll varannan minut.', points: ['Öppna kroppen mot nästa mottagare', 'Ta emot med den fot som är längst bort', 'Hård, låg passning'], ages: '7+' }),
  _PS({ id: 'w09', name: 'Tredje man i romb', min: 5, max: 12, orig: 'Romb med fyra koner, A, B, C och D', org: 'En spelare vid varje kon, kö vid A.', rules: 'A spelar till B som kommer emot. B lägger av direkt till C (tredje man), som slår djupt till D. D vänder och driver tillbaka. Alla roterar en kon.', points: ['Tredje mannen ska vara spelbar innan bollen går till B', 'Läggningen på ett touch', 'Djupledspassningen framför D'], ages: '10+', level: 'B' }),
  _PS({ id: 'w10', name: 'Långa passningar över mittzonen', min: 5, max: 12, orig: 'Två par mittemot varandra ca 30 m isär, mittzon med en störande spelare', org: 'Spelarna står parvis i varsin ände. En spelare i mittzonen får störa.', rules: 'Slå långa passningar i luften över mittzonen. Mottagaren tar ner bollen med ett touch. Störaren byter rad efter tre passningar.', points: ['Lås fotleden och träffa under bollens mitt', 'Ta ner bollen mjukt med första touchen', 'Kroppen över bollen för en lägre passning'], ages: '11+' }),
  _PS({ id: 'w11', name: 'Passning genom portar', min: 4, max: 24, orig: 'Små konportar utspridda i en stor ruta, spelarna i par', org: 'Paren rör sig fritt mellan portarna med en boll.', rules: 'Passa genom en port till partnern och spring till en ny port. Hur många portar hinner paret på en minut?', points: ['Rörelse efter passningen', 'Titta upp för att hitta en ledig port', 'Passa med rätt tyngd'], ages: '6+' }),
  _PS({ id: 'w12', name: 'Mittfältarens vändning', min: 6, max: 12, orig: 'Tre spelare på linje: A, B (vändspelare) och C, med en passiv försvarare bakom B', org: 'A och C står i varsin ände. B står i mitten med en passiv försvarare bakom sig.', rules: 'A spelar till B, som scannar, tar emot på bakre foten, vänder bort från försvararen och spelar till C. C spelar tillbaka och alla roterar.', points: ['Scanna innan bollen kommer', 'Öppen kropp och mottagning på bakre foten', 'Vänd bort från pressen'], ages: '11+', level: 'B' }),
  // ---- Rondos och possession ----
  _RO({ id: 'w13', name: '6 mot 2 + 1 flytande', min: 9, max: 18, ages: '11+', level: 'B', src: 'st_rondo', orig: 'Ruta ca 15 × 15 m, sex runt kanten, två försvarare och en flytande spelare inne', org: 'Den flytande i mitten spelar alltid med laget som har bollen.', rules: 'Passningar genom mitten till den flytande ger en poäng. Försvararna pressar i par. Den som tappar bollen går in.', points: ['Stödvinklar runt bollhållaren', 'Hitta den centrala passningen', 'Försvararna: pressa i par och stäng mitten'] }),
  _RO({ id: 'w14', name: '5 mot 2 – träffa mittkonen', min: 7, max: 21, ages: '9+', src: 'st_rondo', orig: 'Ruta ca 10 × 10 m med en kon i mitten', org: 'Fem spelare runt rutan, två försvarare inne som skyddar konen.', rules: 'Sex passningar i rad ger en poäng. Träffar laget konen med en passning ger det två poäng.', points: ['Rör bollen tills en lucka uppstår', 'Passa hårt genom luckan', 'Försvararna: jobba ihop och skydda konen'], harder: 'En andra kon att skydda, eller två touch' }),
  _RO({ id: 'w15', name: 'Rondo i två zoner med vertikal poäng', min: 18, max: 18, ages: '12+', level: 'B', src: 'fifa_2zone', type: 'Positionsspel', orig: 'Zon A 10 × 30 m (2 mot 2 + 4) och zon B 15 × 30 m (3 mot 3 + 4), två dockor i mitten av varje zon', org: 'I varje zon finns en neutral i varje ände, en mellan dockorna och en fri. De neutrala spelar med laget som har bollen.', rules: 'Laget med boll ska föra bollen till andra änden. Poäng när bollen spelas genom mittspelaren mellan dockorna. Laget som vinner bollen måste spela till den neutrala i motsatt ände för att ta över.', points: ['Rör dig bakom motståndarnas presslinje', 'Ta emot på bakre foten med öppen kropp', 'Välj rätt läge att spela framåt'], harder: 'Mittspelaren har ett touch' }),
  _RO({ id: 'w16', name: 'Trefärgsrondo 4 + 4 mot 4', min: 12, max: 12, ages: '11+', level: 'B', src: 'icoach', orig: 'Ruta ca 25 × 25 m, tre lag om fyra', org: 'Två lag håller bollen tillsammans mot det tredje.', rules: 'När det jagande laget vinner bollen ropar de en färg, och det laget spelar med dem. Laget som inte ropas jagar. Motpressa tills en färg har ropats.', points: ['Kommunicera högt vid bollvinst', 'Ställ om direkt när din färg inte ropas', 'Gör ytan stor när ni har bollen'] }),
  _RO({ id: 'w17', name: 'Slutzonsspel', min: 8, max: 16, ages: '9+', src: 'veo', type: 'Positionsspel', orig: 'Plan ca 30 × 20 m med en 3 m bred slutzon i varje ände', org: 'Två lag spelar mot varandra. Försvarare får inte gå in i slutzonerna.', rules: 'Poäng när laget passar till en lagkamrat som tar emot kontrollerat i motståndarnas slutzon. Ny start från mitten efter poäng.', points: ['Tajma löpningen in i zonen', 'Spela till fördel innan djupledspassningen', 'Laget utan boll: stäng passningsvägarna framåt'] }),
  _RO({ id: 'w18', name: '6 mot 3 genom konportar', min: 9, max: 9, ages: '10+', src: 'icoach', orig: 'Ruta ca 30 × 30 m med fyra konportar på 2 m', org: 'Sex anfallare mot tre försvarare.', rules: 'Anfallarna får poäng när de passar eller dribblar genom en konport. Vinner försvararna bollen byter lagen roller. Flest portar efter tre minuter vinner.', points: ['Locka försvararna till en port och spela till en annan', 'Driv in i ytan när du är fri', 'Försvararna: stäng den närmaste porten'] }),
  _RO({ id: 'w19', name: 'Jaktrondo 6 mot 2 med byten', min: 10, max: 14, ages: '10+', src: 'icoach', orig: 'Ruta ca 12 × 12 m och en startkon 10 m utanför', org: 'Sex håller bollen. Jagarna står parvis vid startkonen.', rules: 'Tränaren spelar in och ett par springer in och jagar i tio sekunder, sedan kommer nästa par. Paret som vinner flest bollar vinner.', points: ['Full intensitet i tio sekunder', 'Pressa i par: en på bollen, en stänger', 'Bollhållarna: få touch och rörelse'] }),
  _RO({ id: 'w20', name: '3 mot 1 i ruta', min: 4, max: 16, ages: '7+', orig: 'Ruta ca 7 × 7 m, tre runt kanten och en inne', src: 'icoach', org: 'Tre spelare håller bollen mot en i mitten. Flera rutor bredvid varandra.', rules: 'Passa förbi mittspelaren. Spelaren utan boll flyttar sig så att den alltid är spelbar. Den som tappar bollen går in.', points: ['Rör dig till det hörn som ger en passningsväg', 'Passa på den fot som är längst bort', 'Mittspelaren: stäng en passningsväg i taget'], harder: 'Två touch eller bara svaga foten' }),
  // ---- Dueller ----
  _DU({ id: 'w21', name: '1 mot 1 och avslut', min: 2, max: 20, ages: '7+', src: 'fa_1v1', orig: 'Konmål eller småmål, grupper om två eller tre', org: 'Försvararen står vid målet med bollen, anfallaren en bit ut.', rules: 'Försvararen passar till anfallaren och kliver ut. Anfallaren försöker göra mål. Byt roller efter varje försök. Lägg till en målvakt för att göra det svårare.', points: ['Första touchen framåt', 'Finta och gå åt andra hållet', 'Välj avslut efter var målet är öppet'], easier: 'Större mål', harder: 'Tidsgräns eller touchgräns för anfallaren' }),
  _DU({ id: 'w22', name: 'Reaktionsduell 1 mot 1', min: 4, max: 16, ages: '8+', src: 'icoach', orig: 'Två mål mittemot varandra, två spelare sida vid sida i mitten, tränaren med bollar vid sidan', org: 'Varje spelare anfaller ett eget mål.', rules: 'Tränaren spelar in bollen. Den som är först på bollen anfaller sitt mål, den andra försvarar. Byt spelare efter varje duell.', points: ['Reagera på passningen, inte på signalen', 'Skydda bollen när du vänder', 'Försvararen: snabbt goal side'] }),
  _DU({ id: 'w23', name: '2 mot 1 blir 2 mot 2', min: 6, max: 14, ages: '9+', src: 'icoach', orig: 'Mål med målvakt, två anfallare mot en försvarare, en andra försvarare som startar vid sidan', org: 'Anfallarna startar 2 mot 1. Den andra försvararen startar tre sekunder senare.', rules: 'Anfallarna försöker göra mål innan den andra försvararen hinner hem. Vinner försvararna bollen passar de till tränaren för en poäng.', points: ['Driv mot försvararen för att binda honom', 'Passa när försvararen kliver', 'Avsluta snabbt innan överläget försvinner'] }),
  _DU({ id: 'w24', name: 'Duell med ryggen mot mål', min: 4, max: 12, ages: '10+', orig: 'Mål med målvakt, en anfallare med ryggen mot mål och en försvarare bakom, en passare 20 m ut', src: 'icoach', org: 'Passaren spelar in till anfallaren, som har försvararen i ryggen.', rules: 'Anfallaren ska vända och avsluta. Försvararen som vinner bollen spelar tillbaka till passaren för en poäng. Byt roller efter tre försök.', points: ['Känn försvararen med kroppen innan bollen kommer', 'Vänd åt det håll försvararen inte står', 'Avsluta snabbt efter vändningen'] }),
  _DU({ id: 'w25', name: '1 mot 1 mot fyra portar', min: 2, max: 16, ages: '7+', orig: 'Ruta med en konport mitt på varje sida', src: 'fa_dare', org: 'En anfallare med boll mot en försvarare.', rules: 'Anfallaren får poäng genom att driva genom valfri port. Försvararen som vinner bollen anfaller direkt. Spela i 45 sekunder och byt.', points: ['Finta åt ett håll och gå mot en annan port', 'Byt tempo', 'Försvararen: stäng den närmaste porten'] }),
  _DU({ id: 'w26', name: 'Sprintduell runt käppen', min: 4, max: 14, ages: '9+', src: 'icoach', orig: 'Mål med målvakt, två käppar 30 m ut, tränaren med bollar', org: 'Två spelare står vid varsin käpp med ryggen mot mål.', rules: 'Tränaren spelar ut en boll mot mål. Båda sprintar runt sin käpp. Den som är först på bollen anfaller, den andra försvarar.', points: ['Explosiv start runt käppen', 'Skydda bollen när du kommer först', 'Avsluta innan försvararen kommer ikapp'] }),
);
_AN('w01', [_Z(10, 6, 80, 52)], { j1: [50, 61, 'T'], a1: [20, 16], a2: [40, 30], a3: [64, 14], a4: [78, 40], a5: [30, 48], a6: [56, 46] }, [
  ['Alla dribblar i rutan. Tränaren visar en färg', {}, 'a1'],
  ['Grönt: full fart', { a1: [32, 20], a2: [52, 24], a3: [74, 22], a4: [70, 50], a5: [18, 40], a6: [44, 52] }, 'a1'],
  ['Gult: sakta med små touch', { a1: [36, 22], a2: [56, 26], a3: [76, 26], a4: [66, 50], a5: [18, 36], a6: [40, 50] }, 'a1'],
  ['Rött: stoppa bollen med sulan', {}, 'a1'],
  ['Grönt igen – byt riktning', { a1: [26, 14], a2: [46, 36], a3: [62, 16], a4: [78, 42], a5: [28, 30], a6: [54, 44] }, 'a1'],
]);
_AN('w02', [_Z(10, 6, 80, 52)], { a1: [24, 20], a2: [44, 14], a3: [70, 18], a4: [66, 44], a5: [26, 46], a6: [50, 32], b1: [40, 26, 'P'], b2: [56, 48, 'P'] }, [
  ['Alla dribblar, två pirater jagar', {}, 'a1'],
  ['Piraterna jagar närmaste boll', { b1: [30, 22], b2: [62, 44], a1: [18, 24], a4: [74, 40] }, 'a1'],
  ['a1 skyddar bollen med kroppen', { a1: [16, 30], b1: [22, 28] }, 'a1'],
  ['Piraten sparkar ut bollen', { b1: [18, 30] }, [6, 32]],
  ['a1 blir ny pirat – piraten tar bollen', { a1: [12, 30], b1: [8, 32] }, 'b1'],
]);
_AN('w03', [_Z(30, 4, 40, 56), _Z(30, 26, 40, 12)], { b1: [50, 32], a1: [40, 56], a2: [60, 58] }, [
  ['Dribbla genom kanalen – försvararen tar svansar i mittzonen', {}, 'a1'],
  ['a1 dribblar mot stöldzonen', { a1: [42, 44] }, 'a1'],
  ['Försvararen kommer – a1 byter tempo', { a1: [36, 34], b1: [44, 32] }, 'a1'],
  ['Förbi! a1 accelererar', { a1: [40, 20], b1: [40, 30] }, 'a1'],
  ['Framme – ett liv. a2 startar', { a1: [40, 8], a2: [58, 46] }, 'a2'],
  ['a1 dribblar tillbaka på utsidan', { a1: [76, 16], a2: [60, 38], b1: [52, 32] }, 'a2'],
]);
_AN('w04', [_Z(10, 6, 80, 52)], { a1: [30, 20], a2: [50, 14], a3: [50, 30], a4: [72, 22], a5: [28, 44], a6: [66, 46] }, [
  ['Alla har boll – skydda din och peta ut andras', {}, 'a1'],
  ['a3 jagar a1:s boll', { a3: [40, 26], a1: [26, 22] }, 'a1'],
  ['a1 skyddar med kroppen', { a1: [22, 18], a3: [28, 22] }, 'a1'],
  ['a3 kommer runt och petar ut bollen', { a3: [22, 14] }, [6, 12]],
  ['a1 gör en snabb uppgift utanför och kommer tillbaka', { a1: [7, 14] }, [7, 13]],
]);
_AN('w05', [_Z(10, 6, 80, 52)], { b1: [50, 32, 'K'], a1: [24, 18], a2: [40, 44], a3: [68, 20], a4: [76, 46], a5: [56, 14] }, [
  ['Kullaren jagar. Den som kullas står bredbent', {}, 'a1'],
  ['b1 kullar a2 – a2 står still', { b1: [42, 40] }, 'a1'],
  ['a1 dribblar fram till a2', { a1: [34, 38], b1: [56, 34] }, 'a1'],
  ['Passning mellan benen – a2 är fri', {}, [44, 50]],
  ['a1 hämtar bollen och leken fortsätter', { a1: [44, 50], a2: [30, 40] }, 'a1'],
]);
_AN('w06', [_Z(4, 6, 12, 52), _Z(84, 6, 12, 52), _C(10, 20), _C(10, 44), _C(90, 20), _C(90, 44)], { a1: [30, 20], a2: [30, 44], a3: [46, 32], a4: [20, 32], b1: [70, 20], b2: [70, 44], b3: [56, 32], b4: [80, 32] }, [
  ['Driv in i motståndarnas zon och ta en kon', {}, 'a1'],
  ['a1 driver framåt', { a1: [48, 18], b3: [54, 24], b1: [64, 20] }, 'a1'],
  ['a1 passar till a2 i fri yta', { a2: [56, 44], b2: [66, 40] }, 'a2'],
  ['a2 driver in i zonen', { a2: [84, 44], b2: [78, 46] }, 'a2'],
  ['Konen tagen – poäng! Ny start från mitten', { a2: [90, 42] }, 'a2'],
]);
_AN('w07', [..._sq(30, 14, 70, 50)], { a1: [30, 50, 'A'], a2: [30, 14, 'B'], a3: [70, 14, 'C'], a4: [70, 50, 'D'], a5: [24, 56, 'A'] }, [
  ['Fyra hörn, kö vid A', {}, 'a1'],
  ['A till B som kommer emot', { a2: [32, 22] }, 'a2'],
  ['B lägger tillbaka – väggspel', { a1: [32, 40] }, 'a1'],
  ['A slår djupt till C', { a3: [68, 18] }, 'a3'],
  ['C till D', { a4: [68, 46] }, 'a4'],
  ['D till A-kön. Alla följer sin passning', { a1: [30, 16], a2: [66, 14], a3: [70, 46], a4: [32, 52] }, 'a5'],
]);
_AN('w08', [_C(30, 50), _C(70, 50), _C(50, 14)], { a1: [30, 50], a2: [70, 50], a3: [50, 14], a4: [24, 54] }, [
  ['Triangel – passa och följ efter din passning', {}, 'a1'],
  ['a1 till a3', { a1: [40, 32] }, 'a3'],
  ['a3 till a2 – a1 springer till a3:s kon', { a1: [48, 16], a3: [62, 32] }, 'a2'],
  ['a2 till a4 vid startkonen', { a3: [68, 48], a2: [52, 50] }, 'a4'],
  ['a4 till a1 – nytt varv', { a4: [30, 50], a2: [36, 52] }, 'a1'],
]);
_AN('w09', [_C(50, 58), _C(26, 32), _C(74, 32), _C(50, 6)], { a1: [50, 56, 'A'], a2: [26, 32, 'B'], a3: [74, 32, 'C'], a4: [50, 8, 'D'] }, [
  ['Romb: A, B, C och D', {}, 'a1'],
  ['A till B som kommer emot', { a2: [32, 36] }, 'a2'],
  ['B lägger av direkt till C – tredje man', { a3: [66, 32] }, 'a3'],
  ['C slår djupt till D', { a4: [50, 12] }, 'a4'],
  ['D vänder och driver tillbaka', { a4: [50, 40] }, 'a4'],
  ['Alla roterar en kon', { a1: [26, 32], a2: [74, 32], a3: [50, 8], a4: [50, 56] }, 'a4'],
]);
_AN('w10', [_Z(40, 4, 20, 56)], { a1: [12, 20], a2: [88, 20], a3: [12, 44], a4: [88, 44], b1: [50, 32, 'S'] }, [
  ['Långa passningar över mittzonen', {}, 'a1'],
  ['a1 slår långt till a2', { b1: [50, 22] }, 'a2'],
  ['a2 tar ner bollen med ett touch', { a2: [84, 22] }, 'a2'],
  ['Lång passning tillbaka till a1', { b1: [50, 24] }, 'a1'],
  ['Störaren byter rad – a3 och a4 kör', { b1: [50, 42] }, 'a3'],
  ['a3 slår långt till a4', {}, 'a4'],
]);
_AN('w11', [_C(24, 16), _C(30, 16), _C(60, 12), _C(66, 12), _C(40, 40), _C(46, 40), _C(72, 44), _C(78, 44), _C(20, 50), _C(26, 50)], { a1: [27, 24], a2: [27, 8], b1: [43, 48], b2: [43, 32] }, [
  ['I par: passa genom så många portar som möjligt på en minut', {}, 'a1'],
  ['a1 passar genom porten till a2', {}, 'a2'],
  ['a2 driver mot nästa port, a1 springer runt', { a2: [63, 6], a1: [63, 20], b1: [75, 50], b2: [75, 38] }, 'a2'],
  ['Passning genom porten – två portar', {}, 'a1'],
  ['Vidare mot nästa ledig port', { a1: [43, 32], a2: [43, 46], b1: [23, 56], b2: [23, 44] }, 'a1'],
]);
_AN('w12', [], { a1: [50, 58, 'A'], a2: [50, 32, 'B'], a3: [50, 6, 'C'], b1: [50, 24] }, [
  ['A spelar till B, med en passiv försvarare bakom', {}, 'a1'],
  ['B scannar och tar emot på bakre foten', { a2: [46, 34] }, 'a2'],
  ['B vänder bort från försvararen', { a2: [38, 24], b1: [48, 26] }, 'a2'],
  ['B spelar till C', {}, 'a3'],
  ['C spelar tillbaka till A – alla roterar', { a1: [50, 32], a2: [50, 6], a3: [50, 58] }, 'a1'],
]);
_AN('w13', [_Z(24, 10, 52, 44)], { a1: [24, 22], a2: [24, 42], a3: [44, 10], a4: [62, 10], a5: [76, 26], a6: [60, 54], j1: [48, 32], b1: [38, 26], b2: [58, 38] }, [
  ['6 mot 2 med en flytande spelare i mitten', {}, 'a1'],
  ['a1 till den flytande genom mitten – poäng', { b1: [42, 28] }, 'j1'],
  ['Flytande lägger ut till a5', { b2: [64, 30] }, 'a5'],
  ['a5 till a4', { b2: [62, 18] }, 'a4'],
  ['Tillbaka in till den flytande', { j1: [52, 26], b1: [48, 30] }, 'j1'],
  ['Ut till a6 på andra sidan', { b2: [60, 44] }, 'a6'],
]);
_AN('w14', [..._sq(30, 12, 70, 52), _C(50, 32)], { a1: [30, 22], a2: [46, 12], a3: [70, 24], a4: [64, 52], a5: [34, 52], b1: [44, 28], b2: [56, 36] }, [
  ['5 mot 2: passningar ger poäng, träffa konen ger två', {}, 'a1'],
  ['a1 till a2', { b1: [44, 18] }, 'a2'],
  ['a2 till a3', { b1: [56, 20], b2: [62, 30] }, 'a3'],
  ['a3 till a4', { b2: [62, 44] }, 'a4'],
  ['Lucka! a4 träffar konen – två poäng', {}, [50, 32]],
]);
_AN('w15', [_Z(4, 14, 40, 36), _Z(56, 8, 40, 48), _C(24, 26), _C(24, 38), _C(76, 24), _C(76, 40)], { j1: [6, 32], j2: [24, 32], j3: [42, 32], j4: [16, 20], a1: [14, 42], a2: [32, 22], b1: [30, 38], b2: [16, 28], j5: [58, 32], j6: [76, 32], j7: [94, 32], j8: [66, 14], a3: [64, 22], a4: [86, 44], a5: [70, 44], b3: [68, 36], b4: [84, 22], b5: [82, 36] }, [
  ['Två zoner: 2 mot 2 + 4 och 3 mot 3 + 4', {}, 'j1'],
  ['Ändspelaren startar till a1', { b2: [14, 34] }, 'a1'],
  ['a1 till den fria neutrala', { b1: [22, 38] }, 'j4'],
  ['Genom mittspelaren mellan dockorna – poäng', {}, 'j2'],
  ['Vidare till andra änden', { a2: [34, 26], b1: [30, 32] }, 'j3'],
  ['Blått bryter och måste nå motsatt ände för att ta över', { b1: [38, 30] }, 'b1'],
]);
_AN('w16', [_Z(18, 6, 64, 52)], { a1: [26, 16], a2: [70, 14], a3: [74, 46], a4: [28, 48], b1: [42, 24], b2: [58, 22], b3: [60, 42], b4: [40, 40], j1: [50, 12, 'V'], j2: [78, 30, 'V'], j3: [50, 52, 'V'], j4: [22, 32, 'V'] }, [
  ['Orange och vitt håller bollen, blått jagar', {}, 'a1'],
  ['a1 till j1', { b1: [46, 16] }, 'j1'],
  ['j1 till a2', { b2: [64, 16] }, 'a2'],
  ['Blått vinner bollen och ropar "orange!"', { b2: [68, 15] }, 'b2'],
  ['Nu spelar blått och orange – vitt jagar', { j1: [56, 20], j2: [70, 24], b1: [40, 30] }, 'b2'],
  ['b2 till a3', { j3: [64, 44] }, 'a3'],
]);
_AN('w17', [_Z(6, 6, 88, 52), _L(16, 6, 16, 58), _L(84, 6, 84, 58)], { a1: [30, 20], a2: [40, 44], a3: [56, 28], a4: [70, 40], b1: [38, 30], b2: [52, 40], b3: [66, 22], b4: [76, 34] }, [
  ['Poäng: passa till en lagkamrat i motståndarnas slutzon', {}, 'a1'],
  ['a1 till a3', { b3: [62, 26], b1: [44, 26] }, 'a3'],
  ['a4 löper in i slutzonen', { a4: [88, 46], b4: [80, 40] }, 'a3'],
  ['Passning in – kontrollerad mottagning: poäng', {}, 'a4'],
  ['Ny start från mitten med blått', { a4: [70, 40] }, 'b2'],
]);
_AN('w18', [_Z(10, 6, 80, 52), _C(36, 20), _C(42, 20), _C(58, 44), _C(64, 44), _C(30, 28), _C(30, 36), _C(70, 28), _C(70, 36)], { a1: [20, 14], a2: [56, 12], a3: [80, 26], a4: [78, 50], a5: [44, 54], a6: [18, 46], b1: [40, 28], b2: [58, 34], b3: [46, 40] }, [
  ['6 mot 3: spela eller driv genom en konport för poäng', {}, 'a1'],
  ['a1 till a2', { b1: [46, 20] }, 'a2'],
  ['a2 till a3', { b1: [58, 22], b2: [66, 30] }, 'a3'],
  ['a3 hittar a5 – försvararna flyttar', { b3: [52, 48], b2: [64, 38] }, 'a5'],
  ['Passning genom porten till a4 – poäng', { a4: [64, 52] }, 'a4'],
]);
_AN('w19', [..._sq(30, 10, 70, 54), _C(50, 62)], { a1: [30, 22], a2: [42, 10], a3: [62, 10], a4: [70, 34], a5: [58, 54], a6: [34, 48], b1: [46, 62], b2: [54, 62], b3: [40, 62], b4: [60, 62] }, [
  ['Två jagare springer in när tränaren spelar in', {}, 'a6'],
  ['Jagarna går in och pressar', { b1: [38, 40], b2: [50, 38] }, 'a1'],
  ['a1 till a2', { b1: [36, 24] }, 'a2'],
  ['a2 till a4', { b2: [60, 26] }, 'a4'],
  ['Tio sekunder – nästa par springer in', { b1: [34, 62], b2: [66, 62], b3: [46, 40], b4: [60, 34] }, 'a4'],
]);
_AN('w20', [..._sq(32, 14, 68, 50)], { a1: [32, 30], a2: [50, 14], a3: [68, 34], b1: [50, 32] }, [
  ['3 mot 1 – passa förbi mittspelaren', {}, 'a1'],
  ['a1 till a2', { b1: [44, 24] }, 'a2'],
  ['a1 flyttar för att bli spelbar igen', { a1: [34, 46] }, 'a2'],
  ['a2 till a3', { b1: [56, 24] }, 'a3'],
  ['a3 till a1 förbi mittspelaren', { b1: [50, 38] }, 'a1'],
  ['Mittspelaren bryter nästa – byt plats', { b1: [38, 46] }, 'b1'],
]);
_AN('w21', [_G(50, 4)], { b1: [50, 22], a1: [50, 52] }, [
  ['Försvararen spelar till anfallaren', {}, 'b1'],
  ['Mottagning – försvararen kliver ut', { b1: [50, 32], a1: [50, 48] }, 'a1'],
  ['Finta åt vänster', { a1: [44, 40], b1: [46, 34] }, 'a1'],
  ['Ut åt höger förbi försvararen', { a1: [58, 28], b1: [48, 32] }, 'a1'],
  ['Avslut', {}, [52, 4]],
  ['Byt roller', { a1: [50, 22], b1: [50, 52] }, 'a1'],
]);
_AN('w22', [_G(50, 2), _G(50, 62)], { a1: [44, 40], b1: [56, 40], j1: [94, 32, 'T'] }, [
  ['Sida vid sida – tränaren spelar in', {}, 'j1'],
  ['Båda reagerar – blå först på bollen', { b1: [62, 30], a1: [54, 32] }, 'b1'],
  ['Blå vänder mot sitt mål, orange försvarar', { b1: [60, 40], a1: [56, 46] }, 'b1'],
  ['Blå tar sig förbi', { b1: [54, 54], a1: [60, 48] }, 'b1'],
  ['Avslut', {}, [50, 62]],
]);
_AN('w23', [..._BOX], { g1: [50, 5], a1: [40, 52], a2: [60, 52], b1: [50, 26], b2: [92, 40] }, [
  ['2 mot 1 – andra försvararen startar efter tre sekunder', {}, 'a1'],
  ['a1 driver mot försvararen', { a1: [44, 38], b1: [46, 30] }, 'a1'],
  ['Passning till a2 när försvararen kliver', { a2: [60, 34], b2: [80, 36] }, 'a2'],
  ['a2 driver – andra försvararen hinner tillbaka', { a2: [58, 22], b2: [68, 26], b1: [52, 24] }, 'a2'],
  ['a2 lägger in till a1', { a1: [44, 16], g1: [48, 5] }, 'a1'],
  ['Mål', {}, [46, 2]],
]);
_AN('w24', [..._BOX], { g1: [50, 5], a1: [50, 26], b1: [50, 20], a2: [50, 56, 'P'] }, [
  ['Anfallaren har ryggen mot mål och försvararen bakom sig', {}, 'a2'],
  ['Passning in till anfallaren', { a1: [50, 28] }, 'a1'],
  ['Känn försvararen och vänd ut åt sidan', { a1: [40, 24], b1: [45, 21] }, 'a1'],
  ['Vändning klar – avslut', { a1: [38, 18] }, [44, 2]],
  ['Byt roller efter tre försök', { a1: [50, 20], b1: [50, 26] }, [44, 2]],
]);
_AN('w25', [_C(44, 8), _C(56, 8), _C(44, 56), _C(56, 56), _C(12, 26), _C(12, 38), _C(88, 26), _C(88, 38)], { a1: [40, 36], b1: [54, 30] }, [
  ['1 mot 1: driv genom någon av de fyra portarna', {}, 'a1'],
  ['a1 driver mot vänsterporten', { a1: [28, 32], b1: [34, 32] }, 'a1'],
  ['Försvararen stänger – a1 vänder', { a1: [34, 42], b1: [30, 36] }, 'a1'],
  ['a1 accelererar mot nedre porten', { a1: [48, 50], b1: [40, 46] }, 'a1'],
  ['Genom porten – poäng', { a1: [50, 60] }, 'a1'],
]);
_AN('w26', [..._BOX, _C(40, 58), _C(60, 58)], { g1: [50, 5], a1: [40, 48], b1: [60, 48], j1: [50, 40, 'T'] }, [
  ['Tränaren spelar ut bollen – båda rundar sin käpp', {}, 'j1'],
  ['Sprint runt käpparna', { a1: [40, 60], b1: [60, 60] }, [50, 26]],
  ['Orange först – anfaller mot mål', { a1: [48, 28], b1: [56, 34] }, 'a1'],
  ['Blå jagar ikapp', { a1: [48, 16], b1: [52, 20] }, 'a1'],
  ['Avslut', { g1: [46, 5] }, [42, 2]],
]);

const _FN = (o) => _W(Object.assign({ cat: 'fin', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '9+', src: 'icoach' }, o));
const _SP = (o) => _W(Object.assign({ cat: 'spel', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Smålagsspel', ages: '10+', level: 'B', src: 'icoach' }, o));
const _PR = (o) => _W(Object.assign({ cat: 'press', phase: 'Försvar', stage: 'Återerövring', type: 'Rondo', ages: '10+', level: 'B', src: 'icoach' }, o));
const _DF = (o) => _W(Object.assign({ cat: 'def', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Duell (1 mot 1, 2 mot 2)', ages: '10+', level: 'B', src: 'icoach' }, o));
BANK.push(
  // ---- Avslut ----
  _FN({ id: 'w27', name: 'Kombinationsavslut i rotation', min: 10, max: 16, src: 'sx_combo', orig: 'Två mål med målvakter ca 30 m isär, tre flaggor i mitten och en kon utanför varje ytterflagga', org: 'Spelare 1 startar i hörnet med boll, spelare 2 vid mittflaggan och spelare 3 vid konen.', rules: '1 spelar till 2, som kommer mot och lägger tillbaka. 1 slår till 3, som lägger av till 2 när 2 rundar flaggan. 2 avslutar direkt. Alla roterar ett steg. Samma mönster åt båda hållen.', points: ['Tajma löpningen runt flaggan', 'Läggningen ska ge ett rent direktskott', 'Kroppen över bollen och landa på skottfoten'], harder: 'Allt på ett touch' }),
  _FN({ id: 'w28', name: 'Inlägg och avslut 4 mot 3', min: 10, max: 16, level: 'B', ages: '11+', orig: 'Zon framför mål med målvakt, numrerade käppar med bollar runt straffområdet', org: 'Fyra anfallare framför straffområdet, tre försvarare i boxen och inläggare vid käpparna.', rules: 'Tränaren ropar ett nummer, och inläggaren vid den käppen slår in. Anfallarna löper in och försöker göra mål. Byt försvarare efter tre omgångar.', points: ['Löparna fyller främre stolpen, bortre stolpen och straffpunkten', 'Tajma löpningen mot inlägget', 'Försvararna: se både boll och spelare'] }),
  _FN({ id: 'w29', name: 'Väggspel och avslut', min: 6, max: 16, orig: 'Mål med målvakt, två köer ca 25 m ut och en väggspelare på varje sida av straffområdet', org: 'Köerna turas om, en från vänster och en från höger.', rules: 'Spelaren driver mot väggspelaren, spelar på honom och får tillbaka bollen i djupled. Avsluta på första eller andra touchen. Väggspelaren byts varannan minut.', points: ['Passa i rätt tempo till väggen', 'Löp direkt efter passningen', 'Avsluta lågt i hörnen'] }),
  _FN({ id: 'w30', name: 'Från 1 mot 0 till 1 mot 2 med kontring', min: 6, max: 12, level: 'B', orig: 'Mål med målvakt, positionerna A, B och C, en käpp i straffområdet och ett småmål för kontringen', org: 'A anfaller. B och C kliver in som försvarare i steg.', rules: 'Steg 1: A dribblar, fintar och avslutar. Steg 2: 1 mot 1 mot B. Steg 3: 1 mot 2 mot B och C. Vinner försvararna bollen kontrar de mot småmålet.', points: ['Våga utmana även i underläge', 'Avsluta så fort du har ett läge', 'Försvararna: ställ om direkt mot småmålet'] }),
  _FN({ id: 'w31', name: '3 mot 2 i dubbelt straffområde', min: 7, max: 14, level: 'B', orig: 'Dubbelt straffområde med mål och målvakt i båda ändar', org: 'Tre anfallare mot två försvarare.', rules: 'Anfallarna försöker göra mål. Vinner försvararna bollen kontrar de mot andra målet. Byt roller efter varje omgång.', points: ['Driv för att binda en försvarare', 'Spela till den fria spelaren', 'Avsluta innan försvaret hinner flytta'] }),
  _FN({ id: 'w32', name: 'Snabbavslut efter vändning', min: 4, max: 12, orig: 'Mål med målvakt, anfallare vid straffområdet, tränaren med bollar och en försvarare som jagar bakifrån', org: 'Tränaren spelar in till anfallaren. Försvararen startar en bit bakom.', rules: 'Anfallaren vänder på första touchen och avslutar innan försvararen hinner fram.', points: ['Öppna kroppen redan innan mottagning', 'Vänd med första touchen', 'Avsluta snabbt och lågt'] }),
  _FN({ id: 'w33', name: 'Cutback-avslut', min: 6, max: 14, orig: 'Mål med målvakt, en ytter vid kanten och två löpare utanför straffområdet', org: 'Yttern startar med bollen. En försvarare står i boxen.', rules: 'Yttern driver mot kortlinjen och slår en cutback. En löpare går mot främre stolpen, den andra mot straffpunkten. Avsluta direkt.', points: ['Yttern: titta upp innan du slår in', 'Löparna: kom i olika höjd', 'Direktavslut med insidan för precision'] }),
  _FN({ id: 'w34', name: 'Distansskott efter läggning', min: 4, max: 12, orig: 'Mål med målvakt, en läggare vid straffområdet och en kö 25 m ut', org: 'Läggaren står med ryggen mot mål vid straffområdet.', rules: 'Spelaren spelar in till läggaren, som lägger snett tillbaka. Skjut direkt från distans. Byt läggare efter tre skott.', points: ['Kroppen över bollen för ett lågt skott', 'Träffa mitt på bollen med vristen', 'Följ upp returen'] }),
  // ---- Spelövningar ----
  _SP({ id: 'w35', name: '8 mot 6 – spelvändning mot svaga sidan', min: 14, max: 14, src: 'fifa_8v6', orig: 'Yta 35 × 35 m med två småmål i varje ände, bollar runt planen', org: 'Ett lag om åtta mot ett lag om sex. Tränaren startar med en passning.', rules: 'Laget med boll anfaller valfritt småmål i motsatt ände. Laget som vinner bollen anfaller direkt. Efter mål eller boll ut startar det andra laget snabbt med en ny boll.', points: ['Locka över försvaret och vänd snabbt till svaga sidan', 'Skapa 1 mot 1 eller 2 mot 1 på svaga sidan', 'Bredd, djup och överlapp runt bollhållaren'], type: 'Spelövning med riktning' }),
  _SP({ id: 'w36', name: '4 mot 4 + 3 mot fyra småmål', min: 11, max: 11, src: 'once_esp', orig: 'Kvadrat med två småmål på två av sidorna, 4 mot 4 och tre neutrala', org: 'Anfallarna har två inne och två på kanterna. En neutral inne och två neutrala vid målen spelar alltid med laget som har bollen.', rules: 'Mål räknas bara direkt efter en läggning från en neutral vid målen. De neutrala vid målen har ett touch. Vid bollvinst byter lagen roller och kantspelarna går in.', points: ['Använd de neutrala för att skapa lägen', 'Tajma läggningen och avsluta på första touchen', 'Försvararna: kompakt och stäng passningen till de neutrala'] }),
  _SP({ id: 'w37', name: 'Från 1 mot 0 till 3 mot 3', min: 8, max: 14, orig: 'Kvadrat ca 30 × 30 m med mål och målvakt i båda ändar', org: 'Två lag. Varje anfall lägger till en spelare: 1 mot 0, 1 mot 1, 2 mot 1, 2 mot 2 och 3 mot 3.', rules: 'Ny start från målvakten efter mål eller boll ut. Laget som vinner bollen anfaller direkt.', points: ['Ta beslut snabbt när överläget finns', 'Ställ om direkt vid bollvinst', 'Kommunicera vem som tar vem'] }),
  _SP({ id: 'w38', name: 'Från 4 mot 1 till 5 mot 5', min: 10, max: 14, orig: 'Kvadrat ca 30 × 30 m med mål och målvakt i båda ändar', org: 'Fyra anfallare startar mot en försvarare. Efter varje anfall kommer en ny försvarare in.', rules: 'Anfallarna anfaller mot mål tills det är 5 mot 5. Vinner försvararna bollen kontrar de mot motsatt mål.', points: ['Utnyttja överläget innan det försvinner', 'Försvararna: fördröj och vänta på hjälp', 'Ställ om direkt när bollen byter lag'] }),
  _SP({ id: 'w39', name: 'Spel mot fyra mål', min: 10, max: 14, orig: 'Plan med två mål i varje ände, långt isär', org: 'Två lag om 5–7. Varje lag anfaller två mål och försvarar två.', rules: 'Mål i valfritt av motståndarnas två mål. Mål efter en spelvändning ger dubbla poäng.', points: ['Locka till ena sidan och vänd', 'Bred med en spelare på varje sida', 'Försvaret: flytta över tillsammans'] }),
  _SP({ id: 'w40', name: 'Bollinnehav och femsekundersanfall', min: 12, max: 18, src: 'veo', stage: 'Kontring', type: 'Spelövning med riktning', orig: 'Halvplan eller hel plan, mål med målvakt', org: 'Laget med boll håller den i egen halva mot passiva försvarare.', rules: 'På tränarens signal har laget fem sekunder på sig att ta sig in i motståndarhalvan och göra mål. Yngre spelare får 8–10 sekunder.', points: ['Var redo att gå framåt innan signalen', 'Första passningen framåt direkt', 'Löpningar i djupled runt bollen'] }),
  // ---- Press och omställning ----
  _PR({ id: 'w41', name: '5 mot 2 – vinn bollen inom sex passningar', min: 7, max: 14, src: 'st_rondo', orig: 'Rondo med fem anfallare och två försvarare', org: 'Fem håller bollen runt rutan. Två försvarare pressar.', rules: 'Försvararna ska vinna bollen innan laget har slagit sex passningar. Lyckas de byter de in sig. Annars får laget med boll en poäng.', points: ['Aggressiv press direkt', 'En pressar, en stänger nästa passning', 'Hög intensitet – korta perioder'] }),
  _PR({ id: 'w42', name: '6 mot 4 med kontring genom konportar', min: 10, max: 10, orig: 'Ruta ca 20 × 20 m och fyra konportar 3 m utanför', org: 'Sex håller bollen mot fyra.', rules: 'Vinner de fyra bollen ska de kontra genom en yttre konport. Laget med sex motpressar direkt.', points: ['Vid bollvinst: titta direkt mot portarna', 'Laget med sex: närmaste pressar, resten stänger portarna', 'Kort och kompakt när ni försvarar'] }),
  _PR({ id: 'w43', name: 'Från 3 mot 5 till 7 mot 5', min: 13, max: 16, stage: 'Omställning till anfall', type: 'Spelövning med riktning', phase: 'Omställning', orig: 'Plan ca 40 × 30 m med en mittzon på 20 × 15 m, stort mål med målvakt och småmål i motsatt ände', org: 'Fem håller bollen i mittzonen mot tre pressare. Fyra av pressarnas lagkamrater väntar utanför.', rules: 'Vinner pressarna bollen blir det 7 mot 5 på hela planen mot det stora målet. Laget med fem anfaller småmålen om de vinner tillbaka bollen.', points: ['Pressa ihop som tre', 'Vid bollvinst: bredda direkt', 'Snabbt avslut innan motståndet organiserar sig'] }),
  _PR({ id: 'w44', name: 'Pressa i par mot kanten', min: 6, max: 12, stage: 'Förhindra speluppbyggnad', type: 'Överlägsenhet (t.ex. 3 mot 2)', orig: 'Kanal ca 30 m bred med en kantzon på varje sida', org: 'Fyra anfallare mot två försvarare.', rules: 'Anfallarna får en poäng för att driva över bortre linjen. Försvararna får två poäng för bollvinst i en kantzon.', points: ['Pressa från insidan och styr utåt', 'Den andra försvararen stänger vägen tillbaka in', 'Kliv in när bollen är på väg'] }),
  _PR({ id: 'w45', name: 'Motpress 4 mot 2 – vinn och driv ut', min: 6, max: 12, orig: 'Ruta ca 12 × 12 m, tre par', org: 'Två par håller bollen mot det tredje paret i mitten.', rules: 'Bollvinsten räknas bara om paret i mitten tar sig ut ur rutan med bollen. Paret som tappade bollen motpressar direkt.', points: ['Motpressa på första sekunden', 'Stäng vägen ut ur rutan', 'Paret i mitten: ta bollen ut snabbt'] }),
  _PR({ id: 'w46', name: 'Pressa målvaktens uppspel', min: 9, max: 14, stage: 'Förhindra speluppbyggnad', type: 'Spelövning med riktning', ages: '12+', orig: 'Halvplan med mål och målvakt, uppbyggande lag med fem spelare mot tre pressare', org: 'Blått bygger upp från målvakten. Orange pressar.', rules: 'Orange får en poäng för bollvinst inom åtta sekunder och tre poäng för mål efter bollvinst. Blått får en poäng för att driva över mittlinjen.', points: ['Pressa med en båge så att en sida stängs', 'Fäll ihop vid kanten', 'Avsluta snabbt efter bollvinst'] }),
  // ---- Försvara mål ----
  _DF({ id: 'w47', name: '1 mot 1: styr anfallaren bort från mål', min: 6, max: 12, src: 'fifa_1v1d', orig: 'Två tredjedelar av halvplan, mål med målvakt, zoner på 10 × 10 m och ett småmål bakom försvararen', org: 'En passare med bollar, en anfallare och en försvarare per zon.', rules: 'Passaren spelar till anfallaren och försvararen kliver ut samtidigt. Anfallaren försöker göra mål i stora målet. Vinner försvararen bollen spelar den in i småmålet. Rotera efter varje försök.', points: ['Låg, sidställd kropp som tvingar anfallaren utåt', 'Var balanserad när anfallaren tar emot', 'Bromsa med korta steg'] }),
  _DF({ id: 'w48', name: '1 mot 2: försvara i underläge', min: 5, max: 8, src: 'fifa_1v2', stage: 'Förhindra speluppbyggnad', orig: 'Yta 20 × 10 m med ett småmål i ena änden och en startkon i andra', org: 'Två passare vid startkonen, två anfallare vid sidokonerna och en försvarare på mittlinjen.', rules: 'Passaren spelar till en av kanterna. Försvararen väljer att pressa eller vänta. Anfallarna försöker göra mål i småmålet. Rotera efter varje försök.', points: ['Vinkla pressen så att 1 mot 2 blir 1 mot 1', 'Backa diagonalt och stäng passningen', 'Kliv in vid en dålig mottagning'] }),
  _DF({ id: 'w49', name: 'Press och täckning 2 mot 2', min: 6, max: 12, orig: 'Mål med målvakt, två anfallare mot två försvarare, två småmål för kontring', org: 'Anfallarna startar 20 m ut.', rules: 'Anfallarna försöker göra mål. Närmaste försvarare pressar och den andra täcker snett bakom. Vinner försvararna bollen kontrar de mot småmålen.', points: ['Närmaste pressar, den andra täcker', 'Byt roller när bollen flyttas', 'Stäng vägen mot mål först'], type: 'Duell (1 mot 1, 2 mot 2)' }),
  _DF({ id: 'w50', name: 'Försvara inlägg 4 mot 3', min: 10, max: 14, ages: '12+', type: 'Avslutsövning', orig: 'Straffområde med målvakt, fyra försvarare, tre anfallare och en ytter på varje kant', org: 'Yttrarna turas om att driva och slå in.', rules: 'Försvararna faller med löpningarna och rensar. Rensning ut ur boxen ger en poäng, mål ger anfallarna två.', points: ['Fall som en linje när yttern driver', 'Se både boll och anfallare', 'Rensa högt och brett'] }),
  _DF({ id: 'w51', name: 'Backlinjen: kliv upp och fall', min: 8, max: 12, ages: '13+', stage: 'Förhindra speluppbyggnad', type: 'Matchlikt spel', orig: 'Halvplan med mål och målvakt, fyra försvarare, två anfallare och tränaren med bollar', org: 'Tränaren har bollen framför backlinjen. Anfallarna försöker löpa in bakom.', rules: 'Är bollen pressad kliver linjen upp. Är bollen fri faller linjen tillsammans. Försvararna får en poäng för varje djupledsboll de vinner.', points: ['Läs om bollen är pressad eller fri', 'Rör er som en linje', 'Vänd och spring mot mål när bollen går i djupled'] }),
);
_AN('w27', [_G(50, 2), _G(50, 62), _C(28, 32), _C(50, 32), _C(72, 32)], { g1: [50, 5], g2: [50, 59], a1: [10, 54, '1'], a2: [50, 36, '2'], a3: [80, 32, '3'] }, [
  ['1 med boll, 2 vid mittflaggan, 3 vid konen', {}, 'a1'],
  ['1 till 2 som kommer emot', { a2: [44, 40] }, 'a2'],
  ['2 tillbaka till 1', { a1: [20, 48] }, 'a1'],
  ['1 slår till 3', { a3: [76, 30] }, 'a3'],
  ['2 rundar flaggan, 3 lägger av', { a2: [56, 24] }, 'a2'],
  ['Direktavslut', { g1: [46, 5] }, [44, 2]],
  ['Rotation: 1 blir 2, 2 blir 3, 3 hämtar bollen', { a1: [50, 36], a2: [80, 32], a3: [46, 6] }, [44, 2]],
]);
_AN('w28', [..._BOX], { g1: [50, 5], a1: [30, 30], a2: [44, 32], a3: [58, 30], a4: [72, 34], b1: [38, 16], b2: [50, 14], b3: [62, 16], j1: [8, 20, '1'], j2: [92, 20, '2'] }, [
  ['Tränaren ropar en siffra – inlägg därifrån', {}, 'j1'],
  ['Anfallarna löper in i boxen', { a1: [34, 16], a2: [46, 12], a3: [60, 10], a4: [70, 18], b1: [40, 10], b2: [52, 8] }, 'j1'],
  ['Inlägg från vänster', {}, 'a3'],
  ['Avslut vid bortre stolpen', { g1: [54, 5] }, [58, 2]],
  ['Nästa siffra: inlägg från höger', { a1: [30, 30], a2: [44, 32], a3: [58, 30], a4: [72, 34], b1: [38, 16], b2: [50, 14] }, 'j2'],
]);
_AN('w29', [..._BOX], { g1: [50, 5], a1: [30, 50, 'A'], a2: [44, 26, 'V'], a3: [70, 50, 'A'], a4: [56, 26, 'V'] }, [
  ['Två köer och en väggspelare på varje sida', {}, 'a1'],
  ['A driver och spelar på väggen', { a1: [34, 38] }, 'a2'],
  ['Väggspel tillbaka i djupled', { a1: [42, 16] }, 'a1'],
  ['Avslut', { g1: [46, 5] }, [44, 2]],
  ['Samma från höger', { a3: [66, 38], a1: [30, 50] }, 'a4'],
  ['Väggspel och avslut', { a3: [58, 16] }, 'a3'],
  ['Mål', { g1: [52, 5] }, [56, 2]],
]);
_AN('w30', [..._BOX, _G(50, 62)], { g1: [50, 5], a1: [50, 46, 'A'], b1: [40, 28, 'B'], b2: [60, 28, 'C'] }, [
  ['Steg 3: anfallaren mot två försvarare', {}, 'a1'],
  ['A driver mot boxen', { a1: [48, 34], b1: [42, 28], b2: [58, 28] }, 'a1'],
  ['Finta – försvararna dubblar', { a1: [54, 32], b2: [56, 30], b1: [50, 32] }, 'a1'],
  ['Blått vinner bollen', { b2: [55, 32] }, 'b2'],
  ['Kontring mot småmålet', { b2: [52, 50], a1: [54, 40] }, 'b2'],
  ['Mål i småmålet', {}, [50, 62]],
]);
_AN('w31', [_G(50, 2), _G(50, 62), _Z(24, 2, 52, 60)], { g1: [50, 5], g2: [50, 59], a1: [34, 48], a2: [50, 52], a3: [66, 48], b1: [42, 24], b2: [58, 24] }, [
  ['3 mot 2 mot mål', {}, 'a2'],
  ['a2 till a1', { b1: [38, 30] }, 'a1'],
  ['a1 driver och drar försvararen', { a1: [36, 32], b1: [38, 26], b2: [50, 24] }, 'a1'],
  ['Passning till den fria a3', { a3: [62, 22], b2: [56, 20] }, 'a3'],
  ['Avslut', { g1: [54, 5] }, [56, 2]],
  ['Nästa: blått vinner bollen och kontrar', { b1: [42, 38], a1: [38, 34] }, 'b1'],
  ['Mål i andra målet', { b1: [46, 50] }, [48, 62]],
]);
_AN('w32', [..._BOX], { g1: [50, 5], a1: [50, 30], b1: [60, 44], j1: [50, 52, 'T'] }, [
  ['Tränaren spelar in till anfallaren', {}, 'j1'],
  ['a1 möter bollen', { a1: [50, 34] }, 'a1'],
  ['Vändning på första touchen', { a1: [46, 26], b1: [56, 36] }, 'a1'],
  ['Försvararen jagar bakifrån', { a1: [44, 18], b1: [50, 26] }, 'a1'],
  ['Avslut innan försvararen hinner fram', { g1: [46, 5] }, [40, 2]],
]);
_AN('w33', [..._BOX], { g1: [50, 5], a1: [86, 40], a2: [40, 36], a3: [56, 40], b1: [60, 14] }, [
  ['Yttern med boll, två löpare utanför boxen', {}, 'a1'],
  ['Yttern driver mot kortlinjen', { a1: [76, 8], a2: [44, 24], a3: [56, 28] }, 'a1'],
  ['En löpare mot främre stolpen, en till straffpunkten', { a2: [58, 10], a3: [50, 18], b1: [62, 8] }, 'a1'],
  ['Cutback till straffpunkten', {}, 'a3'],
  ['Direktavslut', { g1: [48, 5] }, [44, 2]],
]);
_AN('w34', [..._BOX], { g1: [50, 5], a1: [50, 22, 'L'], a2: [50, 46] }, [
  ['Läggare vid straffområdet, skytt 25 m ut', {}, 'a2'],
  ['Passning in till läggaren', {}, 'a1'],
  ['Läggning snett tillbaka', { a2: [56, 34] }, 'a2'],
  ['Skott direkt från distans', { g1: [54, 5] }, [56, 2]],
  ['Byt läggare efter tre skott', { a2: [50, 22], a1: [52, 46] }, [56, 2]],
]);
_AN('w35', [_Z(10, 4, 80, 56), _G(32, 4), _G(68, 4), _G(32, 60), _G(68, 60)], { j1: [96, 60, 'T'], a1: [20, 50], a2: [40, 54], a3: [60, 54], a4: [80, 50], a5: [30, 36], a6: [50, 40], a7: [70, 36], a8: [50, 22], b1: [30, 26], b2: [44, 30], b3: [58, 28], b4: [70, 24], b5: [40, 16], b6: [60, 16] }, [
  ['8 mot 6: anfall valfritt småmål', {}, 'a2'],
  ['Orange lockar på vänster sida', { a1: [18, 40], a5: [26, 28], b1: [24, 30], b2: [34, 32], b5: [30, 18] }, 'a1'],
  ['a1 tillbaka till a2', { b1: [22, 38] }, 'a2'],
  ['Snabb spelvändning till a3', {}, 'a3'],
  ['a3 till a4 – svaga sidan är öppen', { a4: [82, 36], b4: [74, 28] }, 'a4'],
  ['a4 driver, a7 löper förbi', { a4: [80, 22], a7: [72, 20], b4: [78, 18] }, 'a4'],
  ['a4 till a7 – mål i småmålet', { a7: [70, 10] }, 'a7'],
  ['Mål', {}, [68, 4]],
]);
_AN('w36', [_Z(20, 8, 60, 48), _G(32, 8), _G(68, 8), _G(32, 56), _G(68, 56)], { j1: [50, 32], j2: [50, 4], j3: [50, 60], a1: [40, 22], a2: [60, 40], a3: [16, 32], a4: [84, 32], b1: [44, 30], b2: [56, 24], b3: [36, 42], b4: [64, 32] }, [
  ['4 mot 4 + 3: mål bara efter läggning från neutral vid målen', {}, 'a3'],
  ['a3 in till a1', { b1: [42, 26] }, 'a1'],
  ['a1 till mittneutralen', { b2: [54, 28] }, 'j1'],
  ['Neutralen till a2', { b4: [62, 36] }, 'a2'],
  ['a2 spelar på neutralen vid målen', { a2: [62, 48], b3: [50, 46] }, 'j3'],
  ['Läggning tillbaka till a2', {}, 'a2'],
  ['Mål på första touchen', {}, [68, 56]],
]);
_AN('w37', [_Z(10, 4, 80, 56), _G(50, 2), _G(50, 62)], { g1: [50, 5], g2: [50, 59], a1: [50, 50], a2: [30, 46], a3: [70, 46], b1: [40, 20], b2: [60, 20], b3: [50, 30] }, [
  ['Varje anfall lägger till en spelare – nu 3 mot 3', {}, 'a1'],
  ['Orange anfaller', { a1: [50, 40], b3: [50, 34] }, 'a1'],
  ['a1 till a3 på kanten', { a3: [72, 32], b2: [66, 26] }, 'a3'],
  ['a3 tillbaka in till a2 som löper', { a2: [40, 22], b1: [44, 16] }, 'a2'],
  ['Avslut', { g1: [46, 5] }, [44, 2]],
  ['Blått startar från målvakten – nytt anfall', { b1: [40, 30] }, 'g1'],
]);
_AN('w38', [_Z(10, 4, 80, 56), _G(50, 2), _G(50, 62)], { g1: [50, 5], g2: [50, 59], a1: [30, 48], a2: [50, 52], a3: [70, 48], a4: [50, 36], b1: [50, 24], b2: [96, 12], b3: [96, 20], b4: [96, 28], b5: [96, 36] }, [
  ['Start 4 mot 1 – efter varje anfall kommer en ny försvarare', {}, 'a1'],
  ['a1 till a4', { b1: [50, 30] }, 'a4'],
  ['a4 vidare till a3', { a3: [70, 30] }, 'a3'],
  ['Avslut', { a3: [66, 18], g1: [54, 5] }, [56, 2]],
  ['Ny försvarare in – nu 4 mot 2', { b2: [44, 26], a3: [70, 48] }, 'a2'],
  ['Blått bryter och kontrar mot andra målet', { b2: [46, 40], b1: [56, 36] }, 'b2'],
]);
_AN('w39', [_Z(6, 6, 88, 52), _G(22, 4), _G(78, 4), _G(22, 60), _G(78, 60)], { a1: [30, 48], a2: [50, 52], a3: [70, 48], a4: [40, 36], a5: [60, 36], b1: [30, 16], b2: [50, 12], b3: [70, 16], b4: [40, 26], b5: [60, 26] }, [
  ['5 mot 5 mot två mål var – vänd spelet', {}, 'a2'],
  ['Orange spelar vänster, blått flyttar över', { a1: [24, 40], b1: [24, 22], b4: [34, 26], b2: [40, 14] }, 'a1'],
  ['Tillbaka via a2', {}, 'a2'],
  ['Spelvändning till a3', { a3: [74, 40], b3: [72, 24] }, 'a3'],
  ['a3 driver mot högra målet', { a3: [78, 16], b3: [74, 12], b5: [68, 20] }, 'a3'],
  ['Mål efter spelvändning – dubbla poäng', {}, [78, 4]],
]);
_AN('w40', [_G(50, 2), _L(0, 32, 100, 32)], { g1: [50, 5], j1: [96, 40, 'T'], a1: [20, 50], a2: [40, 56], a3: [60, 56], a4: [80, 50], a5: [50, 42], b1: [36, 40], b2: [60, 40], b3: [40, 20], b4: [60, 20] }, [
  ['Orange håller bollen i egen halva', {}, 'a2'],
  ['a2 till a3', { b2: [60, 46] }, 'a3'],
  ['a3 till a5', { b1: [44, 42] }, 'a5'],
  ['Signal! Fem sekunder att göra mål', { a5: [50, 30], a4: [80, 30], a1: [20, 30] }, 'a5'],
  ['a5 spelar djupt till a4', { a4: [78, 16], b4: [66, 16] }, 'a4'],
  ['Inspel till a5', { a5: [52, 12], b3: [46, 12] }, 'a5'],
  ['Mål inom fem sekunder', {}, [48, 2]],
]);
_AN('w41', [..._sq(30, 12, 70, 52)], { a1: [30, 22], a2: [46, 12], a3: [70, 22], a4: [64, 52], a5: [34, 52], b1: [44, 30], b2: [56, 34] }, [
  ['Två försvarare ska vinna bollen inom sex passningar', {}, 'a1'],
  ['Pass 1 – b1 pressar direkt', { b1: [44, 18] }, 'a2'],
  ['Pass 2 – b2 stänger nästa väg', { b1: [58, 16], b2: [64, 26] }, 'a3'],
  ['Pass 3', { b2: [64, 44], b1: [60, 30] }, 'a4'],
  ['b2 pressar, b1 stänger vägen till a5', { b2: [62, 48], b1: [46, 48] }, 'a4'],
  ['Bollvinst efter fyra passningar', { b2: [63, 50] }, 'b2'],
]);
_AN('w42', [_Z(20, 10, 60, 44), _C(44, 4), _C(56, 4), _C(44, 60), _C(56, 60), _C(12, 26), _C(12, 38), _C(88, 26), _C(88, 38)], { a1: [24, 20], a2: [44, 10], a3: [70, 14], a4: [78, 40], a5: [56, 52], a6: [28, 46], b1: [36, 26], b2: [54, 24], b3: [62, 40], b4: [40, 40] }, [
  ['6 mot 4: blått kontrar genom en yttre port vid bollvinst', {}, 'a1'],
  ['a1 till a2', { b1: [40, 16] }, 'a2'],
  ['a2 till a3', { b2: [64, 18] }, 'a3'],
  ['Blått bryter passningen till a4', { b3: [72, 34] }, 'b3'],
  ['Kontring – driv genom högerporten', { b3: [90, 32], a4: [80, 36] }, 'b3'],
]);
_AN('w43', [_Z(6, 6, 88, 52), _Z(30, 18, 40, 28), _G(50, 2), _G(30, 62), _G(70, 62)], { g1: [50, 5], a1: [42, 26], a2: [56, 24], a3: [50, 38], a4: [16, 12], a5: [84, 12], a6: [16, 50], a7: [84, 50], b1: [34, 22], b2: [64, 20], b3: [66, 40], b4: [36, 42], b5: [50, 30] }, [
  ['Blått håller bollen 5 mot 3 i mittzonen', {}, 'b1'],
  ['b1 till b2 – orange pressar', { a1: [52, 22], a2: [60, 22] }, 'b2'],
  ['b2 till b3', { a2: [64, 34], a3: [60, 40] }, 'b3'],
  ['Orange vinner bollen', { a2: [66, 38] }, 'a2'],
  ['Nu 7 mot 5 mot det stora målet', { a4: [24, 10], a5: [76, 10], a1: [48, 14], a2: [70, 26] }, 'a5'],
  ['Inspel och avslut', { a1: [48, 8], g1: [48, 5] }, [46, 2]],
]);
_AN('w44', [_Z(20, 6, 60, 52), _Z(20, 6, 10, 52), _Z(70, 6, 10, 52)], { a1: [30, 48], a2: [50, 52], a3: [66, 48], a4: [50, 38], b1: [44, 22], b2: [56, 22] }, [
  ['4 mot 2: försvararna pressar i par och styr mot kanten', {}, 'a2'],
  ['a2 till a3 – b2 pressar från insidan', { b2: [62, 40], b1: [52, 34] }, 'a3'],
  ['a3 tvingas mot kanten – b1 stänger inåt', { a3: [74, 40], b2: [68, 40], b1: [62, 36] }, 'a3'],
  ['Fälla i kantzonen – b2 vinner bollen', { b2: [73, 40] }, 'b2'],
  ['Två poäng för bollvinst i kantzonen', {}, 'b2'],
]);
_AN('w45', [..._sq(30, 12, 70, 52)], { a1: [30, 24], a2: [70, 40], j1: [50, 12, 'V'], j2: [50, 52, 'V'], b1: [46, 30], b2: [56, 34] }, [
  ['4 mot 2: två par håller bollen, ett par jagar', {}, 'a1'],
  ['a1 till j1', { b1: [46, 18] }, 'j1'],
  ['j1 till a2', { b2: [64, 36] }, 'a2'],
  ['b2 vinner bollen', { b2: [68, 40] }, 'b2'],
  ['Orange motpressar direkt', { a2: [72, 44], a1: [60, 34], b1: [62, 30] }, 'b2'],
  ['Blått driver ut ur rutan – bollvinsten räknas', { b2: [78, 46], a2: [74, 48] }, 'b2'],
]);
_AN('w46', [_G(50, 62), _L(28, 62, 28, 46), _L(72, 62, 72, 46), _L(28, 46, 72, 46), _L(0, 20, 100, 20)], { g1: [50, 59], b1: [28, 52], b2: [72, 52], b3: [50, 44], b4: [14, 40], b5: [86, 40], a1: [50, 34], a2: [30, 38], a3: [70, 38] }, [
  ['Blått bygger upp – orange ska vinna bollen inom åtta sekunder', {}, 'g1'],
  ['MV till b1 – a1 pressar med en båge', { a1: [40, 48], a2: [24, 44] }, 'b1'],
  ['b1 till b4 – a2 kliver', { a2: [18, 38], a1: [30, 46] }, 'b4'],
  ['Fälla vid kanten – a1 och a2 dubblar', { a1: [20, 44], a3: [50, 42] }, 'b4'],
  ['Bollvinst', { a2: [16, 39] }, 'a2'],
  ['Avslut direkt mot mål', { a2: [30, 48], g1: [46, 59] }, [44, 62]],
]);
_AN('w47', [..._BOX, _G(62, 40)], { g1: [50, 5], a2: [88, 32, 'P'], a1: [72, 26], b1: [54, 22] }, [
  ['Passaren spelar till anfallaren, försvararen kliver ut', {}, 'a2'],
  ['Passning – försvararen startar', { b1: [62, 24] }, 'a1'],
  ['Låg och sidställd – styr utåt', { b1: [66, 22], a1: [74, 20] }, 'a1'],
  ['Anfallaren tvingas mot kanten', { a1: [80, 12], b1: [74, 14] }, 'a1'],
  ['Bollvinst', { b1: [79, 12] }, 'b1'],
  ['Passning in i småmålet – poäng', {}, [62, 40]],
]);
_AN('w48', [_Z(30, 10, 40, 44), _G(50, 4), _C(50, 60), _C(30, 40), _C(70, 40)], { a1: [50, 58, 'P'], a2: [30, 40], a3: [70, 40], b1: [50, 30] }, [
  ['Passaren spelar ut till en av kanterna', {}, 'a1'],
  ['Passning till a2 – försvararen väljer: pressa eller vänta', {}, 'a2'],
  ['Vinklad press som stänger passningen till a3', { b1: [40, 34] }, 'a2'],
  ['a2 försöker passa – försvararen bryter', { b1: [44, 30], a3: [66, 30] }, 'b1'],
  ['Bollvinst – rotera', { a2: [36, 38] }, 'b1'],
]);
_AN('w49', [..._BOX, _G(30, 62), _G(70, 62)], { g1: [50, 5], a1: [40, 40], a2: [60, 40], b1: [44, 26], b2: [56, 22] }, [
  ['2 mot 2: närmaste pressar, den andra täcker', {}, 'a1'],
  ['a1 driver – b1 pressar, b2 täcker snett bakom', { a1: [42, 34], b1: [42, 28], b2: [50, 22] }, 'a1'],
  ['Passning till a2 – rollerna byts', { a2: [60, 32], b2: [58, 26], b1: [48, 22] }, 'a2'],
  ['b2 pressar, b1 täcker', { b2: [60, 28], b1: [52, 20] }, 'a2'],
  ['Bollvinst – kontring mot småmålet', { b2: [60, 30] }, 'b2'],
  ['Mål i småmålet', { b2: [66, 50] }, [70, 62]],
]);
_AN('w50', [..._BOX], { g1: [50, 5], b1: [34, 14], b2: [44, 10], b3: [56, 10], b4: [66, 14], a1: [36, 30], a2: [50, 28], a3: [64, 30], a4: [8, 26], a5: [92, 26] }, [
  ['Fyra försvarare mot tre anfallare och inlägg', {}, 'a4'],
  ['Yttern driver, backlinjen faller', { a4: [14, 10], b1: [30, 10], b2: [42, 8] }, 'a4'],
  ['Anfallarna löper – försvararna följer', { a1: [42, 12], a2: [52, 10], a3: [60, 8], b3: [56, 6], b4: [62, 6] }, 'a4'],
  ['Inlägg – b4 kommer först', {}, 'b4'],
  ['Rensning högt och brett ut ur boxen – poäng', {}, [78, 34]],
]);
_AN('w51', [..._BOX], { g1: [50, 5], j1: [50, 56, 'T'], b1: [26, 30], b2: [42, 30], b3: [58, 30], b4: [74, 30], a1: [36, 38], a2: [64, 38] }, [
  ['Tränaren har bollen – linjen läser om den är pressad', {}, 'j1'],
  ['Bollen pressad: linjen kliver upp', { b1: [26, 40], b2: [42, 40], b3: [58, 40], b4: [74, 40], a1: [36, 44], a2: [64, 44] }, 'j1'],
  ['Bollen fri: linjen faller tillsammans', { b1: [26, 26], b2: [42, 24], b3: [58, 24], b4: [74, 26], a1: [38, 30], a2: [62, 30] }, 'j1'],
  ['Djupledsboll – a1 löper, b2 vänder', { a1: [42, 18], b2: [44, 14], b1: [30, 18] }, [44, 12]],
  ['b2 når bollen före anfallaren – poäng', { b2: [44, 12] }, 'b2'],
]);


/* ---------- Fasta situationer och Knäkontroll ---------- */
STYLES.of = { label: 'Övningsfabriken', short: 'Övningsfabriken', text: '' };
STYLE_HINT.of = 'Fasta situationer och skadeförebyggande uppvärmning.';
SOURCES.knk = { org: 'SvFF och Linköpings universitet', title: 'Knäkontroll+ – övningar, nivåer och dosering', url: 'https://liu.se/forskning/swipe/knakontroll-plus' };
const _FS = (o) => Object.assign({ style: 'of', src: '', cat: 'fast', level: 'C', ages: '9+', type: 'Fast situation', phase: 'Anfall', stage: 'Komma till avslut och göra mål' }, o);
BANK.push(
  _FS({ id: 'fs1', name: 'Hörna 1 – närstolpe och flick', min: 8, max: 16, orig: 'Hörna från höger. Fyra löpare startar samlat vid straffpunkten, fyra försvarare i zon.', org: 'En slår hörnan. Fyra anfallare startar i en klunga kring straffpunkten, försvararna står i zon med målvakt.', rules: 'Signal från hörnläggaren (handen upp). Första löparen attackerar främre stolpen och flickar vidare, de andra fyller bakre stolpen, straffpunkten och kanten av straffområdet. Mål på flick eller retur ger 2 poäng.', points: ['Starta löpningen när bollen slås, inte innan', 'Främre stolpen: kom före försvararen och flicka bakåt', 'En spelare kvar vid kanten för returen'], easier: 'Inga försvarare, bara löpningarna', harder: 'Försvararna får markera man mot man' }),
  _FS({ id: 'fs2', name: 'Hörna 2 – kort hörna och inlägg', min: 8, max: 16, orig: 'Kort hörna till en spelare som kommer emot, inlägg från ny vinkel.', org: 'Hörnläggare och en spelare som kommer emot vid kortlinjen. Tre löpare i straffområdet, försvararna i zon.', rules: 'Kort pass, tillbakaspel till hörnläggaren som slår inlägg från närmare mål. Om försvaret kliver ut för tidigt: skott eller inspel längs marken.', points: ['Den som kommer emot ska dra med sig en försvarare', 'Löparna håller sig onside när försvaret kliver ut', 'Inlägget slås när vinkeln blivit bättre'], harder: 'En försvarare får pressa den korta hörnan' }),
  _FS({ id: 'fs3', name: 'Hörna 3 – bakre stolpen och nick tillbaka', min: 8, max: 16, orig: 'Hög hörna till bakre stolpen, nick tillbaka in i målområdet.', org: 'Den längsta spelaren startar utanför straffområdet på bortre sidan, två löpare vid främre stolpen drar med sig försvarare.', rules: 'Hörnan slås högt mot bakre stolpen. Nicken går tillbaka mot mitten av målområdet där en löpare kommer sent. Mål på andra bollen ger 2 poäng.', points: ['Lockrörelse mot främre stolpen öppnar bakre', 'Nicka nedåt och tillbaka in i målområdet', 'Kom sent och med fart in mot mitten'], easier: 'Kasta in bollen för hand', harder: 'Fler försvarare i zon' }),
  _FS({ id: 'fs4', name: 'Hörnförsvar – zon och två markerare', phase: 'Försvar', stage: 'Förhindra och rädda avslut', min: 8, max: 16, orig: 'Fyra i zon i målområdet, två markerar de farligaste nickspelarna.', org: 'Försvararna: fyra i en zonlinje vid målområdet, två markerare man mot man och en vid främre stolpen. Anfallarna turas om att slå hörnor.', rules: 'Försvarslaget får 1 poäng när bollen rensas ut förbi kanten av straffområdet och 2 om laget sedan kontrar till en kon vid mittlinjen.', points: ['Attackera bollen i din zon, vänta inte', 'Markerarna: kroppskontakt och följ löpningen', 'Kliv ut tillsammans efter rensningen'], harder: 'Anfallarna får göra kort hörna' }),
  _FS({ id: 'fs5', name: 'Frispark – överlämning och skott', min: 6, max: 14, orig: 'Frispark centralt strax utanför straffområdet. Mur på tre, en skytt och en som lägger.', org: 'Mur med tre spelare (eller dockor), målvakt, en som lägger och en skytt. Två löpare för returer.', rules: 'Läggaren rullar bollen i sidled ur murens skugga, skytten skjuter på första touchen. Löparna följer in på returen.', points: ['Rulla bollen så att skytten får den framför sig', 'Skott lågt mot bortre hörnet', 'Följ alltid upp skottet'], easier: 'Utan mur', harder: 'Muren får hoppa ut när bollen rör sig' }),
  _FS({ id: 'fs6', name: 'Frisparksförsvar – mur och linje', phase: 'Försvar', stage: 'Förhindra och rädda avslut', min: 8, max: 16, orig: 'Mur som målvakten ställer upp, resten i linje med spelare som löper.', org: 'Målvakten ropar antalet i muren och ställer den mot närmaste stolpen. Övriga försvarare håller linje med löparna.', rules: 'Anfallarna väljer skott, inlägg eller kort variant. Försvaret får poäng om det rensar eller vinner bollen.', points: ['Muren står still och hoppar inte förrän skottet går', 'En spelare stör läggaren direkt vid kort variant', 'Linjen kliver ut tillsammans'], harder: 'Anfallarna har en löpare mer' }),
  _FS({ id: 'fs7', name: 'Inkast – väggspel och vändning', stage: 'Speluppbyggnad', type: 'Fast situation', min: 6, max: 12, orig: 'Inkast på egen planhalva, två som erbjuder sig och en djupt.', org: 'Inkastaren, två spelare som rör sig kort och en djup löpare. Två försvarare.', rules: 'En spelare drar sig mot kastaren och lägger tillbaka på ett touch, kastaren spelar vidare framåt eller till den djupa. Tre passningar ut ur ytan ger 1 poäng.', points: ['Rör dig bort först och kom sedan emot', 'Kasta till foten, snabbt', 'Kastaren kliver in i spelet direkt'], easier: 'Försvararna är passiva', harder: 'Tre försvarare' }),
  _FS({ id: 'fs8', name: 'Inkastförsvar – stäng mottagaren', phase: 'Försvar', stage: 'Återerövring', type: 'Fast situation', min: 6, max: 12, orig: 'Motståndarnas inkast nära egen kortlinje. Försvara utan att släppa löpare bakom.', org: 'Tre anfallare och kastaren mot tre försvarare. Försvararna markerar på goal-side.', rules: 'Försvarslaget får 1 poäng för bollvinst och 2 om de spelar ut bollen till en kon. Anfallarna får 1 poäng om de tar sig ut ur ytan.', points: ['Stå på målsidan och se både boll och spelare', 'Pressa mottagaren när kastet går', 'En spelare täcker djupet bakom'] }),
  { id: 'kk1', name: 'Knäkontroll – skadeförebyggande uppvärmning', style: 'sv', src: 'knk', cat: 'prev', phase: 'Skadeförebyggande', stage: '', type: 'Skadeförebyggande uppvärmning', level: 'C', ages: '12+', min: 2, max: 40,
    orig: 'Fem minuter löpuppvärmning och sex basövningar, cirka 15 minuter. Rekommenderas 2–3 gånger per vecka.',
    org: 'Spelarna står parvis på två led. Börja med fem minuters löpning med fem uppvärmningsövningar (en minut var). Sedan sex basövningar: knäböj, utfall, hopp och landning, styrka för bålen, styrka för baksida lår och styrka för ljumsken.',
    rules: 'Två set per övning, 30–60 sekunder eller 8–15 repetitioner. Knäböj, utfall och landningar görs långsamt, cirka två sekunder ner och två upp. Varje övning har varianter i tre nivåer: lätt, medelsvår och avancerad.',
    points: ['Knät rakt över foten – låt det inte falla inåt', 'Höften i linje och bålen stabil', 'Landa mjukt på framfoten med böjda knän', 'Kvalitet före antal'],
    easier: 'Lätt nivå: knäböj på två ben, utfall framåt utan hopp, planka på knän',
    harder: 'Avancerad nivå: knäböj på ett ben, hopp med landning på ett ben, nordic hamstring och Köpenhamnsövning (högst 1–2 gånger per vecka under säsong)' },
);
(function () {
  const pen = _Z(28, 2, 44, 16), six = _Z(40, 2, 20, 6);
  _AN('fs1', [_G(50, 2), pen, six], { a1: [98, 3], a2: [50, 21], a3: [47, 23], a4: [53, 23], a5: [50, 27], b1: [44, 6], b2: [50, 6], b3: [56, 6], b4: [60, 10], g1: [50, 3] }, [
    ['Utgångsläge: fyra löpare samlade vid straffpunkten, försvaret i zon', {}, 'a1'],
    ['Handen upp: löparna startar när bollen slås', { a2: [58, 12], a3: [46, 16], a4: [54, 16], a5: [50, 22] }, 'a1'],
    ['a2 kommer före till främre stolpen', { a2: [60, 6], b3: [58, 7], a3: [42, 8], a4: [50, 12] }, 'a2'],
    ['Flick bakåt mot bakre stolpen', { a3: [41, 6], b1: [44, 7] }, 'a3'],
    ['Avslut vid bakre stolpen – a5 kvar för returen', { g1: [46, 3] }, [44, 2]],
  ]);
  _AN('fs2', [_G(50, 2), pen, six], { a1: [98, 3], a2: [88, 12], a3: [52, 14], a4: [46, 18], a5: [56, 20], b1: [80, 8], b2: [46, 7], b3: [54, 7], b4: [50, 12], g1: [50, 3] }, [
    ['Utgångsläge: a2 vid kortlinjen, tre löpare i straffområdet', {}, 'a1'],
    ['a2 kommer emot och drar med b1', { a2: [92, 6], b1: [90, 8] }, 'a2'],
    ['Kort pass och tillbakaspel – a1 har ny vinkel', { a1: [88, 4] }, 'a1'],
    ['Inlägg när försvaret kliver ut', { b2: [46, 10], b3: [54, 10], a3: [54, 8], a4: [45, 9] }, 'a3'],
    ['Avslut från nära håll', { g1: [53, 3] }, [56, 2]],
  ]);
  _AN('fs3', [_G(50, 2), pen, six], { a1: [98, 3], a2: [54, 16], a3: [58, 18], a4: [30, 22], a5: [48, 22], b1: [44, 6], b2: [50, 6], b3: [56, 6], b4: [36, 10], g1: [50, 3] }, [
    ['Utgångsläge: nickspelaren a4 startar på bortre sidan', {}, 'a1'],
    ['Lockrörelse: a2 och a3 drar mot främre stolpen', { a2: [60, 7], a3: [62, 10], b3: [60, 8], b2: [55, 7] }, 'a1'],
    ['Hög boll mot bakre stolpen, a4 attackerar', { a4: [38, 7], b4: [38, 9] }, 'a4'],
    ['Nick tillbaka in i målområdet', { a5: [50, 8] }, 'a5'],
    ['a5 kommer sent och avslutar', { g1: [47, 3] }, [52, 2]],
  ]);
  _AN('fs4', [_G(50, 2), pen, six], { g1: [50, 3], b1: [43, 6], b2: [48, 6], b3: [53, 6], b4: [58, 6], b5: [62, 5], b6: [47, 15], a1: [98, 3], a2: [46, 18], a3: [56, 17], a4: [50, 22] }, [
    ['Fyra i zon, b5 vid främre stolpen och b6 markerar a2', {}, 'a1'],
    ['Bollen slås – zonen attackerar bollen framåt', { a2: [47, 9], b6: [47, 10], a3: [57, 9], a4: [52, 12] }, 'a1'],
    ['b3 vinner nicken i sin zon', { b3: [54, 8] }, 'b3'],
    ['Rensning förbi straffområdet – alla kliver ut', { b1: [43, 14], b2: [48, 14], b4: [58, 14], b6: [47, 18] }, [70, 40]],
  ]);
  _AN('fs5', [_G(50, 2), pen], { a1: [50, 25], a2: [56, 27], a3: [40, 22], a4: [62, 21], b1: [47, 18], b2: [50, 18], b3: [53, 18], g1: [50, 3] }, [
    ['Frispark centralt, mur på tre', {}, 'a1'],
    ['a1 rullar bollen i sidled ur murens skugga', {}, [57, 24]],
    ['a2 skjuter på första touchen mot bortre hörnet', { a2: [57, 24], g1: [46, 3] }, [43, 2]],
    ['Löparna följer upp returen', { a3: [44, 8], a4: [56, 8] }, [43, 2]],
  ]);
  _AN('fs6', [_G(50, 2), pen], { g1: [50, 3], b1: [53, 18], b2: [55, 18], b3: [57, 18], b4: [40, 12], b5: [46, 12], b6: [63, 12], a1: [62, 27], a2: [42, 16], a3: [48, 16], a4: [66, 14] }, [
    ['Målvakten ställer muren mot närmaste stolpen', {}, 'a1'],
    ['Linjen håller samma höjd som löparna', { a2: [42, 14], a3: [49, 14], b4: [41, 11], b5: [48, 11] }, 'a1'],
    ['Inlägg – linjen attackerar bollen', { b5: [48, 9], a3: [49, 9] }, 'b5'],
    ['Rensat, alla kliver ut tillsammans', { b4: [41, 18], b5: [48, 18], b6: [63, 18] }, [40, 34]],
  ]);
  _AN('fs7', [_L(0, 2, 0, 62)], { a1: [1, 40], a2: [10, 34], a3: [12, 46], a4: [24, 30], b1: [13, 36], b2: [16, 46] }, [
    ['Inkast, två korta alternativ och en djup', {}, 'a1'],
    ['a2 rör sig bort och kommer sedan emot', { a2: [6, 38], b1: [9, 37] }, 'a2'],
    ['Väggspel tillbaka till a1 som klivit in', { a1: [5, 42] }, 'a1'],
    ['a1 spelar framåt till a4', { a4: [26, 34] }, 'a4'],
  ]);
  _AN('fs8', [_L(0, 2, 0, 62)], { a1: [1, 14], a2: [9, 10], a3: [10, 20], a4: [18, 14], b1: [7, 11], b2: [8, 21], b3: [14, 15] }, [
    ['Inkast nära vår kortlinje – vi står på målsidan', {}, 'a1'],
    ['Kastet går till a2, b1 pressar direkt', { b1: [8, 10] }, 'a2'],
    ['b1 vinner bollen, b3 täcker djupet', { b3: [12, 12] }, 'b1'],
    ['Spela ut bollen från ytan', { b2: [18, 26] }, 'b2'],
  ]);
  _AN('kk1', [_C(20, 14), _C(80, 14), _C(20, 50), _C(80, 50)], { a1: [30, 24], a2: [42, 24], a3: [54, 24], a4: [66, 24], j1: [30, 40], j2: [42, 40], j3: [54, 40], j4: [66, 40] }, [
    ['Löpuppvärmning 5 min: fem övningar, en minut var', { a1: [24, 16], a2: [40, 16], a3: [58, 16], a4: [76, 16], j1: [24, 48], j2: [40, 48], j3: [58, 48], j4: [76, 48] }, [90, 58]],
    ['1. Knäböj – knät rakt över foten, 2 sek ner och 2 upp', { a1: [30, 24], a2: [42, 24], a3: [54, 24], a4: [66, 24], j1: [30, 40], j2: [42, 40], j3: [54, 40], j4: [66, 40] }, [90, 58]],
    ['2. Utfall – stabil höft och knä i linje med foten', { a1: [30, 27], a2: [42, 27], a3: [54, 27], a4: [66, 27] }, [90, 58]],
    ['3. Hopp och landning – landa mjukt med böjda knän', { a1: [30, 21], a2: [42, 21], a3: [54, 21], a4: [66, 21], j1: [30, 43], j2: [42, 43], j3: [54, 43], j4: [66, 43] }, [90, 58]],
    ['4. Styrka bål – planka 30–60 sek', { a1: [30, 24], a2: [42, 24], a3: [54, 24], a4: [66, 24], j1: [30, 40], j2: [42, 40], j3: [54, 40], j4: [66, 40] }, [90, 58]],
    ['5. Baksida lår – i par, partnern håller', { j1: [30, 30], j2: [42, 30], j3: [54, 30], j4: [66, 30] }, [90, 58]],
    ['6. Ljumske – i par, sidoplanka med stöd', { j1: [30, 36], j2: [42, 36], j3: [54, 36], j4: [66, 36] }, [90, 58]],
  ]);
})();

/* ---------- Fler övningar i tunna skeden (v12) ---------- */
const _O = (o) => Object.assign({ style: 'of', src: '', level: 'C' }, o);
const _KO = o => _O(Object.assign({ phase: 'Anfall', stage: 'Kontring', type: 'Spelövning med riktning' }, o));
const _OA = o => _O(Object.assign({ phase: 'Omställning', stage: 'Omställning till anfall', type: 'Spelövning med riktning' }, o));
const _OF = o => _O(Object.assign({ phase: 'Omställning', stage: 'Omställning till försvar', type: 'Spelövning med riktning', cat: 'press' }, o));
const _FU = o => _O(Object.assign({ phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Spelövning med riktning', cat: 'press' }, o));
const _FA = o => _O(Object.assign({ phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Duell (1 mot 1, 2 mot 2)', cat: 'def' }, o));
const _AE = o => _O(Object.assign({ phase: 'Försvar', stage: 'Återerövring', type: 'Spelövning med riktning', cat: 'press' }, o));
BANK.push(
  /* Kontring */
  _KO({ id: 'k01', name: '3 mot 2 efter bollvinst', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '9+', min: 6, max: 15, orig: 'Halv plan, mål med målvakt. Tre anfallare startar vid mittlinjen, två försvarare spelar in bollen.', org: 'Försvararna spelar in bollen till anfallarna och följer efter. Grupper om fem roterar.', rules: 'Anfallarna har 8 sekunder på sig att avsluta. Mål inom 8 sekunder ger 2 poäng, efter det 1 poäng.', points: ['Första touchen framåt', 'Bredd: två löper isär, en följer bollen', 'Avsluta innan försvaret hinner tillbaka'], easier: '3 mot 1', harder: 'En tredje försvarare startar bakifrån efter 2 sekunder' }),
  _KO({ id: 'k02', name: 'Fem sekunder till mål 4 mot 4', type: 'Smålagsspel', ages: '10+', min: 8, max: 12, orig: 'Plan 40 × 30 m, två mål med målvakter.', org: 'Fyra mot fyra med målvakter. Tränaren har extra bollar vid sidan.', rules: 'Mål inom fem sekunder efter en bollvinst räknas dubbelt. Tränaren räknar högt.', points: ['Titta framåt direkt när ni vinner bollen', 'Första passningen i djupled om den finns', 'Löp förbi bollhållaren'], harder: 'Max tre passningar efter bollvinst' }),
  _KO({ id: 'k03', name: '2 mot 1 från mittzonen', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '8+', min: 6, max: 14, orig: 'Plan 30 × 20 m med mittzon och ett mål med målvakt.', org: 'En försvarare i mittzonen. Två anfallare startar med boll från bortre linjen.', rules: 'Driv in i mittzonen. När försvararen kliver på: passa eller dribbla och avsluta. Byt försvarare efter tre anfall.', points: ['Driv rakt mot försvararen så att hen måste välja', 'Passa när försvararen kommer till dig', 'Medspelaren håller sig bredvid, inte bakom'], easier: 'Passiv försvarare', harder: 'Försvararen får en kompis efter 4 sekunder' }),
  _KO({ id: 'k04', name: 'Kontringsstafett', type: 'Lek och stafett', cat: 'lek', ages: '7+', min: 6, max: 16, orig: 'Två led bredvid varandra, kon 20 m bort och ett litet mål efter.', org: 'Lagen tävlar mot varandra med två spelare i taget.', rules: 'Två spelare passar sig fram till konen och avslutar i småmålet. Första laget som har avslutat med alla vinner. Mål ger extra poäng.', points: ['Passa framför kompisens löpning', 'Snabbt men kontrollerat', 'Avsluta lugnt'], ages: '7+' }),
  _KO({ id: 'k05', name: 'Djupt direkt: 5 mot 3 över planen', type: 'Spelövning med riktning', ages: '13+', level: 'B', min: 12, max: 18, orig: 'Halv plan i längd, stort mål med målvakt i ena änden och spelzon i andra.', org: 'Fem anfallare i den bortre zonen, tre försvarare i mitten och målvakt.', rules: 'Anfallarna vinner bollen från tränaren och får bara tre passningar innan avslut. Försvararna som vinner bollen får 1 poäng genom att spela till tränaren.', points: ['Djupledslöpningen startar när bollen vinns', 'Den som får bollen spelar framåt på ett touch om det går', 'Avslut innan försvaret är organiserat'], harder: 'Max två passningar' }),
  _KO({ id: 'k06', name: 'Brytning och kontring mot småmål', type: 'Smålagsspel', ages: '9+', min: 8, max: 14, orig: 'Plan 30 × 25 m. Ena laget anfaller mot stort mål, andra laget kontrar mot två småmål.', org: 'Lag A anfaller mot målvakt. Lag B försvarar och kontrar mot två småmål på mittlinjen.', rules: 'Lag B får 2 poäng för mål i ett småmål inom 6 sekunder efter brytning. Byt roller efter fyra minuter.', points: ['Spela bort från pressen till den fria sidan', 'Driv in i den yta som är tom', 'Anfallslaget: stäng närmaste småmålet direkt'] }),
  /* Omställning till anfall */
  _OA({ id: 'oa1', name: '4 mot 4 med tre portar', type: 'Smålagsspel', ages: '9+', min: 8, max: 12, orig: 'Plan 30 × 30 m med tre konportar på varje kortsida.', org: 'Fyra mot fyra. Lagen anfaller varsin kortsida.', rules: 'Man gör poäng genom att driva igenom en port. Poäng inom fyra touch efter en bollvinst räknas dubbelt.', points: ['Titta efter den port som är tom', 'Spela bort från där ni vann bollen', 'Snabba fötter men kontroll i driven'] }),
  _OA({ id: 'oa2', name: 'Första passningen framåt', type: 'Positionsspel', ages: '11+', level: 'B', min: 10, max: 16, orig: 'Rektangel 35 × 25 m med en mittlinje. Varje lag har en målspelare på kortsidan.', org: 'Fem mot fem plus två neutrala. Varje lag har en målspelare.', rules: 'Efter bollvinst ger första passningen framåt till målspelaren 2 poäng. Sex passningar i rad ger 1 poäng.', points: ['Scanna innan bollen vinns: var är målspelaren?', 'Den som vinner bollen skyddar den först', 'Närmaste medspelare visar sig framåt'] }),
  _OA({ id: 'oa3', name: 'Vem har bollen? Färgleken', type: 'Lek och reaktion', cat: 'lek', ages: '6+', min: 6, max: 16, orig: 'Ruta 20 × 20 m med ett litet mål på varje sida.', org: 'Två lag med västar inne i rutan. Tränaren har bollarna.', rules: 'Tränaren ropar en färg och kastar in en boll. Laget med den färgen anfaller, det andra försvarar. Mål i vilket småmål som helst.', points: ['Reagera snabbt på färgen', 'Spring mot det mål som är tomt', 'Hjälp varandra'] }),
  _OA({ id: 'oa4', name: '3 mot 3 med snabba starter', type: 'Smålagsspel', ages: '8+', min: 6, max: 12, orig: 'Plan 25 × 20 m med mål och målvakter.', org: 'Tre mot tre. Tränaren spelar in en ny boll direkt när bollen går ut.', rules: 'Den som vinner bollen får 1 extra poäng om laget gör mål på högst tre passningar.', points: ['Tänk framåt direkt', 'Löp ut från försvarspositionen', 'Avsluta tidigt'] }),
  _OA({ id: 'oa5', name: 'Kontring från målvaktens utkast', type: 'Spelövning med riktning', ages: '12+', level: 'B', min: 10, max: 16, orig: 'Halv plan med två mål och målvakter.', org: 'Lag A anfaller mot målvakten. När målvakten fångar bollen startar lag B en kontring.', rules: 'Lag B får 2 poäng om de gör mål inom 8 sekunder efter målvaktens utkast. Byt efter tre minuter.', points: ['Målvakten letar efter den fria spelaren direkt', 'Kantspelarna rör sig utåt när bollen fångas', 'Spela den snabba bollen, inte den säkra'] }),
  /* Omställning till försvar */
  _OF({ id: 'of1', name: 'Fem sekunders jakt', type: 'Smålagsspel', ages: '9+', min: 8, max: 12, orig: 'Plan 30 × 25 m med småmål.', org: 'Fyra mot fyra. Laget som tappar bollen har fem sekunder att vinna tillbaka den.', rules: 'Vinner laget tillbaka bollen inom fem sekunder ger det 2 poäng. Tränaren räknar högt.', points: ['Närmaste spelare pressar direkt', 'Nästa stänger passningen bakåt', 'Alla vänder och jagar – ingen står still'] }),
  _OF({ id: 'of2', name: 'Tappa och återta i rutan', type: 'Positionsspel', ages: '11+', level: 'B', min: 10, max: 16, orig: 'Två rutor 15 × 15 m bredvid varandra.', org: 'Fem mot fem. Laget med bollen ska spela över till andra rutan.', rules: 'Lyckad spelvändning ger 1 poäng. Vinner försvarslaget bollen inom sex sekunder efter en förlust ger det 2 poäng.', points: ['Täta avstånd innan bollen tappas', 'Pressa mot bollen, stäng mitten', 'Den som tappar bollen jagar först'] }),
  _OF({ id: 'of3', name: 'Tappar du – jaga!', type: 'Lek och reaktion', cat: 'lek', ages: '6+', min: 6, max: 20, orig: 'Ruta 20 × 20 m, alla har en boll utom två jagare.', org: 'Alla dribblar. Två jagare utan boll.', rules: 'Den som blir av med bollen blir jagare direkt och jagar en ny boll. Vem har bollen kvar när tiden är slut?', points: ['Jaga direkt när du tappat', 'Skydda bollen med kroppen', 'Titta upp så du ser jagarna'] }),
  _OF({ id: 'of4', name: 'Från 3 mot 2 till 3 mot 3', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '11+', min: 8, max: 14, orig: 'Halv plan, mål med målvakt.', org: 'Tre anfallare mot två försvarare. En tredje försvarare startar 15 m bakom.', rules: 'Anfallarna försöker göra mål. Försvararna bromsar tills den tredje är tillbaka. Vinner försvararna bollen kontrar de mot en kon på mittlinjen.', points: ['Försvararna: backa och bromsa, gå inte på direkt', 'Den tredje löper den kortaste vägen mot mål', 'Stäng mitten först'], harder: 'Tredje försvararen startar längre bak' }),
  _OF({ id: 'of5', name: 'Bromsa kontringen 2 mot 3', type: 'Duell (1 mot 1, 2 mot 2)', cat: 'def', ages: '12+', level: 'B', min: 5, max: 12, orig: 'Kanal 40 × 25 m med mål och målvakt.', org: 'Två försvarare mot tre anfallare som startar med boll.', rules: 'Försvararna ska hålla ut i sex sekunder utan att släppa in mål. Lyckas de ger det 1 poäng, bollvinst ger 2.', points: ['Backa i takt och prata', 'Styr bollhållaren mot kanten', 'Täck den farligaste löparen, inte bollen'] }),
  _OF({ id: 'of6', name: 'Kompakt efter bollförlust 6 mot 6', type: 'Matchlikt spel', ages: '14+', level: 'A', min: 12, max: 16, orig: 'Plan 50 × 40 m, mål och målvakter, linje 15 m från varje mål.', org: 'Sex mot sex plus målvakter.', rules: 'När laget tappar bollen ska alla vara bakom bollen inom fem sekunder. Tränaren räknar. Lyckas laget och vinner bollen tillbaka ger det 2 poäng.', points: ['Spelaren närmast bollen fördröjer', 'Övriga springer in mot mitten', 'Ytterbackarna stänger djupet'] }),
  /* Förhindra speluppbyggnad */
  _FU({ id: 'fu1', name: 'Styr åt sidan 1 mot 1', type: 'Duell (1 mot 1, 2 mot 2)', cat: 'duel', ages: '8+', min: 4, max: 16, orig: 'Kanal 20 × 12 m med en port i mitten och portar på båda sidor.', org: 'Försvararen spelar bollen till anfallaren och kliver på.', rules: 'Anfallaren får 2 poäng för den mittersta porten och 1 för sidoportarna. Försvararen får 1 poäng för bollvinst.', points: ['Spring snabbt fram, bromsa de sista metrarna', 'Stå snett så att anfallaren går mot sidan', 'Tålamod – gå in när bollen är långt från foten'] }),
  _FU({ id: 'fu2', name: 'Pressa i par 2 mot 3', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '9+', min: 5, max: 15, orig: 'Ruta 20 × 15 m med en mållinje.', org: 'Tre anfallare ska driva bollen över mållinjen, två försvarare pressar.', rules: 'Anfallarna får 1 poäng för att driva över linjen. Försvararna får 1 poäng för bollvinst och 2 om de spelar bollen till tränaren direkt.', points: ['Första försvararen pressar bollen', 'Andra försvararen täcker och stänger passningen i mitten', 'Byt roll när bollen går'] }),
  _FU({ id: 'fu3', name: 'Stoppa fem passningar', type: 'Positionsspel', ages: '10+', min: 10, max: 16, orig: 'Ruta 30 × 25 m.', org: 'Fyra mot fyra plus fyra anspelare runt rutan.', rules: 'Laget med boll får 1 poäng för fem passningar. Försvarslaget får 2 poäng om det vinner bollen innan fem passningar.', points: ['Pressa tillsammans, inte en och en', 'Stäng den centrala passningen', 'Kliv på när bollen går till en anspelare'] }),
  _FU({ id: 'fu4', name: 'Pressa målvaktens utspel 3 mot 3', type: 'Smålagsspel', ages: '8+', min: 6, max: 10, orig: 'Plan 30 × 20 m med mål och målvakter.', org: 'Tre mot tre plus målvakter. Varje anfall startar med målvaktens utspel.', rules: 'Vinner laget bollen på motståndarnas planhalva ger mål 2 poäng.', points: ['Stäng den närmaste spelaren när målvakten har bollen', 'Pressa när bollen rullas ut', 'Stäng så att de måste slå långt'] }),
  _FU({ id: 'fu5', name: 'Pressfällan vid kanten 5 mot 4', type: 'Spelövning med riktning', ages: '12+', level: 'B', min: 9, max: 14, orig: 'Halv plan delad i tre korridorer. Anspelare i ena änden.', org: 'Fem anfallare bygger upp mot fyra försvarare som försvarar en mållinje.', rules: 'Försvararna får 2 poäng för bollvinst i en kantkorridor och 1 poäng i mitten. Anfallarna får poäng för att driva över mållinjen.', points: ['Stäng mitten och låt dem spela ut till kanten', 'Kliv på när bollen går till kanten', 'Linjen och kanten blir en extra försvarare'] }),
  /* Förhindra och rädda avslut */
  _FA({ id: 'fa1', name: 'Målvakt och två mot tre', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '10+', min: 6, max: 12, orig: 'Straffområdet med mål och målvakt.', org: 'Tre anfallare mot två försvarare och målvakt.', rules: 'Anfallarna har tio sekunder på sig. Försvararna och målvakten får 1 poäng för bollvinst eller räddning.', points: ['Prata med målvakten', 'Stäng skottvinkeln, ta inte bollen till varje pris', 'Den andra försvararen täcker centralt'] }),
  _FA({ id: 'fa2', name: 'Blockera skottet', ages: '8+', min: 4, max: 12, orig: 'Kanal 20 × 15 m mot mål med målvakt.', org: 'En anfallare med boll mot en försvarare.', rules: 'Anfallaren ska avsluta. Försvararen får 1 poäng för blockerat skott och 2 för bollvinst.', points: ['Kom nära, men inte för nära', 'Sido på kroppen och fot fram när skottet kommer', 'Ge inte upp – följ med till skottet'] }),
  _FA({ id: 'fa3', name: 'Försvara straffområdet 4 mot 4', type: 'Avslutsövning', ages: '13+', level: 'B', min: 10, max: 14, orig: 'Straffområdet och två inläggszoner på kanterna.', org: 'Fyra anfallare och fyra försvarare i straffområdet. En inläggsspelare per kant.', rules: 'Inläggsspelarna slår inlägg i tur och ordning. Försvararna får 1 poäng per rensning ut ur straffområdet.', points: ['Se både boll och motståndare', 'Attackera bollen i luften', 'Rensa högt och brett'] }),
  _FA({ id: 'fa4', name: 'Kom tillbaka: inspel 2 mot 2', ages: '9+', min: 6, max: 12, orig: 'Halv plan med mål och målvakt, kon vid sidan av straffområdet.', org: 'Två anfallare mot två försvarare. En försvarare startar vid konen.', rules: 'Bollen spelas in från kanten. Försvararna ska hinna tillbaka och stoppa inspelet. Bollvinst ger 1 poäng.', points: ['Spring mot mitten av målet', 'Titta över axeln var anfallaren är', 'Ta bort bollen innan anfallaren når den'] }),
  /* Återerövring */
  _AE({ id: 'ae1', name: 'Kontrapress 3 mot 1 + 3', type: 'Rondo', cat: 'press', ages: '9+', min: 7, max: 12, orig: 'Två rutor 10 × 10 m bredvid varandra.', org: 'Tre spelare håller bollen mot en försvarare i ena rutan. I den andra rutan väntar tre spelare.', rules: 'När bollen bryts ska tre spelare direkt pressa och vinna tillbaka den inom fem sekunder. Lyckas det ger det 1 poäng.', points: ['Spring mot bollen direkt', 'Stäng passningen, inte bara bollen', 'Prata – vem tar bollen?'] }),
  _AE({ id: 'ae2', name: 'Vinn tillbaka på sex sekunder', type: 'Positionsspel', ages: '11+', level: 'B', min: 10, max: 14, orig: 'Ruta 25 × 25 m.', org: 'Fem mot fem.', rules: 'Fem passningar ger 1 poäng. Vinner laget tillbaka bollen inom sex sekunder efter en förlust ger det 2 poäng.', points: ['Täta avstånd när ni har bollen', 'Den som tappar jagar', 'Övriga stänger passningarna bakåt'] }),
  _AE({ id: 'ae3', name: 'Tjuvar och bönder', type: 'Lek med boll', cat: 'lek', ages: '6+', min: 6, max: 20, orig: 'Ruta 25 × 25 m med ett hem för varje lag.', org: 'Bönderna har bollar i sitt hem. Tjuvarna försöker ta dem.', rules: 'Tjuvarna dribblar in bollarna till sitt hem. Bönderna försöker ta tillbaka bollarna innan de är hemma. Byt roller.', points: ['Kliv på direkt när en tjuv tar bollen', 'Bönderna hjälps åt', 'Vinn bollen utan att knuffa'] }),
);
(function () {
  _AN('k01', [_G(50, 2), _L(0, 32, 100, 32)], { a1: [36, 36], a2: [50, 38], a3: [64, 36], b1: [44, 46], b2: [56, 46], g1: [50, 4] }, [
    ['Försvararna spelar in bollen till a2', {}, 'a2'],
    ['a1 och a3 löper isär direkt, a2 driver framåt', { a1: [26, 24], a3: [74, 22], a2: [50, 30], b1: [44, 36], b2: [56, 34] }, 'a2'],
    ['a2 spelar till a3 som har fri yta', { a2: [52, 22], b2: [62, 24] }, 'a3'],
    ['a3 slår inåt till a1 vid bortre stolpen', { a3: [70, 14], a1: [40, 10], b1: [46, 18] }, 'a1'],
    ['Avslut inom 8 sekunder – 2 poäng', { g1: [46, 4] }, [42, 2]],
  ]);
  _AN('k02', [_G(50, 2), _G(50, 62), _Z(15, 2, 70, 60)], { g1: [50, 4], g2: [50, 60], a1: [30, 40], a2: [44, 30], a3: [60, 40], a4: [70, 22], b1: [40, 36], b2: [56, 26], b3: [64, 36], b4: [36, 18] }, [
    ['Blå har bollen, orange pressar', {}, 'b2'],
    ['a2 bryter passningen', { a2: [50, 28] }, 'a2'],
    ['Första passningen i djupled till a4', { a4: [64, 12], b4: [44, 16] }, 'a4'],
    ['a1 löper förbi och får tillbaka bollen', { a1: [44, 14], b1: [44, 22] }, 'a1'],
    ['Mål inom fem sekunder – dubbla poäng', { g1: [54, 4] }, [56, 2]],
  ]);
  _AN('k03', [_G(50, 2), _Z(20, 22, 60, 16), _L(20, 54, 80, 54)], { g1: [50, 4], a1: [42, 56], a2: [58, 56], b1: [50, 30] }, [
    ['Två anfallare startar med boll, en försvarare i mittzonen', {}, 'a1'],
    ['a1 driver rakt mot försvararen', { a1: [46, 40], a2: [60, 42] }, 'a1'],
    ['Försvararen kliver på – passning till a2', { b1: [47, 34], a1: [47, 36] }, 'a2'],
    ['a2 avslutar', { a2: [58, 16], g1: [54, 4] }, [56, 2]],
  ]);
  _AN('k04', [_C(30, 18), _C(70, 18), _G(30, 4), _G(70, 4)], { a1: [26, 56], a2: [34, 56], a3: [26, 60], b1: [66, 56], b2: [74, 56], b3: [66, 60] }, [
    ['Två och två tävlar mot varandra', {}, 'a1'],
    ['Passa er fram mot konen', { a1: [26, 38], a2: [34, 34], b1: [66, 40], b2: [74, 34] }, 'a2'],
    ['Runt konen och avslut i småmålet', { a2: [32, 16], a1: [28, 22], b2: [72, 18] }, [30, 3]],
    ['Nästa par startar', { a3: [26, 52] }, 'a3'],
  ]);
  _AN('k05', [_G(50, 2), _Z(10, 44, 80, 18)], { g1: [50, 4], a1: [24, 52], a2: [40, 50], a3: [56, 52], a4: [72, 50], a5: [48, 58], b1: [36, 30], b2: [50, 26], b3: [64, 30], j1: [50, 63, 'T'] }, [
    ['Tränaren spelar in – fem mot tre', {}, 'a5'],
    ['a4 löper i djupled direkt', { a4: [74, 26], b3: [68, 26] }, 'a5'],
    ['Lång passning till a4', { a5: [48, 46] }, 'a4'],
    ['a4 lägger inåt till a2 som kommit med fart', { a2: [46, 14], b2: [50, 16], a4: [72, 12] }, 'a2'],
    ['Avslut på tredje passningen', { g1: [46, 4] }, [44, 2]],
  ]);
  _AN('k06', [_G(50, 2), _G(30, 62), _G(70, 62), _Z(10, 2, 80, 60)], { g1: [50, 4], a1: [36, 18], a2: [50, 22], a3: [64, 16], b1: [42, 14], b2: [56, 20], b3: [50, 30] }, [
    ['Orange anfaller mot det stora målet', {}, 'a2'],
    ['b2 bryter passningen', { b2: [52, 21] }, 'b2'],
    ['Spelet bort från pressen till b3', { b3: [42, 36], a2: [50, 24] }, 'b3'],
    ['b3 driver mot det tomma småmålet', { b3: [32, 54], a1: [36, 40] }, 'b3'],
    ['Mål inom sex sekunder – 2 poäng', {}, [30, 62]],
  ]);
  _AN('oa1', [_C(20, 4), _C(30, 4), _C(45, 4), _C(55, 4), _C(70, 4), _C(80, 4), _C(20, 60), _C(30, 60), _C(45, 60), _C(55, 60), _C(70, 60), _C(80, 60)], { a1: [34, 40], a2: [50, 34], a3: [66, 42], a4: [50, 50], b1: [40, 30], b2: [58, 28], b3: [50, 20], b4: [68, 34] }, [
    ['Blå anfaller mot de nedre portarna', {}, 'b2'],
    ['a2 vinner bollen', { a2: [56, 30] }, 'a2'],
    ['Titta efter den tomma porten – vänster är fri', { a1: [26, 24], b1: [40, 26] }, 'a1'],
    ['a1 driver igenom porten inom fyra touch', { a1: [25, 6] }, 'a1'],
  ]);
  _AN('oa2', [_Z(15, 6, 70, 52), _L(15, 32, 85, 32)], { a1: [30, 20], a2: [50, 16], a3: [70, 22], a4: [40, 40], a5: [60, 44], j1: [50, 4], b1: [36, 26], b2: [54, 24], b3: [66, 36], b4: [44, 48], b5: [30, 44], j2: [50, 60] }, [
    ['Blå har bollen och letar efter sex passningar', {}, 'b3'],
    ['a5 vinner bollen', { a5: [64, 38] }, 'a5'],
    ['a5 skyddar och a3 visar sig framåt', { a3: [70, 14] }, 'a5'],
    ['Första passningen framåt – till målspelaren', { a3: [62, 10] }, 'j1'],
  ]);
  _AN('oa3', [_Z(25, 12, 50, 40), _G(50, 10), _G(50, 54), _G(23, 32), _G(77, 32)], { a1: [36, 22], a2: [60, 24], a3: [40, 40], b1: [52, 30], b2: [64, 42], b3: [32, 32], j1: [50, 62, 'T'] }, [
    ['Tränaren ropar "orange" och kastar in bollen', {}, [50, 32]],
    ['a2 tar bollen och vänder mot tomt mål', { a2: [52, 31], b1: [48, 28] }, 'a2'],
    ['Passning till a3', { a3: [44, 46] }, 'a3'],
    ['Mål i närmaste småmål', {}, [50, 54]],
  ]);
  _AN('oa4', [_G(50, 2), _G(50, 62), _Z(25, 2, 50, 60)], { g1: [50, 4], g2: [50, 60], a1: [40, 40], a2: [56, 36], a3: [48, 50], b1: [44, 28], b2: [58, 20], b3: [36, 16], j1: [80, 32, 'T'] }, [
    ['Tränaren spelar in en ny boll', {}, 'b2'],
    ['a2 bryter', { a2: [56, 24] }, 'a2'],
    ['Snabbt framåt till a1 som löpt', { a1: [42, 16], b1: [44, 20] }, 'a1'],
    ['Avslut på tredje passningen', {}, [48, 2]],
  ]);
  _AN('oa5', [_G(50, 2), _G(50, 62), _Z(10, 2, 80, 60)], { g1: [50, 4], g2: [50, 60], a1: [36, 18], a2: [50, 14], a3: [64, 20], b1: [42, 22], b2: [58, 24], b3: [20, 36], b4: [80, 36] }, [
    ['Orange anfaller, målvakten fångar bollen', {}, 'g1'],
    ['Kantspelarna löper utåt', { b3: [14, 40], b4: [86, 40] }, 'g1'],
    ['Snabbt utkast till b4', {}, 'b4'],
    ['b4 driver och spelar in till b2', { b4: [80, 50], b2: [56, 50] }, 'b2'],
    ['Mål inom 8 sekunder', {}, [48, 62]],
  ]);
  _AN('of1', [_G(30, 2), _G(70, 2), _G(30, 62), _G(70, 62)], { a1: [36, 40], a2: [52, 34], a3: [64, 44], a4: [48, 52], b1: [44, 28], b2: [58, 26], b3: [40, 20], b4: [66, 22] }, [
    ['Orange anfaller', {}, 'a2'],
    ['Blå bryter – fem sekunder börjar', { b2: [54, 30] }, 'b2'],
    ['a2 pressar direkt, a3 stänger passningen', { a2: [54, 32], a3: [62, 28] }, 'b2'],
    ['Bollen vunnen tillbaka – 2 poäng', { a2: [55, 30] }, 'a2'],
  ]);
  _AN('of2', [_Z(10, 10, 40, 44), _Z(50, 10, 40, 44)], { a1: [18, 18], a2: [40, 16], a3: [20, 46], a4: [42, 44], a5: [30, 30], b1: [26, 24], b2: [36, 36], b3: [60, 20], b4: [80, 30], b5: [62, 44] }, [
    ['Orange håller bollen och vill vända till andra rutan', {}, 'a2'],
    ['b1 bryter', { b1: [36, 18] }, 'b1'],
    ['a2 och a1 pressar direkt, a5 stänger mitten', { a2: [38, 18], a1: [32, 16], a5: [44, 22] }, 'b1'],
    ['Bollen vunnen inom sex sekunder', {}, 'a2'],
  ]);
  _AN('of3', [_Z(20, 10, 60, 44)], { a1: [30, 20], a2: [50, 18], a3: [68, 24], a4: [36, 44], a5: [62, 44], b1: [44, 32, 'J'], b2: [58, 34, 'J'] }, [
    ['Alla dribblar, två jagare', {}, 'a2'],
    ['b1 tar bollen från a2', { b1: [50, 20] }, 'b1'],
    ['a2 blir jagare direkt', { a2: [40, 30], b1: [56, 22] }, 'b1'],
    ['a2 tar en ny boll från a4', { a2: [38, 42] }, 'a2'],
  ]);
  _AN('of4', [_G(50, 2), _C(50, 50)], { g1: [50, 4], a1: [34, 36], a2: [50, 38], a3: [66, 36], b1: [42, 24], b2: [58, 24], b3: [50, 54] }, [
    ['Tre mot två, den tredje försvararen startar bakom', {}, 'a2'],
    ['Försvararna backar och bromsar', { a2: [50, 28], b1: [44, 18], b2: [56, 18], b3: [50, 40] }, 'a2'],
    ['b3 är tillbaka – nu tre mot tre', { b3: [50, 24], a1: [36, 18], a3: [64, 18] }, 'a2'],
    ['b3 vinner bollen och kontrar mot konen', { b3: [50, 26] }, 'b3'],
  ]);
  _AN('of5', [_G(50, 2), _Z(25, 2, 50, 60)], { g1: [50, 4], a1: [36, 46], a2: [50, 50], a3: [64, 46], b1: [44, 26], b2: [56, 26] }, [
    ['Tre anfallare mot två försvarare', {}, 'a2'],
    ['Försvararna backar i takt', { a2: [50, 38], b1: [45, 20], b2: [55, 20] }, 'a2'],
    ['b2 styr bollhållaren mot kanten', { a2: [60, 28], b2: [58, 22], b1: [48, 18] }, 'a2'],
    ['Sex sekunder utan mål – 1 poäng', {}, 'a2'],
  ]);
  _AN('of6', [_G(50, 2), _G(50, 62), _L(10, 16, 90, 16), _L(10, 48, 90, 48)], { g1: [50, 4], g2: [50, 60], a1: [26, 22], a2: [44, 20], a3: [60, 24], a4: [76, 20], a5: [40, 34], a6: [58, 36], b1: [34, 26], b2: [52, 28], b3: [70, 28], b4: [40, 44], b5: [60, 44], b6: [50, 16] }, [
    ['Orange anfaller', {}, 'a3'],
    ['Bollen tappas', { b3: [62, 26] }, 'b3'],
    ['Alla orange tillbaka bakom bollen', { a1: [34, 40], a2: [46, 42], a4: [70, 36], a5: [44, 48], a6: [56, 46], a3: [62, 30] }, 'b3'],
    ['a3 fördröjer, laget är kompakt', {}, 'b3'],
  ]);
  _AN('fu1', [_C(42, 4), _C(58, 4), _C(12, 4), _C(22, 4), _C(78, 4), _C(88, 4), _Z(10, 6, 80, 50)], { a1: [50, 52], b1: [50, 18] }, [
    ['b1 spelar bollen till anfallaren', {}, 'a1'],
    ['b1 springer fram och bromsar', { b1: [50, 34], a1: [50, 46] }, 'a1'],
    ['Stå snett – anfallaren styrs mot sidan', { b1: [46, 36], a1: [60, 38] }, 'a1'],
    ['Bollvinst vid sidan', { b1: [62, 34] }, 'b1'],
  ]);
  _AN('fu2', [_Z(20, 12, 60, 40), _L(20, 12, 80, 12)], { a1: [30, 48], a2: [50, 50], a3: [70, 48], b1: [44, 26], b2: [56, 26], j1: [50, 4, 'T'] }, [
    ['Tre anfallare mot två', {}, 'a2'],
    ['b1 pressar bollen, b2 stänger mitten', { b1: [48, 42], b2: [56, 36] }, 'a2'],
    ['Passning till a3 – rollerna byts', { b2: [64, 40], b1: [54, 36] }, 'a3'],
    ['b2 vinner bollen och spelar till tränaren', { b2: [68, 44] }, 'j1'],
  ]);
  _AN('fu3', [_Z(20, 10, 60, 44)], { a1: [32, 22], a2: [50, 20], a3: [66, 26], a4: [44, 42], b1: [40, 30], b2: [56, 32], b3: [60, 44], b4: [36, 44], j1: [50, 8], j2: [50, 56], j3: [18, 32], j4: [82, 32] }, [
    ['Blå har bollen med anspelare runt', {}, 'b2'],
    ['Orange pressar tillsammans', { a2: [54, 28], a3: [60, 36], a4: [52, 40] }, 'b2'],
    ['Passning till j4 – a3 kliver på', { a3: [76, 32] }, 'j4'],
    ['a4 bryter returen – 2 poäng', { a4: [64, 36] }, 'a4'],
  ]);
  _AN('fu4', [_G(50, 2), _G(50, 62), _Z(25, 2, 50, 60)], { g1: [50, 4], g2: [50, 60], a1: [38, 20], a2: [62, 20], a3: [50, 30], b1: [36, 48], b2: [64, 48], b3: [50, 40] }, [
    ['Blå målvakt ska rulla ut', {}, 'g2'],
    ['Orange stänger närmaste spelare', { a1: [38, 44], a2: [62, 44], a3: [50, 36] }, 'g2'],
    ['Utspelet går till b2 – a2 pressar', { a2: [64, 46] }, 'b2'],
    ['Bollvinst på deras planhalva', { a2: [62, 46] }, 'a2'],
    ['Mål – 2 poäng', {}, [48, 62]],
  ]);
  _AN('fu5', [_L(10, 22, 90, 22), _L(10, 42, 90, 42), _L(30, 4, 30, 60), _L(70, 4, 70, 60)], { a1: [50, 54], a2: [24, 46], a3: [76, 46], a4: [40, 36], a5: [60, 36], b1: [40, 28], b2: [60, 28], b3: [30, 18], b4: [70, 18] }, [
    ['Fem anfallare bygger upp', {}, 'a1'],
    ['Blå stänger mitten', { b1: [44, 34], b2: [56, 34] }, 'a1'],
    ['Bollen går ut till kanten', {}, 'a3'],
    ['Fällan: b2 och b4 kliver på mot kanten', { b2: [72, 40], b4: [78, 38] }, 'a3'],
    ['Bollvinst i kantkorridoren – 2 poäng', {}, 'b4'],
  ]);
  _AN('fa1', [_G(50, 2), _Z(28, 2, 44, 16)], { g1: [50, 4], a1: [36, 22], a2: [50, 26], a3: [64, 22], b1: [44, 14], b2: [56, 14] }, [
    ['Tre anfallare mot två och målvakt', {}, 'a2'],
    ['b1 stänger skottvinkeln, b2 täcker centralt', { b1: [48, 20], b2: [54, 12] }, 'a2'],
    ['Passning till a3', {}, 'a3'],
    ['Målvakten räddar avslutet', { g1: [56, 4] }, 'g1'],
  ]);
  _AN('fa2', [_G(50, 2), _Z(30, 2, 40, 30)], { g1: [50, 4], a1: [50, 32], b1: [50, 16] }, [
    ['Anfallaren har boll, försvararen kommer', {}, 'a1'],
    ['b1 kommer nära, men inte för nära', { b1: [50, 22], a1: [52, 28] }, 'a1'],
    ['Skottet blockeras', { b1: [51, 24] }, [52, 25]],
  ]);
  _AN('fa3', [_G(50, 2), _Z(28, 2, 44, 16), _Z(4, 4, 16, 24), _Z(80, 4, 16, 24)], { g1: [50, 4], a1: [38, 14], a2: [46, 18], a3: [56, 16], a4: [62, 12], b1: [40, 10], b2: [48, 12], b3: [56, 10], b4: [62, 8], j1: [10, 14], j2: [90, 14] }, [
    ['Inlägg från vänster', {}, 'j1'],
    ['Försvararna ser både boll och motståndare', { b2: [46, 14], a2: [46, 15] }, 'j1'],
    ['b2 attackerar bollen i luften', {}, 'b2'],
    ['Rensning högt och brett', {}, [80, 40]],
  ]);
  _AN('fa4', [_G(50, 2), _Z(28, 2, 44, 16), _C(20, 22)], { g1: [50, 4], a1: [80, 18], a2: [52, 24], b1: [50, 14], b2: [20, 24] }, [
    ['Bollen på kanten, b2 startar vid konen', {}, 'a1'],
    ['b2 springer mot mitten av målet', { b2: [42, 12], a2: [54, 12] }, 'a1'],
    ['Inspelet kommer', {}, [52, 10]],
    ['b2 är först på bollen', { b2: [50, 10] }, 'b2'],
  ]);
  _AN('ae1', [_Z(14, 18, 32, 28), _Z(54, 18, 32, 28)], { a1: [18, 22], a2: [42, 22], a3: [30, 42], b1: [30, 30], a4: [60, 24], a5: [80, 24], a6: [70, 42] }, [
    ['Tre håller bollen, en jagar', {}, 'a1'],
    ['b1 bryter', { b1: [38, 24] }, 'b1'],
    ['Alla tre pressar direkt', { a2: [40, 24], a1: [32, 22], a3: [36, 32] }, 'b1'],
    ['Bollen vunnen tillbaka – 1 poäng', {}, 'a2'],
  ]);
  _AN('ae2', [_Z(20, 8, 60, 48)], { a1: [30, 18], a2: [50, 14], a3: [70, 20], a4: [36, 44], a5: [62, 44], b1: [40, 26], b2: [56, 24], b3: [66, 34], b4: [46, 38], b5: [30, 34] }, [
    ['Orange håller bollen', {}, 'a3'],
    ['Bollen tappas', { b3: [68, 26] }, 'b3'],
    ['Den som tappar jagar, övriga stänger', { a3: [68, 28], a5: [66, 36], a2: [58, 20] }, 'b3'],
    ['Vunnen inom sex sekunder – 2 poäng', {}, 'a5'],
  ]);
  _AN('ae3', [_Z(10, 6, 80, 52), _Z(12, 8, 14, 14), _Z(74, 42, 14, 14)], { a1: [20, 14], a2: [30, 30], a3: [50, 20], b1: [60, 40], b2: [44, 44], b3: [70, 24] }, [
    ['Tjuvarna (blå) tar bollar från böndernas hem', {}, 'b3'],
    ['b3 dribblar mot sitt hem', { b3: [68, 38] }, 'b3'],
    ['a3 kliver på och tar tillbaka bollen', { a3: [66, 36] }, 'a3'],
    ['Bollen tillbaka hem', { a3: [24, 16] }, 'a3'],
  ]);
})();

/* ---------- Mallar för animationer (v13) ---------- */
/* Läs spelarantal ur en övningstext: "7 mot 7 + 2", "4+2 mot 3", "2 lag om 7 spelare (6 utespelare och 1 målvakt)" */
function ssgCount(t) {
  t = String(t || ''); let m = t.match(/(\d{1,2})\s*(?:\+\s*(\d)\s*)?mot\s*(\d{1,2})(?:\s*\+\s*(\d))?/i);
  if (m) { const a = +m[1], b = +m[3]; return { a, b, j: +(m[2] || m[4] || 0), gk: /målvakt/i.test(t), fmt: a === b && [7, 8, 9, 11].includes(a) && !/(plus|\+|och|med) målvakt/i.test(t.slice(m.index, m.index + 40)) }; }
  m = t.match(/(\d)\s*lag om\s*(\d{1,2})/i);
  if (m) { const u = t.match(/(\d{1,2})\s*utespelare/i); const n = u ? +u[1] : +m[2]; return { a: n, b: n, j: 0, gk: /målvakt/i.test(t) }; }
  return null;
}
const TPL = (function () {
  const rnd = seed => { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const r1 = v => Math.round(v * 10) / 10;
  const box = (x, y, w, h) => [_Z(x, y, w, h)];
  const goalsOf = (g, Y0, Y1) => g === 'big' ? [_G(50, Y0), _G(50, Y1)] : g === 'small' ? [_G(35, Y0), _G(65, Y0), _G(35, Y1), _G(65, Y1)] : g === 'four' ? [_G(18, Y0), _G(82, Y0), _G(18, Y1), _G(82, Y1)] : g === 'one' ? [_G(50, Y0)] : g === 'line' ? [_L(20, Y0 + 2, 80, Y0 + 2), _L(20, Y1 - 2, 80, Y1 - 2)] : [];
  function cap(c, i, d) { return (c && c[i]) || d; }
  return {
    /* lek (v29): alla rör sig mjukt i ytan, jagarna jagar närmaste spelare, frysregler och egen boll följer texten */
    lek(id, o) {
      const R = rnd(id), Z = o.zone || [20, 8, 60, 48], ch = o.chasers == null ? 1 : o.chasers;
      const B = BANK.length && BANK[BANK.length - 1].id === id ? BANK[BANK.length - 1] : null;
      const txt = ((B && (B.name + ' ' + (B.orig || '') + ' ' + (B.org || '') + ' ' + (B.rules || ''))) || '') + ' ' + (o.caps || []).join(' ');
      const n = Math.max(1, Math.min(12, o.n || 8));
      const allBall = o.ball === 'all' || /alla (har |med )(en |egen )?boll|alla dribblar|egen boll|varsin boll|en boll var|med boll var/i.test(txt);
      const freeze = /fryser|frys|frysta|stå still/i.test(txt);
      const x0 = Z[0] + 4, y0 = Z[1] + 4, x1 = Z[0] + Z[2] - 4, y1 = Z[1] + Z[3] - 4;
      const clamp = p => [r1(Math.max(x0, Math.min(x1, p[0]))), r1(Math.max(y0, Math.min(y1, p[1])))];
      /* utgångsläge: utspritt rutnät med lite slump, inte klumpar */
      const cols = Math.ceil(Math.sqrt(n * Z[2] / Z[3])), rows = Math.ceil(n / cols); const pl = {}, pos = {}, head = {};
      for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols); const p = clamp([x0 + (x1 - x0) * (cols === 1 ? .5 : c / (cols - 1)) + (R() - .5) * 5, y0 + (y1 - y0) * (rows === 1 ? .5 : r / (rows - 1)) + (R() - .5) * 5]); pl['a' + (i + 1)] = p; pos['a' + (i + 1)] = p; head['a' + (i + 1)] = R() * Math.PI * 2; }
      for (let i = 1; i <= ch; i++) { const p = [r1(Z[0] + Z[2] / 2 + (i - (ch + 1) / 2) * 8), r1(Z[1] + Z[3] / 2)]; pl['b' + i] = p.concat(o.chLabel || 'J'); pos['b' + i] = p; }
      const frozen = new Set();
      const step = (focus, extra) => { /* alla fria rör sig 5–8 enheter i en mjukt vriden riktning och studsar mot kanterna */
        const m = {};
        Object.keys(head).forEach(k => {
          if (frozen.has(k)) return; head[k] += (R() - .5) * 1.4; const d = 5 + R() * 3;
          let p = [pos[k][0] + Math.cos(head[k]) * d, pos[k][1] + Math.sin(head[k]) * d];
          if (p[0] < x0 || p[0] > x1) head[k] = Math.PI - head[k]; if (p[1] < y0 || p[1] > y1) head[k] = -head[k];
          p = clamp(p); pos[k] = p; m[k] = p;
        });
        Object.assign(m, extra || {}); Object.keys(extra || {}).forEach(k => pos[k] = extra[k]);
        return m;
      };
      const chase = (target, reach) => { /* varje jagare går mot närmaste fria spelare, den första mot målet */
        const m = {};
        for (let i = 1; i <= ch; i++) {
          const k = 'b' + i; let t = i === 1 && target ? target : null;
          if (!t) { let best = 1e9; Object.keys(head).forEach(a => { if (frozen.has(a) || [...frozen].some(z => Math.hypot(pos[a][0] - pos[z][0], pos[a][1] - pos[z][1]) < 10)) return; const d = Math.hypot(pos[a][0] - pos[k][0], pos[a][1] - pos[k][1]); if (d < best) { best = d; t = a; } }); }
          if (!t) continue; const dx = pos[t][0] - pos[k][0], dy = pos[t][1] - pos[k][1], d = Math.hypot(dx, dy) || 1;
          const s = reach && i === 1 ? Math.max(0, d - 3) : Math.min(9, d * .6); m[k] = clamp([pos[k][0] + dx / d * s, pos[k][1] + dy / d * s]); pos[k] = m[k];
        }
        return m;
      };
      const caps = o.caps || []; const f = [];
      const tgt = 'a' + Math.min(n, 2), helper = 'a' + Math.min(n, 3);
      f.push([cap(caps, 0, ch ? 'Alla rör sig – jagaren startar i mitten' : 'Alla rör sig i ytan'), {}, 'a1']);
      if (ch && freeze) {
        /* frysregel: 0 start · 1 kullad och fryser · 2 kompis befriar · 3 fri igen */
        f.push([cap(caps, 1, 'Kullad – frys på stället'), (() => { const m = step(); delete m[tgt]; return Object.assign(m, chase(tgt, true)); })(), tgt]); frozen.add(tgt);
        const m3 = step(); const hp = clamp([pos[tgt][0] - 5, pos[tgt][1] + 1]); m3[helper] = hp; pos[helper] = hp; Object.assign(m3, chase(null));
        f.push([cap(caps, 2, 'En kompis befriar'), m3, helper]);
        frozen.delete(tgt); f.push([cap(caps, 3, 'Fri igen – fortsätt'), Object.assign(step(), chase(null)), tgt]);
      } else if (ch) {
        /* kull: 0 start · 1 alla rör sig · 2 jagaren hinner ikapp · 3 byt roller */
        f.push([cap(caps, 1, 'Titta upp och hitta fri yta'), Object.assign(step(), chase(tgt)), tgt]);
        const m2 = step(); delete m2[tgt]; Object.assign(m2, chase(tgt, true)); f.push([cap(caps, 2, 'Jagaren hinner ikapp'), m2, tgt]); frozen.add(tgt);
        f.push([cap(caps, 3, 'Byt roller och fortsätt'), Object.assign(step(), chase(null)), 'b1']);
      } else {
        f.push([cap(caps, 1, 'Titta upp och hitta fri yta'), step(), 'a1']);
        f.push([cap(caps, 2, 'Byt riktning och tempo'), step(), 'a1']);
        f.push([cap(caps, 3, 'Fortsätt – nytt moment'), step(), 'a1']);
      }
      for (let k = f.length; k < caps.length; k++) f.push([caps[k], Object.assign(step(), ch ? chase(null) : {}), 'a1']);
      (o.extra || []).forEach(c => f.push([c, Object.assign(step(), ch ? chase(null) : {}), 'a2']));
      _AN(id, (o.st || []).concat(box(...Z)), pl, f);
      if (allBall) ANIMS[id].ballAll = true;
      ANIMS[id].tpl = 'lek';
    },
    /* passningsmönster: stationer och ordning */
    pass(id, o) {
      const pts = o.pts; const pl = {}; pts.forEach((p, i) => pl['a' + (i + 1)] = p.slice(0, 2));
      (o.def || []).forEach((p, i) => pl['b' + (i + 1)] = p);
      const f = [[cap(o.caps, 0, 'Utgångsläge'), {}, 'a' + (o.seq[0] + 1)]];
      for (let k = 1; k < o.seq.length; k++) {
        const from = 'a' + (o.seq[k - 1] + 1), to = 'a' + (o.seq[k] + 1); const m = {};
        if (o.follow) { const tp = pts[o.seq[k]]; m[from] = [r1(tp[0] + (from === to ? 0 : -3)), r1(tp[1] + 3)]; }
        if (o.def && o.def.length) m.b1 = [r1((pts[o.seq[k]][0] + 50) / 2), r1((pts[o.seq[k]][1] + 32) / 2)];
        f.push([cap(o.caps, k, 'Passning till ' + to), m, to]);
      }
      if (o.shot) f.push([cap(o.caps, o.seq.length, 'Avslut'), {}, o.shot]);
      /* v29: målvakt och mål när texten säger det */
      const Bp = BANK.length && BANK[BANK.length - 1].id === id ? BANK[BANK.length - 1] : null; const tx = Bp ? Bp.name + ' ' + (Bp.orig || '') + ' ' + (Bp.org || '') : '';
      let stp = o.st || [];
      if (/målvakt/i.test(tx) && !/utan målvakt/i.test(tx)) { pl.g1 = [50, 5]; if (!stp.some(e => e.t === 'goal')) stp = stp.concat([_G(50, 3)]); }
      _AN(id, stp, pl, f);
    },
    /* rondo: n ute, m inne */
    rondo(id, o) {
      const no = o.out || 4, ni = o.inn || 1, s = Math.min(54, (o.size || 24) * 1.6), cx = 50, cy = 32, h = s / 2; const pl = {};
      const ring = []; for (let i = 0; i < no; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / no; ring.push([r1(cx + Math.cos(a) * h * 1.1), r1(cy + Math.sin(a) * h * 0.9)]); }
      ring.forEach((p, i) => pl['a' + (i + 1)] = p); for (let i = 0; i < ni; i++) pl['b' + (i + 1)] = [cx - 3 + i * 6, cy + (i % 2) * 3];
      const f = [[cap(o.caps, 0, no + ' mot ' + ni + ': håll bollen'), {}, 'a1']];
      const seq = [2, Math.min(no, 4), 1, Math.max(2, no - 1)];
      seq.forEach((t, k) => { const tp = ring[t - 1]; const m = { b1: [r1((tp[0] + cx) / 2), r1((tp[1] + cy) / 2)] }; if (ni > 1) m.b2 = [r1(cx + (tp[0] - cx) * 0.2), r1(cy + (tp[1] - cy) * 0.2 + 3)]; f.push([cap(o.caps, k + 1, k === 2 ? 'Passning genom försvararna' : 'Rör bollen, nya vinklar'), m, 'a' + t]); });
      f.push([cap(o.caps, 5, 'Brytning – byt in i mitten'), { b1: ring[1] }, 'b1']);
      _AN(id, o.st || [_Z(cx - h - 2, cy - h * 0.9 - 2, s + 4, s * 0.9 + 4)], pl, f);
    },
    /* smålagsspel (v29): spelarantal från texten, uppställning i rader, försvaret flyttar mot bollen och berättelsen följer måltypen */
    ssg(id, o) {
      const R = rnd(id), g = o.goals || 'big', Y0 = 3, Y1 = 61, X0 = o.x0 || 15, W = o.w || 70;
      const B = BANK.length && BANK[BANK.length - 1].id === id ? BANK[BANK.length - 1] : null;
      const setup = B ? ((B.orig || '') + '. ' + (B.org || '') + '. ' + (B.rules || '')).split(/(?<=[.!?])\s+/).filter(x => !/variant|större|mindre|progression|nivå|svårare|lättare/i.test(x)).join(' ') : '';
      let na = o.na || 4, nb = o.nb || na, jok = o.jok || 0;
      /* v34: själva upplägget går före rubriken – "Taktisk match 11 mot 11" kan vara 5 mot 5 i övningen */
      let t = ssgCount(setup) || ssgCount(B ? B.name : '');
      /* 7, 8, 9 och 11 mot lika många är spelformer där målvakten räknas in */
      if (t && t.fmt && (o.gk || t.gk || (o.goals || 'big') === 'big')) t = Object.assign({}, t, { a: t.a - 1, b: t.b - 1 }); if (t && !o.fixed) { if (t.a > na || t.b > nb) { na = t.a; nb = t.b; } if (t.j && !o.jok) jok = Math.min(4, t.j); }
      na = Math.max(1, Math.min(11, na)); nb = Math.max(1, Math.min(11, nb));
      const gk = (o.gk || (t && t.gk)) && g === 'big';
      const xL = X0 + 5, xR = X0 + W - 5; const pl = {}, home = {};
      /* rader: lag a anfaller uppåt (mot Y0) och står i nedre halvan, lag b försvarar övre målet */
      const rowsOf = (n, yA, yB) => { const per = n <= 4 ? n : n <= 8 ? Math.ceil(n / 2) : Math.ceil(n / 3); const rows = Math.ceil(n / per); const out = []; for (let i = 0; i < n; i++) { const r = Math.floor(i / per), inRow = Math.min(per, n - r * per), c = i - r * per; out.push([r1(xL + (xR - xL) * (inRow === 1 ? .5 : (c + .5) / inRow) + (R() - .5) * 2), r1(rows === 1 ? (yA + yB) / 2 : yA + (yB - yA) * r / (rows - 1))]); } return out; };
      rowsOf(na, 54, 36).forEach((p, i) => { pl['a' + (i + 1)] = p; home['a' + (i + 1)] = p; });
      rowsOf(nb, 14, 30).forEach((p, i) => { pl['b' + (i + 1)] = p; home['b' + (i + 1)] = p; });
      if (gk) { pl.g1 = [50, Y0 + 2]; pl.g2 = [50, Y1 - 2]; }
      for (let i = 0; i < jok; i++) pl['j' + (i + 1)] = o.jokPos && o.jokPos[i] ? o.jokPos[i] : [i % 2 ? X0 + W - 2 : X0 + 2, 32 + (i > 1 ? (i % 2 ? 10 : -10) : 0)];
      const pos = Object.assign({}, pl); Object.keys(pos).forEach(k => pos[k] = pos[k].slice(0, 2));
      const A = Object.keys(pl).filter(k => k[0] === 'a'), D = Object.keys(pl).filter(k => k[0] === 'b');
      const near = (list, p) => list.slice().sort((x, y) => Math.hypot(pos[x][0] - p[0], pos[x][1] - p[1]) - Math.hypot(pos[y][0] - p[0], pos[y][1] - p[1]));
      /* försvaret: hela laget förskjuts mot bollsidan, närmaste pressar bollhållaren */
      const shift = (ball, m) => { const p = pos[ball] || ball; const dx = (p[0] - 50) * .35; const pr = near(D, p)[0];
        D.forEach(k => { const h = home[k]; let q = k === pr ? [p[0] + (p[0] < 50 ? 3 : -3), p[1] - 4] : [h[0] + dx, h[1] + (p[1] < 32 ? -3 : 2)]; q = [r1(Math.max(X0 + 2, Math.min(X0 + W - 2, q[0]))), r1(Math.max(Y0 + 4, Math.min(Y1 - 4, q[1])))]; m[k] = q; pos[k] = q; }); return m; };
      const mv = (k, p, m) => { const q = [r1(p[0]), r1(p[1])]; m[k] = q; pos[k] = q; return m; };
      const back = A.slice().sort((x, y) => pos[y][1] - pos[x][1])[0];
      const wide = A.slice().sort((x, y) => Math.abs(pos[y][0] - 50) - Math.abs(pos[x][0] - 50)).find(k => k !== back) || back;
      const mid = A.find(k => k !== back && k !== wide) || wide;
      const run = A.slice().sort((x, y) => pos[x][1] - pos[y][1]).find(k => k !== back && k !== wide && k !== mid) || mid;
      const caps = o.caps || []; const f = []; const lbl = (na + (jok ? '+' + jok : '')) + ' mot ' + nb + (gk ? ' med målvakter' : '');
      f.push([cap(caps, 0, lbl), {}, back]);
      f.push([cap(caps, 1, 'Spela ut till fri spelare på kanten'), shift(jok ? 'j1' : wide, mv(mid, [pos[mid][0] + (pos[wide][0] < 50 ? -4 : 4), pos[mid][1] - 3], {})), jok ? 'j1' : wide]);
      if (g === 'none') {
        /* possession: bollen cirkulerar, försvaret flyttar efter */
        f.push([cap(caps, 2, 'Ny vinkel – spelbar mellan försvararna'), shift(mid, mv(mid, [50 + (R() - .5) * 10, 30], {})), mid]);
        const opp = A.slice().sort((x, y) => (Math.abs(pos[y][0] - pos[wide][0])) - (Math.abs(pos[x][0] - pos[wide][0])))[0];
        f.push([cap(caps, 3, 'Spelvändning till andra sidan'), shift(opp, mv(opp, [pos[opp][0], pos[opp][1] - 4], {})), opp]);
        f.push([cap(caps, 4, 'Poäng – fortsätt hålla bollen'), shift(back, {}), back]);
      } else {
        f.push([cap(caps, 2, 'In i mitten mellan linjerna'), shift(mid, mv(mid, [pos[mid][0], Math.max(Y0 + 18, pos[mid][1] - 8)], {})), mid]);
        const m3 = mv(run, [pos[run][0] + (pos[run][0] < 50 ? 6 : -6), Y0 + 10], {}); const dfd = near(D, pos[run])[0]; mv(dfd, [pos[run][0] + 2, Y0 + 12], m3);
        f.push([cap(caps, 3, 'Löpning i djupled – passning in i ytan'), m3, run]);
        const end = g === 'big' || g === 'one' ? [48, Y0] : g === 'small' ? [pos[run][0] < 50 ? 35 : 65, Y0] : g === 'four' ? [pos[run][0] < 50 ? 18 : 82, Y0] : null;
        if (g === 'line') f.push([cap(caps, 4, 'Driv över linjen – poäng'), mv(run, [pos[run][0], Y0 + 2], {}), run]);
        else f.push([cap(caps, 4, 'Avslut – mål'), {}, end || run]);
      }
      for (let k = f.length; k < caps.length; k++) f.push([caps[k], shift(back, {}), back]);
      _AN(id, (o.st || []).concat(goalsOf(g, Y0, Y1)).concat(o.noBox ? [] : [_Z(X0, Y0, W, Y1 - Y0)]), pl, f);
      ANIMS[id].tpl = 'ssg';
    },
    /* 1 mot 1 */
    duel(id, o) {
      const to = o.to || 'goal'; const st = to === 'goal' ? [_G(50, 3), _Z(35, 3, 30, 54)] : to === 'two' ? [_G(50, 3), _G(50, 61), _Z(35, 3, 30, 58)] : [_L(30, 8, 70, 8), _L(30, 56, 70, 56)];
      const pl = { a1: [50, 52], b1: [50, 26] }; if (to !== 'line') pl.g1 = [50, 5]; if (o.extraA) pl.a2 = [62, 54];
      _AN(id, st, pl, [[cap(o.caps, 0, 'Anfallaren startar med bollen'), {}, 'a1'], [cap(o.caps, 1, 'Försvararen kliver fram och bromsar'), { a1: [50, 40], b1: [50, 30] }, 'a1'], [cap(o.caps, 2, 'Fint och riktningsförändring'), { a1: [57, 34], b1: [52, 30] }, 'a1'], [cap(o.caps, 3, to === 'line' ? 'Förbi – driv över linjen' : 'Förbi – avslut'), { a1: [56, to === 'line' ? 10 : 18] }, to === 'line' ? 'a1' : [52, 3]]]);
    },
    /* skott/avslut med passning från tränare */
    shoot(id, o) {
      const pl = { g1: [50, 5], a1: [o.side ? 30 : 46, 38], a2: [o.side ? 30 : 46, 42], a3: [o.side ? 30 : 46, 46], j1: [o.side ? 66 : 58, 24, 'T'] };
      if (o.def) pl.b1 = [50, 18];
      _AN(id, [_G(50, 3), _Z(28, 3, 44, 16)].concat(o.cones ? [_C(40, 30), _C(56, 26)] : []), pl, [[cap(o.caps, 0, 'Kö framför målet, tränaren lägger upp'), {}, 'a1'], [cap(o.caps, 1, 'Passning till tränaren'), { a1: [o.side ? 36 : 48, 30] }, 'j1'], [cap(o.caps, 2, 'Tillbakaläggning i löpriktningen'), { a1: [o.side ? 44 : 52, 22] }, 'a1'], [cap(o.caps, 3, 'Avslut – träffa med vristen'), { g1: [54, 5] }, [56, 3]], [cap(o.caps, 4, 'Hämta bollen, nästa på tur'), { a1: [62, 44] }, 'a2']]);
    },
    /* stafett i två led */
    relay(id, o) {
      const cones = [];[30, 70].forEach(x => { for (let i = 0; i < 4; i++) cones.push(_C(x + (i % 2 ? 4 : -4), 44 - i * 9)); });
      _AN(id, cones.concat(o.goal ? [_G(30, 3), _G(70, 3)] : []), { a1: [30, 56], a2: [30, 60], a3: [26, 60], b1: [70, 56], b2: [70, 60], b3: [74, 60] }, [[cap(o.caps, 0, 'Två lag i varsitt led'), {}, 'a1'], [cap(o.caps, 1, 'Slalom mellan konerna'), { a1: [34, 40], b1: [66, 40] }, 'a1'], [cap(o.caps, 2, 'Runt sista konen'), { a1: [26, 18], b1: [74, 18] }, 'a1'], [cap(o.caps, 3, o.goal ? 'Avslut i målet' : 'Tillbaka – nästa startar'), o.goal ? { a1: [30, 10] } : { a1: [30, 54], a2: [30, 52] }, o.goal ? [30, 3] : 'a2']]);
    },
    /* inlägg */
    cross(id, o) {
      const pl = { g1: [50, 5], a1: [88, 30], a2: [56, 26], a3: [42, 28] }; if (o.def) { pl.b1 = [54, 12]; pl.b2 = [44, 12]; }
      _AN(id, [_G(50, 3), _Z(28, 3, 44, 16), _Z(80, 3, 18, 40)], pl, [[cap(o.caps, 0, 'Inläggsspelaren på kanten'), {}, 'a1'], [cap(o.caps, 1, 'Driv i korridoren'), { a1: [90, 12] }, 'a1'], [cap(o.caps, 2, 'Löpning: nära och bortre stolpen'), { a2: [58, 8], a3: [44, 12] }, 'a1'], [cap(o.caps, 3, 'Inlägget'), {}, 'a2'], [cap(o.caps, 4, 'Avslut'), { g1: [54, 5] }, [54, 3]]]);
    },
  };
})();
Object.keys(TPL).forEach(k => { const f = TPL[k]; TPL[k] = (id, o) => { const r = f(id, o); if (ANIMS[id]) ANIMS[id].tpl = ANIMS[id].tpl || k; return r; }; });
const _X = (id, tpl, o, meta) => { BANK.push(Object.assign({ id, level: 'C' }, meta)); TPL[tpl](id, o || {}); };

/* ---------- SvFF-material: Södermanlands FF övningsbank 7 mot 7 och SvFF-pass (v13) ---------- */
SOURCES.sod = { org: 'Södermanlands Fotbollförbund', title: 'Övningsbank 7 mot 7 – exempelträning', url: 'https://sodermanland.svenskfotboll.se/4adfa5/globalassets/distrikt/sodermanland/bilder/utbildning/spelarutbildning/ovningsbank-7-mot-7-exempeltraning.pdf' };
SOURCES.sa_upp = { org: 'SvFF träningspass (via Sportadmin)', title: 'Speluppbyggnad – träningspass', url: 'https://cdn.sportadmin.se/2238/861d299d3ee0a640bbde950f58d8c3ac604b2c1bab8eb87ff19117710c80603c.pdf' };
SOURCES.sa_avsl = { org: 'SvFF träningspass (via Sportadmin)', title: '11 mot 11 – Komma till avslut och göra mål', url: 'https://cdn.sportadmin.se/1730/380e30de5191c57174a1dd4310f4b0ef717a50b42bb4f2d9c968aa5b02ff5aa4.pdf' };
const _SD = o => Object.assign({ style: 'sv', src: 'sod', ages: '10+', phase: 'Anfall', stage: 'Speluppbyggnad' }, o);
const UP = 'Speluppbyggnad', KO = 'Kontring', AV = 'Komma till avslut och göra mål', FU = 'Förhindra speluppbyggnad', AE = 'Återerövring', FA = 'Förhindra och rädda avslut';
/* Anfall – speluppbyggnad */
_X('sd01', 'pass', { pts: [[30, 50], [44, 34], [30, 20], [56, 20], [70, 34], [70, 50]], seq: [0, 1, 0, 3, 4, 5], follow: false, st: [_Z(20, 12, 60, 44)], caps: ['Fem stationer i en 30 × 20-yta', 'A spelar framåt till B', 'B lägger tillbaka – djup bakåt', 'A hittar D på andra sidan', 'D till E', 'Spelet vänder från E'] }, _SD({ name: 'Spelbredd och speldjup – passningskedja', cat: 'pass', type: 'Passningsövning', min: 5, max: 10, orig: 'Yta 30 × 20 m, fem spelare A–E i ett passningsmönster.', org: 'Bollen går A–B–C–A–D–E och vänder sedan tillbaka från E.', rules: 'Bollen ska spelas både framåt och bakåt i kedjan. Byt plats efter några varv.', points: ['Ge djup framåt när bollhållaren är rättvänd', 'Rör dig mot fri yta när det blir trångt', 'Passa vidare direkt när det går'], harder: 'A–B–A–D–A: C möter men A passar till E, och C ger understöd' }));
_X('sd02', 'pass', { pts: [[20, 50], [32, 30], [20, 12], [44, 12], [80, 50], [68, 30], [80, 12], [56, 12]], seq: [0, 1, 3, 2, 0], st: [_Z(12, 6, 76, 52)], caps: ['Två parallella passningsmönster', 'X1 spelar framåt', 'Diagonal passning', 'Bakåt för att vända', 'Rotation: X2 tar X1:s plats'] }, _SD({ name: 'Bredd och djup i två banor', cat: 'pass', type: 'Passningsövning', min: 8, max: 14, orig: 'Yta 45 × 30 m med åtta stationer, två banor som körs parallellt.', org: 'X1–X8 passar i ett fast mönster, med samma mönster spegelvänt på andra sidan.', rules: 'Rotation efter varje passning: X2 till X1, X1 till X3 och X3 bakom X7.', points: ['Skapa spelbredd', 'Ge passningsalternativ framåt, bakåt och diagonalt', 'Kommunicera innan bollen kommer'], harder: 'X8 blir passiv motståndare till X3' }));
_X('sd03', 'rondo', { out: 3, inn: 1, size: 18, caps: ['3 mot 1 i en liten yta', 'Sök den lediga ytan', 'Vinkel – inte rakt fram', 'Passning förbi försvararen', 'Nya vinklar', 'Byt försvarare'] }, _SD({ name: '3 mot 1 – spelbarhet och spelavstånd', cat: 'poss', type: 'Rondo', ages: '8+', min: 4, max: 12, orig: 'Yta 12 × 8 m, tre anfallare mot en försvarare.', org: 'Tre håller bollen mot en.', rules: 'Byt försvarare efter brytning eller efter en bestämd tid.', points: ['Se lediga ytor och rör dig dit', 'Passa i vinkel, inte rakt fram', 'Rätt avstånd till bollhållaren'], harder: 'Max två touch' }));
_X('sd04', 'rondo', { out: 4, inn: 2, size: 22 }, _SD({ name: '4 mot 2 i nio delytor', cat: 'poss', type: 'Rondo', min: 6, max: 12, orig: 'Yta 12 × 9 m indelad i nio rutor på 4 × 3 m.', org: 'Fyra mot två. Anfallarna sprider sig i olika rutor.', rules: 'Byt roller efter brytning eller tid. Anfallarna får inte stå i samma ruta.', points: ['Flera passningsalternativ samtidigt', 'Bra spelavstånd i laget', 'Ta en ny ruta efter varje passning'], easier: 'Fritt antal touch', harder: 'Max två touch' }));
_AN('sd04', [
  _Z(14, 5, 72, 54), ..._sq(14, 5, 86, 59),
  _L(38, 5, 38, 59), _L(62, 5, 62, 59),
  _L(14, 23, 86, 23), _L(14, 41, 86, 41),
], {
  a1: [24, 13], a2: [76, 13], a3: [76, 50], a4: [24, 50],
  b1: [44, 28], b2: [55, 37],
}, [
  ['Fyra anfallare i olika rutor. Två försvarare i mitten.', {}, 'a1'],
  ['Orange 1 spelar till orange 2 och flyttar till en ledig ruta.', { a1: [27, 32], b1: [60, 22], b2: [60, 36] }, 'a2'],
  ['Orange 2 spelar till orange 3 och söker en ny ruta.', { a2: [79, 32], b1: [66, 27], b2: [66, 43] }, 'a3'],
  ['Orange 3 spelar till orange 4 och flyttar in i mittenrutan längst ner.', { a3: [50, 52], b1: [53, 29], b2: [48, 43] }, 'a4'],
  ['Orange 4 spelar till orange 1 och flyttar till en ny ruta.', { a4: [27, 15], b1: [37, 34], b2: [46, 41] }, 'a1'],
]);

_X('sd05', 'ssg', { na: 4, nb: 4, goals: 'none', jok: 3, jokPos: [[50, 4], [16, 32], [84, 32]], caps: ['4 mot 4 + 3 väggar', 'Fyra passningar i laget', 'Hitta väggen på andra kortsidan', 'Byt yta', 'Poäng'] }, _SD({ name: '4 mot 4 + 3 väggar, byt yta', cat: 'poss', type: 'Positionsspel', min: 11, max: 15, orig: 'Yta 40 × 30 m i två halvor på 20 × 30 m. Tre väggspelare: en på kortsidan och två på långsidorna.', org: 'Fyra mot fyra i ena halvan med tre väggar.', rules: 'Efter fyra passningar ska laget hitta väggen på motsatt kortsida. Då byter spelet yta och långsidesväggarna följer med i djupled.', points: ['Bredd och djup hela tiden', 'Passningsalternativ framåt, bakåt och diagonalt', 'Snabb förflyttning när ytan byts'] }));
_X('sd06', 'ssg', { na: 4, nb: 4, goals: 'four', jok: 1, jokPos: [[50, 32]], caps: ['4 mot 4 + 1 med fyra konmål', 'Spela bredd', 'Djup bakåt från sidan', 'Vänd mot det öppna målet', 'Mål i konmålet'] }, _SD({ name: 'Fyra konmål med joker', cat: 'spel', type: 'Smålagsspel', min: 9, max: 12, orig: 'Yta 30 × 30 m med fyra konmål, två per lag.', org: 'Fyra mot fyra plus en joker som alltid spelar med laget som har bollen.', rules: 'Varje lag försvarar två mål och anfaller mot två.', points: ['Spelbredd och speldjup', 'Djup bakåt från sidopositionen', 'Vänd spelet mot det mål som är öppet'] }));
_X('sd07', 'ssg', { na: 3, nb: 3, gk: true, jok: 2, caps: ['3 mot 3 + 2 med målvakter', 'Minst tre passningar', 'Titta upp – läs läget', 'Passning till fri yta', 'Mål'] }, _SD({ name: '3 mot 3 + 2 med mål', cat: 'spel', type: 'Smålagsspel', min: 8, max: 12, orig: 'Yta 30 × 20 m med två mål och målvakter.', org: 'Tre mot tre plus två jokrar för laget med bollen.', rules: 'Minst tre passningar i laget innan mål får göras. Byt jokrar efter en stund.', points: ['Se lediga ytor', 'Titta upp innan du tar emot', 'Erbjud passningsvinkel direkt'] }));
_X('sd08', 'ssg', { na: 3, nb: 3, goals: 'none', jok: 2 }, _SD({ name: '3 mot 3 + 2 utan mål', cat: 'poss', type: 'Positionsspel', min: 8, max: 12, orig: 'Yta 25 × 20 m.', org: 'Tre mot tre plus två jokrar för laget med bollen.', rules: 'Håll bollen. Byt jokrar efter två minuter.', points: ['Rätt avstånd till bollhållaren', 'Rör dig ur skuggan', 'Titta upp innan mottagning'] }));
_X('sd09', 'pass', { pts: [[20, 50], [40, 46], [50, 30], [60, 46], [80, 50], [80, 20]], seq: [0, 1, 2, 3, 4, 5], st: [_Z(10, 8, 80, 50)], caps: ['Passningskedja över hela bredden', 'In mot mitten', 'Tillbakaspel för att vända', 'Ut mot andra sidan', 'Kantspelaren får bollen', 'Kantspelaren går framåt'] }, _SD({ name: 'Spelvändning via kanten', cat: 'pass', type: 'Passningsövning', min: 6, max: 12, orig: 'Yta 50 × 40 m, sex stationer från kant till kant.', org: 'X1–X5 passar i kedja och X5 hittar X6 på kanten. Upprepa åt andra hållet.', rules: 'Spelet vänds via tillbakaspel. Den som passat stöttar kantspelaren.', points: ['Sök lediga ytor på kanterna', 'Hjälp kantspelaren med understöd', 'Tempo i passningarna'] }));
_X('sd10', 'ssg', { na: 6, nb: 6, gk: true, st: [_L(20, 3, 20, 61), _L(80, 3, 80, 61)], caps: ['6 mot 6 med fasta kantspelare', 'Spela ut till kanten', 'Vänd spelet', 'Båda kanterna har haft bollen', 'Mål räknas'] }, _SD({ name: '6 mot 6 – mål efter spelvändning', cat: 'spel', type: 'Smålagsspel', min: 14, max: 16, orig: 'Yta 50 × 60 m med två mål, två korridorer på kanterna.', org: 'Sex mot sex med målvakter. Varje lag har två fasta kantspelare i korridorerna.', rules: 'Kantspelarna får inte pressas. Mål räknas bara efter en spelvändning där båda kantspelarna haft bollen.', points: ['Vad gör du när kantspelaren har bollen?', 'Hjälp kantspelaren med understöd', 'Snabb förflyttning mot bollsidan'], harder: 'Spela utan fasta kantspelare – kravet på spelvändning gäller' }));
_X('sd11', 'pass', { pts: [[30, 54], [30, 34], [50, 32], [70, 34], [70, 54], [50, 12]], seq: [0, 1, 2, 3, 5], st: [_Z(20, 8, 60, 50)], caps: ['Sex spelare med mittspelare', 'Upp i djupled', 'In i mitten', 'Byt sida', 'Passning framför löpningen'] }, _SD({ name: 'Spelvändning med mittspelare', cat: 'pass', type: 'Passningsövning', min: 6, max: 10, orig: 'Yta 35 × 20 m med mittspelare.', org: 'X1–X6 i mönster där X3 och X4 byter sida. X5 och X6 startar anfallet.', rules: 'Passningen till X4 slås framför löpningen. Byt mittspelare efter några varv.', points: ['Alternativ framåt, bakåt och diagonalt', 'Speldjup', 'Passa framför löpande spelare'] }));
_X('sd12', 'pass', { pts: [[50, 8], [86, 32], [50, 56], [14, 32], [44, 30], [56, 34]], seq: [4, 0, 5, 1, 4, 2], follow: true, st: [_Z(30, 14, 40, 36)], caps: ['Tre i mitten, en på varje sida', 'Ut till sidan', 'In till den fria i mitten', 'Ut igen', 'Följ bollen och byt plats', 'Alltid en fri i mitten'] }, _SD({ name: 'Passningstjärnan', cat: 'pass', type: 'Passningsövning', ages: '8+', min: 7, max: 11, orig: 'Yta 15 × 15 m. Tre spelare i mitten, två har boll, en spelare utanför varje sida.', org: 'Bollarna spelas ut till sidorna och in igen.', rules: 'Spelarna följer sin passning och byter plats. Det ska alltid finnas minst en fri spelare i mitten.', points: ['Första touchen i den riktning du ska spela', 'Passa när medspelaren är redo', 'Hård, låg passning'] }));
/* Kontring */
_X('sd13', 'pass', { pts: [[20, 50], [40, 30], [20, 30], [60, 14], [80, 30], [80, 50]], seq: [0, 1, 2, 3, 4], follow: true, st: [_Z(12, 8, 76, 50)], caps: ['X1 spelar till X2', 'X2 tillbaka till X3', 'X3 slår djupt', 'X1 har löpt – djupledspassning', 'Vidare till X4'] }, _SD({ name: 'Kontring – passa i djupled', cat: 'pass', phase: 'Anfall', stage: KO, type: 'Passningsövning', min: 7, max: 12, orig: 'Yta 35 × 15 m, nio spelare i ett mönster som vänder.', org: 'X1 till X2, tillbaka till X3, djupt till X1 som spelar vidare till X4 eller X5.', rules: 'Följ bollen till motsatt sida. Övningen vänder.', points: ['Passa till ytan framför löpande spelare', 'Framåtpassningar med kontroll', 'Starta löpningen när passningen slås'] }));
_X('sd14', 'pass', { pts: [[30, 54], [30, 40], [30, 26], [50, 54], [50, 40], [50, 26], [70, 54], [70, 40]], seq: [0, 1, 2, 5, 4, 3], follow: true, st: [_Z(20, 8, 60, 52)], caps: ['Tre grupper bredvid varandra', 'Snabb uppflyttning', 'Passa till paret framför', 'Byt grupp', 'Tillbaka', 'Byt i mitten'] }, _SD({ name: 'Lagdelar framför – snabb uppflyttning', cat: 'pass', phase: 'Anfall', stage: KO, type: 'Passningsövning', min: 6, max: 12, orig: 'Yta 10 × 30 m, tre grupper bredvid varandra med par bakom och framför.', org: 'Par spelar till paret framför och flyttar upp.', rules: 'Byt i mitten efter ett par minuter. Variation: spela till paret rakt över och vänta där.', points: ['Noggranna passningar', 'Snabb uppflyttning efter passning', 'Dynamisk rörlighet vid byten'] }));
_X('sd15', 'pass', { pts: [[50, 32], [50, 10], [80, 32], [50, 54], [20, 32]], seq: [1, 0, 2, 0, 3, 0, 4], follow: false, st: [_Z(18, 6, 64, 52)], caps: ['En i mitten, tre runt', 'Central spelare tar emot', 'Vänd till motsatt sida', 'Tillbaka in', 'Ut till nästa', 'In igen', 'Ut till sidan'] }, _SD({ name: 'Ledig yta efter passning', cat: 'pass', phase: 'Anfall', stage: KO, type: 'Passningsövning', min: 4, max: 12, orig: 'Kvadrat med fyra spelare och två bollar.', org: 'En central spelare och tre på varsin sida.', rules: 'Mittspelaren spelar centralt och vänder till motsatt sida. Byt mittspelare efter en minut.', points: ['Löp till ledig yta efter passningen', 'Vänd med första touchen', 'Titta innan bollen kommer'] }));
_X('sd16', 'duel', { to: 'line', caps: ['Bollhållaren spelar in till anfallaren', 'Försvararen startar när bollen lämnar foten', 'Fint och tempoväxling', 'Driv över försvararens linje'] }, _SD({ name: 'Kontring 1 mot 1', cat: 'duel', phase: 'Anfall', stage: KO, type: 'Duell (1 mot 1, 2 mot 2)', ages: '8+', min: 3, max: 12, orig: 'Yta ca 15 × 12 m.', org: 'Bollhållaren spelar in till anfallaren. Försvararen startar när bollen lämnar foten.', rules: 'Anfallaren ska driva över försvararens linje. Vid brytning kontrar försvararen över motsatt kortsida. Spela tills bollen är ur spel. Byt roller.', points: ['Första touchen för fart framåt', 'Finter, riktningsförändring och tempoväxling', 'Försvar: pressavstånd och styr åt ena hållet'] }));
_X('sd17', 'ssg', { na: 7, nb: 7, gk: true, st: [_L(15, 22, 85, 22), _L(15, 42, 85, 42)], caps: ['7 mot 7 i tre tredjedelar', 'Start från målvakten', 'Behåll bollen i mitten', 'Kontring när bollen vinns', 'Avslut'] }, _SD({ name: 'Spel i central tredjedel med kontring', cat: 'spel', phase: 'Anfall', stage: KO, type: 'Spelövning med riktning', min: 12, max: 16, orig: '7 mot 7-plan (50–55 × 30–35 m) i tre zoner.', org: 'Laget med bollen startar från målvakten och är spelbart bakåt i första tredjedelen.', rules: 'Behåll bollen och återerövra vid förlust. Det kontrande laget får lämna mittzonen för att pressa.', points: ['Bollhållaren tar sig till ny yta framåt eller bakåt', 'Medspelare spelbara både framåt och bakåt', 'Målvakten startar kontringen'], harder: 'Laget som tappar bollen får försvara i anfallarnas sista tredjedel men inte i den första' }));
/* Komma till avslut */
_X('sd18', 'ssg', { na: 5, nb: 3, goals: 'line', caps: ['5 anfallare, 3 försvarare, 2 bollar', 'Utmana försvararen', 'Väggspel vid rätt tillfälle', 'Förbi med bollen', 'Över linjen'] }, _SD({ name: 'Väggspel – 5 mot 3', cat: 'fin', stage: AV, type: 'Överlägsenhet (t.ex. 3 mot 2)', min: 8, max: 12, orig: 'Yta 30 × 20 m med fem anfallare, tre försvarare och två bollar.', org: 'Anfallarna utmanar försvararna och spelar vägg.', rules: 'Byt försvarare efter en stund.', points: ['Passa vid rätt tillfälle – inte för tidigt, inte för sent', 'Väggen står halvt rättvänd', 'Fart förbi försvararen efter passningen'] }));
_X('sd19', 'pass', { pts: [[44, 54], [56, 30], [50, 18]], def: [[50, 36]], seq: [0, 1, 0], shot: [50, 3], st: [_G(50, 3), _G(50, 61)], caps: ['Lag A utmanar lag B', 'Vägg', 'Tillbaka i löpriktningen', 'Avslut'] }, _SD({ name: 'Väggspel mot två mål', cat: 'fin', stage: AV, type: 'Avslutsövning', min: 8, max: 12, orig: '30 m mellan två mål.', org: 'Lag A utmanar lag B och avslutar efter väggspel eller egen passering.', rules: 'Efter ett anfall startar det andra laget åt andra hållet. Väggen ställer sig sist. Flest mål på bestämd tid vinner.', points: ['Gör dig spelbar som vägg', 'Stå halvt rättvänd mot bollhållaren', 'Avsluta tidigt'] }));
_X('sd20', 'pass', { pts: [[30, 54], [44, 40], [30, 20], [60, 12]], def: [[52, 30]], seq: [0, 1, 0, 3], follow: true, st: [_Z(20, 6, 60, 52)], caps: ['X1 spelar till X2', 'X2 utmanar försvararen', 'X1 överlappar och får bollen', 'Driv och spela vidare'] }, _SD({ name: 'Överlappning', cat: 'fin', stage: AV, type: 'Passningsövning', min: 8, max: 14, orig: 'Yta 45 × 30 m.', org: 'X1 passar X2 som utmanar en försvarare. X1 överlappar, får bollen och driver.', rules: 'Efter anfallet ställer sig X1 bakom X3. Byt sida.', points: ['Tajma löpningen', 'Gör bollhållaren medveten om löpningen – ropa', 'Bollhållaren utmanar först'] }));
_X('sd21', 'duel', { to: 'goal' }, _SD({ name: '1 mot 1 med avslut', cat: 'duel', stage: AV, type: 'Duell (1 mot 1, 2 mot 2)', min: 6, max: 12, orig: 'Dubbla straffområden plus målgårdens bredd.', org: 'Bollhållaren passar till motsatt sida och försvararen går in när passningen slås.', rules: 'Anfallaren passerar och avslutar. Spela tills bollen är ur spel. Anfallaren byter uppgift efter varje anfall.', points: ['Utmana med riktningsförändring och tempoväxling', 'Försvar: sidställd kropp, bryt mellan touchen', 'Målvakten pratar med försvararen'] }));
_X('sd22', 'ssg', { na: 2, nb: 2, gk: true, jok: 1, jokPos: [[50, 32]], caps: ['2 mot 2 + 1 med målvakter', 'Utmana', 'Väggspel med jokern', 'Löpning förbi', 'Mål efter väggspel'] }, _SD({ name: '2 mot 2 + 1 – mål efter väggspel', cat: 'fin', stage: AV, type: 'Smålagsspel', min: 7, max: 10, orig: 'Yta 25 × 20 m med två mål.', org: 'Två mot två med målvakter plus en joker för laget med bollen.', rules: 'Mål räknas bara efter ett väggspel. Byt uppgifter och målvakt.', points: ['Utmana motståndaren först', 'Spela vägg vid rätt tillfälle', 'Följ upp avslutet'] }));
_X('sd23', 'pass', { pts: [[50, 44], [62, 50], [36, 50]], def: [[50, 24], [40, 24]], seq: [1, 0, 2], shot: [48, 3], follow: false, st: [_G(50, 3), _L(20, 24, 80, 24)], caps: ['Mittfältaren får bollen', 'Djupledslöpning bakom backlinjen', 'Passningen genom backlinjen', 'Avslut'] }, _SD({ name: 'Djupledslöpning bakom backlinjen', cat: 'fin', stage: AV, type: 'Avslutsövning', ages: '11+', min: 4, max: 10, orig: 'Backlinje ca 20 m från mål, löpare och passningsläggare på båda sidor.', org: 'Passning till mittfältaren som spelar bakom eller genom backlinjen till löparen.', rules: 'Mottagaren ska vara på väg bakom backlinjen i full fart när passningen slås. Starta från andra sidan.', points: ['Tajma löpningen med passningsläggarens blick', 'Anpassa till backlinjens höjd', 'Maxfart i löpningen'], harder: 'Två grupper samtidigt' }));
_X('sd24', 'ssg', { na: 7, nb: 7, gk: true, caps: ['Skuggspel: ett lag i försvarsformation', 'Spela framåt om du kan', 'Bakåt om du måste', 'Frys och fråga', 'Avslut, tillbaka till 2-3-1'] }, _SD({ name: 'Skuggspel in i spelyta 3', cat: 'spel', stage: AV, type: 'Matchlikt spel', min: 14, max: 16, orig: 'Fullstor 7 mot 7-plan, två lag.', org: 'Ett lag står i försvarsformation, det andra spelar sig förbi och avslutar. Sedan återgår laget till 2-3-1.', rules: 'Lagen byter roller. Tränaren fryser spelet och ställer frågor.', points: ['Spela framåt om du kan, bakåt om du måste', 'Spelbara både bakom och framför motståndare', 'Samlat i 2-3-1 efter avslut'] }));
_X('sd25', 'ssg', { na: 3, nb: 1, gk: true, goals: 'big', caps: ['3 mot 1 strax utanför straffområdet', 'Opressad bollhållare', 'Skott – eller instick?', 'Forwarden går på returen', 'Mål'] }, _SD({ name: 'Skottmatch 3 mot 1', cat: 'fin', stage: AV, type: 'Avslutsövning', min: 6, max: 12, orig: 'Yta 32 m djup och 25–40 m bred, dubbla straffområden.', org: 'Tre anfallare mot en försvarare (alternativt fyra mot två).', rules: 'Skjut om ni har läge, kombinera med forwarden annars. Forwarden går alltid på returen.', points: ['Värdera skott mot instick till forwarden', 'Kan du göra mål härifrån?', 'Alltid en på returen'] }));
_X('sd26', 'pass', { pts: [[30, 54], [70, 54], [36, 14], [64, 14]], def: [[44, 38], [56, 30]], seq: [0, 1, 3], caps: ['X1 spelar till X2', 'O1 pressar, O2 täcker', 'Anfall mot X3 och X4'] }, _SD({ name: 'Press och täckning 2 mot 2', cat: 'press', phase: 'Försvar', stage: FU, type: 'Duell (1 mot 1, 2 mot 2)', min: 6, max: 10, orig: 'Yta 30 × 20 m.', org: 'X1 spelar till X2. O1 och O2 pressar och täcker när O3 och O4 anfaller mot X3 och X4.', rules: 'Avbryt när försvararna vinner bollen.', points: ['Vem pressar?', 'Vad gör den andra försvararen?', 'Vilka ytor är viktigast att stänga?'] }));
_X('sd27', 'pass', { pts: [[30, 44], [50, 50], [70, 44], [50, 12]], def: [[50, 34], [40, 28]], seq: [0, 1, 2, 3], caps: ['Tre spelare passar', 'Minst tre touch', 'Närmaste pressar, övriga täcker', 'Passning längs marken till X4'] }, _SD({ name: 'Press utan att vinna – täck bakom', cat: 'press', phase: 'Försvar', stage: FU, type: 'Positionsspel', min: 6, max: 10, orig: 'Yta 25 × 15 m.', org: 'X1–X3 passar med minst tre touch och ska sedan nå X4 längs marken.', rules: 'Närmaste försvarare pressar utan att vinna bollen. Övriga täcker bakom.', points: ['Hur pressar vi när bollen är på kanten?', 'Hur pressar vi när bollen är central?', 'Täckning bakom pressen'] }));
_X('sd28', 'pass', { pts: [[50, 56], [34, 28], [64, 26]], def: [[38, 22], [60, 20]], seq: [0, 1], shot: [48, 3], st: [_G(50, 3)], caps: ['Uppgivare A spelar till B eller C', 'Försvararna ser både spelare och boll', 'Avslut – eller bryt och spela till A'] }, _SD({ name: 'Markera 2 mot 2 + uppgivare', cat: 'def', phase: 'Försvar', stage: FU, type: 'Duell (1 mot 1, 2 mot 2)', min: 6, max: 8, orig: 'Yta 25 × 20 m med ett mål och målvakt.', org: 'Två anfallare plus uppgivare mot två försvarare och målvakt.', rules: 'Vinner försvararna bollen spelar de den till uppgivaren. Byt uppgifter.', points: ['Se både motspelare och boll', 'Bryt dåliga passningar', 'Gå in på slarviga mottagningar'] }));
_X('sd29', 'ssg', { na: 2, nb: 2, gk: true, caps: ['2 mot 2 med målvakter', 'Målvakten kastar ut', 'En pressar, en täcker', 'Bollvinst – byt roller', 'Mål'] }, _SD({ name: 'Press och täckning med mål', cat: 'press', phase: 'Försvar', stage: FU, type: 'Smålagsspel', min: 6, max: 10, orig: 'Yta 35 × 20 m med två mål.', org: 'Två mot två med målvakter. Målvakten kastar ut till anfallarna.', rules: 'Laget som vinner bollen anfaller direkt och rollerna byts.', points: ['Vem pressar?', 'Vad gör den andra?', 'Stäng den farligaste ytan'] }));
_X('sd30', 'ssg', { na: 4, nb: 4, gk: true, caps: ['4 mot 4 med målvakter', 'När startar pressen?', 'Hur nära motspelaren?', 'Kroppsställning', 'Bollvinst och mål'] }, _SD({ name: 'Press 4 mot 4', cat: 'press', phase: 'Försvar', stage: FU, type: 'Smålagsspel', min: 8, max: 10, orig: 'Yta 35 × 40 m med två mål.', org: 'Fyra mot fyra med målvakter.', rules: 'Vanligt spel. Tränaren stoppar och coachar pressen.', points: ['När startar pressen?', 'Hur nära ska du gå?', 'Sidställd kroppsställning'] }));
_X('sd31', 'duel', { to: 'line', caps: ['X1 spelar till X2 som driver', 'O1 pressar', 'Bryt – spela till O2', 'O2 driver, X1 pressar'] }, _SD({ name: 'Press 2 mot 2 med konmål', cat: 'press', phase: 'Försvar', stage: AE, type: 'Duell (1 mot 1, 2 mot 2)', min: 4, max: 8, orig: 'Yta 20 × 10 m med konmål.', org: 'X1 spelar till X2 som driver mot konmålet. O1 pressar.', rules: 'När O1 vinner bollen spelar han till O2 som driver åt andra hållet och X1 pressar.', points: ['När startar pressen?', 'Avståndet till bollhållaren', 'Kroppsställning'] }));
_X('sd32', 'rondo', { out: 4, inn: 2, size: 20, caps: ['4 mot 2 i mittrutan', 'Lag X håller bollen', 'Försvararna bryter', 'Spel ut till medspelarna', 'Omställning: återerövra', 'Börja om'] }, _SD({ name: 'Direkt återerövring 4 mot 2', cat: 'press', phase: 'Försvar', stage: AE, type: 'Rondo', min: 10, max: 12, orig: 'Central ruta 10 × 10 m inne i en större yta.', org: 'Lag X (4) håller bollen mot två från lag O i mittrutan. Övriga O-spelare väntar i den stora ytan.', rules: 'När O bryter spelar de ut till sina medspelare. Lag X ställer om direkt och försöker återerövra i den stora ytan.', points: ['Agera direkt vid bollförlust', 'Hög fart mot bollhållaren', 'Stäng närmaste passning'] }));
_X('sd33', 'ssg', { na: 6, nb: 6, gk: true, st: [_L(15, 32, 85, 32)], caps: ['Övertal på egen planhalva', 'Avsluta', 'Pressa direkt vid förlust', 'Undertalet bryter och kontrar', 'Mål'] }, _SD({ name: 'Avslut med återerövring', cat: 'press', phase: 'Försvar', stage: AE, type: 'Spelövning med riktning', min: 10, max: 16, orig: 'Dubbla straffområden, båda lag i övertal på egen planhalva (4-4-2).', org: 'Spelarna byter inte planhalva i uppställt spel.', rules: 'Laget i övertal avslutar och återerövrar. Laget i undertal bryter och försöker göra mål, och får spela tillbaka.', points: ['Pressa snabbt', 'Förhindra passningsalternativ', 'Räkna återerövringar på offensiv planhalva'], harder: 'Efter avslut får spelarna springa in på offensiv planhalva' }));
_X('sd35', 'ssg', { na: 7, nb: 7, gk: true, caps: ['7 mot 7 med matchregler', 'Bollförlust', 'Pressa snabbt', 'Försvarssida om ni passeras', 'Mål'] }, _SD({ name: '7 mot 7 – återerövring', cat: 'spel', phase: 'Försvar', stage: AE, type: 'Matchlikt spel', min: 14, max: 14, orig: '7 mot 7-plan 50–55 × 30–35 m med två mål.', org: 'Sju mot sju med matchregler.', rules: 'Pressa snabbt efter bollförlust och kom på försvarssidan om ni blir passerade.', points: ['Pressa bollhållaren', 'Målvakten positionerar sig för djupledspassningar', 'Grunderna i anfallsspelet'], easier: 'Mindre yta och färre spelare ger fler aktioner per spelare' }));
_X('sd36', 'relay', { caps: ['Led: varannan över huvudet', 'Varannan mellan benen', 'Sista springer fram', 'Slå er egen tid'] }, _SD({ name: 'Bollstafett över – under', cat: 'lek', phase: 'Anfall', stage: UP, type: 'Lek och stafett', ages: '7+', min: 6, max: 20, orig: 'Spelare i led, ca sex per lag.', org: 'Bollen skickas bakåt i ledet, varannan över huvudet och varannan mellan benen. Den sista springer fram.', rules: 'Så snabbt som möjligt – slå er egen tid. Två lag kan tävla.', points: ['Fånga med hela händerna', 'Rör dig smidigt', 'Spring så fort du kan'], harder: 'Dribbla slalom tillbaka' }));
_X('sd37', 'relay', {}, _SD({ name: 'Sicksackstafett', cat: 'lek', phase: 'Anfall', stage: UP, type: 'Lek och stafett', ages: '7+', min: 6, max: 20, orig: 'Konor i sicksack, ca sex spelare per lag.', org: 'Spring sicksack mellan konorna och tillbaka. Nästa startar.', rules: 'Så snabbt som möjligt – slå er egen tid.', points: ['Riktningsförändring', 'Tempoväxling', 'Titta på bollen'], harder: 'Med boll, och två lag som tävlar' }));
/* SvFF-pass via Sportadmin */
_X('sa1', 'rondo', { out: 6, inn: 1, size: 30, caps: ['Ring med en i mitten', 'Max ett touch', 'Ingen återpassning', 'Passiv – sedan aktiv motståndare', 'Fortsätt', 'Byt på tid'] }, _SD({ src: 'sa_upp', name: 'Dukning – ett touch i ring', cat: 'poss', type: 'Rondo', ages: '11+', min: 5, max: 8, orig: 'Ring med 5–8 spelare och en i mitten.', org: 'En boll. Steg 1: alla i samma lag. Steg 2: passiv motståndare. Steg 3: aktiv motståndare.', rules: 'Max ett touch och ingen återpassning till den som gav bollen (tillåts i steg 3).', points: ['På tårna, böjda knän', 'Småhoppa vid mottagning', 'Bestäm innan bollen kommer'] }));
_X('sa2', 'lek', { n: 8, chasers: 0, zone: [24, 10, 52, 44], caps: ['Egen boll, driv till andra långsidan', 'Fint vid varje passage', 'Vänd 180 grader', 'Tillbaka med ny fint'] }, _SD({ src: 'sa_upp', name: 'Drivning med riktningsförändring och vändning', cat: 'lek', type: 'Teknik och samarbete', ages: '9+', min: 6, max: 12, orig: 'Rektangel 13 × 26 m, egen boll var.', org: 'Driv från ena långsidan till den andra, vänd 180 grader och tillbaka.', rules: 'Varje passage har en fint: insida, utsida, sula eller kombinationer. Tio varianter.', points: ['Överstegsfint före riktningsförändringen', 'Låg tyngdpunkt i vändningen', 'Explodera ut efter finten'] }));
_X('sa3', 'pass', { pts: [[24, 14], [76, 14], [76, 50], [24, 50], [50, 32]], seq: [0, 4, 1, 4, 2], follow: true, st: [_Z(20, 10, 60, 44)], caps: ['Passningscirkel med mittkon', 'Till mitten', 'Ut till hörnet', 'In igen', 'Ta mottagarens plats'] }, _SD({ src: 'sa_upp', name: 'Passningscirkel med mittkon', cat: 'pass', type: 'Passningsövning', ages: '10+', min: 5, max: 12, orig: 'Yta 13 × 26 m med koner i hörnen och mitt på långsidorna.', org: 'Två spelare startar med boll, passar och tar mottagarens plats. Mottagaren driver till mittkonen och passar vidare.', rules: 'Precision först, högre tempo när det fungerar. Lägg till väggspel och direktpassningar.', points: ['Precision i passning och mottagning', 'Rätt fot', 'Tempo när det sitter'] }));
_X('sa4', 'ssg', { na: 4, nb: 4, goals: 'none', jok: 4, jokPos: [[50, 4], [50, 60], [16, 32], [84, 32]], caps: ['Tre lag: två anfaller, ett försvarar', 'Max två touch', 'Vänd från kortsida till kortsida', 'Driv genom ett konmål', 'Tappar ni bollen – byt roll'] }, _SD({ src: 'sa_upp', name: 'Possession med tre lag, två touch', cat: 'poss', type: 'Positionsspel', ages: '11+', min: 9, max: 15, orig: 'Yta 13 × 26 m med konmål, tre lag.', org: 'Lag A och B håller bollen mot lag C. Tränaren skjuter in ny boll när den går ut.', rules: 'Laget som tappar bollen eller tar fler än två touch byter roll. Poäng för vändning från kortsida till kortsida.', points: ['Rättvända anfallare', 'Rörlighet', 'Kommunikation'] }));
_X('sa5', 'ssg', { na: 4, nb: 4, gk: true, caps: ['Tvåmålsspel med hög intensitet', 'Snabba anfall', 'Målvakten som utespelare', 'Ny boll från tränaren', 'Mål'] }, _SD({ src: 'sa_upp', name: 'Intensivt tvåmålsspel', cat: 'spel', type: 'Smålagsspel', ages: '10+', min: 8, max: 12, orig: 'Liten yta med två mål och målvakter.', org: '3–4 utespelare per lag. Byten efter ca 60 sekunder, eller korta matcher på 90–180 sekunder med vila.', rules: 'Inga inkast eller hörnor – tränaren slår in ny boll. Målvakten deltar som utespelare.', points: ['Hög intensitet i alla moment', 'Snabb omställning', 'Avsluta tidigt'] }));
_X('sa6', 'ssg', { na: 6, nb: 6, gk: true, st: [_L(15, 32, 85, 32)], caps: ['Pendelspel målvakt till målvakt', 'Mittlinjen är offsidelinje', 'Löpningar mot straffområdet', 'Fyll på i guldzonen', 'Avslut och retur'] }, _SD({ src: 'sa_avsl', name: 'Pendelspel med löpningar mot straffområdet', cat: 'fin', stage: AV, type: 'Spelövning med riktning', ages: '14+', min: 8, max: 12, orig: 'Planhalva ca 52 × 40 m i straffområdets bredd.', org: 'Laget spelar bollen från målvakt till målvakt. Mittlinjen är offsidelinje.', rules: 'Spelarna fyller på i guldzonen efter inträde på offensiv planhalva. Variation: försvarare i båda guldzonerna och målet blir att göra mål.', points: ['Tajma löpningarna för full fart', 'Olika spelare mot olika ytor', 'Följ upp returer'] }));
_X('sa7', 'cross', { def: true, caps: ['En spelare per lag i korridoren', 'Fritt spel i mitten', 'Löpningar mot olika ytor', 'Inlägget', 'Mål'] }, _SD({ src: 'sa_avsl', name: 'Inläggsspel med kantkorridorer', cat: 'fin', stage: AV, type: 'Spelövning med riktning', ages: '14+', min: 16, max: 22, orig: 'Planhalva ca 52 × 65 m med två mål och kantkorridorer.', org: 'Två lika stora lag med en spelare per lag i korridorerna.', rules: 'Ingen press i korridoren. Alla utespelare över mittlinjen vid mål. Mål räknas dubbelt om försvarande lag har spelare utanför egen planhalva.', points: ['Tajma löpningarna', 'Olika ytor för olika spelare', 'Försvar: täck en del av målet'], harder: 'Press tillåts i korridoren' }));
_X('sa8', 'cross', { caps: ['Tränaren spelar till kanten', 'Driv i korridoren', 'Anfallarna löper in', 'Målvakten: fånga eller boxa', 'Igångsättning direkt'] }, _SD({ src: 'sa_avsl', name: 'Målvaktsträning – inlägg', cat: 'def', phase: 'Försvar', stage: FA, type: 'Avslutsövning', ages: '12+', min: 3, max: 6, orig: 'Yta ca 50 × 60 m med två mål.', org: 'Tränaren spelar till en anfallare som driver i korridoren och slår inlägg. Målvakten fångar eller boxar.', rules: 'Vid fångst sätter målvakten igång spelet direkt. Byt roller efter fyra inlägg.', points: ['Fötterna halvt vända mot bollen', 'Sent inlägg: centralt i målet. Tidigt: mellan mitten och första stolpen', 'Attackera bollen med fart'] }));

/* ---------- Barn- och ungdomsövningar från svenska klubbar och sajter (v13) ---------- */
SOURCES.osk = { org: 'OSK Ungdom', title: 'Övningsbank 5–10 år', url: 'https://www.oskungdom.se/Document/Download/1862873/9742979' };
SOURCES.fit57 = { org: 'Fittja IF', title: 'Fotbollsövningar 5–7 år', url: 'https://www.laget.se/FittjaIF/Document/Download/936180/5728395' };
SOURCES.fit79 = { org: 'Fittja IF', title: 'Fotbollsövningar 7–9 år', url: 'https://www.laget.se/FittjaIF/Document/Download/936180/5728397' };
SOURCES.xxl = { org: 'XXL', title: 'Tio roliga fotbollsövningar', url: 'https://www.xxl.se/tips-och-rad/gc/inspiration/sport-och-bollspel/tio-roliga-fotbollsovningar' };
SOURCES.slab = { org: 'Sportlabbet', title: 'Fotbollsövningar för barn – hemma efter ålder', url: 'https://sportlabbet.se/fotboll/fotbollsovningar-barn/' };
SOURCES.sreg = { org: 'Spelregel.se', title: 'Fotbollsövningar för barn', url: 'https://spelregel.se/fotbollsovningar-barn/' };
SOURCES.fcai = { org: 'FotbollsCoach AI', title: 'Fotbollsövningar 8–9 år', url: 'https://fotbollscoachai.se/tips/fotbollsovningar-8-9-ar' };
const _KB = o => Object.assign({ style: 'web', ages: '5+', phase: 'Anfall', stage: 'Speluppbyggnad', cat: 'lek', type: 'Lek med boll', min: 4, max: 20 }, o);
const ZK = [22, 10, 56, 44];
/* OSK Ungdom */
_X('ok01', 'lek', { n: 8, chasers: 0, zone: ZK, caps: ['Alla har boll och en svans', 'Ta andras svansar', 'Skydda din egen svans', 'Tappar du – ta en ny'] }, _KB({ src: 'osk', name: 'Svansleken', orig: 'Yta 25 × 20 m. Alla har en boll och en väst som svans i byxlinningen.', org: 'Alla dribblar i ytan.', rules: 'Ta så många svansar som möjligt. Den som tappar sin svans får försöka ta någon annans.', points: ['Bollen nära fötterna', 'Alltid i rörelse', 'Kontroll på bollen även under press'], harder: 'Driv bara med utsidan eller sulan' }));
_X('ok02', 'lek', { n: 7, chasers: 3, chLabel: 'B', zone: ZK, caps: ['Rävarna har bollar i hönsgården', 'Bönderna jagar bollarna', 'Bollen sparkas ut – räven blir bonde', 'Sista räven vinner'] }, _KB({ src: 'osk', name: 'Rävar och bönder', min: 8, max: 20, orig: 'Yta 25 × 20 m. Rävarna har varsin boll, bönderna har ingen.', org: 'Rävarna dribblar i hönsgården. Bönderna försöker sparka ut bollarna.', rules: 'En räv som blir av med bollen blir bonde. Leken pågår tills en räv är kvar. I nästa omgång börjar de sista rävarna som bönder.', points: ['Bollen nära fötterna', 'Lyft blicken och se var bönderna är', 'Vänd mot lediga ytor'] }));
_X('ok03', 'lek', { n: 8, chasers: 2, zone: ZK, st: [_Z(22, 10, 10, 10), _Z(68, 44, 10, 10)], caps: ['Två lag samlar bollar till sitt bo', 'Två jägare jagar', 'Kullad – lämna bollen och spring hem', 'Alla bollar samlade – byt jägare'] }, _KB({ src: 'osk', name: 'Samla bollar', min: 8, max: 20, orig: 'Två lag med varsitt bo, bollar utspridda, två jägare.', org: 'Lagen driver bollar till sitt bo utan att bli kullade av jägarna.', rules: 'Den som blir kullad lämnar bollen och springer hem. Leken slutar när alla bollar är samlade. Byt jägare.', points: ['Bollen nära för snabba riktningsbyten', 'Lura jägaren med kroppen', 'Välj rätt boll'] }));
_X('ok04', 'lek', { n: 7, chasers: 1, chLabel: 'L', zone: ZK, caps: ['Ledaren visar – alla härmar', 'Stanna bollen med olika kroppsdelar', 'Byt tempo och riktning', 'Nu i par'] }, _KB({ src: 'osk', name: 'Följa John', orig: 'Fri yta, alla har boll. En ledare (tränare eller spelare).', org: 'Ledaren driver bollen och gör moment som alla härmar. Sedan görs samma sak i par.', rules: 'Exempel: stanna bollen med olika kroppsdelar, driv med en fot, byt riktning, växla tempo, enkel fint. Byt ledare ibland.', points: ['Titta på ledaren och bollen omväxlande', 'Följ tempot', 'Bollen nära fötterna'] }));
_X('ok05', 'ssg', { na: 5, nb: 5, goals: 'line', caps: ['Passningsspel med händerna', 'Bollen doppas i marken före kast', 'Ingen får springa med bollen', 'Passning till medspelare i målytan', 'Mål!'] }, _KB({ src: 'osk', name: 'Doppboll', type: 'Lek och reaktion', min: 8, max: 14, orig: 'Yta 25 × 20 m med en målyta i varje ände.', org: 'Två lag spelar med händerna.', rules: 'Bollen måste studsa (doppas) i marken före varje kast, annars får motståndarna den. Ingen får springa med bollen. Mål görs genom att kasta till en medspelare i målytan.', points: ['Rör dig till fri yta', 'Samarbeta', 'Titta upp innan du kastar'], harder: 'Alla måste ha rört bollen före mål, eller mål görs med nick (Fittja IF:s variant)' }));
_X('ok06', 'lek', { n: 9, chasers: 0, zone: ZK, caps: ['Alla har varsin boll', 'Skjut ut kompisarnas bollar', 'Skydda din egen', 'Utskjuten – runda konen och kom tillbaka'] }, _KB({ src: 'osk', name: 'Champions League (kaosboll)', orig: 'Yta 25 × 20 m, alla har en boll.', org: 'Alla dribblar och försöker skjuta ut de andras bollar ur ytan.', rules: 'Rullar din boll ut springer du runt en kon med bollen och kommer tillbaka in. Håll max en halv meter till din boll.', points: ['Bollen nära fötterna under stress', 'Ständig rörelse', 'Skydda bollen med kroppen'], harder: 'Den som åker ut är ute, och ytan krymper (XXL:s variant "kaosboll")' }));
_X('ok07', 'lek', { n: 8, chasers: 0, zone: ZK, caps: ['Driv runt i ytan', 'STOPP – stanna bollen med sulan', 'Nu med knät eller rumpan', 'Grönt, gult, rött'] }, _KB({ src: 'osk', name: 'Driva med stopp', type: 'Teknik och samarbete', orig: 'Yta 25 × 20 m, alla har en boll.', org: 'Alla driver nära fötterna. På signalen STOPP stannar alla bollen och står still.', rules: 'Börja med sulan, sedan knä, rumpa och panna. Variant: grönt = driv, gult = långsamt, rött = stopp (Sportlabbets "röda lampan").', points: ['Reagera snabbt på signalen', 'Bollen nära så att du hinner stanna den', 'Titta upp mellan touchen'] }));
_X('ok08', 'lek', { n: 8, chasers: 0, zone: ZK, st: [_C(34, 22), _C(66, 22), _C(34, 44), _C(66, 44), _C(50, 33)], caps: ['Driv mot en kon', 'Vänd med utsida, sula eller insida', 'Hitta fri yta', 'Utan koner: vänd när någon kommer nära'] }, _KB({ src: 'osk', name: 'Vändningar', type: 'Teknik och samarbete', orig: 'Yta 25 × 20 m med koner utspridda.', org: 'Spelarna driver mot olika koner och vänder.', rules: 'Uppgradering: ta bort konerna och vänd när en annan spelare kommer nära.', points: ['Böj höft och knän', 'Armarna för balans', 'Titta upp efter vändningen'] }));
_X('ok09', 'lek', { n: 8, chasers: 0, zone: ZK, caps: ['Varje sida har ett namn', 'Driv och vänd vid koner', 'Tränaren ropar ett namn', 'Alla till den sidan'] }, _KB({ src: 'osk', name: 'Vändning på signal', type: 'Lek och reaktion', ages: '8+', orig: 'Yta 25 × 20 m. Rektangelns sidor får namn.', org: 'Spelarna driver och vänder vid koner.', rules: 'När tränaren ropar ett namn driver alla till den sidan och fortsätter sedan. Lägg till en fint vid varje kon.', points: ['Hitta lediga ytor', 'Reagera på signalen', 'Balans i vändningen'] }));
_X('ok10', 'relay', { goal: true, caps: ['Driv in i hinderbanan', 'Sicksack runt konerna', 'Fint vid konen i slutet', 'Full fart mot mål – skott'] }, _KB({ src: 'osk', name: 'Hinderbana med finter', type: 'Teknik och samarbete', orig: 'Konbana i sicksack som slutar mot ett mål.', org: 'Spelarna driver genom banan med riktningsförändringar på utsidan av konerna.', rules: 'Fint vid varje kon i banans slutdel, sista sträckan i full fart mot mål. Variant: rullning eller kullerbytta före avslut.', points: ['Bollen nära fötterna', 'Balans i riktningsförändringen', 'Blicken upp inför målet'], easier: 'Utan finter, bara drivning' }));
_X('ok11', 'pass', { pts: [[30, 46], [30, 22], [50, 46], [50, 22], [70, 46], [70, 22]], seq: [0, 1, 0], follow: true, st: [_C(30, 34), _C(50, 34), _C(70, 34)], caps: ['Par vid koner, 8–10 m isär', 'Driv till konen framför', 'Fint och vänd tillbaka'] }, _KB({ src: 'osk', name: 'Kolonner med finter', type: 'Teknik och samarbete', orig: 'Koner 8–10 m isär, en boll per par.', org: 'Driv till konen framför, gör en fint och gå runt (högervarv, sedan vänstervarv) och tillbaka.', rules: 'Lämna över bollen till nästa. Max två spelare per kon.', points: ['Rätt timing i finten', 'Använd kroppen', 'Variera riktning'], easier: 'Bara drivning och vändning vid konen' }));
_X('ok12', 'pass', { pts: [[30, 12], [70, 12], [30, 52], [70, 52]], seq: [0, 3, 1, 2], follow: true, st: [_Z(26, 8, 48, 48)], caps: ['Koner i hörnen av en kvadrat', 'Driv rakt över till motsatt hörn', 'Fint när ni möts i mitten', 'Lämna över bollen'] }, _KB({ src: 'osk', name: 'Stjärna i kvadrat', type: 'Teknik och samarbete', ages: '8+', orig: 'Kvadrat ca 25 × 25 m, spelare i hörnen.', org: 'Driv rakt över till paret mitt emot. En boll per rad.', rules: 'Uppgradering: en boll till per rad, vändningar på vägen eller finta varandra när ni möts.', points: ['Uppsikt över de andra', 'Anpassa farten', 'Riktningsförändring'] }));
_X('ok13', 'duel', { to: 'line', caps: ['Anfallaren driver mot försvararen', 'Försvararen bromsar', 'Fint', 'Förbi – lämna över bollen'] }, _KB({ src: 'osk', name: '1 mot 1 med fint', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', min: 2, max: 16, orig: 'Kanal ca 5 × 20 m, två spelare per boll.', org: 'Anfallaren driver mot försvararen och tar sig till andra sidan.', rules: 'Där lämnas bollen över och ett nytt anfall startar åt andra hållet. Vinner försvararen bollen lämnas den tillbaka.', points: ['Välj fint innan du kommer fram', 'Fart förbi efter finten', 'Våga'] }));
_X('ok14', 'pass', { pts: [[40, 32], [60, 32]], seq: [0, 1, 0, 1], st: [_C(38, 26), _C(38, 38), _C(62, 26), _C(62, 38)], caps: ['Par mellan två koner', 'Första touchen flyttar bollen förbi konen', 'Passa tillbaka', 'Byt fot'] }, _KB({ src: 'osk', name: 'Nöta – mottagning förbi konen', type: 'Passningsövning', cat: 'pass', min: 2, max: 20, orig: 'Två koner 5–10 m isär, två spelare per boll.', org: 'Paret passar fram och tillbaka.', rules: 'Första touchen ska flytta bollen från ena sidan av konen till den andra. Spela på tå.', points: ['Vrid kroppen och böj knät', 'Träffa med insidan', 'Båda fötterna'] }));
_X('ok15', 'pass', { pts: [[30, 40], [40, 24], [50, 40], [60, 24], [70, 40]], seq: [0, 1, 2, 3, 4], follow: true, st: [_C(30, 46), _C(40, 18), _C(50, 46), _C(60, 18), _C(70, 46)], caps: ['Spelare vid koner i sicksack', 'Passa snett framåt', 'Flytta bollen runt konen', 'Passa vidare', 'Ta den lediga platsen'] }, _KB({ src: 'osk', name: 'Sicksackpassningar', type: 'Passningsövning', cat: 'pass', orig: 'Koner i sicksack, 5 m mellan åt alla håll.', org: 'Spelaren vid en kon passar snett framåt. Mottagaren flyttar bollen runt konen och passar vidare.', rules: 'Den som passat tar den lediga platsen.', points: ['Vinkla bollen redan i mottagningen', 'Passa på rätt fot', 'Båda fötterna'] }));
_X('ok16', 'lek', { n: 9, chasers: 0, zone: ZK, caps: ['Tre per boll, numrerade 1–3', '1 till 2', '2 till 3', 'Byt håll'] }, _KB({ src: 'osk', name: 'Nummerboll', type: 'Passningsövning', cat: 'pass', orig: 'Yta 25 × 20 m, tre spelare per boll.', org: 'Spelarna numreras 1–3. 1 passar till 2, 2 till 3 och så vidare.', rules: 'Alla rör sig hela tiden och söker nya ytor. Byt håll: 3 till 2 och 2 till 1.', points: ['Ständig rörelse', 'Passa i rörelse', 'Titta var nästa nummer är'] }));
_X('ok17', 'shoot', { cones: true, caps: ['Teknikbana mot konen i mitten', 'Flytta bollen efter mönstret', 'Lägg bollen i skottläge', 'Skott med vristen', 'Hämta bollen, ställ dig sist'] }, _KB({ src: 'osk', name: 'Teknikbana med avslut', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', orig: 'Två mål ca 20 m isär med en teknikbana till en kon i mitten.', org: 'Spelarna tar sig en och en genom banan till konen och skjuter.', rules: 'Hämta bollen och ställ dig sist på andra sidan.', points: ['Lägg bollen i bästa skottvinkel', 'Träffa med vristen', 'Stödfoten bredvid bollen'] }));
_X('ok18', 'shoot', { side: true, caps: ['Spelare 1 rundar konen', 'Spelare 2 passar', 'Direktskott', 'Nu åt andra hållet', 'Nästa'] }, _KB({ src: 'osk', name: 'Trollenäsaren', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', orig: 'Mål med koner ca 10 m ut.', org: 'Spelare 1 springer runt konen och får passning från spelare 2, som sedan rundar konen på andra sidan.', rules: 'Skjut direkt. Extra mål bredvid om ni är många.', points: ['Vrist, böj knät', 'Kroppen över bollen', 'Träffa rätt'] }));
_X('ok19', 'pass', { pts: [[40, 30], [56, 30], [72, 18]], seq: [0, 1, 0, 2, 1], shot: [48, 3], st: [_G(50, 3), _C(46, 24), _C(52, 24)], caps: ['Spelare 1 passar till 2', 'Väggspel tillbaka', 'Till den bortre spelaren', 'Tillbaka till spelare 2', 'Avslut'] }, _KB({ src: 'osk', name: 'Ibrakadabra – vägg och avslut', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '8+', orig: 'Koner 5 m isär i mitten, 10 m till målet.', org: 'Spelare 1 och 2 spelar vägg, spelare 1 slår till den bortre som spelar tillbaka till spelare 2.', rules: 'Spelare 2 avslutar direkt. Rotera.', points: ['Väggspel på ett touch', 'Avsluta direkt efter passningen', 'Rätt vinkel'] }));
_X('ok20', 'shoot', { caps: ['Passa till ledaren vid konen', 'Bollen tillbaka i sidled', 'Direktskott', 'Variant: bollen i luften', 'Hämta och ställ dig sist'] }, _KB({ src: 'osk', name: 'Pass och avslut', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', orig: 'Mål med en kon ca 10 m ut där ledaren står.', org: 'Spelaren passar till ledaren som lägger tillbaka i sidled.', rules: 'Spelaren skjuter direkt, hämtar sin boll och ställer sig sist. Ledaren kan kasta bollar i luften.', points: ['Passa, ta emot och avsluta snabbt', 'Rätt vinkel', 'Anpassa tempot'] }));
_X('ok21', 'pass', { pts: [[34, 30], [50, 30], [66, 30]], seq: [0, 1, 0], shot: [44, 3], st: [_G(50, 3), _C(38, 22), _C(50, 22), _C(62, 22)], caps: ['Tre spelare på rad, koner framför', 'Fint förbi konen och skott', 'Vänd – vägg med mittspelaren', 'Mittspelaren skjuter direkt'] }, _KB({ src: 'osk', name: 'Hattrick-varianten', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', orig: 'Koner ca 10 m från mål, tre spelare bredvid varandra.', org: 'Spelaren längst till vänster fintar konen och skjuter, vänder och väggspelar med mittspelaren som skjuter direkt.', rules: 'Alla flyttar ett steg åt höger efter varje runda.', points: ['Finta, väggspela, skjut', 'Rätt vinkel', 'Avslut direkt'] }));
_X('ok22', 'pass', { pts: [[40, 32], [60, 32]], seq: [0, 1, 0, 1], st: [_C(48, 28), _C(52, 28), _C(48, 36), _C(52, 36)], caps: ['Par 3 m isär', 'Passning genom mitten', 'Flytta bollen utanför konerna', 'Tillbaka genom mitten'] }, _KB({ src: 'osk', name: 'Tiki-taka i par', cat: 'pass', type: 'Passningsövning', ages: '8+', min: 2, max: 20, orig: 'Koner 3 m isär, två per boll.', org: 'Bollen spelas först genom mitten, sedan flyttas den utanför konerna och passas tillbaka.', rules: 'Växla: mitten, utsidan, mitten.', points: ['Ta emot och passa vidare direkt', 'Vinkla bollen', 'Rörelse i fötterna'] }));
_X('ok23', 'pass', { pts: [[40, 22], [60, 22], [60, 42], [40, 42], [36, 52]], seq: [4, 0, 1, 2, 3], follow: true, st: [_C(40, 22), _C(60, 22), _C(60, 42), _C(40, 42)], caps: ['En spelare vid varje kon', 'Bollen enligt mönstret', 'Ta med och spela vidare', 'Sista driver mellan konerna', 'Ställ dig sist'] }, _KB({ src: 'osk', name: 'Ajax-mönstret', cat: 'pass', type: 'Passningsövning', ages: '8+', min: 5, max: 12, orig: 'Fyra koner 5 m isär, max tre vid startkonen.', org: 'En spelare vid varje kon. Bollen går enligt mönstret och mottagaren tar med och spelar vidare.', rules: 'Sista spelaren driver mellan konerna och ställer sig sist. Variant: väggspel vid varje kon.', points: ['Ta emot och spela vidare i rörelse', 'Rätt vinkel', 'Passa på rätt fot'] }));
/* Fittja IF */
_X('fi01', 'pass', { pts: [[30, 32], [70, 32]], seq: [0, 1, 0, 1], st: [_C(48, 28), _C(52, 28), _C(48, 36), _C(52, 36)], caps: ['Två och två med ett konmål emellan', 'Passa genom målet', 'Ta emot – eller spela direkt', 'Räkna på tid'] }, _KB({ src: 'fit57', name: 'Passa genom mål', cat: 'pass', type: 'Passningsövning', min: 2, max: 20, orig: 'Par med ett litet konmål mellan sig.', org: 'Paret passar genom målet.', rules: 'Ta emot och passa, eller passa direkt. Tävla om flest passningar på tid.', points: ['Insidan', 'Stödfoten pekar mot målet', 'Mjuk mottagning'] }));
_X('fi02', 'relay', { caps: ['Slalombana med koner', 'Insida och utsida', 'Höger och vänster fot', 'Tillbaka till ledet'] }, _KB({ src: 'fit57', name: 'Slalomdribbling', type: 'Teknik och samarbete', orig: 'Slalombana med koner ca 1 m isär.', org: 'Driv bollen genom slalombanan.', rules: 'Höger fot på vägen fram, vänster tillbaka. Variant: bara utsidan, eller ta tid (Sportlabbet).', points: ['Små touch', 'Insida och utsida', 'Blicken upp mellan konerna'] }));
_X('fi03', 'pass', { pts: [[30, 14], [70, 14], [70, 50], [30, 50]], seq: [0, 1, 2, 3, 0], follow: true, st: [_C(30, 14), _C(70, 14), _C(70, 50), _C(30, 50)], caps: ['Fyrkant med koner', 'Spelare 1 driver och passar till 2', 'Spelare 2 driver vidare', 'Pass till 3', 'Runt igen'] }, _KB({ src: 'fit57', name: 'Driva och passa i fyrkant', type: 'Teknik och samarbete', min: 3, max: 12, orig: 'Fyrkant med koner.', org: 'Spelare 1 driver runt konerna och passar till spelare 2 när hon rundat första konen. Spelare 2 driver vidare och får pass av spelare 3.', rules: 'Variant: bara drivning runt fyrkanten, framåt eller bakåt.', points: ['Drivning med båda fötterna', 'Passa i rätt tid', 'Insida och utsida'] }));
_X('fi04', 'pass', { pts: [[30, 14], [70, 14], [70, 50], [30, 50]], seq: [0, 1, 2, 3], follow: true, st: [_Z(30, 14, 40, 36)], caps: ['Kvadrat 8–10 m', 'Sida 1: slalom', 'Sida 2: stopp vid kon', 'Sida 3: backa med bollen'] }, _KB({ src: 'fit57', name: 'Teknikkvadrat', type: 'Teknik och samarbete', orig: 'Kvadrat ca 8–10 m.', org: 'En teknikuppgift per sida: slalom, stopp vid kon, backa med bollen, olika drivningar och finter.', rules: 'Gå runt kvadraten och gör uppgiften på varje sida.', points: ['Bred teknikträning', 'Kontroll före fart', 'Båda fötterna'] }));
_X('fi05', 'shoot', { caps: ['Spelarna står på en linje', 'Alla bollar på linjen', 'Skott efter varandra', 'Rullande boll: spela fram och skjut', 'Hämta'] }, _KB({ src: 'fit57', name: 'Skott på liggande och rullande boll', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', orig: 'Mål, en linje med bollar. Avståndet anpassas efter barnen.', org: 'Alla lägger sin boll på samma linje och skjuter efter varandra. Sedan: spela fram bollen och skjut när den rullar.', rules: 'Anpassa avstånd och målstorlek efter hur långt barnen kan skjuta.', points: ['Stödfoten bredvid bollen', 'Träffa mitt på bollen', 'Titta på bollen när du skjuter'] }));
_X('fi06', 'ssg', { na: 3, nb: 3, goals: 'none', caps: ['3 mot 3 utan mål', 'Passningar inom laget', 'Räkna högt', 'Flest passningar i rad', 'Poäng'] }, _KB({ src: 'fit57', name: '3 mot 3 – räkna passningar', cat: 'poss', type: 'Smålagsspel', min: 6, max: 8, orig: 'Liten yta, tre mot tre (max fyra mot fyra).', org: 'Spel utan mål.', rules: 'Poäng för genomförda passningar inom laget. Räkna totalt eller flest i rad utan brytning.', points: ['Rör dig till fri yta', 'Titta upp', 'Alla ska vara med'] }));
_X('fi07', 'ssg', { na: 4, nb: 4, goals: 'big', caps: ['Två lag, två mål', 'Håll varandras händer två och två', 'Samarbeta', 'Spring tillsammans', 'Mål'] }, _KB({ src: 'fit57', name: 'Parboll', type: 'Lek och reaktion', min: 8, max: 16, orig: 'Två lag och två mål.', org: 'Spelarna håller varandra i händerna två och två under hela spelet.', rules: 'Vanligt spel i övrigt.', points: ['Samarbete', 'Prata med varandra', 'Ha roligt'] }));
_X('fi08', 'lek', { n: 10, chasers: 0, zone: [10, 8, 80, 48], st: [_L(50, 8, 50, 56)], caps: ['Alla har varsin boll', 'Spela över till andra sidan', 'Bara från egen linje', 'Minst bollar kvar vinner'] }, _KB({ src: 'fit57', name: 'Expressboll', type: 'Lek och reaktion', min: 6, max: 24, orig: 'Två planhalvor, alla har varsin boll.', org: 'Bollarna spelas över till motståndarnas sida, men bara bakom egen linje.', rules: 'Bollar får hämtas i hela den egna planhalvan. Laget med minst bollar kvar när tiden går ut vinner.', points: ['Hämta och skjut snabbt', 'Passning med insidan för precision', 'Vristen för längd'] }));
_X('fi09', 'lek', { n: 8, chasers: 0, zone: [10, 8, 80, 48], st: [_L(30, 8, 30, 56), _L(70, 8, 70, 56), _C(50, 32)], caps: ['Två lag, en prickboll i mitten', 'Skjut bakom egen linje', 'Träffa prickbollen', 'Över motståndarnas linje – poäng'] }, _KB({ src: 'fit57', name: 'Prickboll', type: 'Lek och reaktion', min: 6, max: 20, orig: 'Plan med mittpunkt och två linjer, alla har en boll och en avvikande prickboll ligger i mitten.', org: 'Alla försöker träffa prickbollen så att den rullar över motståndarnas linje.', rules: 'Hämta bollar i ert område men skjut bara bakom egen linje. Ny start från mitten efter poäng.', points: ['Precision före kraft', 'Insidan för att sikta', 'Hämta snabbt'] }));
_X('fi10', 'lek', { n: 8, chasers: 0, zone: ZK, st: [_C(34, 20), _C(50, 18), _C(66, 22), _C(36, 34), _C(54, 32), _C(68, 40), _C(40, 46), _C(58, 46)], caps: ['Dribbla huller om buller i konskogen', 'Rör inga koner', 'Så många koner som möjligt', 'Signal – stanna vid en kon'] }, _KB({ src: 'fit57', name: 'Konskog', type: 'Teknik och samarbete', orig: 'Många koner utspridda, alla har en boll.', org: 'Dribbla runt så många koner som möjligt utan att röra dem.', rules: 'Vid signal stannar alla vid en kon. Kan också köras som "Hela havet stormar".', points: ['Små touch', 'Blicken upp', 'Byt riktning'] }));
_X('fi11', 'lek', { n: 8, chasers: 0, zone: ZK, caps: ['Driv och täck din boll', 'Sparka ut andras', 'Armar och kropp skyddar', 'I par: en täcker, en försöker ta'] }, _KB({ src: 'fit57', name: 'Täcka bollen', type: 'Teknik och samarbete', cat: 'duel', orig: 'Begränsat område, alla har en boll.', org: 'Driv inom området och täck din boll samtidigt som du sparkar ut kompisarnas.', rules: 'Utsparkad boll hämtas och man hoppar in igen. Variant i par: spelare 1 täcker med armar och kropp, spelare 2 försöker ta bollen. Byt roller.', points: ['Kroppen mellan motståndaren och bollen', 'Låg tyngdpunkt', 'Använd armarna för balans'] }));
_X('fi12', 'lek', { n: 8, chasers: 2, zone: ZK, caps: ['Datt – den som dattas lyfter bollen', 'Står med bollen över huvudet', 'Kompisar räddar med tunnel', 'Fri igen'] }, _KB({ src: 'fit57', name: 'Tunneldatten', type: 'Lek och reaktion', orig: 'Begränsat område, alla har en boll.', org: 'Vanlig datt. Den som blir dattad lyfter bollen över huvudet och står bredbent.', rules: 'Kompisar räddar genom att dribbla bollen genom tunneln. För de minsta går dattarna bara.', points: ['Titta upp', 'Hjälp varandra', 'Snabba fötter'] }));
_X('fi13', 'lek', { n: 7, chasers: 1, chLabel: 'G', zone: ZK, st: [_L(22, 12, 78, 12), _L(22, 52, 78, 52)], caps: ['Alla ska dribbla till andra sidan', 'Gröne man bryter', 'Bruten – hjälp gröne man', 'Sista med boll vinner'] }, _KB({ src: 'fit57', name: 'Gröne man', type: 'Lek och reaktion', cat: 'duel', orig: 'Yta mellan två linjer, alla har en boll utom gröne man.', org: 'Spelarna dribblar från ena sidan till den andra. Spelare utan boll försöker bryta.', rules: 'Den som blir bruten hjälper gröne man i nästa vända. Leken slutar när en spelare har kvar bollen.', points: ['Dribbla där det är tomt', 'Byt tempo nära gröne man', 'Skydda bollen'] }));
_X('fi14', 'lek', { n: 8, chasers: 0, zone: [10, 8, 80, 48], caps: ['Fram och tillbaka över planen', 'Olika drivningar', 'Finter', 'Byt fot och riktning'] }, _KB({ src: 'fit57', name: 'Vän med bollen', type: 'Teknik och samarbete', orig: 'Hela planen, alla har en boll.', org: 'Driv bollen fram och tillbaka över planen med olika drivningar, finter och dribblingar.', rules: 'Variera riktning och fot.', points: ['Bollkänsla', 'Ofta touch', 'Blicken upp'] }));
_X('fi15', 'pass', { pts: [[36, 54], [52, 50], [44, 34], [60, 30], [50, 14]], seq: [0, 1, 2, 3, 4], follow: true, caps: ['Par joggar framåt', 'Passa till kompisen', 'Ta emot och driv några meter', 'Passa tillbaka', 'Hela vägen över planen'] }, _KB({ src: 'fit57', name: 'Driva och passa i par', cat: 'pass', type: 'Passningsövning', min: 2, max: 20, orig: 'Par, en boll per par.', org: 'Paret joggar framåt och passar mellan sig.', rules: 'Ta emot, driv några meter och passa tillbaka.', points: ['Passa framför kompisen', 'Mottagning i rörelse', 'Båda fötterna'] }));
_X('fi16', 'pass', { pts: [[40, 44], [56, 26], [34, 52]], seq: [0, 1], shot: [50, 3], follow: true, st: [_G(50, 3), _C(44, 50), _C(48, 46)], caps: ['Spelare 1 passar till 2', 'Spelare 2 tar emot och avslutar', 'Spelare 1 springer slalom till 2:s plats'] }, _KB({ src: 'fit57', name: 'Pass, rörelse och avslut', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', orig: 'Mål, två led och en slalombana.', org: 'Spelare 1 passar till spelare 2 som tar emot och avslutar.', rules: 'Spelare 1 springer till spelare 2:s startplats via slalom samt fram- och baklänges.', points: ['Mottagning i skottriktningen', 'Avsluta tidigt', 'Full fart i rörelsen'] }));
_X('fi17', 'pass', { pts: [[30, 50], [50, 40], [70, 30]], seq: [0, 1, 2], follow: true, def: [[50, 34]], caps: ['A passar B', 'B tar emot och driver mot en passiv spelare', 'Fint förbi och passa till C'] }, _KB({ src: 'fit79', name: 'Finta och dribbla i led', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', ages: '7+', min: 6, max: 8, orig: 'Tre led, 6–8 spelare.', org: 'A passar B som tar emot och driver mot en passiv A.', rules: 'B fintar och dribblar förbi, passar vidare till C och så vidare. Byt led.', points: ['Mottagning i rörelse', 'Fint när du kommer nära', 'Fart förbi'] }));
_X('fi18', 'pass', { pts: [[40, 50], [56, 36], [44, 20]], def: [[48, 36]], seq: [0, 1, 0], follow: true, caps: ['A passar B', 'B väggspelar med C', 'B och C byter plats'] }, _KB({ src: 'fit79', name: '2 mot 1 – väggspel', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '7+', min: 3, max: 12, orig: 'Tre spelare, varav en försvarare.', org: 'A passar B som spelar vägg med C förbi försvararen.', rules: 'B och C byter plats. A byter uppgift efter en stund.', points: ['Passa när försvararen kliver på', 'Väggen står snett', 'Fart förbi efter passningen'] }));
_X('fi19', 'pass', { pts: [[40, 32], [60, 32]], seq: [0, 1, 0, 1], caps: ['Insidespassning i par', 'Direktspel', 'Flytta bollen i sidled', 'Ta med 2 m och spela'] }, _KB({ src: 'fit79', name: 'Insidespassning i tre steg', cat: 'pass', type: 'Passningsövning', ages: '7+', min: 2, max: 20, orig: 'Par, avståndet anpassas efter skicklighet.', org: 'A passar med insidan till B som tar emot och passar tillbaka.', rules: 'Steg 1: direktspel. Steg 2: flytta bollen i sidled och passa med andra touchen. Steg 3: ta med bollen ca 2 m i sidled och passa åt båda håll.', points: ['Stödfoten pekar mot mottagaren', 'Låst fotled', 'Träffa mitt på bollen'] }));
_X('fi20', 'pass', { pts: [[30, 32], [50, 32], [70, 32]], seq: [0, 1, 2, 1, 0], caps: ['Tre på rad', 'Mittspelaren tar emot och vänder', 'Passa vidare till den tredje', 'Tillbaka till mitten', 'Vänd igen'] }, _KB({ src: 'fit79', name: 'Mottagning och vändning i tre', cat: 'pass', type: 'Passningsövning', ages: '7+', min: 3, max: 18, orig: 'Tre spelare på rad.', org: 'En spelare passar till mittspelaren som tar emot, vänder och passar till den tredje.', rules: 'Mittspelaren får bollen tillbaka och vänder igen. Byt uppgifter. Variant i par: ta emot, vänd och skjut mot mål.', points: ['Öppen kropp', 'Mottagning med bortre foten', 'Titta innan bollen kommer'] }));
_X('fi21', 'lek', { n: 10, chasers: 0, zone: ZK, caps: ['Två per boll, alla i samma yta', 'Hitta din kompis', 'Passa när ingen är i vägen', 'Rör dig hela tiden'] }, _KB({ src: 'fit79', name: 'Hitta varandra', cat: 'pass', type: 'Passningsövning', ages: '7+', orig: 'Begränsat område, två spelare per boll.', org: 'Alla rör sig fritt i området och passar inom paret.', rules: 'Passa bara när ingen annan spelare eller boll är i vägen.', points: ['Titta upp', 'Rör dig till fri yta', 'Passa med rätt tyngd'] }));
_X('fi22', 'ssg', { na: 5, nb: 5, gk: true, caps: ['Matcher på 3 minuter', 'Inga inkast eller hörnor', 'Ny boll från målvakten', 'Snabba avslut', 'Mål'] }, _KB({ src: 'fit79', name: 'Treminutersmatcher', cat: 'spel', type: 'Smålagsspel', ages: '7+', min: 8, max: 14, orig: 'Yta ca 20 × 30 m, två lag med 4–6 spelare och målvakter.', org: 'Matchspel i korta omgångar.', rules: 'Laget som gör flest mål på tre minuter vinner. Inga inkast eller hörnor – går bollen ut startar motståndarnas målvakt med ny boll.', points: ['Avsluta tidigt', 'Snabb omställning', 'Alla med i spelet'] }));
/* XXL */
_X('xx01', 'pass', { pts: [[30, 32], [50, 32]], seq: [0, 1], st: [_L(20, 32, 90, 32), _C(70, 32)], caps: ['Passa längs linjen', 'Så långt som möjligt på linjen', 'Konen markerar rekordet'] }, _KB({ src: 'xxl', name: 'Fotbollsputt', cat: 'pass', type: 'Passningsövning', min: 2, max: 20, orig: 'Mittlinjen eller annan kritad linje.', org: 'Barnen passar så att bollen rullar så länge som möjligt längs linjen.', rules: 'En kon sätts där bollen lämnar linjen och flyttas när rekordet slås.', points: ['Insidan', 'Precision och lagom kraft', 'Följ igenom mot linjen'] }));
_X('xx02', 'pass', { pts: [[44, 50], [56, 50], [50, 30]], seq: [2, 0], shot: [50, 3], st: [_G(50, 3)], caps: ['Två rader, 20–25 m från mål', 'Tränaren rullar eller kastar bollen', 'Duell om bollen och avslut'] }, _KB({ src: 'xxl', name: 'Reaktor', cat: 'duel', stage: 'Komma till avslut och göra mål', type: 'Lek och reaktion', min: 4, max: 16, orig: 'Två rader 20–25 m från mål, en målvakt.', org: 'Instruktören rullar eller kastar en boll mellan raderna. Första paret reagerar.', rules: 'Vinn duellen och skjut i mål. Variera: långsamt eller snabbt, högt eller lågt, start liggande på mage eller rygg.', points: ['Reagera på första rörelsen', 'Kroppen mellan motståndaren och bollen', 'Avsluta snabbt'] }));
_X('xx03', 'shoot', { side: true, cones: true, caps: ['Koner från kortlinjen och utåt', 'Mål från den bortersta', 'Gjort mål – nästa kon', 'Skruva in i spetsig vinkel', 'Byt sida'] }, _KB({ src: 'xxl', name: 'Vinkelspetsen', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '7+', min: 2, max: 12, orig: 'Rad med koner från kortlinjen, start 10–12 m från stolpen.', org: 'Barnen skjuter från konen längst bort. Gjort mål – gå vidare till nästa kon där vinkeln blir spetsigare.', rules: 'Byt sida för att använda andra foten eller utsidan.', points: ['Skruva med insidan', 'Sikta mot bortre stolpen', 'Stödfoten pekar dit du siktar'] }));
_X('xx04', 'relay', { goal: true, caps: ['Fritt parti och slalom', 'Lyft bollen över konerna', 'Runt konen 360 grader', 'Vägg med tränaren och avslut'] }, _KB({ src: 'xxl', name: 'Hinderbana med avslut', type: 'Teknik och samarbete', min: 2, max: 16, orig: 'Bana på planen, mål med målvakt.', org: 'Ett barn i taget: fritt parti, slalom, lyft över koner, runt en kon 360 grader, vägg med tränaren och avslut.', rules: 'Ge varje barn utrymme innan nästa startar.', points: ['Blicken upp', 'Kontroll före fart', 'Avsluta lugnt'] }));
_X('xx05', 'relay', { caps: ['Spring fram till konen', 'Handen på konen – åtta varv', 'Skjut mot mål', 'Eller spring tillbaka'] }, _KB({ src: 'xxl', name: 'Snurra runt konen', type: 'Lek och stafett', min: 2, max: 20, orig: 'En kon per lag.', org: 'Barnet håller handen på konen och springer runt åtta gånger.', rules: 'Därefter skjuter barnet mot mål eller springer tillbaka. Kan köras som stafett.', points: ['Koordination', 'Ha roligt', 'Hitta balansen igen'] }));
_X('xx06', 'shoot', { caps: ['Hela laget på en rad', 'Passa till tränaren', 'Tillbaka för direktskott', 'Tränaren ger 1–5 poäng', 'Nästa'] }, _KB({ src: 'xxl', name: 'Poängskott', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', min: 4, max: 16, orig: 'Mål med målvakt och en rad framför.', org: 'Första barnet passar till tränaren som spelar tillbaka för direktskott.', rules: 'Tränaren ger 1–5 poäng för skottet. Barnen kan räkna själva.', points: ['Träffa med vristen', 'Stödfoten bredvid bollen', 'Följ upp skottet'] }));
_X('xx07', 'lek', { n: 8, chasers: 0, zone: [14, 16, 72, 40], st: [_L(14, 22, 86, 22)], caps: ['Alla på en rad med varsin boll', 'Sparka samtidigt', 'Närmast linjen vinner', 'Längre avstånd – lyft bollen'] }, _KB({ src: 'xxl', name: 'Fotbollsboccia', cat: 'pass', type: 'Passningsövning', min: 2, max: 20, orig: 'Kritad linje, barnen står på en rad parallellt med den.', org: 'Alla sparkar samtidigt.', rules: 'Målet är att stanna så nära linjen som möjligt. Avståndet ändras mellan omgångarna.', points: ['Känsla i passningen', 'Insidan', 'Lyft på långt avstånd'] }));
/* Sportlabbet – går också att köra hemma */
_X('lb01', 'lek', { n: 6, chasers: 0, zone: ZK, caps: ['Bollen ligger still', 'Trippa med sulorna ovanpå', 'Räkna touch på 20 sekunder', 'Gå runt bollen'] }, _KB({ src: 'slab', name: 'Tå-touch och sulrullning', type: 'Teknik och samarbete', min: 1, max: 30, orig: 'En boll per barn. Går också att göra hemma.', org: 'Barnet trippar växelvis med höger och vänster sula ovanpå bollen utan att sparka iväg den. Sedan rullar barnet bollen i sidled med sulan.', rules: 'Räkna touch på 20 sekunder. Variant: gå runt bollen eller rulla bakåt och vänd.', points: ['Rytm och balans', 'Lätt på foten', 'Byt fot'] }));
_X('lb02', 'pass', { pts: [[50, 40], [50, 20]], seq: [0, 1, 0, 1], st: [_L(30, 14, 70, 14)], caps: ['Passa mot väggen', 'Ta emot', 'Passa igen', 'Växla fot'] }, _KB({ src: 'slab', name: 'Väggpassningar på tid', cat: 'pass', type: 'Passningsövning', ages: '8+', min: 1, max: 20, orig: 'Vägg, rebounder eller en kompis.', org: 'Passa med insidan mot väggen, ta emot och passa igen.', rules: 'Så många passningar som möjligt på 30 sekunder, växla fot varannan gång. Variant: bara ett touch.', points: ['Insidan', 'Mjuk mottagning', 'Båda fötterna'] }));
_X('lb03', 'pass', { pts: [[50, 30], [50, 50]], seq: [1, 0, 1], st: [_G(50, 22)], caps: ['Bollen rullas eller kastas', 'Fånga framför kroppen', 'Rulla eller kasta ut'] }, _KB({ src: 'slab', name: 'Målvaktslek', cat: 'def', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Lek och reaktion', ages: '8+', min: 2, max: 12, orig: 'Mål och en kastare.', org: 'Bollen rullas eller kastas i lagom tempo. Barnet fångar framför kroppen och rullar eller kastar ut.', rules: 'Kasta lite vid sidan så att barnet måste flytta fötterna. Alla får prova att stå i mål.', points: ['Händerna bakom bollen', 'Flytta fötterna', 'Kroppen bakom händerna'] }));
_X('lb04', 'pass', { pts: [[50, 44], [50, 16]], seq: [1, 0, 1], st: [_C(44, 40), _C(56, 40)], caps: ['Bollen kommer', 'Första touchen snett förbi konen', 'Passa igen'] }, _KB({ src: 'slab', name: 'Första touch åt sidan', cat: 'pass', type: 'Passningsövning', ages: '10+', min: 2, max: 20, orig: 'Två koner, vägg eller kompis.', org: 'Ta emot bollen med första touchen snett förbi en kon och passa sedan igen.', rules: 'Variant: kompisen ropar vilken sida precis innan bollen kommer.', points: ['Öppen kropp', 'Ta med bollen i första touchen', 'Titta innan'] }));
_X('lb05', 'lek', { n: 6, chasers: 0, zone: ZK, caps: ['Släpp bollen och sparka upp', 'Fånga', 'Två touch i rad', 'Sätt nytt rekord'] }, _KB({ src: 'slab', name: 'Jonglering – nytt rekord', type: 'Teknik och samarbete', ages: '8+', min: 1, max: 30, orig: 'En boll per spelare.', org: 'Släpp bollen, sparka upp med vristen och fånga. Bygg upp till två, tre och fler touch.', rules: 'Växla fot, använd låret och sätt nya rekord varje vecka.', points: ['Låst fotled', 'Lagom kraft', 'Titta på bollen'] }));
_X('lb06', 'pass', { pts: [[80, 30], [52, 30]], seq: [0, 1], shot: [50, 3], st: [_G(50, 3)], caps: ['Passning längs marken från sidan', 'Ta emot i skottriktningen', 'Avslut'] }, _KB({ src: 'slab', name: 'Avslut efter inspel', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '10+', min: 2, max: 12, orig: 'Mål och en passare vid sidan.', org: 'Passaren spelar längs marken från sidan. Spelaren tar emot med ett touch och skjuter.', rules: 'Variant: direktskott eller svagare foten.', points: ['Mottagningen ställer upp skottet', 'Kroppen över bollen', 'Sikta lågt'] }));
/* Spelregel.se */
_X('sr01', 'lek', { n: 8, chasers: 1, chLabel: 'S', zone: [10, 8, 80, 48], st: [_C(20, 50), _C(20, 14), _C(80, 14), _C(80, 50)], caps: ['Sparka bollen ut i planen', 'Spring runt baserna', 'Fältlaget hämtar bollen', 'Hinner du hem?'] }, _KB({ src: 'sreg', name: 'Fotbollsrundboll', type: 'Lek och reaktion', min: 8, max: 20, orig: 'Plan med baser, två lag.', org: 'Som rundboll, men bollen sparkas i stället för att slås.', rules: 'Ett lag sparkar och springer runt baserna, det andra lagets fältspelare hämtar bollen och för den till boet.', points: ['Sparka i luckorna', 'Samarbeta i fältet', 'Ha roligt'] }));
_X('sr02', 'lek', { n: 8, chasers: 0, zone: [10, 8, 80, 48], st: [_C(40, 30), _C(50, 34), _C(60, 30), _L(10, 50, 90, 50)], caps: ['Koner i mitten', 'Skjut ner konerna', 'Hämta bollen', 'Laget som fäller flest vinner'] }, _KB({ src: 'sreg', name: 'Konkamp', cat: 'pass', type: 'Lek och reaktion', min: 4, max: 20, orig: 'Koner i mitten, en linje att skjuta bakom.', org: 'Spelarna försöker skjuta ner koner med bollen.', rules: 'Skjut bara bakom linjen. Laget som fäller flest koner vinner.', points: ['Precision', 'Insidan för att sikta', 'Snabbt tillbaka'] }));
/* FotbollsCoach AI */
_X('fc01', 'lek', { n: 8, chasers: 0, zone: ZK, caps: ['Par: en dribblar fritt', 'Kompisen kopierar', 'Byt roller efter 2 min', 'Dynamisk rörlighet med boll'] }, _KB({ src: 'fcai', name: 'Spegeldribbling', type: 'Teknik och samarbete', ages: '7+', min: 2, max: 20, orig: 'Par, en boll var.', org: 'Ena spelaren dribblar fritt och kompisen kopierar rörelserna. Byt roller efter två minuter.', rules: 'Avsluta med dynamisk rörlighet med boll: höga knän, hälkick, sidosteg.', points: ['Titta på kompisen', 'Kontroll på bollen', 'Följ tempot'] }));
_X('fc02', 'pass', { pts: [[40, 22], [60, 22], [60, 42], [40, 42]], seq: [0, 1, 2, 3, 0], caps: ['Fyra koner 8 × 8 m', 'Pass och mottagning', 'Första touchen', 'Vidare', 'Runt'] }, _KB({ src: 'fcai', name: 'Passningsruta 8 × 8', cat: 'pass', type: 'Passningsövning', ages: '7+', min: 4, max: 16, orig: 'Fyra koner i en kvadrat 8 × 8 m, en spelare vid varje.', org: 'Bollen går runt: passning, mottagning med första touchen, passning igen.', rules: 'U8: två touch. U9: ett touch.', points: ['Kolla upp innan du tar emot', 'Skicka bollen dit kompisen vill ha den', 'Mottagning mot nästa'] }));
_X('fc03', 'duel', { to: 'two', caps: ['1 mot 1 mellan två minimål', 'Försvararen startar från målet', 'Fint', 'Mål – max 8 sekunder'] }, _KB({ src: 'fcai', name: '1 mot 1 med två minimål', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', ages: '7+', min: 2, max: 16, orig: 'Två minimål 12 m isär.', org: 'Anfallaren startar med boll, försvararen från målets sida.', rules: 'Anfallaren ska göra mål, försvararen ska vinna bollen och göra mål i det andra målet. Max åtta sekunder per duell.', points: ['Utmana direkt', 'Byt tempo', 'Försvar: bromsa och vänta'] }));
_X('fc04', 'shoot', { caps: ['Alla skjuter mot mål från 8 m', 'Mål – vidare', 'Missar du: fem jongleringsförsök', 'Nästa runda', 'Avsluta med jubel'] }, _KB({ src: 'fcai', name: 'Avslut och jubel', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '7+', min: 4, max: 20, orig: 'Mål, avstånd 8 m.', org: 'Alla skjuter mot mål.', rules: 'Den som gör mål går vidare. Övriga gör fem jongleringsförsök innan nästa runda. Avsluta med jubel och high five.', points: ['Träffa målet', 'Stödfoten bredvid bollen', 'Fira!'] }));

/* ---------- Veo och DBU (v13) ---------- */
SOURCES.veo1 = { org: 'Veo', title: 'Youth football training drills', url: 'https://www.veo.com/article/youth-football-training-drills' };
SOURCES.veo2 = { org: 'Veo', title: 'Youth football practice guide', url: 'https://www.veo.com/article/youth-football-practice-guide' };
SOURCES.dbu13 = { org: 'DBU (Danmark)', title: 'U13–U19 träningsprogram, vecka 24', url: 'https://www.dbu.dk/media/16701/u13-u19a-traeningsprogram-uge-24.pdf' };
SOURCES.dbu15 = { org: 'DBU (Danmark)', title: 'U15 träningsprogram A, vecka 26', url: 'https://www.dbu.dk/media/16834/u15a-traeningsprogram-uge-26.pdf' };
SOURCES.dbuo = { org: 'DBU (Danmark)', title: 'Träningsövningar för tonårsfotboll', url: 'https://www.dbu.dk/boern-og-unge/teenagefodbold/traeningsoevelser/' };
const _W2 = o => Object.assign({ style: 'web', phase: 'Anfall', stage: 'Speluppbyggnad' }, o);
/* Veo */
_X('ve01', 'duel', { to: 'line', caps: ['Par i en korridor 5 × 10 m', 'Anfallaren går framåt', 'Försvararen speglar 1–2 m ifrån', 'Ingen tackling – minska alternativen'] }, _W2({ src: 'veo1', name: 'Skuggförsvar', cat: 'def', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Duell (1 mot 1, 2 mot 2)', ages: '8+', min: 2, max: 20, orig: 'Korridor 5 × 10 m, par.', org: 'Anfallaren går eller joggar framåt med bollen och försvararen speglar. Fem repetitioner, sedan byte.', rules: 'Ingen tackling. Håll 1–2 m avstånd, var mellan anfallaren och målet med tyngden lätt bakåt.', points: ['Du ska inte vinna bollen – minska anfallarens alternativ', 'Stå kvar på fötterna och vänta', 'Sidställd kropp'] }));
_X('ve02', 'pass', { pts: [[40, 50], [60, 50], [50, 14]], def: [[44, 30], [56, 30], [50, 36]], seq: [2, 0, 1], st: [_G(50, 3), _Z(25, 6, 50, 52)], caps: ['Tränaren spelar till en försvarare', 'Utlösaren – tre pressar som en enhet', 'Tvinga fram ett misstag inom 5 sekunder'] }, _W2({ src: 'veo1', name: 'Press på utlösare', cat: 'press', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Spelövning med riktning', ages: '10+', min: 6, max: 10, orig: 'Yta 20 × 15 m. Målvakt, två försvarare, tre anfallare och tränare.', org: 'Tränaren passar till en försvarare – det är utlösaren. Tre anfallare pressar direkt tillsammans.', rules: 'Anfallarna ska tvinga fram ett misstag inom fem sekunder. Vinner de bollen får de göra mål. Spelar försvararna ut fortsätter spelet.', points: ['Pressa tillsammans, inte efter varandra', 'Alla tre rör sig samtidigt', 'Stäng passningen inåt'], easier: 'Börja i gångtempo och bygg upp till matchtempo' }));
_X('ve03', 'duel', { to: 'goal', caps: ['Korridor 5 × 15 m', 'Försvararen 3 m framför', 'Visa anfallaren åt sidan', 'Skott förhindrat'] }, _W2({ src: 'veo1', name: '1 mot 1-försvar i korridor', cat: 'def', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Duell (1 mot 1, 2 mot 2)', ages: '10+', min: 2, max: 16, orig: 'Korridor 5 × 15 m med mål i varje ände. Variant: tre per grupp med en observatör som ger feedback (Veo practice guide).', org: 'Anfallaren startar med bollen, försvararen 3 m framför.', rules: 'Anfallaren försöker dribbla förbi och göra mål. Försvararen förhindrar skott eller tvingar ut bollen. Byt roller.', points: ['Visa anfallaren dit du vill', 'Kroppsvinkeln är din kommunikation', 'Stå inte rakt mot anfallaren – och dyk inte in'] }));
_X('ve04', 'cross', { caps: ['Inläggsspelaren på kanten', 'Nära stolpen och straffpunkten', 'Tajma löpningen', 'Inlägget', 'Avslut'] }, _W2({ src: 'veo1', name: 'Avslut efter inlägg', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '11+', min: 4, max: 10, orig: 'Straffområdet: inläggare, två anfallare och målvakt.', org: 'En anfallare löper mot främre stolpen, en mot straffpunkten. Byt sida var femte boll.', rules: 'Båda försöker avsluta. För yngre: lägre och långsammare inlägg.', points: ['Kom till bollen, inte före den', 'Var i rörelse när bollen slås', 'Olika ytor för olika löpare'] }));
_X('ve05', 'lek', { n: 8, chasers: 0, zone: [24, 8, 52, 48], st: [_C(32, 16), _C(36, 16), _C(60, 20), _C(64, 20), _C(40, 40), _C(44, 40), _C(62, 46), _C(66, 46)], caps: ['Portar utspridda i en 20 × 20-yta', 'Passa genom en port', 'Spring till nästa', 'Tränaren ropar en färg'] }, _W2({ src: 'veo2', name: 'Färgportar', cat: 'pass', type: 'Passningsövning', ages: '7+', min: 4, max: 20, orig: 'Yta 20 × 20 m med sex portar (två koner 2 m isär) i olika färger.', org: 'Par passar genom så många portar som möjligt.', rules: 'Tre minuter per omgång. Variant: tränaren ropar en färg och bara de portarna gäller.', points: ['Korta passningar', 'Ständig rörelse', 'Beslut under lätt press'] }));
_X('ve06', 'ssg', { na: 4, nb: 4, goals: 'none', caps: ['Ett lag passar, ett stör', 'Öppen kropp vid mottagning', 'Visa nästa passning före bollen', 'Första touch bort från press', 'Byt efter 2 min'] }, _W2({ src: 'veo2', name: 'Mottagning under press', cat: 'poss', type: 'Positionsspel', ages: '9+', min: 8, max: 8, orig: 'Yta 15 × 15 m, två lag om fyra.', org: 'Ett lag passar bollen, det andra försöker bryta passningar utan tacklingar.', rules: 'Bollinnehavet byts varannan minut.', points: ['Öppen kroppsställning', 'Visa nästa passning innan bollen kommer', 'Första touchen bort från pressen'] }));
_X('ve07', 'pass', { pts: [[30, 44], [50, 40], [62, 54]], seq: [0, 1, 2], shot: [48, 3], st: [_G(50, 3)], caps: ['A passar till B', 'B lägger av till C', 'C kommer från djupet – direktskott'] }, _W2({ src: 'veo2', name: 'Tredje man till avslut', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '9+', min: 3, max: 12, orig: 'Tre spelare, mål med målvakt.', org: 'A passar till B som lägger av till C som löper in från djupet.', rules: 'C skjuter med första touchen. Variant: en försvarare som först pressar passivt och sedan aktivt.', points: ['Kroppen över bollen', 'Unga spelare lutar sig ofta bakåt – luta framåt', 'Läggningen i löpriktningen'] }));
_X('ve08', 'ssg', { na: 4, nb: 4, goals: 'line', caps: ['4 mot 4 med målzoner', 'Bredd i laget', 'Tajmad löpning in i zonen', 'Passning in i zonen', 'Kontrollerad boll i zonen – 2 poäng'] }, _W2({ src: 'veo2', name: '4 mot 4 med målzoner', cat: 'spel', type: 'Smålagsspel', ages: '8+', min: 8, max: 8, orig: 'Yta 25 × 20 m med 3 m målzoner i varje ände.', org: 'Fyra mot fyra utan målvakter.', rules: 'Kontrollerad boll i målzonen ger 2 poäng, en touch in i zonen ger 1 poäng.', points: ['Bredd och timing i löpningarna', 'Försvarslaget håller formen', 'Titta efter löpningen'] }));
_X('ve09', 'ssg', { na: 5, nb: 5, goals: 'small', caps: ['5 mot 5 med minimål', 'Tränaren ropar en utlösare', '"Bakåtpass!" – pressa tillsammans', 'Bollvinst inom 5 sekunder', 'Bonuspoäng'] }, _W2({ src: 'veo2', name: '5 mot 5 med pressutlösare', cat: 'press', phase: 'Försvar', stage: 'Återerövring', type: 'Smålagsspel', ages: '11+', min: 10, max: 10, orig: 'Två lag om fem, minimål.', org: 'Vanligt 5 mot 5. Tränaren ropar utlösare under spelet, till exempel "målvakten har bollen!" eller "bakåtpass!".', rules: 'Bonuspoäng om laget vinner bollen inom fem sekunder efter utlösaren.', points: ['Laget pressar som en enhet', 'Starta direkt på signalen', 'Stäng närmaste passning'] }));
/* DBU */
_X('db01', 'ssg', { na: 4, nb: 4, goals: 'small', st: [_L(15, 14, 85, 14), _L(15, 50, 85, 50)], caps: ['Varje lag har en fast anfallare i målzonen', 'Anfallaren kan inte göra mål själv', 'Spela in till anfallaren', 'Medspelare löper fram', 'Mål först när anfallaren rört bollen'] }, _W2({ src: 'dbu13', name: 'Minifotboll med fast anfallare', cat: 'spel', type: 'Smålagsspel', ages: '7+', min: 6, max: 10, orig: 'Yta 20–25 m, två lag med var sin fast anfallare i motståndarnas målzon.', org: 'Anfallaren får bara vara i målzonen och kan inte göra mål själv.', rules: 'Laget kan bara göra mål om anfallaren har rört bollen. Först till tio mål. Variant: anfallaren får bara ett touch.', points: ['Stödfoten pekar mot mottagaren', 'Fart i passningen', 'Lös dig ur skuggan'] }));
_X('db02', 'ssg', { na: 4, nb: 3, goals: 'small', jok: 1, jokPos: [[50, 58]], st: [_L(15, 14, 85, 14)], caps: ['Fast stödspelare i egen målzon', 'Med bollen blir det 4 mot 3', 'Stödspelaren spelar på ett touch', 'Dribbla eller spela in i zonen', 'Mål'] }, _W2({ src: 'dbu13', name: 'Minifotboll med stödspelare', cat: 'spel', type: 'Smålagsspel', ages: '12+', min: 6, max: 10, orig: 'Yta 20–25 m. Varje lag har en fast stödspelare i egen målzon.', org: 'Stödspelaren är bara med när laget har bollen (4 mot 3) och får inte lämna sin zon.', rules: 'Man måste dribbla eller spela in i den streckade zonen innan mål. Först till tio mål.', points: ['Använd hela banan', 'Uppmuntra stödspelaren att spela på ett touch', 'Fart i passningen'] }));
_X('db03', 'ssg', { na: 3, nb: 3, goals: 'small', jok: 4, jokPos: [[50, 4], [50, 60], [12, 32], [88, 32]], caps: ['Tre lag – ett lag är bandare', 'Bandarna spelar med laget som har bollen', 'Övertal', 'In i zonen före mål', 'Släpper du in – bli bandare'] }, _W2({ src: 'dbu13', name: 'Horst Wein med bandare', cat: 'spel', type: 'Smålagsspel', ages: '12+', min: 9, max: 10, orig: 'Yta 20–25 m, tre lag.', org: 'Ett lag är bandare och står på var sin linje. Bandarna spelar med laget som har bollen. 3 mot 3 inne på banan.', rules: 'Man måste dribbla eller spela in i zonen innan mål. Laget som släpper in mål blir bandare. Först till fem mål.', points: ['Lös dig ur skuggan', 'Bandarna spelar på ett touch', 'Använd hela banan'] }));
_X('db04', 'ssg', { na: 5, nb: 5, gk: true, caps: ['Klassisk match 5 mot 5', 'Spela upp bollen nedifrån', 'Våga finta', 'Fint eller dribbling före mål', 'Fint-mål = 3 mål'] }, _W2({ src: 'dbu13', name: 'Match där finter ger 3 mål', cat: 'spel', type: 'Smålagsspel', ages: '8+', min: 6, max: 12, orig: 'Yta 25–30 m, klassisk match.', org: 'Vanlig match.', rules: 'Mål efter en fint eller bra dribbling räknas som tre mål. Variant: max tre touch.', points: ['Spela upp bollen nedifrån', 'Våga göra finter', 'Fira målen'] }));
_X('db05', 'pass', { pts: [[36, 18], [64, 18], [56, 46], [44, 46]], seq: [0, 1, 2, 3, 0], follow: true, st: [_C(44, 26), _C(56, 26), _C(50, 38), _C(44, 38), _C(56, 38)], caps: ['Konpar som bildar ett timglas', 'Passa runt konparen', 'Aktiv första touch', 'Följ bollen', 'Flest varv på 3 min'] }, _W2({ src: 'dbu15', name: 'Timglaset', cat: 'pass', type: 'Passningsövning', ages: '9+', min: 8, max: 16, orig: 'Yta ca 15 m, två konpar snett så att de bildar ett timglas.', org: 'Spelarna passar runt konparen åt båda hållen och följer bollen.', rules: 'Laget som hinner flest varv på tre minuter vinner. Variant: fler bollar, eller dribbla halvvägs.', points: ['Öppna kroppen', 'Aktiv första touch', 'Spela med bortre foten – runt konparen, inte mellan'] }));
_X('db06', 'ssg', { na: 6, nb: 6, goals: 'none', jok: 3, jokPos: [[42, 32], [50, 32], [58, 32]], caps: ['6 mot 6 + 3 jokrar i mitten', 'Anfallarna på sidlinjerna', 'Ut ur skuggan', 'Spela förbi första pressen', '8 passningar = poäng'] }, _W2({ src: 'dbu15', name: '6 mot 6 + 3 – positionsspel', cat: 'poss', type: 'Positionsspel', ages: '13+', level: 'B', min: 12, max: 18, orig: 'Yta 30 × 50 m, tre jokrar i mitten.', org: 'Det anfallande laget står på sidlinjerna: en i varje ände och två på varje sida. Det pressande laget startar i mitten.', rules: 'Åtta passningar i rad ger poäng. Vid bollvinst byts rollerna och det nya laget tar positionerna.', points: ['Öppen kroppshållning', 'Kom ur skuggan och skapa vinklar', 'Spela förbi första pressen'], harder: 'Mindre yta eller max antal touch' }));
_X('db07', 'ssg', { na: 7, nb: 7, goals: 'line', caps: ['7 mot 7 på avlång bana', 'Sidled eller bakåt – sprinta 5–8 m framåt', 'Skapa rum', 'Driv över baklinjen', 'Poäng'] }, _W2({ src: 'dbu15', name: 'United-spelet', cat: 'spel', type: 'Spelövning med riktning', ages: '13+', level: 'B', min: 10, max: 18, orig: 'Yta 30 × 50 m, sju mot sju.', org: 'Mål görs genom att dribbla över motståndarnas baklinje.', rules: 'Efter en passning i sidled eller bakåt sprintar spelaren 5–8 m framåt. Tio passningar i rad ger extra poäng. Glömmer någon sprinten får motståndarna poäng.', points: ['Våga spela i sidled och bakåt', 'Sprinta framåt efter passningen', 'Spela förbi första pressen'] }));
_X('db08', 'ssg', { na: 3, nb: 3, goals: 'none', st: [_L(15, 32, 85, 32)], noBox: false, caps: ['Fotbollstennis över ett nät eller en linje', 'Bara insidan', 'Överspela motståndarna', 'Lugnt tempo', 'Poäng'] }, _W2({ src: 'dbuo', name: 'Fotbollstennis', cat: 'lek', type: 'Teknik och samarbete', ages: '9+', min: 4, max: 12, orig: 'Bana delad med nät, band eller linje.', org: 'Två lag spelar bollen över till varandra som i tennis.', rules: 'Låg intensitet, bra efter match. Alla touch med insidan. Laget som inte får tillbaka bollen förlorar poängen.', points: ['Mjuk mottagning', 'Placera bollen där de inte står', 'Samarbeta'] }));
_X('db09', 'pass', { pts: [[50, 30], [50, 46]], seq: [0, 1], st: [_C(50, 14)], caps: ['Kasta bollen över kompisens huvud', 'Sprinta ut, vänd med bollen', 'Sprinta tillbaka med bollen vid fötterna'] }, _W2({ src: 'dbuo', name: 'Reaktionssnabbhet', cat: 'lek', type: 'Lek och reaktion', ages: '9+', min: 2, max: 20, orig: 'Par.', org: 'En spelare kastar bollen över huvudet på kompisen som sprintar ut.', rules: 'Kompisen vänder med bollen och sprintar tillbaka med bollen vid fötterna. Byt roller.', points: ['Reagera på kastet', 'Snabb vändning', 'Bollen nära i sprinten'] }));
_X('db10', 'shoot', { caps: ['Inkast eller inspel i luften', 'Nicka mot stora mål', 'Ögonen öppna', 'Nedåt mot målet', 'Många repetitioner'] }, _W2({ src: 'dbuo', name: 'Nickar mot mål', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '12+', min: 4, max: 12, orig: 'Stora mål, bollar som kastas eller slås in.', org: 'Många nickar mot stora mål på kort tid.', rules: 'Turas om att kasta och nicka. Byt målvakt efter en stund.', points: ['Ögonen öppna', 'Träffa med pannan', 'Nicka nedåt'] }));
_X('db11', 'pass', { pts: [[50, 56], [50, 38], [34, 20], [66, 20]], seq: [0, 1, 2, 1, 3], follow: true, caps: ['Dubbelt Y', 'Upp till mitten', 'Ut till vänster', 'Tillbaka in', 'Ut till höger'] }, _W2({ src: 'dbuo', name: 'Dubbelt Y', cat: 'pass', type: 'Passningsövning', ages: '11+', min: 6, max: 12, orig: 'Koner i form av ett Y, två led.', org: 'Bollen spelas upp till mitten och ut till sidorna, med flöde i spelet.', rules: 'Följ din passning. Många varianter: vägg, tredje man, löpning i djupled.', points: ['Rätt fot', 'Flöde i spelet', 'Spela tillsammans'] }));
_X('db12', 'pass', { pts: [[50, 50], [50, 26]], def: [[50, 20]], seq: [0, 1], shot: [50, 3], st: [_G(50, 3)], caps: ['Passning till anfallaren med ryggen mot mål', 'Ryggvänd vändning', 'Vänd och gör mål'] }, _W2({ src: 'dbuo', name: 'Ryggvänd vändning och avslut', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '10+', min: 3, max: 12, orig: 'Mål, en passare och en anfallare med ryggen mot mål.', org: 'Anfallaren får bollen med ryggen mot mål, vänder och avslutar.', rules: 'Variant: passiv sedan aktiv försvarare i ryggen.', points: ['Känn var försvararen är', 'Vänd bort från försvararen', 'Avsluta direkt efter vändningen'] }));
_X('db13', 'lek', { n: 8, chasers: 0, zone: ZK, caps: ['Bollar spelas in från sidan', 'Första touchen med kontroll', 'Förbered nästa moment', 'Nytt mottagningssätt'] }, _W2({ src: 'dbuo', name: 'Första touchen', cat: 'pass', type: 'Passningsövning', ages: '8+', min: 4, max: 20, orig: 'Lätt att organisera, par eller små grupper.', org: 'Många mottagningar på kort tid.', rules: 'Variera: insida, utsida, med låret, ta med åt sidan.', points: ['Kontroll på bollen', 'Förbered nästa moment med första touchen', 'Mjuk mottagning'] }));

/* ---------- PDF:er från Kanada, Brasilien och Spanien (v14) ---------- */
SOURCES.wood = { org: 'Woodbridge Soccer (Kanada)', title: 'Warm-up and practice drills', url: 'https://woodbridgesoccer.ca/wp-content/uploads/2024/04/Warm-up-and-Practices-Drills.pdf' };
SOURCES.mck = { org: 'McKnight Soccer (Kanada)', title: 'Coaching drills and practice activities', url: 'https://www.mcknightsoccer.ca/wp-content/uploads/2022/09/Coaching-Drills-Practice-Activities.pdf' };
SOURCES.pjr = { org: 'Paulo Junior / Planejador de Treino (Brasilien)', title: '30 exercícios sistêmicos de futebol', url: 'https://planejadordetreino.com/wp-content/uploads/2024/12/30-EXERCICIOS-SISTEMICOS-DE-FUTEBOL-PAULO-JUNIOR-PREPARADOR-FISICO-1.pdf' };
SOURCES.usp = { org: 'Universidade de São Paulo, CEPE (Brasilien)', title: 'Träningspass i fotboll (Treino 2, 3 och 14)', url: 'https://www.cepe.usp.br/wp-content/uploads/Treino-2-Futebol.pdf' };
SOURCES.cult = { org: 'Circuito Ultras (Spanien)', title: '32 ejercicios y juegos (smakprov)', url: 'https://www.circuitoultras.org/wp-content/uploads/2025/01/32-Ejercicios-y-juegos.pdf' };
const _IN = o => Object.assign({ style: 'web', phase: 'Anfall', stage: 'Speluppbyggnad' }, o);
/* Woodbridge */
_X('wb01', 'cross', { def: true, caps: ['7 mot 7 med inläggszoner', 'En spelare i taget i zonen, opressad', 'Lägg in tidigt', 'Inlägget', 'Avslut på max tre touch'] }, _IN({ src: 'wood', name: '7 mot 7 med fria inläggszoner', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Smålagsspel', ages: '9+', min: 12, max: 14, orig: 'Plan 50 × 40 m, ett mål i varje ände och markerade inläggszoner på kanterna.', org: 'Sju mot sju inklusive målvakter. Bara en spelare åt gången får gå in i inläggszonen och får inte pressas där.', rules: 'Mål görs efter inlägg eller passning till en medspelare som skjuter på max tre touch. Inspark i stället för inkast. Sista 5–10 minuterna: fritt spel.', points: ['Lägg in tidigt innan försvaret hinner blocka', 'Skapa en halv meter med en dribbling om du blockas', 'Finta ett inlägg och passa – eller tvärtom'] }));
_X('wb02', 'ssg', { na: 4, nb: 4, goals: 'big', gk: true, jok: 4, jokPos: [[14, 18], [86, 18], [14, 46], [86, 46]], caps: ['Tre lag om fyra + fyra ytspelare', 'Passning till en ytspelare först', 'Följ med passningen', 'Stöd mot målet', 'Avslut'] }, _IN({ src: 'wood', name: '4 mot 4 med ytspelare', cat: 'spel', type: 'Smålagsspel', ages: '9+', min: 12, max: 16, orig: 'Yta 40 × 40 m, tre lag om fyra plus fyra ytspelare på kanterna.', org: 'Fyra mot fyra inne medan tredje laget vilar. Ytspelarna hjälper laget med bollen.', rules: 'Laget måste ha spelat via en ytspelare innan det får avsluta. Ytspelarna kan begränsas till två touch.', points: ['Bredd och djup', 'Ögonkontakt och prat vid passning', 'Spela framåt när det går'] }));
_X('wb03', 'ssg', { na: 4, nb: 4, goals: 'big', gk: true, st: [_L(22, 3, 22, 61), _L(78, 3, 78, 61)], caps: ['4 mot 4 inne, kantspelare i korridorerna', 'Spela ut till kanten', 'Kantspelaren: 1 mot 1 eller dribbla in', '5 mot 4', 'Mål'] }, _IN({ src: 'wood', name: '4 mot 4 med kantspelare', cat: 'spel', type: 'Smålagsspel', ages: '10+', min: 10, max: 14, orig: 'Planens hela bredd med markerade kantkorridorer, ett mål per lag.', org: 'Fyra mot fyra i mitten. Varje lag har två kantspelare utanför.', rules: 'Variant 1: kantspelaren tar 1 mot 1 mot en försvarare i korridoren och spelar in. Variant 2: kantspelaren får dribbla in och skapa 5 mot 4.', points: ['Bestäm: mot mål eller ut till kanten?', 'Kantspelaren väljer att gå in, dribbla eller använda stödet', 'Försvar: välj rätt läge att vinna bollen'] }));
_X('wb04', 'ssg', { na: 4, nb: 4, goals: 'line', caps: ['4 mot 4 mot målinjer', 'Spela framåt', 'Dribbla eller spring till linjen', 'Passning in i djupet', 'Stoppa bollen på linjen'] }, _IN({ src: 'wood', name: 'Stoppa bollen på linjen', cat: 'spel', type: 'Spelövning med riktning', ages: '8+', min: 8, max: 10, orig: 'Yta 40 m bred och 20 m djup med en mållinje för varje lag.', org: 'Fyra mot fyra utan målvakter.', rules: 'Mål görs genom att stoppa bollen på motståndarnas mållinje.', points: ['Första alternativet: framåt', 'Bestäm: spring till linjen eller dribbla', 'Bollkontroll vid linjen'] }));
_X('wb05', 'duel', { to: 'two', extraA: true, caps: ['Två gula anfaller', 'Försvararna möter', 'Passa eller dribbla', 'Mål – nästa par startar åt andra hållet'] }, _IN({ src: 'wood', name: '2 mot 2 med omställning', cat: 'duel', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Duell (1 mot 1, 2 mot 2)', ages: '9+', min: 8, max: 16, orig: 'Yta 30 × 40 m, två mål, par i köer bakom målen.', org: 'Två anfallare går mot två försvarare.', rules: 'Vinner försvararna bollen anfaller de direkt. Vid mål eller utboll startar nästa par åt andra hållet och försvararna går sist i kön.', points: ['Passa eller dribbla – bestäm tidigt', 'Försvar: anpassa dig till anfallarens fart', 'Vid bollvinst: direkt mot mål'] }));
_X('wb06', 'ssg', { na: 6, nb: 6, gk: true, jok: 1, jokPos: [[50, 32]], caps: ['6 mot 6 + 1 neutral', 'Målvakten rullar ut', 'Stöd i trianglar', 'Öppna kroppen', 'Mål'] }, _IN({ src: 'wood', name: '6 mot 6 + 1 – passningsspel', cat: 'spel', type: 'Smålagsspel', ages: '8+', min: 12, max: 14, orig: 'Plan 60 × 40 m, ett mål i varje ände.', org: 'Sex mot sex med målvakter plus en neutral som spelar med laget som har bollen.', rules: 'Spelet startar alltid med att målvakten rullar ut. Inspark i stället för inkast. Byt neutral var 5–10 minut.', points: ['Exakta passningar med bra fart', 'Stöd i trianglar, brett och djupt', 'Avstånd är tid – stå inte för nära'], harder: 'Den neutrala får bara ta emot på egen planhalva' }));
_X('wb07', 'ssg', { na: 5, nb: 5, goals: 'small', st: [_L(15, 13, 85, 13), _L(15, 51, 85, 51)], caps: ['5 mot 5 med dribblingszoner', 'Spela i mitten', 'Dribbla förbi en motståndare', 'In i slutzonen', 'Mål i småmålet'] }, _IN({ src: 'wood', name: 'Dribbla in i slutzonen', cat: 'duel', type: 'Smålagsspel', ages: '7+', min: 10, max: 10, orig: 'Yta 50 × 30 m med slutzoner 10 m in från kortsidorna och två småmål i varje ände.', org: 'Fem mot fem i mittzonen.', rules: 'Man får bara gå in i slutzonen genom att dribbla förbi en motståndare, och avslutar sedan i ett småmål. Sista 5–10 minuterna får en försvarare gå tillbaka in i zonen.', points: ['Lång första touch ut i ytan', 'Gå på försvararen om du kan vända', 'Skydda bollen med kroppen'] }));
_X('wb08', 'relay', { caps: ['Två korridorer à 20 m', 'Dynamiska rörelser längs korridoren', 'Jogga tillbaka på utsidan', 'Två varv per rörelse'] }, _IN({ src: 'wood', name: 'Dynamisk uppvärmning i korridorer', cat: 'prev', phase: 'Skadeförebyggande', stage: '', type: 'Skadeförebyggande uppvärmning', ages: '7+', min: 4, max: 30, orig: 'Två korridorer à 20 m, en grupp i varje.', org: 'Spelarna gör rörelser längs korridoren och joggar tillbaka på utsidan.', rules: 'Jogg, jockey bakåt, skipping framåt och åt sidan, hälkick, höga knän, skipping med ljumskrotation och spark, korssteg och breda steg. Minst två varv per rörelse.', points: ['Joggtempo först', 'Fullt rörelseomfång', 'Båda sidor av kroppen'] }));
_X('wb09', 'pass', { pts: [[30, 18], [44, 18], [44, 32], [30, 32]], seq: [0, 1, 2, 3, 0], st: [_Z(26, 14, 22, 22), _Z(52, 14, 22, 22), _Z(26, 40, 22, 22), _Z(52, 40, 22, 22)], caps: ['Fyra rutor 10 × 10 m, fyra per grupp', 'Bollen går 1–2–3–4', 'Kasta, knä, fånga', 'Kasta, lår, volley', 'Båda fötterna'] }, _IN({ src: 'wood', name: 'Koordination med boll i rutor', cat: 'pass', type: 'Teknik och samarbete', ages: '7+', min: 4, max: 16, orig: 'Yta 20 × 20 m i fyra rutor på 10 × 10 m, grupper om fyra.', org: 'Bollen går i ordning 1 till 4 medan alla rör sig i rutan.', rules: 'Ledaren byter teknik: ett touch, kasta och volley, kasta–knä–fånga, lår-, bröst- och insidesmottagning med volley, nick, och dribbling in till mitten.', points: ['Joggtempo', 'Överdriv rörelserna', 'Båda fötterna'] }));
_X('wb10', 'ssg', { na: 5, nb: 5, gk: true, caps: ['5 mot 5', 'Minst två touch', 'Under press: första touch bort från pressen', 'Passa till bortre foten', 'Mål'] }, _IN({ src: 'wood', name: 'Två touch – mottagning i spel', cat: 'spel', type: 'Smålagsspel', ages: '8+', min: 10, max: 10, orig: 'Yta 40 × 25 m, ett mål i varje ände.', org: 'Fem mot fem inklusive målvakter. Målvakten kastar ut efter mål.', rules: 'Alla måste ta minst två touch varje gång de får bollen – ett touch ger frispark till motståndarna. Sista 5–10 minuterna: fritt antal touch på egen planhalva.', points: ['Första touchen ut i ytan', 'Utan press: öppna upp och passa på andra touchen', 'Dölj passningen'] }));
_X('wb11', 'lek', { n: 8, chasers: 0, zone: [24, 8, 52, 48], st: [_C(20, 14), _C(20, 32), _C(20, 50), _C(80, 14), _C(80, 32), _C(80, 50)], caps: ['Servare utanför, spelare inne', 'Ropa efter boll', 'Ta emot med insida, lår eller bröst', 'Vänd och passa till en annan servare'] }, _IN({ src: 'wood', name: 'Fönsteruppvärmning', cat: 'pass', type: 'Passningsövning', ages: '8+', min: 8, max: 20, orig: 'Yta 25 × 25 m. Hälften servar med boll från utsidan, hälften jobbar inne.', org: 'Spelarna inne joggar runt och ropar efter boll. Servarna passar längs marken eller kastar underifrån.', rules: 'Mottagning med insida, utsida, vrist, lår eller bröst – passa tillbaka eller vänd och passa till en annan servare. Byt roller varje minut.', points: ['Båda fötterna', 'Variera riktning i vändningen', 'Ropa och visa dig'] }));
/* McKnight */
_X('mk01', 'lek', { n: 7, chasers: 1, chLabel: 'H', zone: [20, 8, 60, 48], caps: ['Fiskarna dribblar, tränaren är haj', 'Hajen tar bollen', 'Fiskar som tappar bollen fryser', 'Kompisar tinar upp'] }, _IN({ src: 'mck', name: 'Hajar och små fiskar', cat: 'lek', type: 'Lek med boll', ages: '4+', min: 4, max: 20, orig: 'Avgränsad yta, alla fiskar har en boll.', org: 'Tränaren (eller en spelare) är haj.', rules: 'Fiskar som blir av med bollen fryser. Levande fiskar tinar upp dem genom att dribbla runt dem. Föräldrar kan vara med som hajar.', points: ['Bollen nära', 'Titta var hajen är', 'Hjälp kompisarna'] }));
_X('mk02', 'lek', { n: 8, chasers: 1, chLabel: 'T', zone: [20, 8, 60, 48], caps: ['Alla dribblar runt tränaren', 'På signal: passa och träffa tränaren', 'Insidan, låst fotled', 'Byt fot'] }, _IN({ src: 'mck', name: 'Pacman – träffa tränaren', cat: 'lek', type: 'Lek med boll', ages: '5+', min: 4, max: 20, orig: 'Avgränsad yta, alla har en boll och tränaren rör sig inne.', org: 'Spelarna dribblar runt tränaren.', rules: 'När tränaren säger till ska alla försöka träffa tränaren med en passning. Den yngsta varianten: tränaren härmar ett djur.', points: ['Insidan av foten', 'Kroppen över bollen, böjt knä', 'Låst fotled, ingen tå'] }));
_X('mk03', 'ssg', { na: 4, nb: 4, goals: 'big', caps: ['3 mot 3 eller 4 mot 4', 'Räkna passningarna', 'Åtta passningar före mål', 'Mål', '= åtta poäng'] }, _IN({ src: 'mck', name: 'Barcelona – passningar blir poäng', cat: 'poss', type: 'Smålagsspel', ages: '8+', min: 6, max: 10, orig: 'Rutnät med mål i båda ändar.', org: 'Tre mot tre eller fyra mot fyra.', rules: 'Mål ger lika många poäng som antalet passningar innan målet. Inspark vid utboll. Laget med flest poäng vinner.', points: ['Korta, enkla touch', 'Jobba som lag', 'Ta skottet när det finns'] }));
_X('mk04', 'lek', { n: 8, chasers: 0, zone: [20, 8, 60, 48], st: [_C(32, 18), _C(36, 22), _C(30, 24), _C(60, 16), _C(64, 22), _C(58, 22), _C(44, 42), _C(48, 48), _C(40, 48)], caps: ['Par med en boll', 'Passa genom en triangel', 'Ropa vart du går', 'Nästa triangel'] }, _IN({ src: 'mck', name: 'Triangelmål', cat: 'pass', type: 'Passningsövning', ages: '8+', min: 4, max: 20, orig: 'Rutnät med koner i trianglar (ca 1,8 m) utspridda.', org: 'Par med en boll.', rules: 'Passa genom en triangel och flytta till nästa. Omgångar på ungefär en minut.', points: ['Säg vart du ska', 'Rör dig efter passningen', 'Mjuka touch'] }));
_X('mk05', 'ssg', { na: 3, nb: 2, goals: 'one', gk: false, st: [_L(20, 61, 80, 61)], caps: ['3 anfallare startar från kortlinjen', 'Sprid ut er', 'Driv mot försvararen', 'Passa till den fria', 'Mål'] }, _IN({ src: 'mck', name: '3 mot 2 mot mål', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '8+', min: 5, max: 15, orig: 'Rutnät med ett mål i ena änden.', org: 'Tre anfallare startar från kortlinjen mot två försvarare.', rules: 'Vinner försvararna bollen gör de mål genom att dribbla över anfallarnas kortlinje. Mål eller utboll – ny omgång. Rotera in nya spelare.', points: ['Sprid ut er – öppen hand, inte knuten näve', 'Driv mot en försvarare', 'Passa när hen kommer'] }));
_X('mk06', 'ssg', { na: 4, nb: 4, goals: 'four', st: [_G(50, 32)], caps: ['Fem mål: två i varje ände, ett i mitten', 'Tränaren spelar in', 'Den som får bollen anfaller', 'Hitta ett öppet mål', 'Mål – fortsätt'] }, _IN({ src: 'mck', name: 'Femmålsspelet', cat: 'spel', type: 'Smålagsspel', ages: '8+', min: 6, max: 12, orig: 'Rutnät med fem mål: två i varje ände och ett i mitten.', org: 'Två lika stora lag.', rules: 'Tränaren spelar in bollen. Laget som har bollen får göra mål i vilket mål som helst. Rollerna byts vid bollförlust.', points: ['Rör er hela tiden', 'Passa för att hitta ett öppet mål', 'Byt riktning när det är stängt'] }));
_X('mk07', 'ssg', { na: 4, nb: 4, goals: 'big', st: [_Z(42, 26, 16, 12)], caps: ['Hot box i mitten', 'Bara bollen får gå in', 'Byt anfallsriktning med passning', 'Hitta kompisen på andra sidan', 'Mål'] }, _IN({ src: 'mck', name: 'Hot box', cat: 'spel', type: 'Smålagsspel', ages: '8+', min: 6, max: 10, orig: 'Rutnät med mål i båda ändar och en liten ruta i mitten.', org: 'Tre mot tre eller fyra mot fyra utan målvakter.', rules: 'Ingen spelare får gå in i mittrutan, bara bollen. Inga hörnor eller inkast – inspark. Omgångar på fem minuter.', points: ['Huvudet upp', 'Hitta en medspelare runt rutan', 'Byt riktning med passningen'] }));
_X('mk08', 'rondo', { out: 4, inn: 2, size: 28, caps: ['Tre par: två håller bollen, ett jagar', 'Passa snabbt', 'Titta innan du tar emot', 'Fortsätt', 'Fortsätt', 'Bollvinst – paret som tappade jagar'] }, _IN({ src: 'mck', name: '2 mot 2 mot 2 – håll bollen', cat: 'poss', type: 'Rondo', ages: '8+', min: 6, max: 6, orig: 'Kvadrat med koner, tre lag om två.', org: 'Två par håller bollen mot det tredje paret.', rules: 'Vinner försvararna bollen tar de över från paret som senast rörde den. Spelet stannar inte. Variant: max två eller ett touch.', points: ['Titta på alternativen innan du tar emot', 'Snabba passningar', 'Försvararna pratar'] }));
_X('mk09', 'ssg', { na: 3, nb: 3, goals: 'none', jok: 1, jokPos: [[50, 32]], caps: ['3 mot 3 + 1 neutral', 'Räkna passningar', 'Sprid ut er', 'Öppen kropp', 'Byt efter en minut'] }, _IN({ src: 'mck', name: '3 mot 3 + 1 – räkna passningar', cat: 'poss', type: 'Positionsspel', ages: '8+', min: 7, max: 14, orig: 'Kvadrat per grupp om sju.', org: 'Tre mot tre plus en neutral som hjälper laget med bollen.', rules: 'Laget med bollen räknar passningar tills det tappar den. Byt roller efter en minut.', points: ['Sprid ut er', 'Öppen kropp', 'Försvar: pressa tillsammans'] }));
_X('mk10', 'lek', { n: 8, chasers: 2, zone: [20, 8, 60, 48], st: [_Z(4, 20, 12, 24)], caps: ['Alla dribblar, två taggare', 'Tagen – gå åt sidan', '10 bollkontakter', 'Tillbaka in'] }, _IN({ src: 'mck', name: 'Tagg med tio touch', cat: 'lek', type: 'Lek och reaktion', ages: '9+', min: 6, max: 20, orig: 'Avgränsad yta med en straffzon vid sidan, alla har en boll.', org: 'Taggare utan boll jagar dribblarna.', rules: 'Den som blir tagen går åt sidan, gör tio bollkontakter (till exempel toe taps) och kommer tillbaka in.', points: ['Huvudet upp', 'Flyktfinter: drag back och step over', 'Båda fötterna'] }));
_X('mk11', 'pass', { pts: [[30, 32], [70, 32]], seq: [0, 1, 0], st: [_C(30, 26), _C(30, 38), _C(70, 26), _C(70, 38)], caps: ['1 mot 1 mellan koner', 'Dribbla fram och tillbaka', 'Finta motståndaren'] }, _IN({ src: 'mck', name: '1 mot 1 till koner', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', ages: '9+', min: 2, max: 16, orig: 'Två konpar, 1 mot 1.', org: 'Anfallaren dribblar fram och tillbaka mellan konerna, försvararen försöker stoppa.', rules: 'Poäng för varje gång anfallaren når konen med bollen. Byt roller.', points: ['Många touch', 'Insida och utsida', 'Fotdrag, sida till sida och step over'] }));
_X('mk12', 'lek', { n: 6, chasers: 0, zone: [24, 10, 52, 44], caps: ['Toe taps: trampa ovanpå bollen', 'Bell taps: insidorna växelvis', 'Trianglar: dra tillbaka och flytta', 'Snabbare när det sitter'] }, _IN({ src: 'mck', name: 'Bollbehärskning: toe taps, bell taps och trianglar', cat: 'lek', type: 'Teknik och samarbete', ages: '9+', min: 1, max: 30, orig: 'En boll per spelare.', org: 'Tre tekniker i serie: tåtramp ovanpå bollen, bollen mellan insidorna och triangeln (dra tillbaka, insidespass till andra foten, tillbaka).', rules: '30 sekunder till en minut per teknik, 3–4 set.', points: ['Stå på tå', 'Huvudet ner först, sedan upp', 'Hitta rytmen'] }));
_X('mk13', 'relay', { caps: ['6–8 koner på rad', 'Till kon 2 och tillbaka', 'Till kon 3 och tillbaka', 'Vänd med insida och utsida'] }, _IN({ src: 'mck', name: 'Vändningsstegen', cat: 'lek', type: 'Teknik och samarbete', ages: '10+', min: 1, max: 20, orig: '6–8 koner på rad.', org: 'Starta vid första konen, dribbla till andra och tillbaka, sedan till tredje och tillbaka, och så vidare.', rules: 'Vänd med insida och utsida, åt båda hållen. Börja långsamt och öka.', points: ['Bollen nära', 'Låg tyngdpunkt i vändningen', 'Snabbt ut efter vändningen'] }));
_X('mk14', 'lek', { n: 8, chasers: 0, zone: [20, 8, 60, 48], caps: ['Musiken spelar – dribbla', 'Musiken stannar – stanna bollen', 'Simon säger: sula, knä, rumpa', 'Flytta bollen mellan cirklarna'] }, _IN({ src: 'mck', name: 'Musikbollar och Simon säger', cat: 'lek', type: 'Lek och reaktion', ages: '4+', min: 4, max: 20, orig: 'Yta med cirklar eller koner, alla har en boll.', org: 'Alla dribblar så länge musiken spelar.', rules: 'När musiken stannar stannar alla bollen. Variant: Simon säger (bara när Simon säger det), eller flytta bollen från en cirkel till en annan.', points: ['Lyssna', 'Bollen nära', 'Ha roligt'] }));
/* Paulo Junior – 30 systemövningar */
const _PJ = o => _IN(Object.assign({ src: 'pjr', ages: '13+', level: 'B' }, o));
_X('pj01', 'ssg', { na: 4, nb: 4, goals: 'none', jok: 2, jokPos: [[50, 4], [50, 60]], caps: ['4 mot 4 + 2 stöd utanför', 'Max två touch', 'Åtta passningar = poäng', 'Direkt till stödet på motsatt sida', '= poäng och nollställ'] }, _PJ({ name: '4 mot 4 + 2 – ytbesittning med stöd', cat: 'poss', type: 'Positionsspel', min: 10, max: 10, orig: 'Yta 28 × 28 m, två block à 5 min.', org: 'Fyra mot fyra inne och två stödspelare utanför på motsatta sidor.', rules: 'Åtta passningar ger en poäng. En direktpassning till stödet på motsatt sida ger också en poäng och nollställer räkningen. Max två touch.', points: ['Hitta stödet på andra sidan', 'Bredd och djup', 'Två touch – förbered före mottagning'] }));
_X('pj02', 'ssg', { na: 4, nb: 4, goals: 'none', jok: 4, jokPos: [[50, 4], [50, 60], [16, 32], [84, 32]], caps: ['4 mot 4 + 4 stöd, tre lag roterar', 'Bollen till alla fyra stöd', 'Utan att motståndarna rör bollen', '= en poäng', 'Rotera var tredje minut'] }, _PJ({ name: 'Nå alla fyra stöden', cat: 'poss', type: 'Positionsspel', min: 12, max: 12, orig: 'Yta 30 × 30 m, fyra block à 3 min.', org: 'Fyra mot fyra inne och fyra stöd utanför. Tre lag roterar mellan att vara inne, stöd och vila.', rules: 'Bollen ska nå alla fyra stöd utan att motståndarna rör den – då blir det en poäng.', points: ['Bredd och djup', 'Spelvändning', 'Vinkla dig mot nästa stöd'] }));
_X('pj03', 'ssg', { na: 3, nb: 3, gk: true, caps: ['3 mot 3 – vinnaren stannar', 'Max två touch', 'Max en minut per anfall', 'Insläppt mål – laget går ut', 'Mål'] }, _PJ({ name: '3 mot 3 – kungen av planen', cat: 'spel', type: 'Smålagsspel', ages: '10+', min: 9, max: 15, orig: 'Yta 20 × 30 m, flera lag om tre som turas om.', org: 'Tre mot tre med mål.', rules: 'Max två touch och max en minut per anfall. Gör laget inte mål på en minut går det ut. Laget som släpper in mål går ut och nästa lag kommer in.', points: ['Hög intensitet', 'Avsluta tidigt', 'Snabb omställning'] }));
_X('pj04', 'duel', { to: 'two', caps: ['1 mot 1 i 30 sekunder', 'Anfall', 'Fint', 'Mål – den som släppte in går ut'] }, _PJ({ name: '1 mot 1 – kungen av kanalen', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', ages: '10+', min: 4, max: 12, orig: 'Kanal 15 × 30 m med två mål.', org: '1 mot 1, de övriga väntar i kö.', rules: 'Omgångar på 30 sekunder eller tills bollen går ut eller mål görs. Den som släpper in mål går ut. Går bollen ut på sidan stannar den som kom in sist.', points: ['Utmana direkt', 'Tempoväxling', 'Försvar: tålamod'] }));
_X('pj05', 'ssg', { na: 4, nb: 4, goals: 'none', jok: 4, jokPos: [[30, 32], [44, 32], [56, 32], [70, 32]], st: [_L(15, 22, 85, 22), _L(15, 42, 85, 42)], caps: ['Tre lag: två ytterlag, ett i mitten', 'Passa över mittzonen', 'Mittlaget bryter passningarna', 'Kontrollerad passning = poäng', 'Bryt – byt plats'] }, _PJ({ name: 'Passning mellan linjerna – tre lag', cat: 'press', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Positionsspel', min: 12, max: 12, orig: 'Yta 15 × 20 m (fyra mot fyra mot fyra) eller 30 × 20 m (åtta mot fyra).', org: 'Tre lag om fyra. Mittlaget försöker bara bryta passningar mellan ytterlagen.', rules: 'Varje mottagen och kontrollerad passning över mitten ger en poäng. Den som bryter byter plats med laget som tappade.', points: ['Mittlaget: stäng passningslinjerna, inte spelarna', 'Ytterlagen: hitta luckan', 'Snabb passning efter förflyttning'] }));
_X('pj06', 'ssg', { na: 5, nb: 5, gk: true, jok: 2, jokPos: [[50, 6], [50, 58]], caps: ['5 mot 5 + 2 stöd bakom', 'Bollen till stödet', 'Stödet spelar in', 'Mål på första touchen', 'Annars tillbaka till stödet'] }, _PJ({ name: 'Stödspelare och avslut på första touchen', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Smålagsspel', min: 12, max: 12, orig: 'Yta 20 × 40 m, två block à 5 min.', org: 'Fem mot fem i mitten och ett stöd bakom varje mål.', rules: 'Bollen ska nå stödet. Efter stödets passning ska målet göras direkt, annars går bollen tillbaka till stödet.', points: ['Löp in när stödet får bollen', 'Avslut på första touchen', 'Läs stödets blick'] }));
_X('pj07', 'ssg', { na: 5, nb: 5, goals: 'four', caps: ['5 mot 5 med fyra mål', 'Åtta passningar först', 'Sedan får ni göra mål', 'I vilket mål som helst', 'Mål'] }, _PJ({ name: 'Åtta passningar – sedan fyra mål', cat: 'poss', type: 'Smålagsspel', min: 10, max: 10, orig: 'Yta 30 × 30 m med fyra mål.', org: 'Fem mot fem.', rules: 'Laget måste ha åtta passningar innan det får göra mål i något av de fyra målen.', points: ['Tålamod i innehavet', 'Byt sida när de stänger', 'Snabbt avslut när rätten finns'] }));
_X('pj08', 'ssg', { na: 5, nb: 5, goals: 'big', jok: 1, jokPos: [[50, 60]], caps: ['5 mot 5 + stöd bakom', 'Spela till framspelaren', 'Mottagaren inne i planen', '1 mot 1 mot motståndarnas stöd', 'Genom målet med bollen'] }, _PJ({ name: 'Skapa 1 mot 1', cat: 'duel', type: 'Smålagsspel', min: 11, max: 11, orig: 'Yta 20 × 40 m, två block à 5 min.', org: 'Fem mot fem med ett stöd bakom.', rules: 'Passa fram till en spelare inne i planen som då tar 1 mot 1 mot motståndarnas stöd och ska driva genom ett mål.', points: ['Skapa 1 mot 1-situationer', 'Ytan bakom mottagaren', 'Våga utmana'] }));
_X('pj09', 'rondo', { out: 4, inn: 1, size: 16, caps: ['4 mot 1 i 8 × 8 m', 'Tio passningar', 'Försvararen byter ruta medurs', 'Alla är i mitten två gånger', 'Fortsätt', 'Byt'] }, _PJ({ name: 'Rondo 4 mot 1 med rutbyte', cat: 'poss', type: 'Rondo', ages: '9+', min: 10, max: 20, orig: 'Flera rutor 8 × 8 m, tio block à 1 min.', org: 'Fyra mot ett i varje ruta.', rules: 'Försvararen byter ruta medurs efter tio passningar eller på ledarens signal. Alla ska vara försvarare två gånger à en minut.', points: ['Passningsspel under press', 'Vinklar', 'Ett touch när det går'] }));
_X('pj10', 'ssg', { na: 6, nb: 6, goals: 'big', jok: 2, jokPos: [[16, 32], [84, 32]], st: [_C(20, 14), _C(80, 14), _C(20, 50), _C(80, 50)], caps: ['6 mot 6 + 2 jokrar', 'Anfall mot ett av två mål', 'Försvararna vinner bollen', 'Genom en diagonal port', 'Nu får de anfalla'] }, _PJ({ name: '6 mot 6 + 2 – vinn och spela ut', cat: 'press', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Spelövning med riktning', min: 14, max: 14, orig: 'Yta 30 × 50 m med två mål och fyra diagonala portar.', org: 'Sex mot sex plus två jokrar.', rules: 'Anfallarna gör mål i ett av två mål. Försvararna som vinner bollen måste föra den genom en av fyra diagonala portar för att få anfalla. Två touch, sista passningen fritt.', points: ['Första passningen efter bollvinst', 'Hitta porten som är öppen', 'Jokrarna ger övertal'] }));
_X('pj11', 'ssg', { na: 6, nb: 6, goals: 'none', st: [_Z(18, 6, 16, 16), _Z(66, 6, 16, 16), _Z(18, 42, 16, 16), _Z(66, 42, 16, 16)], caps: ['6 mot 6 med fyra zoner', 'Passa mellan två zoner', 'Utan att motståndarna rör bollen', 'Sedan ut ur planen', 'Poäng'] }, _PJ({ name: 'Passa mellan zonerna', cat: 'poss', type: 'Positionsspel', min: 12, max: 12, orig: 'Yta 35 × 35 m med fyra avgränsade zoner.', org: 'Sex mot sex.', rules: 'Passa bollen mellan två av de fyra zonerna utan att motståndarna rör den, och spela sedan ut den ur planen för poäng. Två touch, sista passningen fritt.', points: ['Spelvändning', 'Rörelse mot zonen som är fri', 'Lång passning med kvalitet'] }));
_X('pj12', 'rondo', { out: 3, inn: 1, size: 14, caps: ['3 mot 1 i 5 × 5 m', 'Nå spelaren längst bak', 'Försvararen bryter linjen', 'Alla i mitten', 'Fortsätt', 'Flest poäng vinner'] }, _PJ({ name: 'Rondo 3 mot 1 – bryt passningslinjen', cat: 'press', phase: 'Försvar', stage: 'Återerövring', type: 'Rondo', ages: '9+', min: 4, max: 16, orig: 'Ruta 5 × 5 m, fem block à 2 min.', org: 'Tre mot en.', rules: 'Försvararen får en poäng varje gång passningen till spelaren längst bak bryts. Alla är i mitten under blocket. Flest poäng vinner.', points: ['Stäng passningslinjen', 'Kroppen mellan bollen och mottagaren', 'Snabba fötter'] }));
_X('pj13', 'ssg', { na: 6, nb: 6, goals: 'none', jok: 0, st: [_Z(18, 10, 28, 44), _Z(54, 10, 28, 44)], caps: ['Två lag i varsin halva', 'Tio passningar', 'Lämna över till laget på andra sidan', 'Pressande lag vinner bollen', 'Passa över – poäng'] }, _PJ({ name: 'Tio passningar och vidare', cat: 'press', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Positionsspel', min: 18, max: 18, orig: 'Yta 20 × 45 m, tre lag om sex.', org: 'Laget med bollen spelar tio passningar och lämnar sedan över till laget på andra sidan.', rules: 'Det pressande laget som vinner bollen och spelar över till andra sidan får en poäng.', points: ['Omställning direkt vid bollvinst', 'Pressa i grupp', 'Lång passning över mitten'] }));
_X('pj14', 'ssg', { na: 5, nb: 5, goals: 'line', jok: 2, jokPos: [[50, 6], [50, 58]], caps: ['5 mot 5 + 2 stöd', 'Bollen förbi båda stöden', 'Mål på motsatt sida', 'Dribbla över linjen', 'Poäng'] }, _PJ({ name: '5 mot 5 – frigör stödspelarna', cat: 'spel', type: 'Spelövning med riktning', min: 12, max: 12, orig: 'Yta 30 × 30 m, stöd i varje bakre zon.', org: 'Fem mot fem plus två stöd.', rules: 'Bollen ska passera båda stöden. Mål görs genom att dribbla över linjen på sidan mitt emot det senast använda stödet. Max två touch.', points: ['Spelvändning', 'Frigör stödet med en löpning', 'Driv över linjen i fart'] }));
/* USP */
_X('us01', 'pass', { pts: [[50, 40], [50, 20]], seq: [0, 1, 0, 1], st: [_L(30, 14, 70, 14)], caps: ['Mot väggen 2–3 m', 'Insidan höger – 30 sek', 'Vänster, sedan växelvis', 'Volley och nick mot väggen'] }, _IN({ src: 'usp', name: 'Väggträning – insida, volley och nick', cat: 'pass', type: 'Teknik och samarbete', ages: '8+', min: 1, max: 20, orig: 'Vägg 2–3 m bort, en boll per spelare.', org: 'Serier på 30 sekunder med en minuts vila: insida höger, insida vänster, växelvis, volley höger, vänster, växelvis och nick.', rules: 'Max tempo i varje serie. Vid volley och nick kastas bollen upp med händerna.', points: ['Låst fotled', 'Fånga upp returen kontrollerat', 'Båda fötterna'] }));
_X('us02', 'relay', { caps: ['Två koner 3 m isär', 'Sidled och tangera konen', 'Fram och bak med vridning', 'Hopp över konen och sidsprint'] }, _IN({ src: 'usp', name: 'Koordinationscirkel med koner', cat: 'prev', phase: 'Skadeförebyggande', stage: '', type: 'Skadeförebyggande uppvärmning', ages: '8+', min: 2, max: 20, orig: 'Stationer med två eller tre koner 3 m isär.', org: 'Stationer på 30 sekunder med en minuts vila: sidled och tangera konen, fram och bak med vridning, hopp och sidsprint, och hopp över tre koner.', rules: 'Kan göras med och utan boll. Avsluta med drivning längs en linje med höger, vänster och växelvis fot.', points: ['Låg tyngdpunkt', 'Snabba fotisättningar', 'Landa mjukt'] }));
/* Circuito Ultras (smakprov) */
_X('cu01', 'relay', { caps: ['Lag om 3–4 bakom en linje', 'Dribbla fram och lägg en tröja i en ring', 'Nästa startar', 'Först med tre i rad vinner'] }, _IN({ src: 'cult', name: 'Tre i rad med boll', cat: 'lek', type: 'Lek och stafett', ages: '8+', min: 6, max: 16, orig: 'Nio ringar eller rutor i en kvadrat, två eller tre lag.', org: 'En spelare per lag dribblar fram och lägger en tröja i en ring.', rules: 'Nästa i laget startar när den förra är tillbaka. Första laget med tre i rad vinner. Variant: svagare foten eller hinder på vägen.', points: ['Bollen nära i fart', 'Tänk taktiskt', 'Snabba växlingar'] }));
_X('cu02', 'duel', { to: 'two', caps: ['Två lag med nummer', 'Tränaren ropar ett nummer', 'Först på bollen anfaller', 'Mål eller bollvinst'] }, _IN({ src: 'cult', name: 'Nummerjakten', cat: 'duel', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Lek och reaktion', ages: '8+', min: 6, max: 20, orig: 'Två lag med numrerade spelare, en boll i mitten.', org: 'Tränaren ropar ett nummer och de två spelarna springer mot bollen.', rules: 'Den som når bollen först anfaller, den andra försvarar. 4–5 omgångar med 45 sekunders vila. Variant: ropa två eller tre nummer.', points: ['Reagera direkt', 'Kroppen mellan bollen och motståndaren', 'Byt roll snabbt'] }));
_X('cu03', 'ssg', { na: 4, nb: 4, goals: 'none', jok: 2, jokPos: [[16, 32], [84, 32]], st: [_C(34, 22), _C(36, 22), _C(50, 40), _C(52, 40), _C(66, 22), _C(68, 22)], caps: ['4 mot 4 + 2 neutrala', 'Fyra touch innan passning', 'Dribbla genom ett minimål', 'Poäng – behåll bollen', 'Nästa mål'] }, _IN({ src: 'cult', name: 'Dribbla genom tre minimål', cat: 'duel', type: 'Smålagsspel', ages: '9+', min: 10, max: 10, orig: 'Yta 35 × 35 m med tre minimål på 2 m.', org: 'Fyra mot fyra plus två neutrala. Omgångar på två minuter.', rules: 'Poäng varje gång en spelare dribblar genom ett minimål – laget behåller bollen. Variant: fyra rutor på 1 × 1 m i stället för mål.', points: ['Dribbla in i fri yta', 'Byt riktning', 'Ta många touch'] }));
_X('cu04', 'rondo', { out: 4, inn: 2, size: 22, caps: ['2 mot 2 + 2 neutrala i 12 × 12 m', 'Fyra touch innan passning', 'Dribbla i trängsel', 'Passa till fri', 'Fortsätt', 'Bygg upp till 4 mot 4 + 4'] }, _IN({ src: 'cult', name: 'Överlägsenhet med fyra touch', cat: 'poss', type: 'Positionsspel', ages: '8+', min: 6, max: 12, orig: 'Rutor 12 × 12 m (2 mot 2 + 2), 15 × 15 m (3 mot 3 + 3) och 20 × 20 m (4 mot 4 + 4).', org: 'Neutrala spelar med laget som har bollen. Tre omgångar à 4 minuter per storlek.', rules: 'Den som har bollen ska ta fyra touch innan passning.', points: ['Skydda bollen i dribblingen', 'Titta upp mellan touchen', 'Passa till den som är fri'] }));

/* ---------- Sydafrika (Discovery/SSISA) och Nordirland (Irish FA) (v14) ---------- */
SOURCES.disc = { org: 'Discovery Vitality Schools (Sydafrika)', title: 'Football coaching manual för barn upp till 12 år', url: 'https://www.discovery.co.za/microsites_za/vitality_schools/web/linked_content/pdfs/for_coaches/football_coaching_manual.pdf' };
SOURCES.ifa = { org: 'Irish FA', title: 'Skills Development Programme – coaching manual 10–12 år', url: 'https://www.irishfa.com/media/28723/skills-development-programme-coaching-manual-10-12-years.pdf' };
const _DS = o => Object.assign({ style: 'web', src: 'disc', ages: '7+', phase: 'Anfall', stage: 'Speluppbyggnad' }, o);
const _IF = o => Object.assign({ style: 'web', src: 'ifa', ages: '10+', phase: 'Anfall', stage: 'Speluppbyggnad' }, o);
/* Discovery */
_X('ds01', 'lek', { n: 6, chasers: 0, zone: [26, 12, 48, 40], caps: ['Rulla bollen med sulan', 'Fram, bak och åt sidan', 'Tick-tock mellan fötterna', 'Tick-tock framåt'] }, _DS({ name: 'Bollgymnastik och tick-tock', cat: 'lek', type: 'Teknik och samarbete', min: 1, max: 30, orig: 'En boll per spelare.', org: 'Rulla bollen med sulan framåt, bakåt, i sidled och i cirkel. Sedan tick-tock: tippa bollen mellan fötterna, först på stället och sedan framåt.', rules: 'Bygg upp tempot långsamt. Båda fötterna.', points: ['Balans', 'Bollen nära kroppen', 'Lätta fötter'] }));
_X('ds02', 'pass', { pts: [[50, 20], [40, 46], [50, 46], [60, 46]], seq: [1, 0, 2, 0, 3], caps: ['Väggen står 5 m från gruppen', 'B passar till väggen', 'Väggen stoppar och spelar tillbaka', 'Nästa', 'Byt vägg'] }, _DS({ name: 'Väggspelaren', cat: 'pass', type: 'Passningsövning', min: 3, max: 4, orig: 'Grupper om 3–4, väggen står ca 5 m bort.', org: 'Spelarna passar en i taget till väggen som stoppar och spelar tillbaka.', rules: 'Den som passat går sist i kön. Byt vägg efter ett varv.', points: ['Insidan', 'Väggen: stoppa och passa på två touch', 'Passa på rätt fot'] }));
_X('ds03', 'rondo', { out: 5, inn: 0, size: 20, caps: ['Cirkel med fem spelare', 'Ropa nästa mottagares namn', 'Innan du tar emot', 'Två touch', 'Kontroll och passning', 'Större cirkel'] }, _DS({ name: 'Passningsnamnleken', cat: 'pass', type: 'Passningsövning', min: 5, max: 5, orig: 'Grupper om fem i en cirkel, en boll per grupp.', org: 'Bollen passas inom cirkeln.', rules: 'Mottagaren ropar namnet på nästa mottagare innan bollen kommer. Två touch per spelare. Variant: den som passar ropar namnet, och cirkeln blir större.', points: ['Titta upp innan', 'Rätt fot', 'Precision'] }));
_X('ds04', 'lek', { n: 7, chasers: 1, chLabel: 'X', zone: [34, 16, 32, 32], caps: ['En har boll – resten springer', 'Träffa någon under midjan', 'Bara inom 1 m', 'Träffad – får boll och jagar med'] }, _DS({ name: 'Fånga dem', cat: 'lek', type: 'Lek och reaktion', min: 6, max: 10, orig: 'Yta 8 × 8 m, åtta spelare. En jagare med boll.', org: 'Jagaren dribblar och försöker träffa de andra med bollen under midjan.', rules: 'Bara spelare inom 1 m får träffas. Den som träffas får en boll och jagar med. Sista kvar startar nästa omgång. Börja med två jagare om det är svårt.', points: ['Kontroll före kraft', 'Snabba riktningsbyten', 'Finta med passningen'] }));
_X('ds05', 'duel', { to: 'line', caps: ['Tre anfallare, en tacklare', 'Anfallaren springer rakt in', 'Tacklaren möter halvvägs', 'Blocktackling'] }, _DS({ name: 'Tacklingsrutan', cat: 'def', phase: 'Försvar', stage: 'Återerövring', type: 'Duell (1 mot 1, 2 mot 2)', ages: '9+', min: 4, max: 16, orig: 'Ruta 4 × 4 m, grupper om fyra.', org: 'Anfallarna springer in en i taget, tacklaren möter halvvägs och gör en blocktackling.', rules: 'Tacklaren gör två tacklingar i rad och sedan byter rollerna. När tekniken sitter får anfallaren försöka dribbla förbi.', points: ['Insidan mot bollen, låst fotled', 'Tyngden framåt', 'Timing – gå in när bollen är långt från foten'] }));
_X('ds06', 'duel', { to: 'line', caps: ['Anfallaren dribblar mellan konerna', 'Försvararen startar 5 m bort', 'Rätt timing', 'Tackla bollen ut över sidlinjen'] }, _DS({ name: 'Tacklingslinjen', cat: 'def', phase: 'Försvar', stage: 'Återerövring', type: 'Duell (1 mot 1, 2 mot 2)', ages: '9+', min: 2, max: 16, orig: 'Två koner 10 m isär och en tänkt sidlinje 1 m bort.', org: 'Anfallaren dribblar från första till andra konen. Försvararen startar 5 m från första konen.', rules: 'Försvararen ska tackla bollen ut över sidlinjen. Börja gående och låt försvararen lyckas, öka sedan farten.', points: ['Timing', 'Kroppen mellan anfallaren och vägen framåt', 'Tackla bollen, inte benen'] }));
_X('ds07', 'ssg', { na: 4, nb: 4, goals: 'big', gk: true, jok: 3, jokPos: [[10, 20], [10, 32], [10, 44]], caps: ['Tre lag: anfall, försvar och bollhämtare', 'Bollar kastas in i straffområdet', 'Kamp om bollen – skjut', 'Hämtarna lämnar tillbaka', 'Byt efter 2 min'] }, _DS({ name: 'Skottlagen', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', ages: '9+', min: 12, max: 21, orig: 'Straffområdet, tre lag om 4–7 inklusive målvakt.', org: 'Under två minuter kastas, studsas eller rullas bollar in. Anfall och försvar kämpar om dem, och anfallarna skjuter.', rules: 'Mål ger poäng. Hämtarlaget samlar bollar och lämnar tillbaka. Sedan roterar lagen.', points: ['Avsluta snabbt', 'Följ upp returen', 'Teknik före kraft'] }));
_X('ds08', 'ssg', { na: 2, nb: 2, goals: 'small', jok: 1, jokPos: [[50, 32]], caps: ['2 mot 2 + en växlare', 'Växlaren spelar med laget med bollen', 'Bollförlust – växlaren byter sida', 'Bara passningsmål', 'Mål'] }, _DS({ name: '2 mot 2 + växlare, passningsmål', cat: 'poss', type: 'Smålagsspel', ages: '8+', min: 5, max: 5, orig: 'Yta 8 × 8 m med småmål (2 m) i varje ände.', org: 'Två mot två plus en växlare som spelar med laget som har bollen. Omgångar på tre minuter.', rules: 'Mål räknas bara om bollen passas in längs marken. Alla turas om att vara växlare.', points: ['Växlaren är nyckeln', 'Passningen viktigare än målet', 'Rör dig utan boll'] }));
_X('ds09', 'ssg', { na: 5, nb: 3, goals: 'one', gk: false, jok: 1, jokPos: [[50, 58]], caps: ['Tränaren servar, 5 anfall mot 3 försvar', 'Anfall mot mål', 'Försvaret vinner bollen', 'Tillbaka till tränaren', 'Kontinuerligt'] }, _DS({ name: 'Tränarledd match på halvplan', cat: 'spel', type: 'Spelövning med riktning', ages: '9+', min: 8, max: 14, orig: 'Halvplan, två lag och tränaren som server.', org: 'Fem anfallare mot tre försvarare och målvakt. Tränaren servar bollen.', rules: 'Anfallarna försöker göra mål, försvararna vinner bollen och passar tillbaka till tränaren. Spelet är kontinuerligt. Variant: 3 mot 5 eller 8 mot 6.', points: ['Spring inte bara efter bollen', 'Ge passningsvinklar', 'Spela bakåt när det behövs'] }));
_X('ds10', 'pass', { pts: [[50, 10], [50, 30], [50, 46]], seq: [1, 0, 2, 0], caps: ['Tre målvakter', 'MV2 skjuter mot MV1', 'MV1 kastar till MV3', 'MV3 skjuter'] }, _DS({ name: 'Stoppa skottet – målvaktstrio', cat: 'def', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Avslutsövning', ages: '9+', min: 3, max: 3, orig: 'Mål 3,64 m, tre målvakter.', org: 'MV2 kastar, sparkar eller skjuter mot MV1 och springer sedan in i mål. MV1 kastar ut till MV3 vid straffpunkten.', rules: 'Kraften anpassas efter ålder. Växla markskott och lobbar.', points: ['Grundposition: lätt på fötterna', 'Bakom bollen', 'Fånga, säkra, kasta ut'] }));
_X('ds11', 'pass', { pts: [[50, 8], [50, 56]], seq: [0, 1, 0], st: [_G(50, 3), _G(50, 61)], caps: ['Två målvakter, mål 15 m isär', 'Kasta, sparka eller lobba mot andras mål', 'Rädda och svara'] }, _DS({ name: 'Målvaktskriget', cat: 'def', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Lek och reaktion', ages: '8+', min: 2, max: 4, orig: 'Två mål ca 15 m isär.', org: 'Två målvakter försöker göra mål på varandra.', rules: 'Mål när bollen passerar mållinjen. Öka tempot för att träna reflexer.', points: ['Snabb igångsättning', 'Grundposition innan skottet', 'Våga kasta dig'] }));
/* Irish FA */
_X('if01', 'lek', { n: 8, chasers: 0, zone: [22, 10, 56, 44], st: [_C(30, 18), _C(48, 16), _C(66, 20), _C(36, 34), _C(56, 32), _C(70, 42), _C(32, 46), _C(50, 48), _C(62, 30)], caps: ['Fler koner än spelare', 'Uppgift vid varje kon', 'Toe taps och slaps', 'Till närmaste fria kon'] }, _IF({ name: 'Bollbehärskning vid koner', cat: 'lek', type: 'Teknik och samarbete', min: 8, max: 20, orig: 'Yta ca 18 × 18 m med fler koner än spelare.', org: 'Spelarna står vid var sin kon och gör en teknikuppgift.', rules: 'Ingen kö: flytta till närmaste fria kon med huvudet upp. Toe taps, slaps med utsidan och in–ut. Variant: olika uppgift per konfärg.', points: ['Huvudet upp mellan konerna', 'Lätta fötter', 'Båda fötterna'] }));
_X('if02', 'lek', { n: 8, chasers: 4, chLabel: 'F', zone: [24, 10, 52, 44], caps: ['Par: blå dribblar, gul följer', 'Korta touch nära motståndaren', 'Signal – byt roller', 'Följaren försöker tagga ryggen'] }, _IF({ name: 'Dribbla och följ', cat: 'duel', type: 'Teknik och samarbete', min: 8, max: 20, orig: 'Yta ca 14–18 m, par med en boll.', org: 'Den ena dribblar, den andra följer efter.', rules: 'På signal byter de roller. Variant: följaren får egen boll och försöker tagga dribblarens rygg.', points: ['Korta touch när det är trångt', 'Långa touch när ytan öppnar sig', 'Fint och vändning'] }));
_X('if03', 'ssg', { na: 3, nb: 3, goals: 'one', gk: true, jok: 2, jokPos: [[10, 50], [90, 50]], caps: ['3 mot 3, tränaren matar', 'Snabb penetrering', 'Återvändare släpps in', 'Skott', 'Byt roller'] }, _IF({ name: '3 mot 3 med återvändare', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Spelövning med riktning', min: 7, max: 9, orig: 'Yta ca 23 × 14–18 m med mål och målvakt, en återvändarbox på 4,5 m.', org: 'Tre anfallare mot tre försvarare. Tränaren matar in bollen.', rules: 'Mål görs med skott. Två återvändande försvarare släpps ut efter anfallarnas första respektive tredje touch. Lagen byter roller.', points: ['Penetrera snabbt', 'Driv eller passa – bestäm tidigt', 'Skydda bollen'] }));
_X('if04', 'lek', { n: 8, chasers: 3, chLabel: 'F', zone: [20, 8, 60, 48], caps: ['Frysare och tinare', 'Frusen – stå still', 'En tinare rör vid dig', 'Byt frysare varje minut'] }, _IF({ name: 'Frys och tina', cat: 'lek', type: 'Lek och reaktion', min: 10, max: 20, orig: 'Yta ca 18–27 m.', org: '2–3 frysare, resten tinare.', rules: 'Den som blir frusen står stilla tills en tinare rör vid hen. Frysarna byts varje minut. Variant: frys i olika balansställningar.', points: ['Tyngdpunkten över stödbasen', 'Balans', 'Snabba riktningsbyten'] }));
_X('if05', 'lek', { n: 8, chasers: 2, zone: [24, 10, 52, 44], caps: ['Dribblare runt kanten', 'Korsa hela ytan = 2 p', 'Till sidan bredvid = 1 p', 'Två taggar – byt roll'] }, _IF({ name: 'Korsa rutan', cat: 'duel', type: 'Teknik och samarbete', min: 8, max: 12, orig: 'Yta ca 14–18 m. Åtta dribblare runt kanten, två försvarare inne.', org: 'Dribblarna tar sig igenom ytan.', rules: 'Över hela ytan ger två poäng, till närmaste sida en poäng. Två taggar – byt roll med en försvarare.', points: ['Huvudet upp', 'Ta risker', 'Vänd och byt riktning'] }));
_X('if06', 'relay', { caps: ['Bana med stege, häckar och ringar', 'Sidosteg och höga knän', 'Acceleration och inbromsning', 'Med boll i slutet'] }, _IF({ name: 'Teknisk löpning och agility', cat: 'prev', phase: 'Skadeförebyggande', stage: '', type: 'Skadeförebyggande uppvärmning', min: 2, max: 18, orig: 'Banor med stegar, häckar och ringar, max sex per bana.', org: 'Spelarna går igenom banan i hög fart med vila emellan.', rules: 'Max tio minuter. Variant: avsluta med boll – dribbling, passning, nick eller volley.', points: ['Snabba fotisättningar', 'Armarna med', 'Kontrollerad inbromsning'] }));
_X('if07', 'pass', { pts: [[30, 32], [70, 32]], seq: [0, 1, 0], st: [_Z(26, 22, 10, 20), _Z(64, 22, 10, 20)], caps: ['Par startar på var sin sida', 'Dribbla till änden', 'Vänd 180 grader – in- eller utskär', 'Tillbaka till start'] }, _IF({ name: 'Vändningar: in- och utskär', cat: 'lek', type: 'Teknik och samarbete', min: 2, max: 20, orig: 'Yta ca 18–27 m med vändzon 5 × 5 m.', org: 'Par startar på motsatta sidor och dribblar till änden, vänder och tillbaka.', rules: 'Variant: en försvarare möter i mitten och rollerna byts.', points: ['Haka runt bollen', 'Kroppen som skydd', 'Explodera ut ur vändningen'] }));
_X('if08', 'pass', { pts: [[30, 44], [44, 24], [60, 40], [74, 20], [28, 50]], seq: [0, 1, 2, 3], follow: true, caps: ['Fem koner, två vid start', 'Passa och följ', 'Ta emot på bakre foten', 'Passa på utsidan av konen'] }, _IF({ name: 'Passa och följ – fem koner', cat: 'pass', type: 'Passningsövning', min: 5, max: 10, orig: 'Yta ca 9–14 m, fem koner.', org: 'Två spelare vid startkonen. Passa och följ efter din passning.', rules: 'Ta emot på bakre foten och passa på utsidan av konen. Variant: väggspel före en lång passning.', points: ['Insidan genom mitten av bollen', 'Stadig fotled', 'Positiv rörelse efter passningen'] }));
_X('if09', 'ssg', { na: 5, nb: 5, goals: 'four', caps: ['5 mot 5 med fyra portar', 'Passa genom en port', 'Till en medspelare', 'Rör dig bort från markeringen', 'Poäng'] }, _IF({ name: 'Passning genom portar 5 mot 5', cat: 'poss', type: 'Smålagsspel', min: 10, max: 10, orig: 'Yta ca 27 × 27 m med fyra portar ca 5 m innanför hörnen.', org: 'Fem mot fem utan målvakter.', rules: 'Poäng när laget passar genom en port till en medspelare. Variant: begränsa touch, mindre portar eller portar i en viss ordning.', points: ['Tempo', 'Precision', 'Rör dig bort från din markering'] }));
_X('if10', 'pass', { pts: [[30, 50], [70, 50], [50, 16]], seq: [0, 1, 2, 0], follow: true, st: [_Z(28, 12, 44, 42)], caps: ['Triangel med 5 m sidor', 'Drag back och vänd', 'Cruyff-vändning', 'Nästa sida'] }, _IF({ name: 'Drag back och Cruyff i triangel', cat: 'lek', type: 'Teknik och samarbete', min: 3, max: 12, orig: 'Ruta 10 × 10 m med en triangel på 5 m, max fyra per ruta.', org: 'Spelarna dribblar runt triangeln och vänder vid varje kon.', rules: 'Drag back följs av en Cruyff-vändning och tvärtom. Variant: sidoflick efter drag back.', points: ['Drag back: foten ovanpå, dra bakåt och vänd', 'Cruyff: finta en passning och lyft benet förbi', 'Kroppen som barriär'] }));
_X('if11', 'lek', { n: 9, chasers: 0, zone: [20, 8, 60, 48], caps: ['Tre lag i samma yta', 'Passa bara till eget lag', 'Sedan till ett annat lag', 'Möt försvarare'] }, _IF({ name: 'Passning med tre lag', cat: 'pass', type: 'Passningsövning', min: 9, max: 12, orig: 'Yta ca 20–27 m, tre lag.', org: 'Alla lag har var sin boll och rör sig i samma yta.', rules: 'Passa först bara inom eget lag, sedan till en bestämd annan färg. Variant: ett lag blir försvarare.', points: ['Rörelse in i fria ytor', 'Mottagning mot nästa', 'Tempo'] }));
_X('if12', 'pass', { pts: [[30, 20], [36, 28], [24, 28], [70, 44], [76, 52], [64, 52]], def: [[30, 24]], seq: [0, 1, 2, 3], st: [_Z(18, 12, 24, 22), _Z(58, 12, 24, 22), _Z(18, 38, 24, 22), _Z(58, 38, 24, 22)], caps: ['Fyra rutor, 3 mot 1', 'Korta passningar', 'Lång boll till en annan ruta', 'Spelet flyttar'] }, _IF({ name: 'Fyra rutor – kort och långt', cat: 'poss', type: 'Rondo', min: 9, max: 12, orig: 'Yta ca 20–27 m med fyra rutor och försvarare i mitten.', org: '3 mot 1 i en ruta.', rules: 'Efter ett antal korta passningar slås en lång boll till en annan ruta. Vinner försvararen bollen går den till en fri ruta. Variant: 3 mot 2.', points: ['Timing i den långa bollen', 'Rörelse mot nästa ruta', 'Tempo'] }));
_X('if13', 'lek', { n: 10, chasers: 0, zone: [20, 8, 60, 48], caps: ['Rör er fritt', 'Tränaren ropar en siffra och en kroppsdel', 'Bilda grupper', 'Bäst grupp får poäng'] }, _IF({ name: 'Kroppsdelsgrupper', cat: 'lek', type: 'Lek och reaktion', min: 10, max: 20, orig: 'Yta ca 18–27 m.', org: 'Spelarna rör sig fritt.', rules: 'Tränaren ropar till exempel "tre – två fötter och en hand", och spelarna bildar grupper med rätt antal kroppsdelar i marken.', points: ['Balans', 'Samarbete', 'Snabb reaktion'] }));
_X('if14', 'lek', { n: 8, chasers: 0, zone: [22, 10, 56, 44], st: [_C(40, 32), _C(50, 32), _C(60, 32), _C(26, 14), _C(74, 50)], caps: ['Dribbla genom konerna', 'Fint vid varje kon: fejk och ta', 'Sax eller flip flap', 'Diagonalt till hörnet'] }, _IF({ name: 'Finter vid koner', cat: 'duel', type: 'Teknik och samarbete', min: 4, max: 12, orig: 'Koner i mitten och på sidorna med 1 m mellan.', org: 'Dribbla genom konerna och gör en fint vid varje.', rules: 'Fejk och ta, sax och ta, flip flap och step over. Variant: två spelare möts diagonalt och fintar varandra.', points: ['Sälj finten med kroppen', 'Explodera åt andra hållet', 'Båda fötterna'] }));
_X('if15', 'pass', { pts: [[30, 26], [70, 26], [50, 34]], seq: [0, 2, 1, 2], shot: [48, 3], st: [_G(50, 3)], caps: ['Hörnspelare med bollar', 'Mittspelaren tar emot', 'Vänd eller med ryggen mot mål', 'Skott från 18 m'] }, _IF({ name: 'Skott efter mottagning', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', min: 5, max: 8, orig: 'Yta ca 18 × 18 m, fem spelare och målvakt.', org: 'Hörnspelarna har tre bollar var och spelar in till en central spelare.', rules: 'Den centrala spelaren tar emot två bollar framåtvänd och två med ryggen mot mål och skjuter. Variant: lägg till en försvarare.', points: ['Högt tempo', 'Mottagningen ställer upp skottet', 'Avsluta snabbt'] }));
_X('if16', 'ssg', { na: 6, nb: 6, gk: true, jok: 2, jokPos: [[42, 6], [58, 58]], caps: ['6 mot 6 + målspelare', 'Spela till målspelaren', 'Läggning för skott', 'Skytten byter med målspelaren', 'Mål'] }, _IF({ name: 'Målspelaren lägger upp', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Smålagsspel', min: 12, max: 14, orig: 'Yta ca 27–30 × 37–46 m, två mål och målvakter.', org: 'Varje lag har en målspelare vid motståndarnas mål.', rules: 'Målspelaren lägger ut bollen för skott, och skytten byter plats med målspelaren. Variant: begränsa touch eller sätt en tidsgräns.', points: ['Tempo', 'Precision i passningen till målspelaren', 'Löp in för läggningen'] }));
_X('if17', 'cross', { caps: ['Tre stationer utanför straffområdet', 'A dribblar och skjuter', 'B passar ut i kanalen', 'C löper in för inlägget', 'Rotera'] }, _IF({ name: 'Skott och inlägg i stationer', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', min: 6, max: 15, orig: 'Yta ca 37 × 27–30 m, tre stationer och två kanaler.', org: 'A dribblar och skjuter, B passar ut i kanalen, C löper in mot inlägget.', rules: 'Rotera A till B till C. Variant: lägg till försvarare.', points: ['Timing i löpningen', 'Förskjutna löpningar', 'Avslut på målet'] }));
_X('if18', 'ssg', { na: 6, nb: 6, gk: true, st: [_L(18, 3, 18, 61), _L(82, 3, 82, 61)], caps: ['Kanaler på kanterna', 'Bred uppspelning först', 'Inlägg från kanalen', 'Inlägg = 2 poäng', 'Mål'] }, _IF({ name: 'Kanaler och inlägg', cat: 'fin', stage: 'Komma till avslut och göra mål', type: 'Spelövning med riktning', min: 12, max: 14, orig: 'Yta ca 37 × 46 m: mittyta 27 × 46 m och kanaler på 4,5 m.', org: 'Två spelare per lag i kanalerna. Rotera varannan minut.', rules: 'Målchans först efter bred uppspelning. Mål efter inlägg ger två poäng. Variant: försvarare får gå in i kanalen.', points: ['Tempo i spelvändningen', 'Förskjutna löpningar in i boxen', 'Kvalitet i inlägget'] }));

/* ---------- Webbsidor: GitHub (CC BY-SA), Football Australia och urval från övningssajter (v15) ---------- */
SOURCES.gh = { org: 'Mark Caron – soccer-drills (GitHub, licens CC BY-SA 4.0)', title: 'Öppna övningar, bearbetade och översatta', url: 'https://github.com/markcaron/soccer-drills' };
SOURCES.ffa = { org: 'Football Australia', title: 'Grassroots session plans 1–20', url: 'https://footballaustralia.com.au/coaching-resources' };
SOURCES.sxp = { org: 'SoccerXpert', title: 'Drills', url: 'https://soccerxpert.com/drills/' };
SOURCES.ysa = { org: 'Youth Soccer Answers', title: 'Drills', url: 'https://youthsocceranswers.com/drills' };
SOURCES.sbl = { org: 'Soccer Blade', title: 'Soccer drills', url: 'https://soccerblade.com/soccer-drills/' };
SOURCES.ssd = { org: 'Star Soccer Drills', title: 'Soccer drills', url: 'https://www.starsoccerdrills.com/soccer-drills' };
SOURCES.smg = { org: 'Sports Mom Survival Guide', title: 'Soccer coaching drills', url: 'https://www.sportsmomsurvivalguide.com/soccer-coaching-drills/' };
SOURCES.fbb = { org: 'fussballbasis.de', title: 'Training', url: 'https://fussballbasis.de/training' };
const _WB = (src, o) => Object.assign({ style: 'web', src, phase: 'Anfall', stage: 'Speluppbyggnad' }, o);
const AVS = 'Komma till avslut och göra mål';
/* GitHub – CC BY-SA 4.0 */
_X('gh01', 'relay', { caps: ['Lag i kanaler, 40–50 m', 'Löpning fram och tillbaka', 'Nästa i laget startar', 'Ny variant: baklänges, dribbling, mountain climbers'] }, _WB('gh', { name: 'Konditionsstafetter', cat: 'lek', type: 'Lek och stafett', ages: '7+', min: 6, max: 24, orig: 'Rektangel 25–30 × 40–50 m, lag om tre i varsin kanal.', org: 'Lagen tävlar i stafett fram och tillbaka.', rules: 'Börja med vanlig löpning, gå sedan till baklänges, dribbling, insidan bara, sidledsrullning och mountain climbers. Räkna poäng eller låt varje lopp vara en egen vinst.', points: ['Gör konditionen rolig', 'Rak rygg i mountain climbers', 'Kontroll på bollen i fart'] }));
_X('gh02', 'ssg', { na: 4, nb: 4, gk: true, st: [_L(15, 32, 85, 32)], caps: ['Tre försvarare mot en anfallare i varje zon', 'Ingen får byta zon', 'Spela fram till anfallaren', 'Läggning tillbaka för skott', 'Mål'] }, _WB('gh', { name: 'Finishing Wars', cat: 'fin', stage: AVS, type: 'Smålagsspel', ages: '12+', level: 'B', min: 8, max: 10, orig: 'Yta 25–30 × 30 m, två mål mot varandra och en mittlinje.', org: 'Lag om 4–5: tre i försvarszonen och en (eller två) anfallare i anfallszonen. Två målvakter.', rules: 'Ingen spelare får korsa mittlinjen. Mål med läggningar och kombinationer ger mest poäng. Med ett tredje lag spelar man till 5–6 mål och roterar.', points: ['Läggning till skott från kanten av boxen', 'Kommunikation mellan zonerna', 'Snabb omställning efter räddning'] }));
_X('gh03', 'pass', { pts: [[30, 14], [70, 14], [30, 32], [70, 32], [30, 50], [70, 50]], seq: [0, 2, 0, 4, 2], follow: true, st: [_Z(20, 8, 60, 48)], caps: ['Två speglade halvor A–B–C och D–E–F', 'Diagonal passning till löparen', 'Väggspel tillbaka', 'Överlappande löpning', 'Ett touch vidare'] }, _WB('gh', { name: 'Passningscirkeln från NC Courage', cat: 'pass', type: 'Passningsövning', ages: '12+', level: 'B', min: 8, max: 10, orig: 'Ruta 22 × 15 m med åtta koner, två bollar.', org: 'Två speglade halvor. Löparen startar mot mittkonen, får en diagonal passning, spelar vägg och överlappar.', rules: 'Ett touch där det går. Följ din passning. Kör i tio minuter, gärna med paus halvvägs. Ursprungligen NWSL-lagets uppvärmning före match.', points: ['Ett touch i väggspelet', 'Tajma överlappningen', 'Prata – ropa på bollen'] }));
_X('gh04', 'lek', { n: 8, chasers: 0, zone: [26, 12, 48, 40], st: [_C(20, 14), _C(50, 6), _C(80, 14), _C(20, 50), _C(50, 58), _C(80, 50)], caps: ['Halva laget inne med boll, halva runt kanten', 'Passa till en ledig ytterspelare', 'Ta emot tillbaka och vänd', 'Hitta nästa'] }, _WB('gh', { name: 'Passnings- och kommunikationsrutan', cat: 'pass', type: 'Passningsövning', ages: '6+', min: 8, max: 20, orig: 'Ruta 10 × 10 m (8 spelare) upp till 15–20 m för fler.', org: 'Hälften inne med var sin boll, hälften utspridda runt rutan.', rules: 'Passa till en ledig ytterspelare, få tillbaka, vänd och hitta nästa. Byt roller var tredje minut. Variant: dribbla genom en mindre innerruta före passningen, gärna med en fint.', points: ['Ögonkontakt och namn', 'Vänd mot fri yta', 'Huvudet upp i trängseln'] }));
_X('gh05', 'pass', { pts: [[70, 46], [50, 16], [30, 46], [74, 52]], seq: [0, 1, 2, 0], follow: true, st: [_C(70, 46), _C(50, 16), _C(30, 46)], caps: ['Triangel 15 m, kö vid A', 'Passa utanför konen till B', 'B tar emot, vänder och spelar till C', 'Följ din passning'] }, _WB('gh', { name: 'Passningstriangeln', cat: 'pass', type: 'Passningsövning', ages: '11+', min: 4, max: 16, orig: 'Triangel med 15 m sidor, 4–5 spelare per triangel.', org: 'Konerna är försvarare – passa på utsidan av dem. Moturs i fem minuter, sedan medurs.', rules: 'Progression: väggspel på vägen – B spelar tillbaka direkt till A som är på väg.', points: ['Öppen kropp', 'Mottagning bort från konen', 'Passa till rätt fot'] }));
_X('gh06', 'shoot', { caps: ['Två lag i varsitt led', 'Bollen rullas mot straffområdet', 'Långskott på ett touch (power)', 'Ny boll – avslut i boxen (finesse)', 'Poäng'] }, _WB('gh', { name: 'Power och finess', cat: 'fin', stage: AVS, type: 'Avslutsövning', ages: '9+', min: 8, max: 18, orig: 'Två koner 25–30 m från mål (15–20 m för yngre), målvakt.', org: 'Två lag i led. Tränaren rullar bollen med fart mot straffområdet.', rules: 'Spelaren tar ett långskott på ett touch och sedan ett avslut i boxen på ett touch. Laget med flest mål vinner. Rotera målvakter efter varje match.', points: ['Ett touch – rätt teknik för rätt avstånd', 'Kraft med vristen, precision med insidan', 'Följ upp returer'] }));
_X('gh07', 'ssg', { na: 5, nb: 5, goals: 'none', st: [_L(15, 32, 85, 32)], caps: ['Två lag i varsin halva', 'Tränaren spelar till en spelare', 'Motståndarna skickar in två pressare', 'Bollvinst – byt till egen halva', 'Rollerna byts'] }, _WB('gh', { name: 'Rondolagen', cat: 'poss', type: 'Rondo', ages: '10+', min: 10, max: 18, orig: 'Yta 20 × 30 m delad i två halvor.', org: 'Två lag om 5–6 i var sin halva.', rules: 'Laget utan boll skickar in två pressare. När de vinner bollen ska den snabbt spelas till de egna i andra halvan, och då skickar det andra laget in två. Variant: neutral zon på 5 m i mitten.', points: ['Trianglar och avstånd', 'Spelvändning efter bollvinst', 'Kommunikation: vem går in?'] }));
_X('gh08', 'pass', { pts: [[50, 26], [14, 10], [86, 10], [20, 40], [80, 40]], seq: [1, 0, 2, 0, 3, 0], shot: [48, 3], st: [_G(50, 3), _Z(45, 22, 10, 8)], caps: ['Skytt i en ruta 5 × 5 m', 'Passning från kon 1', 'Vänd och skjut snabbt', 'Passning från kon 2', 'Vänd och skjut', 'Nästa kon'] }, _WB('gh', { name: 'Stjärnskottet', cat: 'fin', stage: AVS, type: 'Avslutsövning', ages: '9+', min: 7, max: 12, orig: 'Skottruta 5 × 5 m vid straffområdets överkant och fem koner i en stjärna runt den.', org: 'En skytt i rutan, spelare vid de fem stjärnkonerna.', rules: 'Passningarna kommer i tur och ordning från kon 1 till 5. Skytten tar emot, vänder och skjuter så snabbt som möjligt. Byt skytt efter ett varv.', points: ['Titta över axeln före mottagning', 'Vänd med första touchen', 'Snabbt skott – snabbt tillbaka'] }));
_X('gh09', 'ssg', { na: 6, nb: 0, goals: 'one', gk: false, jok: 1, jokPos: [[50, 60]], st: [_Z(38, 3, 24, 8)], caps: ['Lag om två eller tre – alla mot alla', 'Tränaren: "Boll in!"', 'Dribbla, passa, skjut', 'Ingen skjuter inne i målområdet', 'Mål – laget går vidare'] }, _WB('gh', { name: 'World Cuppies – alla mot alla', cat: 'fin', stage: AVS, type: 'Lek och reaktion', ages: '7+', min: 7, max: 18, orig: 'Halvplan med ett mål, målvakt och en båge på ca 6 m där man inte får skjuta.', org: 'Lag om två eller tre, varje lag är ett land.', rules: 'Tränaren kastar in en boll. Lag som gör mål går vidare, laget som inte gjort mål åker ut. Med två bollar blir det snabbare.', points: ['Passa och rör dig', 'Hitta ytor utan boll', 'Avsluta snabbt'] }));
/* Football Australia */
const _FF = o => _WB('ffa', Object.assign({ ages: '7+' }, o));
_X('ff01', 'lek', { n: 8, chasers: 4, chLabel: 'R', zone: [22, 10, 56, 44], caps: ['Hälften rånare, hälften dribblare', 'Signal – rånarna tar en boll', 'Vunnen boll = ny dribblare', 'Den med boll vid "Tid!" vinner'] }, _FF({ name: 'Rånare och dribblare', cat: 'lek', type: 'Lek med boll', min: 6, max: 20, orig: 'Avgränsad yta.', org: 'Rånarna börjar utan boll, dribblarna sprider ut sig med var sin boll.', rules: 'På signal försöker rånarna vinna en boll. Den som vinner blir dribblare och den som tappade blir rånare. Den som har boll när tränaren ropar "Tid!" vinner.', points: ['Huvudet upp', 'Bollen centralt mot kroppen', 'Håll bollen utom räckhåll'] }));
_X('ff02', 'ssg', { na: 4, nb: 4, goals: 'four', caps: ['Fyra mål, två lag', 'Mål i vilket mål som helst', 'Aldrig samma mål två gånger i rad', 'Nya vägar', 'Mål'] }, _FF({ name: 'Mål överallt', cat: 'fin', stage: AVS, type: 'Smålagsspel', min: 4, max: 12, orig: 'Yta med fyra mål.', org: 'Börja utan motståndare och lägg sedan till en eller två försvarare.', rules: 'Gör så många mål som möjligt, men inte i samma mål två gånger i rad. Variant: varannan har boll, de andra försöker vinna en.', points: ['Balans före skott', 'Huvud och tyngd över bollen', 'Hitta det lediga målet'] }));
_X('ff03', 'duel', { to: 'two', extraA: true, caps: ['Två lag med nummer på var sin sida', 'Tränaren spelar in och ropar ett nummer', 'Spelarna med numret går in', 'Avslut – efter 20 sekunder "Byt!"'] }, _FF({ name: 'Nummerspelet', cat: 'fin', stage: AVS, type: 'Lek och reaktion', min: 6, max: 20, orig: 'Två lag med nummer på motsatta sidor.', org: 'Tränaren sparkar in bollen och ropar ett nummer.', rules: 'Spelarna med det numret går in och försöker göra mål. De andra står på linjen och kan spela tillbaka bollen. Efter 20 sekunder utan mål ropar tränaren "Byt!". Variant: ropa två eller tre nummer.', points: ['Reagera direkt', 'Använd linjespelarna', 'Avsluta snabbt'] }));
_X('ff04', 'ssg', { na: 2, nb: 2, goals: 'big', gk: false, caps: ['2 mot 2, en försvarare är målvakt', 'Målvakten blir utespelare med boll', 'Start med dribbling eller passning', 'Motståndarna 3 m bort', 'Mål'] }, _FF({ name: '2 mot 2 med rörlig målvakt', cat: 'fin', stage: AVS, type: 'Smålagsspel', min: 4, max: 12, orig: 'Två mål, 2 mot 2.', org: 'En av försvararna är målvakt och blir utespelare när laget har bollen.', rules: 'Spelet startas med dribbling eller passning och motståndarna håller 3 m avstånd. Extrapoäng för mål med olika kroppsdelar.', points: ['Balans i skottet', 'Snabb växling målvakt–utespelare', 'Avsluta tidigt'] }));
_X('ff05', 'lek', { n: 8, chasers: 2, chLabel: 'I', zone: [22, 10, 56, 44], st: [_L(22, 22, 78, 22), _L(22, 42, 78, 42)], caps: ['Astronauter passar över zonen', 'Rymdmonstren rör sig i mittzonen', 'Lyckad passning = poäng', 'Uppsnappad = poäng för monstret'] }, _FF({ name: 'Space Invaders', cat: 'pass', type: 'Passningsövning', min: 6, max: 20, orig: 'En mittzon och två linjer, par med en boll.', org: 'Paren står på var sin sida om mittzonen. Ett par är rymdmonster i zonen.', rules: 'Astronauterna får en poäng per lyckad passning, monstren en poäng per uppsnappning. Rotera efter en tidsperiod. Variant: passa till vem som helst på andra sidan.', points: ['Skanna innan mottagning', 'Första touch ut i ytan', 'Hitta luckan'] }));
_X('ff06', 'lek', { n: 8, chasers: 2, zone: [22, 10, 56, 44], st: [_C(32, 18), _C(35, 18), _C(62, 22), _C(65, 22), _C(40, 42), _C(43, 42), _C(66, 44), _C(69, 44)], caps: ['Par passar till varandra', 'Spring med bollen genom en fri port', 'Försvarare nollställer räkningen', 'Poäng per port'] }, _FF({ name: 'Portmål i par', cat: 'pass', type: 'Passningsövning', min: 6, max: 20, orig: 'Portar ca 1 m breda, par med en boll och två försvarare.', org: 'Paren passar och driver sedan genom en fri port.', rules: 'En poäng per port på 30 sekunder. Försvararna behöver bara röra bollen för att nollställa räkningen, men får inte ta samma par två gånger i rad.', points: ['Skanna', 'Första touch bort från press', 'Svagare foten'] }));
_X('ff07', 'lek', { n: 8, chasers: 0, zone: [22, 10, 56, 44], caps: ['Alla har en svans', 'Par: skydda din svans', 'Ta motståndarens', 'Vinnaren flyttar åt vänster'] }, _FF({ name: 'Svansduellen 1 mot 1', cat: 'duel', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Duell (1 mot 1, 2 mot 2)', min: 4, max: 20, orig: 'Par, alla med en väst instoppad som svans.', org: 'Den med boll skyddar sin svans, partnern försöker ta den.', rules: 'Vinnaren flyttar till nästa par åt vänster, förloraren åt höger. Börja utan boll.', points: ['Sidställd kropp', 'Tackla med bakre foten', 'Få anfallaren att visa bollen'] }));
_X('ff08', 'lek', { n: 7, chasers: 1, chLabel: 'T', zone: [22, 10, 56, 44], st: [_L(22, 10, 78, 10), _L(22, 54, 78, 54)], caps: ['Alla startar på sidlinjen med boll', 'Spring över trollbron', 'Trollet tar en boll', 'Byt plats med trollet'] }, _FF({ name: 'Trollbron', cat: 'duel', phase: 'Försvar', stage: 'Återerövring', type: 'Lek och reaktion', min: 6, max: 20, orig: 'Yta mellan två linjer, ett troll i mitten.', org: 'Alla tar sig över planen med boll på signal.', rules: 'Den som tappar bollen byter plats med trollet. Svårare: fler troll eller mindre yta.', points: ['Trollet: bromsa och vänta', 'Styr åt sidan', 'Anfallarna: fart förbi'] }));
_X('ff09', 'duel', { to: 'two', caps: ['Orange dribblar in', 'Blå kommer in – 1 mot 1', 'Finter: axeltapp, stopp-start, step over', 'Mål i blås lilla mål'] }, _FF({ name: '1 mot 1 från två håll', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', min: 6, max: 16, orig: 'Små planer med småmål, grupper om 3–4 i två färger.', org: 'Grupperna startar på motsatta sidor.', rules: 'Kommer anfallaren förbi gör hen mål i småmålet vid motståndarnas grupp. Vinner försvararen gör hen mål åt andra hållet. Fler planer vid fler än tolv spelare.', points: ['Korta touch framåt', 'Se ytan och gå in i den snabbt', 'Fint för att rubba motståndaren'] }));
_X('ff10', 'ssg', { na: 4, nb: 4, goals: 'four', st: [_Z(18, 6, 12, 10), _Z(70, 6, 12, 10)], caps: ['Fyra mål: två stora, två små', 'I målzonen: fritt skott på andra touchen', 'Inget försvar i zonen', 'Måste göras på första touchen', 'Mål'] }, _FF({ name: 'Målzonsspelet', cat: 'fin', stage: AVS, type: 'Smålagsspel', ages: '9+', min: 6, max: 12, orig: 'Fyra mål: två fullstora och två små, med en målzon.', org: 'Två jämna lag.', rules: 'Kommer man in i målzonen får man ett fritt skott, men det måste tas med första touchen därinne. När ett lag gjort mål i de stora målen skjuter det i de små.', points: ['Touch ut i ytan för utrymme', 'Stödfoten bredvid bollen', 'Nära mål: placera med insidan'] }));
_X('ff11', 'pass', { pts: [[40, 50], [56, 34], [44, 22]], seq: [0, 1, 2], shot: [50, 3], follow: true, st: [_G(50, 3)], caps: ['A passar till B och springer', 'B spelar in i ytan A springer mot', 'A tar emot och skjuter'] }, _FF({ name: 'Passa och spring till avslut', cat: 'fin', stage: AVS, type: 'Avslutsövning', ages: '9+', min: 4, max: 12, orig: 'Två grupper vid ett mål, en eller två målvakter.', org: 'A passar till B och springer mot mål. B spelar in i ytan.', rules: 'Variant 2: B passar till A som driver mot mål och avslutar. Byt roller varje gång. Bara svagare foten för svårare.', points: ['Första touchen i rätt riktning', 'Stödfoten bredvid bollen', 'Titta på bollen när du slår'] }));
_X('ff12', 'ssg', { na: 4, nb: 4, goals: 'small', st: [_Z(18, 22, 8, 8), _Z(74, 22, 8, 8), _Z(46, 40, 8, 8)], caps: ['Fredade zoner där ingen får tackla', 'Ta emot i zonen', 'Första touchen ut ur zonen', '= poäng', 'Sedan anfall mot målen'] }, _FF({ name: 'Ta emot i fredad zon', cat: 'pass', type: 'Smålagsspel', min: 4, max: 12, orig: 'Liten yta med små triangelzoner och småmål.', org: 'Två lag. I zonerna får ingen tacklas.', rules: 'Poäng när man tar emot i en zon och tar första touchen ut ur den utan att tappa bollen. Efter det kan laget anfalla målen för en extra poäng.', points: ['Ta emot med insidan', 'Första touchen ut ur zonen', 'Var nära bollhållaren'] }));
_X('ff13', 'lek', { n: 8, chasers: 0, zone: [22, 10, 56, 44], st: [_Z(44, 26, 12, 12)], caps: ['Hälften inne med boll, hälften ute', 'Passa ut och byt plats', 'Ta emot och dribbla genom mittrutan', 'Hitta nästa'] }, _FF({ name: 'Genom mittrutan', cat: 'pass', type: 'Passningsövning', min: 6, max: 20, orig: 'Yta med en liten kvadrat i mitten.', org: 'Innespelarna passar till en ytterspelare och byter plats.', rules: 'Ytterspelaren tar emot, för bollen genom mittkvadraten (in på en sida, ut på en annan) och hittar nästa. Tävling: flest passningar på en minut. Lägg till en försvarare för press.', points: ['Insida och utsida', 'Första touchen i den riktning du vill', 'Båda fötterna'] }));
_X('ff14', 'ssg', { na: 3, nb: 3, goals: 'small', st: [_C(30, 6), _C(50, 6), _C(70, 6)], caps: ['Ena laget: slå ner bollarna från konerna', 'Andra laget: mål i det centrala målet', 'Insidan', 'Alla bollar nere', 'Byt uppgift'] }, _FF({ name: 'Skjut ner bollarna', cat: 'pass', type: 'Smålagsspel', min: 4, max: 8, orig: 'Delad yta. Bollar på koner i ena änden, ett litet mål i den andra.', org: '2 mot 2 eller 3 mot 3.', rules: 'Ena laget försöker slå ner bollarna från konerna, det andra försöker göra mål i det lilla målet. När alla bollar är nere byter lagen sida och uppgift.', points: ['Passa med insidan', 'Stödfoten pekar mot målet', 'Båda fötterna'] }));
_X('ff15', 'pass', { pts: [[30, 54], [40, 40], [54, 26], [66, 14]], seq: [0, 1, 2, 3], st: [_G(30, 61), _G(66, 3)], caps: ['Bollar i mål A', 'Pass 1 till 2', 'Vidare till 3 och 4', 'In i mål B'] }, _FF({ name: 'Flytta bollarna – passningsstafett', cat: 'pass', type: 'Lek och stafett', min: 8, max: 16, orig: 'Delad yta med mål A och B, ca fyra per lag på stationer.', org: 'Spelare 1 tar en boll och passar via 2 och 3 till 4 som skickar den i mål B.', rules: 'Laget som först flyttat alla bollar från A till B vinner. Svårare: följ din passning, och byt håll för andra foten.', points: ['Insidan', 'Första touch mot nästa spelare', 'Båda fötterna'] }));
_X('ff16', 'ssg', { na: 4, nb: 4, gk: true, jok: 2, st: [_C(20, 20), _C(20, 26), _C(80, 20), _C(80, 26)], caps: ['Fyra passningar först', 'Dribbla genom en sidoport', '1 mot 1 mot målvakten', 'Försvaret vinner: öppet mål', 'Mål'] }, _FF({ name: 'Genom sidoporten till 1 mot 1', cat: 'fin', stage: AVS, type: 'Spelövning med riktning', ages: '9+', min: 8, max: 14, orig: 'Spelzon, en frizon vid målvakten, sidoportar och ett öppet mål.', org: 'Två lag, två neutrala och en målvakt.', rules: 'Efter fyra passningar får anfallet dribbla genom en sidoport och avsluta 1 mot 1 mot målvakten. Vinner försvaret bollen avslutar det i det öppna målet. Mål på första touchen ger fler poäng.', points: ['Positiv första touch mot mål', 'Se målvaktens position', 'Huvud och tyngd över bollen'] }));
_X('ff17', 'pass', { pts: [[30, 44], [54, 32], [44, 52]], seq: [0, 1, 2], shot: [48, 3], st: [_G(50, 3)], caps: ['A passar till C', 'B överlappar runt C', 'C lägger av – avslut'] }, _FF({ name: 'Överlapp och avslut', cat: 'fin', stage: AVS, type: 'Avslutsövning', ages: '9+', min: 6, max: 12, orig: 'Två grupper och en målvakt per sida.', org: 'A passar till C medan B överlappar runt C.', rules: 'C lägger av till B som tar ett touch in i ytan och skjuter, eller skjuter direkt. Rotera A till C till B.', points: ['Tajma överlappningen', 'Läggning i löpriktningen', 'Titta på målvakten'] }));
_X('ff18', 'ssg', { na: 6, nb: 6, goals: 'big', gk: true, st: [_L(15, 22, 85, 22), _L(15, 42, 85, 42)], caps: ['Varje spelare i sin tredjedel', 'Upp och ner i zonen', '1 mot 1 i zonen', 'Förbi – skott', 'Byte av zon = byt plats'] }, _FF({ name: '1 mot 1 i tredjedelar', cat: 'duel', type: 'Smålagsspel', ages: '9+', min: 8, max: 12, orig: 'Stor plan delad i tre zoner på längden.', org: 'Varje spelare har en tredjedel och rör sig upp och ner i den.', rules: 'Variant: man får byta zon men måste då byta plats med den som står i zonen.', points: ['Våga ta en risk', 'Lura med en fint', 'Förbi – skjut'] }));
_X('ff19', 'ssg', { na: 6, nb: 6, gk: true, st: [_L(15, 32, 85, 32)], caps: ['Fyra i försvarshalvan, två i anfallshalvan', 'Ingen lämnar sin halva', 'Spela fram till anfallarna', 'Skott – följ upp returer', 'Mål på första touchen = extra'] }, _FF({ name: 'Två anfallare följer upp', cat: 'fin', stage: AVS, type: 'Smålagsspel', ages: '9+', min: 10, max: 14, orig: 'Två lag om sex.', org: 'Fyra spelare i försvarshalvan och två i anfallshalvan.', rules: 'Spelarna får inte lämna sin halva. Mål på första touchen ger fler poäng. Övning: två anfallare mot en försvarare och målvakt, byt efter fem minuter.', points: ['Öppna höfter i mottagningen', 'Följ upp returerna', 'Variera skottekniken'] }));
_X('ff20', 'ssg', { na: 3, nb: 3, goals: 'small', caps: ['Tränaren spelar in, tre per lag', 'Pressa tidigt', 'Alla måste vara på anfallshalvan', 'Annars räknas inte målet', 'Mål'] }, _FF({ name: 'Tidig press – alla med fram', cat: 'press', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Smålagsspel', ages: '8+', min: 6, max: 12, orig: 'Små planer med småmål.', org: 'Lagen på var sin sida, tre spelare per lag kliver fram.', rules: 'Mål räknas bara om alla i laget är på anfallshalvan. Variant: efter varje mål kommer två nya spelare in tills alla är på planen.', points: ['Pressa tidigt så att de inte kommer in på er halva', 'Sakta ner nära bollen', 'Kontra snabbt efter bollvinst'] }));
/* SoccerXpert */
const _SX = o => _WB('sxp', Object.assign({ ages: '10+' }, o));
_X('sx01', 'rondo', { out: 8, inn: 3, size: 32, caps: ['10 mot 3 i en cirkel', 'Tre försvarare går in som en enhet', 'Press, täckning, balans', 'Använd mittspelarna', 'Snabba passningar', 'Bollvinst – tre nya går in'] }, _SX({ name: 'Cirkelrondo 10 mot 3 – press, täckning, balans', cat: 'press', phase: 'Försvar', stage: 'Återerövring', type: 'Rondo', ages: '12+', level: 'B', min: 13, max: 20, orig: 'Cirkel ca 18 × 18 m. Åtta ytterspelare, två i mitten och tre försvarare.', org: 'Anfallarna håller bollen mot tre försvarare.', rules: 'När försvararna vinner bollen går tre nya in.', points: ['En pressar, en täcker, en balanserar', 'Anfallarna: ren första touch', 'Bryt pressen via mittspelarna'] }));
_X('sx02', 'ssg', { na: 6, nb: 4, goals: 'four', caps: ['6 mot 4 med fyra minimål', 'Håll bollen', 'Försvararna vinner', 'Avslut i ett minimål', 'Reagera direkt'] }, _SX({ name: 'Omställningsrondo 6 mot 4 med fyra minimål', cat: 'press', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Rondo', min: 10, max: 10, orig: 'Yta ca 18 × 32 m med ett minimål i varje hörn.', org: 'Sex anfallare håller bollen mot fyra försvarare.', rules: 'Anfallarna gör poäng på passningar i följd. Vinner försvararna bollen får de göra mål i valfritt minimål.', points: ['Sprid ut er och ta emot i rörelse', 'Reagera direkt vid bollförlust', 'Försvararna pressar tillsammans'] }));
_X('sx03', 'rondo', { out: 4, inn: 2, size: 18, caps: ['4 mot 2 i en smal ruta', 'Bara till vänster eller höger', 'Ingen passning rakt över', 'Ta emot på bakre foten', 'Fortsätt', 'Parpress'] }, _SX({ name: 'Bakre fotens rondo – vänster eller höger', cat: 'poss', type: 'Rondo', min: 5, max: 8, orig: 'Ruta ca 7 × 11 m (4 mot 2) eller 5 × 7 m (4 mot 1).', org: 'Fyra anfallare mot två (eller en) försvarare.', rules: 'Ingen passning rakt över rutan – bollen går till spelaren till vänster eller höger. Variant: 6 mot 2 i en större ruta.', points: ['Öppna kroppen tidigt', 'Ta emot på bakre foten, touch tvärs över kroppen', 'Skanna innan bollen kommer'] }));
_X('sx04', 'ssg', { na: 5, nb: 4, gk: true, goals: 'big', jok: 1, jokPos: [[50, 32]], caps: ['5 mot 4 mot stort mål', 'Bryt en kompakt linje', 'Avslut', 'Försvararna vinner bollen', 'Kontring mot två minimål'] }, _SX({ name: '5 mot 4 – stort mål mot två minimål', cat: 'fin', stage: AVS, type: 'Spelövning med riktning', ages: '12+', level: 'B', min: 10, max: 12, orig: 'Yta ca 40 × 37 m, ett stort mål med målvakt och två minimål.', org: 'Fem anfallare plus en neutral mot fyra försvarare.', rules: 'Anfallarna gör mål i det stora målet. Vinner försvararna bollen kontrar de snabbt mot minimålen eller spelar till den neutrala.', points: ['Bryt en kompakt linje', 'Försvar: kompakt i mitten, skydda straffområdet', 'Snabb kontring'] }));
_X('sx05', 'ssg', { na: 6, nb: 6, goals: 'none', st: [_C(24, 6), _C(37, 6), _C(50, 6), _C(63, 6), _C(76, 6), _C(24, 58), _C(37, 58), _C(50, 58), _C(63, 58), _C(76, 58)], caps: ['Två slott med fem käppar', 'Två bollar samtidigt', 'Välta motståndarnas käppar', 'Ta käppen till ditt slott', 'Vacker kaos'] }, _SX({ name: 'Slottsspelet', cat: 'spel', type: 'Smålagsspel', ages: '6+', min: 10, max: 14, orig: 'Yta ca 32 × 46 m, fem käppar på varje lags bakre linje.', org: 'Två lag, två bollar i spel samtidigt.', rules: 'Lagen försöker välta motståndarnas käppar. En vält käpp förs till det egna slottet och blir lagets egen. Ändra ytan och antalet bollar.', points: ['Huvudet upp', 'Välj rätt passning i stället för att slå hårt', 'Snabba växlingar mellan anfall och försvar'] }));
_X('sx06', 'lek', { n: 8, chasers: 0, zone: [26, 12, 48, 40], caps: ['Par: en står över bollen', 'Skydda stenen med kroppen', 'Den andra försöker komma åt', 'Inga händer'] }, _SX({ name: 'Skydda stenen – 1 mot 1', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', ages: '6+', min: 2, max: 20, orig: 'Ruta ca 14 × 18 m, par.', org: 'En spelare står över bollen och skyddar den, den andra försöker komma åt den.', rules: 'Inga händer. Byt roller efter 20–30 sekunder.', points: ['Kroppen mellan motståndaren och bollen', 'Låg tyngdpunkt, breda fötter', 'Känn motståndaren med ryggen'] }));
_X('sx07', 'pass', { pts: [[30, 24], [42, 36], [70, 24], [62, 40]], def: [[36, 30]], seq: [0, 1, 0, 3], st: [_Z(22, 16, 26, 28), _Z(54, 16, 26, 28)], caps: ['2 mot 1 i första rutan', 'En spelare i andra rutan', 'Bollvinst – spela till den egna i andra rutan', 'Utpassning med max två touch'] }, _SX({ name: '2 mot 1 i två rutor', cat: 'poss', type: 'Rondo', ages: '9+', min: 6, max: 6, orig: 'Två rutor ca 7 × 11 m.', org: 'Två anfallare mot en försvarare i första rutan, en spelare i den andra.', rules: 'Vinner försvararen bollen spelar hen till sin lagkamrat i andra rutan. Anfallarna får använda spelaren i andra rutan som utpassning, men hen har max två touch.', points: ['Snabb första touch', 'Konstant rörelse för stöd', 'Lugn under press'] }));
_X('sx08', 'pass', { pts: [[30, 20], [42, 20], [30, 34], [42, 34], [70, 26]], def: [[36, 27]], seq: [0, 1, 3, 4], follow: true, st: [_Z(24, 14, 24, 26), _Z(60, 14, 24, 26)], caps: ['4 mot 2 i första rutan', 'Vänta på luckan', 'Driv genom luckan', 'Till andra gruppen'] }, _SX({ name: '4 mot 2 – driv igenom', cat: 'duel', type: 'Rondo', min: 11, max: 11, orig: 'Yta ca 11 × 33 m med två rutor.', org: 'Fyra anfallare mot två försvarare i en ruta.', rules: 'När en lucka öppnar sig driver en spelare bollen genom den över till nästa grupp. Variant: begränsa passningar eller touch.', points: ['Driv med syfte', 'Tålamod i trånga lägen', 'Skanna innan bollen kommer'] }));
_X('sx09', 'ssg', { na: 4, nb: 4, goals: 'small', caps: ['4 mot 4', 'Bollvinst: tre sekunder', 'Tre passningar – eller attackera en port', 'Den som tappar pressar direkt', 'Poäng'] }, _SX({ name: 'Tresekundersomställningen', cat: 'press', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Smålagsspel', min: 8, max: 8, orig: 'Yta ca 18 × 23 m med portar.', org: 'Fyra mot fyra.', rules: 'Laget som vinner bollen har tre sekunder på sig att göra tre passningar eller attackera en port. Laget som tappar ska direkt pressa och gå ihop.', points: ['Snabba och säkra beslut', 'Snabb rörelse efter bollvinst', 'Tydlig kommunikation'] }));
/* Youth Soccer Answers */
_X('ys01', 'lek', { n: 8, chasers: 2, zone: [24, 10, 52, 44], caps: ['Alla kullar alla', 'Kullad – håll handen där du blev träffad', 'Tre gånger – fem stjärnhopp', 'Tillbaka in'] }, _WB('ysa', { name: 'Sjukhuskull', cat: 'lek', type: 'Lek och reaktion', ages: '6+', min: 6, max: 20, orig: 'Ruta ca 18 × 18 m, ingen utrustning.', org: 'Alla försöker kulla varandra.', rules: 'Den som blir kullad håller handen på stället som träffades. Efter tre kullningar gör spelaren fem stjärnhopp och är fri igen.', points: ['Byt riktning för att undkomma', 'Hela kroppen i rörelse', 'Ha roligt'] }));
_X('ys02', 'ssg', { na: 3, nb: 2, goals: 'big', gk: true, caps: ['3 anfallare mot 2', 'Avsluta snabbt', 'Mål, räddning eller bollvinst', 'Rollerna byts: 2 mot 3 åt andra hållet', 'Återta positionen'] }, _WB('ysa', { name: 'Från 3 mot 2 till 2 mot 3', cat: 'duel', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '11+', min: 5, max: 15, orig: 'Halv planhalva, två mål med målvakter.', org: 'Tre anfallare mot två försvarare.', rules: 'Vid mål, räddning eller bollvinst byter lagen roll: de tre blir försvarare (två går in) och de två anfaller åt andra hållet.', points: ['Avsluta första anfallet snabbt', 'Tillbaka på målsidan', 'Prata i växlingen'] }));
_X('ys03', 'shoot', { caps: ['Tre led ca 18 m från mål', 'En matare vid varje led', 'Ett touch och avslut', 'Sikta mot bortre hörnet', 'Byt matare'] }, _WB('ysa', { name: 'Skottfilerna', cat: 'fin', stage: AVS, type: 'Avslutsövning', ages: '9+', min: 6, max: 15, orig: 'Yta ca 23 × 37 m, tre led ca 18 m från mål, en matare per led.', org: 'Mataren spelar in, anfallaren tar ett touch och avslutar.', rules: 'Byt matare var femte minut.', points: ['Stödfoten bredvid bollen', 'Låst fotled, träffa med vristen', 'Sikta mot bortre hörnet'] }));
_X('ys04', 'pass', { pts: [[50, 6], [30, 24], [50, 38], [72, 54]], seq: [0, 1, 0, 2, 0, 3], st: [_G(50, 3), _C(30, 24), _C(50, 38), _C(72, 54)], caps: ['Målvakten och tre koner', 'Rulla till närmaste', 'Tillbaka', 'Kasta till mitten', 'Tillbaka', 'Sparka till det långa'] }, _WB('ysa', { name: 'Målvaktens utspel på tre avstånd', cat: 'def', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Passningsövning', ages: '11+', min: 1, max: 4, orig: 'Halvplan, konmål på ca 18, 32 och 46 m.', org: 'Målvakten i mål.', rules: 'Rulla till det nära målet, kasta till det mellersta och sparka eller drop-kicka till det långa. Tre omgångar av varje.', points: ['Kliv in med motsatt fot', 'Följ igenom mot målet', 'Välj utspel efter avstånd'] }));
/* Soccer Blade */
const _SB = o => _WB('sbl', Object.assign({ ages: '10+' }, o));
_X('sb01', 'pass', { pts: [[20, 32], [50, 20], [50, 44], [80, 32]], def: [[40, 32], [60, 32]], seq: [0, 1, 2, 3], st: [_Z(30, 10, 40, 44), _L(50, 10, 50, 54)], caps: ['8 anfallare, 2 försvarare', 'Bollen genom båda sektionerna', 'Till andra änden = poäng', 'Först till fem'] }, _SB({ name: 'Passa genom sektionerna', cat: 'poss', type: 'Positionsspel', min: 10, max: 12, orig: 'Ruta ca 18 × 18 m delad i två sektioner, anfallare utanför i båda ändar.', org: 'Åtta anfallare mot två försvarare.', rules: 'Bollen måste passera båda sektionerna för poäng. Vinner försvararna bollen börjar anfallet om. Rotera efter 2–3 minuter. Först till fem.', points: ['Skanna innan mottagning', 'Bredd och passningsvinklar', 'Pressa direkt efter bollförlust'] }));
_X('sb02', 'ssg', { na: 5, nb: 5, gk: true, st: [_L(28, 3, 28, 61), _L(72, 3, 72, 61)], caps: ['Tre sektioner: två kanaler och mitten', 'Spelare i varje sektion', 'Försvaret står i mitten', 'Växla mellan kanalerna = bonusmål', 'Mål'] }, _SB({ name: 'Kanalinnehav', cat: 'spel', type: 'Spelövning med riktning', ages: '12+', min: 10, max: 14, orig: 'Halva planens längd och hela bredden, två kanaler och mitten.', org: 'Fem mot fem med två mål.', rules: 'Anfallet får bara göra mål om det har en spelare i varje sektion. Bonusmål vid växling mellan kanalerna. Först till tre mål.', points: ['Använd hela bredden', 'Skanna efter växlingen', 'Snabb motattack'] }));
_X('sb03', 'pass', { pts: [[20, 26], [26, 38], [16, 38], [80, 26], [84, 38], [74, 38]], def: [[48, 30], [52, 34], [50, 26]], seq: [0, 1, 3], st: [_Z(10, 18, 24, 28), _Z(38, 18, 24, 28), _Z(66, 18, 24, 28)], caps: ['Tre trios i tre sektioner', 'Max tre passningar i trion', 'Över mitten till andra trion', 'Fem växlingar i rad vinner'] }, _SB({ name: 'Över mittzonen – tre trios', cat: 'poss', type: 'Positionsspel', ages: '8+', min: 9, max: 18, orig: 'Ruta ca 9 × 9 m delad i tre sektioner, grupper om tre.', org: 'Två trios i ändarna och en försvarande trio i mitten.', rules: 'Max tre passningar per trio innan bollen spelas över. Felpass eller bollförlust ger byte med mittlaget. Fem växlingar i rad vinner.', points: ['Öppen kroppsställning', 'Rör dig efter passningen', 'Mittlaget stänger passningslinjerna tillsammans'] }));
_X('sb04', 'ssg', { na: 3, nb: 3, goals: 'small', st: [_L(15, 22, 85, 22), _L(15, 42, 85, 42)], caps: ['3 mot 3 i tre zoner', 'En spelare per zon', 'Stanna i din zon', 'Genom alla tre zoner', '= bonusmål'] }, _SB({ name: 'Positionsspel i tre zoner', cat: 'poss', type: 'Smålagsspel', min: 6, max: 12, orig: 'Yta ca 18 × 14 m i tre lika zoner, två minimål.', org: 'Tre mot tre, en spelare per zon.', rules: 'Lämnar en spelare sin zon får motståndarna mål. En passningskedja genom alla tre zoner ger bonusmål. Först till fem.', points: ['Positionering i zonen', 'Skanna framåt', 'Lång passning när mitten är stängd'] }));
_X('sb05', 'ssg', { na: 4, nb: 4, goals: 'big', st: [_L(22, 3, 22, 61), _L(78, 3, 78, 61)], caps: ['4 mot 4 med kantspelare i kanalerna', 'Kantspelaren bara i sin kanal', 'Växla spelet', 'Sista passningen från kanten', '= bonusmål'] }, _SB({ name: '4 mot 4 med kantspel', cat: 'spel', type: 'Smålagsspel', min: 8, max: 10, orig: 'Yta ca 18 × 14 m med sidokanaler på ca 2,7 m.', org: 'Fyra mot fyra med en kantspelare per lag i kanalen.', rules: 'Kantspelaren rör sig bara i kanalen, ingen annan får gå in där. Bonusmål om kantspelaren ger sista passningen eller inlägget. Först till tre.', points: ['Använd hela bredden', 'Växla när det blir trångt', 'Kantspelaren med öppen kropp'] }));
_X('sb06', 'pass', { pts: [[40, 34], [56, 30], [48, 24]], seq: [0, 1, 0], shot: [52, 3], follow: true, st: [_G(50, 3), _C(46, 20), _C(52, 20)], caps: ['Runt markören', 'Väggspel', 'Backa mot passningsporten', '1 mot 1 mot målvakten'] }, _SB({ name: 'Klyv försvaret – avslut', cat: 'fin', stage: AVS, type: 'Avslutsövning', min: 3, max: 18, orig: 'Straffområdet, en kon ca 4,5 m utanför och en passningsport.', org: 'P1 rundar en markör, spelar vägg med P2, backar mot porten och får en passning för 1 mot 1 mot målvakten.', rules: 'En poäng för fullföljd sekvens, en extra för mål och bonus för avslut på första touchen.', points: ['Tajma starten', 'Titta över båda axlarna', 'Sikta i hörnen'] }));
_X('sb07', 'ssg', { na: 4, nb: 2, goals: 'big', gk: true, st: [_Z(36, 36, 28, 22)], caps: ['Rondo i cirkeln: fem passningar', 'Sedan anfall', 'Mot två försvarare i straffområdet', 'Bredd och snabba kombinationer', 'Mål'] }, _SB({ name: 'Rondo som blir anfall', cat: 'fin', stage: AVS, type: 'Spelövning med riktning', min: 8, max: 12, orig: 'Straffområdet och ytan framför, grupper om fyra.', org: 'Rondo i en cirkel framför boxen, sedan anfall mot två försvarare.', rules: 'En poäng för fem passningar i rad och en extra för mål. Försvararna får en poäng för bollvinst eller förhindrat mål.', points: ['Behåll formen i cirkeln', 'Rör dig direkt efter passningen', 'Bredd och snabba kombinationer i boxen'] }));
_X('sb08', 'ssg', { na: 6, nb: 4, goals: 'big', gk: true, caps: ['4-4-2: överlasta vänster sida', 'Lång diagonal till höger', 'Inlägg mot bakre stolpen', '30 sekunder att göra mål', 'Mål'] }, _SB({ name: 'Överlasta och växla', cat: 'fin', stage: AVS, type: 'Spelövning med riktning', ages: '12+', level: 'B', min: 10, max: 14, orig: 'Planhalva, 4-4-2.', org: 'Laget överlastar ena kanten och växlar sedan med en lång diagonal till andra sidan för inlägg mot bakre stolpen.', rules: '30 sekunder att göra mål. En poäng för mål och en bonus om upplägget följs. Försvaret får en poäng för bollvinst och rensning över mittlinjen.', points: ['Tydlig överlast innan växlingen', 'Mittfältaren skannar båda sidor', 'Tajmade löpningar mot bakre stolpen'] }));
_X('sb09', 'relay', { goal: true, caps: ['Slalom genom stolparna', 'Runt konen', 'Först till bollen anfaller', '1 mot 1 till mål'] }, _SB({ name: '1 mot 1-stafetten', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', ages: '8+', min: 2, max: 16, orig: 'Straffområdet, startkoner 4,5–9 m från boxens hörn och slalom med fyra stolpar.', org: 'Två spelare tävlar genom slalomen mot bollen.', rules: 'Den som når bollen först anfaller 1 mot 1. Två poäng för mål, en för bollvinst eller blockering, minus en vid frispark. Först till fem.', points: ['Korta, snabba steg i slalomen', 'Kontrollerad närmning till bollen', 'Precision före kraft'] }));
/* Star Soccer Drills */
const _ST = o => _WB('ssd', Object.assign({ ages: '6+' }, o));
_X('st01', 'lek', { n: 8, chasers: 1, chLabel: 'T', zone: [22, 10, 56, 44], caps: ['Alla dribblar, tränaren springer i mitten', 'Träffa tränaren med en spark', 'Tränaren ropar "AJ!"', 'Räkna dina poäng'] }, _ST({ name: 'Aj! – träffa tränaren', cat: 'lek', type: 'Lek med boll', ages: '4+', min: 4, max: 20, orig: 'Ruta ca 18 × 27 m, alla med boll.', org: 'Tränaren är ett rörligt mål.', rules: 'En poäng varje gång någon träffar tränaren, som ropar "Aj!". Variant: bara insidan, bara vänster fot, eller en assistent som andra mål.', points: ['Blicken upp', 'Dribbla nära innan du skjuter', 'Insidan för precision'] }));
_X('st02', 'lek', { n: 8, chasers: 0, zone: [26, 14, 48, 36], st: [_C(34, 20), _C(46, 24), _C(62, 20), _C(38, 40), _C(56, 38), _C(66, 44)], caps: ['Dribbla runt flaggorna', '"STOPP!" – spring till en fri flagga', 'Två blir utan', 'Fem rundor i rad vinner'] }, _ST({ name: 'Flaggleken', cat: 'lek', type: 'Lek och reaktion', min: 6, max: 20, orig: 'Smal ruta ca 9 × 23 m med flaggor eller höga koner – två färre än antalet spelare.', org: 'Alla dribblar fritt.', rules: 'När tränaren ropar "STOPP!" tar alla en fri flagga. Två blir utan varje runda. Variant: ta bort flaggor varje runda.', points: ['Blicken upp mellan touchen', 'Tät boll i trängseln', 'Insida, utsida, sula och vrist'] }));
_X('st03', 'ssg', { na: 4, nb: 4, goals: 'four', gk: false, st: [_G(50, 3)], caps: ['4 mot 4 i straffområdet', 'Två småmål per lag', 'Stora målet: bara nick eller volley', '= 2 poäng', 'Byt riktning'] }, _ST({ name: '4 mot 4 med fem mål i straffområdet', cat: 'fin', stage: AVS, type: 'Smålagsspel', ages: '11+', min: 9, max: 12, orig: 'Straffområdet med fyra småmål och det stora målet med målvakt.', org: 'Fyra mot fyra. Lag X anfaller småmål 1 och 3, lag O mål 2 och 4.', rules: 'Mål i ett småmål ger en poäng. Mål i det stora målet ger två poäng men bara på nick eller volley. Räddar målvakten rullar hen bollen till boxens kant.', points: ['Dra en försvarare åt ett håll, anfall ett annat', 'Byt anfallsriktning snabbt', 'Smarta löpningar mot bortre stolpen'] }));
_X('st04', 'rondo', { out: 6, inn: 1, size: 24, caps: ['Cirkel runt tränaren', 'Kast mot huvudet', '"NICKA!" eller "FÅNGA!"', 'Fel – sätt dig', 'Fortsätt', 'Sist stående vinner'] }, _ST({ name: 'Nicka eller fånga', cat: 'lek', type: 'Lek och reaktion', min: 6, max: 16, orig: 'Liten cirkel med tränaren i mitten och en boll.', org: 'Tränaren kastar mjukt mot en spelares huvud och ropar "nicka" eller "fånga".', rules: 'Den som gör fel sätter sig. Sista stående vinner. Variant: vänd på reglerna, eller lägg till lår och bröst.', points: ['Ögonen öppna', 'Pannan mot bollen', 'Lyssna noga'] }));
_X('st05', 'pass', { pts: [[40, 32], [60, 30]], seq: [0, 1, 0, 1], st: [_Z(14, 6, 72, 52)], caps: ['Par med var sin boll', 'Spelare 1 passar ut sin boll', 'Spelare 2 försöker träffa den', 'Först till fem'] }, _ST({ name: 'Träffa bollen', cat: 'pass', type: 'Passningsövning', min: 2, max: 20, orig: 'Stor ruta ca 37 × 46 m, par med var sin boll.', org: 'Spelare 1 passar ut sin boll så att den stannar.', rules: 'Spelare 2 försöker träffa den stillastående bollen. Missar hen siktar spelare 1 på spelare 2:s boll. Först till fem poäng. Byt fotyta: insida, utsida, vrist.', points: ['Rätt del av foten', 'Lagom kraft', 'Stödfoten pekar mot målet'] }));
_X('st06', 'ssg', { na: 6, nb: 6, gk: true, st: [_L(16, 3, 16, 61), _L(84, 3, 84, 61)], caps: ['1 mot 1 på varje kant: ytter mot back', '4 mot 4 i mitten', 'Ytterns första touch längs linjen', 'Förbi – inlägg', 'Avslut'] }, _ST({ name: 'Yttern utmanar backen', cat: 'duel', type: 'Spelövning med riktning', ages: '12+', level: 'B', min: 14, max: 14, orig: 'Anfallstredjedelen med kantfiler på ca 14 m.', org: 'En ytter och en back i varje fil, 4 mot 4 i mitten och en server vid mittlinjen.', rules: 'Bara yttern och backen får vara i filen. Backen låter yttern vända innan pressen. Kommer yttern förbi får hen passa eller lägga in. Variant: backen pressar direkt.', points: ['Ta emot och vänd i en rörelse', 'Attackera ytan bakom backen', 'Mittspelarna tajmar löpningarna'] }));
_X('st07', 'cross', { def: true, caps: ['4 mot 4 i mitten, 1 mot 1 på kanterna', 'Kantduellen till slutzonen', 'Inlägget släpps', 'Nära, bortre och bakåt', 'Mål'] }, _ST({ name: 'Mot kortlinjen – inläggsspelet', cat: 'fin', stage: AVS, type: 'Spelövning med riktning', ages: '12+', level: 'B', min: 14, max: 16, orig: 'Halvplan med kanaler på ca 9 m och mål med målvakter.', org: 'Fyra mot fyra i mitten och 1 mot 1 i varje kant.', rules: 'Mål räknas bara om anfallet startar med ett inlägg. Kantförsvararen släpper inlägget när anfallaren nått slutzonen.', points: ['Lågt, bortre stolpen eller hårt över – välj', 'Inläggaren tittar upp och väljer löpare', 'Förskjutna löpningar'] }));
/* Sports Mom Survival Guide */
_X('sm01', 'ssg', { na: 2, nb: 2, goals: 'line', caps: ['Passning till motsatt kortlinje', 'När passningen tas emot – alla in', '2 mot 2', 'Pressa direkt', 'Driv över linjen'] }, _WB('smg', { name: 'Första passningen 2 mot 2', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', ages: '6+', min: 8, max: 20, orig: 'Ruta ca 18 × 18 m.', org: 'Bollhållaren passar till en spelare vid motsatt kortlinje.', rules: 'När passningen är mottagen går alla in och spelar 2 mot 2. Den som dribblar över motståndarnas kortlinje vinner. Variant: 1 mot 1, 3 mot 3 eller 4 mot 4.', points: ['Precision och tyngd i passningen', 'Snabb press på anfallaren', 'Vinkel och avstånd i stödet'] }));
_X('sm02', 'ssg', { na: 4, nb: 4, goals: 'line', jok: 4, jokPos: [[50, 4], [50, 60], [12, 32], [88, 32]], caps: ['Fyra lag och målzoner', 'Passa in i en målzon', 'Behåll bollen', 'Nu försvarar ni mot laget som tog emot', 'Snabb omställning'] }, _WB('smg', { name: 'Snabba omställningar med fyra lag', cat: 'press', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Smålagsspel', ages: '9+', min: 8, max: 20, orig: 'Yta ca 23 × 37 m med målzoner på 4,5–6,5 m.', org: 'Fyra lag.', rules: 'Laget som passar in i en målzon anfaller den zonen och behåller bollen, och måste sedan försvara mot laget som tog emot. Laget som lämnar planen går till zonen det tidigare försvarade.', points: ['Konstant rörelse', 'Omställning anfall–försvar direkt', 'Snabba beslut'] }));
/* fussballbasis.de */
_X('fb01', 'ssg', { na: 3, nb: 3, goals: 'small', jok: 1, jokPos: [[50, 32]], st: [_L(38, 3, 38, 61), _L(62, 3, 62, 61)], caps: ['Funino 3 mot 3 + joker', 'Tre zoner på längden', 'Bollen genom två zoner', 'Joker kan inte göra mål', 'Mål'] }, _WB('fbb', { name: 'Funino zonspel med joker', cat: 'spel', type: 'Smålagsspel', ages: '8+', min: 7, max: 11, orig: 'Yta ca 20 × 25 m med fyra minimål (två per kortsida) och tre zoner på längden.', org: 'Tre mot tre plus en neutral joker.', rules: 'Mål räknas bara om bollen gått genom minst två zoner i samma anfall. Jokern får inte göra mål. Omgångar på 2–3 minuter. U8: ingen zonregel. U11: max två eller tre touch.', points: ['Bredd med ytterspelarna', 'Trianglar med jokern', 'Pressa direkt efter bollförlust'] }));
_X('fb02', 'lek', { n: 8, chasers: 2, zone: [26, 12, 48, 40], st: [_C(32, 18), _C(36, 18), _C(60, 18), _C(64, 18), _C(32, 42), _C(36, 42), _C(60, 42), _C(64, 42)], caps: ['Sex små portar – fintstationer', 'Visa finten tydligt', 'Dribbla igenom = poäng', 'Fångare petar bollen'] }, _WB('fbb', { name: 'Minifinter som lek', cat: 'duel', type: 'Teknik och samarbete', ages: '5+', min: 6, max: 16, orig: 'Yta 15 × 20 m med sex små portar.', org: 'Alla har boll. Först fri dribbling, sedan poängjakt med fångare.', rules: 'Poäng för varje port med en synlig fint. Fångarna får bara peta bollen. Tappad boll ger fem bollkontakter. Byt fångare var 60–90 sekund.', points: ['Tempoväxling efter finten', 'Axel och överkropp lurar', 'Mod före perfektion'] }));
_X('fb03', 'ssg', { na: 6, nb: 6, goals: 'small', st: [_L(15, 22, 85, 22), _L(15, 42, 85, 42)], caps: ['6 mot 6 i tre zoner', 'Minst två kvar bakom bollen', 'Bollförlust – kontring', 'Stäng djupet, styr ut', 'Bonus: vinn tillbaka på 5 sek'] }, _WB('fbb', { name: 'Restförsvaret – sexzonskontringen', cat: 'press', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Spelövning med riktning', ages: '15+', level: 'A', min: 12, max: 16, orig: 'Yta 35 × 45 m i tre zoner med minimål och kontringsmål.', org: 'Sex mot sex. Laget med bollen har alltid minst två försvarare bakom bollen.', rules: 'Bollförlust startar kontringen. Mål ger poäng till anfallarna, kontringsmål till kontrarna. Bonuspoäng om bollen vinns tillbaka inom fem sekunder. Progression: kontringen får bara gå genom en mittkorridor på 15 m.', points: ['Staffla: en stänger, en täcker djupet', 'Stäng passningen i djupled direkt', 'Styr bollhållaren ut mot sidan'] }));

/* ---------- Världen: inspiration från Afrika, Japan och arabvärlden – egna övningar (v16) ---------- */
SOURCES.giz = { org: 'GIZ Sport for Development i Afrika (Kenya m.fl.)', title: 'S4DA Drill Book och Football4Life – fritt inspirerat', url: 'https://www.sport-for-development.com/imglib/downloads/giz2018-en-s4da-drillbook-violence -prevention-through-football-kenya.pdf' };
SOURCES.gizl = { org: 'GIZ Football4Life', title: 'Manual 6–9 år – fritt inspirerat', url: 'https://www.sport-for-development.com/imglib/downloads/giz2015-en-manual-football4life.pdf' };
SOURCES.jfa = { org: 'Japan Football Association (JFA)', title: 'JFA Kids, 8-mannafotboll och Challenge Game – fritt inspirerat', url: 'https://www.jfa.jp/youth_development/players_first/pdf/8system.pdf' };
SOURCES.wld = { org: 'Övningsfabriken – inspirerat av fotbollskulturer i världen', title: 'Egna övningar', url: 'https://fifatrainingcentre.com/en/community/member-associations/frmf-training-director-jamal-fathi.php' };
const _WW = (src, o) => Object.assign({ style: 'web', src, phase: 'Anfall', stage: 'Speluppbyggnad', ages: '7+' }, o);
const AVS2 = 'Komma till avslut och göra mål';
/* Afrika – GIZ (Kenya) */
_X('wa01', 'ssg', { na: 4, nb: 4, goals: 'none', caps: ['Två lag, en boll', 'Räkna passningar högt', 'Uppsnappning nollställer', 'Max två touch nära linjen', 'Flest i rad vinner'] }, _WW('giz', { name: 'Partybollen – räkna högt', cat: 'poss', type: 'Smålagsspel', min: 8, max: 16, orig: 'Ruta 20 × 20 m, västar, en boll.', org: 'Två jämna lag. Laget med bollen räknar sina passningar högt, alla tillsammans.', rules: 'Uppsnappning nollställer räkningen. Boll över linjen = bollen till motståndarna. Spela 10 minuter, högsta serien vinner. Inspirerat av "Party Ball" från Kenya – där räknar hela laget i kör.', points: ['Hitta yta – bort från din försvarare', 'Prata: namn och "jag är fri"', 'Livsfärdighet: vi lyckas tillsammans'], easier: 'Större yta eller en joker som alltid är med laget som har bollen.', harder: 'Max två touch, eller bara passningar med vänsterfoten.' }));
_X('wa02', 'lek', { n: 8, chasers: 0, zone: [12, 8, 76, 48], st: [_Z(14, 10, 22, 20), _Z(39, 10, 22, 20), _Z(64, 10, 22, 20), _Z(26, 34, 22, 20), _Z(52, 34, 22, 20)], caps: ['2 mot 2 i fem rutor', 'Visselpipa: "Byt!"', 'Lämna bollen – spring medurs till nästa ruta', 'Först på bollen startar'] }, _WW('giz', { name: '2 mot 2-karusellen', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', min: 8, max: 20, orig: 'Fem rutor 10 × 10 m i en ring, en boll per ruta.', org: 'Samma par möter varandra i varje ruta men bollen ligger där den låg när förra laget lämnade den.', rules: 'Mål = dribbla över motståndarnas linje. På "Byt!" springer alla medurs till nästa ruta och spelar vidare med det läge som finns där. Variant: laget med boll springer medurs, laget utan moturs – nya motståndare varje gång.', points: ['Korta touch och tvära vändningar', 'Var först på bollen – reagera', 'Livsfärdighet: nya lägen, nya chanser'] }));
_X('wa03', 'lek', { n: 10, chasers: 1, chLabel: 'K', zone: [20, 8, 60, 48], caps: ['Fyra bollar passas runt', 'Kullaren jagar den utan boll', 'Passa till den som jagas!', 'Kullad – ett varv runt ytan'] }, _WW('giz', { name: 'Rädda kompisen – passningskull', cat: 'pass', type: 'Lek och reaktion', min: 8, max: 20, orig: 'Ruta 20 × 20 m, 3–4 bollar.', org: 'Alla rör sig och passar. En kullare (fler vid stor grupp).', rules: 'Den som har boll kan inte bli kullad. Laget ska passa till den som jagas. Kullad spelare springer ett varv och är med igen.', points: ['Titta upp – vem behöver bollen?', 'Passa före kullaren hinner fram', 'Livsfärdighet: skydda andra'], harder: 'Fler kullare och färre bollar.' }));
_X('wa04', 'pass', { pts: [[20, 32], [36, 26], [52, 38], [68, 26], [84, 32]], seq: [0, 1, 2, 3, 4], follow: true, st: [_C(36, 32), _C(52, 32), _C(68, 32)], caps: ['Par: en dribblar, en guidar', 'Guiden pratar – ingen beröring', '"Vänster! Lite höger! Stopp!"', 'Byt roller'] }, _WW('giz', { name: 'Led din kompis – blind dribbling', cat: 'lek', type: 'Teknik och samarbete', ages: '9+', min: 2, max: 20, orig: 'En rad koner, par, ögonbindel eller väst över ögonen.', org: 'Den ena dribblar med ögonen täckta, den andra leder bara med rösten.', rules: 'Ingen fysisk kontakt. Byt roller efter ett varv. Börja gående. Ytan ska vara fri – bara ett par per bana.', points: ['Bollkänsla utan att titta', 'Tydliga, korta ord', 'Livsfärdighet: kommunikation och ledarskap'] }));
_X('wa05', 'ssg', { na: 4, nb: 4, gk: true, goals: 'big', caps: ['Vanlig match på liten plan', 'Varje regelbrott = straff', 'Även boll ut', 'Lugn och kontroll', 'Straff!'] }, _WW('giz', { name: 'Allt blir straff', cat: 'fin', stage: AVS2, type: 'Smålagsspel', ages: '9+', min: 8, max: 12, orig: 'Plan 15 × 25 m, två mål med målvakter.', org: 'Två jämna lag.', rules: 'Varje frispark, hands eller boll utanför planen ger motståndarna en straff. Variant: en spelare är domare och byts varje omgång.', points: ['Kontrollerad närkamp – inga onödiga regelbrott', 'Straffteknik under press', 'Livsfärdighet: hantera ilska, ett misstag påverkar hela laget'] }));
_X('wa06', 'ssg', { na: 4, nb: 4, goals: 'four', caps: ['Fyra småmål – försvara två', 'Mål – motståndarna startar direkt', 'Ingen paus', 'Läs var det är tomt', 'Mål'] }, _WW('giz', { name: 'Fyrmålsspelet – starta direkt', cat: 'spel', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Smålagsspel', min: 8, max: 12, orig: 'Plan 15 × 15 m med fyra koner som mål.', org: 'Varje lag försvarar två mål och anfaller två.', rules: 'Efter mål startar motståndarna direkt från sitt mål – ingen tid att jubla. Variant: alla får anfalla alla mål, eller målvakter i större ytor.', points: ['Läs det tomma målet', 'Snabb reaktion efter mål', 'Livsfärdighet: ta chansen, tål förlust'] }));
_X('wa07', 'lek', { n: 8, chasers: 4, chLabel: 'P', zone: [20, 20, 60, 24], st: [_L(20, 20, 80, 20), _L(20, 44, 80, 44), _C(30, 32), _C(42, 32), _C(54, 32), _C(66, 32)], caps: ['Tjuvar mot poliser', 'Tjuven springer, tar en kon', 'Polisen jagar till linjen', 'Hemma = poäng'] }, _WW('giz', { name: 'Gondi Sinya – tjuv och polis', cat: 'lek', type: 'Lek och reaktion', min: 6, max: 20, orig: 'Yta ca 20 × 5–10 m, koner i mitten. Leken kommer från Kenya.', org: 'Tjuvarna står på ena linjen, poliserna på den andra. En polis per tjuv.', rules: 'Tjuven springer ut och tar en kon och ska hinna tillbaka. Fångad tjuv lämnar tillbaka konen. Hinner tjuven hem är polisen ute. Byt roller i halvtid. Variant: bollar i stället för koner – dribbla hem.', points: ['Snabb start och finter utan boll', 'Hitta tomt utrymme', 'Livsfärdighet: alla kan byta roll'] }));
_X('wa08', 'lek', { n: 12, chasers: 0, zone: [14, 6, 72, 52], st: [_Z(14, 6, 14, 12), _Z(72, 6, 14, 12), _Z(14, 46, 14, 12), _Z(72, 46, 14, 12)], caps: ['Fyra lag i varsitt hörn', 'Hämta bollar från andras hörn', 'Dribbla hem – en åt gången', 'Flest bollar när tiden är slut'] }, _WW('giz', { name: 'Tiden är ute – bollsamlarna', cat: 'lek', type: 'Lek med boll', min: 8, max: 24, orig: 'Ruta 20 × 20 m, ett hörn per lag, lika många bollar i varje.', org: 'Fyra lag, en spelare springer åt gången eller alla samtidigt.', rules: 'Ingen får vakta sitt eget hörn. En boll i taget, dribblas hem. Laget med flest bollar vid slutsignal vinner. Kort runda: 60–90 sekunder.', points: ['Dribbla i fart med kontroll', 'Huvudet upp i trängseln', 'Livsfärdighet: hur delar vi när det är ont om något?'] }));
_X('wa09', 'ssg', { na: 5, nb: 5, gk: true, goals: 'big', st: [_C(46, 58), _C(54, 58)], caps: ['Ena laget anfaller ett stort mål', 'Andra laget en liten dribbelport', 'Orättvist? Ja!', 'Byt sida i halvtid', 'Mål'] }, _WW('giz', { name: 'Hopp – stort mål mot liten port', cat: 'spel', type: 'Spelövning med riktning', ages: '9+', min: 8, max: 14, orig: 'Plan 20 × 40 m, ett stort mål med målvakt och en liten dribbelport på andra sidan.', org: 'Laget som anfaller porten måste dribbla igenom den.', rules: 'Byt sida i halvtid så båda lagen får det svåra målet. Rotera målvakten varannan minut.', points: ['Anpassa anfallet efter målet', 'Tålamod mot ett litet mål', 'Livsfärdighet: förändring är möjlig även när förutsättningarna är ojämna'] }));
_X('wa10', 'ssg', { na: 5, nb: 5, gk: true, jok: 1, jokPos: [[50, 32]], caps: ['Fem mot fem + en joker', 'Jokern anfaller alltid', 'Använd den lediga spelaren', 'Försvaret: stäng jokern', 'Mål'] }, _WW('giz', { name: 'Alla vill höra till – jokerspelet', cat: 'poss', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '9+', min: 11, max: 17, orig: 'Plan 35 × 50 m, två mål.', org: 'Två jämna lag och en joker som alltid spelar med laget som har bollen.', rules: 'Jokern får inte göra mål (valfritt). Variant: två jokrar. Byt joker var tredje minut så alla får prova.', points: ['Hitta den extra spelaren', 'Jokern: alltid spelbar', 'Livsfärdighet: alla behöver ett lag'] }));
_X('wa11', 'ssg', { na: 5, nb: 5, gk: false, goals: 'none', st: [_Z(4, 20, 8, 24), _Z(88, 20, 8, 24)], caps: ['Varje lag har en spelare i slutzonen', 'Passa till din målspelare = mål', 'Motståndarna markerar henne', 'Alla måste vara med', 'Byt målspelare'] }, _WW('giz', { name: 'Ingen lämnas utanför – målspelaren', cat: 'poss', type: 'Smålagsspel', ages: '9+', min: 10, max: 16, orig: 'Plan 35 × 35 m med slutzoner.', org: 'Varje lag har en målspelare i motståndarnas slutzon.', rules: 'Mål = passning till den egna målspelaren. Försvaret får markera målspelaren. Byt målspelare efter varje mål. Inspirerat av "Outsider Game" där det handlar om att uppleva och motverka utanförskap.', points: ['Spela fram till den som är svårast att nå', 'Rörelse för att bli spelbar', 'Livsfärdighet: se alla i laget'] }));
_X('wa12', 'ssg', { na: 5, nb: 5, gk: true, caps: ['Ingen domare', 'Spelarna bestämmer reglerna innan start', 'Spela – stoppa om ni är oense', 'Lös det själva', 'Mål'] }, _WW('giz', { name: 'Spelarnas regler', cat: 'spel', type: 'Smålagsspel', ages: '9+', min: 10, max: 16, orig: 'Plan 30 × 40 m, två mål.', org: 'Lagen kommer överens om reglerna på två minuter innan matchen.', rules: 'Ingen domare. Oenighet löses av spelarna själva. Efter matchen: vilka regler fungerade? Inspirerat av "No Rules" från Kenya.', points: ['Rättvist spel', 'Prata med motståndarna', 'Livsfärdighet: regler skapar trygghet'] }));
_X('wa13', 'duel', { to: 'line', caps: ['Två lag på var sin kortlinje', 'Bollen i mitten – visselpipa', 'Först på bollen anfaller', 'Andra försvarar – över linjen'] }, _WW('giz', { name: 'Eweite – kapplöpning till bollen', cat: 'duel', type: 'Duell (1 mot 1, 2 mot 2)', min: 6, max: 20, orig: 'Bana ca 30 m, en boll i mitten. Leken kommer från Kenya.', org: 'Två led på varsin kortlinje, lika långt till bollen.', rules: 'Den som når bollen först anfaller mot motståndarnas linje, den andra försvarar. Variant: starta liggande eller sittande.', points: ['Explosiv start', 'Skydda bollen med kroppen', 'Livsfärdighet: stå upp för dig själv utan våld'] }));
/* Afrika – GIZ Football4Life (6–9 år) */
_X('wa14', 'lek', { n: 10, chasers: 1, chLabel: 'F', zone: [20, 8, 60, 48], caps: ['Alla dribblar på "havet"', '"Fiskaren kommer!"', 'Fly över sidlinjen', 'Fångad – bli fiskare'] }, _WW('gizl', { name: 'Fiskaren kommer', cat: 'lek', type: 'Lek med boll', ages: '5+', min: 6, max: 20, orig: 'Plan med koner, alla med boll.', org: 'Alla dribblar kors och tvärs. Tränaren är fiskare.', rules: 'När tränaren ropar "Fiskaren kommer!" flyr alla med bollen över sidlinjerna. Den som blir fångad blir också fiskare. "Lugnt hav" = långsam dribbling, "stormigt hav" = snabb.', points: ['Korta touch i trängsel', 'Snabb riktningsändring', 'Huvudet upp'] }));
_X('wa15', 'lek', { n: 8, chasers: 0, zone: [16, 10, 68, 44], st: [_Z(16, 10, 20, 44), _Z(64, 10, 20, 44)], caps: ['Två lag, två skattkammare', 'Hämta en boll i taget från motståndarna', 'Bara fötterna', 'Flest bollar vinner'] }, _WW('gizl', { name: 'Rädda din skatt', cat: 'lek', type: 'Lek med boll', ages: '5+', min: 6, max: 20, orig: 'Två zoner med lika många bollar.', org: 'Två lag, varsin zon med bollar.', rules: 'Lagen dribblar över motståndarnas bollar till sin egen zon, en i taget och bara med fötterna. Variant: hinder på vägen, eller använd målen som skattkammare.', points: ['Dribbla med fart', 'Skydda bollen på vägen hem', 'Samarbeta: vem hämtar, vem stoppar?'] }));
_X('wa16', 'lek', { n: 8, chasers: 0, zone: [14, 6, 72, 52], st: [_C(30, 18), _C(70, 20), _C(50, 32), _C(26, 46), _C(72, 46)], caps: ['Mål utspridda på planen', 'Dribbla och skjut på ett mål', 'Hämta bollen – nästa mål', 'Flest träffar på tre minuter'] }, _WW('gizl', { name: 'Prickskytte', cat: 'fin', stage: AVS2, type: 'Avslutsövning', ages: '5+', min: 4, max: 20, orig: 'Lådor, hinkar eller koner utspridda som mål, en boll var.', org: 'Alla dribblar och skjuter på valfritt mål.', rules: 'Ett poäng per träff, inte samma mål två gånger i rad. Variant: en försvarare per mål eller tränaren som stör.', points: ['Insidan för precision', 'Stödfoten pekar mot målet', 'Titta upp och välj mål'] }));
_X('wa17', 'ssg', { na: 4, nb: 4, goals: 'small', caps: ['Ny regel var tredje minut', 'Bara svaga foten', 'Bara passningar under knähöjd', 'Bara mål på volley', 'Poängen sparas'] }, _WW('gizl', { name: 'Galna regler-turneringen', cat: 'spel', type: 'Smålagsspel', min: 8, max: 24, orig: 'Två eller fler små planer, fyra eller fler lag.', org: 'Spela en vanlig runda, sedan ny regel var 2–3 minut.', rules: 'Varje ny regel ersätter den förra. Exempel: bara svaga foten, max två touch, alla måste ha rört bollen innan mål, ett lag i taget byter plan. Poängen följer med. Mest mål totalt vinner.', points: ['Anpassa dig snabbt', 'Inkludera alla', 'Glädje före resultat'] }));
/* Japan – JFA Kids och Challenge Game */
_X('wj01', 'lek', { n: 10, chasers: 2, chLabel: 'O', zone: [20, 8, 60, 48], caps: ['Alla dribblar – två "oni" jagar', 'Kullad = frys med benen isär', 'Kompis spelar bollen mellan benen', 'Fri igen!'] }, _WW('jfa', { name: 'Isoni – frysta kull med boll', cat: 'lek', type: 'Lek med boll', ages: '5+', min: 6, max: 20, orig: 'Avgränsad yta, alla med boll. "Kōri-oni" är en klassisk japansk kull-lek som JFA använder för de yngsta.', org: 'Två jagare (oni) utan boll, alla andra dribblar.', rules: 'Kullad spelare fryser med benen isär och bollen i händerna. En kompis befriar genom att passa sin boll mellan benen. Byt oni efter en minut.', points: ['Huvudet upp – se både oni och frysta kompisar', 'Exakt kort passning', 'Hjälp varandra'] }));
_X('wj02', 'lek', { n: 10, chasers: 2, chLabel: 'O', zone: [20, 8, 60, 48], st: [_C(30, 18), _C(70, 18), _C(50, 32), _C(30, 46), _C(70, 46)], caps: ['Ringar (hula hoop) är frizoner', 'Bollen i ringen = säker', 'Max fem sekunder', 'Max en per ring'] }, _WW('jfa', { name: 'Ringoni – frizoner med boll', cat: 'lek', type: 'Lek med boll', ages: '5+', min: 6, max: 20, orig: 'Avgränsad yta med 4–6 ringar eller konrutor. Inspirerat av JFA Kids "hula hoop-oni".', org: 'Två jagare, alla andra dribblar.', rules: 'Den som stoppar bollen med sulan inne i en ring är säker, men bara i fem sekunder och bara en åt gången. Kommer en ny spelare måste den som står där lämna.', points: ['Stoppa bollen med sulan', 'Fart ut ur ringen', 'Läs jagarna'] }));
_X('wj03', 'ssg', { na: 4, nb: 4, goals: 'none', st: [_C(18, 14), _C(30, 50), _C(44, 20), _C(56, 44), _C(70, 14), _C(82, 50)], caps: ['Koner utspridda på planen', 'Lag A: välta koner med passning', 'Lag B: resa upp dem', 'Byt efter 90 sekunder'] }, _WW('jfa', { name: 'Kontornas krig – välta och resa', cat: 'pass', type: 'Lek med boll', ages: '5+', min: 6, max: 20, orig: 'Många koner utspridda, hälften av spelarna med boll. Inspirerat av JFA Kids "kon-vältningsleken".', org: 'Två lag: ett lag har bollar och välter koner med passningar, det andra reser upp dem.', rules: 'Räkna hur många koner som ligger ner vid slutsignalen. Byt roller. Variant: båda lagen har bollar – ena laget välter röda koner, andra gula.', points: ['Insidan och lagom kraft', 'Välj nästa kon innan du skjuter', 'Snabba fötter'] }));
_X('wj04', 'lek', { n: 10, chasers: 3, zone: [24, 10, 52, 44], caps: ['Tre rullare med varsin boll', 'Passa och träffa någons fötter', 'Träffad – bli rullare', 'Sist kvar vinner'] }, _WW('jfa', { name: 'Rull-dodgeball med fötterna', cat: 'pass', type: 'Lek och reaktion', ages: '6+', min: 8, max: 20, orig: 'Ruta 15 × 15 m. Inspirerat av japanska "korogashi-dodge" som JFA lyfter för U8 – här med fötterna i stället för händerna.', org: 'Tre spelare med boll passar längs marken mot de andras fötter.', rules: 'Bara passningar längs marken. Den som blir träffad på fötterna tar en boll och blir rullare. Sista spelaren utan boll vinner.', points: ['Passa med insidan', 'Snabba fötter för att undvika', 'Spela ihop som rullare'] }));
_X('wj05', 'ssg', { na: 3, nb: 3, goals: 'small', caps: ['Två planer bredvid varandra', 'Ingen domare, ingen coachning', 'Fria byten', 'Alla får spela', 'Fritt spel'] }, _WW('jfa', { name: 'Spelarna först – lekmatch utan coachning', cat: 'spel', type: 'Smålagsspel', ages: '5+', min: 6, max: 16, orig: 'Två små planer bredvid varandra, småmål. Inspirerat av JFA:s "Players First" och U8-format.', org: '3 mot 3 eller 4 mot 4. En vuxen är spelledare, inte domare.', rules: 'Inga straffar, alla frisparkar direkta, inspark eller insparkning i stället för inkast. Ingen coachning från sidan – vuxna applåderar bara. Fria byten, alla spelar lika mycket.', points: ['Barnen löser själva', 'Många bollkontakter för alla', 'Beröm bra spel från båda lagen'] }));
_X('wj06', 'ssg', { na: 7, nb: 7, gk: true, goals: 'big', caps: ['8 mot 8 på halvplan', 'Fria byten under spel', 'Byt målvakt varje period', 'Backar anfaller, anfallare försvarar', 'Mål'] }, _WW('jfa', { name: '8-mannamatch med rullande målvakt', cat: 'spel', type: 'Smålagsspel', ages: '10+', min: 12, max: 20, orig: 'Halvplan ca 68 × 50 m (eller anpassat), mål 5 × 2 m. JFA spelar U12 8 mot 8.', org: 'Sju utespelare och en målvakt per lag. Bytesszon i mitten.', rules: 'Fria byten när som helst, även tillbaka in. Målvakten byts varje period så att alla får prova. Mål räknas dubbelt om en back gjort det eller assisterat.', points: ['Backarna följer med i anfallet', 'Anfallarna jobbar hem', 'Alla får lika speltid'] }));
_X('wj07', 'lek', { n: 8, chasers: 0, zone: [26, 12, 48, 40], caps: ['Steg 1: studs – fånga', 'Steg 2: fot – fot – fånga', 'Steg 3: tio i rad med båda fötterna', 'Steg 4: lår – fot – huvud'] }, _WW('jfa', { name: 'Kraque-utmaningen – nivå för nivå', cat: 'lek', type: 'Teknik och samarbete', ages: '6+', min: 1, max: 30, orig: 'En boll per spelare. Inspirerat av JFA Challenge Game ("Mot crack!" för de yngre och "Mot fantasista!" för de äldre), där barnen klarar steg för steg.', org: 'Varje spelare jobbar på sin nivå i egen takt.', rules: 'Klarar du tre gånger går du upp en nivå. Nivåer: 1 studs och fånga, 2 fot–fot–fånga, 3 tio i rad, 4 lår–fot–huvud, 5 runt världen, 6 jonglera gående mellan två koner. Låt barnen markera sin nivå på en tavla.', points: ['Låst fotled, tårna lite upp', 'Mjuk kontakt', 'Tävla mot dig själv'] }));
/* Arabvärlden och övriga Afrika – egna övningar inspirerade av spelkulturen */
_X('wm01', 'rondo', { out: 4, inn: 2, size: 20, caps: ['4 mot 2 i liten ruta', 'Bara sulan för att ta emot', 'Rulla bollen med sulan', 'Passa med insida eller tå', 'Futsalfötter', 'Bollvinst – byt'] }, _WW('wld', { name: 'Sulrondo – futsalfötter', cat: 'poss', type: 'Rondo', ages: '9+', min: 6, max: 12, orig: 'Ruta 8 × 8 m. Inspirerat av futsalkulturen i Marocko och arabvärlden, där tät teknik under press är grunden.', org: 'Fyra mot två.', rules: 'Mottagning ska ske med sulan. Max tre touch. Försvarare som vinner bollen byter med den som tappade.', points: ['Sulan på bollen – kroppen över', 'Rulla bort från pressen', 'Kort, snabb passning'], harder: 'Max två touch eller mindre ruta.' }));
_X('wm02', 'relay', { goal: true, caps: ['Teknikstation: fint och vändning', 'Sprint 20 m', 'Avslut på mål', 'Jogga tillbaka – nästa'] }, _WW('wld', { name: 'Teknik i trötthet', cat: 'fin', stage: AVS2, type: 'Avslutsövning', ages: '12+', level: 'B', min: 6, max: 16, orig: 'Konbana 10 m + sprintsträcka 20 m + mål med målvakt. Inspirerat av Marockos förbund som vill kombinera traditionellt teknisk fotboll med mer fysisk kapacitet.', org: 'Två led som tävlar mot varandra.', rules: 'Fint och vändning i konbanan, sprint med boll, avslut. Lag får poäng för mål och för snabbast tid. 6–8 repetitioner per spelare med jogg tillbaka.', points: ['Behåll tekniken när pulsen är hög', 'Huvudet upp efter sprinten', 'Rent avslut – kraft eller placering'] }));
_X('wm03', 'ssg', { na: 3, nb: 3, goals: 'small', gk: false, st: [_C(46, 3), _C(54, 3), _C(46, 61), _C(54, 61)], caps: ['Gatufotboll: stenmål, ingen målvakt', 'Mål bara inifrån halva planen', 'Ingen boll ut – väggarna lever', 'Först till tre', 'Vinnaren stannar'] }, _WW('wld', { name: 'Gatufotboll – vinnaren stannar', cat: 'spel', type: 'Smålagsspel', ages: '7+', min: 6, max: 15, orig: 'Liten yta 15 × 25 m, mål av två stenar eller koner 2 m breda. Inspirerat av gatufotbollen i Afrika och arabvärlden.', org: 'Tre mot tre, fler lag väntar.', rules: 'Först till tre mål (eller tre minuter). Vinnaren stannar, nytt lag kommer in. Ingen målvakt, mål bara från anfallshalvan. Variant: man får spela på bänkar eller väggar som "vägg-väggspel".', points: ['Dribbla och våga', 'Snabba beslut i trånga ytor', 'Glädje och tävling'] }));
_X('wm04', 'lek', { n: 10, chasers: 0, zone: [20, 8, 60, 48], caps: ['Musik på – alla med boll', 'Följ ledarens rytm: sula, insida, utsida', 'Steg, hopp, rulla', 'Byt ledare'] }, _WW('wld', { name: 'Diski-uppvärmning – teknik i takt', cat: 'lek', type: 'Skadeförebyggande uppvärmning', ages: '6+', min: 4, max: 30, orig: 'Musik och en boll per spelare. Inspirerat av sydafrikanska "Diski" – fotbollsrörelser blandade med dans.', org: 'En ledare visar en rörelse med bollen i takt, alla härmar.', rules: '4–8 takter per rörelse: sulrulla, tå-tapp, insida–insida, steg över bollen, hopp runt bollen. Byt ledare var minut så att alla får hitta på en rörelse.', points: ['Lätta fötter i takt', 'Båda fötterna', 'Kreativitet och glädje'] }));

/* ---------- Egna övningar inspirerade av de sista länkarna (v17) – idéer, inte kopior ---------- */
SOURCES.ctsv = { org: 'Inspirerat av CoachTruly (svenska övningsdatabasen)', title: 'Egna övningar utifrån idéer', url: 'https://coachtruly.com/sv/drill-database/football' };
SOURCES.cten = { org: 'Inspirerat av CoachTruly (engelska övningsdatabasen)', title: 'Egna övningar utifrån idéer', url: 'https://coachtruly.com/drill-database/football' };
SOURCES.eafc = { org: 'Inspirerat av EA SPORTS FC Futures (skill games med UEFA-tränare)', title: 'Egna övningar utifrån idéer', url: 'https://www.ea.com/sv-se/games/ea-sports-fc/fc-futures/practices' };
SOURCES.fcag = { org: 'Inspirerat av FotbollsCoach AI – åldersguide', title: 'Egna övningar utifrån idéer', url: 'https://fotbollscoachai.se/tips/fotbollsovningar-barn-ungdom-aldersguide' };
SOURCES.xxno = { org: 'Inspirerat av XXL Norge – morsomme fotballøvelser', title: 'Egna övningar utifrån idéer', url: 'https://www.xxl.no/tips/gc/inspirasjon/sport-og-ballspill/morsomme-fotballovelser' };
SOURCES.sdad = { org: 'Inspirerat av SoccerDaddy (övningsteman)', title: 'Egna övningar utifrån idéer', url: 'https://www.soccerdaddy.net/drills' };
SOURCES.ctla = { org: 'Inspirerat av Controla (träningsteman)', title: 'Egna övningar utifrån idéer', url: 'https://controla.club/herramientas/entrenamientos-futbol' };
const _V15 = (src, o) => Object.assign({ style: 'web', src, phase: 'Anfall', stage: 'Speluppbyggnad', ages: '9+' }, o);
const AV15 = 'Komma till avslut och göra mål';
/* CoachTruly – svenska */
_X('ct01', 'ssg', { na: 3, nb: 3, goals: 'small', st: [_L(15, 22, 85, 22), _L(15, 42, 85, 42)], caps: ['3 mot 3, en spelare per korridor', 'Två bollar i spel samtidigt', 'Stanna i din korridor', 'Passa över korridorerna', 'Mål'] }, _V15('ctsv', { name: 'Korridorkaos – två bollar', cat: 'spel', type: 'Smålagsspel', min: 6, max: 8, orig: 'Yta 20 × 30 m i tre korridorer på längden, fyra minimål.', org: 'Tre mot tre, varje spelare äger sin korridor. Två bollar spelas samtidigt.', rules: 'Ingen får lämna sin korridor. Mål med en boll räknas bara om den andra bollen inte ligger på egen planhalva. Byt korridor varje omgång på tre minuter.', points: ['Skanna – var är båda bollarna?', 'Snabba beslut, två touch', 'Prata med grannen i korridoren'] }));
_X('ct02', 'ssg', { na: 5, nb: 5, gk: true, caps: ['Mål – nu börjar klockan', 'Håll nollan i 30 sekunder', 'Då räknas målet', 'Släpper ni in – målet stryks', 'Mål'] }, _V15('ctsv', { name: 'Försvara målet – 30-sekundersregeln', cat: 'def', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Smålagsspel', ages: '11+', min: 10, max: 14, orig: 'Plan 30 × 40 m, två mål med målvakter.', org: 'Fem mot fem.', rules: 'Ett mål blir godkänt först om laget inte släpper in inom 30 sekunder. Släpper laget in stryks målet och motståndarna får sitt mål direkt. Tränaren räknar högt.', points: ['Snabb omställning till försvar efter mål', 'Kompakt och lugnt försvar', 'Vem säkrar bakom bollen?'] }));
_X('ct03', 'ssg', { na: 4, nb: 4, goals: 'small', caps: ['Varje passning höjer målets värde', '1 passning = 1 poäng, 5 passningar = 5', 'Tappad boll – nollställt', 'Våga vänta eller skjut tidigt?', 'Mål'] }, _V15('ctsv', { name: 'Värdemålet – passningar höjer priset', cat: 'poss', type: 'Smålagsspel', min: 6, max: 10, orig: 'Yta 20 × 25 m, två eller fyra småmål.', org: 'Fyra mot fyra.', rules: 'Målet är värt lika många poäng som antalet passningar i följd innan avslutet (max 6). Vid bollförlust nollställs räkningen. Laget räknar högt.', points: ['Tålamod i innehavet', 'När ska vi gå på mål?', 'Rörelse för att bli spelbar'] }));
_X('ct04', 'pass', { pts: [[30, 44], [56, 34], [66, 14]], def: [[50, 24], [62, 24]], seq: [0, 1, 2], shot: [50, 3], st: [_G(50, 3), _C(44, 24), _C(56, 24), _C(68, 24)], caps: ['Koner är backlinjen', 'Mittfältaren har bollen', 'Anfallaren väntar – starta när bollen kan slås', 'Igenom i rätt läge – avslut'] }, _V15('ctsv', { name: 'Tajma löpningen – bakom backlinjen', cat: 'fin', stage: AV15, type: 'Avslutsövning', ages: '11+', min: 4, max: 12, orig: 'Konlinje som backlinje ca 25 m från mål, målvakt.', org: 'Passare med boll, anfallare i höjd med konerna.', rules: 'Anfallaren får inte vara förbi konlinjen när passningen slås – då är det offside och nästa på tur. Rätt tajmad löpning ger avslut. Två anfallare: den ena går i djupet, den andra möter.', points: ['Böj löpningen – stå inte still på linjen', 'Läs passarens kropp', 'Första touch mot mål'] }));
/* CoachTruly – engelska */
_X('ct05', 'shoot', { caps: ['Ryggen mot målen', 'Tränaren ropar en färg', 'Vänd och skjut i rätt mål', 'Nästa'] }, _V15('cten', { name: 'Vänd och välj rätt mål', cat: 'fin', stage: AV15, type: 'Avslutsövning', min: 4, max: 14, orig: 'Tre små mål i olika färger 12–16 m bort.', org: 'Spelaren står med ryggen mot målen och får bollen av tränaren.', rules: 'I samma stund som passningen slås ropar tränaren färgen. Spelaren vänder och avslutar i det målet. Poäng för rätt mål, dubbelt för vändning på första touchen.', points: ['Titta över axeln innan bollen kommer', 'Öppen kropp i mottagningen', 'Avslut på andra touchen'] }));
_X('ct06', 'cross', { def: false, caps: ['Spel in i fötterna på nian', 'Läggning till tredje man', 'Ut på kanten', 'Inlägg – två löpare', 'Mål'] }, _V15('cten', { name: 'Tredje man till kant och inlägg', cat: 'fin', stage: AV15, type: 'Avslutsövning', ages: '11+', min: 6, max: 14, orig: 'Planhalva, mål med målvakt.', org: 'Back spelar in till anfallare som lägger av till inkommande mittfältare.', rules: 'Mittfältaren spelar ut till kanten. Ytter lägger in, anfallaren och mittfältaren attackerar nära och bortre stolpen. Rotera positioner.', points: ['Läggning i löpriktningen', 'Ytterns tidiga inlägg', 'En nära, en bortre stolpe'] }));
_X('ct07', 'pass', { pts: [[20, 20], [40, 44], [60, 20], [80, 44], [50, 32]], seq: [0, 1, 2, 3, 4, 0], follow: true, st: [_Z(12, 10, 76, 44)], caps: ['Alla har ett nummer', 'Passa alltid till nästa nummer', 'Rör dig efter passningen', 'Två bollar samtidigt', 'Ny ordning'] }, _V15('cten', { name: 'Nummerkedjan i rörelse', cat: 'pass', type: 'Passningsövning', ages: '8+', min: 5, max: 12, orig: 'Ruta 20 × 25 m, en eller två bollar.', org: 'Spelarna numreras och rör sig fritt i ytan.', rules: 'Bollen går alltid till nästa nummer (1 till 2 till 3 …). Efter passningen flyttar man sig. Variant: lägg till boll nummer två, eller vänd ordning på signal.', points: ['Vet var nästa spelare är innan du får bollen', 'Passa framför löparen', 'Rör dig till ny yta'] }));
_X('ct08', 'lek', { n: 8, chasers: 0, zone: [24, 10, 52, 44], st: [_C(34, 20), _C(40, 30), _C(46, 22), _C(52, 36), _C(58, 26), _C(64, 40), _C(36, 42), _C(62, 16)], caps: ['Konskog i mitten', 'Par passar genom skogen', 'Träff på kon = minuspoäng', 'Flest passningar på en minut'] }, _V15('cten', { name: 'Konskogen – passa utan att nudda', cat: 'pass', type: 'Passningsövning', ages: '7+', min: 2, max: 20, orig: 'Ruta 15 × 20 m full av koner, par med en boll.', org: 'Paren står på var sin sida om skogen.', rules: 'Passningarna ska gå genom skogen utan att röra någon kon. Ett poäng per lyckad passning, minus ett vid träff. Flytta längre isär när det går bra.', points: ['Hitta luckan', 'Insidan och lagom kraft', 'Mottagning åt rätt håll för nästa passning'] }));
/* EA SPORTS FC Futures – skill games */
_X('ea01', 'shoot', { caps: ['Målet delat i zoner med västar', 'Hörnen 3 poäng, sidorna 2, mitten 1', 'Fem skott var', 'Högst poäng vinner'] }, _V15('eafc', { name: 'Skill game: måltavlan', cat: 'fin', stage: AV15, type: 'Avslutsövning', ages: '8+', min: 2, max: 12, orig: 'Mål utan målvakt med västar som delar in det i zoner. Skottlinje 10–16 m.', org: 'Som skill game i FC-spelet: placering före kraft.', rules: 'Fem skott per spelare, poäng efter zon. Omgång två: bara svaga foten. Omgång tre: skott efter vändning.', points: ['Titta upp och välj zon', 'Insidan för placering', 'Stödfoten mot målet'] }));
_X('ea02', 'lek', { n: 6, chasers: 0, zone: [20, 8, 60, 48], st: [_C(30, 16), _C(33, 16), _C(64, 20), _C(67, 20), _C(46, 32), _C(49, 32), _C(28, 46), _C(31, 46), _C(66, 46), _C(69, 46)], caps: ['Numrerade portar', 'Dribbla genom i nummerordning', 'Tiden går', 'Slå ditt rekord'] }, _V15('eafc', { name: 'Skill game: portjakten mot klockan', cat: 'duel', type: 'Teknik och samarbete', ages: '7+', min: 1, max: 12, orig: 'Fem till sju portar med nummer, en boll var.', org: 'En eller två spelare åt gången kör banan.', rules: 'Dribbla genom portarna i nummerordning så snabbt som möjligt. Missad port = två sekunders straff. Ny bana varje omgång. Variant: bara vänster fot, eller en jagare.', points: ['Korta touch nära portarna', 'Längre touch på raka sträckor', 'Huvudet upp – var är nästa port?'] }));
_X('ea03', 'pass', { pts: [[50, 54], [30, 34], [70, 26], [50, 10]], seq: [0, 1, 0, 2, 0, 3], st: [_Z(24, 28, 12, 12), _Z(64, 20, 12, 12), _Z(44, 4, 12, 12)], caps: ['Tre målzoner på olika avstånd', 'Kort zon 1 poäng', 'Mellan 2 poäng', 'Lång 3 poäng'] }, _V15('eafc', { name: 'Skill game: passningsmålen', cat: 'pass', type: 'Passningsövning', ages: '9+', min: 2, max: 12, orig: 'Tre rutor 4 × 4 m på 10, 20 och 30 m avstånd.', org: 'Passaren slår mot valfri zon. Bollen måste stanna i zonen.', rules: 'Poäng efter avstånd. Tio bollar per spelare. Variant: en mottagare står i zonen och måste ta emot inne i rutan.', points: ['Rätt kraft för rätt avstånd', 'Lång passning: vristen och följ igenom', 'Precision före kraft'] }));
_X('ea04', 'duel', { to: 'line', caps: ['Anfallaren vill igenom porten', 'Försvararen håller stängt', 'Klarar du 10 sekunder – poäng', 'Byt roller'] }, _V15('eafc', { name: 'Skill game: håll porten stängd', cat: 'duel', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Duell (1 mot 1, 2 mot 2)', min: 2, max: 16, orig: 'Kanal 10 × 15 m med en port i ena änden.', org: 'Anfallare med boll mot en försvarare.', rules: 'Försvararen får poäng om anfallaren inte kommit igenom porten på 10 sekunder eller om bollen vinns. Anfallaren får poäng för att ta sig igenom.', points: ['Sidställd – styr åt ena hållet', 'Tålamod, inte hugga', 'Rätt avstånd: en armlängd'] }));
/* FotbollsCoach AI – åldersguide */
_X('ag01', 'lek', { n: 8, chasers: 1, zone: [20, 8, 60, 48], caps: ['6–7 år: tre lekar à fem minuter', 'Boll per barn hela tiden', 'Kort förklaring – mycket spel', 'Avsluta med 3 mot 3'] }, _V15('fcag', { name: 'Åldersstegen 6–7 år: bollkalaset', cat: 'lek', type: 'Lek med boll', ages: '5+', min: 6, max: 20, orig: 'Liten yta, en boll per barn, koner.', org: 'Tre korta lekar i rad, max 30 sekunders förklaring per lek, sedan smålagsspel.', rules: 'Lek 1: dribbla och stoppa med sulan på signal. Lek 2: en jagare försöker peta bort bollar. Lek 3: alla skjuter på tränaren som "rörligt mål". Sist 3 mot 3 utan målvakt.', points: ['Många touch per barn', 'Korta moment', 'Beröm försök, inte bara lyckanden'] }));
_X('ag02', 'ssg', { na: 6, nb: 6, gk: true, st: [_L(15, 22, 85, 22)], caps: ['14 år: vänd spelet först', 'Spelvändning = avslut tillåtet', 'Försvaret pressar direkt', 'Avslut under press', 'Mål'] }, _V15('fcag', { name: 'Åldersstegen 14 år: vänd och avsluta under press', cat: 'fin', stage: AV15, type: 'Spelövning med riktning', ages: '13+', level: 'B', min: 12, max: 16, orig: 'Plan 40 × 50 m, två mål med målvakter.', org: 'Sex mot sex.', rules: 'Ett lag får bara skjuta efter att ha bytt kant minst en gång i anfallet. Försvarande lag får alltid pressa med två spelare på bollen. Mål efter avslut på högst två touch räknas dubbelt.', points: ['Snabb spelvändning via mitten eller bakåt', 'Avslut innan pressen hinner fram', 'Försvaret: kliv tillsammans'] }));
/* XXL Norge */
_X('xn01', 'lek', { n: 10, chasers: 2, chLabel: 'H', zone: [20, 8, 60, 48], caps: ['Två häxor jagar', 'Fångad = stel med boll i händerna', 'Befrias av ett väggspel', 'Byt häxor'] }, _V15('xxno', { name: 'Stela häxan – befria med väggspel', cat: 'pass', type: 'Lek och reaktion', ages: '6+', min: 8, max: 20, orig: 'Ruta 20 × 20 m, bollar till alla utom häxorna.', org: 'Häxorna jagar dem som dribblar.', rules: 'Den som blir fångad står stel och håller bollen. En kompis befriar genom att passa till den stela som spelar tillbaka med foten. Byt häxor varje minut.', points: ['Se vem som behöver hjälp', 'Kort, exakt passning', 'Fly med huvudet upp'] }));
_X('xn02', 'shoot', { caps: ['Snurra fem varv runt en kon', 'Dribbla fram', 'Skjut på mål', 'Garanterat skratt'] }, _V15('xxno', { name: 'Snurra och skjut', cat: 'lek', stage: AV15, type: 'Lek och stafett', ages: '5+', min: 4, max: 20, orig: 'En kon per led och ett mål.', org: 'Två led tävlar.', rules: 'Spelaren springer fem varv runt sin kon, tar bollen och skjuter. Poäng per mål. Kort och roligt – bra som avslutning. Använd mjukt underlag och gott om plats runt konerna.', points: ['Hitta balansen först', 'Titta på bollen när du skjuter', 'Ha kul'] }));
_X('xn03', 'duel', { to: 'goal', extraA: true, caps: ['Två par med ryggen mot tränaren', 'Bollen kommer bakifrån', 'Reagera – 2 mot 2', 'Avslut'] }, _V15('xxno', { name: 'Reaktorn 2 mot 2', cat: 'duel', stage: AV15, type: 'Duell (1 mot 1, 2 mot 2)', ages: '9+', min: 4, max: 16, orig: 'Yta 20 × 25 m, ett mål med målvakt.', org: 'Två par står med ryggen mot tränaren som rullar eller kastar in en boll.', rules: 'När spelarna ser eller hör bollen reagerar de och spelar 2 mot 2. Laget som vinner bollen anfaller målet. Max 20 sekunder.', points: ['Reagera på ljud och syn', 'Samarbete direkt', 'Avsluta snabbt'] }));
/* SoccerDaddy – teman */
_X('dd01', 'lek', { n: 8, chasers: 0, zone: [24, 10, 52, 44], caps: ['Sula – insida – utsida – sula', '20 touch på 20 sekunder', 'Byt fot', 'Räkna dina rader'] }, _V15('sdad', { name: 'Bollmästaren 20/20', cat: 'lek', type: 'Teknik och samarbete', ages: '6+', min: 1, max: 30, orig: 'En boll per spelare, eget utrymme.', org: 'Alla jobbar på stället i intervaller.', rules: 'Fem bollmästarrörelser à 20 sekunder: sultapp, sulrulla in–ut, insida–insida, V-drag, rulla och stopp. 10 sekunders vila mellan. Räkna touch och försök slå förra veckan.', points: ['Lätta fötter, på tå', 'Båda fötterna', 'Blicken upp ibland'] }));
_X('dd02', 'relay', { goal: true, caps: ['Snabba fötter i stegen', 'Ta bollen', 'Två touch', 'Avslut'] }, _V15('sdad', { name: 'Snabba fötter till avslut', cat: 'fin', stage: AV15, type: 'Avslutsövning', ages: '8+', min: 4, max: 14, orig: 'Koordinationsstege eller koner i rad, en boll 3 m efter och ett mål med målvakt.', org: 'Spelarna kör stegen och avslutar.', rules: 'Variera fotarbetet: en fot per ruta, två fötter, sidled, in–ut. Efter stegen: max två touch och skott. Lag tävlar om flest mål.', points: ['Snabba, korta steg', 'Behåll balansen till bollen', 'Avslut före du tappar fart'] }));
_X('dd03', 'rondo', { out: 3, inn: 1, size: 14, caps: ['3 mot 1 i liten triangel', 'Ta emot på första touchen bort från press', 'Passa på andra', 'Rör dig för vinkel', 'Förlorar du – in i mitten', 'Fortsätt'] }, _V15('sdad', { name: 'Första touchen bort från pressen', cat: 'pass', type: 'Rondo', ages: '8+', min: 4, max: 12, orig: 'Ruta 6 × 6 m.', org: 'Tre mot en.', rules: 'Max två touch: första touchen ska alltid gå bort från försvararen. Den som tappar går in i mitten. Tio passningar = poäng.', points: ['Titta på försvararen innan bollen kommer', 'Mottagning med bakre foten', 'Vinkel: inte i linje med försvararen'] }));
/* Controla – teman */
_X('cl01', 'ssg', { na: 6, nb: 6, gk: true, caps: ['Spel 6 mot 6', 'Tränaren ropar "Hem!"', 'Laget utan boll faller tillbaka bakom bollen', 'Inom fem sekunder', 'Mål'] }, _V15('ctla', { name: 'Hem på signal – organiserad reträtt', cat: 'def', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Smålagsspel', ages: '11+', min: 12, max: 16, orig: 'Plan 40 × 50 m, två mål.', org: 'Sex mot sex.', rules: 'När tränaren ropar "Hem!" ska laget utan boll ta sig bakom bollen inom fem sekunder. Lyckas de inte får motståndarna ett extra poäng. Variant: tränaren ropar laget med boll – då ska de byta kant.', points: ['Spring mot eget mål, inte mot bollen', 'Närmsta pressar, övriga faller', 'Kompakt bakom bollen'] }));
_X('cl02', 'rondo', { out: 5, inn: 2, size: 26, caps: ['5 mot 2 med pivot i mitten', 'Spel genom pivoten = 2 poäng', 'Pivoten vänder eller lägger av', 'Max två touch', 'Bollvinst – byt', 'Fortsätt'] }, _V15('ctla', { name: 'Rondo med pivot i mitten', cat: 'poss', type: 'Rondo', ages: '11+', min: 7, max: 10, orig: 'Ruta 12 × 12 m.', org: 'Fyra ytterspelare och en pivot i mitten mot två försvarare.', rules: 'Passning runt = 1 poäng per fem i rad. Passning genom pivoten som går vidare = 2 poäng. Den som tappar byter med försvararen.', points: ['Pivoten skannar före mottagning', 'Ytterspelarna öppnar linjen till mitten', 'Snabb runt när mitten är stängd'] }));
_X('cl03', 'ssg', { na: 3, nb: 2, goals: 'small', st: [_L(70, 3, 70, 61)], caps: ['Press på kanten 3 mot 2', 'Styr mot sidlinjen', 'Två pressar, en täcker', 'Bollvinst – kontra', 'Mål'] }, _V15('ctla', { name: 'Kantpressen 3 mot 2', cat: 'press', phase: 'Försvar', stage: 'Återerövring', type: 'Överlägsenhet (t.ex. 3 mot 2)', ages: '11+', min: 5, max: 10, orig: 'Kantkanal 15 × 30 m med två minimål i ena änden och en port i andra.', org: 'Tre pressare mot två bollhållare som ska ta sig igenom porten.', rules: 'Pressarna får poäng för bollvinst och mål i minimålen. Bollhållarna får poäng för att dribbla eller passa genom porten. Byt roller efter fem anfall.', points: ['Använd sidlinjen som extra försvarare', 'Första pressaren stänger insidan', 'Kontra direkt efter bollvinst'] }));
_X('cl04', 'pass', { pts: [[20, 50], [50, 50], [30, 14], [80, 14]], seq: [0, 1, 2, 3], follow: true, st: [_C(20, 50), _C(50, 50), _C(30, 14), _C(80, 14)], caps: ['Kort passning', 'Lång diagonal', 'Kort igen', 'Följ din passning'] }, _V15('ctla', { name: 'Z-passningen – kort, lång, kort', cat: 'pass', type: 'Passningsövning', ages: '11+', min: 5, max: 12, orig: 'Fyra koner i ett Z, 10 m korta och 30 m långa sträckor.', org: 'Spelare vid varje kon.', rules: 'Bollen går kort, långt diagonalt och kort. Alla följer sin passning. Variant: två bollar samtidigt, eller lång passning på första touchen.', points: ['Öppen kropp för den långa passningen', 'Vristen och följ igenom', 'Mottagning i rörelse'] }));
_X('cl05', 'relay', { caps: ['Dribbla 20 m i högt tempo', 'Vänd', 'Jogga tillbaka med bollen', 'Vila 10 sek – igen'] }, _V15('ctla', { name: 'Yo-yo med boll', cat: 'lek', type: 'Lek och stafett', ages: '13+', min: 2, max: 30, orig: 'Linjer med 20 m mellan, en boll per spelare.', org: 'Alla startar samtidigt på linjen.', rules: 'Snabb dribbling 20 m, vändning, kontrollerad jogg tillbaka och 10 sekunders vila. 6–10 repetitioner i två serier. Belastningen ökar genom kortare vila.', points: ['Kontrollera bollen även när du är trött', 'Vändning med sula eller insida', 'Andas på vilan'] }));

/* ---------- Visa för spelarna (helskärm) ---------- */
let wakeLock = null;
let BOARD_ID = null;
function openBoard(ex) {
  BOARD_ID = ex.id;
  const root = $('#board-root'); const sid = 'bd-' + ex.id; const hasMoves = (ex.sketch || []).some(e => ['pass', 'run', 'drib'].includes(e.t));
  root.innerHTML = '<div class="board" role="dialog" aria-label="Visa för spelarna"><div class="board-in">' +
    '<div class="spread"><span class="board-k">' + esc(ex.phase + (ex.stage ? ' · ' + ex.stage : '')) + '</span><button type="button" class="board-close" data-a="closeBoard">Stäng</button></div>' +
    '<h2 class="board-h">' + esc(ex.name) + '</h2>' + (ex.division ? '<div class="board-div num">' + esc(ex.division) + '</div>' : '') +
    animBlock(ex, 'bd-' + ex.id, { noStatus: true }) + kitRow(ex) +
    (ex.rules ? '<div><div class="board-k">Regler</div><p class="board-p">' + esc(ex.rules) + '</p></div>' : '') +
    ((ex.coachingPoints || []).length ? '<div><div class="board-k">Tänk på</div><ul class="board-ul">' + ex.coachingPoints.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul></div>' : '') +
    '</div></div>';
  document.body.style.overflow = 'hidden';
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => wakeLock = l).catch(() => { }); } catch (e) { }
}
function closeBoard() { if (ACT && ACT.u.startsWith('bd-')) { animPause(); ACT = null; } BOARD_ID = null; $('#board-root').innerHTML = ''; document.body.style.overflow = ''; try { if (wakeLock) wakeLock.release(); } catch (e) { } wakeLock = null; }

/* ---------- Ändra antal spelare (dialog) ---------- */
let ADAPT = null;
function openAdapt(ex) {
  ADAPT = { id: ex.id, n: ST.n !== ex.players ? ST.n : ex.players, gk: ST.n !== ex.players ? ST.gk : (ex.gk ?? ST.gk) };
  renderAdapt();
}
function renderAdapt() {
  const ex = findEx(ADAPT.id); if (!ex) return closeAdapt();
  $('#modal-root').innerHTML = '<div class="modal-wrap" data-a="modalBg"><div class="modal" role="dialog" aria-modal="true" aria-label="Ändra antal spelare"><div class="spread"><h2>Ändra antal spelare</h2><button type="button" class="btn sm ghost" data-a="closeAdapt">Stäng</button></div><p class="muted">"' + esc(ex.name) + '" är gjord för ' + (ex.players || '?') + ' spelare. Hur många har du nu?</p>' +
    '<div class="spread"><b>Spelare</b><span class="stepper"><button type="button" data-a="adN" data-d="-1" aria-label="Färre">−</button><output class="num">' + ADAPT.n + '</output><button type="button" data-a="adN" data-d="1" aria-label="Fler">+</button></span></div>' +
    '<div class="spread"><b>Varav målvakter</b><span class="stepper"><button type="button" data-a="adG" data-d="-1" aria-label="Färre">−</button><output class="num">' + ADAPT.gk + '</output><button type="button" data-a="adG" data-d="1" aria-label="Fler">+</button></span></div>' +
    '<button type="button" class="btn primary big" data-a="doAdapt">' + IC_SPARK + 'Anpassa övningen</button></div></div>';
}
function closeAdapt() { ADAPT = null; $('#modal-root').innerHTML = ''; }

/* ---------- Händelser ---------- */
function readExtra() { const e = $('#extra'); if (e) ST.extra = e.value; }
function asText(ex) {
  const L = [ex.name + ' (' + ex.phase + (ex.stage ? ' – ' + ex.stage : '') + ', ' + ex.minutes + ' min)', [ex.division, ex.area].filter(Boolean).join(' · '), ''];
  if (ex.explanation) L.push('Förklaring: ' + ex.explanation);
  if ((ex.criteria || []).length) L.push('Spelkriterier: ' + ex.criteria.join(' | '));
  L.push('', 'Organisation: ' + ex.organisation);
  if (ex.setup) L.push('Uppställning: ' + ex.setup);
  if (ex.equipment) L.push('Material: ' + ex.equipment);
  L.push('Regler: ' + ex.rules);
  const bt = ex.basedOn && bankById(ex.basedOn); if (bt && SOURCES[bt.src]) L.push('Bygger på: ' + bt.name + ' (' + SOURCES[bt.src].org + ')');
  if (ex.work) L.push('Arbete och vila: ' + ex.work);
  if ((ex.coachingPoints || []).length) L.push('', 'Coachpunkter:', ...ex.coachingPoints.map(c => '• ' + c));
  if ((ex.questions || []).length) L.push('Fråga spelarna:', ...ex.questions.map(c => '• ' + c));
  if (ex.easier) L.push('', 'Lättare: ' + ex.easier); if (ex.harder) L.push('Svårare: ' + ex.harder);
  return L.join('\n');
}
const A = {
  n: el => { ST.n = Math.max(2, Math.min(40, ST.n + Number(el.dataset.d))); if (ST.gk > ST.n - 2) ST.gk = Math.max(0, ST.n - 2); persist(); render(); },
  setn: el => { ST.n = Number(el.dataset.v); if (ST.gk > ST.n - 2) ST.gk = Math.max(0, ST.n - 2); persist(); render(); },
  gk: el => { ST.gk = Math.max(0, Math.min(Math.min(4, ST.n - 2), ST.gk + Number(el.dataset.d))); persist(); render(); },
  phase: el => { ST.phase = el.dataset.k; ST.stage = ''; ST.rot = 0; persist(); render(); },
  stage: el => { ST.stage = el.dataset.v; ST.rot = 0; persist(); render(); },
  mode: el => { readExtra(); ST.mode = el.dataset.v; persist(); render(); },
  set: el => { readExtra(); ST[el.dataset.k] = el.dataset.k === 'minutes' ? Number(el.dataset.v) : el.dataset.v; ST.moreOpen = true; persist(); render(); },
  view: el => { ST.view = el.dataset.v; persist(); render(); window.scrollTo(0, 0); },
  edit: () => { ST.editOpen = true; render(); window.scrollTo(0, 0); },
  closeEdit: () => { readExtra(); ST.editOpen = false; persist(); render(); },
  savedFilter: el => { ST.savedFilter = el.dataset.k; persist(); render(); },
  bankFilter: el => { ST.bankFilter = el.dataset.k; persist(); render(); },
  bankStyle: el => { ST.bankStyle = el.dataset.k; persist(); render(); },
  style: el => { readExtra(); ST.style = el.dataset.k; persist(); render(); },
  fromBank: el => { const b = bankById(el.dataset.id); if (!b || isBusy()) return; markUsed(b.id); ST.view = 'make'; ST.editOpen = false; persist(); generate(1, null, [{ phase: b.phase, stage: b.stage, type: b.type, tpl: b.id }]); setTimeout(() => window.scrollTo(0, document.body.scrollHeight), 80); toast('Anpassar ' + b.name + ' till ' + ST.n + ' spelare'); },
  go: () => { readExtra(); persist(); if (ST.mode === 'prog') generateProg(); else generate(3); window.scrollTo(0, 0); },
  more: () => { if (ST.mode === 'prog') generateProg(); else generate(3); },
  like: el => { const ex = findEx(el.dataset.id); if (ex) { generate(2, ex); toast('Skapar två varianter av ' + ex.name); } },
  retry: el => { const i = ST.results.findIndex(r => r.id === el.dataset.id); if (i < 0) return; const spec = ST.results[i].spec; ST.results.splice(i, 1); if (!batchCtl || batchCtl.signal.aborted) batchCtl = new AbortController(); const job = { id: 'job-' + uid(), pending: true, spec }; ST.results.splice(i, 0, job); renderResults(); useCap('sample').then(s => { if (s) runJob(job, s).then(() => { persist(); render(); }); else replaceItem(job.id, { id: job.id, failed: true, spec, err: 'AI är inte tillgängligt här.' }); }); },
  dismiss: el => removeItem(el.dataset.id),
  stop: () => { if (batchCtl) batchCtl.abort(); },
  clear: () => { if (isBusy()) return; if (A.clear.armed) { ST.results = []; errMsg = ''; ST.editOpen = true; OPEN.clear(); persist(); render(); A.clear.armed = false; toast('Listan är rensad. Sparade övningar finns kvar.'); } else { A.clear.armed = true; toast('Tryck på Rensa igen för att tömma listan'); setTimeout(() => A.clear.armed = false, 3000); } },
  toggle: el => { const id = el.dataset.id; if (OPEN.has(id)) OPEN.delete(id); else OPEN.add(id); if (ST.view === 'saved') render(); else renderResults(); },
  fav: el => { const ex = findEx(el.dataset.id); if (!ex) return; if (SAVED[ex.id] && !SAVED[ex.id].removed) { unsaveFav(ex.id); toast('Borttagen från favoriter'); } else { saveFav(ex); toast('Tillagd i favoriter'); } if (ST.view !== 'make' || ST.editOpen) render(); else renderResults(); const tb = document.querySelector('[data-a="view"][data-v="saved"]'); if (tb) tb.textContent = 'Favoriter (' + savedList().length + ')'; },
  copy: async el => { const ex = findEx(el.dataset.id); if (!ex) return; try { await navigator.clipboard.writeText(asText(ex)); toast('Övningen är kopierad'); } catch (e) { toast('Kunde inte kopiera på den här enheten'); } },
  anim: el => animateSvg(el.dataset.svg, findEx(el.dataset.id), el),
  show: el => { const ex = findEx(el.dataset.id); if (ex) openBoard(ex); },
  closeBoard: () => closeBoard(),
  aplay: el => { const u = el.dataset.u; if (ACT && ACT.u === u && ACT.playing) animPause(); else animStart(u, el.dataset.id); },
  astep: el => { const u = el.dataset.u; if (!ACT || ACT.u !== u) { animStart(u, el.dataset.id, 0); } animPause(); const n = ACT.F.length; ACT.t = Math.max(0, Math.min(n - 1, (Number(el.dataset.d) > 0 ? Math.floor(ACT.t + 1e-6) + 1 : Math.ceil(ACT.t - 1e-6) - 1))); animDraw(); setBtn(); },
  aspeed: el => { const u = el.dataset.u; if (!ACT || ACT.u !== u) { animStart(u, el.dataset.id, 0); animPause(); } ACT.speed = ACT.speed === 1 ? .5 : ACT.speed === .5 ? 2 : 1; setBtn(); },
  mkAnim: el => { const ex = findEx(el.dataset.id); if (ex) requestAnim(ex); },
  bankAnim: el => { const b = bankById(el.dataset.id); if (b && !ST.bankAnimBusy) requestBankAnim(b); },
  adaptOpen: el => { const ex = findEx(el.dataset.id); if (ex) openAdapt(ex); },
  closeAdapt: () => closeAdapt(),
  modalBg: (el, e) => { if (e.target === el) closeAdapt(); },
  adN: el => { ADAPT.n = Math.max(2, Math.min(40, ADAPT.n + Number(el.dataset.d))); if (ADAPT.gk > ADAPT.n - 2) ADAPT.gk = Math.max(0, ADAPT.n - 2); renderAdapt(); },
  adG: el => { ADAPT.gk = Math.max(0, Math.min(Math.min(4, ADAPT.n - 2), ADAPT.gk + Number(el.dataset.d))); renderAdapt(); },
  doAdapt: () => { const a = ADAPT; closeAdapt(); adaptExercise(a.id, a.n, a.gk); },
};
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el) return; const fn = A[el.dataset.a]; if (fn) fn(el, e); });
document.addEventListener('toggle', e => { if (e.target.matches && e.target.matches('details.more')) ST.moreOpen = e.target.open; }, true);
document.addEventListener('input', e => { if (e.target.id === 'extra') { ST.extra = e.target.value; persist(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (DR) return; if ($('#board-root').innerHTML) closeBoard(); else if (ADAPT) closeAdapt(); } });

/* ---------- Kategorier ---------- */
const CATS = [
  ['lek', 'Lekar och reaktion', 'Lekfulla övningar med sprint, reaktion och mycket skratt. Passar som uppvärmning och för de yngsta.'],
  ['pass', 'Passningar', 'Passningsmönster med koner och käppar: tillslag, mottagning, väggspel och löpningar.'],
  ['poss', 'Possession och rondos', 'Hålla bollen mot jagare: rondos, positionsspel och bollinnehav.'],
  ['duel', 'Dueller och dribbling', '1 mot 1, 2 mot 2 och att ta sig förbi en motståndare med bollen.'],
  ['fin', 'Avslut', 'Komma till lägen och göra mål: avslutsövningar och anfall i överlägsenhet.'],
  ['spel', 'Spelövningar och smålagsspel', 'Spel med riktning, smålagsspel och matchlikt spel.'],
  ['press', 'Press och omställning', 'Vinna tillbaka bollen, pressa uppbyggnad och agera direkt vid bollförlust.'],
  ['def', 'Försvara mål', 'Försvara straffområdet: inlägg, djup i backlinjen och 1 mot 1 mot mål.'],
];
const CAT_OVR = { t06: 'spel', s03: 'poss' };
function catOf(b) {
  if (b.cat) return b.cat;
  if (CAT_OVR[b.id]) return CAT_OVR[b.id];
  const t = b.type || '', s = b.stage || '';
  if (/^Lek|Teknik och samarbete/.test(t)) return 'lek';
  if (/Passningsövning/.test(t)) return 'pass';
  if (s === 'Förhindra och rädda avslut') return 'def';
  if (/^Duell/.test(t)) return 'duel';
  if (['Återerövring', 'Förhindra speluppbyggnad', 'Omställning till försvar'].includes(s)) return 'press';
  if (/Rondo|Positionsspel/.test(t)) return 'poss';
  if (/Avslutsövning/.test(t) || s === 'Komma till avslut och göra mål') return 'fin';
  return 'spel';
}
const catName = k => (CATS.find(c => c[0] === k) || [, ''])[1];
var bankBrowseHTML; /* äldre version borttagen, den aktuella definieras längre ner */
Object.assign(A, {
  bankGroup: el => { ST.bankGroup = el.dataset.k; persist(); render(); },
  bankCat: el => { ST.bankCat = el.dataset.k; persist(); render(); },
});

