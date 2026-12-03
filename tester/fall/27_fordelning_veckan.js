/* Ålderskortets 40/60 räknas om till lagets riktiga vecka och jämförs med lagets pass */
module.exports = {
  namn: 'Passfördelningen förklaras för lagets veckoschema',
  kor: async ({ pg, ok }) => {
    await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2011'); applyTeam(t); ST.team = 'p2011';
      sessList().forEach(s => { delete SESS[s.id]; }); ST.season = { periods: [] };
      ST.seDays = { dagar: [2, 4], min: 75 }; persist(); ST.view = 'plan'; ST.planSub = 'lp'; render();
    });
    await pg.waitForTimeout(400);
    const r = await pg.evaluate(() => { const K = lpCard(lpAge()); return { pf: K.passfordelning.fardighetstraning, ps: K.passfordelning.speltraning, txt: (document.querySelector('.fv') || {}).innerText || '' }; });
    const f = Math.round(150 * r.pf / 100 / 5) * 5;
    ok('fördelningen räknas om till lagets vecka (2 × 75 = 150 min)', new RegExp('Ni tränar 2 pass i veckan \\(tis och tors\\) à 75 min = 150 min').test(r.txt) && r.txt.includes(f + ' min färdighet') && r.txt.includes((150 - f) + ' min spel'), r);
    ok('det står att fördelningen gäller veckan, inte varje pass', /gäller veckan/.test(r.txt), r.txt);
    const r2 = await pg.evaluate(() => {
      const b = n => BANK.find(x => blockFit(x, n));
      const s = newSess('Testpass'); s.date = todayStr(); s.players = 14;
      s.blocks = [mkBlock(bankToEx(b('warm')), 'warm', 15), mkBlock(bankToEx(b('skill')), 'skill', 15), mkBlock(bankToEx(b('main')), 'main', 25), mkBlock(bankToEx(b('game')), 'game', 20)]; saveSess(s); render();
      return (document.querySelector('.fv-era') || {}).innerText || '';
    });
    ok('lagets egna pass jämförs med ålderskortet', /40 % färdighet \/ 60 % spel \(30 \+ 45 min\)/.test(r2), r2);
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); persistSess(); ST.seDays = {}; ST.planSub = 'pass'; persist(); ST.view = 'today'; render(); });
  }
};
