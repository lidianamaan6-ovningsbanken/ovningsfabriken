module.exports = {
  namn: 'Övning med film: Visa för spelarna visar filmen',
  kor: async ({ pg, ok }) => {
    await pg.evaluate(() => { ST.view = 'bank'; render(); }); await pg.waitForTimeout(400);
    await pg.evaluate(() => { const b = BANK.find(x => OF_EXERCISE_FILM_IDS.has(x.id)); openDet('bank-' + b.id); }); await pg.waitForTimeout(700);
    const film = await pg.evaluate(() => !!document.querySelector('#detail-root video.of-exercise-film'));
    ok('övningen har film', film);
    await pg.locator('#detail-root [data-a=show]').first().click(); await pg.waitForTimeout(500);
    const b = await pg.evaluate(() => ({ titel: document.querySelector('#board-root .board-h')?.textContent, film: document.querySelector('#board-root video source')?.getAttribute('data-skydd-src') }));
    ok('spelarvyn visar filmen, inte den gamla animationen', !!(b.titel && b.film && b.film.endsWith('.mp4')), b);
    await pg.locator('#board-root [data-a=closeBoard]').click(); await pg.waitForTimeout(250);
    await pg.locator('#detail-root [data-a=closeDet]').first().click(); await pg.waitForTimeout(250);
  }
};
