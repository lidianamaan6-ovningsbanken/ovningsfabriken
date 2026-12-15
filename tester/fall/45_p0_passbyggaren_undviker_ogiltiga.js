/* P0 från granskningen (punkt 4), kontrollen: passbyggaren ska aldrig ta med ett block som inte går att köra
 * för de spelare och målvakter som finns, även om övningsbanken innehåller övningar som inte passar. */
module.exports = {
  namn: 'Passbyggaren tar inte med övningar som inte går att köra',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(() => {
      const fokus = ['kontrapress', 'speluppbyggnad', 'avslut', 'försvara i låg zon', 'passningar', 'omställning'];
      const fel = [];
      let pass = 0, block = 0;
      for (let n = 6; n <= 24; n++) for (const gk of [0, 1, 2]) for (const q of fokus) {
        const p = newSess(q); p.players = n; p.gk = gk; p.blocks = localBuild(q, 75, n, null); kpEnsure(p);
        pass++;
        for (const b of p.blocks) {
          if (!b.ex) continue;
          block++;
          const S = kpSetup(b.ex, n, gk, p.goals ?? null);
          if (!S.ok || S.gkNeed > gk) fel.push(n + '/' + gk + ' ' + q + ': ' + b.ex.name + ' – ' + (S.why || S.gkNeed + ' mv'));
        }
      }
      return { pass, block, fel };
    });
    ok('inget block i ett byggt pass kräver fler spelare eller målvakter än som finns', r.fel.length === 0, r.fel.slice(0, 10));
    ok('kontrollen täckte många pass och block', r.pass > 300 && r.block > 1000, { pass: r.pass, block: r.block });
  },
};
