/* ============ Animationer för övningar som saknade både film och animation ============
 * Bara övningar med ett eget, skrivet upplägg (organisation och regler) har fått animation.
 * Varje steg följer övningens text. Inget upplägg är påhittat: där texten inte säger något
 * (t.ex. exakt antal i en grupp) visas ett exempel och bildtexten följer instruktionens ordalydelse.
 * Övningar utan boll (löpning, koordination, lek) visar ingen boll (noBall).
 */

/* ---- Skadeförebyggande uppvärmning ---- */
_AN('wb08', [
  _Z(20, 13, 60, 11), _Z(20, 40, 60, 11),
  _C(20, 13), _C(80, 13), _C(20, 24), _C(80, 24), _C(20, 40), _C(80, 40), _C(20, 51), _C(80, 51),
], { a1: [17, 16], a2: [17, 19], a3: [17, 22], b1: [17, 43], b2: [17, 46], b3: [17, 49] }, [
  ['Två korridorer à 20 meter, en grupp i varje.', {}, null],
  ['Rörelse längs korridoren – först jogg.', { a1: [78, 16], a2: [72, 19], a3: [66, 22], b1: [78, 43], b2: [72, 46], b3: [66, 49] }, null],
  ['Jogga tillbaka på utsidan av korridoren.', { a1: [50, 9], a2: [58, 9], a3: [66, 9], b1: [50, 55], b2: [58, 55], b3: [66, 55] }, null],
  ['Tillbaka vid start. Nästa rörelse: jockey bakåt.', { a1: [17, 16], a2: [17, 19], a3: [17, 22], b1: [17, 43], b2: [17, 46], b3: [17, 49] }, null],
  ['Jockey bakåt genom korridoren.', { a1: [60, 16], a2: [54, 19], a3: [48, 22], b1: [60, 43], b2: [54, 46], b3: [48, 49] }, null],
  ['Sedan skipping, hälkick, höga knän, korssteg och breda steg. Minst två varv per rörelse.', { a1: [78, 16], a2: [74, 19], a3: [70, 22], b1: [78, 43], b2: [74, 46], b3: [70, 49] }, null],
]);
ANIMS.wb08.noBall = true;

_AN('us02', [
  _C(24, 16), _C(34, 16),
  _C(70, 12), _C(70, 24),
  _C(64, 46), _C(76, 46),
  _C(22, 46), _C(28, 46), _C(34, 46),
], { a1: [24, 20], a2: [72, 12], a3: [64, 50], a4: [18, 46] }, [
  ['Fyra stationer med två eller tre koner 3 meter isär. 30 sekunder per station.', {}, null],
  ['Sidled och tangera konen · Fram och bak med vridning · Hopp och sidsprint · Hopp över tre koner.', { a1: [34, 20], a2: [72, 24], a3: [76, 50], a4: [25, 45] }, null],
  ['Tillbaka åt andra hållet – låg tyngdpunkt och snabba fotisättningar.', { a1: [24, 20], a2: [72, 12], a3: [64, 50], a4: [31, 45] }, null],
  ['Landa mjukt över sista konen.', { a1: [34, 20], a2: [72, 24], a3: [76, 50], a4: [38, 46] }, null],
  ['En minuts vila. Byt sedan station medsols.', { a1: [72, 12], a2: [64, 50], a3: [18, 46], a4: [24, 20] }, null],
  ['Avsluta med drivning längs en linje: höger, vänster och växelvis fot.', { a1: [72, 24], a2: [76, 50], a3: [25, 45], a4: [34, 20] }, null],
]);
ANIMS.us02.noBall = true;

_AN('if06', [
  _Z(22, 14, 18, 5), _L(48, 12, 48, 20), _L(54, 12, 54, 20), _L(60, 12, 60, 20), _C(68, 16), _C(74, 16), _C(80, 16),
  _Z(22, 42, 18, 5), _L(48, 40, 48, 48), _L(54, 40, 54, 48), _L(60, 40, 60, 48), _C(68, 44), _C(74, 44), _C(80, 44),
], { a1: [16, 16], a2: [11, 16], a3: [6, 16], b1: [16, 44], b2: [11, 44], b3: [6, 44] }, [
  ['Två banor med stege, häckar och ringar. Max sex spelare per bana.', {}, null],
  ['Snabba fötter genom stegen.', { a1: [38, 16], b1: [38, 44] }, null],
  ['Över häckarna med armarna med.', { a1: [60, 16], a2: [30, 16], b1: [60, 44], b2: [30, 44] }, null],
  ['Genom ringarna och kontrollerad inbromsning.', { a1: [86, 16], a2: [52, 16], a3: [28, 16], b1: [86, 44], b2: [52, 44], b3: [28, 44] }, null],
  ['Gå tillbaka och vila innan nästa varv. Max tio minuter.', { a1: [50, 26], a2: [80, 16], a3: [56, 16], b1: [50, 34], b2: [80, 44], b3: [56, 44] }, null],
]);
ANIMS.if06.noBall = true;

/* ---- Duell och fys ---- */
_AN('sam54', [
  _Z(34, 12, 32, 40), _L(34, 32, 66, 32),
  { ..._G(41, 12), small: true }, { ..._G(59, 12), small: true },
  { ..._G(41, 52), small: true }, { ..._G(59, 52), small: true },
], { a1: [50, 49, 'X1'], a2: [44, 57, 'X2'], b1: [50, 15, 'O1'], b2: [56, 7, 'O2'], b3: [62, 7, 'O3'] }, [
  ['15 × 15 meter, två små mål vid varje kortsida. Variera startpositionen: ligga på rygg, på mage, sitta eller jogga på plats.', {}, 'a1'],
  ['X1 driver bollen mot O1.', { a1: [50, 38], b1: [50, 24] }, 'a1'],
  ['När X1 passerat mittlinjen får X1 ändra riktning och skjuta.', { a1: [42, 27], b1: [47, 24] }, 'a1'],
  ['X1 gör mål i ett av de små målen.', { a1: [41, 21], b1: [45, 21] }, [41, 11]],
  ['Efter avslut blir X1 försvarare mot O2. O1 vilar.', { a1: [50, 24], b1: [72, 7], b2: [50, 15] }, 'b2'],
  ['O2 anfaller åt andra hållet.', { b2: [52, 34], a1: [50, 38] }, 'b2'],
]);

_AN('sam59', [
  _C(20, 32), _C(32, 18),
  _C(44, 28), _C(50, 36), _C(56, 28), _C(62, 36), _C(68, 28),
  _C(84, 16), _C(84, 48),
], { a1: [12, 32], a2: [8, 36], a3: [4, 32] }, [
  ['Snabbhetsbana: kon vid sidan, konbana och två reaktionskoner.', {}, null],
  ['Spring till konen vid sidan.', { a1: [31, 19] }, null],
  ['Riktningsförändring – tryck ifrån i steget.', { a1: [40, 31], a2: [12, 32] }, null],
  ['Snabba fötter genom konbanan.', { a1: [70, 32], a2: [20, 26] }, null],
  ['Tränaren ropar ”Höger!” – reagera och spring till rätt kon.', { a1: [84, 45], a2: [31, 19] }, null],
  ['Nästa spelare startar. Nu ropar tränaren ”Vänster!”.', { a1: [74, 54], a2: [70, 32], a3: [12, 32] }, null],
  ['Reagera snabbt på signalen.', { a2: [84, 19] }, null],
]);
ANIMS.sam59.noBall = true;

_AN('sam98', [_L(20, 54, 80, 54), _C(35, 14), _C(65, 14)], {
  a1: [32, 52], a2: [38, 52], a3: [32, 58], a4: [38, 58], a5: [35, 55],
  b1: [62, 52], b2: [68, 52], b3: [62, 58], b4: [68, 58], b5: [65, 55],
}, [
  ['Lag om minst fem. En kon cirka 10 meter framför startlinjen.', {}, null],
  ['Fyra bär den femte. Den som bärs ligger med magen uppåt och spänner kroppen.', { a1: [32, 40], a2: [38, 40], a3: [32, 46], a4: [38, 46], a5: [35, 43], b1: [62, 42], b2: [68, 42], b3: [62, 48], b4: [68, 48], b5: [65, 45] }, null],
  ['Runda konen framför laget.', { a1: [30, 10], a2: [40, 10], a3: [30, 18], a4: [40, 18], a5: [35, 14], b1: [60, 14], b2: [70, 14], b3: [60, 20], b4: [70, 20], b5: [65, 17] }, null],
  ['Tillbaka till start – säkerheten går före farten.', { a1: [32, 52], a2: [38, 52], a3: [32, 58], a4: [38, 58], a5: [35, 55], b1: [62, 50], b2: [68, 50], b3: [62, 56], b4: [68, 56], b5: [65, 53] }, null],
  ['Byt så att en ny spelare bärs. Klart när alla i laget har burits.', { a1: [35, 55], a5: [32, 52], b1: [65, 55], b5: [62, 52] }, null],
]);
ANIMS.sam98.noBall = true;

/* ---- Passning och överläge ---- */
_AN('sam94', [..._sq(40, 22, 60, 42), _G(86, 3)], { a1: [36, 32], a2: [50, 18], a3: [64, 32], a4: [50, 32, 'M'], g1: [86, 7] }, [
  ['Kvadrat 10 × 10 meter. Tre spelare utanför, en i mitten. En sida är ledig. Målvakterna tränar för sig vid målet.', {}, 'a1'],
  ['Bollen spelas in till mittspelaren, som tar emot med bortre foten.', { a4: [48, 33] }, 'a4'],
  ['Den som passat flyttar direkt till den lediga sidan.', { a1: [50, 46], a4: [50, 31] }, 'a4'],
  ['Mittspelaren passar vidare till en annan sida.', {}, 'a3'],
  ['Bollen tillbaka in i mitten. Mittspelaren har orienterat sig innan bollen kommer.', { a4: [52, 33] }, 'a4'],
  ['Passaren flyttar till den nu lediga sidan.', { a3: [36, 32] }, 'a4'],
  ['Mittspelaren vänder spelet till nästa sida.', {}, 'a1'],
  ['Byt spelare i mitten efter varje omgång.', { a1: [50, 32], a4: [50, 46] }, 'a2'],
]);

_AN('sam99', [_Z(20, 22, 60, 20), ..._sq(20, 22, 80, 42), _L(50, 22, 50, 42)], {
  a1: [22, 28], a2: [22, 36], a3: [83, 28], a4: [83, 36], b1: [50, 32], b2: [50, 46],
}, [
  ['30 × 15 meter. Två anfallare mot en försvarare. Två nya anfallare väntar på andra sidan.', {}, 'a1'],
  ['Bollhållaren spelar till medspelaren.', { a1: [28, 27], a2: [30, 36] }, 'a2'],
  ['Medspelaren utmanar försvararen.', { a2: [42, 35], b1: [47, 34], a1: [38, 26] }, 'a2'],
  ['Väggspel: passning till bollhållaren och löpning förbi försvararen.', { a2: [54, 37], b1: [46, 34], a1: [44, 26] }, 'a1'],
  ['Bollen tillbaka bakom försvararen – paret har passerat.', { a2: [64, 36], a1: [56, 27] }, 'a2'],
  ['Paret når andra sidan.', { a2: [76, 40], a1: [75, 25], b1: [56, 32] }, 'a2'],
  ['Två nya anfallare startar direkt åt andra hållet.', { a3: [72, 28], a4: [74, 36], b1: [52, 32] }, 'a3'],
]);

/* ---- Matchlikt spel 7 mot 7 ---- */
_AN('sam95', [_Z(28, 3, 44, 58), _L(28, 32, 72, 32), _G(50, 3), _G(50, 61)], {
  g1: [50, 58], a1: [40, 50], a2: [60, 50], a3: [34, 40], a4: [50, 42], a5: [66, 40], a6: [50, 30],
  g2: [50, 6], b1: [40, 14], b2: [60, 14], b3: [34, 24], b4: [50, 22], b5: [66, 24], b6: [50, 34],
}, [
  ['Fritt spel 7 mot 7 med vanliga regler. Orange spelar ut från målvakten.', {}, 'g1'],
  ['Målvakten spelar till en back. Blås forward pressar.', { a1: [38, 52], b6: [42, 47] }, 'a1'],
  ['När forwarden pressar söker övriga upp en motståndare och markerar.', { b3: [36, 37], b4: [50, 38], b5: [64, 37], b1: [46, 29], b2: [56, 28] }, 'a1'],
  ['Orange driver och utmanar för att locka ut en motståndare.', { a1: [36, 44], b3: [36, 41] }, 'a1'],
  ['Det går inte att spela framåt – orange byter kant.', { a2: [62, 48], b6: [54, 46] }, 'a2'],
  ['Långt framåt. Blås backlinje är beredd på den längre bollen.', { a6: [56, 22], b2: [57, 20] }, 'b2'],
  ['Bollvinst: säker passning och byt yta.', { b4: [62, 30], a4: [52, 38] }, 'b4'],
]);

_AN('sam96', [
  _Z(28, 3, 44, 58), _L(28, 32, 72, 32), _G(50, 3), _G(50, 61),
  _Z(43, 4, 14, 9), _Z(30, 4, 9, 13), _Z(61, 4, 9, 13),
], {
  g2: [50, 6], b1: [44, 12], b2: [56, 12], b3: [38, 20], b4: [62, 20], b5: [50, 26], b6: [50, 36],
  g1: [50, 58], a1: [44, 44], a2: [56, 44], a3: [66, 24], a4: [45, 31], a5: [38, 27], a6: [56, 20],
}, [
  ['7 mot 7. Guldzonen centralt framför mål, assistytorna vid sidan av straffområdet.', {}, 'a4'],
  ['Orange spelar ut mot kanten. Löparen startar i djupled mot assistytan.', { a3: [66, 14], b4: [64, 16] }, 'a3'],
  ['Djupledslöpning in i guldzonen.', { a6: [52, 9], b2: [55, 10] }, 'a3'],
  ['Passning från assistytan in i guldzonen.', { a3: [65, 9], b4: [64, 12] }, 'a6'],
  ['Avslut på ett tillslag i guldzonen.', { b1: [49, 8] }, [51, 2]],
  ['Försvar: många spelare i guldzonen. Kliv snabbt ut i assistytan för att stoppa inlägg.', { a6: [56, 20], a3: [66, 24], b1: [46, 8], b2: [54, 8], b3: [44, 12], b4: [63, 22], b5: [52, 18] }, 'a3'],
  ['Kommer lagen sällan till straffområdena släpper tränaren in en ny boll på halva planen.', { a3: [64, 20], b4: [62, 18] }, [50, 24]],
]);

/* ---- Fast situation: exempel med en hörna ---- */
_AN('sam97', [_Z(10, 3, 80, 58), _G(50, 3), _Z(32, 3, 36, 13)], {
  a1: [89, 4], a2: [46, 20], a3: [54, 22], a4: [40, 18], a5: [60, 18], a6: [50, 36],
  g1: [50, 5], b1: [46, 10], b2: [54, 10], b3: [42, 16], b4: [58, 15], b5: [50, 24],
}, [
  ['Genomgång på plan: alla går till sina positioner. Exempel: hörna.', {}, 'a1'],
  ['Starta löpningen när bollen slås, inte innan.', { a2: [48, 10], a3: [57, 8], a4: [42, 9], a5: [62, 13] }, [56, 9]],
  ['I försvar: ansvara för din yta eller din spelare tills bollen är rensad.', { b2: [56, 9], b4: [60, 12], b1: [47, 9], b3: [43, 10] }, 'a3'],
  ['Avslut mot mål.', {}, [53, 2]],
  ['Någon står alltid kvar för returen och mot kontringen.', { a6: [50, 30], b5: [50, 22] }, [50, 26]],
  ['Dela sedan laget i stationer: frisparkar, hörnor och inkast.', { a1: [80, 30], a2: [40, 30], a3: [60, 30], a4: [30, 24], a5: [70, 24], a6: [50, 40], b1: [46, 12], b2: [54, 12], b3: [40, 18], b4: [60, 18], b5: [50, 24] }, 'a1'],
]);

/* ---- Egna övningar: halvrum, sexan/nian, central zon ---- */
_AN('egn01', [
  _Z(10, 3, 80, 58), _G(50, 3), _Z(30, 3, 40, 14),
  _L(64, 3, 64, 61), _L(76, 3, 76, 61),
  { ..._G(36, 61), small: true }, { ..._G(64, 61), small: true },
], {
  g1: [50, 5], a1: [84, 34], a2: [70, 46], a3: [50, 26], b1: [80, 26], b2: [58, 18],
  a4: [82, 58], a5: [76, 58], a6: [70, 58], b3: [22, 56], b4: [28, 56],
}, [
  ['Från mittlinjen till mål på en kant. Halvrummet markeras med koner. Nästa anfallare och försvarare väntar vid mittlinjen.', {}, 'a1'],
  ['Kantspelaren står brett och drar ut ytterbacken. Löparen startar bakom.', { b1: [82, 30], a2: [69, 38] }, 'a1'],
  ['Löparen går på insidan av kantspelaren, in i halvrummet. Forwarden attackerar.', { a2: [69, 24], a3: [54, 18], b2: [60, 15] }, 'a1'],
  ['Passningen läggs framför löparen.', { a2: [68, 14], a3: [53, 11], b2: [58, 11] }, 'a2'],
  ['Inspel till forwarden vid främre stolpen.', {}, 'a3'],
  ['Mål efter passning från halvrummet ger 2 poäng. Anfallet ska avslutas inom 10 sekunder.', {}, [51, 2]],
  ['Om ytterbacken följer med löparen: kantspelaren går själv mot kortlinjen.', { a1: [84, 34], a2: [70, 46], a3: [50, 26], b1: [80, 26], b2: [58, 18] }, 'a1'],
  ['Löparen drar med sig ytterbacken – yta för kantspelaren.', { a2: [68, 20], b1: [70, 22] }, 'a1'],
  ['Kantspelaren driver mot kortlinjen och slår inlägg.', { a1: [84, 8], a3: [52, 10] }, 'a1'],
  ['Vinner försvararna bollen kontrar de mot de små målen vid mittlinjen.', { b2: [58, 30], a3: [52, 18] }, 'b2'],
  ['Kontring mot små mål.', { b2: [62, 52] }, [64, 62]],
]);

_AN('egn02', [
  _Z(10, 3, 80, 58), _G(50, 61),
  _C(44, 44), _C(56, 44), _C(50, 34), _C(38, 30), _C(62, 30),
], {
  g1: [50, 58], a1: [36, 52], a2: [64, 52], a3: [50, 40, '6'], a4: [40, 34], a5: [50, 16, '9'],
}, [
  ['Skuggspel på halvplan. Konerna visar var motståndarna står.', {}, 'g1'],
  ['Målvakten spelar till en mittback.', {}, 'a1'],
  ['Sexan scannar över axeln, vänder sig och öppnar kroppen för att ta emot rättvänd.', { a3: [46, 41] }, 'a1'],
  ['Mittbacken spelar till sexan. Samtidigt kommer nian ner mot bollen.', { a5: [50, 26] }, 'a3'],
  ['Sexan spelar till nian.', { a4: [40, 32] }, 'a5'],
  ['Nian lägger tillbaka på ett tillslag till innermittfältaren, som löper framåt.', { a4: [44, 27] }, 'a4'],
  ['Avsluta med en passning i djupled.', { a5: [60, 10] }, 'a5'],
  ['Kör mönstret från båda sidor. Steg 2: en passiv försvarare på sexan. Steg 3: två försvarare som får pressa.', { a1: [36, 52], a3: [50, 40], a4: [60, 34], a5: [50, 16] }, 'g1'],
]);

_AN('egn03', [
  _Z(15, 3, 70, 58), _L(15, 20, 85, 20), _G(50, 3), _G(50, 61), _Z(38, 20, 24, 17),
], {
  g1: [50, 6], a1: [42, 13], a2: [58, 13], a3: [30, 24], a4: [70, 24], a5: [50, 26],
  g2: [50, 58], b1: [42, 50], b2: [58, 50], b3: [36, 40], b4: [64, 40], b5: [50, 34],
}, [
  ['Två tredjedelar av en plan. Blå försvarar den centrala zonen.', {}, 'a1'],
  ['Den närmaste pressar så att bollen inte kan spelas inåt. Mittfältarna täcker passningsvägarna in i zonen.', { b5: [44, 17], b3: [40, 32], b4: [58, 32], a1: [42, 12] }, 'a1'],
  ['Bollen går ut till kanten. Blå flyttar över som ett lag.', { b5: [56, 22], b3: [50, 32], b4: [68, 30], b1: [50, 46], b2: [64, 46] }, 'a4'],
  ['Pressa vid kanten och vinn bollen.', { b4: [71, 27], a4: [72, 26] }, 'b4'],
  ['Bollvinst: spela framåt inom åtta sekunder – en poäng.', { b5: [58, 16] }, 'b5'],
  ['Om orange tar emot rättvänd i zonen får orange en poäng.', { a1: [42, 13], a4: [70, 24], b1: [42, 50], b2: [58, 50], b3: [36, 40], b4: [64, 40], b5: [50, 20], a5: [50, 30] }, 'a5'],
  ['Mål efter att bollen gått genom zonen ger 2 mål.', { a5: [50, 46], b1: [48, 52] }, [50, 62]],
]);

/* Utan boll: göm bollen och ta bort ”Boll” ur förklaringen */
const __animSVG59 = animSVG;
animSVG = function (ex, u) {
  const s = __animSVG59.apply(this, arguments); const an = getAnim(ex);
  return an && an.noBall ? s.replace('<g id="B-' + u + '"', '<g id="B-' + u + '" style="display:none"') : s;
};
const __animBlock59 = animBlock;
animBlock = function (ex) {
  const h = __animBlock59.apply(this, arguments); const an = getAnim(ex);
  return an && an.noBall && h ? h.replace('<span><i class="of-role-ball"></i>Boll</span>', '') : h;
};

/* ============ Sams egna övningar från Drive (sam01–sam93) ============
 * Animationen följer texten; uppställningen hämtas från Sams ritning (bilden ligger kvar i övningen).
 * Uppställningen för pass (kitOf) ska inte ändras av animationen: den beräknas som innan. */
const SAM_ANIM = new Set();
const _SAM = (id, s, pl, fr, o) => { _AN(id, s, pl, fr); SAM_ANIM.add(id); if (o) Object.assign(ANIMS[id], o); };
/* Spelare som kommer in senare (t.ex. en försvarare i progressionen): startposition och etikett */
const _SAMIN = (id, pid, pos, label) => { ANIMS[id].frames[0].p[pid] = pos; ANIMS[id].labels[pid] = label || pid.slice(1); };
const __kitOfSam59 = kitOf;
kitOf = function (ex) { const id = ex && ex.fromBank ? ex.basedOn : null; return id && SAM_ANIM.has(id) ? null : __kitOfSam59.apply(this, arguments); };

_SAM('sam01', [_Z(38, 4, 24, 56), ..._sq(38, 4, 62, 60)], {
  a1: [50, 1.5], a2: [50, 62.5], a3: [43, 14], a4: [56, 24], a5: [43, 40], a6: [56, 50],
}, [
  ['Yta 35 × 15 meter. Väggar på kortsidorna. Bollhållaren passar till valfri spelare.', {}, 'a3'],
  ['Passning till väggen på kortsidan.', {}, 'a1'],
  ['Byt plats med spelaren på kortsidan efter passning.', { a3: [50, 1.5], a1: [46, 10] }, 'a1'],
  ['Orientera dig innan mottagning – passa efter marken med spänd fot.', { a5: [44, 36] }, 'a5'],
  ['Flytta bollen i första tillslaget.', { a6: [57, 48] }, 'a6'],
  ['Passning till väggen på andra kortsidan.', {}, 'a2'],
  ['Byt plats – den nya spelaren kommer in med bollen.', { a6: [50, 62.5], a2: [54, 54] }, 'a2'],
  ['Progression: 1–2 försvarare ska återerövra bollen.', { b1: [52, 44] }, 'a2'],
  ['Bollvinst – driv bollen ut från planen.', { b1: [70, 40] }, 'b1'],
]);
_SAMIN('sam01', 'b1', [72, 32]);

_SAM('sam02', [_Z(10, 3, 80, 58), _L(25, 3, 25, 61), _L(40, 3, 40, 61), _L(60, 3, 60, 61), _L(75, 3, 75, 61), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], a1: [33, 13], a2: [67, 13], a3: [17, 24], a4: [50, 20], a5: [83, 24], a6: [32, 36], a7: [68, 36], a8: [50, 44],
  g2: [50, 58], b1: [36, 46], b2: [50, 38], b3: [64, 46], b4: [44, 28], b5: [56, 28],
}, [
  ['2/3 plan med fem korridorer. Orange är övertaliga och spelar ut från egen målvakt.', {}, 'g1'],
  ['Målvakten spelar till en back.', {}, 'a1'],
  ['Max en passning i samma korridor – spela vidare till nästa korridor.', { b4: [40, 22] }, 'a4'],
  ['Spelvändning till kanten.', { b5: [62, 26], b3: [68, 42] }, 'a5'],
  ['Djupledslöpning – skapa överlägen där bollen är.', { a5: [83, 38], a8: [58, 52], b3: [72, 44] }, 'a8'],
  ['Avslut och mål.', { b1: [42, 52] }, [52, 62]],
  ['Försvarande lag bryter och kontrar mot det andra målet.', { a4: [46, 22], b2: [46, 26] }, 'b2'],
  ['Orange ställer om till återerövring vid bollförlust.', { b2: [48, 14], a1: [44, 12], a4: [48, 18], a6: [40, 24] }, 'b2'],
  ['Avslut på kontringen.', {}, [48, 2]],
]);

_SAM('sam03', [_Z(40, 12, 20, 40), ..._sq(40, 12, 60, 52), _L(46.7, 12, 46.7, 52), _L(53.3, 12, 53.3, 52)], {
  g1: [45, 8], a1: [55, 8], g2: [45, 56], a2: [55, 56], a3: [43, 22], a4: [57, 34], a5: [50, 42],
}, [
  ['Yta 25 × 12 meter med tre korridorer. Två spelare utanför varje kortsida, målvakterna på kortsidorna.', {}, 'g1'],
  ['Passa från ena kortsidan mot den andra.', {}, 'a3'],
  ['Passningen får inte gå i samma korridor – snett framåt eller snett bakåt.', { a5: [50, 40] }, 'a5'],
  ['Passning till kortsidan.', {}, 'a2'],
  ['Byt plats med spelaren på kortsidan efter passning.', { a5: [55, 56], a2: [56, 46] }, 'a2'],
  ['Tillbaka åt andra hållet – rör dig mellan korridorerna för att bli spelbar.', { a3: [44, 30] }, 'a3'],
  ['Progression: en försvarare ska bryta och driva bollen ut ur ytan i djupled.', { b1: [45, 32] }, 'b1'],
  ['Bollen drivs ut. Laget som förlorade bollen ställer om till återerövring.', { b1: [50, 58], a3: [48, 46], a2: [54, 50] }, 'b1'],
]);
_SAMIN('sam03', 'b1', [68, 32]);

_SAM('sam05', [_Z(38, 6, 24, 52), ..._sq(38, 6, 62, 58)], {
  a1: [44, 8], a2: [56, 8], b1: [50, 32], a3: [44, 56], a4: [56, 56], b2: [30, 32],
}, [
  ['35 × 15 meter. Två anfallare mot en försvarare. Två nya anfallare på andra kortsidan.', {}, 'a1'],
  ['Bollhållaren spelar till medspelaren.', { a1: [44, 12] }, 'a2'],
  ['Medspelaren utmanar försvararen.', { a2: [54, 24], b1: [52, 29], a1: [44, 20] }, 'a2'],
  ['Väggspel: passning och löpning förbi försvararen.', { a2: [56, 34], a1: [45, 28] }, 'a1'],
  ['Bollen tillbaka bakom försvararen.', { a2: [55, 42], b1: [51, 31] }, 'a2'],
  ['Två anfallare byter plats med anfallarna på kortsidan.', { a2: [56, 56], a1: [44, 56], a3: [44, 52], a4: [56, 52] }, 'a3'],
  ['Överlappning: bollhållaren driver inåt, medspelaren springer runt på utsidan.', { a3: [50, 40], a4: [59, 40], b1: [50, 34] }, 'a3'],
  ['Passning till den överlappande spelaren.', { a4: [59, 26], a3: [48, 34] }, 'a4'],
  ['Byt försvarare efter två anfall.', { a4: [56, 8], a3: [44, 8], b1: [30, 32], b2: [50, 32] }, 'a4'],
]);

_SAM('sam06', [_G(50, 3), _Z(30, 3, 40, 14)], {
  a1: [42, 42], a2: [42, 46], a3: [42, 50], a4: [42, 54], b1: [58, 42], b2: [58, 46], b3: [58, 50], b4: [58, 54],
}, [
  ['Spelarna står i två led. Tränaren står mellan leden med bollarna.', {}, [50, 52]],
  ['Tränaren slår en passning mellan leden – först till bollen!', { a1: [46, 32], b1: [54, 32] }, [50, 26]],
  ['Först till bollen skjuter. Tryck ifrån i steget.', { a1: [50, 24], b1: [53, 26] }, 'a1'],
  ['Avslut i mål.', { a1: [48, 18], b1: [52, 20] }, [46, 2]],
  ['Nästa par startar från en ny position. Vila tio gånger arbetstiden.', { a1: [42, 58], b1: [58, 58], a2: [42, 42], b2: [58, 42], a3: [42, 46], b3: [58, 46], a4: [42, 50], b4: [58, 50] }, [50, 52]],
  ['Ny passning – reagera snabbt på signalen.', { a2: [47, 30], b2: [52, 28] }, [51, 24]],
  ['Avslut i mål.', { b2: [52, 20], a2: [48, 22] }, [54, 2]],
]);

_SAM('sam07', [_G(50, 3), _Z(40, 3, 20, 12), _Z(25, 3, 15, 20), _Z(60, 3, 15, 20), _L(25, 23, 25, 61), _L(40, 23, 40, 61), _L(60, 23, 60, 61), _L(75, 23, 75, 61)], {
  g1: [50, 5], a1: [50, 57, 'D'], a2: [14, 40], a3: [86, 40], a4: [42, 46], a5: [58, 46], a6: [50, 38],
  b1: [28, 24], b2: [43, 24], b3: [57, 24], b4: [72, 24], b5: [50, 32],
}, [
  ['6 anfallare mot 5 försvarare och målvakt. Fem korridorer, assistytorna och guldzonen markerade.', {}, 'a1'],
  ['DIM spelar igång anfallet.', { a1: [50, 52] }, 'a4'],
  ['Passning ut mot kanten.', { b1: [24, 30] }, 'a2'],
  ['Djupledslöpningar – mot assistytan och in i guldzonen.', { a2: [30, 16], a6: [47, 12], b1: [28, 18], b2: [45, 14] }, 'a2'],
  ['Den avgörande passningen från assistytan.', {}, 'a6'],
  ['Avslut i guldzonen.', { b2: [47, 10] }, [53, 2]],
  ['Försvar: ansvara för närmaste spelare i straffområdet och blockera avslut. Byt uppgifter efter tid.', { a1: [50, 57], a2: [14, 40], a4: [42, 46], a6: [50, 38], b1: [28, 24], b2: [43, 24], b5: [50, 32] }, 'a1'],
]);

_SAM('sam08', [_G(50, 3), _C(38, 26), _C(48, 26), _C(58, 26)], {
  g1: [50, 6], a1: [30, 24], a2: [27, 21], a3: [40, 42], a4: [38, 47], a5: [66, 42], a6: [66, 47],
}, [
  ['Konerna är backlinjen. Passning upp till mittfältaren.', {}, 'a1'],
  ['Passning till mittfältaren/backen.', {}, 'a3'],
  ['Passning bakom backlinjen – forwarden löper i djupled mellan konerna.', { a5: [56, 20] }, 'a5'],
  ['Avslut helst på ett tillslag. Lyft blicken igen efter avslutet.', { g1: [53, 5] }, [55, 2]],
  ['Nästa: samma mönster. Efter halva tiden startar övningen från andra sidan.', { a1: [40, 47], a3: [66, 47], a5: [27, 21], a2: [30, 24], a4: [40, 42], a6: [66, 42], g1: [50, 6] }, 'a2'],
]);

_SAM('sam09', [_Z(32, 9, 36, 46), ..._sq(32, 9, 68, 55)], {
  a1: [40, 14], a2: [58, 22], a3: [36, 32], a4: [58, 46], b1: [64, 16], b2: [46, 34], b3: [64, 38], b4: [50, 51],
}, [
  ['Två lag i samma yta, en boll per lag. Lagen rör sig fritt och passar varandra.', {}, 'a1'],
  ['Två tillslag: ta emot och passa.', { a1: [38, 20], b2: [48, 28], b4: [56, 48] }, 'a2'],
  ['Titta upp innan mottagningen – ta emot med insidan och flytta bollen dit det är bäst.', { a2: [60, 26], a3: [38, 38], b1: [60, 14] }, 'a3'],
  ['Passning vidare i laget.', { a4: [54, 44], b3: [62, 30] }, 'a4'],
  ['Stegring: passa alltid till en spelare i det andra laget.', { b2: [44, 40] }, 'b2'],
  ['Det andra laget passar tillbaka.', { a1: [42, 18] }, 'a1'],
]);

_SAM('sam10', [..._sq(34, 16, 66, 48), ..._sq(48.6, 30.6, 51.4, 33.4)], {
  a1: [34, 16], a2: [30, 12], a3: [66, 16], a4: [70, 12], a5: [66, 48], a6: [70, 52], a7: [34, 48], a8: [30, 52],
}, [
  ['Kvadrat 12 × 12 meter, liten kvadrat i mitten. Spelarna står två och två vid varje kon.', {}, 'a1'],
  ['Driv bollen in mot mitten.', { a1: [46, 28], a3: [54, 28], a5: [54, 36], a7: [46, 36] }, 'a1'],
  ['Vändning vid lilla kvadraten – droppa axeln och öka farten ut ur vändningen.', { a1: [44, 27], a3: [56, 27], a5: [56, 37], a7: [44, 37] }, 'a1'],
  ['Driv tillbaka med en tempoväxling.', { a1: [35, 17], a3: [65, 17], a5: [65, 47], a7: [35, 47] }, 'a1'],
  ['Kompisen tar emot bollen och gör likadant.', { a2: [36, 19], a4: [64, 19], a6: [64, 45], a8: [36, 45] }, 'a2'],
  ['Varannan gång höger fot, varannan gång vänster. Ny vändning efter 1,5–2 minuter.', { a2: [46, 28], a4: [54, 28], a6: [54, 36], a8: [46, 36], a1: [30, 12], a3: [70, 12], a5: [70, 52], a7: [30, 52] }, 'a2'],
]);

_SAM('sam11', [_C(50, 10), _C(70, 32), _C(50, 54), _C(30, 32)], {
  a1: [50, 54], a2: [50, 58], a3: [70, 32], a4: [50, 10], a5: [30, 32], a6: [72, 36],
}, [
  ['Passningsdiamant 15 × 20 meter. Minst två spelare där övningen startar.', {}, 'a1'],
  ['Passning till nästa kon. Följ efter din passning.', { a1: [67, 36] }, 'a3'],
  ['Passning vidare – och spring dit du passat.', { a3: [53, 12] }, 'a4'],
  ['Tårna på stödjefoten pekar dit du siktar.', { a4: [33, 30] }, 'a5'],
  ['Tillbaka till starten. Den som stod först tar nästa varv.', { a5: [47, 52] }, 'a2'],
  ['Variation: byt håll så att passningen slås åt vänster, eller kort–kort–lång.', { a2: [50, 54], a5: [50, 58] }, 'a2'],
]);

_SAM('sam12', [..._sq(34, 16, 66, 48), ..._sq(47, 29, 53, 35)], {
  a1: [34, 16], a2: [30, 12], a3: [66, 16], a4: [70, 12], a5: [66, 48], a6: [70, 52], a7: [34, 48], a8: [30, 52],
}, [
  ['15 × 15 meter. Ett led i varje hörn.', {}, 'a1'],
  ['A och B driver mot mitten.', { a1: [44, 26], a3: [56, 26] }, 'a1'],
  ['Fint i mitten – droppa axeln och vinkla bollen åt andra hållet.', { a1: [47, 31], a3: [53, 31] }, 'a1'],
  ['Öka tempot och ryck förbi. Driv till motsatt sida.', { a1: [62, 44], a3: [38, 44] }, 'a1'],
  ['Vändning och passning till spelaren i ledet.', { a1: [63, 45] }, 'a5'],
  ['Ställ dig sist i ledet du drivit till. Nästa par gör likadant.', { a1: [72, 55], a3: [28, 55], a5: [56, 38], a7: [44, 38] }, 'a5'],
]);

_SAM('sam13', [_Z(30, 4, 40, 6), _Z(30, 54, 40, 6), _Z(30, 10, 40, 44), ..._sq(30, 4, 70, 60)], {
  j1: [50, 7], j2: [50, 57], a1: [40, 18], a2: [62, 24], a3: [42, 40], a4: [60, 46], b1: [44, 22], b2: [58, 20], b3: [48, 36], b4: [56, 42],
}, [
  ['4 mot 4 med två jokrar i endzonerna. Passa från joker till joker.', {}, 'j1'],
  ['Jokern spelar till laget som har bollen.', { a1: [38, 16] }, 'a1'],
  ['Gör dig spelbar rättvänd. Flytta bollen i första tillslaget.', { a2: [64, 28], b2: [60, 24] }, 'a2'],
  ['Akut spelbarhet när bollhållaren är under press.', { a4: [64, 40], b4: [60, 40] }, 'a4'],
  ['Passning till jokern i andra endzonen – uppgiften klar.', { a3: [44, 46] }, 'j2'],
  ['Vid bollförlust: återerövra direkt. Det är okej att ta bollen från jokern.', { b3: [46, 50], a3: [48, 48] }, 'b3'],
  ['Nu spelar blått mot jokern på andra sidan.', { b1: [42, 14], b3: [46, 34] }, 'b1'],
]);

_SAM('sam14', [_Z(6, 6, 40, 52), _Z(54, 6, 40, 52), { ..._G(26, 6), small: true }, { ..._G(26, 58), small: true }, { ..._G(74, 6), small: true }, { ..._G(74, 58), small: true }], {
  a1: [18, 40], a2: [34, 34], a3: [20, 24], a4: [36, 18], b1: [24, 44], b2: [30, 28], b3: [16, 16], b4: [30, 12],
  a5: [64, 22], a6: [84, 28], a7: [66, 42], a8: [82, 48], b5: [72, 14], b6: [62, 32], b7: [86, 38], b8: [74, 52],
}, [
  ['Två planer med små mål, fyra lag. 4–5 minuters matcher.', {}, 'a1'],
  ['Gör dig spelbar rättvänd eller halvt rättvänd.', { a2: [36, 30], b2: [32, 26], b6: [66, 28] }, 'a2'],
  ['Akut spelbarhet när bollhållaren är under press.', { a4: [38, 16], b1: [30, 36], a7: [70, 40] }, 'a4'],
  ['Passerande spelbarhet – spela framåt när det är fritt.', { a3: [22, 12], b3: [18, 12] }, 'a3'],
  ['Avslut i det lilla målet.', {}, [26, 5]],
]);

_SAM('sam15', [..._sq(34, 16, 66, 48), _C(37, 13), _C(31, 19), _C(63, 13), _C(69, 19), _C(37, 51), _C(31, 45), _C(63, 51), _C(69, 45)], {
  a1: [34, 16], a2: [31, 12], a3: [66, 48], a4: [69, 52], b1: [66, 16], b2: [69, 12], b3: [34, 48], b4: [31, 52], a5: [52, 30], b5: [46, 34],
}, [
  ['12 × 12 meter, konmål i hörnen. Lagen har två hörn på var sin diagonal. 1 mot 1 i mitten.', {}, [76, 32]],
  ['Tränaren sätter igång bollen.', {}, 'a5'],
  ['Utmana! Främsta spelaren i hörnet rör sig i sidled i konporten.', { a5: [46, 26], b5: [44, 30], a1: [36, 19] }, 'a5'],
  ['Passning diagonalt till lagkamraten = mål.', {}, 'a1'],
  ['Vid mål driver den nya spelaren direkt in i spelet.', { a1: [42, 22], a5: [31, 12], a2: [34, 16], b5: [46, 28] }, 'a1'],
  ['Maxhastighet i pressen – blå vinner bollen.', { b5: [43, 23] }, 'b5'],
  ['Blå passar diagonalt till sin lagkamrat = mål. Går bollen ut lämnar båda planen.', { b5: [50, 28], b3: [37, 46] }, 'b3'],
]);

_SAM('sam16', [_Z(34, 16, 32, 32), ..._sq(34, 16, 66, 48), _L(50, 16, 50, 48), _L(34, 32, 66, 32)], {
  a1: [42, 13], a2: [69, 24], a3: [42, 51], a4: [31, 24], a5: [50, 24], a6: [42, 32],
  b1: [42, 24], b2: [58, 24], b3: [42, 40], b4: [58, 40],
}, [
  ['15 × 15 meter i fyra rutor. En anfallare på varje sida, två inne på linjerna. En försvarare per ruta.', {}, 'a1'],
  ['4 mot 1 i rutan. Passning 1.', { b1: [45, 21] }, 'a5'],
  ['Passning 2 – gör dig spelbar halvt rättvänd.', { a6: [40, 32], b1: [47, 27] }, 'a6'],
  ['Passning 3. Nu får laget byta ruta.', { b1: [39, 28] }, 'a4'],
  ['Byt ruta – en poäng till anfallande lag.', { a4: [31, 40], a6: [44, 32], a5: [50, 40], b3: [40, 42] }, 'a3'],
  ['Försvararen i rutan pressar – maxlöpning på presstriggern.', { b3: [42, 47] }, 'b3'],
  ['Bollvinst: driv ut bollen ur rutan – en poäng till försvarande lag.', { b3: [40, 56] }, 'b3'],
]);

_SAM('sam17', [
  _Z(6, 12, 26, 40), _Z(37, 12, 26, 40), _Z(68, 12, 26, 40),
  _C(15, 12), _C(23, 12), _C(15, 52), _C(23, 52), _C(46, 12), _C(54, 12), _C(46, 52), _C(54, 52), _C(77, 12), _C(85, 12), _C(77, 52), _C(85, 52),
], {
  a1: [14, 40], a2: [24, 30], b1: [18, 24], b2: [26, 20],
  a3: [44, 44], a4: [56, 36], a5: [48, 28], b3: [46, 36], b4: [54, 26], b5: [50, 18],
  a6: [76, 24], a7: [86, 34], b6: [80, 40], b7: [74, 46],
}, [
  ['Flera små planer bredvid varandra: 2 mot 2 och 3 mot 3 med vanliga regler.', {}, 'a3'],
  ['Utmana motståndaren ofta.', { a3: [46, 38], b3: [47, 34], a1: [16, 34], b6: [80, 36] }, 'a3'],
  ['Dribbla förbi och fortsätt mot mål.', { a3: [44, 26], b3: [48, 32], a5: [52, 22], b4: [52, 22] }, 'a3'],
  ['Mål mellan konerna.', { a3: [48, 16], b5: [52, 15] }, [50, 11]],
  ['Går bollen ut läggs den på linjen där den gick ut och spelas igång.', { b5: [50, 13], b4: [56, 20], a3: [46, 24] }, 'b5'],
]);

(function () {
  const ring = (r, n, f) => Array.from({ length: n }, (_, i) => { const v = (i / n) * 2 * Math.PI + (f || 0); return [Math.round((50 + r * Math.cos(v)) * 10) / 10, Math.round((32 + r * Math.sin(v)) * 10) / 10]; });
  const kon = ring(18, 16).map(p => _C(p[0], p[1]));
  const inre = ring(12, 8, 0.2), linje = ring(18, 8, 0.2);
  const pl = {}; inre.forEach((p, i) => pl['a' + (i + 1)] = p); pl.b1 = [46, 30]; pl.b2 = [54, 30]; pl.b3 = [50, 36];
  const ut = {}; linje.forEach((p, i) => ut['a' + (i + 1)] = p);
  _SAM('sam18', kon, pl, [
    ['Mittcirkeln. Variant 1: alla inne i cirkeln. Anfallarna håller varandra i händerna och passar.', {}, 'a1'],
    ['Två tillslag för anfallarna.', { b1: [56, 34] }, 'a4'],
    ['Passning vidare – var aktiv på tårna och beredd.', { b3: [44, 40], b2: [54, 26] }, 'a7'],
    ['Tar försvararna bollen ska de driva ut ur ytan.', { b3: [42, 38] }, 'b3'],
    ['Försvararen driver ut ur cirkeln.', { b3: [26, 44] }, 'b3'],
    ['Variant 3: anfallarna ställer sig på mittcirkeln – större avstånd till försvararna.', Object.assign({ b3: [50, 36], b1: [46, 30], b2: [54, 30] }, ut), 'a1'],
    ['Variant 2 och 4: samma sak med ett tillslag.', { b2: [58, 26] }, 'a5'],
  ]);
})();

_SAM('sam19', [_Z(30, 6, 40, 52), _L(30, 19, 70, 19), _L(30, 32, 70, 32), _L(30, 45, 70, 45)], {
  j1: [50, 3.5], j2: [50, 60.5], a1: [38, 14], a2: [60, 26], a3: [40, 38], a4: [60, 50], b1: [40, 17], b2: [58, 29], b3: [42, 41], b4: [58, 47],
}, [
  ['Fyra zoner och en joker i varje ände. Bestäm först vem som markerar vem.', {}, 'j1'],
  ['Rör dig åt motsatt håll först – minst två steg – och kliv sedan fram.', { a1: [44, 10], b1: [42, 13], b2: [52, 22], b3: [46, 30] }, 'a1'],
  ['Alla försvarare ska vara i zonen närmast bollen. Passningar under knähöjd.', { a2: [54, 18], b2: [52, 21], a3: [38, 26], b3: [40, 28] }, 'a2'],
  ['Kroppsfint och tempoväxling – lura bort din markering.', { a3: [46, 34], b3: [42, 31], a4: [62, 44] }, 'a3'],
  ['Passning vidare mot jokern på andra sidan.', { a4: [56, 52], b4: [60, 48] }, 'a4'],
  ['Passning till jokern. Joker till joker är inte tillåtet.', {}, 'j2'],
  ['När bollen gått ur spel söker alla upp spelaren de ska markera.', { a1: [38, 14], a2: [60, 26], a3: [40, 38], a4: [60, 50], b1: [40, 17], b2: [58, 29], b3: [42, 41], b4: [58, 47] }, 'j2'],
]);

_SAM('sam20', [_L(20, 8, 20, 58)], {
  a1: [18, 12], a2: [18, 19], a3: [18, 26], a4: [18, 33], a5: [18, 40], a6: [18, 47], a7: [18, 54],
}, [
  ['Varsin boll bakom linjen. Tränaren står mitt emot.', {}, null],
  ['På tränarens signal: driv upp till tränaren – bollen nära fötterna.', { a1: [56, 14], a2: [58, 20], a3: [60, 26], a4: [62, 32], a5: [60, 38], a6: [58, 44], a7: [56, 50] }, null],
  ['Stanna bollen på det sätt tränaren valt.', {}, null],
  ['Ny signal: driv tillbaka – använd både vänster och höger fot.', { a1: [19, 12], a2: [19, 19], a3: [19, 26], a4: [19, 33], a5: [19, 40], a6: [19, 47], a7: [19, 54] }, null],
  ['Titta upp då och då. Låg tyngdpunkt, lätt böjda knän. 3 minuter, sedan 1 minut förberedelseträning.', { a1: [44, 14], a2: [46, 20], a3: [48, 26], a4: [50, 32], a5: [48, 38], a6: [46, 44], a7: [44, 50] }, null],
], { ballAll: true });

_SAM('sam21', [..._sq(30, 12, 70, 52), _Z(43.5, 25.5, 13, 13), ..._sq(43.5, 25.5, 56.5, 38.5)], {
  a1: [50, 25.5], a2: [56.5, 32], a3: [50, 38.5], a4: [43.5, 32], b1: [48, 30], b2: [52, 34],
  b3: [50, 12], b4: [70, 32], b5: [50, 52], b6: [30, 32],
}, [
  ['Spelet börjar i mittenkvadraten: 4 mot 2. En poäng per passning.', {}, 'a1'],
  ['Passning – en poäng.', { b1: [53, 29] }, 'a2'],
  ['Passning – en poäng till.', { b2: [52, 36] }, 'a3'],
  ['Bollvinst!', { b2: [48, 37] }, 'b2'],
  ['Försvarande lag spelar bollen till stora rondon – nu 6 mot 4.', { a1: [46, 24], a3: [56, 40] }, 'b4'],
  ['En poäng för varje lyckad passning.', { a2: [64, 30], a4: [40, 24], b1: [38, 20] }, 'b1'],
  ['Vinner de fyra bollen ska de dribbla ut den ur stora kvadraten.', { a4: [37, 18] }, 'a4'],
  ['Utdribblat. Spelet startar om i lilla kvadraten.', { a4: [24, 10] }, 'a4'],
]);

_SAM('sam22', [_Z(25, 3, 50, 22), _G(50, 3)], {
  a1: [24, 4], a2: [21, 4], a3: [18, 4], a4: [15, 4], a5: [12, 4],
}, [
  ['Ett straffområde. Spelarna står i ett led vid hörnet.', {}, null],
  ['Löp diagonalt genom straffområdet i 80–90 % av maxhastigheten.', { a1: [75, 25] }, null],
  ['Jogga lodrätt tillbaka och gör dig redo. Nästa spelare startar.', { a1: [77, 4], a2: [75, 25] }, null],
  ['Ny diagonal löpning åt andra hållet.', { a1: [25, 25], a2: [77, 4], a3: [75, 25] }, null],
  ['Jogga upp igen. 4 minuter × 2 repetitioner.', { a1: [23, 4], a2: [25, 25], a3: [77, 4], a4: [75, 25] }, null],
]);
ANIMS.sam22.noBall = true;

_SAM('sam23', [_Z(20, 3, 60, 58), _L(20, 22.3, 80, 22.3), _L(20, 41.7, 80, 41.7), _G(50, 3), _G(50, 61)], {
  g1: [50, 58], a1: [36, 50], a2: [64, 50], a3: [40, 36], a4: [60, 34], a5: [30, 24], a6: [70, 24],
  g2: [50, 6], b1: [36, 12], b2: [64, 12], b3: [40, 26], b4: [60, 28], b5: [44, 40], b6: [56, 40],
}, [
  ['6 mot 6 plus målvakter. Planen i tredjedelar. Målvakten startar spelet.', {}, 'g1'],
  ['När bollen lämnar målvaktens händer får blå pressa. Övriga flyttar upp och markerar en spelare var.', { b5: [38, 46], b6: [62, 44], b3: [42, 34], b4: [58, 32], b1: [34, 22], b2: [66, 22] }, 'a1'],
  ['Bollen måste passera alla tredjedelar.', { a3: [38, 32] }, 'a3'],
  ['Byt kant om det inte går att spela framåt.', { a4: [64, 30], b4: [62, 28], b3: [40, 30] }, 'a4'],
  ['Spel in i sista tredjedelen.', { a6: [66, 14], b2: [64, 16] }, 'a6'],
  ['Avslut.', { a6: [58, 10] }, [52, 2]],
  ['Vinner blå bollen ska de göra mål – orange återerövrar. Tre försök, sedan byts uppgifterna.', { g1: [50, 58], a1: [36, 50], a3: [44, 38], b3: [46, 36], b5: [42, 44] }, 'b3'],
]);

(function () {
  /* Fyra par samtidigt; paret uppe till höger visas med boll, de andra speglas */
  const M = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  const sp = (p, m) => [Math.round((50 + (p[0] - 50) * m[0]) * 10) / 10, Math.round((32 + (p[1] - 32) * m[1]) * 10) / 10];
  const B = [[56, 26], [56, 26], [62, 28], [61, 27], [54, 18], [53, 19], [56, 26]];
  const A = [[68, 14], [60, 20], [60, 24], [60, 24], [58, 21], [56, 22], [68, 14]];
  const pl = {}; M.forEach((m, i) => { pl['a' + (i + 1)] = sp(B[0], m); pl['b' + (i + 1)] = sp(A[0], m); });
  const steg = k => { const o = {}; M.forEach((m, i) => { o['a' + (i + 1)] = sp(B[k], m); o['b' + (i + 1)] = sp(A[k], m); }); return o; };
  _SAM('sam24', [..._sq(30, 12, 70, 52), ..._sq(44, 26, 56, 38)], pl, [
    ['16 × 16 meter. B står i mitten, A i hörnen. En boll per par.', {}, 'b1'],
    ['A passar till B och följer efter som passiv press.', steg(1), 'a1'],
    ['B driver åt höger eller vänster …', steg(2), 'a1'],
    ['… och vänder bort från A – droppa axeln, ta bollen med foten längst från motståndaren.', steg(3), 'a1'],
    ['Ny yta och en ny vändning. A är följsam men tar inte bollen.', steg(4), 'a1'],
    ['Öka tempot ut ur vändningen.', steg(5), 'a1'],
    ['B driver tillbaka till mitten, A tillbaka till hörnet. Ny vändning efter cirka 3 minuter.', steg(6), 'a1'],
  ]);
})();

_SAM('sam25', [_Z(36, 4, 28, 5), _Z(36, 55, 28, 5), _Z(36, 9, 28, 46), ..._sq(36, 4, 64, 60)], {
  j1: [50, 6.5], j2: [50, 57.5], a1: [42, 18], a2: [58, 28], a3: [44, 42], b1: [46, 22], b2: [54, 32], b3: [56, 44],
}, [
  ['25 × 15 meter med endzoner på 3 meter. En joker i varje endzon. Passa från joker till joker.', {}, 'j1'],
  ['Orientera dig innan passningen och bli halvt rättvänd.', { a1: [40, 14] }, 'a1'],
  ['Ta emot bort från pressande spelare, oftast med bortre foten.', { b1: [42, 18], a2: [60, 24] }, 'a2'],
  ['Få tillslag – spela tidigt till lagkamraten.', { b2: [58, 30], a3: [42, 46] }, 'a3'],
  ['Passning till jokern i andra endzonen.', {}, 'j2'],
  ['Joker till joker: den som tar emot får bara använda en touch.', { b3: [50, 50] }, 'j1'],
  ['Vid bollförlust: återerövra – det är okej att ta bollen från jokern.', { b1: [48, 10], a1: [44, 14] }, 'b1'],
]);

_SAM('sam26', [_C(34, 16), _C(66, 16), _C(34, 48), _C(66, 48)], {
  a1: [31, 13], a2: [27, 13], a3: [23, 13], a4: [19, 13],
}, [
  ['15 × 15 meter med fyra koner. Spelarna börjar vid första konen.', {}, null],
  ['Diagonal löpning så snabbt du kan.', { a1: [66, 49] }, null],
  ['Kortsidan joggar du långsamt.', { a1: [34, 50], a2: [66, 49] }, null],
  ['Ny diagonal i full fart.', { a1: [67, 15], a2: [34, 50], a3: [66, 49] }, null],
  ['Jogga tillbaka till start. 3–6 gånger per spelare.', { a1: [15, 13], a2: [67, 15], a3: [34, 50], a4: [66, 49] }, null],
]);
ANIMS.sam26.noBall = true;

_SAM('sam27', [..._sq(34, 12, 66, 52), _C(37, 12), _C(42, 12), _C(58, 12), _C(63, 12)], {
  a1: [52, 50, 'A'], a2: [50, 32, 'B'], b1: [50, 28, 'C'], a3: [44, 57], a4: [40, 58],
}, [
  ['Spelare B har försvararen C i ryggen. Två mål på kortsidan.', {}, 'a1'],
  ['A passar till B.', {}, 'a2'],
  ['Felvänd: lura med en kroppsfint – droppa axeln.', { a2: [53, 31], b1: [52, 28] }, 'a2'],
  ['Vänd bort C och öka tempot.', { a2: [57, 24], b1: [53, 27] }, 'a2'],
  ['Mål i ett av målen.', { a2: [60, 15], b1: [57, 20] }, [60.5, 10]],
  ['Vinner C bollen ska C driva över linjen på motsatt sida. Rotation: alla flyttar ett steg uppåt, försvararen ställer sig sist i ledet.', { a2: [50, 32], b1: [36, 58], a1: [52, 50], a3: [44, 55] }, 'a1'],
]);

_SAM('sam28', [..._sq(34, 10, 66, 58), _C(34, 30), _C(34, 38), _C(66, 30), _C(66, 38)], {
  a1: [44, 8, 'A'], a2: [40, 4, 'A'], b1: [31, 34, 'B'], b2: [27, 34, 'B'], j1: [69, 34, 'C'], j2: [73, 34, 'C'],
}, [
  ['Tre lag, alla mot alla. A driver, B och C startar från sidorna samtidigt.', {}, 'a1'],
  ['Alla startar samtidigt!', { a1: [46, 22], b1: [40, 33], j1: [60, 33] }, 'a1'],
  ['A ska förbi båda – fint och tempoväxling.', { a1: [48, 32], b1: [45, 33], j1: [53, 34] }, 'a1'],
  ['Ryck förbi med hög fart.', { a1: [54, 44], b1: [48, 38], j1: [56, 40] }, 'a1'],
  ['Mål: A driver bollen över linjen rakt över.', { a1: [54, 59] }, 'a1'],
  ['Ny omgång. Vinner B eller C bollen gör de mål i det lilla målet de kom ifrån.', { a1: [44, 8], a2: [46, 30], b1: [31, 34], b2: [40, 33], j1: [56, 31] }, 'j1'],
  ['C vinner bollen och gör mål i sitt lilla mål.', { j1: [67, 34], a2: [58, 32] }, 'j1'],
]);

_SAM('sam29', [_Z(28, 8, 44, 48), { ..._G(38, 8), small: true }, { ..._G(62, 8), small: true }, { ..._G(38, 56), small: true }, { ..._G(62, 56), small: true }], {
  a1: [36, 44], a2: [60, 46], a3: [44, 30], a4: [62, 24], b1: [40, 18], b2: [58, 16], b3: [50, 36], b4: [44, 48],
}, [
  ['4 mot 4. Varje lag försvarar två mål och anfaller mot två.', {}, 'a1'],
  ['Spela framåt.', { b4: [40, 44] }, 'a3'],
  ['Stängt mot ena målet – byt till det andra.', { a3: [48, 26], b1: [44, 22], a4: [64, 18] }, 'a4'],
  ['Utmana 1 mot 1 och gör mål.', { a4: [63, 12], b2: [58, 14] }, [62, 7]],
  ['45–60 sekunders intervaller.', { b2: [58, 16], a4: [62, 24], b3: [52, 34] }, 'b3'],
]);

_SAM('sam30', [_Z(38, 8, 24, 48), _L(38, 24, 62, 24), _L(38, 40, 62, 40)], {
  g1: [50, 5], g2: [50, 59], a1: [42, 14], a2: [58, 30], a3: [44, 34], a4: [56, 46], a5: [44, 50],
  b1: [56, 16], b2: [48, 20], b3: [54, 34], b4: [42, 46], b5: [56, 52],
}, [
  ['30 × 15 meter i tre zoner. En målvakt på varje kortsida som spelar med båda lagen.', {}, 'g1'],
  ['Spela från målvakt till målvakt.', { a1: [40, 16] }, 'a1'],
  ['Minst en spelare har bollen under kontroll i varje tredjedel.', { a3: [44, 30], b3: [50, 30] }, 'a3'],
  ['Gör dig spelbar halvt rättvänd och ta med bollen med bortre foten.', { a4: [58, 44], b4: [46, 44] }, 'a4'],
  ['Passning till målvakten på andra sidan.', {}, 'g2'],
  ['Nu andra hållet. Byt målvakt då och då.', { b5: [54, 50], b4: [44, 42] }, 'b5'],
]);

_SAM('sam31', [_Z(20, 3, 60, 58), _L(20, 22.3, 80, 22.3), _L(20, 41.7, 80, 41.7), _G(50, 3), _G(50, 61)], {
  g1: [50, 58], a1: [38, 50], a2: [62, 50], a3: [30, 32], a4: [50, 34], a5: [70, 32], a6: [50, 14], g2: [50, 6],
  b1: [40, 26], b2: [60, 26], b3: [42, 36], b4: [58, 36],
}, [
  ['2-3-1 mot 4 försvarare. En lagdel i varje tredjedel. Försvararna startar bakom retreatlinjen.', {}, 'g1'],
  ['Målvakten startar. Två försvarare får pressa direkt.', { b3: [40, 46], b4: [58, 46] }, 'a1'],
  ['Spela igenom försvararnas lagdelar – annars utanför dem.', { a4: [48, 32], b3: [44, 40] }, 'a4'],
  ['Alla försvarare får pressa i mittredjedelen.', { b1: [43, 28], b2: [54, 28], a6: [54, 18] }, 'a6'],
  ['De två andra pressar i sista tredjedelen.', { b2: [58, 21] }, 'a6'],
  ['Passning till målvakten – poäng om försvararna inte nuddat bollen.', {}, 'g2'],
  ['Vinner försvararna bollen gör de mål i valfritt mål.', { b3: [44, 44], a1: [40, 50] }, 'b3'],
]);

(function () {
  /* Fyra par i takt; bollen visas hos första paret */
  const Y = [14, 26, 38, 50];
  const pl = {}; Y.forEach((y, i) => { pl['a' + (i + 1)] = [28, y]; pl['b' + (i + 1)] = [72, y]; });
  const st = (ax, bx) => { const o = {}; Y.forEach((y, i) => { o['a' + (i + 1)] = [ax, y]; if (bx != null) o['b' + (i + 1)] = [bx, y]; }); return o; };
  const st2 = bx => { const o = {}; Y.forEach((y, i) => { o['b' + (i + 1)] = [bx, y]; }); return o; };
  _SAM('sam32', [_L(50, 8, 50, 56)], pl, [
    ['Två spelare mittemot varandra med en boll per par.', {}, 'a1'],
    ['Driv upp bollen mot din partner.', st(58), 'a1'],
    ['180-gradersvändning – ta bollen med foten längst från motståndaren.', st(60), 'a1'],
    ['Öka tempot tillbaka till startpositionen.', st(28), 'a1'],
    ['Passa till partnern.', {}, 'b1'],
    ['Partnern gör samma sak. Tränaren väljer sätt att driva och vända.', st2(42), 'b1'],
    ['Vänd och tillbaka. 3 minuter övning, 1 minut förberedelseträning.', st2(72), 'b1'],
  ]);
})();

_SAM('sam33', [_Z(38, 8, 24, 48), _L(38, 24, 62, 24), _L(38, 40, 62, 40)], {
  a1: [46, 60], a2: [54, 61], a3: [42, 48], a4: [57, 32], a5: [45, 16], a6: [40, 63], a7: [43, 64],
}, [
  ['21 × 12 meter i tre zoner. En anfallare i varje zon. Två spelare startar med boll.', {}, 'a1'],
  ['Driv in i första zonen.', { a1: [47, 52], a2: [55, 54] }, 'a1'],
  ['Spela med zonspelaren – väggspel.', { a1: [49, 46] }, 'a3'],
  ['Tillbaka i djupet. Zonspelaren stannar i sin zon.', { a1: [48, 38] }, 'a1'],
  ['In i nästa zon – passning till zonspelaren.', { a2: [59, 38] }, 'a4'],
  ['Medspelaren tar löpningen framåt och får bollen.', { a2: [56, 22], a1: [46, 26] }, 'a2'],
  ['Kombinera i sista zonen.', { a1: [50, 14] }, 'a5'],
  ['Driv över linjen. Byt zonspelare efter en stund. Progression: en försvarare i varje zon.', { a1: [51, 6] }, 'a1'],
]);

_SAM('sam34', [_Z(4, 3, 92, 59), _Z(28, 3, 44, 16), _G(50, 3)], {
  g1: [50, 6], a1: [50, 57], a2: [14, 40], a3: [56, 38], a4: [86, 40], a5: [50, 26],
  b1: [36, 26], b2: [64, 26], b3: [46, 38],
}, [
  ['Anfall 1-3-1 mot 2-1 på en planhalva. Start från mittcirkeln.', {}, 'a1'],
  ['Spela ut på kanten.', { a4: [86, 36] }, 'a4'],
  ['Djupledslöpning in i guldzonen – kanten driver in i assistytan.', { a4: [84, 18], a5: [56, 13], b1: [42, 13], b2: [62, 15], a3: [48, 24], b3: [46, 30] }, 'a4'],
  ['Passning in i guldzonen.', {}, 'a5'],
  ['Avslut med få tillslag.', {}, [52, 2]],
  ['Ny start. Försvararna vill vinna bollen och driva förbi mittlinjen.', { a1: [50, 57], a2: [14, 40], a3: [56, 38], a4: [86, 40], a5: [50, 26], b1: [36, 26], b2: [64, 26], b3: [46, 38] }, 'a1'],
  ['Försvarare bryter passningen …', { b3: [52, 46] }, 'b3'],
  ['… och kontrar över mittlinjen.', { b3: [54, 62], a1: [50, 58] }, 'b3'],
]);

_SAM('sam35', [_Z(25, 3, 50, 58), _L(25, 22.3, 75, 22.3), _L(25, 41.7, 75, 41.7), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], a1: [36, 12], a2: [64, 12], a3: [30, 30], a4: [50, 32], a5: [70, 30], a6: [52, 47],
  g2: [50, 58], b1: [40, 25], b2: [60, 25], b3: [42, 36], b4: [58, 36], b5: [42, 50], b6: [60, 51],
}, [
  ['7 mot 7. Blå har två spelare låsta i varje tredjedel. Orange rör sig fritt.', {}, 'g1'],
  ['Orange målvakt startar. Blås främre par kliver in från retreatlinjen.', { b1: [40, 16], b2: [58, 15] }, 'a1'],
  ['Spela vidare mot kanten.', { a3: [28, 28], b3: [34, 31] }, 'a3'],
  ['In i sista tredjedelen.', { a6: [52, 46], a4: [40, 50], b5: [46, 48] }, 'a6'],
  ['Passning in i guldzonen.', { a4: [43, 53] }, 'a4'],
  ['Avslut!', { b5: [48, 50] }, [48, 62]],
  ['Vinner blå bollen försöker de göra mål på orange. Byt roller efter en stund.', {}, 'g2'],
]);

const _S36 = [_Z(4, 3, 92, 59), _Z(28, 3, 44, 17), _L(28, 32, 72, 32), _L(28, 48, 72, 48), _C(30, 48), _C(36, 48), _C(64, 48), _C(70, 48), _G(50, 3)];
_SAM('sam36', _S36, {
  g1: [50, 6], a1: [30, 20], a2: [70, 20], a3: [16, 18], a4: [84, 18],
  b1: [32, 35], b2: [68, 35], b3: [16, 36], b4: [84, 36],
}, [
  ['Målvakt + två backar mot två forwards. Forwards startar bakom 15-meterslinjen.', {}, 'g1'],
  ['Inspark till backen – öppen kroppsvinkel framåt.', { b1: [32, 28], b2: [54, 28] }, 'a1'],
  ['Spelvändning till andra backen.', { b1: [36, 22], b2: [62, 26] }, 'a2'],
  ['Hota framåt och driv.', { a2: [72, 36], b2: [66, 34] }, 'a2'],
  ['Passning in i konmålet – poäng!', {}, [67, 48]],
  ['Ny inspark. Vilande spelare går in när bollen är ur spel.', { a2: [70, 20], b1: [32, 35], b2: [68, 35] }, 'g1'],
  ['Forwards pressar utåt och vinner bollen …', { b1: [30, 23], a1: [28, 20] }, 'b1'],
  ['… och går på avslut.', { b1: [38, 16] }, [46, 2]],
]);

_SAM('sam37', [_Z(10, 3, 80, 58), _Z(30, 3, 40, 14), _G(50, 3), _C(18, 60), _C(25, 60), _C(75, 60), _C(82, 60)], {
  g1: [50, 6], a1: [38, 12], a2: [62, 12], a3: [18, 24], a4: [50, 26], a5: [82, 24], a6: [36, 40], a7: [64, 40], a8: [50, 52],
  b1: [42, 18], b2: [58, 18], b3: [30, 30], b4: [50, 32], b5: [70, 30], b6: [34, 48], b7: [50, 44], b8: [66, 48],
}, [
  ['Anfallande lag 2-3-2-1 mot hög press. Mål görs i konmålen vid mittlinjen.', {}, 'g1'],
  ['Målvakten spelar till mittback.', { b1: [41, 15] }, 'a1'],
  ['Ut till ytter – orientera dig före passningen.', { a3: [16, 26], b3: [22, 28], b1: [36, 14] }, 'a3'],
  ['Spela igenom lagdelen till halvt rättvänd mittfältare.', { a6: [34, 38], b4: [42, 36], b3: [24, 30] }, 'a6'],
  ['Spela tidigt till forwarden.', { a8: [44, 52], b7: [48, 48], b6: [36, 52] }, 'a8'],
  ['Driv mot konmålet …', { a8: [28, 56], b6: [30, 54] }, 'a8'],
  ['… och spela in bollen. Mål!', {}, [21.5, 60]],
  ['Försvarande lag pressar intensivt – vinner de bollen kontrar de mot mål.', { a8: [50, 52], b6: [34, 48], b4: [46, 20], a4: [50, 26], b7: [50, 44] }, 'b4'],
  ['Kontra och avslut.', { b4: [50, 12] }, [48, 2]],
]);

_SAM('sam38', [_Z(5, 3, 90, 58), _L(23, 3, 23, 61), _L(41, 3, 41, 61), _L(59, 3, 59, 61), _L(77, 3, 77, 61), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], a1: [32, 12], a2: [68, 12], a3: [14, 24], a4: [50, 24], a5: [86, 24], a6: [32, 38], a7: [68, 38], a8: [50, 48],
  g2: [50, 58], b1: [42, 18], b2: [58, 18], b3: [24, 30], b4: [50, 34], b5: [76, 30], b6: [36, 47], b7: [64, 47], b8: [56, 53],
}, [
  ['9 mot 9 i fem korridorer. Max två passningar i samma korridor.', {}, 'g1'],
  ['Speluppbyggnad från målvakten.', { b1: [38, 15] }, 'a1'],
  ['Byt korridor – spelbar i alla fem.', { a3: [14, 26], b3: [20, 28] }, 'a3'],
  ['Spela till rättvänd spelare i ny korridor.', { a6: [32, 34], b4: [42, 34] }, 'a6'],
  ['Flytta upp laget när bollen spelas framåt.', { a4: [50, 30], a1: [32, 20], a2: [68, 20], b4: [44, 36] }, 'a4'],
  ['Spelvändning till bortre sidan.', { a7: [70, 40], b5: [74, 34], b7: [66, 46] }, 'a7'],
  ['In i djupet …', { a8: [56, 50], b8: [60, 54] }, 'a8'],
  ['… och avslut.', {}, [47, 62]],
]);

_SAM('sam39', _S36, {
  g1: [50, 6], a1: [30, 20], a2: [70, 20], a3: [48, 30], a4: [16, 18], a5: [84, 18],
  b1: [32, 35], b2: [68, 35], b3: [53, 36], b4: [16, 36], b5: [84, 36],
}, [
  ['Målvakt + två backar + innermittfältare mot två forwards + innermittfältare.', {}, 'g1'],
  ['Inspark till backen.', { b1: [32, 27] }, 'a1'],
  ['Passning till innermittfältaren.', { a3: [46, 28], b3: [50, 32], b1: [34, 24] }, 'a3'],
  ['Vänd ut ur pressen och driv.', { a3: [42, 38], b3: [46, 36] }, 'a3'],
  ['Över 24-meterslinjen eller in i konmålet – poäng!', { a3: [36, 44], b3: [40, 42] }, [33, 48]],
  ['Ny inspark. Vinner motståndarna bollen …', { a1: [30, 20], a3: [48, 30], b1: [32, 35], b3: [53, 36] }, 'g1'],
  ['… pressar de utåt och bryter passningen.', { b3: [48, 26] }, 'b3'],
  ['Avslut!', { b3: [50, 16] }, [52, 2]],
]);

_SAM('sam40', [_C(34, 14), _C(66, 14), _C(66, 50), _C(34, 50)], {
  a1: [31, 14], a2: [27, 12], a3: [69, 14], a4: [69, 50], a5: [31, 50],
}, [
  ['Passningskvadrat. Minst två spelare vid startkonen.', {}, 'a1'],
  ['Passa till nästa kona och spring dit du passat.', { a1: [64, 10], a2: [31, 14] }, 'a3'],
  ['Ta emot på rätt fot och passa vidare.', { a1: [69, 14], a3: [72, 47] }, 'a4'],
  ['Följ passningen.', { a3: [69, 50], a4: [37, 54] }, 'a5'],
  ['Runt hela kvadraten.', { a4: [31, 50], a5: [27, 11] }, 'a2'],
  ['Variera: byt håll, ett tillslag, kort-kort-lång eller väggspel. Efter halva tiden: 14 × 14 meter.', { a2: [64, 10], a5: [31, 14] }, 'a1'],
]);

_SAM('sam41', [_Z(26, 6, 48, 52), _C(42, 24), _C(58, 24), _C(42, 40), _C(58, 40)], {
  a1: [30, 32], a2: [44, 12], a3: [58, 12], a4: [70, 32], a5: [44, 52], a6: [58, 52],
  b1: [46, 28], b2: [54, 30], b3: [48, 36],
}, [
  ['Anfallarna rör sig fritt utanför mittkvadraten. Försvararna försvarar kvadraten.', {}, 'a1'],
  ['Hitta en passningslinje.', { a2: [38, 14] }, 'a2'],
  ['Passerande passning genom kvadraten – poäng!', { b1: [44, 28] }, 'a6'],
  ['Flytta bollen och sök nästa lucka.', { a1: [30, 38], a5: [36, 54] }, 'a1'],
  ['Igen genom mitten!', { b3: [46, 34], b2: [54, 28] }, 'a4'],
  ['Försvararna bryter passningen …', { b2: [55, 20], a3: [62, 12] }, 'b2'],
  ['… och driver ut ur ytan. Laget som stoppar flest passningar vinner.', { b2: [55, 3] }, 'b2'],
]);

_SAM('sam42', [_Z(25, 6, 50, 52)], {
  a1: [30, 12], a2: [68, 14], a3: [50, 54], j1: [28, 40], j2: [72, 40], j3: [50, 9],
  b1: [44, 26], b2: [56, 30], b3: [48, 40],
}, [
  ['Tre lag. Orange och vita håller bollen (6 mot 3), blå jagar.', {}, 'a1'],
  ['Skydda bollen och gör ytan stor.', { b1: [40, 18] }, 'j3'],
  ['Spela vidare.', { b2: [60, 24] }, 'a2'],
  ['Blå vinner bollen!', { b2: [69, 26] }, 'b2'],
  ['Laget som tappade bollen försvarar direkt – ingen paus.', { a1: [40, 24], a2: [62, 26], a3: [48, 38], b1: [30, 14], b3: [34, 50], b2: [72, 28] }, 'b2'],
  ['Blå och vita håller nu bollen mot orange.', { a2: [66, 32] }, 'j2'],
  ['Spelet fortgår utan stopp.', { a3: [40, 44] }, 'b3'],
]);

_SAM('sam43', [_Z(14, 3, 72, 58), _L(14, 32, 86, 32), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], a1: [30, 12], a2: [50, 13], a3: [70, 12], a4: [40, 26], a5: [60, 26], a6: [22, 40], a7: [50, 44], a8: [78, 40],
  g2: [50, 58], b1: [40, 17], b2: [60, 17], b3: [50, 22], b4: [24, 24], b5: [76, 24], b6: [40, 36], b7: [60, 36], b8: [52, 52],
}, [
  ['9 mot 9. Orange bygger upp från målvakten, blå pressar högt och intensivt.', {}, 'g1'],
  ['Inspark till mittback – blå pressar direkt.', { b1: [34, 14] }, 'a1'],
  ['Spela igenom första pressen.', { a4: [38, 24], b3: [44, 22] }, 'a4'],
  ['Ut på kanten.', { a6: [20, 36], b4: [22, 30] }, 'a6'],
  ['Driv framåt – medspelarna löper i djupet.', { a6: [22, 48], a7: [46, 50], b6: [32, 44], b8: [50, 54] }, 'a6'],
  ['Passning in i straffområdet …', {}, 'a7'],
  ['… och mål. Träna fasta situationer när bollen gått ur spel.', {}, [49, 62]],
]);

_SAM('sam44', [..._sq(30, 12, 70, 52), ..._sq(44, 26, 56, 38)], {
  a1: [47, 29], a2: [53, 35], a3: [46, 36], a4: [50, 8], a5: [74, 32], a6: [50, 56], a7: [26, 32],
}, [
  ['Tre spelare i mitten, två har boll. En spelare utanför varje sida.', {}, 'a1'],
  ['Spela ut till valfri spelare och följ efter passningen.', { a1: [46, 11] }, 'a4'],
  ['Passa in först när en spelare i mitten är redo.', { a4: [50, 28], a3: [47, 34] }, 'a3'],
  ['Ut igen – följ bollen och byt plats.', { a3: [71, 28] }, 'a5'],
  ['In till den fria spelaren i mitten.', { a5: [55, 31], a4: [48, 33] }, 'a4'],
  ['Hela tiden minst en fri spelare i mitten. 3 minuter spel, 1 minut förberedelseträning.', { a4: [29, 28] }, 'a7'],
]);

(function () {
  const ytor = [_Z(28, 8, 44, 48), _L(50, 8, 50, 56), _L(28, 32, 72, 32)];
  _SAM('sam45', ytor, {
    a1: [31, 11], a2: [47, 11], a3: [31, 29], a4: [47, 29],
    b1: [53, 11], b2: [69, 11], b3: [69, 29], b4: [53, 29],
    a5: [53, 35], a6: [69, 35], a7: [69, 53], a8: [53, 53],
    b5: [47, 35], b6: [31, 35], b7: [31, 53], b8: [47, 53],
  }, [
    ['Fyra lag, ett lag per ruta. Varje lag har en boll.', {}, 'b1'],
    ['Tränarens signal: en spelare från varje lag springer in i nästa ruta.', { a4: [61, 20], b4: [61, 44], a5: [39, 44], b5: [39, 20] }, 'b1'],
    ['3 mot 1 i varje ruta – jaga bollen.', { a4: [64, 15] }, 'b2'],
    ['Återerövra bollen …', { a4: [69, 21] }, 'a4'],
    ['… och driv ut ur ytan.', { a4: [77, 21] }, 'a4'],
    ['Tillbaka till din ruta och hjälp lagkamraterna – 4 mot 1. Ny omgång med ny spelare.', { a4: [47, 29] }, [77, 21]],
  ]);
  _SAM('sam46', ytor, {
    a1: [34, 14], a2: [44, 26], a3: [58, 14], a4: [66, 26], a5: [36, 46], a6: [62, 48],
    b1: [42, 17], b2: [60, 21], b3: [78, 20], b4: [82, 20], b5: [78, 26], b6: [82, 26],
  }, [
    ['6 anfallare mot 2 pressande. Max två anfallare i varje liten ruta.', {}, 'a1'],
    ['Passa och rör dig.', { b1: [40, 22] }, 'a2'],
    ['Byt ruta för att undvika 2 mot 2.', { b2: [63, 23], a3: [56, 10] }, 'a4'],
    ['Spela vidare.', { a3: [56, 40], b2: [64, 36] }, 'a6'],
    ['Fem passningar i rad – 1 poäng.', { b1: [48, 44] }, 'a3'],
    ['Försvararna bryter – anfallarna tappar 1 poäng.', { b1: [46, 44] }, 'b1'],
    ['Driv bollen ut ur ytan.', { b1: [46, 60] }, 'b1'],
    ['Efter 30 sekunder kommer två nya pressare in.', { b1: [78, 32], b2: [82, 32], b3: [44, 22], b4: [58, 30] }, 'a5'],
  ]);
})();

_SAM('sam47', [_Z(38, 8, 24, 48), _L(38, 24, 62, 24), _L(38, 40, 62, 40), _C(46, 8), _C(54, 8)], {
  a1: [42, 50], a2: [58, 50], a3: [50, 44], b1: [44, 32], b2: [56, 32], a4: [50, 16],
}, [
  ['30 × 15 meter i tre zoner. Försvararna i mitten, forwarden bakom.', {}, 'a1'],
  ['En försvarare åt gången får pressa i anfallarnas zon. Minst två tillslag.', { b1: [45, 46] }, 'a1'],
  ['Spelvändning – försvararna flyttar med.', { b2: [52, 32], b1: [46, 38] }, 'a2'],
  ['Hitta luckan och spela förbi mittzonen till forwarden.', { a4: [56, 17] }, 'a4'],
  ['Bryter försvararna …', { a4: [50, 16], b2: [54, 28] }, 'b2'],
  ['… spelas bollen tillbaka till anfallarna. Byt uppgifter efter en stund.', { b2: [56, 32] }, 'a3'],
  ['Progression: forwarden gör mål i konmålet efter minst fyra tillslag.', { a4: [54, 15] }, 'a4'],
  ['Mål!', { a4: [51, 11] }, [50, 6]],
]);

_SAM('sam48', [_Z(32, 8, 36, 48), _L(32, 32, 68, 32), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], g2: [50, 58], a1: [38, 14], a2: [62, 16], a3: [50, 26], a4: [38, 40], a5: [62, 42], a6: [50, 50],
  b1: [44, 18], b2: [56, 22], b3: [44, 44], b4: [56, 38],
}, [
  ['Två ytor. Målvakterna är alltid med anfallande lag. Lika många i varje yta.', {}, 'g1'],
  ['Målvakten startar och ger sedan speldjup bakåt.', { b1: [42, 16] }, 'a1'],
  ['Minst tre passningar i varje yta.', { b2: [52, 24] }, 'a3'],
  ['Tre!', { b2: [58, 20], a2: [64, 14] }, 'a2'],
  ['Spela in i nästa yta – anfallarna får röra sig fritt.', { a3: [48, 36], b4: [58, 40] }, 'a5'],
  ['Tre passningar även här …', { b3: [46, 46] }, 'a6'],
  ['… och sedan till motsatt målvakt.', { b3: [48, 48] }, 'g2'],
  ['Försvararna vill vinna bollen och spela till målvakten.', { b3: [42, 44] }, 'b3'],
  ['Bollvinst – passning till målvakten.', {}, 'g2'],
]);

_SAM('sam49', [_Z(14, 3, 72, 58), _Z(30, 3, 40, 14), _L(14, 32, 86, 32), _G(50, 3)], {
  g1: [50, 6], a1: [32, 12], a2: [50, 13], a3: [68, 12], a4: [20, 24], a5: [80, 24], a6: [40, 28], a7: [60, 28], a8: [50, 40],
  b1: [40, 23], b2: [60, 23], b3: [26, 32], b4: [50, 34], b5: [74, 32], b6: [38, 44], b7: [62, 44], b8: [50, 52],
}, [
  ['9 mot 9. Blå samlas i lagdelar minst 9 meter från straffområdet.', {}, 'g1'],
  ['Högt försvarsspel: när målvakten startar pressar blå direkt.', { b1: [46, 17], b2: [58, 18] }, 'a2'],
  ['Pressa – styr spelet utåt.', { b1: [36, 14], b3: [24, 26] }, 'a1'],
  ['Bryt passningen!', { b3: [23, 20] }, 'b3'],
  ['Kontra snabbt.', { b1: [42, 10], a1: [34, 14] }, 'b1'],
  ['Avslut och mål.', {}, [47, 2]],
  ['Progression: mittplanspress i centrala tredjedelen, eller lågt försvarsspel från egen planhalva.', { b1: [40, 34], b2: [60, 34], b3: [26, 40], b4: [50, 42], b5: [74, 40], b6: [38, 50], b7: [62, 50], b8: [50, 56], a1: [32, 12] }, 'g1'],
]);

_SAM('sam50', [_Z(31, 3, 38, 58), _L(31, 32, 69, 32), _Z(40, 3, 20, 10), _Z(40, 51, 20, 10), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], a1: [38, 14], a2: [50, 14], a3: [62, 14], a6: [44, 26], a7: [58, 28], a4: [40, 42], a5: [60, 44],
  g2: [50, 58], b1: [38, 50], b2: [50, 50], b3: [62, 50], b6: [46, 36], b7: [60, 38], b4: [42, 22], b5: [58, 20],
}, [
  ['Planen delad på mitten. Backlinje och målvakt bara på egen halva, forwards bara på offensiv halva.', {}, 'g1'],
  ['Bygg upp från målvakten.', { b4: [44, 18] }, 'a2'],
  ['Mittfältarna rör sig fritt.', { a6: [44, 30], b6: [46, 34] }, 'a6'],
  ['Spela till forwarden.', { b1: [40, 47], b2: [46, 50] }, 'a4'],
  ['Backlinjen samarbetar – press och täckning.', { a7: [54, 40], b2: [52, 46], b3: [58, 50] }, 'a4'],
  ['Backlinjen bryter.', { b2: [50, 42] }, 'b2'],
  ['Spela upp bollen till egen forward.', { b6: [46, 32], b4: [42, 18] }, 'b4'],
  ['Avslut! Progression: backlinjen får delta på offensiv halva.', {}, [47, 2]],
]);

_SAM('sam51', [_Z(38, 8, 24, 48), _L(38, 24, 62, 24), _L(38, 40, 62, 40)], {
  a1: [44, 60], a2: [54, 61], a3: [57, 49], b1: [46, 46], a4: [42, 32], b2: [54, 30], a5: [57, 16], b3: [46, 14],
}, [
  ['Tre zoner med en försvarare och en anfallare i varje. Två spelare startar med boll.', {}, 'a1'],
  ['In i första zonen – 3 mot 1.', { a1: [46, 53], a2: [54, 54], b1: [47, 48] }, 'a1'],
  ['Spela runt försvararen.', { b1: [52, 47] }, 'a3'],
  ['In i nästa zon – nu får alla följa med.', { a1: [44, 38], a2: [56, 38], a3: [58, 42] }, 'a1'],
  ['Passerad försvarare: kom på försvarssidan!', { b1: [50, 34], b2: [48, 28], a1: [44, 34] }, 'a4'],
  ['Spela vidare in i sista zonen.', { a2: [56, 22], b2: [52, 24], b1: [52, 30] }, 'a2'],
  ['Driv över linjen.', { a2: [56, 6], b3: [52, 12] }, 'a2'],
  ['Vinner försvararna bollen ska de driva över linjen där övningen startade.', { a1: [38, 62], a2: [62, 62], a3: [57, 49], b1: [46, 46], a4: [42, 32], b2: [54, 30], b3: [46, 14] }, 'b1'],
  ['Laget som tappat bollen kan återerövra.', { b1: [48, 60], a3: [52, 56] }, 'b1'],
]);

_SAM('sam52', [_Z(26, 3, 48, 58), _Z(36, 3, 28, 12), _Z(36, 49, 28, 12), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], g2: [50, 58], j1: [20, 32], j2: [80, 32],
  a1: [36, 22], a2: [50, 20], a3: [64, 22], a4: [42, 38], a5: [58, 38],
  b1: [40, 30], b2: [60, 30], b3: [44, 48], b4: [56, 48], b5: [50, 42],
}, [
  ['Dubbla straffområden. En joker på varje långsida är med bollhållande lag.', {}, 'a2'],
  ['Spela ut till jokern – han får inte pressas och har max två tillslag.', { a4: [46, 44], a5: [60, 44] }, 'j2'],
  ['Inlägg! Försvara inlägget med många spelare.', { a4: [46, 50], b3: [45, 52], b4: [56, 52] }, 'b4'],
  ['Bollvinst – nu anfaller blå.', { b2: [62, 26], b4: [56, 46] }, 'b2'],
  ['Blå använder jokern på andra sidan.', { b1: [42, 16], a1: [36, 18] }, 'j1'],
  ['Inlägg och avslut.', { b1: [46, 12], a2: [52, 12] }, 'b1'],
  ['Mål! Byt jokrar efter en stund.', {}, [47, 2]],
]);

_SAM('sam53', [_Z(34, 6, 32, 52)], {
  j1: [50, 61], a1: [40, 44], a2: [60, 40], a3: [50, 28], b1: [44, 36], b2: [56, 32], b3: [50, 18],
}, [
  ['Jokern bakom ytan startar med boll. Lika många i varje lag.', {}, 'j1'],
  ['Passning till anfallande lag.', { b1: [42, 40] }, 'a1'],
  ['Pressad? Tillbakaspel till jokern – max tre tillslag.', {}, 'j1'],
  ['Gör dig spelbar på andra sidan.', { a2: [62, 44], b2: [58, 38] }, 'a2'],
  ['Spela framåt …', { a3: [54, 22], b3: [48, 20] }, 'a3'],
  ['… och driv över motsatt kortlinje.', { a3: [55, 5] }, 'a3'],
  ['Ny start. Försvararna bryter …', { a3: [50, 28], b3: [50, 18], a2: [60, 40], b2: [58, 34] }, 'a2'],
  ['… och passar bollen till jokern. Byt uppgifter efter en stund.', { b2: [60, 38] }, 'j1'],
]);

_SAM('sam55', [_Z(30, 8, 40, 48), _C(34, 8), _C(40, 8), _C(60, 8), _C(66, 8), _C(34, 56), _C(40, 56), _C(60, 56), _C(66, 56)], {
  a1: [37, 59], a2: [63, 59], a3: [37, 63], a4: [63, 63], b1: [37, 5], b2: [63, 5], b3: [37, 1], b4: [63, 1],
}, [
  ['Två led nere med bollar, två led uppe. Passningarna slås samtidigt och diagonalt.', {}, 'a1'],
  ['Efter passningen blir du försvarare – två 1 mot 1.', { a1: [42, 50], a2: [58, 50], b1: [37, 12], b2: [63, 12] }, 'b2'],
  ['Bollhållarna anfaller mot motsatt sida.', { b2: [62, 28], b1: [38, 28], a1: [56, 36], a2: [42, 36] }, 'b2'],
  ['Försvararen vinner bollen i andra duellen – den som tappade hjälper kompisen: 2 mot 2.', { b2: [62, 40], a1: [60, 44], b1: [50, 40], a2: [44, 30] }, 'b2'],
  ['Kombinera förbi.', { b1: [42, 48], a2: [44, 42] }, 'b1'],
  ['Mål genom konmålet.', { b1: [37, 56] }, 'b1'],
  ['Spelet fortgår tills båda bollarna är i mål eller utanför. Byt led.', { b1: [46, 60] }, null],
]);

(function () {
  const Y = [14.5, 27.5, 40.5, 53.5];
  const st = (bx, ax, dy) => { const o = {}; Y.forEach((y, i) => { o['b' + (i + 1)] = [bx, y - (dy || 0)]; o['a' + (i + 1)] = [ax, y + (dy || 0)]; }); return o; };
  const pl = st(27, 73);
  _SAM('sam56', [_Z(30, 8, 40, 52), _L(30, 21, 70, 21), _L(30, 34, 70, 34), _L(30, 47, 70, 47)], pl, [
    ['Flera korridorer, 5 × 12 meter. Försvararen startar med boll.', {}, 'b1'],
    ['Försvararen passar igång bollen …', st(40, 73), 'a1'],
    ['… och sätter press – minska tid och yta.', st(52, 62), 'a1'],
    ['Anfallaren försöker passera.', st(48, 50, 2.5), 'a1'],
    ['Mål: driv förbi linjen där övningen startade.', st(52, 27, 2.5), 'a1'],
    ['Vinner försvararen bollen kontrar han över bortre linjen – en kontring tillåten. Byt led.', st(27, 73), 'b1'],
  ]);
})();

_SAM('sam57', [_Z(38, 8, 24, 48)], {
  a1: [44, 58, 'X1'], a2: [56, 47, 'X2'], b1: [44, 9, 'O1'], b2: [56, 9, 'O2'], a3: [38, 62], b3: [38, 3],
}, [
  ['2 mot 2 på 30 × 15 meter. X1 passar till X2.', {}, 'a1'],
  ['Lag O kliver ut: närmaste pressar, den andra täcker.', { b2: [56, 36], b1: [48, 30], a1: [44, 46] }, 'a2'],
  ['Minska tid och yta för bollhållaren.', { a2: [58, 36], b2: [57, 31], b1: [50, 26] }, 'a2'],
  ['Bollen flyttas – byt roller i press och täckning.', { b1: [45, 38], b2: [52, 26] }, 'a1'],
  ['Erövra bollen!', { b1: [44, 42] }, 'b1'],
  ['Kontra och driv över lag X:s mållinje. En kontring tillåten. Byt led efter varje försök.', { b1: [46, 59], a1: [48, 50], a2: [54, 46] }, 'b1'],
]);

_SAM('sam60', [_Z(26, 3, 48, 58), _Z(36, 3, 28, 12), _Z(36, 49, 28, 12), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], g2: [50, 58], j1: [20, 32], j2: [80, 32],
  a1: [36, 22], a2: [50, 18], a3: [64, 22], a4: [40, 36], a5: [60, 36], a6: [50, 42],
  b1: [40, 28], b2: [60, 28], b3: [42, 48], b4: [58, 48], b5: [50, 38], b6: [50, 26],
}, [
  ['7 mot 7 på dubbla straffområden. Två jokrar på långsidorna, alltid med bollhållande lag.', {}, 'a2'],
  ['Gå direkt på avslut eller spela till jokern – som inte får pressas.', { a5: [62, 42] }, 'j2'],
  ['Jokern har max två tillslag. Försvararna täcker ytan framför mål.', { a4: [44, 50], a6: [54, 48], b3: [44, 52], b4: [58, 52] }, 'b4'],
  ['Erövrad boll – nu anfaller blå.', { b2: [64, 24], b4: [56, 46] }, 'b2'],
  ['Spela till jokern på andra sidan.', { b1: [42, 16], a1: [38, 18] }, 'j1'],
  ['Inlägg …', { b6: [52, 12], a2: [54, 14] }, 'b1'],
  ['… och avslut. Byt jokrar efter en stund.', {}, [47, 2]],
]);

_SAM('sam61', [_Z(25, 3, 50, 58), _L(25, 22.3, 75, 22.3), _L(25, 41.7, 75, 41.7), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], b1: [40, 15], b2: [60, 15], b3: [40, 32], b4: [60, 32],
  g2: [50, 58], a1: [34, 50], a2: [66, 50], a3: [28, 36], a4: [50, 44], a5: [72, 36], a6: [50, 26],
}, [
  ['7 mot 5. Försvararna: målvakt + 2 i första tredjedelen och 2 i den centrala.', {}, 'g2'],
  ['Anfallarna bygger upp.', { b3: [38, 40] }, 'a1'],
  ['Försvararna i mitten försvarar för fullt.', { a3: [26, 30], b3: [30, 32] }, 'a3'],
  ['Anfallarna når sista tredjedelen – mittförsvararna kommer på försvarssida.', { a3: [28, 18], b3: [40, 18], b4: [56, 20], b1: [33, 13], b2: [58, 11], a6: [50, 16], a5: [70, 20] }, 'a3'],
  ['Spelvändning.', { a5: [70, 14] }, 'a5'],
  ['Skydda målet – täck avslutet.', { b2: [64, 10], a6: [52, 12] }, 'a6'],
  ['Avslut! Vid bollvinst sker kontring och återerövring.', {}, [48, 2]],
]);

_SAM('sam62', [_Z(30, 3, 40, 58), _L(30, 32, 70, 32), _C(40, 32), _C(50, 32), _C(60, 32), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], b1: [36, 14], b2: [50, 12], b3: [64, 14], b4: [38, 22], b5: [62, 22], b6: [50, 26],
  g2: [50, 58], a1: [38, 40], a2: [64, 38], a3: [36, 50], a4: [52, 50], a5: [64, 46], a6: [54, 36],
}, [
  ['Komma till avslut genom samarbete.', {}, 'g2'],
  ['Spela ut från målvakten.', {}, 'a1'],
  ['Hitta spelaren i mitten.', { a6: [52, 34] }, 'a6'],
  ['Samarbete framåt.', { a1: [42, 26], b4: [40, 20] }, 'a1'],
  ['Avslut!', {}, [52, 2]],
]);

_SAM('sam63', [_Z(4, 3, 92, 59), _Z(26, 3, 48, 16), _L(4, 19, 96, 19), _G(50, 3)], {
  g1: [50, 6], b1: [32, 23], b2: [50, 23], b3: [68, 23], b4: [50, 33],
  a1: [12, 44], a2: [36, 46], a3: [64, 46], a4: [50, 56], a5: [88, 52],
}, [
  ['Anfall i överläge mot målvakt, backlinje och en mittfältare. Tränaren står på mittlinjen.', {}, [97, 42]],
  ['Tränaren spelar till målvakten.', {}, 'g1'],
  ['Målvakten startar spelet till anfallande lag.', {}, 'a1'],
  ['Spela fritt – skapa överlägen.', { a2: [36, 38], b4: [44, 34] }, 'a2'],
  ['Försvararna skyddar ytan framför straffområdet …', { a3: [62, 30], b3: [64, 24] }, 'a3'],
  ['… och går ner först när bollen spelas in bakom linjen.', { a3: [60, 12], b3: [67, 14], b2: [52, 14], a2: [44, 22] }, 'a3'],
  ['Avslut!', {}, [53, 2]],
  ['Ny start. Vinner försvararna bollen …', { a1: [12, 44], a2: [36, 36], a3: [64, 46], b2: [42, 30], b3: [68, 23] }, 'b2'],
  ['… passar de till tränaren på mittlinjen.', {}, [97, 42]],
]);

_SAM('sam64', [_Z(4, 3, 92, 59), _Z(26, 3, 48, 16), _L(4, 19, 96, 19), _G(50, 3), _C(32, 34), _C(50, 34), _C(70, 34)], {
  g1: [50, 6], b1: [32, 23], b2: [50, 23], b3: [70, 23], b4: [32, 29], b5: [50, 29], b6: [70, 29],
  a1: [50, 42], a2: [60, 52], a3: [12, 50], a4: [38, 52], a5: [88, 50],
}, [
  ['Anfall i överläge mot målvakt och backlinje. Backlinjen står i tre led och turas om.', {}, [72, 60]],
  ['Tränaren spelar igång till offensiv mittfältare.', {}, 'a2'],
  ['Snabbt ut till yttermittfältaren.', {}, 'a5'],
  ['Driv på kanten – medspelarna löper in i straffområdet.', { a5: [90, 22], a1: [56, 26], a4: [40, 26], a2: [64, 30] }, 'a5'],
  ['Bakom straffområdeslinjen – nu får försvararna gå ner.', { a5: [90, 12], a1: [54, 12], a4: [42, 14], a2: [64, 16], b1: [36, 9], b2: [50, 10], b3: [66, 11] }, 'a5'],
  ['Inlägg!', { a1: [56, 8] }, 'a1'],
  ['Mål! Vid bollvinst rensar försvararna till tränaren. Byt sida efter halva tiden.', {}, [53, 2]],
]);

_SAM('sam65', [_Z(38, 8, 24, 48)], {
  a1: [42, 58], a2: [58, 58], a3: [44, 34], a4: [56, 28], a5: [42, 6], a6: [58, 6],
}, [
  ['30 × 10 meter. Ett par i varje ände och spelare i mitten.', {}, 'a1'],
  ['Kontring: passa framåt via spelarna i mitten.', { a1: [42, 46], a2: [58, 44] }, 'a3'],
  ['Snabbt passningsspel – medspelaren löper.', { a2: [58, 36] }, 'a2'],
  ['Olika kombinationer framåt.', { a1: [44, 24], a2: [58, 30] }, 'a4'],
  ['Hela vägen till andra sidan.', { a1: [44, 18] }, 'a1'],
  ['Passa över bollen och växla med paret rakt över.', { a1: [46, 10], a2: [54, 10], a5: [42, 4], a6: [58, 4] }, 'a5'],
  ['Övningen vänder. Byt spelare i mitten efter ett par minuter.', { a5: [42, 18], a6: [58, 20] }, 'a4'],
]);

_SAM('sam66', [_Z(25, 3, 50, 58), _L(25, 22.3, 75, 22.3), _L(25, 41.7, 75, 41.7), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], a1: [34, 28], a2: [50, 26], a3: [66, 28], a4: [40, 37], a5: [60, 37],
  g2: [50, 58], b1: [44, 30], b2: [58, 31], b3: [50, 38], b4: [32, 38], b5: [68, 38],
}, [
  ['Spel i central tredjedel. Orange startar från målvakten och håller bollen.', {}, 'g1'],
  ['Målvakten är spelbar bakåt i första tredjedelen.', {}, 'a1'],
  ['Behåll bollen.', { b4: [34, 34] }, 'a4'],
  ['Tillbaka till målvakten.', { b4: [38, 30] }, 'g1'],
  ['Blå får lämna mitten och pressa målvakten.', { b1: [48, 12] }, 'g1'],
  ['Bollvinst!', { b2: [59, 24] }, 'b2'],
  ['Kontra – bli spelbar både framåt och bakåt.', { b1: [42, 14], b3: [52, 26] }, 'b1'],
  ['Avslut!', {}, [53, 2]],
]);

_SAM('sam67', [_Z(38, 16, 24, 32), _C(36, 8), _C(42, 8), _C(58, 8), _C(64, 8), _C(36, 56), _C(42, 56), _C(58, 56), _C(64, 56)], {
  a1: [42, 20], a2: [58, 22], a3: [40, 42], a4: [58, 42], a5: [50, 32], b1: [48, 25], b2: [45, 37], b3: [55, 34], b4: [50, 12], b5: [50, 53],
}, [
  ['Orange håller bollen i ytan. Blå har en spelare bakom varje kortsida.', {}, 'a1'],
  ['Håll bollen inom laget.', { b1: [54, 22] }, 'a2'],
  ['Spela vidare.', { b3: [54, 30] }, 'a5'],
  ['Blå vinner bollen!', { b2: [44, 37] }, 'b2'],
  ['Spela snabbt till spelaren bakom kortsidan.', {}, 'b5'],
  ['Han får inte göra mål själv – spela till en medspelare som löper ut.', { b3: [58, 52], a4: [56, 46] }, 'b3'],
  ['Driv genom konmålet. Orange får bara försvara inne i ytan.', { b3: [61, 60] }, 'b3'],
]);

_SAM('sam68', [_Z(14, 3, 72, 58), _L(14, 22.3, 86, 22.3), _L(14, 32, 86, 32), _L(14, 41.7, 86, 41.7), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], a1: [22, 45], a2: [38, 48], a3: [60, 48], a4: [78, 45], a5: [34, 55], a6: [66, 55],
  g2: [50, 58], b1: [50, 32], b2: [28, 50], b3: [50, 46], b4: [72, 50], b5: [44, 54], b6: [57, 54],
}, [
  ['Orange målvakt startar. Blå har en forward i mitten – resten är i egen tredjedel.', {}, 'g1'],
  ['Orange får avsluta först efter sju passningar.', {}, 'a2'],
  ['Passa inom laget.', { b2: [30, 47] }, 'a1'],
  ['Blå bryter!', { b3: [42, 47] }, 'b3'],
  ['Passa direkt till forwarden.', {}, 'b1'],
  ['Fyll på med löpningar – forwarden måste passa minst en gång.', { b4: [70, 30], b2: [30, 32], b3: [46, 38] }, 'b4'],
  ['Hela laget upp till central tredjedel innan avslut. Mittlinjen är offsidelinje.', { b5: [38, 40], b6: [60, 40], b4: [70, 16], b1: [52, 18] }, 'b4'],
  ['Avslut!', {}, [53, 2]],
]);

_SAM('sam69', [_Z(30, 8, 40, 50), _C(36, 14), _C(64, 14), _C(36, 52), _C(64, 52), ..._sq(46, 30, 54, 36)], {
  a1: [44, 28], a2: [56, 28], a3: [44, 38], a4: [56, 38],
}, [
  ['16 × 16 meter. Väntande spelare i mitten, en boll per två spelare.', {}, 'a1'],
  ['Driv i en åtta mellan konorna.', { a1: [32, 11] }, 'a1'],
  ['Runt övre konan …', { a1: [67, 11] }, 'a1'],
  ['… diagonalt genom mitten …', { a1: [50, 42] }, 'a1'],
  ['… runt nedre konorna.', { a1: [67, 55] }, 'a1'],
  ['Andra sidan.', { a1: [32, 55] }, 'a1'],
  ['Två varv, sedan lämnar du över – kommunicera!', { a1: [44, 39], a3: [44, 34] }, 'a3'],
  ['Väntande spelare håller bollen i luften. 3 minuter, 1 minut förberedelseträning.', { a3: [34, 22], a1: [44, 38] }, 'a3'],
]);

_SAM('sam70', [_Z(30, 8, 40, 50), _C(34, 13), _C(40, 17), _C(46, 19), _C(52, 17), _C(58, 11), _C(64, 11), _C(68, 15), _C(30, 58), _C(36, 58), _C(64, 58), _C(70, 58)], {
  a1: [27, 6, '1'], b1: [23, 4, '2'], a2: [19, 2], b2: [15, 1],
}, [
  ['Två och två: spelare 1 startar, spelare 2 följer efter.', {}, null],
  ['Spring bredvid konorna enligt banan.', { a1: [43, 23], b1: [34, 18] }, null],
  ['Följ John genom kurvan.', { a1: [61, 6], b1: [50, 22] }, null],
  ['Ut ur banan …', { a1: [70, 18], b1: [61, 8] }, null],
  ['… spelare 1 ökar och väljer ett konmål (A eller B). Spelare 2 försöker kulla!', { a1: [34, 55], b1: [42, 44] }, null],
  ['Variant: spelare 2 ska hinna före till det andra konmålet. 4–6 gånger.', { b1: [67, 56] }, null],
]);
ANIMS.sam70.noBall = true;

_SAM('sam71', [_C(54, 12), _C(44, 16), _C(54, 20), _C(44, 24), _C(54, 28), _C(44, 32), _C(36, 52), _C(64, 52)], {
  a1: [50, 6], a2: [50, 2], a3: [54, 1],
}, [
  ['15 × 15 meter. Sicksack framåt mellan konorna.', {}, null],
  ['Snabba fotsteg …', { a1: [42, 16] }, null],
  ['… och riktningsförändringar.', { a1: [56, 22] }, null],
  ['Ut ur banan.', { a1: [42, 32], a2: [50, 6] }, null],
  ['Öka farten mot och förbi en av konorna längst ner.', { a1: [67, 55], a2: [42, 16] }, null],
  ['Jogga tillbaka till start. 4–6 gånger.', { a1: [72, 24], a2: [56, 22] }, null],
  ['Nästa löp.', { a1: [59, 4], a2: [42, 32] }, null],
]);
ANIMS.sam71.noBall = true;

_SAM('sam72', [_Z(30, 5, 40, 53), _L(30, 7.7, 70, 7.7), _L(30, 18.4, 70, 18.4), _L(30, 45, 70, 45), _L(30, 55.3, 70, 55.3)], {
  a1: [36, 36], a2: [52, 28], a3: [64, 34], b1: [40, 38], b2: [55, 26], b3: [62, 38],
}, [
  ['Bestäm innan vem du markerar. Mål: passa bollen in i målzonen (M).', {}, 'a1'],
  ['Lura bort din markering – kom mot bollen …', { a2: [48, 34], b2: [51, 31] }, 'a1'],
  ['… och vänd i djupled.', { a2: [42, 14], b2: [44, 20] }, 'a1'],
  ['Försvararen får inte gå in i offsidezonen (O) förrän passningen kommit dit.', {}, 'a2'],
  ['In i målzonen – mål!', { a2: [42, 6], b2: [43, 12] }, 'a2'],
  ['Målgöraren startar igång bollen – försvararen får inte ta den förrän den passats.', { a3: [62, 26], b3: [62, 32] }, 'a3'],
  ['Bollen ur spel? Sök direkt upp den du ska markera.', { b2: [46, 22], a2: [44, 18] }, 'a3'],
]);

_SAM('sam73', [_Z(33, 4, 34, 56), _L(33, 15.2, 67, 15.2), _L(33, 48.8, 67, 48.8), _G(50, 4)], {
  g1: [50, 7], a1: [44, 57], a2: [58, 54], a3: [37, 34], a4: [50, 30], a5: [63, 34], a6: [50, 20],
  b1: [52, 51], b2: [38, 40], b3: [50, 38], b4: [62, 40], b5: [42, 18], b6: [58, 18],
}, [
  ['Båda lagen spelar 2-3-1. Start med 2 mot 1 i igångsättningszonen (I).', {}, 'a1'],
  ['Utnyttja överläget.', { b1: [54, 52] }, 'a2'],
  ['In i spelzonen (S) – alla anfallare får följa med.', { a2: [60, 44], b4: [62, 38] }, 'a2'],
  ['Lura bort din markering.', { a5: [66, 28] }, 'a5'],
  ['Spela framåt.', { a4: [48, 26], b3: [52, 32] }, 'a4'],
  ['Djupledslöpning in i målzonen (M) – försvararna får följa först när passningen kommer.', { a6: [46, 10], b5: [44, 13] }, 'a6'],
  ['Avslut!', {}, [52, 3]],
  ['Ny start. Vinner försvararna bollen …', { a1: [44, 57], a2: [58, 54], a6: [50, 20], b5: [42, 18], a5: [63, 34], a4: [50, 30], b3: [50, 38], b4: [62, 40], b1: [52, 51] }, 'a2'],
  ['… driver de över linjen där övningen startar.', { b1: [56, 52] }, 'b1'],
  ['Mål för försvararna!', { b1: [56, 61] }, 'b1'],
]);

(function () {
  const P = { a1: [36, 15], b1: [33, 11], a2: [64, 15], b2: [67, 11], a3: [50, 34], b3: [50, 29], a4: [36, 49], b4: [33, 53], a5: [64, 49], b5: [67, 53] };
  _SAM('sam74', [_Z(28, 6, 44, 52), _C(44, 6), _C(54, 6), _C(44, 58), _C(54, 58), _C(28, 27), _C(28, 37), _C(72, 27), _C(72, 37)], P, [
    ['20 × 20 meter. Två och två: en skyddar bollen, den andra försöker vinna den.', {}, 'a3'],
    ['Kroppen mellan bollen och motståndaren.', { a3: [48, 35], b3: [52, 31], b1: [37, 12], b5: [65, 52] }, 'a3'],
    ['Vänd bort.', { a3: [53, 37], b3: [49, 33], b2: [63, 11], b4: [37, 52] }, 'a3'],
    ['Motståndaren vinner bollen …', { b3: [47, 42], a3: [51, 39] }, 'b3'],
    ['… och driver igenom ett konmål.', { b3: [49, 60], a3: [52, 52] }, 'b3'],
    ['Förlorar du bollen – återerövra! 30 sekunder per spelare, sedan byter ni roller.', { b3: [50, 29], a3: [50, 34] }, 'a3'],
  ]);
})();

_SAM('sam75', [_Z(28, 3, 44, 58), _L(28, 22, 72, 22), _L(28, 42, 72, 42), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], g2: [50, 58], a1: [34, 40], a2: [44, 30], a3: [62, 32], b1: [37, 37], b2: [47, 28], b3: [64, 29],
}, [
  ['Avslutszoner (A) vid målen och en spelzon (S) i mitten. Bestäm vem du markerar.', {}, 'g2'],
  ['I spelzonen: fritt antal tillslag.', { a1: [33, 44] }, 'a1'],
  ['Lura bort din markering.', { a3: [66, 36], b3: [65, 31] }, 'a3'],
  ['Löpning in i avslutszonen.', { a2: [44, 16], b2: [47, 20] }, 'a2'],
  ['I avslutszonen: bara ett tillslag – skjut direkt!', {}, [47, 2]],
  ['Vid bollvinst spelar man tillbaka till sin målvakt. Bollen ur spel? Sök upp din spelare.', { a2: [44, 30], b2: [47, 28] }, 'g1'],
]);

_SAM('sam76', [_Z(30, 3, 40, 58), _L(30, 16, 70, 16), _L(30, 32, 70, 32), _L(30, 48, 70, 48), _C(42, 16), _C(58, 16), _C(40, 32), _C(60, 32), _C(42, 48), _C(58, 48)], {
  g1: [50, 6], a1: [62, 11], a2: [36, 22], a3: [62, 25], a4: [44, 38], a5: [36, 44], a6: [60, 53], g2: [50, 58],
}, [
  ['Konerna är motståndare och visar spelytorna. Spela från målvakt till målvakt.', {}, 'g1'],
  ['Ut från målvakten.', {}, 'a1'],
  ['Passera nästa spelyta.', { a3: [60, 26] }, 'a3'],
  ['Mellan konorna.', { a4: [46, 38] }, 'a4'],
  ['In i sista spelytan.', { a6: [58, 52] }, 'a6'],
  ['Till motsatt målvakt.', {}, 'g2'],
  ['Börja om med ny boll från samma målvakt. Variera passningen. Offside gäller. Två lag spelar samtidigt.', {}, 'g1'],
]);

_SAM('sam77', [_Z(4, 3, 92, 56), _Z(28, 3, 44, 14), _L(4, 59, 96, 59), _G(50, 3)], {
  g1: [50, 6], a1: [36, 14], a2: [64, 14], a3: [14, 26], a4: [86, 26], a5: [40, 36], a6: [60, 36], a7: [50, 46],
  b1: [42, 21], b2: [58, 21], b3: [50, 28], b4: [28, 34], b5: [72, 34],
}, [
  ['Anfallande lag i överläge. Mål: över mittlinjen med bollen under kontroll.', {}, 'g1'],
  ['Start hos målvakten.', { b1: [39, 17] }, 'a1'],
  ['Spela ut på kanten.', { b4: [20, 30] }, 'a3'],
  ['Spela in centralt.', { a5: [38, 40], b3: [44, 34] }, 'a5'],
  ['Djupledslöpning – mittlinjen är offsidelinje.', { a7: [56, 52], b5: [64, 44] }, 'a7'],
  ['Över mittlinjen!', { a7: [56, 62] }, 'a7'],
  ['Ny start. Vinner försvararna bollen kontrar de och gör mål.', { a7: [50, 46], a5: [40, 36], b1: [40, 16], b3: [50, 28], b4: [28, 34], b5: [72, 34] }, 'b1'],
  ['Avslut!', { b1: [44, 10] }, [48, 2]],
]);

_SAM('sam81', [_L(50, 6, 50, 58), _C(18, 16), _C(18, 32), _C(18, 48), _C(82, 16), _C(82, 32), _C(82, 48)], {
  a1: [45, 16], b1: [55, 16], a2: [45, 32], b2: [55, 32], a3: [45, 48], b3: [55, 48],
}, [
  ['Två och två mittemot varandra. En gul kona bakom den ena, en blå bakom den andra.', {}, null],
  ['Ledaren ropar: "Gul!"', {}, null],
  ['Spelaren närmast den gula konan springer förbi den – den andra försöker nudda ryggen.', { a1: [14, 16], b1: [20, 17], a2: [14, 32], b2: [20, 33], a3: [14, 48], b3: [20, 49] }, null],
  ['Tillbaka till mitten.', { a1: [45, 16], b1: [55, 16], a2: [45, 32], b2: [55, 32], a3: [45, 48], b3: [55, 48] }, null],
  ['Progression: på "gul" springer istället den blå spelaren till sin kona.', { b1: [86, 16], a1: [80, 17], b2: [86, 32], a2: [80, 33], b3: [86, 48], a3: [80, 49] }, null],
]);
ANIMS.sam81.noBall = true;

_SAM('sam82', [_Z(36, 18, 28, 28)], {
  a1: [40, 22], a2: [60, 23], a3: [61, 43], a4: [39, 42], b1: [50, 32],
}, [
  ['4 mot 1 på 8–10 meter. Bollen spelas i luften hela tiden.', {}, 'a1'],
  ['Bollen får studsa, men aldrig rulla eller bli liggande.', { b1: [54, 28] }, 'a2'],
  ['Jonglera gärna innan du passar.', { b1: [56, 36] }, 'a3'],
  ['Över försvararen.', { b1: [50, 40] }, 'a4'],
  ['Försvararen vinner bollen …', { b1: [44, 32] }, 'b1'],
  ['… och driver ut ur ytan med bollen under kontroll.', { b1: [30, 32], a1: [36, 28], a4: [36, 38] }, 'b1'],
]);

_SAM('sam83', [_Z(6, 12, 88, 40), _L(35.3, 12, 35.3, 52), _L(64.7, 12, 64.7, 52)], {
  a1: [14, 18], a2: [28, 24], a3: [12, 40], a4: [26, 46], a5: [72, 18], a6: [86, 26], a7: [74, 44], a8: [88, 46],
  b1: [44, 20], b2: [56, 22], b3: [46, 42], b4: [56, 44],
}, [
  ['Tre zoner. Bollen får bara spelas över mittzonen.', {}, 'a1'],
  ['Spela fram ett läge.', { b1: [30, 20] }, 'a2'],
  ['Hög passning över mittzonen – poäng!', {}, 'a7'],
  ['Pressarna får löpa in först efter att bollen passerat linjen.', { b3: [68, 40], b4: [72, 50] }, 'a7'],
  ['Ta ned bollen och spela vidare.', { b3: [76, 30] }, 'a5'],
  ['Tappar laget bollen börjar de jaga.', { b3: [76, 22] }, 'b3'],
  ['Progression: längs marken ger 1 poäng, i luften 3 poäng.', { a5: [72, 22] }, 'b3'],
]);

_SAM('sam84', [_Z(30, 3, 40, 58), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], g2: [50, 58], a1: [40, 46], a2: [60, 48], a3: [44, 30], a4: [60, 26], b1: [42, 40], b2: [56, 38], b3: [46, 20], b4: [62, 16],
}, [
  ['40 × 25 meter. Passningar i luften – flippa upp bollen och slå en volley.', {}, 'g2'],
  ['Ta emot bollen i luften.', {}, 'a2'],
  ['Efter nedtagning: passa i luften eller dribbla.', { b2: [58, 44] }, 'a4'],
  ['Spela vidare i luften.', { b3: [46, 24] }, 'a3'],
  ['Mål får bara göras efter att bollen varit i luften.', { a3: [44, 20] }, [48, 2]],
  ['Variant utan mål: kortlinjerna blir endzoner och offsidelinjer.', {}, 'g1'],
]);

_SAM('sam85', [_Z(26, 6, 48, 52)], {
  a1: [32, 14], a2: [40, 26], a3: [70, 22], a4: [34, 48], a5: [62, 46], a6: [52, 54], b1: [56, 36], b2: [36, 38],
}, [
  ['20 × 15 meter, 2–3 bollar i spel. Två passiva försvarare.', {}, 'a1'],
  ['Försvararna täcker bort spelare utan boll …', { b2: [38, 30] }, 'a2'],
  ['… så gör dig spelbar – ta dig ur skuggan.', { a5: [66, 50], b1: [62, 42] }, 'a5'],
  ['Passa vidare.', { b1: [56, 48] }, 'a6'],
  ['Ny vinkel.', { a3: [70, 32], b1: [62, 36] }, 'a3'],
  ['Hitta nästa fria spelare. Byt försvarare efter varje intervall.', { a1: [30, 20] }, 'a1'],
]);

_SAM('sam86', [_Z(38, 6, 24, 52), _L(38, 32, 62, 32), _C(46, 6), _C(54, 6), _C(46, 58), _C(54, 58)], {
  a1: [50, 58], a2: [50, 6], a3: [35, 42], a4: [65, 24], b1: [50, 46], b2: [50, 20],
}, [
  ['Tvåzonsrondo. Bollhållaren startar, kantspelarna rör sig längs linjerna, en försvarare i varje ruta.', {}, 'a1'],
  ['Spela ut till kantspelaren.', { b1: [44, 48] }, 'a3'],
  ['Kantspelaren får byta zon – driv in i nästa ruta.', { a3: [35, 26], b1: [46, 40] }, 'a3'],
  ['Spelvändning till andra kanten.', { b2: [44, 22] }, 'a4'],
  ['Når ni målspelaren börjar övningen om.', { b2: [54, 14] }, 'a2'],
  ['Ny start. Bryter försvararna …', { a3: [35, 42], a4: [65, 24], b1: [46, 50], b2: [50, 20] }, 'b1'],
  ['… får de röra sig fritt och kontra. Anfallarna får lämna sina positioner och återerövra.', { b1: [42, 61], a3: [38, 54] }, 'b1'],
]);

_SAM('sam87', [_Z(10, 8, 80, 50), _C(90, 12), _C(90, 20), _C(90, 44), _C(90, 52), _C(10, 12), _C(10, 20), _C(10, 44), _C(10, 52)], {
  a1: [22, 32], a2: [40, 16], a3: [42, 48], a4: [66, 32], b1: [32, 28], b2: [52, 20], b3: [54, 44], b4: [78, 28],
}, [
  ['Spel i positioner, 40 × 25 meter. Tränaren sätter igång bollen.', {}, [5, 32]],
  ['Till anfallande lag.', {}, 'a1'],
  ['Speluppbyggnad förbi motståndarna.', { b2: [46, 18] }, 'a2'],
  ['Spela fram till forwarden.', { a4: [68, 24], b4: [76, 24] }, 'a4'],
  ['Mål i ett av målen!', {}, [92, 16]],
  ['Ny start. Försvarande lag bryter …', { a4: [66, 32], b4: [78, 28], b3: [40, 42] }, [5, 32]],
  ['… och gör mål i konmålen på andra sidan.', {}, 'b3'],
  ['Mål!', { b3: [12, 48] }, [7, 48]],
]);

_SAM('sam88', [_Z(20, 4, 60, 56), _G(50, 4), _G(50, 60)], {
  g1: [50, 7], g2: [50, 57], j1: [16, 32], j2: [84, 32],
  a1: [36, 46], a2: [62, 44], a3: [44, 30], a4: [58, 20], b1: [40, 40], b2: [62, 36], b3: [50, 24], b4: [40, 14],
}, [
  ['Spel i positioner. Yttermittfältarna är jokrar – alltid med bollhållande lag.', {}, 'g2'],
  ['Start från målvakten.', { b1: [38, 44] }, 'a1'],
  ['Använd jokern på kanten.', { b1: [30, 38] }, 'j1'],
  ['Spela in centralt.', { a3: [42, 28], b3: [46, 26] }, 'a3'],
  ['Hitta forwarden.', { a4: [56, 14], b4: [44, 12] }, 'a4'],
  ['Avslut! Ny start från målvakten när bollen går ur spel.', {}, [53, 3]],
]);

_SAM('sam89', [_Z(10, 3, 80, 58), _L(22, 3, 22, 61), _L(78, 3, 78, 61), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], g2: [50, 58], a1: [16, 24], a2: [84, 26], a3: [38, 40], a4: [60, 42], a5: [50, 50],
  b1: [16, 40], b2: [84, 40], b3: [38, 20], b4: [62, 20], b5: [50, 30],
}, [
  ['Två fasta kantspelare per lag i korridorerna. De får inte pressas.', {}, 'g2'],
  ['Bygg upp från målvakten.', { b5: [46, 34] }, 'a3'],
  ['Ut till kantspelaren.', { a1: [16, 30] }, 'a1'],
  ['In centralt igen.', { a4: [60, 34], b4: [62, 26] }, 'a4'],
  ['Spelvändning till andra kantspelaren.', { a2: [84, 30] }, 'a2'],
  ['Båda kantspelarna har haft bollen – nu får laget göra mål.', { a5: [52, 16], b5: [48, 20] }, 'a5'],
  ['Mål! Progression: utan fasta kantspelare, men kravet på spelvändning gäller.', {}, [53, 2]],
]);

_SAM('sam90', [_Z(34, 14, 32, 36)], {
  a1: [38, 18], a2: [62, 22], a3: [52, 46], j1: [37, 36], j2: [63, 40], j3: [48, 17],
  b1: [46, 28], b2: [56, 32], b3: [45, 40],
}, [
  ['Tre lag. Orange och vita håller bollen mot blå.', {}, 'a1'],
  ['Håll bollen inom ytan.', { b1: [44, 22] }, 'j3'],
  ['Spela vidare.', { b2: [58, 28] }, 'a2'],
  ['Blå vinner bollen!', { b2: [61, 28] }, 'b2'],
  ['Blå håller bollen – räkna deras passningar.', { a2: [58, 26], j2: [60, 34] }, 'b1'],
  ['Ta tillbaka bollen så snabbt som möjligt!', { a1: [44, 24], j3: [50, 20], b1: [40, 29] }, 'a1'],
  ['Byt försvarande lag efter en minut. Progression: konmål bakom kortsidorna.', {}, 'a1'],
]);

_SAM('sam91', [_Z(25, 3, 50, 58), _L(25, 22.3, 75, 22.3), _L(25, 41.7, 75, 41.7), _G(50, 3), _G(50, 61)], {
  g1: [50, 6], a1: [34, 28], a2: [50, 25], a3: [66, 28], a4: [40, 38], a5: [60, 38],
  g2: [50, 58], b1: [42, 31], b2: [58, 30], b3: [50, 36], b4: [30, 38], b5: [70, 36],
}, [
  ['Spel i central tredjedel. Lag 1 (orange) startar alltid från målvakten.', {}, 'g1'],
  ['Behåll bollen inom laget.', {}, 'a1'],
  ['Spela vidare.', { b4: [34, 36] }, 'a4'],
  ['Blå bryter!', { b3: [46, 38] }, 'b3'],
  ['Orange återerövrar direkt – innan blå hinner lämna mitten.', { a4: [44, 36], a2: [48, 32], b5: [68, 34] }, 'b5'],
  ['Blå behöver fem passningar …', { a5: [62, 40], b2: [58, 26] }, 'b2'],
  ['… sedan får de lämna mitten och göra mål åt valfritt håll.', { b2: [54, 14], a2: [50, 20] }, 'b2'],
  ['Mål!', {}, [52, 2]],
]);

_SAM('sam92', [_Z(38, 4, 24, 56), _L(38, 22, 62, 22), _L(38, 42, 62, 42)], {
  a1: [42, 8], a2: [58, 10], a3: [42, 18], a4: [58, 18], b5: [50, 32],
  b1: [42, 46], b2: [58, 48], b3: [42, 56], b4: [58, 56],
}, [
  ['Två lag i varsin yta och en spelare i mittzonen. Orange slår fem passningar.', {}, 'a1'],
  ['Fem passningar inom laget …', { a2: [60, 12] }, 'a3'],
  ['… sedan till motståndaren i mittzonen.', {}, 'b5'],
  ['Ta tillbaka bollen så fort som möjligt!', { a3: [46, 30], a4: [54, 33] }, 'a4'],
  ['Passa till laget på andra sidan – nu vänder övningen.', { a3: [42, 18], a4: [58, 18] }, 'b2'],
  ['Blå slår fem passningar och spelar sedan till mittzonen.', {}, 'b5'],
]);

_SAM('sam93', [_Z(10, 3, 80, 40), _Z(30, 3, 40, 14), _L(10, 43, 90, 43), _G(50, 3)], {
  g1: [50, 6], a1: [22, 28], a2: [40, 34], a3: [60, 34], a4: [78, 28], a5: [44, 20], a6: [58, 18],
  b1: [32, 14], b2: [50, 12], b3: [68, 14], b4: [38, 25], b5: [50, 28], b6: [62, 24],
}, [
  ['Alla i sista tredjedelen. Blås målvakt spelar till orange.', {}, 'g1'],
  ['Orange behåller bollen inom laget.', {}, 'a1'],
  ['Spela vidare.', { b4: [36, 30] }, 'a2'],
  ['Blå bryter!', { b4: [42, 32] }, 'b4'],
  ['Orange återerövrar – sedan 7 sekunder till avslut!', { a2: [43, 34], a5: [46, 22], b4: [37, 37] }, 'a2'],
  ['Snabbt avslut.', { a5: [46, 14] }, 'a5'],
  ['Mål!', {}, [48, 2]],
  ['Vinner blå bollen: minst fem passningar, sedan ut ur tredjedelen.', { a5: [44, 20], b5: [50, 30] }, 'b5'],
  ['Driv ut eller passa till djupledslöpande spelare.', { b5: [52, 46] }, 'b5'],
]);
