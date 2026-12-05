/* Delad matchdag: en ledare loggar, en kollega följer utan att kunna logga dubbelt och kan ta över.
 * Databasen ersätts av en låtsasserver i sidan som följer samma regler som 0016_delad_matchdag.sql. */
module.exports = {
  namn: 'Match: delad matchdag – en loggar, övriga följer',
  kor: async ({ pg, ok }) => {
    const forr = await pg.evaluate(() => {
      const spar = { moln: window.OF_MOLN, acc: window.OF_ACCESS, team: ST.team, confirm: window.confirm }; window.confirm = () => true;
      window.__dlSpar = spar;
      const S = window.__dlServer = { rows: {}, saknas: false };
      const nu = () => Date.now(); const key = a => a.cid + '/' + a.mid;
      const json = (r, u) => r && Object.assign(JSON.parse(JSON.stringify(r)), { editor_active: !!r.editor && r.seen > nu() - 120000, mine: r.editor === u.id, owned: r.owner === u.id });
      const fn = {
        share_match: (a, u) => { const k = key(a); const r = S.rows[k]; if (!r) S.rows[k] = { club_id: a.cid, match_id: a.mid, team_id: a.tid, owner: u.id, data: a.d, editor: null, seen: 0 }; else if (r.owner === u.id || r.editor === u.id) r.data = a.d; return json(S.rows[k], u); },
        claim_match: (a, u) => { const r = S.rows[key(a)]; if (a.force || !r.editor || r.editor === u.id || r.seen < nu() - 120000) { r.editor = u.id; r.editor_email = u.email; r.seen = nu(); } return json(r, u); },
        push_match: (a, u) => { const r = S.rows[key(a)]; if (!r || r.editor !== u.id) return false; if (a.d) r.data = a.d; r.seen = nu(); return true; },
        release_match: (a, u) => { const r = S.rows[key(a)]; if (r && r.editor === u.id) { r.editor = null; r.seen = 0; } },
        unshare_match: (a, u) => { const r = S.rows[key(a)]; if (r && r.owner === u.id) delete S.rows[key(a)]; },
        my_shared_matches: (a, u) => Object.values(S.rows).map(r => ({ club_id: r.club_id, match_id: r.match_id, team_id: r.team_id, opp: r.data.oppName, date: r.data.date, owned: r.owner === u.id, editor_email: r.editor && r.seen > nu() - 120000 ? r.editor_email : null })),
        get_shared_match: (a, u) => json(S.rows[key(a)], u),
      };
      window.OF_MOLN = { state: { user: { id: 'A', email: 'anna@exempel.se' } }, changedLocally: () => { }, rpc: async (f, a) => { if (S.saknas) { const e = new Error('Could not find the function'); e.code = 'PGRST202'; throw e; } return JSON.parse(JSON.stringify(fn[f](a || {}, window.OF_MOLN.state.user) ?? null)); } };
      window.OF_ACCESS = { admin: false, clubs: [{ id: 'c1', name: 'Testklubben', role: 'coach', teams: [], active: true }] };
      ST.team = CLUB_TEAMS[0].id; DL_AV = false; DL_LISTA = null; DL_LISTA_AT = 0;
      const m = newMatch(); m.oppName = 'Vallentuna'; m.date = todayStr(); m.sf = '7v7'; ensureTeam(m); MX.matches[m.id] = m; saveMx('matches', m, true);
      ST.view = 'match'; render(); openMatch(m.id); return m.id;
    });
    const id = forr; await pg.waitForTimeout(300);
    /* 1. Anna delar matchen */
    ok('knappen Dela med lagets ledare finns', await pg.locator('.m-day [data-a=dlDela]').count() === 1);
    await pg.locator('.m-day [data-a=dlDela]').click(); await pg.waitForTimeout(300);
    const d1 = await pg.evaluate(id => ({ share: MX.matches[id].share, rad: Object.keys(window.__dlServer.rows).length, kort: document.querySelector('.m-day').innerText }), id);
    ok('matchen är delad', d1.share && d1.share.cid === 'c1' && d1.rad === 1 && /Delad med lagets ledare/.test(d1.kort), d1);
    /* 2. Anna öppnar Matchdagen och blir den som loggar */
    await pg.evaluate(() => A.liveOpen()); await pg.waitForTimeout(300);
    ok('Anna loggar', await pg.evaluate(id => DLS[id] && DLS[id].mine && !LIVE.ro, id) && /Du loggar/.test(await pg.locator('#live-root').innerText()));
    await pg.locator('#live-root [data-a=liveGoal][data-v="0"]').click(); await pg.waitForTimeout(2900);
    ok('ställningen skickas till laget', await pg.evaluate(() => Object.values(window.__dlServer.rows)[0].data.live.score.join() === '1,0'));
    /* Anna lämnar telefonen med Matchdagen öppen: hon är fortfarande redigerare */
    await pg.evaluate(() => { const L = LIVE; clearInterval(DL_HB); LIVE = null; renderLive(); closeMatch(); });
    await pg.waitForTimeout(400);
    /* 3. Björn (samma lag) följer matchen */
    await pg.evaluate(() => { window.OF_MOLN.state.user = { id: 'B', email: 'bjorn@exempel.se' }; DL_LISTA_AT = 0; ST.view = 'match'; render(); });
    await pg.waitForTimeout(500);
    ok('Björn ser matchen under Delade av lagets ledare', /Delade av lagets ledare[\s\S]*Mot Vallentuna[\s\S]*anna loggar/.test(await pg.evaluate(() => document.body.innerText)));
    await pg.locator('[data-a=dlFolj]').first().click(); await pg.waitForTimeout(400);
    const b1 = await pg.evaluate(() => ({ ro: LIVE.ro, txt: document.querySelector('#live-root').innerText, mal: document.querySelector('#live-root [data-a=liveGoal]').disabled, klocka: document.querySelector('#live-root [data-a=liveToggle]').disabled }));
    ok('Björn ser ställningen men kan inte logga', b1.ro && /anna loggar matchen/.test(b1.txt) && /Vi 1/.test(b1.txt) && b1.mal && b1.klocka, b1.txt.slice(0, 300));
    /* Anna gör mål – Björn ser det efter uppdatering */
    await pg.evaluate(() => { const r = Object.values(window.__dlServer.rows)[0]; r.data.live.score = [2, 0]; r.seen = Date.now(); });
    await pg.waitForTimeout(10600);
    ok('Björns vy uppdateras', /Vi 2/.test(await pg.locator('#live-root').innerText()));
    ok('Björns kopia sparas inte bland hans egna matcher', await pg.evaluate(() => !(localStorage.getItem(LS_M) || '').includes('delad-')));
    /* 4. Björn tar över */
    await pg.locator('#live-root [data-a=dlTaOver]').click(); await pg.waitForTimeout(400);
    ok('Björn loggar nu', await pg.evaluate(() => !LIVE.ro && !document.querySelector('#live-root [data-a=liveGoal]').disabled && Object.values(window.__dlServer.rows)[0].editor === 'B'));
    await pg.locator('#live-root [data-a=liveGoal][data-v="1"]').click(); await pg.waitForTimeout(2900);
    ok('Björns mål når laget', await pg.evaluate(() => Object.values(window.__dlServer.rows)[0].data.live.score.join() === '2,1'));
    await pg.evaluate(() => { clearInterval(DL_HB); LIVE = null; renderLive(); });
    /* 5. Anna öppnar sin match: Björn loggar, Anna läser och får hans ställning */
    await pg.evaluate(id => { window.OF_MOLN.state.user = { id: 'A', email: 'anna@exempel.se' }; openMatch(id); A.liveOpen(); }, id); await pg.waitForTimeout(500);
    const a2 = await pg.evaluate(id => ({ ro: LIVE.ro, score: MX.matches[id].live.score.join(), txt: document.querySelector('#live-root').innerText }), id);
    ok('Anna kan inte logga dubbelt när Björn loggar', a2.ro && /bjorn loggar matchen/.test(a2.txt), a2.txt.slice(0, 200));
    ok('Annas egen match får Björns ställning', a2.score === '2,1', a2.score);
    await pg.evaluate(() => liveClose()); await pg.waitForTimeout(200);
    await pg.evaluate(() => closeMatch()); await pg.waitForTimeout(300);
    /* 6. Utan databasändringen syns ingenting */
    await pg.evaluate(() => { window.__dlServer.saknas = true; DL_AV = false; const m = newMatch(); m.oppName = 'X'; m.date = todayStr(); ensureTeam(m); MX.matches[m.id] = m; saveMx('matches', m, true); openMatch(m.id); A.dlDela(); });
    await pg.waitForTimeout(400);
    ok('utan databasändringen döljs delningen', await pg.evaluate(() => DL_AV && !document.querySelector('.m-day [data-a=dlDela]')));
    await pg.evaluate(() => { closeMatch(); const s = window.__dlSpar; window.OF_MOLN = s.moln; window.OF_ACCESS = s.acc; ST.team = s.team; window.confirm = s.confirm; DL_AV = false; });
  },
};
