/* Granskningen: felaktig synk ska synas för tränaren, aktiv licens ska vara tydlig, och övningsbankens rubriktext
 * ska döljas på telefon så att sökning och resultat kommer först. */
module.exports = {
  namn: 'Synkfel syns på Idag, licensstatus syns i Verktyg, bankens rubriktext döljs på telefon',
  kor: async ({ pg, ok, mobil }) => {
    const r = await pg.evaluate(() => {
      const gammal = SYNC;
      SYNC = { state: 'err', msg: 'test' };
      const idag = workspaceToday();
      SYNC = { state: 'ok', msg: '' };
      const utan = workspaceToday();
      SYNC = gammal;
      return { med: idag.includes('Det gick inte att spara i molnet'), utan: utan.includes('Det gick inte att spara i molnet') };
    });
    ok('synkfel visas som varning på Idag', r.med === true, r);
    ok('ingen varning när synken är ok', r.utan === false, r);
    const lic = await pg.evaluate(() => {
      const gammal = window.OF_ACCESS;
      window.OF_ACCESS = { clubs: [{ kind: 'solo', active: true, valid_until: '2027-01-08', own_teams: [] }] };
      const t = licensRad();
      window.OF_ACCESS = gammal;
      return t;
    });
    ok('licensraden visar egen licens och giltighet', /Egen licens/.test(lic) && /aktiv till 2027-01-08/.test(lic), lic);
    if (mobil) {
      const dold = await pg.evaluate(() => { const e = document.querySelector('.of-bank > .of-page-heading p'); return !e || getComputedStyle(e).display === 'none'; });
      ok('bankens rubriktext är dold på telefon', dold === true);
    }
  },
};
