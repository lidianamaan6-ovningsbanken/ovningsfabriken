/* ---------- v32: Match för ungdomslag – enkelt läge, speltid över säsongen, efter-steg från anteckningar, halvtidssnack ---------- */
const youthMatch = m => !!m && (isUnder13(m.sf) || (clubTeam() && clubTeam().u <= 12));
const ourKey = () => (clubTeam() && clubTeam().id) || 'lag';
/* Truppen sparas per eget lag, så att den följer med till nästa match */
function rosterOf() { ST.roster = ST.roster || {}; const k = ourKey(); if (!ST.roster[k]) { const n = Math.max(ST.n || 12, 8); ST.roster[k] = Array.from({ length: n }, (_, i) => i + 1); } return ST.roster[k]; }

/* Position per plats i formationen: MV, Back, Mitt, Anfall */
function slotRole(L, i, sf) {
  if (hasGk(sf) && i === 0) return 'MV';
  const rows = (L.form && L.form.rows) || []; let k = i - (hasGk(sf) ? 1 : 0), r = 0;
  while (r < rows.length && k >= rows[r]) { k -= rows[r]; r++; }
  const n = rows.length; if (n <= 1) return 'Mitt'; if (r === 0) return 'Back'; if (r === n - 1) return 'Anfall'; return 'Mitt';
}
const ROLES = ['MV', 'Back', 'Mitt', 'Anfall'];

/* Matchdagen: ny match får hela truppen, och minuter per position räknas */
const __liveInit32 = liveInit;
liveInit = function (m) {
  const had = !!m.live; const L = __liveInit32.apply(this, arguments);
  if (!had) { L.squad = rosterOf().slice(); L.roster = rosterOf().slice(); L.pp = {}; L.teamKey = ourKey(); }
  L.pp = L.pp || {}; L.roster = L.roster || L.squad.slice(); return L;
};
const __liveTick32 = liveTick;
liveTick = function () {
  if (!LIVE) return __liveTick32.apply(this, arguments);
  const m = MX.matches[LIVE.id]; const L = m && m.live; if (!L) return __liveTick32.apply(this, arguments);
  const before = Object.assign({}, L.played); __liveTick32.apply(this, arguments);
  L.pp = L.pp || {};
  L.slots.forEach((x, i) => { if (x == null) return; const d = (L.played[x] || 0) - (before[x] || 0); if (d <= 0) return; const r = slotRole(L, i, m.sf); const o = L.pp[x] = L.pp[x] || {}; o[r] = (o[r] || 0) + d; });
};
/* Säsongens speltid för det egna laget */
function seasonPlay(exceptId) {
  const tot = {}, pos = {}, games = {}; let n = 0; const key = ourKey();
  matchList().filter(m => m.live && m.id !== exceptId && (m.live.teamKey || 'lag') === key && Object.keys(m.live.played || {}).length).forEach(m => {
    n++; Object.entries(m.live.played).forEach(([x, s]) => { tot[x] = (tot[x] || 0) + s; if (s > 30) games[x] = (games[x] || 0) + 1; });
    Object.entries(m.live.pp || {}).forEach(([x, o]) => { const p = pos[x] = pos[x] || {}; Object.entries(o).forEach(([r, s]) => p[r] = (p[r] || 0) + s); });
  });
  return { tot, pos, games, n };
}
/* Startelva: den som spelat minst börjar, och var och en får den position de spelat minst */
function autoLineup(m) {
  const L = m.live; const S = seasonPlay(m.id); const n = L.slots.length; const prev = lastLive(m);
  const roles = L.slots.map((_, i) => slotRole(L, i, m.sf)); const out = Array(n).fill(null); const used = new Set();
  const mins = x => (S.tot[x] || 0); const pool = L.squad.slice().sort((a, b) => mins(a) - mins(b) || a - b);
  if (hasGk(m.sf)) {
    let gk = L.slots[0] != null && L.squad.includes(L.slots[0]) ? L.slots[0] : prev && prev.live.start && L.squad.includes(prev.live.start[0]) ? prev.live.start[0] : null;
    if (gk == null) gk = pool.slice().sort((a, b) => ((S.pos[b] || {}).MV || 0) - ((S.pos[a] || {}).MV || 0))[0];
    if (gk != null) { out[0] = gk; used.add(gk); }
  }
  pool.filter(x => !used.has(x)).slice(0, n - used.size).forEach(x => {
    const free = roles.map((r, i) => i).filter(i => out[i] == null && roles[i] !== 'MV'); if (!free.length) return;
    const pp = S.pos[x] || {}; free.sort((i, j) => (pp[roles[i]] || 0) - (pp[roles[j]] || 0) || i - j); out[free[0]] = x; used.add(x);
  });
  return out;
}
function lastLive(m) { return matchList().filter(x => x.id !== m.id && x.live && x.live.start && (x.date || '') <= (m.date || '9')).pop() || null; }
/* Före avspark: vilka är med idag, samma som förra eller fyll automatiskt */
const __liveHTML32 = liveHTML;
liveHTML = function (m) {
  let h = __liveHTML32.apply(this, arguments); const L = m.live;
  const S = seasonPlay(m.id); const prev = lastLive(m);
  if (!L.clock) {
    const pre = '<div class="lv-pre"><span class="label">Vilka är med idag? Tryck för att markera frånvaro</span><div class="lv-roster">' + L.roster.map(x => '<button type="button" class="ros-n' + (L.squad.includes(x) ? ' on' : '') + '" data-a="lvAvail" data-v="' + x + '" aria-pressed="' + L.squad.includes(x) + '"><b>' + x + '</b>' + (S.n ? '<small>' + Math.round((S.tot[x] || 0) / 60) + ' min</small>' : '') + '</button>').join('') + '</div>' +
      '<p class="tiny muted">' + L.squad.length + ' med idag' + (S.n ? ' · minuterna är säsongens speltid (' + S.n + ' match' + (S.n === 1 ? '' : 'er') + ')' : '') + '</p>' +
      '<div class="row lv-pre-b"><button type="button" class="btn primary" data-a="lvAuto">Fyll startelvan</button>' + (prev ? '<button type="button" class="btn" data-a="lvSame">Samma som förra matchen</button>' : '') + '</div>' +
      '<p class="tiny muted">"Fyll startelvan" låter de med minst speltid börja, och ger var och en den position de spelat minst. Målvakten behålls.</p></div>';
    h = h.replace('<div class="lv-sug"', pre + '<div class="lv-sug"');
  }
  /* Säsongens minuter vid avbytarna, så att bytena blir rättvisa över tid */
  if (S.n) h = h.replace(/<button type="button" class="bench-n([^"]*)" data-bench="(\d+)"><b>(\d+)<\/b><small>([^<]*)<\/small>/g, (all, c, x, x2, s) => '<button type="button" class="bench-n' + c + '" data-bench="' + x + '"><b>' + x2 + '</b><small>' + s + ' · säs ' + Math.round(((S.tot[x] || 0) + (L.played[x] || 0)) / 60) + '</small>');
  return h;
};
const __liveToggle32 = A.liveToggle;
A.liveToggle = el => { const m = MX.matches[LIVE.id]; const L = m.live; if (!L.clock && !L.start) { L.start = L.slots.slice(); } __liveToggle32(el); };
Object.assign(A, {
  lvAvail: el => { const m = MX.matches[LIVE.id]; const L = m.live; const x = Number(el.dataset.v); if (L.squad.includes(x)) { L.squad = L.squad.filter(y => y !== x); L.slots = L.slots.map(y => y === x ? null : y); } else { L.squad = L.squad.concat(x).sort((a, b) => a - b); } saveMx('matches', m, true); renderLive(); },
  lvAuto: () => { const m = MX.matches[LIVE.id]; m.live.slots = autoLineup(m); saveMx('matches', m, true); renderLive(); toast('Startelvan är ifylld – dra om du vill ändra'); },
  lvSame: () => { const m = MX.matches[LIVE.id]; const L = m.live; const p = lastLive(m); if (!p) return; const st = p.live.start; L.slots = L.slots.map((_, i) => st[i] != null && L.squad.includes(st[i]) ? st[i] : null); const miss = L.slots.filter(x => x == null).length; saveMx('matches', m, true); renderLive(); toast(miss ? 'Samma som förra – ' + miss + ' plats' + (miss > 1 ? 'er' : '') + ' tomma, fyll på' : 'Samma startelva som förra matchen'); },
});
/* Truppen i inställningarna uppdaterar också lagets trupp */
const __liveSquad32 = A.liveSquad;
A.liveSquad = el => { __liveSquad32(el); const m = MX.matches[LIVE.id]; ST.roster = ST.roster || {}; ST.roster[ourKey()] = m.live.squad.slice(); m.live.roster = m.live.squad.slice(); persist(); renderLive(); };

/* Match-fliken: tabell över säsongens speltid */
function seasonTableHTML() {
  const S = seasonPlay(null); if (!S.n) return '';
  const nums = [...new Set(rosterOf().concat(Object.keys(S.tot).map(Number)))].sort((a, b) => a - b);
  const avg = nums.reduce((a, x) => a + (S.tot[x] || 0), 0) / Math.max(1, nums.length);
  return '<section class="card st-sec"><h3>Speltid den här säsongen</h3><p class="small muted">' + S.n + ' match' + (S.n === 1 ? '' : 'er') + ' med Matchdagen. Rött = under 80 % av snittet. Staplarna visar var spelaren har spelat.</p><div class="mt-wrap"><table class="mt st"><thead><tr><th>Nr</th><th>Min</th><th>Matcher</th><th>Positioner</th></tr></thead><tbody>' +
    nums.map(x => { const t = S.tot[x] || 0; const low = t < avg * 0.8; const p = S.pos[x] || {}; const sum = ROLES.reduce((a, r) => a + (p[r] || 0), 0) || 1;
      return '<tr class="' + (low ? 'low' : '') + '"><th>' + x + '</th><td class="num">' + Math.round(t / 60) + '</td><td class="num">' + (S.games[x] || 0) + '</td><td><span class="posbar">' + ROLES.map(r => p[r] ? '<i class="r-' + r + '" style="width:' + (p[r] / sum * 100).toFixed(0) + '%" title="' + r + ' ' + Math.round(p[r] / 60) + ' min"></i>' : '').join('') + '</span></td></tr>'; }).join('') +
    '</tbody></table></div><p class="tiny muted legend2"><i class="r-MV"></i>MV <i class="r-Back"></i>Back <i class="r-Mitt"></i>Mitt <i class="r-Anfall"></i>Anfall</p></section>';
}
const __matchTab32 = matchTabHTML;
matchTabHTML = function () { return __matchTab32.apply(this, arguments) + matchAnalysisEntryHTML() + seasonTableHTML(); };

/* ---------- Enkelt läge: Före · Matchdag · Efter ---------- */
const __openMatch32 = openMatch;
openMatch = function (id, keep) {
  const r = __openMatch32.apply(this, arguments);
  try {
    const m = MX.matches[id] || MX_DRAFT[id]; const root = $('#match-root'); if (!m || !root || m.deep) return r; const young = youthMatch(m);
    const first = root.querySelector('details.msec'); const box = first && first.parentNode; if (!box) return r;
    const sec = k => box.querySelector('details.msec[data-sec="' + k + '"]');
    const setT = (d, n, t) => { if (!d) return; const s = d.querySelector('summary'); const nn = s.querySelector('.msec-n'); if (nn) nn.textContent = n; const b = s.querySelector('b'); if (b) b.textContent = t; };
    const info = sec('info'), own = sec('own');
    setT(info, '1', 'Före matchen'); setT(own, '3', 'Efter matchen: vårt eget spel');
    const go = root.querySelector('.live-go'); if (go) go.remove();
    const played = m.live && Object.keys(m.live.played || {}).length;
    const day = document.createElement('div'); day.className = 'card m-day';
    day.innerHTML = '<div class="m-day-h"><span class="msec-n num">2</span><b>Matchdagen</b></div><p class="small muted">Vilka är med, startelva, klocka, rättvisa byten och snabbanteckningar.</p><button type="button" class="btn primary big" data-a="liveOpen">⏱ ' + (m.live && m.live.ended ? 'Visa matchdagen' : played ? 'Fortsätt matchdagen' : 'Starta matchdagen') + '</button>';
    if (info) info.insertAdjacentElement('afterend', day);
    const deep = document.createElement('details'); deep.className = 'card m-deep';
    deep.innerHTML = '<summary><b>Fördjupning (valfritt)</b><span class="small muted">' + (NO_AI ? 'Motståndarens formation, spelstil, styrkor och svagheter samt träningsveckan' : 'Motståndarens formation, spelstil och skeden, AI-matchplan och träningsvecka') + '</span></summary><div class="m-deep-in"></div>';
    const inn = deep.querySelector('.m-deep-in');
    (young ? ['form', 'style', 'items', 'plan', 'week', 'after'] : ['form', 'style', 'items', 'plan', 'week']).forEach(k => { const d = sec(k); if (!d) return; if (k === 'plan' && NO_AI) { d.remove(); return; } inn.appendChild(d); });
    const aft = sec('after'); if (!young && aft && own) { own.insertAdjacentElement('afterend', aft); setT(aft, '4', 'Utvärdera motståndaren'); }
    const anchor = !young && aft ? aft : own;
    if (anchor) anchor.insertAdjacentElement('afterend', deep); else box.appendChild(deep);
    if (ST.mDeepOpen) deep.open = true; deep.addEventListener('toggle', () => { ST.mDeepOpen = deep.open; });
    if (own && m.live && m.live.ended && !keep) own.open = true;
  } catch (e) { }
  return r;
};
/* När matchen avslutas: öppna Efter matchen (det egna spelet) */
const __liveEnd32 = A.liveEnd;
A.liveEnd = el => { const m = MX.matches[LIVE.id]; __liveEnd32(el); if (youthMatch(m)) setTimeout(() => { const d = $('details[data-sec="own"]'); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth' }); } }, 120); };

/* ---------- Efter matchen: förslag från snabbanteckningarna ---------- */
const NOTE_MAP = [
  [/bra press|vann bollen|bollvinst/i, 'Återerövring', 1], [/tappade kontringen|kontring emot|kontrade oss/i, 'Omställning till försvar', -1],
  [/bra uppbyggnad|bra uppspel/i, 'Speluppbyggnad', 1], [/tappade boll(en)? centralt|tappade i uppspel|slarv i uppbygg/i, 'Speluppbyggnad', -1],
  [/bra omställning|snabb omställning/i, 'Omställning till anfall', 1], [/farligt inlägg|släppte in|mål för dem/i, 'Förhindra och rädda avslut', -1],
  [/mål för oss|bra avslut|skapade chans/i, 'Komma till avslut och göra mål', 1], [/inga avslut|missade läge|för få avslut/i, 'Komma till avslut och göra mål', -1],
  [/deras uppspel|bra högt försvar|stoppade deras/i, 'Förhindra speluppbyggnad', 1],
];
function noteSignals(m, maxMin) {
  const out = {}; ((m.live && m.live.notes) || []).filter(n => maxMin == null || n.min <= maxMin).forEach(n => {
    let hit = false; NOTE_MAP.forEach(([re, st, v]) => { if (re.test(n.txt)) { hit = true; const o = out[st] = out[st] || { sc: 0, notes: {} }; o.sc += v; o.notes[n.txt] = (o.notes[n.txt] || 0) + 1; } });
    if (!hit && typeof readIntent === 'function') { const I = readIntent(n.txt); if (I.stage) { const v = /bra|vann|stoppade|lyckades/i.test(n.txt) ? 1 : /tappa|dålig|släpp|farlig|missa/i.test(n.txt) ? -1 : 0; if (v) { const o = out[I.stage] = out[I.stage] || { sc: 0, notes: {} }; o.sc += v; o.notes[n.txt] = (o.notes[n.txt] || 0) + 1; } } }
  });
  return out;
}
const sigRate = sc => sc >= 2 ? 'up' : sc <= -2 ? 'down' : sc === 1 ? 'up' : sc === -1 ? 'ok' : 'ok';
const __ownHTML32 = ownHTML;
ownHTML = function (m) {
  let h = __ownHTML32.apply(this, arguments); const sig = noteSignals(m); const keys = Object.keys(sig).filter(k => sig[k].sc);
  if (!keys.length) return h;
  const own = m.own || {}; const todo = keys.filter(k => !own[k]);
  const list = keys.map(k => '<li><b>' + esc(devShort(k)) + '</b> ' + RATE_IC[sigRate(sig[k].sc)] + ' <span class="muted">' + Object.entries(sig[k].notes).map(([t, c]) => esc(t) + (c > 1 ? ' ×' + c : '')).join(', ') + '</span></li>').join('');
  const box = '<div class="own-sug"><b>Förslag från dina anteckningar under matchen</b><ul>' + list + '</ul>' + (todo.length ? '<button type="button" class="btn sm primary" data-a="ownSug">Använd förslagen (' + todo.length + ')</button>' : '<p class="tiny muted">Förslagen är ifyllda – ändra om du såg det annorlunda.</p>') + '</div>';
  h = h.replace('<div class="own-g', box + '<div class="own-g');
  /* markera föreslaget betyg i raderna som inte är satta */
  keys.forEach(k => { if (own[k]) return; const v = sigRate(sig[k].sc); h = h.replace('data-a="ownRate" data-v="' + v + '" data-k="' + esc(k) + '"', 'data-a="ownRate" data-v="' + v + '" data-k="' + esc(k) + '" data-sug="1"'); });
  return h;
};
Object.assign(A, {
  ownSug: () => { const m = curM(); if (!m) return; const sig = noteSignals(m); m.own = m.own || {}; Object.keys(sig).forEach(k => { if (sig[k].sc && !m.own[k]) m.own[k] = sigRate(sig[k].sc); }); reM(); toast('Förslagen är ifyllda'); },
});

/* ---------- Halvtidssnack: en sak att fortsätta med och en sak att ändra ---------- */
const HALF_TIPS = {
  'Speluppbyggnad': 'Bred och djup innan målvakten får bollen – visa dig i fri yta, inte bakom en motståndare.',
  'Komma till avslut och göra mål': 'Våga skjuta när du ser målet, och följ upp returen.',
  'Kontring': 'Spring framåt direkt när vi vinner bollen – första passningen framåt om det går.',
  'Omställning till försvar': 'När vi tappar: närmaste pressar direkt, de andra springer hem på insidan.',
  'Omställning till anfall': 'Vinn bollen och titta framåt – vem är fri bakom deras backar?',
  'Återerövring': 'Pressa i par: en går på bollen, en täcker bakom.',
  'Förhindra speluppbyggnad': 'Stäng mitten och styr dem mot kanten, där vi kan vinna bollen.',
  'Förhindra och rädda avslut': 'Stå mellan boll och mål, sidställd, och låt dem inte vända mot vårt mål.',
};
halfTime = async function (m) {
  const L = m.live; const halfMin = Math.ceil(L.clock / 60) || 99;
  const sig = noteSignals(m, halfMin); const arr = Object.entries(sig).filter(([, o]) => o.sc);
  const worst = arr.slice().sort((a, b) => a[1].sc - b[1].sc)[0], bestS = arr.slice().sort((a, b) => b[1].sc - a[1].sc)[0];
  const local = [];
  if (bestS && bestS[1].sc > 0) local.push('Fortsätt: ' + devShort(bestS[0]).toLowerCase() + ' fungerar (' + Object.keys(bestS[1].notes).join(', ') + ').');
  if (worst && worst[1].sc < 0) local.push('Ändra: ' + HALF_TIPS[worst[0]]);
  if (L.score[1] > L.score[0] && !(worst && worst[1].sc < 0)) local.push('Ändra: ' + HALF_TIPS['Förhindra och rädda avslut']);
  if (!local.length) local.push('Lyft en sak som fungerar och en att förbättra – fråga spelarna vad de såg.');
  LIVE.half = { busy: true }; renderLive();
  const sample = await useCap('sample'); let pts = null;
  if (sample) {
    try {
      const notes = L.notes.filter(n => n.min <= halfMin).map(n => n.min + "': " + n.txt).join('\n');
      const o = await sample.json(HEAD + '\n\nMATCH mot ' + (m.oppName || 'motståndaren') + ', ' + (sfOf(m.sf) || [0, m.sf])[1] + '. Ställning ' + L.score[0] + '–' + L.score[1] + '.\nANTECKNINGAR HITTILLS:\n' + (notes || 'inga') + '\nSIGNALER PER SKEDE: ' + JSON.stringify(Object.fromEntries(arr.map(([k, o]) => [k, o.sc]))) +
        '\n\nUPPDRAG: Ge exakt 2 punkter som tränaren säger till ' + (youthMatch(m) ? 'barnen (enkla ord, max 15 ord per punkt, positivt formulerat)' : 'laget (max 20 ord per punkt)') + ': först "Fortsätt: …" (något som fungerar) och sedan "Ändra: …" (en konkret sak – vem gör vad, var). Svara endast med JSON: {"points":["Fortsätt: …","Ändra: …"]}', { cache: false });
      pts = (Array.isArray(o && o.points) ? o.points : []).map(x => String(x).slice(0, 160)).filter(Boolean).slice(0, 3);
    } catch (e) { }
  }
  LIVE.half = { points: pts && pts.length ? pts : local, ai: !!(pts && pts.length) }; renderLive();
};

/* I enkelt läge räknas matchen som reflekterad när det egna spelet är betygsatt */
const __ownRate32 = A.ownRate;
A.ownRate = el => { const m = curM(); if (m && youthMatch(m)) { m.after = m.after || {}; m.after.done = true; m.after.at = m.after.at || Date.now(); } __ownRate32(el); };
const __ownSug32 = A.ownSug;
A.ownSug = el => { const m = curM(); if (m && youthMatch(m)) { m.after = m.after || {}; m.after.done = true; m.after.at = m.after.at || Date.now(); } __ownSug32(el); };

