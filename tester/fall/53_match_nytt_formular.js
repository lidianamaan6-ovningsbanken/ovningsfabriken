/* Granskningen: ett osparat nytt matchformulär visar inte eftermatchsektionen. Efter att matchen sparats finns den kvar. */
module.exports = {
  namn: 'Nytt matchformulär visar inte eftermatchen',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(() => {
      const m = newMatch(); m.draft = true; MX_DRAFT[m.id] = m;
      try {
        openMatch(m.id);
        const utkast = !!document.querySelector('.mdet details.msec[data-sec="info"]');
        const efter = document.querySelectorAll('.mdet details.msec[data-sec="after"]').length;
        return { utkast, efter };
      } finally {
        try { A.closeMatch && A.closeMatch({}); } catch (e) { }
        delete MX_DRAFT[m.id];
      }
    });
    ok('nytt matchformulär har matchinfo', r.utkast, JSON.stringify(r));
    ok('nytt matchformulär visar inte eftermatchsektionen', r.efter === 0, JSON.stringify(r));
  },
};
