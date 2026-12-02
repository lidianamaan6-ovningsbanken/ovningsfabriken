/* Körbart pass: varje block räknas för exakt de spelare, målvakter och mål som finns.
 * Granskningens fall: 20 spelare varav 2 målvakter, kontrapress 75 min – inget block eller materiallista får kräva mer än så.
 * Acceptanstester: 12 utan mv, 16 med 1, 20 med 2, begränsat antal mål och 3 sena återbud. */
module.exports = {
  namn: 'Körbart pass: spelare, målvakter, grupper och mål stämmer',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(async () => {
      const t = CLUB_TEAMS.find(x => x.id === 'p2014a'); applyTeam(t); ST.team = 'p2014a';
      const kontroll = s => { const n = s.players, gk = sessionGoalkeepers(s, n); return s.blocks.map(b => ({ namn: b.ex.name, S: kpSetup(b.ex, n, gk, s.goals ?? null) })); };
      const fel = s => kontroll(s).filter(x => !x.S.ok || x.S.gkNeed > sessionGoalkeepers(s, s.players) || (s.goals != null && x.S.goalsNeed > s.goals)).map(x => x.namn + ': ' + (x.S.why || x.S.gkNeed + ' mv'));
      const out = {};
      /* 1. Granskningens fall */
      ST.n = 20; ST.gk = 2;
      const s = await buildSession('kontrapress efter bollförlust', { dur: 75 });
      out.granskning = { fel: fel(s), kitGk: sessKit(s).gk, block: s.blocks.length, sum: (document.querySelector('.kp-sum') || {}).innerText || '' };
      /* 2. 5 mot 2 med 18 spelare: aldrig grupper under 7 utan att anpassningen står */
      const b14 = bankToEx(bankById('b14'));
      out.b14 = [18, 16, 14, 20].map(n => kpSetup(b14, n, 0)).map(S => ({ text: S.text, rader: S.rader, sizes: S.sizes }));
      /* 3. Acceptans: 12/0, 16/1, 20/2 */
      out.acc = [];
      for (const [n, gk] of [[12, 0], [16, 1], [20, 2]]) {
        ST.n = n; ST.gk = gk;
        for (const q of ['kontrapress', 'speluppbyggnad', 'avslut', 'försvara i låg zon', 'passningar']) {
          const p = newSess(q); p.players = n; p.gk = gk; p.blocks = localBuild(q, 75, n, null); kpEnsure(p);
          out.acc.push({ n, gk, q, fel: fel(p), kitGk: sessKit(p).gk });
        }
      }
      /* 4. Begränsat antal mål */
      const m = newSess('mål'); m.players = 16; m.gk = 1; m.goals = 2; ST.n = 16; ST.gk = 1; m.blocks = localBuild('avslut', 75, 16, null); kpEnsure(m);
      out.mal = { fel: fel(m), kitMal: sessKit(m).goals };
      /* 5. Tre sena återbud: 20/2 → 17/2, och en målvakt till: 16/1 */
      ST.n = 20; ST.gk = 2; const a = newSess('återbud'); a.players = 20; a.gk = 2; a.blocks = localBuild('speluppbyggnad', 75, 20, null); kpEnsure(a); saveSess(a);
      applyAttendance(a, { n: 17, gk: 2 }, new Map()); const f17 = fel(a);
      applyAttendance(a, { n: 16, gk: 1 }, new Map()); out.aterbud = { f17, f16: fel(a), players: a.players, gk: a.gk };
      /* 6. Ett block som inte går: Rätta passet byter det */
      ST.n = 12; ST.gk = 0; const x = newSess('rätta'); x.players = 12; x.gk = 0; x.blocks = [mkBlock(bankToEx(bankById('b22')), 'game', 20)]; saveSess(x);
      return out;
    });
    ok('granskningens fall: 20 spelare med 2 mv ger ett pass där alla block går att köra', r.granskning.block >= 3 && !r.granskning.fel.length, r.granskning);
    ok('materiallistan kräver högst 2 målvakter', r.granskning.kitGk <= 2, r.granskning.kitGk);
    ok('passet visar 18 utespelare + 2 målvakter', /20 spelare idag: 18 utespelare \+ 2 målvakter/.test(r.granskning.sum), r.granskning.sum);
    ok('5 mot 2 med 18 spelare: 2 grupper om 9 där 2 byter in, med rotation', /2 grupper/.test(r.b14[0].text) && /5 mot 2 · 2 byter in/.test(r.b14[0].text) && r.b14[0].sizes.every(x => x >= 7) && r.b14[0].rader.some(t => /Rotation/.test(t)), r.b14[0]);
    ok('5 mot 2: mindre grupper än 7 bara som uttalad 4 mot 2', r.b14.every(S => S.sizes.every((x, i) => x >= 7 || (x === 6 && /4 mot 2/.test(S.text)))), r.b14);
    const accFel = r.acc.filter(a => a.fel.length || a.kitGk > a.gk);
    ok('12 utan mv, 16 med 1 och 20 med 2: inga block kräver mer än ni har', !accFel.length, accFel);
    ok('med 2 mål kräver inget block fler mål', !r.mal.fel.length && r.mal.kitMal <= 2, r.mal);
    ok('3 sena återbud (17 spelare) och en mv till (16/1): passet går fortfarande att köra', !r.aterbud.f17.length && !r.aterbud.f16.length && r.aterbud.players === 16 && r.aterbud.gk === 1, r.aterbud);
    /* I passvyn: ett block som kräver målvakter syns som omöjligt och knappen byter det */
    await pg.evaluate(() => { const x = sessList().find(s => s.name === 'rätta'); openSess(x.id); });
    await pg.waitForTimeout(400);
    const fore = await pg.locator('.kp-sum').innerText();
    ok('passvyn säger att blocket inte går att köra och varför', /inte att köra/.test(fore) && await pg.locator('.kp-nej').count() > 0, fore);
    await pg.locator('[data-a=kpRatta]').click(); await pg.waitForTimeout(400);
    const efter = await pg.locator('.kp-sum').innerText(); const byt = await pg.locator('.kp-byt').first().innerText().catch(() => '');
    ok('Byt till övningar som går att köra byter blocket och förklarar bytet', /Alla block är räknade/.test(efter) && /Bytt från .+: kräver 2 målvakter, ni har 0/.test(byt), [efter, byt]);
    await pg.evaluate(() => { closeSess(); sessList().filter(s => ['rätta', 'återbud', 'mål'].includes(s.name)).forEach(s => { delete SESS[s.id]; }); persistSess(); ST.n = 14; ST.gk = 1; persist(); });
  }
};
