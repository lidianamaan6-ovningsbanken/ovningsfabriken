/* Matchdagen: gå in mitt i matchen och rapportera bara resultatet */
module.exports = {
  namn: 'Match: gå in mitt i matchen, rapportera resultat, matchmål från sidlinjen',
  kor: async ({ pg, ok }) => {
    const ny = () => pg.evaluate(() => {
      const m = newMatch(); m.oppName = 'Täby'; m.date = todayStr(); m.sf = '7v7'; ensureTeam(m); MX.matches[m.id] = m;
      m.obs = [fdNyObs('Deras nr 9 går på första stolpen vid hörnor')]; saveMx('matches', m, true);
      ST.view = 'match'; render(); openMatch(m.id); return m.id;
    });
    const id = await ny(); await pg.waitForTimeout(300);
    ok('Matchdagen-kortet erbjuder båda vägarna', await pg.locator('.m-day [data-a=lsSen]').count() === 1 && await pg.locator('.m-day [data-a=lsRes]').count() === 1);
    /* 1. Mitt i matchen */
    await pg.locator('.m-day [data-a=lsSen]').click(); await pg.waitForTimeout(200);
    await pg.locator('#ls-per').selectOption('2'); await pg.locator('#ls-min').fill('5'); await pg.locator('#ls-us').fill('1'); await pg.locator('#ls-them').fill('2');
    const nums = await pg.evaluate(() => rosterOf().slice(0, 7));
    for (const x of nums) { await pg.locator('.m-day [data-a=lsOn][data-v="' + x + '"]').click(); await pg.waitForTimeout(80); }
    await pg.locator('[data-a=lsSenStart]').click(); await pg.waitForTimeout(300);
    const L = await pg.evaluate(id => { const L = MX.matches[id].live; return { per: L.period, clock: L.clock, late: L.lateStart, score: L.score, on: L.slots.filter(x => x != null).length, played: Object.keys(L.played).length, txt: document.querySelector('.live').innerText }; }, id);
    ok('period, tid och ställning är satta', L.per === 2 && L.clock === (20 + 5) * 60 && L.score.join() === '1,2', L);
    ok('alla som är på planen står i startelvan', L.on === 7, L.on);
    ok('ingen får påhittad speltid', L.played === 0, L.played);
    ok('tiden före står som inte registrerad', /Tiden före är inte registrerad/.test(L.txt) && /Speltid från 25:00/i.test(L.txt), L.txt.slice(0, 500));
    ok('inget bytesförslag direkt', await pg.evaluate(id => liveSugg(MX.matches[id]) === null, id));
    /* 3. Matchmålet från sidlinjen */
    await pg.locator('.live [data-a=lvMal][data-v="0"]').click(); await pg.waitForTimeout(150);
    await pg.locator('.live [data-a=lvMal][data-v="1"]').click(); await pg.waitForTimeout(150);
    const mal = await pg.evaluate(id => { const m = MX.matches[id]; return { mal: m.live.mal[m.obs[0].id], af: afterHTML(m) }; }, id);
    ok('två snabbknappar räknar matchmålet', mal.mal.join() === '1,1', mal.mal);
    ok('siffrorna syns efter matchen', /från sidlinjen: vi stoppade det 1, de lyckades 1/.test(mal.af));
    await pg.evaluate(() => liveClose()); await pg.waitForTimeout(200);
    /* 2. Bara resultat */
    const id2 = await ny(); await pg.waitForTimeout(300);
    await pg.locator('.m-day [data-a=lsRes]').click(); await pg.waitForTimeout(200);
    await pg.locator('#ls-us').fill('3'); await pg.locator('#ls-them').fill('0');
    await pg.locator('[data-a=lsResSpara]').click(); await pg.waitForTimeout(300);
    const r = await pg.evaluate(id2 => { const m = MX.matches[id2]; return { score: m.live.score, only: m.live.resultOnly, ended: m.live.ended, kort: document.querySelector('.m-day').innerText, ingaSp: !Object.keys(m.live.played).length, start: m.live.start }; }, id2);
    ok('resultatet sparas och matchen räknas som spelad', r.score.join() === '3,0' && r.only && r.ended, r);
    ok('kortet säger att ingen speltid loggats', /Resultat registrerat, ingen speltid loggad/.test(r.kort) && /3–0/.test(r.kort), r.kort);
    ok('ingen speltid och ingen startelva', r.ingaSp && !r.start);
    const sp = await pg.evaluate(id2 => { const m = MX.matches[id2]; m.live.played = { 4: 3000 }; const S = seasonPlay('x'); m.live.played = {}; return { S: S.tot[4] || 0, last: lastLive({ id: 'y', date: '9999' }) && lastLive({ id: 'y', date: '9999' }).id === id2 }; }, id2);
    ok('resultatmatchen räknas inte in i speltidsförslagen', sp.S < 3000 && !sp.last, sp);
    await pg.evaluate(() => closeMatch());
  },
};
