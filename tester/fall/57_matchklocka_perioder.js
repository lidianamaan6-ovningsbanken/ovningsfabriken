/* P0-6: matchklockan ska stanna vid periodens slut, visa Periodpaus och gå vidare till nästa period
 * (ej förrän perioden är slut). Kompletterar test 35 som täcker bakgrundstid och avslut. */
module.exports = {
  namn: 'Matchklockan stannar vid periodens slut och startar nästa period',
  kor: async ({ pg, ok }) => {
    const id = await pg.evaluate(() => {
      window.__mdConfirm = window.confirm; window.confirm = () => true;
      const m = newMatch(); m.oppName = 'Bromma'; m.date = todayStr(); m.sf = '7v7'; ensureTeam(m); MX.matches[m.id] = m; saveMx('matches', m, true);
      ST.view = 'match'; render(); openMatch(m.id); A.liveOpen(); const L = m.live; L.slots = L.slots.map((_, i) => L.squad[i]); renderLive(); return m.id;
    });
    await pg.waitForTimeout(200);
    const end = await pg.evaluate(id => MX.matches[id].live.period * MX.matches[id].live.perMin * 60, id);
    // Starta strax före periodens slut
    await pg.evaluate(id => { const L = MX.matches[id].live; L.everRun = true; L.clock = L.period * L.perMin * 60 - 0.6; renderLive(); }, id);
    await pg.evaluate(() => document.querySelector('#live-root [data-a=liveToggle]').click()); await pg.waitForTimeout(1500);
    const slut = await pg.evaluate(id => { const L = MX.matches[id].live; return { clock: L.clock, running: L.running, lage: document.querySelector('.md-lage b') && document.querySelector('.md-lage b').textContent }; }, id);
    ok('klockan stannar exakt vid periodens slut', slut.clock === end && !slut.running, { end, slut });
    ok('läget visar Periodpaus', slut.lage === 'Periodpaus', slut);
    const nasta = await pg.evaluate(() => !document.querySelector('[data-a=livePeriod]').disabled);
    ok('nästa period går att starta när perioden är slut', nasta);
    await pg.evaluate(() => document.querySelector('#live-root [data-a=liveToggle]').click()); await pg.waitForTimeout(300);
    const ny = await pg.evaluate(id => { const L = MX.matches[id].live; return { period: L.period, running: L.running, clock: L.clock }; }, id);
    ok('nästa tryck startar period 2 utan att tiden hoppar', ny.period === 2 && ny.running && ny.clock >= end && ny.clock < end + 1, ny);
    await pg.evaluate(() => { window.confirm = window.__mdConfirm; if (LIVE) liveClose(); closeMatch(); });
  },
};
