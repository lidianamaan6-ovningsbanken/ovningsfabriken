/* Planerat, genomfört och observerat: timern registrerar vad som kördes, en observation följer med till nästa pass,
 * och Träningshistoriken räknar bara genomförda minuter. */
module.exports = {
  namn: 'Planerat, genomfört och observerat',
  kor: async ({ pg, ok }) => {
    const sid = await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2014a'); applyTeam(t); ST.team = 'p2014a'; ST.n = 14; ST.gk = 1;
      sessList().forEach(s => { delete SESS[s.id]; });
      const s = newSess('Press måndag'); s.date = addDays(todayStr(), -2); s.players = 14; s.gk = 1; s.teamId = 'p2014a';
      s.blocks = localBuild('press', 60, 14, null); kpEnsure(s); saveSess(s);
      runStart(s.id); A.runToggle(); RUN.left -= s.blocks[0].min * 60 - 1; runTick();   // block 1 körs nästan helt
      return s.id;
    });
    await pg.waitForTimeout(1500);
    await pg.locator('#run-root textarea[data-obs-run]').fill('Närmaste spelare gick direkt, men spelare två stängde inte passningen');
    await pg.waitForTimeout(600);
    const r = await pg.evaluate(id => {
      A.runNext();                  // till block 2
      A.runNext();                  // block 2 hoppas över direkt
      const s = SESS[id]; const sista = s.blocks.length - 1;
      runGo(sista); RUN.left = 0.2; RUN.running = true; RUN.last = Date.now() - 1000; runTick();
      return { b0: s.blocks[0].gjort, b1: s.blocks[1].gjort, obs: s.blocks[0].obs, done: RUN && RUN.done };
    }, sid);
    await pg.waitForTimeout(1200);
    await pg.evaluate(() => A.workspaceFinish());
    ok('timern registrerar genomfört block och överhoppat block', r.b0 && r.b0.min >= 1 && r.b1 && r.b1.hoppad, r);
    ok('observationen från timern sparas på blocket', /spelare två stängde inte/.test(r.obs || ''), r.obs);
    await pg.evaluate(id => openSess(id), sid); await pg.waitForTimeout(400);
    const sum = await pg.locator('.gj-sum').innerText();
    ok('passvyn skiljer på planerat och genomfört och visar överhoppat block', /Planerat 60 min/.test(sum) && /genomfört \d+ min/.test(sum) && /2 block hoppades över/.test(sum) && await pg.locator('.gj-chip.skip').count() === 2 && !/Markera passet som genomfört/.test(sum), sum);
    /* Nästa pass: observationen visas och kan tas med */
    await pg.evaluate(() => closeSess()); await pg.waitForTimeout(500);
    const nid = await pg.evaluate(() => { const n = newSess('Press onsdag'); n.date = todayStr(); n.players = 14; n.gk = 1; n.teamId = 'p2014a'; n.blocks = localBuild('press', 60, 14, null); kpEnsure(n); saveSess(n); openSess(n.id); return n.id; });
    await pg.waitForTimeout(400);
    const forra = await pg.locator('.obs-forra').innerText().catch(() => '');
    ok('nästa pass visar vad som observerades förra passet', /Observerat förra passet/.test(forra) && /stängde inte passningen/.test(forra), forra);
    await pg.locator('[data-a=obsTaMed]').first().click(); await pg.waitForTimeout(400);
    const fokus = await pg.locator('.obs-fokus').first().innerText().catch(() => '');
    ok('Ta med till idag gör observationen till Titta efter idag', /Titta efter idag:.*stängde inte passningen/.test(fokus) && /Från Press måndag/.test(fokus), fokus);
    await pg.evaluate(() => closeSess()); await pg.waitForTimeout(500); await pg.evaluate(id => runStart(id), nid); await pg.waitForTimeout(300);
    ok('timern visar Titta efter idag', /stängde inte passningen/.test(await pg.locator('#run-root .obs-fokus').innerText().catch(() => '')));
    await pg.evaluate(() => runClose());
    /* Träningshistorik */
    const h = await pg.evaluate(id => { ST.view = 'plan'; ST.planSub = 'dev'; render(); const d = SESS[id];
      const plan = d.blocks.filter(b => b.kind !== 'warm').reduce((a, b) => a + b.min, 0);
      const gj = d.blocks.filter(b => b.kind !== 'warm').reduce((a, b) => a + (gjortMin(d, b) || 0), 0);
      return { txt: (document.querySelector('.gj-hist') || {}).innerText || '', tab: [...document.querySelectorAll('[data-v=dev]')].map(e => e.textContent).join('|'), plan, gj }; }, sid);
    ok('fliken heter Träningshistorik', /Träningshistorik/.test(h.tab) && !/Utveckling/.test(h.tab), h.tab);
    ok('historiken skiljer på planerade och genomförda minuter och visar observationen', /min planerade/.test(h.txt) && new RegExp(h.gj + ' min genomförda').test(h.txt) && /1 observationer/.test(h.txt) && /stängde inte passningen/.test(h.txt) && h.gj < h.plan, h);
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); persistSess(); ST.planSub = 'pass'; ST.view = 'today'; render(); });
  }
};
