/* Nya övningar (december 2026): 6 från Sams Drive och 3 egna – finns i banken, öppnas, följer lagets spelform */
module.exports = {
  namn: 'Nya övningar från Drive och egna',
  kor: async ({ pg, ok }) => {
    const ids = ['sam94', 'sam95', 'sam96', 'sam97', 'sam98', 'sam99', 'egn01', 'egn02', 'egn03'];
    const r = await pg.evaluate(ids => {
      const finns = ids.filter(id => bankById(id)).length;
      const hela = ids.filter(id => { const b = bankById(id); return b && b.org && b.points.length >= 4 && b.easier && b.harder; }).length;
      const lag = {};
      for (const id of ['p2016u1', 'p2014a', 'p2011']) {
        const t = CLUB_TEAMS.find(x => x.id === id); applyTeam(t); ST.team = id;
        lag[id] = ids.filter(x => passOk(bankById(x)));
      }
      return { finns, hela, lag };
    }, ids);
    ok('alla 9 övningar finns i banken', r.finns === 9, r.finns);
    ok('alla har organisation, coachpunkter, lättare och svårare', r.hela === 9, r.hela);
    ok('7 mot 7-lag får 7 mot 7-spelen men inte halvrumsövningarna', r.lag.p2016u1.includes('sam95') && !r.lag.p2016u1.includes('egn01') && !r.lag.p2016u1.includes('egn02'), r.lag.p2016u1);
    ok('9 mot 9-lag får halvrum och sexan/nian men inte 7 mot 7-spelen', r.lag.p2014a.includes('egn01') && r.lag.p2014a.includes('egn02') && !r.lag.p2014a.includes('sam95'), r.lag.p2014a);
    ok('fasta situationer byggs inte in i pass automatiskt', !r.lag.p2011.includes('sam97'), r.lag.p2011);
    await pg.evaluate(() => { location.hash = '#bank'; render(); A.open && A.open({ dataset: { id: 'bank-egn01' } }); });
    await pg.waitForTimeout(800);
    ok('övningen öppnas med sin text', /Underlapp i halvrummet/.test(await pg.evaluate(() => document.body.innerText)) && /halvrummet/.test(await pg.evaluate(() => document.body.innerText)));
  }
};
