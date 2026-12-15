/* ============ v10: träningsverktyg – pass, säsong, kör-läge, utskrift, delning ============ */
document.body.insertAdjacentHTML('beforeend', '<div id="sess-root"></div><div id="m2-root"></div><div id="run-root"></div><div id="print-root" aria-hidden="true"></div>');

/* ---------- Spelformer enligt SvFF ---------- */
const SPELFORMER = [
  ['3v3', '3 mot 3', '6–7 år', '15 × 10–12 m', 'Mål max 1,60 × 1,15 m · boll storlek 3'],
  ['5v5', '5 mot 5', '8–9 år', '30 × 15–20 m', 'Mål max 3 × 1,5–2 m · boll storlek 3'],
  ['7v7', '7 mot 7', '10–12 år', '50–55 × 30–35 m', 'Mål 5 × 2 m · boll storlek 4'],
  ['9v9', '9 mot 9', '13–14 år', '65–72 × 50–55 m', 'Mål 5–7,32 × 2–2,44 m · boll storlek 4–5'],
  ['11v11', '11 mot 11', '15 år och äldre', 'ca 105 × 68 m', 'Fullstort mål · boll storlek 5'],
];
const sfOf = k => SPELFORMER.find(s => s[0] === k) || null;
function spelformHTML() {
  const cur = ST.spelform || '';
  return '<div class="sf"><span class="label">Spelform (SvFF)</span><div class="chip-scroll">' + SPELFORMER.map(s => '<button type="button" class="chip' + (cur === s[0] ? ' on' : '') + '" data-a="spelform" data-k="' + s[0] + '" aria-pressed="' + (cur === s[0]) + '">' + s[1] + '<span class="cnt">' + s[2] + '</span></button>').join('') + '</div>' +
    (sfOf(cur) ? '<p class="sf-info"><b>' + esc(sfOf(cur)[1]) + '</b> · plan ' + esc(sfOf(cur)[3]) + ' · ' + esc(sfOf(cur)[4]) + '</p>' : '') + '</div>';
}
const __contextText = contextText;
contextText = function () { const s = sfOf(lagSf()); return __contextText() + (s ? '\nSpelform enligt SvFF: ' + s[1] + ' (' + s[2] + '), matchplan ' + s[3] + ', ' + s[4] + '. Anpassa ytor efter detta.' : ''); };

/* ---------- Pass: lagring ---------- */
const LS_S = workspaceStorageKey('ovningsfabriken.sess');
let SESS = {};
try { SESS = JSON.parse(localStorage.getItem(LS_S) || '{}') || {}; } catch (e) { SESS = {}; }
const KINDS = [['warm', 'Uppvärmning', 15], ['main', 'Huvudövning', 20], ['game', 'Spel', 20], ['other', 'Övrigt', 10]];
const kindName = k => (KINDS.find(x => x[0] === k) || KINDS[3])[1];
const sessList = () => Object.values(SESS).filter(s => s && !s.removed).sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.updatedAt - a.updatedAt);
const sessTotal = s => s.blocks.reduce((t, b) => t + (Number(b.min) || 0), 0);
const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function persistSess() { try { localStorage.setItem(LS_S, JSON.stringify(SESS)); } catch (e) { } queueCoachSync('sessions', SESS); window.OF_MOLN?.changedLocally(); }
function saveSess(s) { s.updatedAt = Date.now(); SESS[s.id] = s; persistSess(); if (db) db.doc('sessions/' + s.id).set(clone(s)).catch(() => { }); }
function newSess(name) { return { id: 'pass-' + uid(), name: name || 'Träning ' + new Date(todayStr() + 'T12:00').toLocaleDateString('sv-SE', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\.$/, ''), date: todayStr(), teamId: ST.team || '', players: ST.n, gk: ST.gk, focus: '', blocks: [], reflection: '', createdAt: Date.now(), updatedAt: Date.now() }; }
function snapEx(ex) { const x = clone(ex); ['adapting', 'animStatus', 'animErr', 'savedAt', 'removed', 'group', 'pending'].forEach(k => delete x[k]); return x; }
function mkBlock(ex, kind, min) { return { id: 'blk-' + uid(), kind: kind || 'main', min: min || (KINDS.find(k => k[0] === kind) || KINDS[1])[2], ex: snapEx(ex), note: '' }; }
async function syncSess() {
  if (!db) return;
  try {
    const snap = await db.collection('sessions').get(); let changed = false;
    snap.docs.forEach(d => { const r = d.data(); if (!r) return; const l = SESS[d.id]; if (!l || (r.updatedAt || 0) > (l.updatedAt || 0)) { SESS[d.id] = r; changed = true; } });
    /* Skicka pass som bara finns på enheten. Fel räknas – ”Synkat” visas först när alla skickats */
    await Promise.all(Object.keys(SESS).filter(id => !snap.docs.some(d => d.id === id)).map(id => db.doc('sessions/' + id).set(clone(SESS[id]))));
    const sd = await db.doc('plans/season').get(); const r = sd && sd.exists ? sd.data() : null;
    if (r && (r.updatedAt || 0) > ((ST.season || {}).updatedAt || 0)) { ST.season = r; persist(); changed = true; }
    if (changed) { persistSess(); render(); if (SOPEN) openSess(SOPEN, true); }
    SYNC = { state: 'ok', msg: '' }; paintSync();
  } catch (e) { syncFail(e); }
}
window.addEventListener('online', () => { syncSess(); });
function saveSeason() { ST.season.updatedAt = Date.now(); persist(); if (db) db.doc('plans/season').set(clone(ST.season)).catch(() => { }); }

/* hitta övningar som bara finns i ett pass (till exempel anpassade) */
const __findEx10 = findEx;
findEx = function (id) {
  const r = __findEx10(id); if (r) return r;
  for (const s of Object.values(SESS)) for (const b of (s.blocks || [])) if (b.ex && b.ex.id === id) return b.ex;
  if (RUN && RUN.ex && RUN.ex.id === id) return RUN.ex;
  return null;
};
function exPlayers(ex) { const b = ex.fromBank ? bankById(ex.basedOn) : null; if (b) return [b.min, b.max]; const n = ex.players || (getAnim(ex) ? Object.keys(getAnim(ex).labels).length : 0); return n ? [Math.max(2, n - 2), n + 2] : null; }
/* hur många grupper behövs för n spelare, och vad gör de som blir över */
function groupsFor(ex, n) {
  const pr = exPlayers(ex); if (!pr) return { g: 1, sizes: [n], rest: 0, few: false };
  let [mn, mx] = pr; const k = __kitBase(ex); const ap = k ? k.players : 0;
  if (ap && ap < mx) { mx = ap + 1; mn = Math.max(4, Math.min(mn, ap - 2)); }
  if (n < pr[0]) return { g: 1, sizes: [n], rest: 0, few: true };
  if (n <= mx) return { g: 1, sizes: [n], rest: 0, few: false, mn, mx };
  let g = Math.ceil(n / mx); if (Math.floor(n / g) < mn) g = Math.max(1, Math.floor(n / mn));
  let rest = Math.max(0, n - g * mx); const used = n - rest;
  const base = Math.floor(used / g); const sizes = Array.from({ length: g }, (_, i) => base + (i < used - base * g ? 1 : 0));
  if (rest >= Math.max(3, Math.ceil(mn * 0.6))) { sizes.push(rest); rest = 0; }
  return { g: sizes.length, sizes, rest, few: false, mn, mx };
}
const __kitBase = ex => kitOf(ex);
function groupsText(ex, n) {
  const G = groupsFor(ex, n); const pr = exPlayers(ex);
  if (!pr) return '';
  if (G.few) return '<p class="small warn-t">Gjord för ' + pr[0] + '–' + pr[1] + ' spelare, ni är ' + n + '</p>';
  if (G.g === 1 && !G.rest) return '<p class="small muted">Passar ' + n + ' spelare</p>';
  let t = G.g > 1 ? 'Kör ' + G.g + ' grupper parallellt (' + G.sizes.join(' + ') + ' spelare)' : '1 grupp med ' + G.sizes[0] + ' spelare';
  if (G.sizes.length > 1 && G.sizes[G.sizes.length - 1] < G.mn) t += '. Den mindre gruppen: minska ytan och ta bort en försvarare';
  if (G.rest) t += '. ' + G.rest + ' spelare över: de är jokrar eller byter in varannan minut';
  return '<p class="small grp-t">' + t + '</p>';
}
function kitFor(ex, n, session = false) {
  const k = kitOf(ex); if (!k) return null; if (!k.players) return Object.assign({}, k, { players: n });
  const G = groupsFor(ex, n); const r = { a: 0, b: 0, j: G.rest || 0, gk: 0, cones: 0, goals: 0, balls: 0, players: n };
  const sizes = !session && G.g === 1 && !G.few ? [Math.max(n - (G.rest || 0), k.players)] : G.sizes;
  sizes.forEach(sz => {
    const gk = session ? Math.min(sz, k.gk) : k.gk, j = session ? Math.min(sz - gk, k.j) : k.j; const field = Math.max(0, sz - gk - j);
    let a, b; if (Math.abs(k.a - k.b) <= 1) { a = Math.ceil(field / 2); b = field - a; } else if (k.a > k.b) { b = session ? Math.min(field, k.b) : k.b; a = Math.max(0, field - b); } else { a = session ? Math.min(field, k.a) : k.a; b = Math.max(0, field - a); }
    r.a += a; r.b += b; r.j += j; r.gk += gk; r.cones += k.cones; r.goals += k.goals; r.balls += Math.max(k.balls, Math.ceil(sz * 0.75));
  });
  if (!session) r.gk = Math.min(r.gk, Math.max(ST.gk || 0, k.gk));
  return r;
}
function sessKit(s) {
  const tot = { a: 0, b: 0, j: 0, gk: 0, cones: 0, goals: 0, balls: 0, players: 0 }; const n = s.players || ST.n;
  s.blocks.forEach(b => { const k = kitFor(b.ex, n, true); if (k) for (const key in tot) tot[key] = Math.max(tot[key], k[key]); });
  return tot;
}
/* vilka övningar passar som uppvärmning, huvudövning och spel */
function blockFit(b, kind) {
  const c = catOf(b), t = b.type || '';
  if (kind === 'warm') return !/avslut/i.test(b.name) && (c === 'prev' || c === 'lek' || c === 'pass' || (c === 'poss' && /Rondo/.test(t)) || (c === 'duel' && /Lek/.test(t)));
  if (kind === 'game') return /Smålagsspel|Matchlikt|Spelövning med riktning/.test(t) || c === 'spel';
  return !['lek', 'prev'].includes(c);
}

/* ---------- Bygga pass automatiskt (lokalt, fungerar utan AI) ---------- */
const FITS = (b, n) => n >= b.min && n <= b.max;
function pickBy(filter, n, avoid, prefer) {
  let c = BANK.filter(b => filter(b) && !avoid.includes(b.id));
  const fit = c.filter(b => FITS(b, n)); if (fit.length) c = fit;
  const tp = teamProfile();
  if (tp) { const ok = c.filter(b => profOk(b, tp)); if (ok.length) c = ok; c = c.slice().sort((a, b) => profScore(b, tp) - profScore(a, tp)); }
  if (prefer) { const p = c.filter(prefer); if (p.length) c = p; }
  return c.length ? c[Math.floor(Math.random() * Math.min(c.length, 4))] : null;
}
function localBuild(q, dur, n, stage) {
  const used = [];
  let mains = q ? searchBank(q).filter(b => !['lek'].includes(catOf(b))) : [];
  if (stage) mains = mains.length ? mains : BANK.filter(b => b.stage === stage);
  const fitM = mains.filter(b => FITS(b, n)); if (fitM.length) mains = fitM;
  const main1 = mains[0] || pickBy(b => ['poss', 'spel', 'fin', 'press'].includes(catOf(b)), n, used); if (main1) used.push(main1.id);
  const ph = main1 ? main1.phase : 'Anfall';
  const warm = pickBy(b => blockFit(b, 'warm') && catOf(b) !== 'prev', n, used, b => b.phase === ph); if (warm) used.push(warm.id);
  const game = pickBy(b => /Smålagsspel|Matchlikt|Spelövning/.test(b.type), n, used, b => main1 && b.stage === main1.stage) || pickBy(b => catOf(b) === 'spel', n, used); if (game) used.push(game.id);
  const mainMin = Math.max(15, dur - 35);
  const blocks = [];
  if (warm) blocks.push(mkBlock(bankToEx(warm), 'warm', 15));
  if (main1) {
    if (mainMin > 30) { blocks.push(mkBlock(bankToEx(main1), 'main', Math.round(mainMin / 2 / 5) * 5)); const m2 = mains.find(b => !used.includes(b.id)) || pickBy(b => main1 && b.stage === main1.stage, n, used); if (m2) { used.push(m2.id); blocks.push(mkBlock(bankToEx(m2), 'main', mainMin - Math.round(mainMin / 2 / 5) * 5)); } }
    else blocks.push(mkBlock(bankToEx(main1), 'main', mainMin));
  }
  if (game) blocks.push(mkBlock(bankToEx(game), 'game', 20));
  return blocks;
}
let BUILD = null;
async function buildSession(q, opt) {
  if (BUILD?.busy) return null;
  opt = opt || {};
  const dur = opt.dur || ST.passDur || 75; const n = opt.n || ST.n;
  BUILD = { busy: true, q }; if (opt.onBusy) opt.onBusy(); else render();
  const s = newSess(opt.name || (q ? q.slice(0, 1).toUpperCase() + q.slice(1, 60) : 'Nytt pass')); s.focus = q || ''; s.players = n; s.dur = dur;
  if (opt.week) s.week = opt.week;
  const sample = await useCap('sample');
  let done = false;
  if (sample) {
    const list = BANK.filter(b => typeof passOk !== 'function' || passOk(b)).map(b => b.id + '|' + b.name + '|' + catName(catOf(b)) + '|' + b.stage + '|' + b.type + '|' + b.min + '–' + b.max + '|' + b.ages + '|' + b.level).join('\n');
    const prompt = HEAD + MODEL_REF + ideaText() + reflPromptText() + '\n\nTRÄNARENS BEHOV: "' + q + '"' + (opt.context ? '\nBAKGRUND: ' + opt.context : '') + '\nAntal spelare: ' + n + ' (varav ' + ST.gk + ' målvakt' + (ST.gk === 1 ? '' : 'er') + '). Ålder: ' + ST.age + '. Nivå: ' + ST.level + '. Passets längd: ' + dur + ' minuter.' + (sfOf(lagSf()) ? ' Spelform: ' + sfOf(lagSf())[1] + ', plan ' + sfOf(lagSf())[3] + '.' : '') +
      '\n\nÖVNINGSBANK (id|namn|kategori|skede|typ|antal spelare|ålder|nivå):\n' + list +
      '\n\nUPPDRAG: Bygg ETT komplett träningspass ur banken som löser behovet. Struktur: uppvärmning (10–15 min: bara lek, passningsövning, rondo eller Knäkontroll kk1 – aldrig avslut, smålagsspel eller spelövning) → 1–2 huvudövningar som bygger på varandra (från enklare till mer matchlik) → avslutande spel (15–25 min) där temat uppstår. Summan av minuterna ska bli exakt ' + dur + '. Föredra övningar som passar antalet spelare och åldern. Använd bara id som finns i listan. Skriv för varje block en konkret anpassning till just den här gruppen i "adapt": yta i meter, hur många per lag eller grupp och en regel eller ett poängsystem som tvingar fram temat. ' + sharp(n) +
      '\n\nSvara endast med JSON: {"name":"kort namn på passet","focus":"en mening om passets mål","coach":"det viktigaste att coacha idag, högst 20 ord","blocks":[{"kind":"warm|main|game","id":"b01","minutes":15,"why":"högst 15 ord","adapt":"t.ex. 2 rutor 12 × 12 m, 4 mot 2, max två touch – högst 25 ord"}]}';
    try {
      const out = await sample.json(prompt, { cache: false });
      const bl = (Array.isArray(out && out.blocks) ? out.blocks : []).filter(x => x && bankById(String(x.id)) && (typeof passOk !== 'function' || passOk(bankById(String(x.id))))).slice(0, 6);
      if (bl.length >= 2) {
        s.blocks = bl.map(x => { const blk = mkBlock(bankToEx(bankById(String(x.id))), ['warm', 'main', 'game'].includes(x.kind) ? x.kind : 'main', Math.max(5, Math.min(45, Math.round(Number(x.minutes) || 15)))); blk.note = String(x.why || '').slice(0, 160) + (x.adapt ? ' · ' + String(x.adapt).slice(0, 200) : ''); if (blk.kind === 'warm' && !blockFit(bankById(String(x.id)), 'warm')) blk.kind = 'main'; if (blk.kind === 'game' && !blockFit(bankById(String(x.id)), 'game')) blk.kind = 'main'; return blk; });
        if (out.name) s.name = String(out.name).slice(0, 80);
        s.focus = String(out.focus || q).slice(0, 240); s.coach = String(out.coach || '').slice(0, 200); s.ai = true; done = true;
      }
    } catch (e) { BUILD.warn = aiError(e); }
  }
  if (!done) { s.blocks = localBuild(q, dur, n, opt.stage); s.ai = false; }
  if (!s.blocks.length) { BUILD = { err: 'Hittade inga övningar som passar. Prova att beskriva det på ett annat sätt.' }; render(); return null; }
  saveSess(s); BUILD = null; ST.view = 'plan'; ST.planSub = 'pass'; persist(); render(); openSess(s.id);
  toast(done ? 'Passet är klart' : 'Passet är byggt ur banken');
  return s;
}

/* ---------- Startsidan: beskriv problemet ---------- */
function startHeroHTML() {
  const d = ST.passDur || 75;
  let h = '<section class="ai-hero"><div class="ai-hero-in"><span class="label" style="color:rgba(255,255,255,.85)">Snabbt pass</span><h1>Vad behöver ni träna idag?</h1>' +
    '<textarea id="pq" rows="2" maxlength="300" placeholder="t.ex. vi tappar bollen i omställning, eller vi skapar för få målchanser" aria-label="Beskriv vad ni behöver träna">' + esc(ST.pq || '') + '</textarea>' +
    '<div class="ai-opts"><div class="ai-opt"><span>Längd</span><div class="mini-seg">' + [60, 75, 90].map(m => '<button type="button" data-a="passDur" data-v="' + m + '" class="' + (d === m ? 'on' : '') + '">' + m + ' min</button>').join('') + '</div></div>' +
    '<div class="ai-opt"><span>Spelare</span><div class="mini-step"><button type="button" data-a="n" data-d="-1" aria-label="En spelare färre">−</button><b class="num">' + ST.n + '</b><button type="button" data-a="n" data-d="1" aria-label="En spelare till">+</button></div></div></div>' +
    '<button type="button" class="btn big hero-go" data-a="buildPass"' + (BUILD && BUILD.busy ? ' disabled' : '') + '>' + (BUILD && BUILD.busy ? BALL.replace('ball-spin', 'ball-spin sm') + ' Bygger passet …' : IC_SPARK + 'Skapa träningspass') + '</button>' +
    (BUILD && BUILD.err ? '<p class="ai-err">' + esc(BUILD.err) + '</p>' : '') +
    '<p class="ai-note">Uppvärmning, huvudövningar och spel med tider, animationer och materiallista. Du kan ändra allt efteråt.</p></div></section>';
  h += spelformHTML();
  h += '<div class="promo-grid">' + '<label class="promo"><input type="file" id="up-file2" accept="image/*,application/pdf,.pdf" hidden><span class="promo-ic">' + CAM + '</span><span><b>Ladda upp en övning</b><small>Foto, skärmbild, whiteboard eller PDF – sparas under Mina egna övningar.</small></span></label>' +
    '<button type="button" class="promo" data-a="view" data-v="plan"><span class="promo-ic">' + NAV_IC.plan + '</span><span><b>Dina pass och säsong</b><small>' + sessList().length + ' pass · planera teman vecka för vecka</small></span></button></div>';
  h += '<div class="or-line"><span>eller skapa enskilda övningar</span></div>';
  return h;
}

/* ---------- G14/G16: tre tydliga vägar till ett pass ---------- */
function passWaysHTML(empty) {
  if (!empty) return '<div class="pass-ways-mini"><button type="button" class="btn primary" data-a="workspaceCompose">+ Nytt pass</button><button type="button" class="btn" data-a="planSub" data-v="season">Planera säsongen</button></div>';
  const way = (a, v, t, d, primary) => '<button type="button" class="pass-way' + (primary ? ' primary' : '') + '" data-a="' + a + '"' + (v ? ' data-v="' + v + '"' : '') + '><b>' + t + '</b><small>' + d + '</small></button>';
  return (empty ? '<div class="card empty pass-empty"><h3 style="color:var(--ink)">Inga pass än</h3><p>Välj hur du vill börja. Allt går att ändra efteråt.</p></div>' : '')
    + '<div class="pass-ways" role="group" aria-label="Skapa ett pass">'
    + way('workspaceCompose', '', 'Snabbt pass', 'Skriv vad ni ska träna – appen väljer övningar ur banken.', true)
    + way('newPass', '', 'Tomt pass', 'Bygg själv, block för block.')
    + way('view', 'bank', 'Från övningsbanken', 'Leta upp övningar och lägg dem i ett pass.')
    + way('planSub', 'season', 'Planera säsongen', 'Teman vecka för vecka – passen föreslås per vecka.')
    + '</div>';
}
/* ---------- Pass-fliken ---------- */
function planTabHTML() {
  const sub = ST.planSub || 'pass';
  let h = '<div class="of-page-heading"><div><h1>Planering</h1><p>Dina träningspass, säsongen och lagets utveckling.</p></div></div>';
  h += '<div class="seg"><button type="button" data-a="planSub" data-v="pass" class="' + (sub === 'pass' ? 'on' : '') + '">Träningspass</button><button type="button" data-a="planSub" data-v="season" class="' + (sub === 'season' ? 'on' : '') + '">Säsongsplan</button></div>';
  return h + (sub === 'season' ? seasonHTML() : passListHTML());
}
function sessBar(s) {
  const tot = sessTotal(s) || 1;
  return '<div class="sbar" aria-hidden="true">' + s.blocks.map(b => '<span class="k-' + b.kind + '" style="flex:' + (b.min || 1) + '"></span>').join('') + '</div>';
}
function passListHTML() {
  const list = sessList();
  let h = passWaysHTML(!list.length);
  if (!list.length) return h;
  h += '<div class="sess-list">' + list.map(s => {
    const d = new Date(s.date + 'T12:00'); const ds = isNaN(d) ? s.date : d.toLocaleDateString('sv-SE', { weekday: 'short', day: 'numeric', month: 'short' });
    return '<button type="button" class="sess-card" data-a="openSess" data-id="' + s.id + '"><span class="sess-date">' + esc(ds) + (s.week ? ' · v.' + s.week : '') + '</span><b>' + esc(s.name) + '</b><span class="small muted">' + s.blocks.length + ' block · ' + sessTotal(s) + ' min · ' + (s.players || '?') + ' spelare' + (s.completedAt ? ' · Genomfört' : '') + (s.reflection ? ' · reflektion ✓' : '') + '</span>' + sessBar(s) + '</button>';
  }).join('') + '</div>';
  return h;
}

/* ---------- Passvyn ---------- */
let SOPEN = null;
function sessionGoalkeepers(s, n) {
  return Math.min(Math.max(0, n - 2), Math.max(0, Number(s.gk ?? ST.gk) || 0));
}

function sessionBlockSetup(ex, n, gk) {
  const range = exPlayers(ex);
  const grouping = groupsFor(ex, n);
  const kit = kitOf(ex);
  const required = (kit ? kit.gk : Number(ex.gk) || 0) * grouping.g;
  return {
    review: grouping.few || !range || (!kit && !Number.isFinite(ex.gk))
      || grouping.sizes.some(size => size < (grouping.mn || range?.[0] || 0))
      || required > gk,
    groups: groupsText(ex, n),
    goalkeepers: required > gk
      ? '<p class="small warn-t">Upplägget visar ' + required + ' målvakter. Ni har ' + gk + '.</p>'
      : '',
  };
}

function sessionBlockNote(ex, n, gk) {
  const setup = sessionBlockSetup(ex, n, gk);
  return setup.groups + setup.goalkeepers;
}

function attendanceCounts(form) {
  const n = form.elements.players.valueAsNumber;
  const gk = form.elements.goalkeepers.valueAsNumber;
  return Number.isInteger(n) && n >= 2 && n <= 40
    && Number.isInteger(gk) && gk >= 0 && gk <= n - 2 ? { n, gk } : null;
}

/* Vad blocket tränar: ersättare rangordnas efter syftet, inte bara efter hur många som kom.
 * Ett en-mot-en-block och ”Målvakt och två mot tre” ska alltså inte få samma förslag. */
function blockSyfte(ex) {
  const t = ((ex.name || '') + ' ' + (ex.type || '')).toLowerCase(); const st = ex.stage || ''; const k = new Set();
  const cat = ex.fromBank ? exCat(ex) : catOf(ex);
  if (/målvakt|målvak/.test(t)) k.add('mv');
  if (/^duell/.test(ex.type || '') || /\b1 mot 1\b|en mot en|\b2 mot 2\b|två mot två/.test(t)) k.add('duell');
  if (/överlägsen|\b2 mot 1\b|\b3 mot 2\b|två mot ett|tre mot två|\b2 mot 3\b|två mot tre/.test(t)) k.add('overlage');
  if (cat === 'fin' || /avslut|skott|gör mål/.test(t) || st === 'Komma till avslut och göra mål') k.add('avslut');
  if (cat === 'poss' || /rondo|positionsspel|bollinnehav/.test(t)) k.add('innehav');
  if (cat === 'press' || cat === 'def' || ex.phase === 'Försvar') k.add('forsvar');
  if (cat === 'pass' || /passning/.test(t)) k.add('passning');
  if (cat === 'spel' || /smålagsspel|matchlikt|spelövning/.test(t)) k.add('spel');
  if (cat === 'lek' || /^lek|teknik|koordination/.test(t)) k.add('teknik');
  return k;
}
function syftesPoang(a, b) { let p = 0; a.forEach(x => { if (b.has(x)) p += x === 'mv' ? 1 : 2; }); return p; }
function attendanceAlternatives(block, counts, used) {
  const original = block.ex;
  const category = exCat(original);
  const syfte = blockSyfte(original);
  if (!original.stage && !syfte.size) return [];
  return BANK.filter(b => !used.has(b.id) && passOk(b) && blockFit(b, block.kind)
      && (category !== 'prev' || catOf(b) === 'prev')
      && b.phase === original.phase
      && (b.stage === original.stage || syftesPoang(syfte, blockSyfte(b)) >= 2))
    .map(b => ({ b, p: syftesPoang(syfte, blockSyfte(b)) * 3 + (b.stage === original.stage ? 2 : 0) + (b.type === original.type ? 1 : 0) + (FITS(b, counts.n) ? 1 : 0) }))
    .sort((x, y) => y.p - x.p)
    .map(x => bankToEx(x.b))
    .filter(ex => !sessionBlockSetup(ex, counts.n, counts.gk).review)
    .slice(0, 3);
}

function applyAttendance(s, counts, swaps, beslut) {
  const old = { players: s.players || ST.n };
  old.gk = sessionGoalkeepers(s, old.players);
  if (counts.n !== old.players || counts.gk !== old.gk) s.attendanceBase ??= old;
  s.players = counts.n;
  s.gk = counts.gk;
  for (const [block, exercise] of swaps) {
    block.attendanceReplaces = block.attendanceReplaces || block.ex.name;
    block.ex = snapEx(exercise);
    block.note = '';
    delete block.skipPlan; delete block.korAnda;
  }
  for (const [block, v] of (beslut || new Map())) {
    delete block.skipPlan; delete block.korAnda;
    if (v === 'hoppa') block.skipPlan = true;
    if (v === 'behall') block.korAnda = true;
  }
  saveSess(s);
}

function openAttendance(s, onSave) {
  if ($('#attend-dialog')) return;
  const n = s.players || ST.n;
  const gk = sessionGoalkeepers(s, n);
  const dialog = document.createElement('dialog');
  dialog.id = 'attend-dialog';
  dialog.className = 'modal attend-dialog';
  dialog.setAttribute('aria-labelledby', 'attend-title');
  dialog.innerHTML = '<form class="stack"><h2 id="attend-title">Anpassa vid återbud</h2>'
    + '<div class="sess-meta"><label class="meta-i">Spelare totalt<input type="number" name="players" min="2" max="40" required value="' + n + '" autofocus></label>'
    + '<label class="meta-i">Varav målvakter<input type="number" name="goalkeepers" min="0" required value="' + gk + '"></label></div>'
    + '<p class="small muted">Minst två utespelare. Planskisserna visar grundövningarna.</p>'
    + '<p class="small muted attend-status" role="status"></p><div class="stack attend-preview"></div>'
    + '<div class="row"><button type="button" class="btn" data-attend-cancel>Avbryt</button><button type="submit" class="btn primary">Spara ändringar</button></div></form>';
  const form = dialog.querySelector('form');
  const preview = dialog.querySelector('.attend-preview');
  const save = dialog.querySelector('[type="submit"]');
  const status = dialog.querySelector('.attend-status');
  const swaps = new Map();
  const options = new Map();
  const beslut = new Map();
  const referenceBlocks = s.blocks.map(b => [b, b.ex, b.kind]);
  let lastCounts;
  const refresh = () => {
    const total = form.elements.players.valueAsNumber;
    form.elements.goalkeepers.max = Number.isFinite(total) ? Math.max(0, total - 2) : 38;
    const counts = attendanceCounts(form);
    save.disabled = !counts;
    if (!counts) {
      status.textContent = 'Ange 2–40 spelare totalt och kontrollera antalet målvakter.';
      preview.innerHTML = '';
      return;
    }
    if (lastCounts?.n !== counts.n || lastCounts?.gk !== counts.gk) {
      lastCounts = counts;
      options.clear();
      for (const [block, ex] of swaps) {
        if (sessionBlockSetup(ex, counts.n, counts.gk).review) swaps.delete(block);
      }
      for (const block of [...beslut.keys()]) {
        if (!sessionBlockSetup(block.ex, counts.n, counts.gk).review) beslut.delete(block);
      }
    }
    const used = new Set(s.blocks.map(b => b.ex.basedOn).filter(Boolean));
    let reviewCount = 0; let open_ = 0;
    preview.innerHTML = s.blocks.map((b, i) => {
      const selected = swaps.get(b);
      const before = sessionBlockSetup(b.ex, n, gk);
      const after = sessionBlockSetup(selected || b.ex, counts.n, counts.gk);
      const label = selected ? 'Byte valt' : after.review ? 'Se över upplägget'
        : before.groups !== after.groups ? 'Ny gruppindelning eller spelarantal' : 'Samma upplägg';
      if (after.review) reviewCount++;
      let choices = '';
      const val = beslut.get(b);
      if (after.review || selected) {
        if (!options.has(b)) options.set(b, attendanceAlternatives(b, counts, used));
        const otherChoices = options.get(b).filter(ex => ex.id === selected?.id
          || ![...swaps.values()].some(other => other.id === ex.id));
        const alt = otherChoices.map(ex => '<option value="' + esc(ex.id) + '"' + (selected?.id === ex.id ? ' selected' : '')
          + '>' + esc(ex.name) + '</option>').join('');
        if (after.review && !selected) {
          /* Kraven går inte ihop: inget förval. Tränaren väljer byte, att hoppa över eller att behålla ändå. */
          if (!val) open_++;
          choices = '<label class="small">Vad gör ni med ' + esc(b.ex.name) + '?'
            + '<select data-attend-block="' + i + '" required><option value=""' + (val ? '' : ' selected') + ' disabled>Välj</option>'
            + (alt ? '<optgroup label="Byt till">' + alt + '</optgroup>' : '')
            + '<option value="__hoppa"' + (val === 'hoppa' ? ' selected' : '') + '>Hoppa över blocket</option>'
            + '<option value="__behall"' + (val === 'behall' ? ' selected' : '') + '>Behåll ändå, jag anpassar själv</option></select></label>'
            + (otherChoices.length ? '' : '<p class="small muted">Ingen övning i banken med samma syfte går ihop med de här antalen.</p>');
        } else {
          choices = '<label class="small">Reservövning för ' + esc(b.ex.name)
            + '<select data-attend-block="' + i + '"><option value="">Behåll övningen</option>' + alt + '</select></label>';
        }
      }
      return '<section class="card stack"><b>' + esc(b.ex.name) + ' · ' + esc(String(b.min)) + ' min</b>'
        + '<p class="small ' + (after.review ? 'warn-t' : 'muted') + '">' + label + '</p>'
        + choices + (after.groups || '<p class="small muted">Kontrollera spelarantalet mot övningens instruktion.</p>')
        + after.goalkeepers + (selected?.organisation ? '<p class="small">' + esc(selected.organisation) + '</p>' : '') + '</section>';
    }).join('');
    save.disabled = open_ > 0;
    status.textContent = open_ ? 'Välj vad ni gör med ' + (open_ === 1 ? 'blocket' : open_ + ' block') + ' som inte går ihop med de här antalen.'
      : reviewCount ? 'Block att se över: ' + reviewCount
      : s.blocks.length ? 'Alla block har ett förslag för de här antalen.' : 'Passet har inga övningar ännu.';
  };
  dialog.querySelector('[data-attend-cancel]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  form.addEventListener('input', e => { if (e.target.tagName === 'INPUT') refresh(); });
  form.addEventListener('change', e => {
    const index = e.target.dataset.attendBlock;
    if (index === undefined) return;
    const block = s.blocks[Number(index)];
    const choice = options.get(block)?.find(ex => ex.id === e.target.value);
    beslut.delete(block);
    if (choice) swaps.set(block, choice);
    else {
      swaps.delete(block);
      if (e.target.value === '__hoppa') beslut.set(block, 'hoppa');
      if (e.target.value === '__behall') beslut.set(block, 'behall');
    }
    refresh();
    form.querySelector('[data-attend-block="' + Number(index) + '"]')?.focus();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const counts = attendanceCounts(form);
    if (!counts || SESS[s.id] !== s || (!onSave && curSess() !== s)) return;
    if (s.blocks.length !== referenceBlocks.length
      || referenceBlocks.some(([b, ex, kind], i) => s.blocks[i] !== b || b.ex !== ex || b.kind !== kind)) {
      dialog.close();
      if (onSave) onSave();
      else openSess(s.id, true);
      toast('Passet har ändrats. Öppna Återbud igen för aktuella förslag.');
      return;
    }
    applyAttendance(s, counts, swaps, beslut);
    dialog.close();
    if (onSave) onSave();
    else {
      openSess(s.id, true);
      $('[data-a="sessAttend"]')?.focus();
    }
    toast(swaps.size
      ? 'Sparat: ' + counts.n + ' spelare och ' + swaps.size + (swaps.size === 1 ? ' övning bytt' : ' övningar bytta')
      : 'Sparat: ' + counts.n + ' spelare, varav ' + counts.gk + ' målvakter');
  });
  refresh();
  document.body.append(dialog);
  dialog.showModal();
}

function sessHTML(s) {
  const tot = sessTotal(s); const kit = sessKit(s); const n = s.players || ST.n;
  let h = '<div class="det sess" role="dialog" aria-modal="true" aria-label="' + esc(s.name) + '">';
  h += '<div class="det-bar"><button type="button" class="btn sm ghost back" data-a="closeSess">‹ Pass</button><span class="det-bar-t">' + esc(s.name) + '</span><button type="button" class="btn sm ghost danger" data-a="delSess" data-id="' + s.id + '">Ta bort</button></div>';
  h += '<div class="sess-in">';
  h += '<div class="sess-head"><input type="text" class="sess-name" data-sf="name" value="' + esc(s.name) + '" maxlength="80" aria-label="Passets namn">' +
    '<div class="sess-meta"><label class="meta-i"><span class="label">Datum</span><input type="date" data-sf="date" value="' + esc(s.date) + '"></label>' +
    '<div class="meta-i"><span class="label">Spelare idag</span><div class="mini-step dark"><button type="button" data-a="sessN" data-d="-1" aria-label="Färre spelare">−</button><b class="num">' + n + '</b><button type="button" data-a="sessN" data-d="1" aria-label="Fler spelare">+</button></div></div>' +
    '<div class="meta-i"><span class="label">Total tid</span><b class="tot num">' + tot + ' min</b></div></div>' +
    (s.focus ? '<p class="sess-focus">' + esc(s.focus) + '</p>' : '') + (s.coach ? '<p class="sess-coach"><b>Coacha idag:</b> ' + esc(s.coach) + '</p>' : '') +
    sessBar(s) + '</div>';
  h += '<div class="sess-actions"><button type="button" class="btn primary big" data-a="runSess"' + (s.blocks.length ? '' : ' disabled') + '>▶ Kör passet med timer</button>' +
    '<button type="button" class="btn" data-a="sessAttend">Återbud · ' + sessionGoalkeepers(s, n) + ' MV</button>' +
    '<div class="sess-actions-row"><button type="button" class="btn" data-a="printSess">Skriv ut / PDF</button><button type="button" class="btn" data-a="shareSess">Dela</button><button type="button" class="btn" data-a="dlSess">Spara offline</button></div></div>';
  h += '<div class="kit card"><span class="label">Ta med till träningen</span>' + kitItems(kit) + '<p class="small muted">Räknat på det block som kräver mest, eftersom ni kör dem efter varandra.</p></div>';
  h += '<div class="of-section-head"><h2>Passets upplägg</h2><span>' + s.blocks.length + ' block · ' + tot + ' min</span></div>';
  if (!s.blocks.length) h += '<p class="of-pass-empty">Lägg till uppvärmning, huvudövning eller spel för att börja bygga passet.</p>';
  h += '<ol class="blocks of-timeline">';
  let elapsed = 0;
  s.blocks.forEach((b, i) => {
    const start = elapsed;
    elapsed += Number(b.min) || 0;
    const pr = exPlayers(b.ex); const off = pr && n < pr[0];
    h += '<li class="blk k-' + b.kind + '"><div class="blk-top"><span class="blk-kind">' + esc(kindName(b.kind)) + '</span><span class="of-block-time num">' + start + '–' + elapsed + ' min</span><div class="mini-step"><button type="button" data-a="blkMin" data-i="' + i + '" data-d="-5" aria-label="5 minuter kortare">−</button><b class="num">' + b.min + ' min</b><button type="button" data-a="blkMin" data-i="' + i + '" data-d="5" aria-label="5 minuter längre">+</button></div></div>' +
      '<div class="blk-body"><button type="button" class="blk-img" data-a="open" data-id="' + esc(b.ex.id) + '" aria-label="Öppna ' + esc(b.ex.name) + '">' + thumbSVG(b.ex) + '</button><div class="blk-txt"><h3>' + esc(b.ex.name) + '</h3>' + (b.note ? '<p class="small muted">' + (s.attendanceBase &&
        (s.attendanceBase.players !== n || s.attendanceBase.gk !== sessionGoalkeepers(s, n))
        ? '<b>Ursprunglig planering (' + esc(String(s.attendanceBase.players)) + ' spelare, ' + esc(String(s.attendanceBase.gk)) + ' MV):</b> ' : '') + esc(b.note) + '</p>' : '') +
      (b.attendanceReplaces ? '<p class="small muted">Ersätter ' + esc(b.attendanceReplaces) + '</p>' : '') +
      sessionBlockNote(b.ex, n, sessionGoalkeepers(s, n)) +
      (b.adapting ? '<p class="small">' + BALL.replace('ball-spin', 'ball-spin sm') + ' Anpassar till ' + n + ' spelare …</p>' : off ? '<button type="button" class="btn sm primary" data-a="adaptBlk" data-i="' + i + '">' + IC_SPARK + 'Anpassa till ' + n + '</button>' : '') + '</div></div>' +
      '<details class="of-block-edit"><summary>Ändra block</summary><div class="blk-ctl"><div class="mini-seg">' + KINDS.slice(0, 5).map(k => '<button type="button" data-a="blkKind" data-i="' + i + '" data-v="' + k[0] + '" class="' + (b.kind === k[0] ? 'on' : '') + '">' + k[1] + '</button>').join('') + '</div><span class="grow"></span>' +
      '<button type="button" class="icon-b" data-a="blkMove" data-i="' + i + '" data-d="-1" aria-label="Flytta upp"' + (i ? '' : ' disabled') + '>↑</button><button type="button" class="icon-b" data-a="blkMove" data-i="' + i + '" data-d="1" aria-label="Flytta ner"' + (i < s.blocks.length - 1 ? '' : ' disabled') + '>↓</button><button type="button" class="icon-b" data-a="blkDel" data-i="' + i + '" aria-label="Ta bort blocket">✕</button></div></details></li>';
  });
  h += '</ol>';
  h += '<div class="add-row">' + KINDS.slice(0, 5).map(k => '<button type="button" class="btn add-b k-' + k[0] + '" data-a="pickOpen" data-k="' + k[0] + '">+ ' + k[1] + '</button>').join('') + '</div>';
  h += '<section class="card refl"><h3>Efter träningen</h3><p class="small muted">Vad fungerade? Vad behöver ni jobba mer med? AI:n föreslår nästa pass utifrån det du skriver.</p><textarea data-sf="reflection" rows="3" maxlength="800" placeholder="t.ex. bra intensitet i rondon, men vi hittade sällan den tredje spelaren i spelet">' + esc(s.reflection || '') + '</textarea>' +
    '<button type="button" class="btn primary" data-a="nextPass"' + (BUILD && BUILD.busy ? ' disabled' : '') + '>' + (BUILD && BUILD.busy ? BALL.replace('ball-spin', 'ball-spin sm') + ' Bygger nästa pass …' : IC_SPARK + 'Föreslå nästa pass') + '</button></section>';
  h += '</div></div>';
  return h;
}
function openSess(id, keep) {
  const s = SESS[id]; if (!s) return; const was = !!SOPEN; SOPEN = id;
  const root = $('#sess-root'); const sc = keep && root.firstChild ? root.firstChild.scrollTop : 0;
  root.innerHTML = sessHTML(s); document.body.style.overflow = 'hidden'; if (sc) root.firstChild.scrollTop = sc;
  if (!was) { try { history.pushState({ sess: id }, ''); } catch (e) { } }
}
function closeSess(fromPop) { if (!SOPEN) return; SOPEN = null; $('#sess-root').innerHTML = ''; if (!DET && !DR) document.body.style.overflow = ''; if (!fromPop) { try { if (history.state && history.state.sess) history.back(); } catch (e) { } } render(); }
window.addEventListener('popstate', e => { if (!DET && SOPEN && !(e.state && e.state.sess === SOPEN)) closeSess(true); });
function curSess() { return SOPEN && SESS[SOPEN]; }
document.addEventListener('input', e => {
  const k = e.target.dataset && e.target.dataset.sf; if (!k) return; const s = curSess(); if (!s) return;
  s[k] = e.target.value; clearTimeout(saveSess.t); saveSess.t = setTimeout(() => { saveSess(s); const t = $('.sess .det-bar-t'); if (t) t.textContent = s.name; }, 400);
});
async function adaptBlock(i) {
  const s = curSess(); if (!s) return; const b = s.blocks[i]; const n = s.players || ST.n; const gk = sessionGoalkeepers(s, n);
  const sample = await useCap('sample'); if (!sample) { toast('Anpassning kräver AI-funktionen, som inte är tillgänglig här just nu'); return; }
  b.adapting = true; openSess(s.id, true);
  try {
    const out = await sample.json(adaptPrompt(b.ex, n, gk), { cache: false });
    const nx = cleanEx(out, n, gk); if (!nx) throw { code: 'invalid_json' };
    nx.basedOn = b.ex.basedOn || ''; nx.adaptedFrom = b.ex.name;
    try { const an = cleanAnim(await sample.json(animPrompt(nx), { cache: false })); if (an) nx.anim = an; } catch (e) { }
    b.ex = snapEx(nx); toast('Anpassad till ' + n + ' spelare');
  } catch (e) { toast(aiError(e)); }
  delete b.adapting; saveSess(s); if (SOPEN === s.id) openSess(s.id, true);
}

/* ---------- Välj övning till ett block ---------- */
let PICK = null;
function pickHTML() {
  const q = lc(PICK.q || ''); const kind = PICK.kind; const src = PICK.src || 'sug';
  const pref = { warm: ['lek', 'pass', 'poss'], main: ['poss', 'spel', 'fin', 'press', 'duel', 'def', 'pass'], game: ['spel', 'fin', 'press'] }[kind] || [];
  let list = [];
  if (src === 'fav') list = savedList().concat(ownList());
  else { list = BANK.map(b => bankToEx(b)); if (src === 'sug') list = list.filter(ex => blockFit(bankById(ex.basedOn), kind)); }
  if (q) list = list.filter(ex => lc(ex.name + ' ' + (ex.stage || '') + ' ' + (ex.type || '')).includes(q));
  const n = (curSess() || {}).players || ST.n;
  list.sort((a, b) => { const fa = exPlayers(a), fb = exPlayers(b); const ok = r => r && n >= r[0] && n <= r[1] ? 0 : 1; return ok(fa) - ok(fb); });
  let h = '<div class="modal-wrap m2" data-a="m2Bg"><div class="modal pick" role="dialog" aria-modal="true" aria-label="Välj övning"><div class="spread"><h2>' + esc(kindName(kind)) + '</h2><button type="button" class="btn sm ghost" data-a="m2Close">Stäng</button></div>';
  h += '<div class="search-in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="pick-q" placeholder="Sök övning" value="' + esc(PICK.q || '') + '" aria-label="Sök övning"></div>';
  h += '<div class="mini-seg wide">' + [['sug', 'Förslag'], ['all', 'Hela banken'], ['fav', 'Favoriter och egna']].map(([k, l]) => '<button type="button" data-a="pickSrc" data-v="' + k + '" class="' + (src === k ? 'on' : '') + '">' + l + '</button>').join('') + '</div>';
  h += '<div class="pick-list">' + (list.length ? list.slice(0, 60).map(ex => { const pr = exPlayers(ex); const fit = pr && n >= pr[0] && n <= pr[1]; return '<button type="button" class="pick-i" data-a="pickEx" data-id="' + esc(ex.id) + '">' + thumbSVG(ex) + '<span><b>' + esc(ex.name) + '</b><small class="' + (fit ? 'fit' : '') + '">' + (pr ? pr[0] + '–' + pr[1] + ' spelare' : '') + ' · ' + esc(exSource(ex)) + '</small></span></button>'; }).join('') : '<p class="muted">Inga övningar hittades.</p>') + '</div>';
  return h + '</div></div>';
}
function renderPick() { const r = $('#m2-root'); const qf = document.activeElement && document.activeElement.id === 'pick-q'; r.innerHTML = pickHTML(); if (qf) { const i = $('#pick-q'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
document.addEventListener('input', e => { if (e.target.id === 'pick-q' && PICK) { PICK.q = e.target.value; clearTimeout(renderPick.t); renderPick.t = setTimeout(renderPick, 180); } });
function closeM2() { PICK = null; ADDTO = null; $('#m2-root').innerHTML = ''; }

/* ---------- Lägg till i pass (från en övning) ---------- */
let ADDTO = null;
function addToHTML() {
  const ex = findEx(ADDTO.id); if (!ex) return '';
  const list = sessList().slice(0, 8);
  let h = '<div class="modal-wrap m2" data-a="m2Bg"><div class="modal" role="dialog" aria-modal="true" aria-label="Lägg i pass"><div class="spread"><h2>Lägg i pass</h2><button type="button" class="btn sm ghost" data-a="m2Close">Stäng</button></div><p class="muted">' + esc(ex.name) + '</p>';
  h += '<div class="mini-seg wide">' + KINDS.slice(0, 5).map(k => '<button type="button" data-a="addKind" data-v="' + k[0] + '" class="' + (ADDTO.kind === k[0] ? 'on' : '') + '">' + k[1] + '</button>').join('') + '</div>';
  h += '<div class="stack" style="gap:8px"><button type="button" class="btn primary" data-a="addToNew">+ Nytt pass med den här övningen</button>' + list.map(s => '<button type="button" class="sess-card sm" data-a="addToSess2" data-id="' + s.id + '"><b>' + esc(s.name) + '</b><span class="small muted">' + esc(s.date) + ' · ' + s.blocks.length + ' block · ' + sessTotal(s) + ' min</span></button>').join('') + '</div>';
  return h + '</div></div>';
}
const defKind = ex => { const c = exCat(ex); return ['lek', 'pass'].includes(c) ? 'warm' : c === 'spel' ? 'game' : 'main'; };

/* ---------- Kör passet: timer ---------- */
let RUN = null, RUNT = 0, ACTX = null, RUNLOCK = null;
function beep(times) {
  try {
    if (!ACTX) ACTX = new (window.AudioContext || window.webkitAudioContext)();
    for (let k = 0; k < times; k++) { const o = ACTX.createOscillator(), g = ACTX.createGain(); o.type = 'square'; o.frequency.value = 880; o.connect(g); g.connect(ACTX.destination); const t = ACTX.currentTime + k * 0.35; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); o.start(t); o.stop(t + 0.27); }
  } catch (e) { }
  try { if (navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 500]); } catch (e) { }
}
const mmss = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function runStart(sid) {
  const s = SESS[sid]; if (!s || !s.blocks.length) return;
  RUN = { sid, i: 0, left: s.blocks[0].min * 60, running: false, done: false };
  keepRunScreenAwake();
  renderRun();
}
function keepRunScreenAwake() {
  const run = RUN;
  if (!run || RUNLOCK || run.wakePending || !navigator.wakeLock || document.hidden) return;
  run.wakePending = true;
  navigator.wakeLock.request('screen').then(lock => {
    if (RUN !== run) { lock.release().catch(() => {}); return; }
    RUNLOCK = lock;
    lock.addEventListener('release', () => { if (RUNLOCK === lock) RUNLOCK = null; }, { once: true });
  }).catch(() => {}).finally(() => { run.wakePending = false; });
}
function runBlock() { const s = SESS[RUN.sid]; return s && s.blocks[RUN.i]; }
function renderRun() {
  const root = $('#run-root'); if (!RUN) { root.innerHTML = ''; return; }
  const s = SESS[RUN.sid]; const b = runBlock(); RUN.ex = b.ex; const nb = s.blocks[RUN.i + 1];
  const u = 'run-' + RUN.i; const tot = b.min * 60; const pct = Math.max(0, Math.min(1, 1 - RUN.left / tot));
  let h = '<div class="run' + (RUN.done ? ' done' : '') + '" role="dialog" aria-label="Kör passet"><div class="run-in">';
  h += '<div class="run-top"><button type="button" class="run-x" data-a="runClose">Stäng</button><span class="run-k">Block ' + (RUN.i + 1) + ' av ' + s.blocks.length + ' · ' + esc(kindName(b.kind)) + '</span></div>';
  h += '<div class="of-run-current"><span class="of-run-label">Nu</span><h2 class="run-h">' + esc(b.ex.name) + '</h2></div>';
  h += '<div class="run-timer"><div class="run-clock num" id="run-clock" aria-live="off">' + mmss(RUN.left) + '</div><div class="run-prog"><span id="run-prog" style="width:' + (pct * 100).toFixed(1) + '%"></span></div>' +
    (RUN.done ? '<p class="run-alert">' + (nb ? 'Tiden är ute. Nästa: ' + esc(nb.ex.name) : 'Passet är klart.') + '</p>'
      + '<button type="button" class="run-b main" data-a="' + (nb ? 'runNext' : 'workspaceFinish') + '">' + (nb ? 'Gå till nästa block' : 'Markera passet som genomfört') + '</button>' : '') + '</div>';
  h += '<div class="run-ctl" aria-label="Timerkontroller"><button type="button" class="run-b" data-a="runPrev"' + (RUN.i ? '' : ' disabled') + ' aria-label="Föregående block">‹</button><button type="button" class="run-b main" data-a="runToggle">' + (RUN.running ? '❚❚ Paus' : RUN.done ? '↺ Starta om' : '▶ Starta') + '</button><button type="button" class="run-b" data-a="runPlus" aria-label="En minut till">+1</button><button type="button" class="run-b" data-a="runNext"' + (nb ? '' : ' disabled') + ' aria-label="Nästa block">›</button></div>';
  const n = s.players || ST.n;
  const gk = sessionGoalkeepers(s, n);
  if (nb) h += '<p class="run-next of-run-next"><span>Nästa block</span><b>' + esc(nb.ex.name) + '</b><span>' + nb.min + ' min</span></p>';
  h += '<section class="run-setup"><div class="board-k">Ställ upp övningen</div>'
    + '<p>' + n + ' spelare · ' + gk + ' MV</p>' + sessionBlockNote(b.ex, n, gk)
    + (b.ex.organisation ? '<p class="run-org">' + esc(b.ex.organisation) + '</p>' : '')
    + '</section>';
  const animationState = exerciseAnimationState(b.ex);
  if (['reviewed', 'example'].includes(animationState.level)
      && (groupsFor(b.ex, n).g > 1 || Object.keys(getAnim(b.ex)?.labels || {}).length !== n)) {
    h += '<p class="of-run-animation-note">Animationen visar grundövningen. Följ gruppindelningen ovan för dagens pass.</p>';
  }
  h += animBlock(b.ex, u, { noStatus: true });
  if ((b.ex.coachingPoints || []).length) h += '<div><div class="board-k">Tänk på</div><ul class="board-ul">' + b.ex.coachingPoints.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul></div>';
  if (b.ex.rules) h += '<div><div class="board-k">Regler</div><p class="board-p">' + esc(b.ex.rules) + '</p></div>';
  h += '</div></div>';
  root.innerHTML = h; document.body.style.overflow = 'hidden';
}
function runTick() {
  if (!RUN || !RUN.running) return;
  const now = Date.now(); const before = RUN.left; RUN.left -= Math.max(0, now - RUN.last) / 1000; RUN.last = now;
  const b = runBlock(); const c = $('#run-clock'), p = $('#run-prog');
  if (RUN.left <= 0) { RUN.left = 0; RUN.running = false; RUN.done = true; clearInterval(RUNT); beep(3); renderRun(); return; }
  if (c) c.textContent = mmss(RUN.left); if (p) p.style.width = (Math.max(0, 1 - RUN.left / (b.min * 60)) * 100).toFixed(1) + '%';
  if (before > 60 && RUN.left <= 60 && !RUN.warned) { RUN.warned = true; beep(1); }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden || !RUN) return;
  keepRunScreenAwake();
  if (RUN.running) runTick();
});
function runGo(i) { const s = SESS[RUN.sid]; if (i < 0 || i >= s.blocks.length) return; if (ACT && ACT.u.startsWith('run-')) { animPause(); ACT = null; } RUN.i = i; RUN.last = Date.now(); RUN.left = s.blocks[i].min * 60; RUN.done = false; RUN.warned = false; renderRun(); }
function runClose() { clearInterval(RUNT); if (ACT && ACT.u.startsWith('run-')) { animPause(); ACT = null; } RUN = null; $('#run-root').innerHTML = ''; try { if (RUNLOCK) RUNLOCK.release(); } catch (e) { } RUNLOCK = null; if (!SOPEN && !DET) document.body.style.overflow = ''; }

/* ---------- Utskrift, offline-fil och delning ---------- */
function sessDocHTML(s, standalone) {
  const kit = sessKit(s); const d = s.date;
  const kitTxt = [kit.a && kit.a + ' västar lag 1', kit.b && kit.b + ' västar lag 2', kit.j && kit.j + ' jokervästar', kit.gk && kit.gk + ' målvakter', kit.cones && kit.cones + ' koner', kit.goals && kit.goals + ' mål', kit.balls && kit.balls + ' bollar'].filter(Boolean).join(' · ');
  let h = '<div class="pd"><header class="pd-h"><div><h1>' + esc(s.name) + '</h1><p>' + esc(d) + ' · ' + sessTotal(s) + ' min · ' + (s.players || ST.n) + ' spelare' + (sfOf(lagSf()) ? ' · ' + esc(sfOf(lagSf())[1]) : '') + '</p>' + (s.focus ? '<p class="pd-f">' + esc(s.focus) + '</p>' : '') + '</div><div class="pd-kit"><b>Material</b><br>' + esc(kitTxt) + '</div></header>';
  let t = 0;
  s.blocks.forEach((b, i) => {
    const ex = b.ex; const st = t; t += Number(b.min) || 0;
    h += '<section class="pd-b"><div class="pd-img">' + thumbSVG(ex).replace(/var\(--pitch\)/g, '#1F6143').replace(/var\(--pitch-2\)/g, '#22694A').replace(/var\(--bib-a\)/g, '#EA580C').replace(/var\(--bib-b\)/g, '#1D4ED8').replace(/var\(--cone\)/g, '#F2B705') + '</div><div class="pd-t"><div class="pd-k">' + (i + 1) + '. ' + esc(kindName(b.kind)) + ' · ' + b.min + ' min <span>(' + st + '–' + t + ')</span></div><h2>' + esc(ex.name) + '</h2>' +
      (ex.organisation ? '<p>' + esc(ex.organisation) + '</p>' : '') + (ex.rules ? '<p><b>Regler:</b> ' + esc(ex.rules) + '</p>' : '') +
      ((ex.coachingPoints || []).length ? '<ul>' + ex.coachingPoints.slice(0, 4).map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>' : '') +
      ((ex.easier || ex.harder) ? '<p class="pd-v">' + (ex.easier ? '<b>Lättare:</b> ' + esc(ex.easier) + ' ' : '') + (ex.harder ? '<b>Svårare:</b> ' + esc(ex.harder) : '') + '</p>' : '') + '</div></section>';
  });
  h += (s.coach ? '<p class="pd-c"><b>Coacha idag:</b> ' + esc(s.coach) + '</p>' : '') + '<footer class="pd-foot">Övningsfabriken.</footer></div>';
  if (!standalone) return h;
  return '<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(s.name) + '</title><style>' + PD_CSS + 'body{margin:0;padding:16px;font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#fff;color:#111}.pbtn{position:fixed;right:12px;bottom:12px;padding:14px 20px;border-radius:999px;border:0;background:#C2410C;color:#fff;font-weight:700;font-size:16px}@media print{.pbtn{display:none}body{padding:0}}</style></head><body>' + h + '<button class="pbtn" onclick="print()">Skriv ut</button></body></html>';
}
const PD_CSS = '.pd{max-width:780px;margin:0 auto;font-size:12.5px;line-height:1.4;color:#111}.pd h1{font-size:24px;margin:0}.pd h2{font-size:16px;margin:2px 0 4px}.pd p{margin:3px 0}.pd-h{display:flex;justify-content:space-between;gap:16px;border-bottom:3px solid #C2410C;padding-bottom:8px;margin-bottom:10px}.pd-f{font-weight:600}.pd-kit{font-size:11.5px;max-width:250px;background:#f3f3f3;border-radius:8px;padding:6px 8px}.pd-b{display:grid;grid-template-columns:42% 1fr;gap:12px;padding:8px 0;border-bottom:1px solid #ccc;break-inside:avoid}.pd-img svg{width:100%;height:auto;display:block;border-radius:6px}.pd-k{font-weight:700;color:#C2410C;text-transform:uppercase;font-size:11px;letter-spacing:.04em}.pd-k span{color:#555;font-weight:500}.pd ul{margin:4px 0;padding-left:18px}.pd-v{font-size:11.5px;color:#333}.pd-c{margin-top:8px;font-size:13px}.pd-foot{margin-top:10px;font-size:10px;color:#666}';
function sessText(s) {
  const L = [s.name + ' – ' + s.date, sessTotal(s) + ' min · ' + (s.players || ST.n) + ' spelare'];
  if (s.focus) L.push(s.focus);
  let t = 0; s.blocks.forEach((b, i) => { const st = t; t += Number(b.min) || 0; L.push('', (i + 1) + '. ' + kindName(b.kind) + ' (' + st + '–' + t + ' min): ' + b.ex.name); (b.ex.coachingPoints || []).slice(0, 2).forEach(c => L.push('   • ' + c)); });
  const k = sessKit(s); L.push('', 'Material: ' + [k.a && k.a + ' västar lag 1', k.b && k.b + ' västar lag 2', k.cones && k.cones + ' koner', k.goals && k.goals + ' mål', k.balls && k.balls + ' bollar'].filter(Boolean).join(', '));
  return L.join('\n');
}
function shareHTML(s) {
  const txt = sessText(s); const enc = encodeURIComponent(txt);
  return '<div class="modal-wrap m2" data-a="m2Bg"><div class="modal" role="dialog" aria-modal="true" aria-label="Dela passet"><div class="spread"><h2>Dela passet</h2><button type="button" class="btn sm ghost" data-a="m2Close">Stäng</button></div>' +
    '<p class="small muted">Skicka passet som text till ledarkollegor, eller spara det som en fil som går att öppna utan uppkoppling.</p>' +
    '<div class="share-grid"><a class="btn" href="https://wa.me/?text=' + enc + '" target="_blank" rel="noopener">WhatsApp</a><a class="btn" href="sms:?&body=' + enc + '">SMS</a>' + (navigator.share ? '<button type="button" class="btn" data-a="nativeShare">Fler appar</button>' : '') + '<button type="button" class="btn" data-a="copySess">Kopiera text</button><button type="button" class="btn" data-a="dlSess">Spara som fil</button></div>' +
    '<pre class="share-pre">' + esc(txt) + '</pre>' +
    '<p class="small muted">Länken till appen fungerar bara för dem du har delat appen med via Dela-menyn.</p></div></div>';
}

/* Nedladdning: spara en fil på enheten. Fungerar i vanlig webbläsare (tidigare krävdes Claude-miljön). */
async function saveFileOnDevice(fn, data, type) {
  const blob = data instanceof Blob ? data : new Blob([data], { type: type || 'application/octet-stream' });
  const dl = await useCap('downloads');
  if (dl) { try { await dl.save({ filename: fn, data: blob }); return 'saved'; } catch (e) { if (e && e.code === 'declined') return 'declined'; } }
  const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = fn; a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  return 'saved';
}
async function dlSess(s) {
  const html = sessDocHTML(s, true); const fn = (s.name || 'pass').replace(/[^\wåäöÅÄÖ \-]+/g, '').trim().slice(0, 60) + ' ' + s.date + '.html';
  try { const r = await saveFileOnDevice(fn, html, 'text/html'); if (r === 'saved') toast('Filen är sparad – den går att öppna utan uppkoppling'); }
  catch (e) { toast('Kunde inte spara filen här'); }
}
function printSess(s) {
  const root = $('#print-root'); root.innerHTML = '<style>' + PD_CSS + '</style>' + sessDocHTML(s, false);
  document.body.classList.add('printing');
  setTimeout(() => { try { window.print(); } catch (e) { toast('Utskrift stöds inte här – använd Spara offline och skriv ut filen'); } setTimeout(() => document.body.classList.remove('printing'), 800); }, 60);
}
window.addEventListener('afterprint', () => document.body.classList.remove('printing'));

/* ---------- Säsongsplan ---------- */
function isoWeek(d) { d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - day); const y0 = new Date(Date.UTC(d.getUTCFullYear(), 0, 1)); return Math.ceil(((d - y0) / 86400000 + 1) / 7); }
const STEP_TXT = [['Grund', 'Få motståndare, mycket bollkontakt och en tydlig princip'], ['Fördjupning', 'Fler beslut, riktning och samarbete i grupp'], ['Matchlikt', 'Spel där skedet uppstår ofta och belönas'], ['Repetition', 'Testa principen i spel och följ upp']];
const TYPE_ORDER = ['Lek med boll', 'Lek och reaktion', 'Teknik och samarbete', 'Passningsövning', 'Rondo', 'Duell (1 mot 1, 2 mot 2)', 'Positionsspel', 'Överlägsenhet (t.ex. 3 mot 2)', 'Avslutsövning', 'Spelövning med riktning', 'Smålagsspel', 'Matchlikt spel'];
function progression(stage, k, n) {
  let c = BANK.filter(b => b.stage === stage); const fit = c.filter(b => FITS(b, n)); if (fit.length >= k) c = fit;
  const lv = { C: 0, B: 1, A: 2 };
  c.sort((a, b) => (TYPE_ORDER.indexOf(a.type) + lv[a.level] * 2) - (TYPE_ORDER.indexOf(b.type) + lv[b.level] * 2));
  return Array.from({ length: k }, (_, i) => c.length ? c[Math.min(c.length - 1, Math.round(i * (c.length - 1) / Math.max(1, k - 1)))] : null);
}
function stepFor(i, k) { if (k === 1) return STEP_TXT[2]; const r = i / (k - 1); return r < .25 ? STEP_TXT[0] : r < .6 ? STEP_TXT[1] : r < .95 ? STEP_TXT[2] : STEP_TXT[3]; }
var seasonHTML; /* äldre version borttagen, den aktuella definieras längre ner */
/* Antal ISO-veckor i året vi planerar i (2026 har 53). Veckonummer i planen räknas runt efter den sista veckan. */
function ofV() { const d = new Date(); const w = isoWeek(d); let y = d.getFullYear(); if (d.getMonth() === 0 && w >= 52) y--; if (d.getMonth() === 11 && w === 1) y++; return isoWeek(new Date(y, 11, 28)); }
function weekRange(p) { const out = []; let w = p.from; for (let i = 0; i < 26; i++) { out.push(w); if (w === p.to) break; w = (w % ofV()) + 1; } return out; }
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.pf; if (!k) return; ST.perForm = Object.assign({ from: isoWeek(new Date()), to: ((isoWeek(new Date()) + 1) % ofV()) + 1, stage: 'Speluppbyggnad' }, ST.perForm || {}); ST.perForm[k] = Number(e.target.value); persist(); });

/* ---------- Coachning per roll och variationer (i detaljvyn) ---------- */
const roleKey = ex => ex.basedOn || ex.id;
let ROLEBUSY = '';
function roleHTML(ex) {
  const r = (ST.roles || {})[roleKey(ex)];
  const role = (arr, cls) => '<div class="roles ' + cls + '">' + arr.map(x => '<div class="role"><span class="role-n">' + esc(x.role) + '</span><p>' + esc(x.tip) + '</p></div>').join('') + '</div>';
  let h = '<section class="det-sec"><h3>Coachning per roll</h3>';
  if (r) {
    h += '<span class="label">Anfall</span>' + role(r.attack || [], 'att') + '<span class="label">Försvar</span>' + role(r.defence || [], 'def');
    if (!ex.easier && !ex.harder && (r.easier || r.harder)) h += '<div class="ladder">' + (r.easier ? '<div><div class="label">Lättare</div>' + esc(r.easier) + '</div>' : '') + (r.harder ? '<div><div class="label">Svårare</div>' + esc(r.harder) + '</div>' : '') + '</div>';
  } else h += '<p class="small muted">Vad ska 1:a anfallaren tänka på, och vad gör 2:a försvararen? AI:n skriver det utifrån övningen och spelarnas roller' + (!ex.easier && !ex.harder ? ', plus en lättare och en svårare variant' : '') + '.</p><button type="button" class="btn" data-a="mkRoles" data-id="' + esc(ex.id) + '"' + (ROLEBUSY ? ' disabled' : '') + '>' + (ROLEBUSY === roleKey(ex) ? BALL.replace('ball-spin', 'ball-spin sm') + ' Skriver …' : IC_SPARK + 'Skapa coachning per roll') + '</button>';
  return h + '</section>';
}
async function mkRoles(ex) {
  const sample = await useCap('sample'); if (!sample) { toast('AI-funktionen är inte tillgänglig här just nu'); return; }
  ROLEBUSY = roleKey(ex); if (DET) openDet(DET, true);
  const info = { namn: ex.name, skede: ex.phase + ' – ' + ex.stage, organisation: ex.organisation || ex.division, regler: ex.rules, coachpunkter: ex.coachingPoints };
  const prompt = HEAD + MODEL_REF + ideaText() + '\n\nÖVNING: ' + JSON.stringify(info) + '\nÅlder: ' + ST.age + '.\n\nUPPDRAG: Skriv coachning per roll enligt SvFF:s roller för just den här övningen: vad 1:a, 2:a och 3:e anfallare respektive 1:a, 2:a och 3:e försvarare ska göra. Konkret och kort (högst 18 ord per roll): säg var spelaren ska stå eller springa och när, inte bara vad hen ska tänka. ' + sharp(ST.n) + ' Skriv också ett sätt att göra övningen lättare och ett att göra den svårare (till exempel antal touch, ytans storlek eller antal spelare).' +
    '\n\nSvara endast med JSON: {"attack":[{"role":"1:a anfallare","tip":"..."},{"role":"2:a anfallare","tip":"..."},{"role":"3:e anfallare","tip":"..."}],"defence":[{"role":"1:a försvarare","tip":"..."},{"role":"2:a försvarare","tip":"..."},{"role":"3:e försvarare","tip":"..."}],"easier":"...","harder":"..."}';
  try {
    const out = await sample.json(prompt, { cache: false });
    const cl = a => (Array.isArray(a) ? a : []).slice(0, 3).map(x => ({ role: String(x && x.role || '').slice(0, 30), tip: String(x && x.tip || '').slice(0, 200) })).filter(x => x.tip);
    const r = { attack: cl(out.attack), defence: cl(out.defence), easier: String(out.easier || '').slice(0, 240), harder: String(out.harder || '').slice(0, 240), ts: Date.now() };
    if (!r.attack.length && !r.defence.length) throw { code: 'invalid_json' };
    ST.roles = ST.roles || {}; ST.roles[roleKey(ex)] = r; persist();
  } catch (e) { toast(aiError(e)); }
  ROLEBUSY = ''; if (DET) openDet(DET, true);
}
const __detHTML = detHTML;
detHTML = function (ex) {
  let h = __detHTML(ex);
  h = h.replace('<div class="det-actions">', '<div class="det-actions"><button type="button" class="btn primary" data-a="addTo" data-id="' + esc(ex.id) + '">+ Lägg i pass</button>');
  const b = ex.fromBank ? bankById(ex.basedOn) : null;
  const disc = b ? (b.style === 'mine' ? '<p class="disc">Från din egen övningstavla. Texten är formulerad utifrån din bild.</p>' : '<p class="disc"><b>Tolkning:</b> övningen är beskriven med egna ord utifrån källan ovan. Originalet kan skilja sig i detaljer, så kolla källan om du vill köra den exakt.</p>') : '';
  const end = '</div></div></div>'; const at = h.lastIndexOf(end);
  return h.slice(0, at) + roleHTML(ex) + disc + h.slice(at);
};

/* ---------- Navigering, rendering och solläge ---------- */
NAV_IC.plan = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/></svg>';
var renderNav; /* äldre version borttagen, den aktuella definieras längre ner */
function applySun() { document.documentElement.toggleAttribute('data-sun', !!ST.sun); }
const SUN_BTN = () => '<button type="button" class="sun-b' + (ST.sun ? ' on' : '') + '" data-a="togSun" aria-pressed="' + !!ST.sun + '" title="Solläge: hög kontrast för utomhus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><span>Solläge</span></button>';
const __render10 = render;
render = function () {
  applySun();
  const app = $('#app');
  if (ST.view === 'plan') {
    app.className = 'wrap v-plan';
    app.innerHTML = '<header class="top"><div class="brand"><span class="mark">' + APP_LOGO_MARK + '</span><span><b>Övningsfabriken</b><span>Träningsverktyg efter spelets skeden</span></span></div></header>' + planTabHTML();
    renderNav();
  } else {
    __render10();
    if (ST.view === 'make' && (ST.editOpen || !ST.results.length)) { const top = app.querySelector('.top'); if (top) top.insertAdjacentHTML('afterend', startHeroHTML()); }
  }
  const top = app.querySelector('.top'); if (top && !top.querySelector('.sun-b')) top.insertAdjacentHTML('beforeend', SUN_BTN());
  const sub = app.querySelector('.brand span span'); if (sub) sub.textContent = 'Träningsverktyg efter spelets skeden';
};
document.addEventListener('input', e => { if (e.target.id === 'pq') { ST.pq = e.target.value; clearTimeout(persist.t); persist.t = setTimeout(persist, 300); } });
document.addEventListener('change', e => { if (e.target && e.target.id === 'imp-file2') { const f = e.target.files && e.target.files[0]; e.target.value = ''; ST.view = 'draw'; persist(); render(); importPhoto(f); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#attend-dialog')?.open) { if ($('#m2-root').innerHTML) { closeM2(); e.stopImmediatePropagation(); } else if (RUN) { runClose(); e.stopImmediatePropagation(); } else if (SOPEN && !DET && !DR) closeSess(); } }, true);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && RUN && navigator.wakeLock && !RUNLOCK) { try { navigator.wakeLock.request('screen').then(l => RUNLOCK = l).catch(() => { }); } catch (e) { } } });

const __openDet10 = A.open;
Object.assign(A, {
  spelform: el => { ST.spelform = ST.spelform === el.dataset.k ? '' : el.dataset.k; persist(); render(); },
  passDur: el => { ST.passDur = Number(el.dataset.v); persist(); render(); },
  buildPass: () => { const t = $('#pq'); const q = ((t && t.value) || ST.pq || '').trim(); if (q.length < 3) { toast('Beskriv kort vad ni behöver träna'); if (t) t.focus(); return; } ST.pq = q; persist(); buildSession(q); },
  togSun: () => { ST.sun = !ST.sun; persist(); render(); if (SOPEN) openSess(SOPEN, true); },
  planSub: el => { ST.planSub = el.dataset.v; persist(); render(); },
  newPass: () => { const s = newSess(); saveSess(s); render(); openSess(s.id); },
  openSess: el => { if (DET) closeDet(); openSess(el.dataset.id); },
  closeSess: () => closeSess(),
  delSess: el => { const id = el.dataset.id; if (A.delSess.armed === id) { SESS[id] = { id, removed: true, updatedAt: Date.now() }; persistSess(); if (db) db.doc('sessions/' + id).set(SESS[id]).catch(() => { }); A.delSess.armed = null; closeSess(); toast('Passet är borttaget'); } else { A.delSess.armed = id; toast('Tryck på Ta bort igen för att radera passet'); setTimeout(() => { if (A.delSess.armed === id) A.delSess.armed = null; }, 3000); } },
  sessAttend: () => { const s = curSess(); if (s) openAttendance(s); },
  sessN: el => {
    const s = curSess(); if (!s) return;
    s.players = Math.max(2, Math.min(40, (s.players || ST.n) + Number(el.dataset.d)));
    s.gk = sessionGoalkeepers(s, s.players);
    saveSess(s); openSess(s.id, true);
  },
  blkMin: el => { const s = curSess(); const b = s.blocks[+el.dataset.i]; b.min = Math.max(5, Math.min(60, b.min + Number(el.dataset.d))); saveSess(s); openSess(s.id, true); },
  blkKind: el => { const s = curSess(); s.blocks[+el.dataset.i].kind = el.dataset.v; saveSess(s); openSess(s.id, true); },
  blkMove: el => { const s = curSess(); const i = +el.dataset.i, j = i + Number(el.dataset.d); if (j < 0 || j >= s.blocks.length) return; [s.blocks[i], s.blocks[j]] = [s.blocks[j], s.blocks[i]]; saveSess(s); openSess(s.id, true); },
  blkDel: el => { const s = curSess(); s.blocks.splice(+el.dataset.i, 1); saveSess(s); openSess(s.id, true); },
  adaptBlk: el => adaptBlock(+el.dataset.i),
  pickOpen: el => { PICK = { kind: el.dataset.k, src: 'sug', q: '' }; renderPick(); },
  pickSrc: el => { PICK.src = el.dataset.v; renderPick(); },
  pickEx: el => { const s = curSess(); const ex = findEx(el.dataset.id); if (!s || !ex) return; s.blocks.push(mkBlock(ex, PICK.kind)); saveSess(s); closeM2(); openSess(s.id, true); toast('Tillagd: ' + ex.name); },
  m2Close: () => closeM2(),
  m2Bg: (el, e) => { if (e.target === el) closeM2(); },
  addTo: el => { const ex = findEx(el.dataset.id); if (!ex) return; ADDTO = { id: ex.id, kind: defKind(ex) }; $('#m2-root').innerHTML = addToHTML(); },
  addKind: el => { ADDTO.kind = el.dataset.v; $('#m2-root').innerHTML = addToHTML(); },
  addToNew: () => { const ex = findEx(ADDTO.id); const s = newSess(); s.blocks.push(mkBlock(ex, ADDTO.kind)); saveSess(s); closeM2(); if (DET) closeDet(); ST.view = 'plan'; ST.planSub = 'pass'; persist(); render(); openSess(s.id); },
  addToSess2: el => {
    const ex = ADDTO && findEx(ADDTO.id);
    const pass = SESS[el.dataset.id];
    if (!ex || !pass || pass.removed) return;
    pass.blocks.push(mkBlock(ex, ADDTO.kind));
    saveSess(pass);
    closeM2();
    if (DET) closeDet();
    openSess(pass.id);
    toast('Övningen är tillagd.');
  },
  runSess: () => { const s = curSess(); if (s) runStart(s.id); },
  runToggle: () => {
    if (!RUN) return;
    if (RUN.done) { runGo(RUN.i); }
    RUN.running = !RUN.running; if (RUN.running) { RUN.last = Date.now(); clearInterval(RUNT); RUNT = setInterval(runTick, 250); try { if (!ACTX) ACTX = new (window.AudioContext || window.webkitAudioContext)(); ACTX.resume(); } catch (e) { } } else clearInterval(RUNT);
    const b = $('[data-a="runToggle"]'); if (b) b.textContent = RUN.running ? '❚❚ Paus' : '▶ Starta';
  },
  runPlus: () => {
    if (!RUN) return;
    const wasDone = RUN.done;
    RUN.left += 60;
    RUN.done = false;
    if (wasDone) { renderRun(); return; }
    const c = $('#run-clock'), p = $('#run-prog');
    if (c) c.textContent = mmss(RUN.left);
    if (p) p.style.width = (Math.max(0, 1 - RUN.left / (runBlock().min * 60)) * 100).toFixed(1) + '%';
  },
  runNext: () => { const was = RUN.running; runGo(RUN.i + 1); if (was) { RUN.running = false; A.runToggle(); } },
  runPrev: () => { runGo(RUN.i - 1); },
  runClose: () => runClose(),
  printSess: () => { const s = curSess(); if (s) printSess(s); },
  shareSess: () => { const s = curSess(); if (s) $('#m2-root').innerHTML = shareHTML(s); },
  dlSess: () => { const s = curSess(); if (s) dlSess(s); },
  copySess: async () => { const s = curSess(); try { await navigator.clipboard.writeText(sessText(s)); toast('Passet är kopierat'); } catch (e) { toast('Kunde inte kopiera här'); } },
  nativeShare: async () => { const s = curSess(); try { await navigator.share({ title: s.name, text: sessText(s) }); } catch (e) { } },
  nextPass: () => {
    const s = curSess(); if (!s) return; const t = $('.refl textarea'); if (t) { s.reflection = t.value; saveSess(s); }
    const ctx = 'Förra passet "' + s.name + '" (' + s.date + '): ' + s.blocks.map(b => kindName(b.kind) + ': ' + b.ex.name).join('; ') + '. Tränarens reflektion: ' + (s.reflection || 'ingen') + '.';
    buildSession((s.focus || s.name) + (s.reflection ? ' – fortsätt utifrån reflektionen' : ''), { context: ctx, name: 'Nästa pass: ' + (s.focus || s.name).slice(0, 50), onBusy: () => openSess(s.id, true) });
  },
  pfStage: el => { ST.perForm = Object.assign({ from: isoWeek(new Date()), to: ((isoWeek(new Date()) + 1) % ofV()) + 1 }, ST.perForm || {}, { stage: el.dataset.v }); persist(); render(); },
  addPeriod: () => { const F = Object.assign({ from: isoWeek(new Date()), to: ((isoWeek(new Date()) + 1) % ofV()) + 1, stage: 'Speluppbyggnad' }, ST.perForm || {}); ST.season = ST.season || { periods: [] }; ST.season.periods.push({ id: 'per-' + uid(), from: F.from, to: F.to, stage: F.stage }); saveSeason(); render(); toast('Perioden är tillagd'); },
  delPeriod: el => { ST.season.periods = ST.season.periods.filter(p => p.id !== el.dataset.id); saveSeason(); render(); },
  weekPass: async el => {
    const p = ST.season.periods.find(x => x.id === el.dataset.pid); const w = Number(el.dataset.w), i = Number(el.dataset.i); const ws = weekRange(p); const st = stepFor(i, ws.length);
    const s = await buildSession(p.stage + ' – ' + st[0].toLowerCase() + ': ' + st[1].toLowerCase(), { name: p.stage + ' v.' + w + ' (' + st[0] + ')', stage: p.stage, week: w, context: 'Vecka ' + (i + 1) + ' av ' + ws.length + ' i en period med temat ' + p.stage + '. Steg: ' + st[0] + ' – ' + st[1] + '.' });
    if (s) { s.periodId = p.id; s.week = w; saveSess(s); }
  },
  mkRoles: el => { const ex = findEx(el.dataset.id); if (ex) mkRoles(ex); },
});
const __initDb10 = initDb;
initDb = async function () { await __initDb10(); syncSess(); };
applySun();

