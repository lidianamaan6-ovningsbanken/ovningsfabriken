/* P0 från granskningen: lagets namn, kategori, födelseår och ålder ska hänga ihop, och ”Synkat” får inte
 * visas när en oberoende läsning lyckas medan passynken har fel. */
module.exports = {
  namn: 'Lagets uppgifter hänger ihop och synkstatus är ärlig',
  kor: async ({ pg, ok }) => {
    const v = await pg.evaluate(() => ({
      jfa: lagVarningar({ name: 'JFA14', g: 'Pojkar', u: 20 }),
      rent: lagVarningar({ id: 'p2014a', name: 'U12 – P2014A', g: 'Pojkar', y: 2014, u: 12, sf: '9v9' }),
    }));
    ok('JFA14 med åldern 20 år ger varningar', v.jfa.length >= 2, v.jfa);
    ok('U12 med födelseår 2014 ger inga varningar', v.rent.length === 0, v.rent);
    const s = await pg.evaluate(() => { SYNC = { state: 'err', msg: 'Ingen kontakt' }; syncOk(); return SYNC.state; });
    ok('en lyckad oberoende läsning ändrar inte ett synkfel', s === 'err', s);
    await pg.evaluate(() => { SYNC = { state: 'wait', msg: '' }; });
    /* Varningen ska också synas i lagväljaren på Idag, inte bara i startytan för skapa pass */
    const k = await pg.evaluate(() => ({
      jfa: workspaceTeamChoice({ id: 'jfa14t', name: 'JFA14', g: 'Pojkar', u: 20, club: 'Test', sf: '9v9' }, false),
      rent: workspaceTeamChoice({ id: 'u12t', name: 'U12 – P2014A', g: 'Pojkar', y: 2014, u: 12, club: 'Test', sf: '9v9' }, false),
    }));
    ok('lagväljaren visar varningen för JFA14', k.jfa.includes('kl-varn'), k.jfa.slice(0, 80));
    ok('lagväljaren visar ingen varning för U12 2014', !k.rent.includes('kl-varn'), k.rent.slice(0, 80));
  },
};
