/* ===== Filmgranskningen (dec 2026): animationer som inte stämde med instruktionerna =====
 * Granskade mot instruktionstexten. Mallanimationer som visade något annat än övningen ersätts med handritade
 * animationer som följer texten. Mallanimationer på övningar utan upplägg i texten (SvFF-teori och övningar där
 * bara rubriken finns) tas bort – där står ”Textinstruktion · Ingen animation ännu” tills upplägget är bestämt.
 * Bollen ritas utanför planen i lekar utan boll. */
const FG_UTAN_BOLL = [-20, -20];
/* Svansleken – ingen boll, en jagare tar svansar, den som tappar sin svans jagar också */
_AN('sam78', [_Z(18, 8, 64, 48)], {
  a1: [26, 14], a2: [44, 12], a3: [64, 14], a4: [76, 24], a5: [24, 30], a6: [42, 34], a7: [60, 30], a8: [74, 44], a9: [30, 48], a10: [54, 50], j1: [50, 24, 'J']
}, [
  ['Alla har en väst som svans. En jagare (J) – ingen boll', {}, FG_UTAN_BOLL],
  ['Jagaren jagar – alla flyr och skyddar sin svans', { j1: [58, 28], a7: [66, 36], a6: [36, 38], a3: [70, 12], a2: [40, 16] }, FG_UTAN_BOLL],
  ['J tar svansen från spelare 7', { j1: [64, 34], a7: [67, 37], a8: [78, 50], a10: [48, 52] }, FG_UTAN_BOLL],
  ['7 har tappat svansen och jagar nu också', { a7: [72, 46], j1: [44, 20], a8: [78, 52], a2: [36, 12], a1: [22, 18] }, FG_UTAN_BOLL],
  ['Två jagare tar fler svansar', { a7: [77, 51], j1: [37, 13], a8: [80, 54], a2: [35, 11] }, FG_UTAN_BOLL],
  ['Fortsätt tills alla svansar är tagna', { a2: [40, 20], a8: [70, 50], a7: [62, 40], j1: [28, 24] }, FG_UTAN_BOLL],
]);
/* Vem är rädd för vargen – alla startar på ena sidan, vargarna i mitten, tagna blir vargar */
_AN('sam80', [_Z(10, 6, 80, 52), _L(22, 6, 22, 58), _L(78, 6, 78, 58)], {
  a1: [15, 10], a2: [15, 16], a3: [15, 22], a4: [15, 28], a5: [15, 34], a6: [15, 40], a7: [15, 46], a8: [15, 52], j1: [50, 22, 'V'], j2: [50, 42, 'V']
}, [
  ['Vargarna (V) i mitten, alla andra på ena sidan – ingen boll', {}, FG_UTAN_BOLL],
  ['Vargarna ropar: ”Vem är rädd för vargen?!”', { j1: [52, 24], j2: [48, 40] }, FG_UTAN_BOLL],
  ['Alla springer över till andra sidan', { a1: [50, 10], a2: [48, 17], a3: [52, 23], a4: [46, 30], a5: [50, 34], a6: [47, 41], a7: [52, 47], a8: [50, 53], j1: [50, 26], j2: [47, 33] }, FG_UTAN_BOLL],
  ['Vargarna tar spelare 4 och 6', { a1: [85, 10], a2: [85, 16], a3: [85, 22], a5: [85, 34], a7: [85, 46], a8: [85, 52], a4: [47, 30], a6: [48, 39], j1: [48, 29], j2: [49, 37] }, FG_UTAN_BOLL],
  ['Tagna blir vargar – nu är de fyra i mitten', { a4: [50, 18], a6: [50, 46], j1: [50, 28], j2: [50, 36] }, FG_UTAN_BOLL],
  ['Ny runda tillbaka. Den som är sist kvar vinner', { a1: [52, 12], a2: [50, 20], a3: [17, 22], a5: [20, 34], a7: [52, 44], a8: [16, 52], j1: [51, 22], a4: [51, 14], a6: [51, 45], j2: [50, 34] }, FG_UTAN_BOLL],
]);
/* Parfotboll – 9 mot 9: åtta utespelare i par som håller varandra i handen + målvakt */
_AN('sam79', [_G(50, 2), _G(50, 62)], {
  g1: [50, 59], a1: [30, 48], a2: [33, 48], a3: [66, 48], a4: [69, 48], a5: [38, 36], a6: [41, 36], a7: [58, 36], a8: [61, 36],
  g2: [50, 5], b1: [30, 16], b2: [33, 16], b3: [66, 16], b4: [69, 16], b5: [38, 28], b6: [41, 28], b7: [58, 28], b8: [61, 28]
}, [
  ['9 mot 9: alla utespelare i par som håller handen', {}, 'g1'],
  ['Målvakten spelar ut – paret tar emot tillsammans', { a1: [28, 46], a2: [31, 46] }, 'a1'],
  ['Paret driver framåt utan att släppa varandra', { a1: [30, 34], a2: [33, 34], b1: [30, 26], b2: [33, 26], a5: [40, 26], a6: [43, 26] }, 'a1'],
  ['Passning till nästa par', { a5: [44, 20], a6: [47, 20], b5: [40, 24], b6: [43, 24] }, 'a6'],
  ['Avslut – mål!', { a5: [46, 14], a6: [49, 14], b7: [54, 16], b8: [57, 16] }, [50, 2]],
  ['Släpper ett par varandras händer blir det frispark till motståndarna', { g2: [50, 6], a5: [44, 22], a6: [48, 22] }, 'g2'],
]);
/* Speluppbyggnad i fem korridorer – 9 (3-3-3) mot 7 (3-1-3), max en passning i samma korridor */
_AN('sam04', [_L(20, 3, 20, 61), _L(40, 3, 40, 61), _L(60, 3, 60, 61), _L(80, 3, 80, 61), _G(50, 2), _G(50, 62)], {
  g1: [50, 59], a1: [30, 50], a2: [50, 52], a3: [70, 50], a4: [10, 38], a5: [50, 40], a6: [90, 38], a7: [30, 24], a8: [56, 21], a9: [70, 24],
  g2: [50, 5], b1: [30, 34], b2: [50, 32], b3: [70, 34], b4: [46, 25], b5: [30, 14], b6: [50, 12], b7: [70, 14]
}, [
  ['9 (3-3-3) mot 7 (3-1-3) i fem korridorer', {}, 'g1'],
  ['Speluppbyggnad från målvakten', { a1: [28, 49] }, 'a1'],
  ['Max en passning i samma korridor – spela till en ny korridor', { a4: [10, 36], b1: [24, 38] }, 'a4'],
  ['Kanten spelar in till anfallaren som visar sig mellan linjerna', { a7: [30, 26], b5: [30, 20], b1: [16, 36] }, 'a7'],
  ['Anfallaren vänder och avslutar – mål', { a7: [38, 16], b5: [34, 14], b6: [46, 11] }, [48, 2]],
  ['Ny start från målvakten', { a7: [30, 24], a4: [10, 38], a1: [30, 50], b1: [30, 34], b5: [30, 14], b6: [50, 12] }, 'g1'],
  ['Försvararna bryter passningen', { a3: [70, 49], b3: [62, 42] }, 'b3'],
  ['Kontring direkt mot andra målet – det övertaliga laget återerövrar', { b3: [56, 54], b2: [46, 48], a3: [62, 52], a2: [52, 55] }, [52, 62]],
]);
/* Tre zoner – tre lag om fyra, ett lag i varje zon. Bollen ska från första till sista zonen */
_AN('sam58', [_L(36, 3, 36, 61), _L(64, 3, 64, 61), _Z(3, 3, 94, 58)], {
  a1: [10, 14, 'O1'], a2: [26, 22, 'O2'], a3: [12, 46, 'O3'], a4: [28, 54, 'O4'],
  b1: [44, 20, 'B1'], b2: [44, 44, 'B2'], b3: [56, 24, 'B3'], b4: [56, 42, 'B4'],
  j1: [72, 14, 'V1'], j2: [88, 22, 'V2'], j3: [74, 48, 'V3'], j4: [90, 52, 'V4']
}, [
  ['Tre lag om fyra i varsin zon. Orange börjar med bollen', {}, 'a1'],
  ['Spelet startar: två blå går in och pressar i första zonen', { b1: [24, 18], b2: [22, 40] }, 'a1'],
  ['Orange spelar förbi pressen', { a2: [30, 28], b1: [18, 16] }, 'a2'],
  ['Passning genom mittzonen till sista zonen', { b3: [54, 30], b4: [55, 38], j2: [80, 32] }, 'j2'],
  ['De två andra blå pressar nu åt andra hållet', { b3: [72, 30], b4: [74, 36], j2: [80, 30] }, 'j2'],
  ['Blå bryter passningen', { j3: [76, 44], b4: [77, 40] }, 'b4'],
  ['Bollvinst: blå driver över linjen i zonen där de vann bollen', { b4: [92, 42] }, 'b4'],
]);
[ 'sam78', 'sam80', 'sam79', 'sam04', 'sam58' ].forEach(id => { ANIMS[id].handgjord = true; AN_HAND.add(id); });
/* Mallanimationer på övningar där instruktionen saknar upplägg: tas bort tills upplägget är bestämt */
const FG_INGEN_ANIMATION = ['svb38980', 'svb38392', 'svb69618', 'svb58510', 'svb58330', 'svb58308', 'svb38386', 'svb38383', 'svb38382', 'svb38380',
  'svb23419', 'svb23480', 'svb23413', 'svb23411', 'svb23407', 'svb22905', 'svb4417'];
FG_INGEN_ANIMATION.forEach(id => { delete ANIMS[id]; });
