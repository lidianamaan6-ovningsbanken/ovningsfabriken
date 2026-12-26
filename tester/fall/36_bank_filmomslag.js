/* Övningsbanken: varje film har en stillbild på kortet, och stillbilden fyller hela bildytan */
module.exports = {
  namn: 'Bank: filmkortens stillbild',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(() => ({
      utan: [...OF_EXERCISE_FILM_IDS].filter(id => !OF_FILM_POSTERS[id]),
      film: [...OF_EXERCISE_FILM_IDS].find(id => bankById(id) && OF_FILM_POSTERS[id]) || null
    }));
    const ex = await pg.evaluate((id) => (id ? bankById(id) : null), r.film);
    ok('det finns en filmövning i banken att kontrollera', !!ex, r.film);
    ok('alla filmer har en stillbild till kortet', r.utan.length === 0, r.utan.slice(0, 10));
    await pg.evaluate((n) => { ST.bankQ = n; ST.bankCat = 'all'; ST.workspaceBankFit = false; ST.bankMiljo = 'alla'; ST.view = 'bank'; persist(); render(); }, ex ? ex.name : '');
    await pg.waitForTimeout(500);
    const k = await pg.evaluate((exId) => {
      const kort = [...document.querySelectorAll('.of-exercise')].find(e => e.querySelector('[data-id="bank-' + exId + '"]'));
      if (!kort) return null;
      const box = kort.querySelector('.of-exercise-preview'), img = kort.querySelector('.bd-poster img');
      const b = box.getBoundingClientRect(), i = img ? img.getBoundingClientRect() : null;
      return { film: !!kort.querySelector('.bd-film-cover'), text: !!kort.querySelector('.bd-text-cover'), tagg: (kort.querySelector('.bd-tag') || {}).textContent || '',
        fyller: !!i && Math.abs(i.left - b.left) < 2 && Math.abs(i.top - b.top) < 2 && Math.abs(i.width - b.width) < 2 && Math.abs(i.height - b.height) < 2,
        b: [b.left, b.top, b.width, b.height].map(Math.round), i: i && [i.left, i.top, i.width, i.height].map(Math.round) };
    }, ex ? ex.id : '');
    ok('film som tidigare fick textomslag visar nu stillbild med Film-märke', k && k.film && !k.text && /Film/.test(k.tagg), k);
    ok('stillbilden fyller bildytan (ingen förskjutning)', k && k.fyller, k);
  }
};
