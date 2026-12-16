/* Granskningen (ritverktyget): färdiga mallar så att en ny tränare snabbt kommer igång.
 * En mall är bara ett utgångsläge: spelare på planen, en boll och ett namn. Tränaren ändrar fritt i ritverktyget.
 * Koordinaterna följer planen som är 100 × 64 (BW × BH). */
const DR_MALLAR = [
  { key: 'rondo', label: 'Rondo', small: '4 mot 1 i mitten', name: 'Rondo 4 mot 1', rules: 'Fyra spelare håller bollen i ytan. Försvararen i mitten vinner bollen och byter plats med den som förlorade den.', points: 'Poäng för varje följd passning utan att bollen tappas. Byt försvarare efter ett visst antal poäng.',
    spelare: [['a1', 'a', 35, 20], ['a2', 'a', 65, 20], ['a3', 'a', 65, 44], ['a4', 'a', 35, 44], ['b1', 'b', 50, 32]], boll: 'a1' },
  { key: 'passning', label: 'Passningsövning', small: '3 mot 3 med två ytor', name: 'Passningsövning 3 mot 3', rules: 'Två lag med tre spelare på varsin sida. Passa bollen i lagets egen zon och räkna passningar i rad.', points: 'Ett poäng per passning i rad. Byt lag när ni når ett bestämt antal.',
    spelare: [['a1', 'a', 20, 20], ['a2', 'a', 20, 32], ['a3', 'a', 20, 44], ['b1', 'b', 80, 20], ['b2', 'b', 80, 32], ['b3', 'b', 80, 44]], boll: 'a1' },
  { key: 'avslut', label: 'Avslutsövning', small: '3 anfallare mot 1 försvarare', name: 'Avslutsövning', rules: 'Tre anfallare spelar mot en försvarare och en målvakt. Avsluta inom en bestämd tid.', points: 'Mål räknas för anfallslaget. Räkna mål av fem försök.',
    spelare: [['a1', 'a', 60, 20], ['a2', 'a', 60, 32], ['a3', 'a', 60, 44], ['b1', 'b', 75, 32], ['g1', 'gk', 93, 32]], boll: 'a2' },
  { key: 'positionsspel', label: 'Positionsspel', small: '4 mot 4 med målvakter', name: 'Positionsspel 4 mot 4', rules: 'Fyra mot fyra med målvakter. Spela med tydliga positioner och räkna in målvakterna som utespelare när de är med i uppbyggnaden.', points: 'Ett poäng för varje lyckad passning till en spelare i en fri position. Två poäng för genombrott.',
    spelare: [['a1', 'a', 30, 15], ['a2', 'a', 30, 49], ['a3', 'a', 55, 32], ['a4', 'a', 70, 20], ['b1', 'b', 45, 15], ['b2', 'b', 45, 49], ['b3', 'b', 65, 40], ['b4', 'b', 80, 30], ['g1', 'gk', 4, 32], ['g2', 'gk', 96, 32]], boll: 'a3' },
  { key: 'smalag', label: 'Smålagsspel', small: '4 mot 4 med två mål', name: 'Smålagsspel 4 mot 4', rules: 'Två mål, fyra spelare per lag. Gör mål på valfritt mål, försvara båda.', points: 'Mål ger ett poäng. Ett mål från en omställning ger två poäng.',
    spelare: [['a1', 'a', 25, 22], ['a2', 'a', 25, 42], ['a3', 'a', 40, 32], ['a4', 'a', 30, 32], ['b1', 'b', 75, 22], ['b2', 'b', 75, 42], ['b3', 'b', 60, 32], ['b4', 'b', 70, 32]], boll: 'a3' },
  { key: 'omstallning', label: 'Omställningsövning', small: '3 mot 3 efter bollvinst', name: 'Omställningsövning 3 mot 3', rules: 'Laget som vinner bollen startar en snabb kontring mot det andra lagets mål. Förlorarna ställer om direkt till försvar.', points: 'Mål inom sex sekunder efter bollvinst ger två poäng.',
    spelare: [['a1', 'a', 25, 20], ['a2', 'a', 25, 32], ['a3', 'a', 25, 44], ['b1', 'b', 70, 20], ['b2', 'b', 70, 32], ['b3', 'b', 70, 44]], boll: 'a2' },
  { key: 'tom', label: 'Tom plan', small: 'Börja från början', name: 'Ny övning', rules: '', points: '', spelare: [], boll: null },
];

/* Bygger en ny ritning (drBlank) från en mall. Okänd nyckel ger en tom plan. */
function drMallDraw(key) {
  const mall = DR_MALLAR.find(m => m.key === key) || DR_MALLAR[DR_MALLAR.length - 1];
  const D = drBlank();
  D.name = mall.name; D.rules = mall.rules; D.points = mall.points;
  const p = {};
  mall.spelare.forEach(([id, team, x, y]) => {
    D.labels[id] = drLabel(team, id); p[id] = [clampX(x), clampY(y)];
  });
  D.frames = [{ c: '', p, b: mall.boll || null }];
  D.k = 0; D.tool = 'move'; D.hist = [];
  return D;
}

/* Knapparna i ritfliken. Mallarna visas under uppladdningen, så att de egna övningarna ligger kvar nedanför. */
function drMallarHTML() {
  return '<section class="draw-mallar" aria-labelledby="dr-mallar-h"><h2 id="dr-mallar-h">Färdiga mallar</h2>'
    + '<p class="small muted">Välj en mall som utgångsläge och ändra den fritt i ritverktyget.</p>'
    + '<div class="mall-grid">' + DR_MALLAR.map(m => '<button type="button" class="mall-item" data-a="drMall" data-v="' + m.key + '">'
      + '<b>' + esc(m.label) + '</b><small>' + esc(m.small) + '</small></button>').join('') + '</div></section>';
}

A.drMall = el => openDraw(drMallDraw(el.dataset.v));
