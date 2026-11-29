/* ---------- v30: passbyggaren för tränare – rätt ålder, rätt skede, bara övningar med hela texten, lagval först, övningarna först ---------- */
/* Vilka övningar får ett byggt pass innehålla? Hela texten i appen (inte SvFF-länkar), rätt ålder och spelform. */
function teamAge() { const t = clubTeam(); if (t) return t.u; const m = parseInt(ST.age); return ST.age === 'Senior' ? 20 : m ? m + 1 : 12; }
function passOk(b) {
  if (!b || b.src === 'svb' || catOf(b) === 'fast') return false;
  if ((parseInt(b.ages) || 6) > teamAge() + 1) return false;
  const t = clubTeam(); if (t && typeof profScore === 'function' && profScore(b, profOfTeam(t)) <= -3.5) return false;
  return true;
}
/* Tolka tränarens ord: vilket skede, vilken typ och vilken stämning */
const INTENT = [
  /* mest specifika först: "stoppa deras uppspel" ska inte bli vårt eget uppspel */
  [/stoppa deras|deras uppspel|förhindra speluppbygg|press(a|ar)? deras|högt försvar|störa deras/, 'Förhindra speluppbyggnad'],
  [/omställning till anfall/, 'Omställning till anfall'],
  [/tappar bollen|bollförlust|efter vi tappat|omställning till försvar|springer inte hem|hem i försvar|backar inte hem/, 'Omställning till försvar'],
  [/kontr|snabbt framåt|efter bollvinst|vinner bollen och/, 'Kontring'],
  [/återerövr|vinna tillbaka|vinna bollen|press(a|ar|en)?\b|motpress|jaga bollen/, 'Återerövring'],
  [/spela ut|uppspel|från målvakt|målvakten spelar|bygga upp|speluppbygg|spelbar|passning|vänd|byta sida|svaga sidan|ta emot|mottag/, 'Speluppbyggnad'],
  [/för få mål|göra mål|gör inga mål|avslut|skjut|skott|målchans|sista tredjedel|framför mål|skapar för lite/, 'Komma till avslut och göra mål'],
  [/försvar|1 ?mot ?1|en mot en|duell|släpper in|insläpp|täcka|markera/, 'Förhindra och rädda avslut'],
];
function readIntent(q) {
  const t = lc(q || ''); let stage = null;
  /* att tappa bollen i uppspelet handlar om vår speluppbyggnad, inte om omställningen */
  if (/spela ut|uppspel|från målvakt|bygga upp|i uppbyggnad/.test(t) && !/deras|stoppa/.test(t)) stage = 'Speluppbyggnad';
  else for (const [re, st] of INTENT) if (re.test(t)) { stage = st; break; }
  if (/omställning/.test(t) && !stage) stage = 'Omställning till försvar';
  return {
    stage,
    fun: /rolig|kul|glädje|lek|trött|orkar inte|lugn|lätt pass|avslappnad|sista träningen|avslutning/.test(t),
    duel: /1 ?mot ?1|en mot en|duell/.test(t),
    gkOnly: /målvaktsträning|träna målvakt|för målvakt(en|erna)|målvakterna ska/.test(t),
    tired: /trött|orkar inte|lugn|lätt pass/.test(t),
  };
}
const STAGE_TYPES = {
  'Speluppbyggnad': ['Positionsspel', 'Rondo', 'Spelövning med riktning', 'Överlägsenhet (t.ex. 3 mot 2)', 'Passningsövning'],
  'Komma till avslut och göra mål': ['Avslutsövning', 'Överlägsenhet (t.ex. 3 mot 2)', 'Spelövning med riktning', 'Smålagsspel'],
  'Kontring': ['Överlägsenhet (t.ex. 3 mot 2)', 'Spelövning med riktning', 'Smålagsspel'],
  'Omställning till försvar': ['Smålagsspel', 'Spelövning med riktning', 'Överlägsenhet (t.ex. 3 mot 2)', 'Rondo'],
  'Omställning till anfall': ['Spelövning med riktning', 'Överlägsenhet (t.ex. 3 mot 2)', 'Smålagsspel'],
  'Återerövring': ['Rondo', 'Smålagsspel', 'Spelövning med riktning', 'Överlägsenhet (t.ex. 3 mot 2)'],
  'Förhindra speluppbyggnad': ['Spelövning med riktning', 'Smålagsspel', 'Överlägsenhet (t.ex. 3 mot 2)'],
  'Förhindra och rädda avslut': ['Duell (1 mot 1, 2 mot 2)', 'Överlägsenhet (t.ex. 3 mot 2)', 'Smålagsspel'],
};
const GAME_TYPES = ['Smålagsspel', 'Matchlikt spel', 'Spelövning med riktning'];
let RANK_CTX = { pref: null, toks: [], duel: false };
function rankFor(b, n, ids) {
  let sc = (clubTeam() ? teamScore(b) : 0) + (FITS(b, n) ? 3 : -Math.min(4, Math.abs(n < b.min ? b.min - n : n - b.max) / 2)) + (ids && ids.has(b.id) ? 2 : 0) + Math.random() * 1.2;
  const aq = typeof animCheck === 'function' ? animCheck(b) : null; if (aq) sc += aq.level === 'mismatch' ? -2.5 : aq.level === 'ok' ? 0.5 : 0;
  const ty = b.type || ''; const P = RANK_CTX.pref; if (P) { const i = P.indexOf(ty); if (i >= 0) sc += 3 - i * 0.4; }
  if (/Duell/.test(ty) && !RANK_CTX.duel && P && P[0] !== 'Duell (1 mot 1, 2 mot 2)') sc -= 3;
  if (teamAge() <= 12 && /Positionsspel/.test(ty) && RANK_CTX.game) sc -= 3;
  if (RANK_CTX.toks.length) { const tx = lc(b.name + ' ' + (b.org || '') + ' ' + (b.rules || '') + ' ' + (b.orig || '')); sc += Math.min(3, RANK_CTX.toks.filter(w => tx.includes(w)).length); }
  return sc;
}
const best = (list, n, ids) => list.slice().sort((a, b) => rankFor(b, n, ids) - rankFor(a, n, ids))[0] || null;
localBuild = function (q, dur, n, stage) {
  const I = readIntent(q); const st = stage || I.stage; const used = [];
  const toks = lc(q || '').split(/[^a-zåäöé0-9]+/).filter(w => w.length > 3 && !STOP.has(w) && !/träna|träning|spelare|bollen|laget/.test(w)).map(w => w.length > 6 ? w.slice(0, w.length - 2) : w);
  RANK_CTX = { pref: st ? STAGE_TYPES[st] : null, toks, duel: I.duel, game: false };
  const hits = new Set((q ? searchBank(q) : []).map(b => b.id));
  const ok = BANK.filter(passOk); const not = b => !used.includes(b.id); const take = b => { if (b) used.push(b.id); return b; };
  const isGame = b => /Smålagsspel|Matchlikt|Spelövning med riktning|Överlägsenhet/.test(b.type || '') || catOf(b) === 'spel';
  const simple = b => !/Matchlikt|Positionsspel/.test(b.type || '');
  let pool = ok.filter(b => blockFit(b, 'main') && (!st || b.stage === st));
  if (I.duel) { const d = pool.filter(b => /Duell/.test(b.type || '') || catOf(b) === 'duel'); if (d.length) pool = d.concat(pool.filter(b => !d.includes(b))); }
  if (I.fun) { const f = pool.filter(b => /Smålagsspel|Duell|Lek/.test(b.type || '') && b.level !== 'A'); if (f.length) pool = f; }
  if (!pool.length) pool = ok.filter(b => blockFit(b, 'main') && hits.has(b.id));
  if (!pool.length) pool = ok.filter(b => blockFit(b, 'main'));
  /* steg 1 enklare, steg 2 mer matchlikt i samma skede */
  const main1 = take(best(pool.filter(b => simple(b) && !isGame(b)), n, hits) || best(pool, n, hits));
  const st2 = main1 ? main1.stage : st;
  const main2 = take(best(pool.filter(b => not(b) && b.stage === st2 && isGame(b) && !/Matchlikt/.test(b.type || '')), n, hits) || best(pool.filter(not), n, hits));
  const ph = main1 ? main1.phase : 'Anfall';
  RANK_CTX = Object.assign({}, RANK_CTX, { pref: null });
  const warmPool = ok.filter(b => blockFit(b, 'warm') && catOf(b) !== 'prev' && not(b));
  const warm = take(best(I.fun || I.tired ? warmPool.filter(b => catOf(b) === 'lek') : warmPool.filter(b => b.phase === ph), n) || best(warmPool, n));
  RANK_CTX = Object.assign({}, RANK_CTX, { pref: GAME_TYPES, game: true });
  const gamePool = ok.filter(b => blockFit(b, 'game') && not(b));
  const game = take(best(gamePool.filter(b => b.stage === st2), n, hits) || best(gamePool, n));
  const wMin = dur >= 75 ? 15 : 10, gMin = dur >= 75 ? 20 : 15; const left = Math.max(10, dur - wMin - gMin);
  const blocks = [];
  if (warm) blocks.push(mkBlock(bankToEx(warm), 'warm', wMin));
  if (main1 && main2 && left >= 20) { const a = Math.round(left / 2 / 5) * 5; blocks.push(mkBlock(bankToEx(main1), 'main', a)); blocks.push(mkBlock(bankToEx(main2), 'main', left - a)); }
  else if (main1) blocks.push(mkBlock(bankToEx(main1), 'main', left));
  if (game) blocks.push(mkBlock(bankToEx(game), 'game', gMin));
  RANK_CTX = { pref: null, toks: [], duel: false };
  if (I.tired) blocks.forEach(b => { b.note = (b.note ? b.note + ' ' : '') + 'Trötta spelare: korta perioder, mycket vila mellan.'; });
  return blocks;
};
/* Samma regler när passen byggs av andra delar (träningsveckan, utvecklingspass, byt övning) */
const __pickBy30 = pickBy;
pickBy = function (filter, n, avoid, prefer) { return __pickBy30(b => filter(b) && passOk(b), n, avoid, prefer) || __pickBy30(b => filter(b) && b.src !== 'svb', n, avoid, prefer) || __pickBy30(filter, n, avoid, prefer); };
const __pickStage30 = pickStage;
pickStage = function (stage, kind, n, used) {
  let c = BANK.filter(b => b.stage === stage && blockFit(b, kind) && passOk(b)); if (!c.length) return __pickStage30(stage, kind, n, used);
  const fresh = c.filter(b => !used.includes(b.id)); if (fresh.length) c = fresh;
  return best(c, n);
};
/* Passnamn utan AI: kort och läsbart i stället för hela frågan */
function shortName(q, blocks) {
  const I = readIntent(q); const m = blocks.find(b => b.kind === 'main');
  const st = I.stage || (m && m.ex.stage) || ''; const nm = { 'Komma till avslut och göra mål': 'Avslut och mål', 'Förhindra och rädda avslut': 'Försvarsspel', 'Omställning till försvar': 'Omställning', 'Förhindra speluppbyggnad': 'Press mot uppspel' }[st] || st;
  return (I.fun ? 'Rolig träning' + (nm ? ' – ' + nm.toLowerCase() : '') : nm || 'Träning') + ' ' + new Date().toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' });
}
const __buildSession30 = buildSession;
buildSession = async function (q, opt) {
  const s = await __buildSession30.apply(this, arguments);
  if (s && !s.ai && !(opt && opt.name)) { s.name = shortName(q, s.blocks); s.focus = q ? q.slice(0, 1).toUpperCase() + q.slice(1) : ''; saveSess(s); if (SOPEN === s.id) openSess(s.id, true); }
  return s;
};

/* ---------- Startsidan: välj lag först, sedan en rad ---------- */
const __render30 = render;
render = function () {
  __render30.apply(this, arguments);
  if (ST.view !== 'make') return;
  const hero = $('#app .ai-hero'), pick = $('#app .team-pick'); if (!hero || !pick) return;
  const t = clubTeam();
  if (t && !ST.teamOpen) {
    const s = supOf(t);
    pick.outerHTML = '<div class="team-cur"><div class="grow"><span class="label">Ditt lag</span><b>' + esc(t.name) + '</b><span class="small muted">' + esc(sfOf(t.sf)[1]) + ' · ' + (s && s.durDef ? s.durDef + ' min' : '') + ' · ' + ST.n + ' spelare</span></div><button type="button" class="btn sm" data-a="teamChange">Byt lag</button></div>';
    const cur = $('#app .team-cur'); hero.parentNode.insertBefore(cur, hero);
  } else {
    hero.parentNode.insertBefore(pick, hero);
    if (!t) pick.insertAdjacentHTML('afterbegin', '<p class="team-first">Börja med att välja ditt lag – då passar övningarna åldern och spelformen.</p>');
  }
};
Object.assign(A, {
  teamChange: () => { ST.teamOpen = true; render(); },
});
const __pickTeam30 = A.pickTeam;
A.pickTeam = el => { ST.teamOpen = false; __pickTeam30(el); };

/* ---------- Passvyn: övningarna först, administration under ---------- */
const __openSess30 = openSess;
openSess = function (id, keep) {
  const r = __openSess30.apply(this, arguments);
  try {
    const si = document.querySelector('.det.sess .sess-in'); if (!si) return r;
    const ol = si.querySelector('ol.blocks'); if (!ol) return r;
    const more = document.createElement('details'); more.className = 'card sess-more'; if (ST.sessMore) more.open = true;
    more.innerHTML = '<summary><b>Datum, starttid, intensitet och delning</b></summary><div class="sess-more-in"></div>';
    more.addEventListener('toggle', () => { ST.sessMore = more.open; });
    const inn = more.querySelector('.sess-more-in');
    const meta = si.querySelector('.sess-meta');
    if (meta) { const dm = document.createElement('div'); dm.className = 'sess-meta'; meta.querySelectorAll('label.meta-i').forEach(l => dm.appendChild(l)); inn.appendChild(dm); }
    ['.sess-load', '.sess-actions-row'].forEach(sel => { const e = si.querySelector(sel); if (e) inn.appendChild(e); });
    const kit = si.querySelector(':scope > .kit'); const add = si.querySelector(':scope > .add-row');
    const after = add || ol; after.insertAdjacentElement('afterend', more);
    if (kit) after.insertAdjacentElement('afterend', kit);
  } catch (e) { }
  return r;
};

/* ---------- v31: Dela med laget finns i Dela-dialogen (nedre knappen) ---------- */
const __shareHTML31 = shareHTML;
shareHTML = function (s) {
  const h = __shareHTML31.apply(this, arguments); if (!s || !s.id) return h;
  const box = '<div class="share-team"><div class="grow"><b>Dela med tränarna i klubben</b><p class="tiny muted">Passet hamnar i Lagbanken under Sparat. Reflektioner och betyg följer inte med. Skriv inga spelarnamn.</p></div><button type="button" class="btn" data-a="teamShareSess" data-id="' + esc(s.id) + '">Dela med laget</button></div>';
  const i = h.indexOf('<div class="share-img">'); return i >= 0 ? h.slice(0, i) + box + h.slice(i) : h.replace(/(<\/h2>)/, '$1' + box);
};

/* ---------- v31: AI-passen – fyll luckor, rätt total tid och säg till när AI:n inte svarade ---------- */
const __buildSession31 = buildSession;
buildSession = async function (q, opt) {
  const hadAI = !!(await useCap('sample'));
  const s = await __buildSession31.apply(this, arguments); if (!s) return s;
  s.q = q || ''; const dur = (opt && opt.dur) || s.dur || ST.passDur || 75; const n = s.players || ST.n;
  if (s.ai) {
    /* AI:n kan ha hoppat över uppvärmning eller spel, eller valt övningar vi filtrerat bort – fyll på ur banken */
    const has = k => s.blocks.some(b => b.kind === k); const ids = new Set(s.blocks.map(b => b.ex && (b.ex.basedOn || b.ex.id)));
    if (!has('warm') || !has('game')) {
      const loc = localBuild(q, dur, n, opt && opt.stage).filter(b => !ids.has(b.ex.basedOn || b.ex.id));
      if (!has('warm')) { const w = loc.find(b => b.kind === 'warm'); if (w) s.blocks.unshift(w); }
      if (!has('game')) { const g = loc.find(b => b.kind === 'game'); if (g) s.blocks.push(g); }
    }
    const tot = sessTotal(s); if (tot !== dur && s.blocks.length) { const m = s.blocks.filter(b => b.kind === 'main').pop() || s.blocks[s.blocks.length - 1]; m.min = Math.max(5, m.min + (dur - tot)); }
    saveSess(s);
  } else if (hadAI) {
    s.aiFail = true; saveSess(s);
    setTimeout(() => toast('AI:n svarade inte just nu – passet är byggt ur banken'), 50);
  }
  if (SOPEN === s.id) openSess(s.id, true);
  return s;
};
const __sessHTML31 = sessHTML;
sessHTML = function (s) {
  const h = __sessHTML31.apply(this, arguments); if (!s || s.ai || !s.q || !s.aiFail) return h;
  if (NO_AI) return h;
  const note = '<div class="ai-note2"><span class="grow">' + (s.aiFail ? 'AI:n svarade inte, så passet är byggt ur banken.' : 'Byggt ur banken utan AI.') + '</span><button type="button" class="btn sm" data-a="aiRetry" data-id="' + esc(s.id) + '">Försök med AI</button></div>';
  return h.replace('<ol class="blocks">', note + '<ol class="blocks">');
};
Object.assign(A, {
  aiRetry: async el => {
    const s = SESS[el.dataset.id]; if (!s || el.disabled) return; el.disabled = true; el.textContent = 'Bygger …';
    if (!(await useCap('sample'))) { el.disabled = false; el.textContent = 'Försök med AI'; toast('AI-funktionen är inte tillgänglig här just nu'); return; }
    const old = s.id; const ns = await buildSession(s.q, { dur: s.dur, n: s.players });
    if (ns && ns.ai) { SESS[old] = { id: old, removed: true, updatedAt: Date.now() }; persistSess(); if (db) db.doc('sessions/' + old).set(SESS[old]).catch(() => { }); toast('Nytt pass från AI:n'); }
    else if (ns) { SESS[ns.id] = { id: ns.id, removed: true, updatedAt: Date.now() }; persistSess(); if (db) db.doc('sessions/' + ns.id).set(SESS[ns.id]).catch(() => { }); openSess(old); toast('AI:n svarar fortfarande inte – försök igen om en stund'); }
  },
});

