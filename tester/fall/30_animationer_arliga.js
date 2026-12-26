/* Olika övningar får inte visa samma animation; press, djupled och återerövring visar det de tränar */
module.exports = {
  namn: 'Animationer: inga mallkopior, rätt animation i passet',
  kor: async ({ pg, ok }) => {
    await pg.evaluate(() => { sessList().forEach(s => { delete SESS[s.id]; }); ST.n = 12; ST.gk = 1; ST.bankQ = ''; ST.bankCat = 'all'; ST.workspaceBankFit = false; ST.bankMiljo = 'alla'; ST.view = 'bank'; persist(); render(); });
    await pg.waitForTimeout(400);
    const r = await pg.evaluate(() => {
      const sig = {}; let dubbel = [];
      BANK.forEach(b => { const an = getAnim(bankToEx(b)); if (!an) return; const s = anSig(an); if (sig[s]) dubbel.push(sig[s] + '=' + b.id); else sig[s] = b.id; });
      const t = id => ANIMS[id].frames.map(f => f.c).join(' / ');
      return { dubbel: dubbel.slice(0, 5), n: dubbel.length, press: t('sd31'), djup: t('sd23'), ater: t('sd32'), olika: new Set(['sd31', 'sd23', 'sd32', 'sd16'].map(id => anSig(getAnim(bankToEx(bankById(id)))))).size, sd16: !getAnim(bankToEx(bankById('sd16'))) };
    });
    ok('inga två övningar i banken visar samma animation', r.n === 0, r.dubbel);
    ok('press visar vem som pressar och när', /O1 startar pressen när bollen rullar/.test(r.press) && /nu är det X1 som pressar/.test(r.press), r.press);
    ok('djupledsspel visar löpningen och passningen bakom linjen', /Löparen startar/.test(r.djup) && /Passningen bakom backlinjen/.test(r.djup) && /bakom linjen/.test(r.djup), r.djup);
    ok('direkt återerövring visar bollförlusten och reaktionen', /Bollförlust/.test(r.ater) && /Reaktionen direkt/.test(r.ater), r.ater);
    ok('Kontring 1 mot 1 (som delade animation med pressen) visar ingen mallanimation', r.sd16 && r.olika === 4, r);
    /* Kortet och detaljvyn säger ärligt att animation saknas */
    const utan = await pg.evaluate(() => { const b = BANK.find(x => !OF_EXERCISE_FILM_IDS.has(x.id) && !getAnim(bankToEx(x))); return b ? { id: b.id, name: b.name } : null; });
    ok('finns en övning utan film och animation', !!utan, utan);
    await pg.evaluate((n) => { ST.bankQ = n; render(); }, utan ? utan.name : ''); await pg.waitForTimeout(400);
    const kort = await pg.locator('.of-exercise').first().innerText();
    const textomslag = await pg.locator('.of-exercise').first().evaluate(e => !!e.querySelector('.bd-text-cover') && !!e.querySelector('.bd-tag-text'));
    ok('kort utan animation: märkt ”Textinstruktion” med textomslag, ingen animation', /Textinstruktion/.test(kort) && !/Animation/.test(kort) && textomslag, kort.slice(0, 200));
    await pg.evaluate((id) => openDet('bank-' + id), utan ? utan.id : ''); await pg.waitForTimeout(400);
    ok('detaljvyn säger Textinstruktion, ingen animation ännu', /Ingen animation ännu/.test(await pg.locator('#detail-root').innerText()));
    await pg.evaluate(() => closeDet()); await pg.waitForTimeout(400);
    /* Rätt animation följer med i passet – både nya och gamla pass */
    const p = await pg.evaluate(() => {
      const ex = bankToEx(bankById('sd31')); PI_ADD = { id: ex.id, kind: 'main', min: 15, armed: null }; piLaggTill('');
      const s = sessList()[0]; const blk = s.blocks.find(b => b.ex.basedOn === 'sd31');
      const ny = anSig(getAnim(blk.ex)) === anSig(ANIMS.sd31);
      /* ett gammalt pass med den gamla mallkopian */
      const gam = snapEx(bankToEx(bankById('sd32'))); gam.anim = JSON.parse(JSON.stringify(AN_GAMLA_OBJ.sd32));
      const s2 = newSess(); s2.blocks.push(mkBlock(gam, 'main', 15)); saveSess(s2); render();
      const g2 = SESS[s2.id].blocks[0].ex;
      return { ny, gammal: anSig(getAnim(g2)) === anSig(ANIMS.sd32), sid: s.id };
    });
    ok('nytt pass: blocket visar den nya pressanimationen', p.ny);
    ok('gammalt pass med mallkopian visar nu samma som banken', p.gammal);
    await pg.evaluate(sid => openSess(sid), p.sid); await pg.waitForTimeout(500);
    const pass = await pg.evaluate(() => { const ex = curSess().blocks[0].ex; return animBlock(ex, 'tp', { story: true, noStatus: true }); });
    ok('passets animation har pressens steg', /O1 startar pressen när bollen rullar/.test(pass));
    await pg.evaluate(() => closeSess()); await pg.waitForTimeout(500);
  },
};
