module.exports = {
  namn: 'Navigering: flikar, Mer, bakåt/framåt, öppna och stänga övning',
  kor: async ({ pg, ok, mobil }) => {
    const st = () => pg.evaluate(() => ({ v: ST.view, h: location.hash, det: !!document.querySelector('#detail-root .det'), board: !!document.querySelector('#board-root .board'), m2: !!document.querySelector('#m2-root .modal-wrap') }));
    const tabs = await pg.evaluate(() => [...document.querySelectorAll('.of-links button[data-v]')].filter(b => b.offsetParent).map(b => b.dataset.v));
    ok('menyn har flikarna Idag, Planering, Övningsbank, Match', ['today', 'plan', 'bank', 'match'].every(v => tabs.includes(v)), tabs);
    for (const v of tabs) { await pg.locator('.of-links button[data-v="' + v + '"]').first().click(); await pg.waitForTimeout(350); const s = await st(); ok('flik ' + v, s.v === v, s); }
    if (mobil) {
      for (const v of ['tools', 'saved']) {
        await pg.locator('.of-more').first().click(); await pg.waitForTimeout(250);
        await pg.locator('#m2-root [data-a=moreGo][data-v="' + v + '"]').click(); await pg.waitForTimeout(350);
        const s = await st(); ok('Mer → ' + v, s.v === v && !s.m2, s);
      }
    }
    await pg.locator('.of-links button[data-v="today"]').first().click(); await pg.waitForTimeout(250);
    await pg.locator('.of-links button[data-v="bank"]').first().click(); await pg.waitForTimeout(250);
    await pg.goBack(); await pg.waitForTimeout(450); let s = await st(); ok('bakåt i webbläsaren', s.v === 'today', s);
    await pg.goForward(); await pg.waitForTimeout(450); s = await st(); ok('framåt i webbläsaren', s.v === 'bank', s);
    await pg.locator('[data-a=open]').first().click(); await pg.waitForTimeout(700); s = await st(); ok('öppna övning', s.det, s);
    await pg.goBack(); await pg.waitForTimeout(500); s = await st(); ok('bakåt stänger övningen', !s.det && s.v === 'bank', s);
    await pg.locator('[data-a=open]').nth(2).click(); await pg.waitForTimeout(600);
    await pg.locator('#detail-root [data-a=closeDet]').first().click(); await pg.waitForTimeout(350); s = await st(); ok('Tillbaka-knappen', !s.det, s);
    await pg.evaluate(() => { location.hash = '#planering/sasong'; }); await pg.waitForTimeout(500); s = await st(); ok('direktlänk #planering/sasong', s.v === 'plan', s);
    await pg.locator('.of-brand:visible, button.of-mobile-title:visible, header.top .brand:visible').first().click(); await pg.waitForTimeout(350); s = await st(); ok('logotypen går till Idag', s.v === 'today', s);
  }
};
