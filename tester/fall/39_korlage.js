/* Körläget när verkligheten avviker (tränarens godkännandetest):
 * ett pass på fyra block. Öppna block 2, stäng timern och fortsätt där du var. Hoppa över block 3 och kör vidare.
 * Efteråt ska appen visa att block 3 inte kördes och inte be om betyg på det.
 * Dessutom: Börja om är ett eget val, block som inte går ihop med truppen ger Byt/Hoppa över direkt i timern,
 * återbud förväljer inte Behåll övningen när kraven inte går ihop, och ersättare rangordnas efter syfte. */
module.exports = {
  namn: 'Körläget: fortsätt, hoppa över och reflektera över det som kördes',
  kor: async ({ pg, ok }) => {
    const klick = sel => pg.evaluate(s => { const e = document.querySelector(s); if (e) e.click(); return !!e; }, sel);
    const vanta = () => pg.waitForTimeout(350);
    const sid = await pg.evaluate(() => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2014a'); applyTeam(t); ST.team = 'p2014a'; ST.n = 14; ST.gk = 1;
      try { localStorage.removeItem(RUN_KEY); } catch (e) { }
      const s = newSess('Godkännandetest'); s.date = todayStr(); s.players = 14; s.gk = 1; s.teamId = 'p2014a';
      s.blocks = localBuild('speluppbyggnad', 75, 14, null).slice(0, 4); s.blocks.forEach(b => { b.korAnda = true; }); kpEnsure(s); saveSess(s);
      openSess(s.id); return s.id;
    });
    await vanta();
    const namn = await pg.evaluate(id => SESS[id].blocks.map(b => b.ex.name), sid);
    ok('passet har fyra block', namn.length === 4, namn);
    /* Starta, kör block 1, gå till block 2 */
    await klick('[data-a="runSess"]'); await vanta();
    await pg.evaluate(() => { A.runToggle(); RUN.left -= 120; runTick(); }); await vanta();
    await klick('[data-a="runNext"]'); await vanta();
    await pg.evaluate(() => { RUN.left -= 40; runTick(); });
    const fore = await pg.evaluate(() => ({ i: RUN.i, left: RUN.left }));
    /* Stäng timern */
    await klick('#run-root [data-a="runClose"]'); await pg.waitForTimeout(500);
    const efterStang = await pg.evaluate(id => ({ run: !!RUN, sparat: !!runSparat(id), txt: (document.querySelector('.kl-pagar-kort') || {}).innerText || '' }), sid);
    ok('Stäng behåller passet och visar Fortsätt block 2 och Börja om', !efterStang.run && efterStang.sparat && /Passet pågår: block 2 av 4/.test(efterStang.txt) && /Fortsätt block 2/.test(efterStang.txt) && /Börja om från block 1/.test(efterStang.txt), efterStang);
    /* Fortsätt */
    await klick('.kl-pagar-kort [data-a="runSess"]'); await vanta();
    const forts = await pg.evaluate(() => RUN && { i: RUN.i, left: RUN.left, k: (document.querySelector('.run-k') || {}).textContent });
    ok('Fortsätt öppnar block 2 med tiden som var kvar, inte uppvärmningen', forts && forts.i === 1 && /Block 2 av 4/.test(forts.k) && Math.abs(forts.left - fore.left) < 10, { forts, fore });
    /* Kör block 2 klart nog, gå till block 3 och hoppa över det */
    await pg.evaluate(() => { RUN.left -= 90; runTick(); });
    await klick('[data-a="runNext"]'); await vanta();
    ok('timern visar Hoppa över blocket', await pg.evaluate(() => !!document.querySelector('#run-root [data-a="runHoppa"]')));
    await klick('#run-root .kl-rad [data-a="runHoppa"]'); await vanta();
    const hopp = await pg.evaluate(id => ({ i: RUN && RUN.i, b3: SESS[id].blocks[2].gjort, b2: SESS[id].blocks[1].gjort }), sid);
    ok('Hoppa över blocket går vidare till block 4 och markerar block 3 som överhoppat', hopp.i === 3 && hopp.b3 && hopp.b3.hoppad && hopp.b2 && !hopp.b2.hoppad, hopp);
    /* Kör block 4 och avsluta */
    await pg.evaluate(() => { RUN.left -= 60; runTick(); });
    await klick('#run-root [data-a="runAvsluta"]'); await pg.waitForTimeout(500);
    const slut = await pg.evaluate(id => ({ run: !!RUN, sparat: !!runSparat(id), klar: !!SESS[id].completedAt, st: SESS[id].blocks.map(b => blockStatus(SESS[id], b)) }), sid);
    ok('Avsluta passet tar bort det sparade läget och sparar status per block', !slut.run && !slut.sparat && slut.klar && slut.st[2] === 'hoppad' && slut.st[3] !== 'hoppad' && slut.st[0] !== 'hoppad', slut);
    await pg.evaluate(id => openSess(id, true), sid); await vanta();
    const vy = await pg.evaluate(() => ({ sum: (document.querySelector('.gj-sum') || {}).innerText || '', chips: [...document.querySelectorAll('.gj-chip')].map(e => e.textContent), knapp: [...document.querySelectorAll('[data-a="runSess"]')].map(e => e.innerText).join('|') }));
    ok('passvyn visar att block 3 inte kördes', /1 block hoppades över/.test(vy.sum) && vy.chips.filter(c => /Hoppades över/.test(c)).length === 1, vy);
    ok('efter avslutat pass står det inte Fortsätt', !/Fortsätt/.test(vy.knapp), vy.knapp);
    /* Reflektion: bara de körda blocken */
    await pg.evaluate(id => A.reflStart({ dataset: { id } }), sid); await vanta();
    const steg0 = await pg.evaluate(() => ({ h: (document.querySelector('.rwiz h2') || {}).textContent, pa: [...document.querySelectorAll('.rw-st .gj-sb.on')].map(e => e.textContent), nasta: (document.querySelector('.rwiz [data-a="rfNext"]') || {}).textContent }));
    ok('reflektionen börjar med Vad blev av passet? och block 3 är förvalt som Hoppades över', steg0.h === 'Vad blev av passet?' && steg0.pa[2] === 'Hoppades över' && /Betygsätt 3 körda block/.test(steg0.nasta), steg0);
    const betygsatta = [];
    for (let k = 0; k < 6; k++) {
      await klick('.rwiz [data-a="rfNext"]'); await vanta();
      const h = await pg.evaluate(() => document.querySelector('#refl-root') && document.querySelector('.rwiz') ? { h2: document.querySelector('.rwiz h2').textContent, rate: !!document.querySelector('.rwiz .rate') } : null);
      if (!h) break; if (h.rate) { betygsatta.push(h.h2); await klick('.rwiz [data-a="rfRate"][data-v="up"]'); await vanta(); }
    }
    const refl = await pg.evaluate(id => { const s = SESS[id]; return { done: s.refl && s.refl.done, nycklar: Object.keys(s.refl.items || {}), b3: s.blocks[2].id, text: s.reflection }; }, sid);
    ok('reflektionen ber bara om betyg på de tre körda blocken', betygsatta.length === 3 && !betygsatta.includes(namn[2]), { betygsatta, namn });
    ok('block 3 sparas som kördes inte, utan betyg', refl.done && !refl.nycklar.includes(refl.b3) && new RegExp(namn[2].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ': kördes inte').test(refl.text), refl);
    /* Snabb anteckning */
    await pg.evaluate(id => A.reflStart({ dataset: { id } }), sid); await vanta();
    await klick('.rwiz [data-a="rfSnabb"]'); await vanta();
    await pg.locator('#rf-snabb').fill('Bara sex kom, vi körde spel resten av passet');
    await klick('.rwiz [data-a="rfSnabbSpara"]'); await vanta();
    const snabb = await pg.evaluate(id => ({ q: SESS[id].refl.quick, note: SESS[id].reflNote, oppen: !!document.querySelector('.rwiz') }), sid);
    ok('Spara en snabb anteckning sparar utan genomgång block för block', snabb.q && /sex kom/.test(snabb.note) && !snabb.oppen, snabb);
    /* Börja om är ett eget val */
    await pg.evaluate(() => { try { closeSess(); } catch (e) { } }); await pg.waitForTimeout(500);
    const sid2 = await pg.evaluate(() => { const s = newSess('Börja om-test'); s.date = todayStr(); s.players = 14; s.gk = 1; s.blocks = localBuild('speluppbyggnad', 60, 14, null).slice(0, 3); s.blocks.forEach(b => { b.korAnda = true; }); kpEnsure(s); saveSess(s); openSess(s.id); return s.id; });
    const dbg = [];
    await vanta(); dbg.push(await klick('[data-a="runSess"]')); await vanta(); dbg.push(await klick('[data-a="runNext"]')); await vanta();
    dbg.push(await pg.evaluate(() => RUN && RUN.i));
    dbg.push(await klick('#run-root [data-a="runClose"]')); await pg.waitForTimeout(400);
    dbg.push(await pg.evaluate(id => ({ s: !!runSparat(id), sopen: SOPEN === id, b: !!document.querySelector('[data-a="runBorjaOm"]') }), sid2));
    dbg.push(await klick('[data-a="runBorjaOm"]')); await vanta();
    const bo = await pg.evaluate(() => RUN && { i: RUN.i, k: document.querySelector('.run-k').textContent }) || dbg;
    ok('Börja om startar från block 1', bo && bo.i === 0 && /Block 1 av/.test(bo.k), bo);
    await pg.evaluate(() => runSlut());
    /* Block som inte går ihop med truppen: valen direkt i timern */
    await pg.evaluate(() => { try { closeSess(); } catch (e) { } }); await pg.waitForTimeout(500);
    const mv = await pg.evaluate(() => {
      const kraver = x => { try { return sessionBlockSetup(bankToEx(x), 10, 0).review && sessionBlockSetup(bankToEx(x), 10, 2).review === false; } catch (e) { return false; } };
      const b = BANK.find(x => /Målvakt och två mot tre/.test(x.name) && kraver(x)) || BANK.find(x => /målvakt/i.test(x.name) && kraver(x)) || BANK.find(kraver);
      const s = newSess('Utan målvakter'); s.date = todayStr(); s.players = 10; s.gk = 0;
      s.blocks = [{ id: 'k1', kind: 'main', min: 15, ex: snapEx(bankToEx(b)) }]; saveSess(s); openSess(s.id);
      return { sid: s.id, namn: b.name, review: sessionBlockSetup(s.blocks[0].ex, 10, 0).review };
    });
    await vanta(); await klick('[data-a="runSess"]'); await vanta();
    const panel = await pg.evaluate(() => { const p = document.querySelector('#run-root .kl-varn'); return p ? { txt: p.innerText, byt: !!p.querySelector('[data-a="runBytOppna"]'), hopp: !!p.querySelector('[data-a="runHoppa"]') } : null; });
    ok('block som kräver målvakter när ni har noll visar Byt övning och Hoppa över blocket direkt', mv.review && (panel && panel.byt && panel.hopp && /inte ihop med dagens trupp/.test(panel.txt)), { mv, panel });
    await klick('#run-root .kl-varn [data-a="runBytOppna"]'); await vanta();
    const byt = await pg.evaluate(() => ({ alt: [...document.querySelectorAll('#run-root .kl-alt-b')].length, txt: (document.querySelector('#run-root .kl-panel') || {}).innerText || '' }));
    ok('Byt övning i timern visar ersättare eller säger ärligt att inget passar', byt.alt > 0 || /Ingen övning i banken/.test(byt.txt), byt);
    await pg.evaluate(() => runSlut());
    /* Återbud: inget förval när kraven inte går ihop */
    await pg.evaluate(id => openAttendance(SESS[id]), mv.sid); await vanta();
    const dlg = await pg.evaluate(() => { const sel = document.querySelector('#attend-dialog select[data-attend-block]'); const save = document.querySelector('#attend-dialog [type=submit]');
      return sel ? { val: sel.value, req: sel.required, keep: [...sel.options].some(o => o.value === '' && o.selected && /Behåll övningen/.test(o.textContent)), disabled: save.disabled, opts: [...sel.options].map(o => o.textContent) } : null; });
    ok('återbud förväljer inte Behåll övningen när kraven inte går ihop', mv.review && (dlg && dlg.req && dlg.val === '' && !dlg.keep && dlg.disabled && dlg.opts.includes('Hoppa över blocket')), dlg);
    if (dlg) {
      await pg.selectOption('#attend-dialog select[data-attend-block]', '__hoppa'); await vanta();
      ok('efter valet Hoppa över blocket går det att spara', await pg.evaluate(() => !document.querySelector('#attend-dialog [type=submit]').disabled));
      await klick('#attend-dialog [type=submit]'); await vanta();
      ok('blocket är planerat att hoppas över', await pg.evaluate(id => !!SESS[id].blocks[0].skipPlan, mv.sid));
    }
    /* Ersättare efter syfte */
    const syfte = await pg.evaluate(() => {
      const mvx = BANK.find(x => /Målvakt och två mot tre/.test(x.name)); const du = BANK.find(x => /^Duell/.test(x.type) && mvx && x.phase === mvx.phase);
      if (!mvx || !du) return null; const c = { n: 9, gk: 0 }; const u = new Set();
      const a = attendanceAlternatives({ ex: bankToEx(mvx), kind: 'main' }, c, u).map(x => x.name); const b = attendanceAlternatives({ ex: bankToEx(du), kind: 'main' }, c, u).map(x => x.name);
      return { a, b, sa: [...blockSyfte(bankToEx(mvx))], sb: [...blockSyfte(bankToEx(du))] };
    });
    ok('en-mot-en-block och Målvakt och två mot tre får inte samma ersättare', !syfte || !syfte.a.length || !syfte.b.length || syfte.a.join('|') !== syfte.b.join('|'), syfte);
    await pg.evaluate(ids => { try { closeSess(); } catch (e) { } ids.forEach(i => delete SESS[i]); persistSess(); runGlom(); }, [sid, sid2, mv.sid]);
  }
};
