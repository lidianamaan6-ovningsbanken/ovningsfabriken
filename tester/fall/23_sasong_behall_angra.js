/* Säsongen skapas om: genomförda/passerade pass behålls, kommande ersätts, och Ångra återställer */
module.exports = {
  namn: 'Ny säsongsplan behåller historiken och kan ångras',
  kor: async ({ pg, ok }) => {
    await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2011'); applyTeam(t); ST.team = 'p2011';
      sessList().forEach(s => { delete SESS[s.id]; }); ST.season = { periods: [] };
      ST.seWeeks = 4; ST.seLen = 2; ST.seDays = { dagar: [2, 4], min: 75, n: 14, gk: 1, lov: false }; persist();
      ST.view = 'plan'; ST.planSub = 'season'; render();
      seMake();
      /* låtsas att ett pass redan har körts: flytta det bakåt och markera genomfört */
      const f = sessList().filter(s => s.seAuto).sort((a, b) => a.date.localeCompare(b.date))[0];
      f.date = addDays(todayStr(), -3); f.completedAt = Date.now(); saveSess(f); window.__forsta = f.id;
    });
    await pg.waitForTimeout(400);
    await pg.evaluate(() => { ST.seOpen = true; render(); });
    await pg.waitForTimeout(300);
    const info = await pg.locator('.se-paverkas').first().innerText().catch(() => '');
    ok('kortet visar vad som händer innan planen skapas om', /1 genomförda eller passerade pass behålls/.test(info) && /kommande pass från förra planen ersätts/.test(info), info);
    const r = await pg.evaluate(() => {
      const fore = sessList().filter(s => s.seAuto).map(s => s.id).sort().join();
      const c = window.confirm; window.confirm = () => true; try { seMake(); } finally { window.confirm = c; }
      const kvar = !!SESS[window.__forsta] && !SESS[window.__forsta].removed && SESS[window.__forsta].completedAt;
      const knapp = !!document.querySelector('[data-a=seAngra]');
      A.seAngra();
      const efter = sessList().filter(s => s.seAuto).map(s => s.id).sort().join();
      return { kvar, knapp, samma: fore === efter };
    });
    ok('det genomförda passet finns kvar efter ny plan', !!r.kvar, r);
    ok('Ångra erbjuds direkt efteråt', r.knapp, r);
    ok('Ångra återställer exakt de gamla passen', r.samma, r);
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); persistSess(); ST.season = { periods: [] }; ST.seDays = {}; ST.seOpen = false; persist(); ST.view = 'today'; render(); });
  }
};
