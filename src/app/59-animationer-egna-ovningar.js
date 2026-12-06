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
