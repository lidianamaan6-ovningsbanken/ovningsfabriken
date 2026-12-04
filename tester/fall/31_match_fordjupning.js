/* Match → Fördjupning: godkännandetestet. 12 spelare, 0 målvakter, en svaghet bakom deras ytter och en fara vid första stolpen.
 * Passen ska gå att genomföra, båda observationerna ska synas i instruktionerna och inget pass får hänvisa till en matchplan som inte finns. */
module.exports = {
  namn: 'Match: Fördjupning – observationer, körbar träningsvecka och ärlig matchplan',
  kor: async ({ pg, ok }) => {
    const id = await pg.evaluate(() => {
      sessList().forEach(s => { delete SESS[s.id]; }); ST.n = 12; ST.gk = 0; ST.trainDays = [2, 4]; persist();
      const m = newMatch(); m.oppName = 'Sollentuna'; m.date = addDays(todayStr(), 9); m.sf = '11v11'; ensureTeam(m); MX.matches[m.id] = m; saveMx('matches', m, true);
      ST.view = 'match'; render(); openMatch(m.id); ST.mDeepOpen = true; return m.id;
    });
    await pg.waitForTimeout(400);
    const rub = await pg.locator('.mdet .det-bar-t').innerText();
    ok('rubriken säger vilken match', /^Mot Sollentuna · \S+ \d+ \S+$/.test(rub), rub);
    ok('inga stegnummer i matchvyn', await pg.evaluate(() => !document.querySelector('.mdet .msec-n')));
    await pg.evaluate(() => { document.querySelector('details.m-deep').open = true; document.querySelector('details[data-sec="motst"]').open = true; });
    ok('tom status: Inga observationer än', /Inga observationer än/.test(await pg.locator('details[data-sec="motst"] > summary').innerText()));
    /* Lägg till två observationer */
    for (const t of ['Deras ytter kliver vid bakåtpass och lämnar yta bakom sig', 'Nr 9 går på första stolpen vid hörnor']) {
      await pg.locator('.mdet [data-a=fdObsNy]').click({ timeout: 4000 }); await pg.waitForTimeout(150);
      await pg.locator('#fd-ny-txt').fill(t); await pg.locator('[data-a=fdObsSpara]').click(); await pg.waitForTimeout(250);
    }
    const o = await pg.evaluate(id => MX.matches[id].obs.map(o => ({ typ: o.typ, k: o.k, vill: o.vill, nar: o.nar })), id);
    ok('ytterobservationen tolkas som något vi kan utnyttja', o[0].typ === 'utnyttja' && /bakom/.test(o[0].vill), o[0]);
    ok('första stolpen tolkas som hörna vi måste stoppa', o[1].k === 'horn' && o[1].typ === 'stoppa' && /första stolpen/.test(o[1].vill) && /nr 9/.test(o[1].vill), o[1]);
    const sum = await pg.locator('details[data-sec="motst"] > summary').innerText();
    ok('översikten visar det som sparats', /2 observationer/.test(sum) && /Nr 9 går på första stolpen/.test(sum), sum);
    /* Går tillbaka och in igen: observationen finns kvar */
    await pg.evaluate(() => closeMatch()); await pg.waitForTimeout(400); await pg.evaluate(id => openMatch(id), id); await pg.waitForTimeout(300);
    ok('observationen finns kvar efter att man gått tillbaka', /Nr 9 går på första stolpen/.test(await pg.locator('details[data-sec="motst"] > summary').innerText()));
    /* AI finns inte här: sägs innan man trycker */
    const plan = await pg.evaluate(() => { const d = document.querySelector('details[data-sec="mplan"]'); d.open = true; return { harAI: fdAI(), ai: !!document.querySelector('.mdet [data-a=mkPlan]'), inputs: d.querySelectorAll('input[data-fdplan]').length, text: d.innerText }; });
    ok('matchplanen kan alltid skrivas för hand (3 punkter)', plan.inputs === 3, plan);
    ok(plan.harAI ? 'med AI visas AI-knappen' : 'utan AI visas ingen AI-knapp, och det står varför', plan.harAI ? plan.ai : !plan.ai && /AI-matchplan finns bara/.test(plan.text), plan);
    /* Förhandsvisa träningsveckan med 12 spelare och 0 MV */
    await pg.evaluate(() => { document.querySelector('details.m-deep').open = true; document.querySelector('details[data-sec="week"]').open = true; });
    await pg.locator('#fd-n').fill('12'); await pg.locator('#fd-gk').fill('0');
    const fore = await pg.evaluate(() => Object.keys(SESS).length);
    await pg.locator('[data-a=mkWeek]').click(); await pg.waitForTimeout(400);
    ok('förhandsvisningen sparar inget', await pg.evaluate(n => Object.keys(SESS).length === n, fore));
    const pv = await pg.locator('.fd-prev').innerText();
    ok('förhandsvisningen visar datum och dagar före match', /Förhandsvisning – inget är sparat/.test(pv) && /dagar? före match/.test(pv) && !/MD-\d/.test(pv), pv.slice(0, 300));
    const mvKonflikt = await pg.locator('.fd-varn').count();
    ok('hörnövningen som kräver målvakt visas som konflikt före sparning', mvKonflikt > 0 && /målvakt/.test(pv), pv);
    ok('Spara är spärrad tills konflikten är löst', await pg.locator('[data-a=fdSpara]').first().isDisabled());
    while (await pg.locator('[data-a=fdVal][data-v=ute]').count()) { await pg.locator('[data-a=fdVal][data-v=ute]').first().click(); await pg.waitForTimeout(200); }
    await pg.locator('[data-a=fdSpara]').first().click(); await pg.waitForTimeout(400);
    const R = await pg.evaluate(id => {
      const m = MX.matches[id]; const P = m.week.map(i => SESS[i]);
      return P.map(s => {
        const notes = s.blocks.map(b => b.note || '').join(' | ');
        const kp = s.blocks.map(b => { const S = kpSetup(b.ex, s.players, s.gk); return S && S.ok; });
        return { n: s.players, gk: s.gk, notes, kp, ogiltiga: kpOgiltiga(s).map(x => JSON.stringify(x).slice(0, 200)), txt: JSON.stringify(s) };
      });
    }, id);
    ok('passen är sparade med 12 spelare och 0 MV', R.length >= 2 && R.every(p => p.n === 12 && p.gk === 0), R.map(p => [p.n, p.gk]));
    ok('alla block går att genomföra', R.every(p => p.kp.every(Boolean) && !p.ogiltiga.length), R.map(p => [p.kp, p.ogiltiga]));
    const alla = R.map(p => p.notes).join(' ');
    ok('ytterobservationen syns i instruktionerna', /Vi såg: Deras ytter kliver/.test(alla) && /Vi vill: Hitta spelaren i ytan bakom/.test(alla), alla.slice(0, 600));
    ok('första stolpen syns i instruktionerna', /Vi såg: Nr 9 går på första stolpen/.test(alla) && /första stolpen innan bollen slås/.test(alla), alla.slice(0, 600));
    ok('inget pass hänvisar till en matchplan som inte finns', !R.some(p => /matchplan/i.test(p.txt)), R.filter(p => /matchplan/i.test(p.txt)).map(p => p.notes));
    ok('ingen formation som 12 spelare inte kan ställa upp', !R.some(p => /4-4-2|ställ gärna upp som/i.test(p.notes)));
    /* Manuell matchplan används i sista passet först när den finns */
    await pg.evaluate(id => { const m = MX.matches[id]; m.mplan = ['Spela bakom deras ytter', 'Egen spelare på första stolpen', '']; saveMx('matches', m, true); openMatch(id, true); }, id);
    await pg.waitForTimeout(200);
    ok('matchbriefen visar med boll, utan boll och fasta situationer', /Med boll[\s\S]*Utan boll[\s\S]*Fasta situationer/.test(await pg.locator('.fd-brief').innerText()));
    /* Raderat pass försvinner från matchen */
    await pg.evaluate(id => { const m = MX.matches[id]; SESS[m.week[0]] = { id: m.week[0], removed: true }; openMatch(id, true); }, id); await pg.waitForTimeout(200);
    ok('ett borttaget pass visas inte längre under matchen', await pg.evaluate(id => document.querySelectorAll('.mdet [data-a=openSessM]').length === MX.matches[id].week.length && MX.matches[id].week.every(i => !SESS[i].removed), id));
    /* Efter matchen: före matchen blir det bara utkast, och inga dubbletter */
    const ef = await pg.evaluate(id => { const m = MX.matches[id]; const h = afterHTML(m); const a = afterAreas(m); return { utkast: /sparas som utkast/.test(h) && /data-a="afUtkast"/.test(h) && !/data-a="afDone"/.test(h), trodde: /Det vi trodde/.test(h) && /Det vi såg/.test(h), dubbel: a.length !== new Set(a.map(x => x.toLowerCase())).size, a }; }, id);
    ok('före matchen sparas utvärderingen bara som utkast', ef.utkast, ef);
    ok('det vi trodde och det vi såg är åtskilda', ef.trodde);
    ok('varje matchmål visas en gång', !ef.dubbel, ef.a);
    ok('ingen sidledsscroll', await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await pg.evaluate(() => closeMatch());
  },
};
