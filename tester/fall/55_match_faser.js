/* Granskningen: matchen i tre lägen. Före match visar planeringen, under match visar matchdagen, efter match visar utvärderingen. */
module.exports = {
  namn: 'Matchen visas i tre lägen: före, under och efter',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(() => {
      const m = newMatch(); m.draft = true; MX_DRAFT[m.id] = m;
      const syn = sel => { const e = document.querySelector('.mdet ' + sel); return e ? getComputedStyle(e).display : 'saknas'; };
      try {
        openMatch(m.id);
        const fore = { fas: document.querySelector('.mdet').dataset.phase, info: syn('details.msec[data-sec="info"]'), live: syn('.live-go') };
        A.mPhase({ dataset: { v: 'under' } });
        const under = { fas: document.querySelector('.mdet').dataset.phase, info: syn('details.msec[data-sec="info"]'), live: syn('.live-go') };
        A.mPhase({ dataset: { v: 'efter' } });
        const efter = { fas: document.querySelector('.mdet').dataset.phase, info: syn('details.msec[data-sec="info"]'), live: syn('.live-go') };
        return { fore, under, efter, valknappar: document.querySelectorAll('.mdet .match-fas button').length };
      } finally { try { A.closeMatch && A.closeMatch({}); } catch (e) { } delete MX_DRAFT[m.id]; }
    });
    ok('före match: planeringen syns', r.fore.fas === 'fore' && r.fore.info !== 'none', JSON.stringify(r));
    ok('under match: planeringen döljs', r.under.fas === 'under' && r.under.info === 'none', JSON.stringify(r));
    ok('efter match: planeringen döljs', r.efter.fas === 'efter' && r.efter.info === 'none', JSON.stringify(r));
    ok('tre val finns överst i matchen', r.valknappar === 3, JSON.stringify(r));
  },
};
