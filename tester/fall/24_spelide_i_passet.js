/* Passet visar vad som styr det: veckan, lärandemålet och lagets spelidé – och tränaren väljer vid krock */
module.exports = {
  namn: 'Spelidén syns i passet och tränaren väljer vad som styr',
  kor: async ({ pg, ok }) => {
    const id = await pg.evaluate(() => {
      sessList().forEach(s => { delete SESS[s.id]; });
      ST.idea = { principles: [{ stage: 'Speluppbyggnad', text: 'Vi bygger alltid upp kort från målvakten' }], terms: [] };
      const bu = BANK.find(b => b.stage === 'Speluppbyggnad' && blockFit(b, 'main'));
      const fo = BANK.find(b => b.stage === 'Förhindra och rädda avslut' && blockFit(b, 'game'));
      const s = newSess('Testpass'); s.date = todayStr(); s.players = 14; s.week = 50; s.focus = 'Speluppbyggnad · vecka 1';
      s.lp = { age: 12, fard: 'passa', spel: 'spelbarhet', stage: 'Speluppbyggnad' }; s.coach = 'Rättvänd mottagning i rörelse';
      s.blocks = [mkBlock(bankToEx(bu), 'main', 20), mkBlock(bankToEx(fo), 'game', 20)];
      saveSess(s); persist(); ST.view = 'plan'; ST.planSub = 'pass'; render(); openSess(s.id); return s.id;
    });
    await pg.waitForTimeout(500);
    const box = await pg.locator('.styr').first().innerText().catch(() => '');
    ok('passet säger att fokus kommer från vecka 50', /Fokus kommer från vecka 50/.test(box), box);
    ok('passet säger att coachpunkten kommer från läroplanens lärandemål', /läroplanens lärandemål/.test(box), box);
    ok('lagets princip syns i passet', /Vi bygger alltid upp kort/.test(box), box);
    const rader = await pg.locator('.ide-rad').allInnerTexts();
    ok('huvuddelen visar lagets princip', /Lagets princip: Vi bygger alltid upp kort/.test(rader[0] || ''), rader);
    ok('blocket utan princip säger att ingen princip gäller', rader.some(t => /Ingen av lagets principer gäller förhindra och rädda avslut/.test(t)), rader);
    ok('vid krock får tränaren välja', await pg.locator('[data-a=styrVal]').count() === 2);
    await pg.locator('[data-a=styrVal][data-v=ide]').first().click(); await pg.waitForTimeout(400);
    const r1 = await pg.evaluate(id => ({ c: SESS[id].coach, k: SESS[id].coachKalla }), id);
    const box2 = await pg.locator('.styr').first().innerText().catch(() => '');
    ok('Lagets princip blir dagens coachpunkt och källan syns', r1.c === 'Vi bygger alltid upp kort från målvakten' && /från lagets spelidé \(Princip 1\)/.test(box2), { r1, box2 });
    await pg.locator('[data-a=styrVal][data-v=lp]').first().click(); await pg.waitForTimeout(400);
    const r2 = await pg.evaluate(id => SESS[id].coach, id);
    ok('Veckans mål går att välja tillbaka', r2 === 'Rättvänd mottagning i rörelse', r2);
    await pg.evaluate(() => { try { closeSess(); } catch (e) { } });
    await pg.waitForTimeout(400);
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); persistSess(); ST.idea = { principles: [], terms: [] }; persist(); ST.view = 'today'; render(); });
  }
};
