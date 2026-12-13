/* Den här veckan som Planering-start, uppehåll en vecka och ”Träna det här på nästa pass” från ålderskortet */
module.exports = {
  namn: 'Den här veckan, uppehåll och träna ålderskortet på nästa pass',
  kor: async ({ pg, ok }) => {
    const idag = await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2011'); applyTeam(t); ST.team = 'p2011';
      sessList().forEach(s => { delete SESS[s.id]; }); ST.season = { periods: [] };
      const d = new Date(); const imorgon = addDays(todayStr(), 1);
      ST.seWeeks = 4; ST.seLen = 2; ST.seDays = { dagar: [d.getDay(), new Date(imorgon + 'T12:00').getDay()], min: 75, n: 14, gk: 1, lov: false, start: todayStr() }; persist();
      seMake(); ST.view = 'today'; render(); return todayStr();
    });
    /* På söndagar hamnar morgondagens pass i nästa vecka – då har veckan bara ett pass */
    const son = await pg.evaluate(() => new Date().getDay() === 0); const nV = son ? 1 : 2;
    await pg.waitForTimeout(300);
    await pg.evaluate(() => A.view({ dataset: { v: 'plan' } })); await pg.waitForTimeout(500);
    const v = await pg.evaluate(() => ({ sub: ST.planSub, hash: location.hash, mal: !!document.querySelector('.vk-mal h3'), rader: document.querySelectorAll('.vk-rad').length, nasta: (document.querySelector('.vk-nasta') || {}).innerText || '' }));
    ok('Planering öppnar på Den här veckan', v.sub === 'vecka' && /#planering\/veckan/.test(v.hash), v);
    ok('veckans mål och veckans pass med datum syns', v.mal && v.rader === nV && /Nästa pass/.test(v.nasta), v);
    /* Dagens pass genomförs med en observation – den kan tas med till nästa pass */
    await pg.evaluate(idag => { const s = sessList().find(x => x.date === idag && x.seAuto); s.completedAt = Date.now(); s.blocks[1].obs = 'Spelare två stängde inte passningen'; saveSess(s); render(); }, idag);
    await pg.waitForTimeout(400);
    const sum = await pg.locator('.vk-pass .spread').innerText();
    ok('veckan visar vad som är genomfört', (son ? /1 av 1/.test(sum) && /75 av 75 min/.test(sum) : /1 av 2/.test(sum) && /75 av 150 min/.test(sum)), sum);
    await pg.locator('[data-a=vkTaMed]').first().click(); await pg.waitForTimeout(300);
    const med = await pg.evaluate(idag => { const n = sessList().find(x => x.date === addDays(idag, 1)); return n && n.obsFokus && n.obsFokus.text; }, idag);
    ok('observationen tas med till nästa pass', med === 'Spelare två stängde inte passningen', med);
    /* Uppehåll nästa vecka: skjut fram resten av säsongen */
    const u = await pg.evaluate(() => {
      const w = isoWeek(new Date(addDays(todayStr(), 7) + 'T12:00'));
      const fore = sessList().filter(s => s.seAuto).map(s => s.date).sort();
      A.upOppna({ dataset: { w: String(w) } }); const txt = $('#m2-root').innerText;
      UPH.v = 'skjut'; A.upKor();
      const efter = sessList().filter(s => s.seAuto && !s.installt).map(s => s.date).sort();
      const iW = sessList().filter(s => s.seAuto && s.week === w && !s.installt).length;
      const knapp = !!document.querySelector('[data-a=upAngra]');
      A.upAngra(); const angrat = sessList().filter(s => s.seAuto).map(s => s.date).sort();
      A.upOppna({ dataset: { w: String(w) } }); UPH.v = 'stall'; A.upKor();
      const inst = sessList().filter(s => s.seAuto && s.week === w && s.installt).length;
      A.upAngra();
      return { txt, fore, efter, iW, knapp, angrat, inst };
    });
    ok('dialogen visar vad uppehållet påverkar', /pass flyttas en vecka fram/.test(u.txt) && /Säsongen slutar v\.\d+ i stället för v\.\d+/.test(u.txt), u.txt);
    ok('skjut fram: sista passet hamnar en vecka senare och veckan blir tom', u.efter[u.efter.length - 1] > u.fore[u.fore.length - 1] && u.iW === 0, u);
    ok('genomförda pass flyttas inte', u.efter[0] === u.fore[0], [u.fore[0], u.efter[0]]);
    ok('uppehållet kan ångras', u.knapp && u.angrat.join() === u.fore.join(), u);
    ok('ställ in veckan: veckans pass blir inställda', u.inst === 2, u.inst);
    /* Läroplan: Träna det här på nästa pass */
    await pg.evaluate(() => { ST.view = 'plan'; ST.planSub = 'lp'; render(); }); await pg.waitForTimeout(400);
    const lp = await pg.evaluate(() => {
      const b = document.querySelector('[data-a=lpNasta][data-kind=fard]'); if (!b) return { b: false };
      const k = b.dataset.k; b.click();
      const s = curSess(); const x = s && s.blocks.find(y => y.lpExtra);
      return { b: true, k, idx: s && s.date, extra: x && x.lpExtra.k, txt: (document.querySelector('.vk-extra') || {}).innerText || '' };
    });
    ok('ålderskortet har Träna det här på nästa pass', lp.b, lp);
    ok('färdigheten läggs in i nästa pass och det syns var den kom ifrån', lp.extra === lp.k && lp.idx === addDaysNode(idag, 1) && /Ålderskortet/i.test(lp.txt), lp);
    await pg.evaluate(() => { try { closeSess(); } catch (e) { } }); await pg.waitForTimeout(500);
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); persistSess(); ST.season = { periods: [] }; ST.seDays = {}; ST.planSub = 'pass'; persist(); ST.view = 'today'; render(); });
  }
};
function addDaysNode(ymd, n) { const d = new Date(ymd + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
