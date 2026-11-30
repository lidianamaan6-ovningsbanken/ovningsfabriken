/* Säsong utifrån träningsdagar: mån, ons, tors, sön i 12 veckor à 60 min → pass med rätt datum, lov hoppas över */
module.exports = {
  namn: 'Säsong utifrån träningsdagar',
  kor: async ({ pg, ok }) => {
    pg.once('dialog', d => d.accept());
    await pg.evaluate(() => { ST.seDays = { dagar: [1, 3, 4, 0], min: 60, start: '2026-12-07', lov: true }; ST.lpWeeks = 12; ST.lpLen = 2; persist(); location.hash = '#planering/sasong'; }); await pg.waitForTimeout(800);
    ok('kortet visar 48 pass', /48 pass/.test(await pg.locator('.se-sum').innerText()));
    await pg.locator('[data-a=seMake]').click(); await pg.waitForTimeout(2500);
    const r = await pg.evaluate(() => { const L = sessList().filter(s => s.seAuto); const w = L.map(s => s.week); return { n: L.length, dagar: [...new Set(L.map(s => new Date(s.date + 'T12:00').getDay()))].sort().join(','), min: [...new Set(L.map(s => s.blocks.reduce((a, b) => a + Number(b.min || 0), 0)))].join(','), lov: w.filter(x => [52, 53, 1, 9].includes(x)).length }; });
    ok('48 pass på mån, ons, tors och sön', r.n === 48 && r.dagar === '0,1,3,4', r);
    ok('varje pass är 60 min', r.min === '60', r.min);
    ok('inga pass under jullov och sportlov', r.lov === 0, r.lov);
  }
};
