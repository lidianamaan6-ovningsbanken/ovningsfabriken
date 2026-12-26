/* Övningsbanken: kvalitetsgränsen, snabbval och ”Tre bra val som skiljer sig åt” */
module.exports = {
  namn: 'Övningsbanken: kvalitetsgräns, snabbval och tre bra val',
  kor: async ({ pg, ok }) => {
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); ST.n = 12; ST.gk = 1; ST.bankQ = ''; ST.bankCat = 'all'; ST.workspaceBankFit = false; ST.bankMiljo = 'ute'; ST.view = 'bank'; persist(); render(); });
    await pg.waitForTimeout(400);
    /* 1. Kvalitetsgränsen */
    const GEN = await pg.evaluate(() => { const b = BANK.find(x => !kvKoll(x).ok); return b ? b.id : ''; });
    ok('finns en övning som inte klarar kvalitetskontrollen', !!GEN, GEN);
    const k = await pg.evaluate((gen) => {
      const gran = Object.keys(KV_GRANSKADE);
      return {
        granskadeOk: gran.filter(id => !bankById(id) || !kvKoll(bankById(id)).ok),
        generisk: kvKoll(bankById(gen)).fel.join(' | '),
        fys: BANK.filter(b => /h[öo]ftlyft|handpromenad/i.test((b.points || []).join(' '))).every(b => !kvKoll(b).ok),
        autoBara: BANK.filter(b => passOk(b)).every(b => kvKoll(b).ok),
        b14: kvKontrollerad(bankById('b14')), w46: kvKontrollerad(bankById('w46')),
      };
    }, GEN);
    ok('alla granskade övningar klarar också den automatiska kontrollen', k.granskadeOk.length === 0, k.granskadeOk);
    ok('övning som inte klarar kontrollen får minst ett skäl', k.generisk.length > 0, k.generisk);
    ok('coachpunkter med fysövningar stoppas', k.fys);
    ok('passbyggaren väljer bara övningar som klarar kontrollen', k.autoBara);
    ok('b14 är kontrollerad, w46 (blir 4 mot 7) är det inte', k.b14 && !k.w46, k);
    /* 2. Snabbval */
    await pg.locator('[data-a=svChip][data-v="Press"]').click(); await pg.waitForTimeout(400);
    const s1 = await pg.evaluate(() => ({ q: $('#of-bank-query').value, on: document.querySelector('[data-a=svChip][data-v="Press"]').getAttribute('aria-pressed'), val: [...document.querySelectorAll('.sv-val')].map(e => e.dataset.plats || 'saknas'), kv: document.querySelectorAll('.of-exercise .kv-ok').length, sw: document.documentElement.scrollWidth <= innerWidth }));
    ok('snabbvalet Press fyller i sökningen och markeras', s1.q === 'Press' && s1.on === 'true', s1);
    ok('tre bra val: startövning, huvudövning och spel', s1.val.join() === 'warm,main,game', s1.val);
    ok('kontrollerade kort är märkta i träfflistan', s1.kv > 0, s1.kv);
    ok('ingen sidledsscroll', s1.sw);
    const tre = await pg.locator('.sv-tre').innerText();
    ok('varje val säger varför: grupper, yta och utrustning', (tre.match(/Grupper:/g) || []).length === 3 && (tre.match(/Yta:/g) || []).length === 3 && (tre.match(/Utrustning:/g) || []).length === 3, tre.slice(0, 400));
    const unika = await pg.evaluate(() => { const ids = [...document.querySelectorAll('.sv-val h3 [data-id]')].map(e => e.dataset.id); return { ids, unika: new Set(ids).size === ids.length, alla: ids.every(id => kvKontrollerad(bankById(id.replace(/^bank-/, ''))) && passarIdag(bankById(id.replace(/^bank-/, ''))).status !== 'inte' && !piFutsal(bankById(id.replace(/^bank-/, '')))) }; });
    ok('tre olika övningar, alla kontrollerade, körbara idag och utan futsal', unika.unika && unika.alla, unika);
    /* Lägg i pass från ett val: blocket är förvalt */
    await pg.locator('.sv-val[data-plats=game] [data-a=addTo]').click(); await pg.waitForTimeout(300);
    const dlg = await pg.evaluate(() => PI_ADD && PI_ADD.kind);
    ok('Lägg i pass som spelform förväljer blocket Spel', dlg === 'game', dlg);
    await pg.evaluate(() => closeM2()); await pg.waitForTimeout(200);
    /* 3. Säger vad som saknas i stället för att fylla på */
    await pg.locator('[data-a=svChip][data-v="Knäkontroll"]').click(); await pg.waitForTimeout(400);
    const kk = await pg.locator('.sv-tre').innerText();
    ok('Knäkontroll: startövning, och huvudövning/spel säger att de saknas', /Knäkontroll – skadeförebyggande/.test(kk) && /ingen huvudövning/.test(kk) && /ingen spelövning/.test(kk), kk);
    const mv = await pg.evaluate(() => { ST.gk = 0; persist(); refreshWorkspaceBank(); ST.bankQ = 'Avslut'; refreshWorkspaceBank(); return [...document.querySelectorAll('.sv-val h3 [data-id]')].map(e => passarIdag(bankById(e.dataset.id.replace(/^bank-/, ''))).S.gkNeed || 0); });
    ok('utan målvakt föreslås inget som kräver målvakt', mv.every(x => x === 0), mv);
    /* Tryck igen tar bort snabbvalet */
    await pg.evaluate(() => { ST.gk = 1; ST.bankQ = 'Press'; refreshWorkspaceBank(); });
    await pg.locator('[data-a=svChip][data-v="Press"]').click(); await pg.waitForTimeout(300);
    ok('tryck igen tar bort valet', await pg.evaluate(() => ST.bankQ === '' && !document.querySelector('.sv-tre')));
    /* 4. Detaljvyn visar kvalitetskontrollen */
    await pg.evaluate((id) => openDet('bank-' + id), GEN); await pg.waitForTimeout(400);
    const d = await pg.locator('.kv-det').innerText();
    ok('detaljvyn: inspiration med skäl', /Inspiration/.test(d) && /Föreslås inte automatiskt/.test(d), d);
    await pg.evaluate(() => closeDet()); await pg.waitForTimeout(300);
    await pg.evaluate(() => openDet('bank-b14')); await pg.waitForTimeout(400);
    const d2 = await pg.locator('.kv-det').innerText();
    ok('detaljvyn: kontrollerad, bilden visar grundövningen', /Kontrollerad/.test(d2) && /grundövningen/.test(d2), d2);
    await pg.evaluate(() => closeDet());
  },
};
