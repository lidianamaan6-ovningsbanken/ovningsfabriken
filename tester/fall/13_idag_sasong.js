/* Idag: dagens pass från säsongen visar dagens steg, Skriv ut, Visa för spelarna (bläddra) och Närvaro idag */
module.exports = {
  namn: 'Dagens pass från säsongen på Idag',
  kor: async ({ pg, ok }) => {
    pg.on('dialog', d => d.accept());
    await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2014a'); applyTeam(t); ST.team = 'p2014a';
      sessList().filter(s => s.seAuto).forEach(s => { delete SESS[s.id]; });
      const g = new Date().getDay();
      ST.seDays = { dagar: [g, (g + 2) % 7], min: 60, start: todayStr(), lov: false, n: 12, gk: 1 }; ST.seWeeks = 4; ST.seLen = 2; persist();
      seMake(); location.hash = '#idag'; ST.view = 'today'; render();
    });
    await pg.waitForTimeout(800);
    const kort = await pg.locator('.of-pass-hero').first().innerText();
    ok('kortet visar dagens steg och var i säsongen passet ligger', /Lär in/i.test(kort) && /Vecka 1 av 2 i temat/.test(kort), kort.slice(0, 200));
    ok('knapparna Närvaro idag, Skriv ut och Visa för spelarna finns', ['Närvaro idag', 'Skriv ut', 'Visa för spelarna'].every(t => kort.includes(t)));
    await pg.locator('[data-a=idagVisa]').first().click(); await pg.waitForTimeout(500);
    const pos1 = await pg.locator('.idag-visa-pos').innerText();
    await pg.locator('[data-a=idagVisaSteg][data-d="1"]').click(); await pg.waitForTimeout(500);
    const pos2 = await pg.locator('.idag-visa-pos').innerText();
    ok('Visa för spelarna bläddrar genom passets övningar', /^1 av 4/.test(pos1) && /^2 av 4/.test(pos2), [pos1, pos2]);
    await pg.locator('[data-a=closeBoard]').first().click(); await pg.waitForTimeout(300);
    const w = await pg.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth && ![...document.querySelectorAll('.of-home-side > *')].some(e => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1));
    ok('inga paneler är bredare än skärmen', w);
  }
};
