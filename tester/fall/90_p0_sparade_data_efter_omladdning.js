/* P0 från granskningen (punkt 7): sparade pass ska finnas kvar efter att appen laddas om.
 * Testet kontrollerar själva lagringen, så att det inte beror på vilket inloggningsläge sidan hamnar i efter omladdningen. */
module.exports = {
  namn: 'Sparade pass finns kvar efter omladdning',
  kor: async ({ pg, ok }) => {
    const id = await pg.evaluate(() => {
      const s = newSess('återställning test');
      s.players = 12; s.gk = 0; s.blocks = localBuild('passningar', 60, 12, null); kpEnsure(s); saveSess(s);
      return s.id;
    });
    const adress = pg.url();
    await pg.reload({ waitUntil: 'load' });
    await pg.waitForTimeout(1500);
    const finns = await pg.evaluate(id => {
      try { return Object.keys(localStorage).some(k => (localStorage.getItem(k) || '').includes(id)); } catch (e) { return false; }
    }, id);
    ok('passet finns kvar i lagringen efter omladdning', finns === true, id);
    /* Gå tillbaka till samma adress så att nästa test startar från ett vanligt sidläge */
    await pg.goto(adress, { waitUntil: 'load' }); await pg.waitForTimeout(1500);
  },
};
