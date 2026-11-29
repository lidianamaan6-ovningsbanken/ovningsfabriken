/* Sams övningar från träningsdokumenten: finns i banken och visar sin ritade bild */
module.exports = {
  namn: 'Sams ritade övningar',
  kor: async ({ pg, ok }) => {
    const n = await pg.evaluate(() => BANK.filter(b => /^sam\d+$/.test(b.id)).length);
    ok('93 nya övningar i banken', n === 93, n);
    await pg.evaluate(() => { ST.view = 'bank'; render(); }); await pg.waitForTimeout(400);
    await pg.fill('#of-bank-query, input[type=search]', 'Passningsdiamanten'); await pg.waitForTimeout(700);
    await pg.locator('#app [data-a=open]:visible').first().click(); await pg.waitForTimeout(800);
    const d = await pg.evaluate(() => ({ titel: document.querySelector('#detail-root h1')?.textContent, bild: document.querySelector('#detail-root .sam-fig img')?.getAttribute('data-skydd-src') }));
    ok('övningen visar sin bild', d.titel === 'Passningsdiamanten' && /^sam-ovning-\d+\.jpg$/.test(d.bild || ''), d);
    await pg.locator('#detail-root [data-a=show]').first().click(); await pg.waitForTimeout(500);
    ok('Visa för spelarna visar bilden', await pg.evaluate(() => !!document.querySelector('#board-root .sam-fig img')));
    await pg.locator('#board-root [data-a=closeBoard]').click(); await pg.waitForTimeout(200);
    await pg.locator('#detail-root [data-a=closeDet]').first().click(); await pg.waitForTimeout(200);
    await pg.fill('#of-bank-query, input[type=search]', ''); await pg.waitForTimeout(300);
  }
};
