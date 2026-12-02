/* Skicka veckan: PDF med alla pass och övningar förbereds direkt, skickas med texten via delningsmenyn (mobil)
 * eller sparas och WhatsApp öppnas med texten (dator). Bara text och Kopiera finns kvar. */
module.exports = {
  namn: 'Skicka veckan på WhatsApp',
  kor: async ({ pg, ok }) => {
    pg.on('dialog', d => d.accept());
    await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2014a'); applyTeam(t); ST.team = 'p2014a';
      sessList().filter(s => s.seAuto).forEach(s => { delete SESS[s.id]; });
      ST.seDays = { dagar: [1, 3], min: 60, start: '2027-01-11', lov: false, n: 12, gk: 1 }; ST.seWeeks = 4; ST.seLen = 2; persist();
      seMake(); location.hash = '#planering/sasong'; render();
      /* Låtsas vara en telefon som kan dela filer */
      window.__delat = null; window.__wa = null;
      navigator.canShare = () => true; navigator.share = async d => { window.__delat = { filer: d.files.map(f => f.name + ':' + f.type + ':' + f.size), text: d.text }; };
      window.open = u => { window.__wa = u; return {}; };
    });
    await pg.waitForTimeout(800);
    ok('varje veckokort har Skicka veckan', await pg.locator('.se-vecka [data-a=seDela]').count() === 4);
    await pg.locator('[data-a=seDela]').first().click();
    const txt = await pg.locator('#se-dela-txt').inputValue();
    ok('texten har vecka, lag, dagar och övningar', /^Vecka 2 – U12 – P2014A/.test(txt) && /Måndag 11 jan/.test(txt) && /Onsdag 13 jan/.test(txt) && /Veckans övningar:/.test(txt), txt);
    await pg.waitForFunction(() => !document.querySelector('[data-a=seDelaSkicka]').disabled, null, { timeout: 40000 });
    ok('PDF:en förbereds direkt och knappen säger PDF och text', /PDF och text/.test(await pg.locator('[data-a=seDelaSkicka]').innerText()));
    await pg.locator('#se-dela-txt').fill('Hej laget!');
    await pg.locator('[data-a=seDelaSkicka]').click(); await pg.waitForTimeout(400);
    const d = await pg.evaluate(() => window.__delat);
    ok('PDF:en och texten skickas tillsammans via delningsmenyn', d && d.text === 'Hej laget!' && d.filer.length === 1 && /^Vecka 2 U12 P2014A\.pdf:application\/pdf:\d{5,}/.test(d.filer[0]), d);
    await pg.locator('[data-a=seDelaWa]').click();
    ok('Bara text i WhatsApp öppnar WhatsApp med texten', await pg.evaluate(() => window.__wa) === 'https://wa.me/?text=' + encodeURIComponent('Hej laget!'));
    await pg.locator('[data-a=seDelaStang]').click();
    /* Dator: ingen fildelning */
    await pg.evaluate(() => { navigator.canShare = () => false; window.__wa = null; });
    await pg.locator('[data-a=seDela]').nth(1).click();
    await pg.waitForFunction(() => !document.querySelector('[data-a=seDelaSkicka]').disabled, null, { timeout: 40000 });
    const [dl] = await Promise.all([pg.waitForEvent('download', { timeout: 10000 }), pg.locator('[data-a=seDelaSkicka]').click()]);
    ok('på datorn sparas PDF:en och WhatsApp öppnas', /^Vecka 3 U12 P2014A\.pdf$/.test(dl.suggestedFilename()) && /^https:\/\/wa\.me\/\?text=Vecka%203/.test(await pg.evaluate(() => window.__wa)), dl.suggestedFilename());
    await pg.locator('[data-a=seDelaStang]').click();
  }
};
