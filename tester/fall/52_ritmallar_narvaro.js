/* Granskningen: färdiga mallar i ritverktyget, och ”Anpassa efter dagens närvaro” på planerade pass. */
module.exports = {
  namn: 'Ritmallar och anpassning efter dagens närvaro',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(() => {
      const d = drMallDraw('rondo');
      const bygg = localBuild('', 60, 13, null);
      return {
        antalSpelare: Object.keys(d.labels).length,
        harPositioner: Object.keys(d.frames[0].p).every(id => d.labels[id]),
        tomMall: Object.keys(drMallDraw('tom').labels).length,
        visasIRitfliken: drawTabHTML().includes('data-v="rondo"') && drawTabHTML().includes('data-v="omstallning"'),
        byggBlock: bygg.length,
        alltGarIForNio: (() => { const p = newSess('kontroll'); p.players = 13; p.gk = ST.gk; p.blocks = localBuild('', 60, 13, null); kpEnsure(p); return p.blocks.every(b => !b.ex || kpSetup(b.ex, 13, ST.gk, null).ok); })(),
        narvaroSynlig: typeof narvaroHTML === 'function' && typeof A.sessNarvaro === 'function',
      };
    });
    ok('rondo-mallen har fem spelare med positioner', r.antalSpelare === 5 && r.harPositioner, JSON.stringify(r));
    ok('tom mall har inga spelare', r.tomMall === 0);
    ok('mallarna visas i ritfliken', r.visasIRitfliken);
    ok('passbyggaren ger block för 13 spelare', r.byggBlock > 0, JSON.stringify(r));
    ok('alla block går att köra för 13 spelare', r.alltGarIForNio);
    ok('närvaroanpassningen finns', r.narvaroSynlig);
    const n = await pg.evaluate(() => {
      const s = newSess('Test närvaro'); s.date = addDays(todayStr(), 3); s.blocks = localBuild('', 60, 13, null); s.players = 13; saveSess(s);
      const datum = s.date, namn = s.name, id = s.id;
      document.body.insertAdjacentHTML('beforeend', '<input id="narvaro-' + id + '" value="9">');
      try {
        A.sessNarvaro({ dataset: { id } });
        const efter = SESS[id];
        return { antal: efter.players, datumBehalls: efter.date === datum, namnBehalls: efter.name === namn, block: efter.blocks.length, alltOk: efter.blocks.every(b => kpSetup(b.ex, 9, ST.gk, null).ok) };
      } finally { delete SESS[id]; persistSess(); document.getElementById('narvaro-' + id)?.remove(); }
    });
    ok('passet byggs om för 9 spelare', n.antal === 9 && n.block > 0, JSON.stringify(n));
    ok('datum och namn behålls vid anpassning', n.datumBehalls && n.namnBehalls);
    ok('alla block i det anpassade passet går att köra för 9 spelare', n.alltOk);
  },
};
