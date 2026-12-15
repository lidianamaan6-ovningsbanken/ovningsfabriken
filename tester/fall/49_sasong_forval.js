/* Granskningen: säsongsplaneringen ska starta med lagets förval (spelare, målvakter, längd) som snabbpasset gör,
 * och användarens egna val i säsongen ska alltid vinna över förvalet. */
module.exports = {
  namn: 'Säsongsplaneringen utgår från lagets förval',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(() => {
      const sparad = ST.seDays;
      try {
        ST.seDays = undefined;
        const t = clubTeam();
        const d = t ? (supOf(t) || {}) : {};
        const o = seOpt();
        const forvN = d.n || ST.n || 0;
        ST.seDays = { n: 7, min: 45 };
        const egen = seOpt();
        return { forvN, n: o.n, min: o.min, forvMin: d.durDef || ST.passDur || 60, egenN: egen.n, egenMin: egen.min };
      } finally { ST.seDays = sparad; }
    });
    ok('säsongens antal spelare följer lagets förval', r.n === r.forvN, JSON.stringify(r));
    ok('säsongens längd följer lagets förval', r.min === r.forvMin, JSON.stringify(r));
    ok('användarens eget antal spelare i säsongen går före förvalet', r.egenN === 7, JSON.stringify(r));
    ok('användarens egen längd i säsongen går före förvalet', r.egenMin === 45, JSON.stringify(r));
  },
};
