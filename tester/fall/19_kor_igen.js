/* Vecka två: samma tränare återanvänder förra veckans pass, byter ett block och behåller resten */
module.exports = {
  namn: 'Kör förra passet igen och byt ett block',
  kor: async ({ pg, ok }) => {
    const id = await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2014a'); applyTeam(t); ST.team = 'p2014a';
      sessList().filter(s => s.date >= addDays(todayStr(), -30)).forEach(s => { delete SESS[s.id]; });
      ST.n = 16; ST.gk = 1;
      const s = newSess('Kontrapress tisdag'); s.date = addDays(todayStr(), -7); s.players = 16; s.gk = 1; s.blocks = localBuild('kontrapress', 75, 16, null); kpEnsure(s);
      s.completedAt = Date.now(); s.refl = { done: true, items: { [s.blocks[1].id]: { r: 'down', tags: [], text: 'För stor yta, ingen press' } } };
      saveSess(s); ST.view = 'today'; location.hash = '#idag'; render(); return s.id;
    });
    await pg.waitForTimeout(500);
    const knapp = pg.locator('[data-a=sessIgenIdag]');
    ok('Idag visar Kör förra passet igen med namn och datum', await knapp.count() === 1 && /Kontrapress tisdag/.test(await knapp.innerText()));
    await knapp.click(); await pg.waitForTimeout(600);
    const r = await pg.evaluate(old => {
      const n = sessList().find(s => s.igenFran && s.igenFran.id === old); const o = SESS[old];
      return n && { datum: n.date === todayStr(), lika: n.blocks.map(b => b.ex.name).join('|') === o.blocks.map(b => b.ex.name).join('|'), nyId: n.id !== old, minuter: n.blocks.map(b => b.min).join() === o.blocks.map(b => b.min).join(), spelare: n.players === 16 && n.gk === 1, orginalOrort: !o.igenFran && o.completedAt > 0, block1: o.blocks[1].ex.name };
    }, id);
    ok('nytt pass för idag med samma block, minuter och spelare – originalet orört', r && r.datum && r.lika && r.nyId && r.minuter && r.spelare && r.orginalOrort, r);
    const box = await pg.locator('.igen-box').innerText().catch(() => '');
    ok('passet säger varifrån det är återanvänt', /Återanvänt från Kontrapress tisdag/.test(box) && /0 bytta/.test(box), box);
    const forra = await pg.locator('.igen-rad').nth(1).innerText().catch(() => '');
    ok('blocket visar hur det gick förra gången', /Förra gången: 👎 dåligt – ”För stor yta, ingen press”/.test(forra), forra);
    await pg.locator('[data-a=igenByt][data-i="1"]').click(); await pg.waitForTimeout(400);
    const n = await pg.locator('[data-a=igenBytVal]').count();
    ok('Byt övning visar alternativ som går att köra', n >= 2, n);
    const nytt = await pg.locator('.igen-alt li b').first().innerText();
    await pg.locator('[data-a=igenBytVal]').first().click(); await pg.waitForTimeout(500);
    const efter = await pg.evaluate(old => { const s = sessList().find(x => x.igenFran && x.igenFran.id === old); return { b1: s.blocks[1].ex.name, fran: s.blocks[1].igenByttFran, ovr: s.blocks.filter((b, i) => i !== 1).every(b => !b.igenByttFran) }; }, id);
    ok('blocket är bytt och de andra är behållna', efter.b1 === nytt && efter.fran === r.block1 && efter.ovr, efter);
    const box2 = await pg.locator('.igen-box').innerText();
    ok('rutan räknar 1 bytt block', /1 bytta/.test(box2) && await pg.locator('.igen-tag.bytt').count() === 1, box2);
    ok('passvyn har Kör igen nästa vecka', await pg.locator('[data-a=sessIgen]').count() === 1);
    await pg.evaluate(() => { closeSess(); sessList().filter(s => /Kontrapress tisdag/.test(s.name)).forEach(s => { delete SESS[s.id]; }); persistSess(); ST.view = 'today'; render(); });
  }
};
