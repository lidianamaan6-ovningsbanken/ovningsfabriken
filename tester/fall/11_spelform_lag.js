/* JFA:s lag får övningar efter sin spelform: inga övningar för större spelformer, läroplan och PDF följer lagets spelform */
module.exports = {
  namn: 'Lagens spelform styr övningarna',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(() => {
      const res = {};
      for (const id of ['p2019', 'p2016u1', 'p2014a', 'f2014', 'p2011']) {
        const t = CLUB_TEAMS.find(x => x.id === id); if (!t) { res[id] = 'saknas'; continue; }
        applyTeam(t); ST.team = id; const p = teamProfile();
        const ok = BANK.filter(b => passOk(b) && profOk(b, p));
        res[id] = { sf: t.sf, lagSf: lagSf(), lp: lpProf(lpAge()).sf, antal: ok.length, stora: ok.filter(b => sfForStor(b, t.sf)).map(b => b.name).slice(0, 3) };
      }
      return { res, antalLag: CLUB_TEAMS.filter(t => t.club === JFA_NAME).length };
    });
    ok('JFA har 19 lag', r.antalLag === 19, r.antalLag);
    const want = { p2019: '7v7', p2016u1: '7v7', p2014a: '9v9', f2014: '11v11', p2011: '11v11' };
    for (const [id, sf] of Object.entries(want)) {
      const x = r.res[id];
      ok(id + ': spelform ' + sf + ' i lag, PDF och läroplan', x.sf === sf && x.lagSf === sf && x.lp === sf, x);
      ok(id + ': inga övningar för större spelform', x.stora.length === 0 && x.antal > 150, x);
    }
  }
};
