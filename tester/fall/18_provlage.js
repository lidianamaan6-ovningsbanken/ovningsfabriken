/* Provläge: utan inloggning står det tydligt överst att allt bara sparas i den här webbläsaren */
module.exports = {
  namn: 'Provläge syns när tränaren inte är inloggad',
  kor: async ({ pg, ok }) => {
    ok('inloggad: ingen provlägesrad', await pg.locator('#app > .of-prov').count() === 0);
    const u = await pg.evaluate(() => { const u = OF_MOLN.state.user; OF_MOLN.state.user = null; ST.view = 'today'; render(); return !!u; });
    await pg.waitForTimeout(300);
    const t = await pg.locator('#app > .of-prov').innerText().catch(() => '');
    ok('utloggad: raden säger provläge och att allt bara sparas här', /Provläge/i.test(t) && /inte inloggad/.test(t) && /sparas bara i den här webbläsaren/.test(t), t);
    ok('knapparna Logga in och spara och Så sparas dina data finns', await pg.locator('.of-prov [data-a=ofAccount]').count() === 1 && await pg.locator('.of-prov [data-a=dataInfo]').count() === 1);
    await pg.evaluate(() => { ST.view = 'bank'; render(); }); await pg.waitForTimeout(200);
    ok('raden finns kvar på andra flikar', await pg.locator('#app > .of-prov').count() === 1);
    const w = await pg.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    ok('raden ryms på skärmen', w);
    await pg.evaluate(u => { OF_MOLN.state.user = { id: '22222222-1111-1111-1111-111111111114', email: 'test@exempel.se' }; ST.view = 'today'; render(); }, u);
    await pg.waitForTimeout(200);
    ok('inloggad igen: raden försvinner', await pg.locator('#app > .of-prov').count() === 0);
  }
};
