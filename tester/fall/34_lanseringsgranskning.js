/* Lanseringsgranskningen: rent lagläge för egen licens och inga gröna löften som inte stämmer */
module.exports = {
  namn: 'Lansering: lagläge utan lag, strikt filter och ärliga anpassningar',
  kor: async ({ pg, ok }) => {
    const spar = await pg.evaluate(() => { window.__llSpar = { acc: window.OF_ACCESS, prof: window.OF_PROFILE, team: ST.team, fit: ST.workspaceBankFit, insp: ST.bankInsp, n: ST.n, gk: ST.gk }; return true; });
    /* 1. Egen licens utan lag, men ett gammalt klubblag ligger kvar */
    const r1 = await pg.evaluate(() => {
      const solo = { id: 's1', name: 'Egen licens · Test', kind: 'solo', catalog: 'solo:s1', role: 'owner', teams: [], own_teams: [], active: true };
      window.OF_ACCESS = { admin: false, clubs: [solo] }; window.OF_PROFILE = { name: '', club: solo };
      ST.team = CLUB_TEAMS.find(t => t.club === 'Järfälla FA')?.id || CLUB_TEAMS[0].id; ST.view = 'today'; render();
      const idag = document.body.innerText;
      ST.view = 'saved'; ST.savedSub = 'club'; render();
      return { team: ST.team, tp: teamProfile(), inget: /Inget lag valt/.test(idag), bjud: /Bjud in kollega/.test(idag) || !!document.querySelector('[data-a=coachInvite]'), klubbFlik: !!document.querySelector('[data-a=savedSub][data-v=club]'), sub: ST.savedSub };
    });
    ok('det gamla klubblaget försvinner', r1.team === '' && !r1.tp, r1);
    ok('Idag säger Inget lag valt', r1.inget);
    ok('ingen Bjud in kollega för egen licens', !r1.bjud);
    ok('ingen flik Klubbens delade för egen licens', !r1.klubbFlik && r1.sub === 'fav', r1);
    await pg.evaluate(() => { const s = window.__llSpar; window.OF_ACCESS = s.acc; window.OF_PROFILE = s.prof; ST.team = s.team; render(); });
    /* 2. Anpassningar som tar bort övningens poäng */
    const r2 = await pg.evaluate(() => { const a = passarIdag(bankById('sd32'), 12, 0); const d = passarIdag(bankById('svb29370'), 16, 0); const j = passarIdag(bankById('svb122274'), 12, 0); return { a: [a.status, a.why], d: [d.status, d.why], j: [j.status, j.why], namn: [bankById('svb29370').name, bankById('svb122274').name] }; });
    ok('4 mot 2 som blir 4 mot 6 räknas inte som körbar', r2.a[0] === 'inte' && /överläget/.test(r2.a[1]), r2.a);
    ok('3 mot 1-kvadraten som blir 4 mot 4 räknas inte som körbar', r2.d[0] === 'inte', r2.d);
    ok('jokerövningen utan jokrar räknas inte som körbar', r2.j[0] === 'inte' && /jokrarna/.test(r2.j[1]), r2.j);
    ok('de två Dubbelkvadrat har olika namn', r2.namn[0] !== r2.namn[1] && !r2.namn.includes('Dubbelkvadrat'), r2.namn);
    /* 3. Strikt filter: bara granskade som går att köra; ogranskade inte gröna */
    const r3 = await pg.evaluate(() => {
      ST.n = 12; ST.gk = 0; ST.bankQ = 'Dubbelkvadrat'; ST.workspaceBankFit = true; ST.bankInsp = false; ST.bankCat = 'all'; ST.view = 'bank'; persist(); render();
      const kort = [...document.querySelectorAll('.of-exercise')].map(e => e.innerText);
      const grontOgr = BANK.filter(b => !kvKontrollerad(b)).slice(0, 400).some(b => /pi-direkt|pi-anpassning/.test(piBadge(passarIdag(b))) && passarIdag(b).status !== 'inte');
      ST.bankInsp = true; persist(); render(); const insp = document.querySelectorAll('.of-exercise').length; const tog = !!document.querySelector('[data-bank-field=insp]');
      return { kort: kort.length, passar: kort.some(t => /Passar direkt/.test(t)), grontOgr, insp, tog };
    });
    ok('strikt filter visar inga ogranskade träffar', r3.kort === 0 || !r3.passar, r3);
    ok('ogranskade övningar får aldrig grön märkning', !r3.grontOgr);
    ok('inspiration ligger bakom ett eget val', r3.tog && r3.insp >= r3.kort, r3);
    /* 4. Idag: 13+ står aldrig som "passar" ett U12-lag */
    const r4 = await pg.evaluate(() => { const t = CLUB_TEAMS.find(x => x.u && x.u <= 12); if (!t) return null; applyTeam(t); ST.view = 'today'; render(); const txt = (document.querySelector('.of-tip-body') || {}).innerText || ''; const m = txt.match(/(\d+)\+/); return { u: t.u, txt, ok: !(/passar/.test(txt) && m && +m[1] > t.u) }; });
    ok('dagens övning säger inte passar när åldern inte passar', !r4 || r4.ok, r4);
    await pg.evaluate(() => { const s = window.__llSpar; ST.team = s.team; ST.workspaceBankFit = s.fit; ST.bankInsp = s.insp; ST.n = s.n; ST.gk = s.gk; ST.bankQ = ''; persist(); render(); });
  },
};
