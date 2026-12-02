/* Skicka veckan: färdig text som går att ändra, WhatsApp-länk med texten, PDF via delningsmenyn */
module.exports = {
  namn: 'Skicka veckan på WhatsApp',
  kor: async ({ pg, ok }) => {
    pg.on('dialog', d => d.accept());
    await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2014a'); applyTeam(t); ST.team = 'p2014a';
      sessList().filter(s => s.seAuto).forEach(s => { delete SESS[s.id]; });
      ST.seDays = { dagar: [1, 3], min: 60, start: '2027-01-11', lov: false, n: 12, gk: 1 }; ST.seWeeks = 4; ST.seLen = 2; persist();
      seMake(); location.hash = '#planering/sasong'; render();
    });
    await pg.waitForTimeout(800);
    ok('varje veckokort har Skicka veckan', await pg.locator('.se-vecka [data-a=seDela]').count() === 4);
    await pg.locator('[data-a=seDela]').first().click(); await pg.waitForTimeout(400);
    const txt = await pg.locator('#se-dela-txt').inputValue();
    ok('texten har vecka, lag, dagar och övningar', /^Vecka 2 – U12 – P2014A/.test(txt) && /Måndag 11 jan/.test(txt) && /Onsdag 13 jan/.test(txt) && /Veckans övningar:/.test(txt), txt);
    await pg.locator('#se-dela-txt').fill('Hej laget! Träning måndag.');
    await pg.evaluate(() => { window.__wa = null; window.open = u => { window.__wa = u; return {}; }; });
    await pg.locator('[data-a=seDelaWa]').click();
    const wa = await pg.evaluate(() => window.__wa);
    ok('WhatsApp öppnas med den ändrade texten', wa === 'https://wa.me/?text=' + encodeURIComponent('Hej laget! Träning måndag.'), wa);
    ok('knapparna Kopiera texten och PDF finns', await pg.locator('[data-a=seDelaKopiera]').count() === 1 && await pg.locator('[data-a=seDelaPdf]').count() === 1);
    await pg.locator('[data-a=seDelaPdf]').click();
    await pg.waitForSelector('[data-a=pdfDl]', { timeout: 30000 });
    ok('PDF:en för veckan skapas', /Vecka 2/.test(await pg.locator('#pdf-h').innerText()));
    await pg.locator('[data-a=pdfClose]').click();
  }
};
