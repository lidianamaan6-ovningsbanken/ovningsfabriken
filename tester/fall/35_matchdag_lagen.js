/* Matchdag: lägen, klockan fortsätter när Matchdagen stängs, nästa period inte före avspark, bekräftat avslut */
module.exports = {
  namn: 'Matchdag: lägen och en klocka som går när vyn är stängd',
  kor: async ({ pg, ok }) => {
    const id = await pg.evaluate(() => {
      window.__mdConfirm = window.confirm; window.confirm = () => false;
      const m = newMatch(); m.oppName = 'Solna'; m.date = todayStr(); m.sf = '7v7'; ensureTeam(m); MX.matches[m.id] = m; saveMx('matches', m, true);
      ST.view = 'match'; render(); openMatch(m.id); A.liveOpen(); const L = m.live; L.slots = L.slots.map((_, i) => L.squad[i]); renderLive(); return m.id;
    });
    await pg.waitForTimeout(200);
    const f = await pg.evaluate(() => ({ lage: document.querySelector('.md-lage b').textContent, per: document.querySelector('[data-a=livePeriod]').disabled, txt: document.querySelector('.md-lage').innerText }));
    ok('före avspark: Förberedd och nästa period går inte', f.lage === 'Förberedd' && f.per, f);
    ok('det står att klockan fortsätter när man stänger', /fortsätter/.test(f.txt));
    await pg.locator('#live-root [data-a=liveToggle]').click(); await pg.waitForTimeout(1200);
    ok('Pågår efter avspark', await pg.evaluate(() => document.querySelector('.md-lage b').textContent === 'Pågår'));
    const c0 = await pg.evaluate(id => { liveClose(); return MX.matches[id].live.clock; }, id);
    await pg.waitForTimeout(2600);
    const c1 = await pg.evaluate(id => { const m = MX.matches[id]; A.liveOpen(); return { clock: m.live.clock, running: m.live.running, spel: m.live.played[m.live.slots[1]] || 0 }; }, id);
    ok('klockan har gått medan Matchdagen var stängd', c1.running && c1.clock - c0 >= 2.3, { c0, c1 });
    ok('speltiden har också räknats', c1.spel >= c1.clock - 0.6, c1);
    await pg.locator('#live-root [data-a=liveEnd]').click(); await pg.waitForTimeout(200);
    ok('avslut i förtid kräver bekräftelse', await pg.evaluate(id => !MX.matches[id].live.ended, id));
    await pg.evaluate(() => { window.confirm = () => true; }); await pg.locator('#live-root [data-a=liveEnd]').click(); await pg.waitForTimeout(300);
    ok('bekräftat avslut avslutar matchen', await pg.evaluate(id => MX.matches[id].live.ended && !MX.matches[id].live.running, id));
    await pg.evaluate(() => { window.confirm = window.__mdConfirm; if (LIVE) liveClose(); closeMatch(); });
  },
};
