/* Säsong utifrån träningsdagar: kräver antal spelare, mån/ons/tors/sön i 12 veckor à 60 min, röd tråd och veckovy */
module.exports = {
  namn: 'Säsong utifrån träningsdagar',
  kor: async ({ pg, ok }) => {
    pg.on('dialog', d => d.accept());
    await pg.evaluate(() => { sessList().filter(s => s.seAuto).forEach(s => { delete SESS[s.id]; }); ST.seDays = { dagar: [1, 3, 4, 0], min: 60, n: 0, gk: -1, start: '2026-12-07', lov: true }; ST.seStep = 4; ST.seWeeks = 12; ST.seLen = 2; persist(); location.hash = '#planering/sasong'; render(); }); await pg.waitForTimeout(800);
    ok('knappen är låst tills antal spelare är valt', await pg.locator('[data-a=seMake]').first().isDisabled());
    await pg.evaluate(() => { ST.seDays.n = 10; ST.seDays.gk = 1; persist(); render(); }); await pg.waitForTimeout(400);
    ok('kortet visar 48 pass', /48 pass/.test(await pg.locator('.se-sum').first().innerText()));
    await pg.locator('[data-a=seMake]').first().click(); await pg.waitForTimeout(2500);
    const r = await pg.evaluate(() => {
      const L = sessList().filter(s => s.seAuto).sort((a, b) => a.date < b.date ? -1 : 1); const w = L.map(s => s.week);
      const vecka1 = L.filter(s => s.week === L[0].week);
      const karna = new Set(vecka1.map(s => (s.blocks.find(b => b.kind === 'skill') || {}).ex?.id));
      return { n: L.length, dagar: [...new Set(L.map(s => new Date(s.date + 'T12:00').getDay()))].sort().join(','), min: [...new Set(L.map(s => s.blocks.reduce((a, b) => a + Number(b.min || 0), 0)))].join(','),
        lov: w.filter(x => [52, 53, 1, 9].includes(x)).length, spelare: [...new Set(L.map(s => s.players))].join(','), karna: karna.size, ordning: vecka1.map(s => s.lp ? s.lp.step : s.focus.split(': ').pop()).join(' > '),
        rader: document.querySelectorAll('.se-vecka').length, dagknappar: document.querySelectorAll('.se-vecka')[0]?.querySelectorAll('.se-dag').length };
    });
    ok('48 pass på mån, ons, tors och sön', r.n === 48 && r.dagar === '0,1,3,4', r);
    ok('varje pass är 60 min', r.min === '60', r.min);
    ok('inga pass under jullov och sportlov', r.lov === 0, r.lov);
    ok('alla pass byggda för 10 spelare', r.spelare === '10', r.spelare);
    ok('samma kärnövning hela veckan', r.karna === 1, r.karna);
    ok('dagarna trappas upp', /Lär in.*Öka kraven.*Tävla/.test(r.ordning), r.ordning);
    ok('säsongen visas vecka för vecka med klickbara dagar', r.rader === 12 && r.dagknappar === 4, r);
    const pr = await pg.evaluate(() => { const h = seVeckaPrintHTML(seVeckorISasong()[0]); const d = document.createElement('div'); d.innerHTML = h; return { sidor: d.querySelectorAll('.se-pb').length, dagar: d.querySelectorAll('.se-pr-t').length, ovn: d.querySelectorAll('.pd-b').length, upptrappning: /Lär in/.test(h) && /Tävla/.test(h) }; });
    ok('utskriften: översikt, en sida per dag med upptrappning, varje övning en gång', pr.dagar === 4 && pr.ovn === 4 && pr.upptrappning && pr.sidor === 7, pr);
    await pg.locator('.se-vecka .se-dag').first().click(); await pg.waitForTimeout(800);
    ok('klick på en dag öppnar passet', await pg.evaluate(() => ST.view === 'plan' && !!ST.curSess || !!document.querySelector('.sess-editor, [data-a=printSess]')));
  }
};
