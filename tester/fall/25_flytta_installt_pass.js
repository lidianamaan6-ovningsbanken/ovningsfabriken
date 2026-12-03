/* Sluttestet från Planering-granskningen: ”Tisdagens träning ställs in. Kan jag flytta passet till torsdag,
 * behålla rätt tema och se vad som ändrades utan att veckans statistik blir fel?” */
module.exports = {
  namn: 'Inställt tisdagspass flyttas till torsdag med rätt tema och statistik',
  kor: async ({ pg, ok }) => {
    const ids = await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2011'); applyTeam(t); ST.team = 'p2011';
      sessList().forEach(s => { delete SESS[s.id]; }); ST.season = { periods: [] };
      ST.seWeeks = 2; ST.seLen = 2; ST.seDays = { dagar: [2, 4], min: 75, n: 14, gk: 1, lov: false }; persist();
      seMake();
      const L = sessList().filter(s => s.seAuto).sort((a, b) => a.date.localeCompare(b.date));
      const tis = L.find(s => new Date(s.date + 'T12:00').getDay() === 2);
      const tor = L.find(s => s.week === tis.week && new Date(s.date + 'T12:00').getDay() === 4);
      return { tis: tis.id, tor: tor.id, torDate: tor.date, week: tis.week, lp: JSON.stringify(tis.lp || null), periodId: tis.periodId };
    });
    await pg.evaluate(id => { ST.view = 'plan'; ST.planSub = 'pass'; render(); openSess(id); }, ids.tis);
    await pg.waitForTimeout(500);
    await pg.locator('[data-a=flyOppna]').first().click(); await pg.waitForTimeout(300);
    ok('dialogen föreslår torsdagen (lagets träningsdag) och säger att den har ett pass', await pg.locator('.fly [data-a=flyDag].on.lag[data-d="' + ids.torDate + '"]').count() === 1 && /Den dagen finns redan ett pass/.test(await pg.locator('.fly').innerText()));
    await pg.locator('[data-a=flyFlytta]').click(); await pg.waitForTimeout(500);
    const r = await pg.evaluate(ids => { const a = SESS[ids.tis], b = SESS[ids.tor]; return { date: a.date, week: a.week, lp: JSON.stringify(a.lp || null), periodId: a.periodId, namn: a.name, torInst: !!b.installt, box: (document.querySelector('.fly-box') || {}).innerText || '' }; }, ids);
    ok('passet ligger på torsdagen', r.date === ids.torDate, r);
    ok('passet behåller vecka och tema', r.week === ids.week && r.lp === ids.lp && r.periodId === ids.periodId, r);
    ok('namnet följer med dagen', /^Torsdag/.test(r.namn), r.namn);
    ok('torsdagens tidigare pass är inställt', r.torInst, r);
    ok('passet säger vad som ändrades', /Flyttat från tisdag/.test(r.box) && /är inställt/.test(r.box), r.box);
    await pg.evaluate(() => { try { closeSess(); } catch (e) { } }); await pg.waitForTimeout(500);
    await pg.evaluate(() => { ST.view = 'plan'; ST.planSub = 'season'; render(); }); await pg.waitForTimeout(300);
    ok('säsongsveckan visar Inställt och Flyttat', await pg.locator('.se-dag.fly-inst .fly-tag').count() === 1 && await pg.locator('.se-dag .fly-tag.flyttad').count() === 1);
    /* Ångra */
    const u = await pg.evaluate(ids => { openSess(ids.tis); A.flyAngra(); const a = SESS[ids.tis], b = SESS[ids.tor]; return { tisDag: new Date(a.date + 'T12:00').getDay(), torInst: !!b.installt, namn: a.name }; }, ids);
    ok('Ångra flytten återställer båda passen', u.tisDag === 2 && !u.torInst && /^Tisdag/.test(u.namn), u);
    await pg.evaluate(() => { try { closeSess(); } catch (e) { } }); await pg.waitForTimeout(500);
    /* Statistiken: ett inställt pass idag räknas inte som planerat, syns inte som dagens pass och kan inte bli genomfört */
    const st = await pg.evaluate(() => {
      const b = BANK.find(x => x.stage === 'Speluppbyggnad' && blockFit(x, 'main'));
      const s = newSess('Dagens testpass'); s.date = todayStr(); s.players = 14; s.blocks = [mkBlock(bankToEx(b), 'main', 30)]; saveSess(s);
      const plan = () => Number((devHTML().match(/(\d+) min planerade/) || [])[1]);
      const fore = plan(); const idagFore = workspaceToday().includes('Dagens testpass');
      s.installt = { at: Date.now() }; saveSess(s);
      const efter = plan(); const idagEfter = workspaceToday().includes('Dagens testpass');
      openSess(s.id); A.gjortPass(); const gj = !!SESS[s.id].completedAt;
      return { fore, efter, idagFore, idagEfter, gj };
    });
    ok('ett inställt pass räknas inte som planerat', st.fore - st.efter === 30, st);
    ok('ett inställt pass visas inte som dagens pass', st.idagFore && !st.idagEfter, st);
    ok('ett inställt pass kan inte markeras som genomfört', !st.gj, st);
    await pg.evaluate(() => { try { closeSess(); } catch (e) { } }); await pg.waitForTimeout(500);
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); persistSess(); ST.season = { periods: [] }; ST.seDays = {}; persist(); ST.view = 'today'; render(); });
  }
};
