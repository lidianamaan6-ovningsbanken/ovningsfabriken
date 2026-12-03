/* Övningsbanken: granskningens verifierade fel som automatiska tester */
module.exports = {
  namn: 'Övningsbanken: Passar idag, sökning, ärliga knappar och spelarläget',
  kor: async ({ pg, ok }) => {
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); ST.n = 12; ST.gk = 0; ST.bankQ = ''; ST.bankCat = 'all'; ST.workspaceBankFit = true; ST.view = 'bank'; persist(); render(); });
    await pg.waitForTimeout(400);
    /* 1. Passar 12 får aldrig visa en omöjlig uppställning */
    const r = await pg.evaluate(() => {
      const alla = BANK.map(b => [b, passarIdag(b, 12, 0)]);
      const fel = alla.filter(([b, x]) => x.status !== 'inte' && ['fast', 'grupp', 'spel'].includes(x.S.mode) && (x.S.grupper || []).some(g => g.st && g.st.a + g.st.b + (g.st.j || 0) + (g.st.byt || 0) !== g.s)).map(([b]) => b.id);
      const k = passarIdag(bankById('b14'), 12, 0);
      return { fel: fel.slice(0, 5), k: { status: k.status, grupper: k.grupper, bas: k.bas, yta: k.yta } };
    });
    ok('ingen övning som passar har grupper där antalet spelare inte går ihop', r.fel.length === 0, r.fel);
    ok('Kontrapress efter bollförlust med 12: Passar med anpassning, 2 × 4 mot 2 (grundövningen 5 mot 2)', r.k.status === 'anpassning' && r.k.grupper === '2 × 4 mot 2' && r.k.bas === '5 mot 2' && r.k.yta === '2 ytor på 8 × 8 m', r.k);
    await pg.evaluate(() => { ST.bankQ = 'kontrapress efter'; render(); }); await pg.waitForTimeout(300);
    const kort = await pg.locator('.of-exercise').first().innerText();
    ok('kortet säger samma sak: Passar med anpassning · 12 spelare · 2 × 4 mot 2 · 2 ytor på 8 × 8 m · 0 målvakter', /Passar med anpassning/.test(kort) && /12 spelare · 2 × 4 mot 2 · 2 ytor på 8 × 8 m · 0 målvakter/.test(kort) && /Grundövningen: 5 mot 2/.test(kort), kort);
    /* Lägg i pass: tid syns och går att ändra, man stannar kvar i banken, samma uppställning sparas */
    await pg.locator('.of-exercise [data-a=addTo]').first().click(); await pg.waitForTimeout(300);
    const dlg = await pg.locator('.pi-add').innerText();
    ok('Lägg i pass visar block och föreslagen tid', /föreslagen tid 20 min/.test(dlg) && /2 × 4 mot 2/.test(dlg), dlg.slice(0, 300));
    await pg.locator('[data-a=piMin][data-v="-5"]').click(); await pg.waitForTimeout(150);
    await pg.locator('[data-a=piTill][data-id=""]').click(); await pg.waitForTimeout(300);
    const efter = await pg.evaluate(() => { const s = sessList()[0]; const b = s && s.blocks[0]; return { view: ST.view, toast: $('#toast-root').innerText, min: b && b.min, uppst: b && b.uppst && b.uppst.text, n: s && s.blocks.length }; });
    ok('övningen läggs in med vald tid (15 min) och tränaren stannar i banken', efter.view === 'bank' && efter.min === 15 && /Tillagd som huvuddel, 15 min/.test(efter.toast), efter);
    ok('samma uppställning följer med in i passet', efter.uppst === '2 × 4 mot 2', efter);
    await pg.evaluate(() => { const s = sessList()[0]; A.addTo({ dataset: { id: 'bank-b14' } }); }); await pg.waitForTimeout(200);
    const sid = await pg.evaluate(() => sessList()[0].id);
    await pg.locator('[data-a=piTill][data-id="' + sid + '"]').click(); await pg.waitForTimeout(200);
    const dub = await pg.evaluate(sid => ({ n: SESS[sid].blocks.length, txt: ($('#m2-root .pi-dub') || {}).innerText }), sid);
    ok('samma övning en gång till kräver ett extra tryck', dub.n === 1 && /Tryck igen/.test(dub.txt || ''), dub);
    await pg.evaluate(() => closeM2());
    await pg.evaluate(sid => { openSess(sid); }, sid); await pg.waitForTimeout(400);
    const pass = await pg.evaluate(() => document.querySelector('.pi-pass') ? document.querySelector('.pi-pass').innerText : '');
    ok('passet visar uppställningen från banken', /2 × 4 mot 2/.test(pass) && /grundövningen 5 mot 2/.test(pass), pass);
    await pg.evaluate(() => { try { closeSess(); } catch (e) { } }); await pg.waitForTimeout(500);
    /* 2. Sökning */
    const sok = await pg.evaluate(() => { ST.workspaceBankFit = false; const f = q => searchBank(q, BANK, 5).map(b => b.name); const a = searchBank('återerövring', BANK, 999).length, b = searchBank('atererovring', BANK, 999).length; return { kn: f('knäkontroll')[0], kn2: f('knakontroll')[0], a, b }; });
    ok('”knäkontroll” ger Knäkontroll först', /^Knäkontroll/.test(sok.kn) && /^Knäkontroll/.test(sok.kn2), sok);
    ok('”återerövring” och ”atererovring” ger samma antal träffar', sok.a > 10 && sok.a === sok.b, sok);
    /* 3. Kort per typ, spelarläget, delning, relaterade */
    await pg.evaluate(() => { openDet('bank-kk1'); }); await pg.waitForTimeout(500);
    const kk = await pg.evaluate(() => [...document.querySelectorAll('#detail-root .det-sec h3')].map(x => x.textContent));
    ok('uppvärmningskortet visar inte Regler och poäng eller coachning per roll', !kk.includes('Regler och poäng') && !kk.includes('Coachning per roll') && kk.includes('Ordning och tid'), kk);
    ok('Dela med laget visas inte när delning inte går', await pg.locator('#detail-root [data-a=teamShareEx]').count() === 0);
    await pg.locator('#detail-root [data-a=show]').first().click(); await pg.waitForTimeout(400);
    const fok = await pg.evaluate(() => ({ i: document.getElementById('board-root').contains(document.activeElement), inert: document.getElementById('detail-root').hasAttribute('inert') }));
    ok('spelarläget tar fokus och låser vyn bakom', fok.i && fok.inert, fok);
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(300);
    const esc1 = await pg.evaluate(() => ({ board: !!document.getElementById('board-root').firstElementChild, det: !!DET, fokus: document.activeElement && document.activeElement.dataset.a }));
    ok('Escape stänger bara spelarläget och lämnar fokus på övningen', !esc1.board && esc1.det && esc1.fokus === 'show', esc1);
    await pg.evaluate(() => { A.similar({ dataset: { id: 'bank-kk1' } }); }); await pg.waitForTimeout(300);
    const rel = await pg.locator('#m2-root').innerText();
    ok('Relaterade delas upp i Kan ersätta och Kompletterar', /Relaterade övningar/.test(rel) && /Kan ersätta övningen/.test(rel) && /Kompletterar övningen/.test(rel) && !/Samma syfte/.test(rel), rel.slice(0, 200));
    await pg.evaluate(() => { closeM2(); closeDet(); }); await pg.waitForTimeout(300);
    const txt = await pg.evaluate(() => asText(findEx('bank-b14')));
    ok('kopierad text har dagens uppställning och var den kommer ifrån', /2 × 4 mot 2/.test(txt) && /ovningsfabriken\.se/.test(txt));
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); persistSess(); ST.workspaceBankFit = false; ST.bankQ = ''; persist(); ST.view = 'today'; render(); });
  }
};
