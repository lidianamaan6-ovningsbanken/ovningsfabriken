/* Språkväljaren inne i appen: adressen har # (#idag) – sidan måste ändå laddas om på det nya språket */
module.exports = {
  namn: 'Byta språk inne i appen',
  kor: async ({ pg, ok, mobil }) => {
    if (mobil) { await pg.locator('.of-more').first().click(); await pg.waitForTimeout(300); await pg.locator('#m2-root .more-lang').click(); }
    else await pg.locator('.of-nav-lang').click();
    await pg.waitForTimeout(300);
    ok('väljaren öppnas', await pg.locator('#of-sprak-val [data-sp=en]').isVisible());
    await pg.locator('#of-sprak-val [data-sp=en]').click(); await pg.waitForTimeout(2500);
    const s = await pg.evaluate(() => ({ lang: document.documentElement.lang, meny: [...document.querySelectorAll('.of-links button span')].map(e => e.textContent).join(',') }));
    ok('appen visas på engelska efter valet', s.lang === 'en' && /Today/.test(s.meny), s);
    if (mobil) { await pg.locator('.of-more').first().click(); await pg.waitForTimeout(300); await pg.locator('#m2-root .more-lang').click(); }
    else await pg.locator('.of-nav-lang').click();
    await pg.waitForTimeout(300); await pg.locator('#of-sprak-val [data-sp=sv]').click(); await pg.waitForTimeout(2500);
    ok('tillbaka till svenska', await pg.evaluate(() => document.documentElement.lang === 'sv' && /Idag/.test(document.querySelector('.of-links').textContent)));
  }
};
