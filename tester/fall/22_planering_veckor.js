/* Planering: 8 veckor med 3 per tema blir 3 + 3 + 2, och ett pass från vecka N hamnar i vecka N med veckans övning */
module.exports = {
  namn: 'Säsongen räknar rätt veckor och veckopass får rätt datum',
  kor: async ({ pg, ok }) => {
    let r0; await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2011'); applyTeam(t); ST.team = 'p2011'; ST.n = 16; ST.gk = 1;
      sessList().forEach(s => { delete SESS[s.id]; });
      ST.season = { periods: [] }; ST.lpWeeks = 8; ST.lpLen = 3; ST.lpStart = 1; ST.seDays = { dagar: [2, 4], min: 75 }; persist();
      ST.view = 'plan'; ST.planSub = 'season'; render(); });
    await pg.waitForTimeout(400);
    await pg.evaluate(() => { ST.seWeeks = 8; ST.seLen = 3; ST.seDays = Object.assign({}, ST.seDays, { lov: false }); persist(); render(); });
    await pg.waitForTimeout(300);
    const kort = await pg.locator('.se-forslag').first().innerText().catch(() => '');
    r0 = 1;
    const r = await pg.evaluate(() => {
      A.lpSeason();
      const P = ST.season.periods.filter(p => p.lp);
      return { n: P.length, langd: P.map(p => weekRange(p).length), start: P[0] && P[0].from, nasta: ((isoWeek(new Date())) % ofV()) + 1, v53: ofV() };
    });
    ok('förslaget visas innan planen sparas: 3 + 3 + 2 = 8 veckor', /3 \+ 3 \+ 2 = 8 veckor/.test(kort), kort);
    ok('planen blir exakt 8 veckor (3 + 3 + 2), inte 9', r.n === 3 && r.langd.join() === '3,3,2', r);
    ok('planen startar veckan tränaren valde', r.start === r.nasta, r);
    ok('veckonumren följer kalendern (2026 har 53 veckor)', new Date().getFullYear() !== 2026 || r.v53 === 53, r.v53);
    /* Bygg pass från vecka 4 i planen (andra temats första vecka) */
    await pg.evaluate(() => { ST.view = 'plan'; ST.planSub = 'season'; render(); });
    await pg.waitForTimeout(300);
    const knappar = pg.locator('[data-a=weekPass]');
    ok('knappen heter Bygg pass från veckans tema', /Bygg pass från veckans tema/.test(await knappar.nth(3).innerText()));
    const w = Number(await knappar.nth(3).getAttribute('data-w'));
    await knappar.nth(3).click(); await pg.waitForTimeout(300);
    const dlg = await pg.locator('.wp').innerText();
    ok('utkastet gäller rätt vecka och föreslår lagets träningsdag', new RegExp('Vecka ' + w).test(dlg) && await pg.locator('.wp-dagar .chip.on.lag').count() === 1, dlg.slice(0, 200));
    const ovn = (await pg.locator('.wp-ov b').innerText().catch(() => ''));
    await pg.locator('[data-a=wpBygg]').click(); await pg.waitForTimeout(1500);
    const s = await pg.evaluate(w => { const s = sessList().find(x => x.week === w); return s && { date: s.date, vecka: isoWeek(new Date(s.date + 'T12:00')), dag: new Date(s.date + 'T12:00').getDay(), ovn: s.blocks.map(b => b.ex.name), gj: s.blocks.reduce((a, b) => a + (gjortMin(s, b) || 0), 0) }; }, w);
    ok('passet hamnar i vecka ' + w + ' på en träningsdag, inte idag', s && s.vecka === w && [2, 4].includes(s.dag) && s.date !== await pg.evaluate(() => todayStr()), s);
    ok('veckans övning finns med i passet', !ovn || (s && s.ovn.includes(ovn)), { ovn, block: s && s.ovn });
    ok('ett nyskapat pass räknas inte som genomfört', s && s.gj === 0, s && s.gj);
    await pg.evaluate(() => { try { closeSess(); } catch (e) { } });
    await pg.waitForTimeout(400);
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); persistSess(); ST.season = { periods: [] }; ST.seDays = {}; ST.lpStart = 0; persist(); ST.view = 'today'; render(); });
  }
};
