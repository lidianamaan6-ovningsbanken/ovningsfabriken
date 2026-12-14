/* Timern: passet ska fortsätta på rätt block och tid när appen öppnas igen (t.ex. när Safari stängt fliken i bakgrunden),
 * och dagens pass ska gå att öppna utan nät när appen redan har laddats. */
module.exports = {
  namn: 'Timern återupptar passet och fungerar utan nät',
  kor: async ({ pg, ok }) => {
    const bas0 = pg.url().replace(/[?#].*$/, ''); let nr = 0; const bas = () => bas0 + '?omstart=' + (++nr);
    const sid = await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2014a'); applyTeam(t); ST.team = 'p2014a'; ST.n = 14; ST.gk = 1;
      const s = newSess('Timertest'); s.players = 14; s.gk = 1; s.blocks = localBuild('speluppbyggnad', 60, 14, null); kpEnsure(s); saveSess(s); persistNow();
      runStart(s.id); A.runNext(); A.runToggle(); return s.id;
    });
    await pg.waitForTimeout(1300);
    /* Låtsas att fliken stängdes för 90 sekunder sedan */
    const fore = await pg.evaluate(() => { runSpara(); runSpara = () => { }; const k = RUN_KEY; const d = JSON.parse(localStorage.getItem(k)); d.last -= 90000; d.at -= 90000; localStorage.setItem(k, JSON.stringify(d)); return d; });
    ok('pågående pass sparas på enheten', fore && fore.i === 1 && fore.running === true, fore);
    await pg.goto(bas()); await pg.waitForTimeout(2500);
    const r = await pg.evaluate(() => RUN && { i: RUN.i, left: RUN.left, running: RUN.running, sid: RUN.sid, txt: (document.querySelector('.run-k') || {}).textContent });
    const vantat = fore.left - 90;
    ok('efter omstart: rätt block och tiden har räknats vidare', r && r.sid === sid && r.i === 1 && r.running && Math.abs(r.left - vantat) < 6 && /Block 2 av/.test(r.txt), { r, vantat });
    /* Tiden tar slut medan appen är stängd: timern stannar på blocket, går inte vidare */
    await pg.evaluate(() => { runSpara(); runSpara = () => { }; const d = JSON.parse(localStorage.getItem(RUN_KEY)); d.last -= 3600000; d.at -= 60000; localStorage.setItem(RUN_KEY, JSON.stringify(d)); });
    await pg.goto(bas()); await pg.waitForTimeout(2500);
    const r2 = await pg.evaluate(() => RUN && { i: RUN.i, done: RUN.done, running: RUN.running, alert: (document.querySelector('.run-alert') || {}).textContent });
    ok('tar tiden slut medan appen är stängd stannar timern på blocket', r2 && r2.i === 1 && r2.done && !r2.running && /Tiden är ute/.test(r2.alert), r2);
    await pg.evaluate(() => runClose());
    ok('Stäng behåller passet men öppnar inte timern av sig själv', await pg.evaluate(() => { const d = JSON.parse(localStorage.getItem(RUN_KEY) || 'null'); return !!(d && d.stangd && !RUN); }));
    await pg.goto(bas()); await pg.waitForTimeout(2500);
    ok('efter omstart öppnas inte en stängd timer automatiskt', await pg.evaluate(id => !RUN && !!runSparat(id), sid));
    await pg.evaluate(() => runSlut());
    ok('Avsluta tar bort det sparade passet', await pg.evaluate(() => !localStorage.getItem(RUN_KEY)));
    /* Utan nät */
    await pg.context().setOffline(true);
    let laddad = false; try { await pg.goto(bas()); await pg.waitForTimeout(2500); laddad = true; } catch (e) { }
    const off = laddad && await pg.evaluate(id => { try { openSess(id); return !!document.querySelector('.sess') && typeof runStart === 'function'; } catch (e) { return false; } }, sid);
    ok('utan nät: appen startar och dagens pass går att öppna', !!off);
    await pg.context().setOffline(false);
    await pg.goto(bas()); await pg.waitForTimeout(2000);
    await pg.evaluate(id => { try { closeSess(); } catch (e) { } delete SESS[id]; persistSess(); }, sid);
  }
};
