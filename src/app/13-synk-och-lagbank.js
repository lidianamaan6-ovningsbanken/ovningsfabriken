/* ---------- v27: synkstatus, egen molnlagring för fler tränare, gemensam lagbank och lagets erfarenhet i AI:n ---------- */
/* Vem tittar? Ägaren sparar som förut (saved, sessions, plans, mx*). Andra som får skriva sparar under data/users/<id>/c/... */
const ME = { owner: false, uid: null };
let SYNC = { state: 'wait', msg: '' };
const PERSONAL = /^(saved|sessions|plans|mxteams|mxmatches|mxforms)(\/|$)/;
const mapPath = p => (!ME.owner && ME.uid && PERSONAL.test(p)) ? 'data/users/' + ME.uid + '/c/' + p : p;
async function whoAmI() {
  const u = await useCap('user'); if (!u) return;
  try { ME.owner = !!(await u.isOwner()); } catch (e) { }
  try { ME.uid = await u.id(); } catch (e) { }
}
function syncLabel() {
  return SYNC.state === 'ok' ? ['ok', 'Synkat'] : SYNC.state === 'err' ? ['err', 'Synkfel'] : SYNC.state === 'local' ? ['local', 'Bara den här enheten'] : null;
}
function paintSync() {
  const l = syncLabel(); document.querySelectorAll('.sync-pill').forEach(e => e.remove()); if (!l) return;
  const t = l[0] === 'ok' ? 'Det du sparar finns på alla dina enheter.' : l[0] === 'err' ? (SYNC.msg || 'Kunde inte synka') + '. Allt finns kvar på den här enheten och synkas när det fungerar igen.' : 'Pass och favoriter sparas i den här webbläsaren.';
  document.querySelectorAll('header.top .brand').forEach(b => b.insertAdjacentHTML('afterend', '<button type="button" class="sync-pill s-' + l[0] + '" data-a="syncInfo" title="' + esc(t) + '" aria-label="' + esc(l[1] + '. ' + t) + '"><i></i><span>' + esc(l[1]) + '</span></button>'));
}
/* Ett lyckat anrop ger bara ”Synkat” innan synken körts första gången. Efter det avgör syncSess() statusen,
   så att en oberoende lyckad läsning inte döljer ett fel i passynken. */
function syncOk() { if (SYNC.state === 'wait') { SYNC = { state: 'ok', msg: '' }; paintSync(); } }
function syncFail(e) {
  const c = (e && e.code) || '';
  if (!ME.owner && c === 'invalid_argument') { if (SYNC.state !== 'local') { SYNC = { state: 'local', msg: '' }; paintSync(); } return; }
  const msg = c === 'quota_exceeded' || c === 'resource_exhausted' ? 'Lagringen är full' : c === 'invalid_argument' ? 'Molnet tog inte emot ändringen' : 'Ingen kontakt med molnet just nu';
  if (SYNC.state !== 'err') { SYNC = { state: 'err', msg }; paintSync(); toast(msg + ' – sparat på den här enheten.'); }
}
const _ok = x => (syncOk(), x), _bad = e => { syncFail(e); throw e; };
function wrapRef(r) { return { id: r.id, path: r.path, get: () => r.get().then(_ok, _bad), set: d => r.set(d).then(_ok, _bad), update: d => r.update(d).then(_ok, _bad), delete: () => r.delete().then(_ok, _bad), onSnapshot: (a, b) => r.onSnapshot(a, b) }; }
function wrapCol(c) { return { path: c.path, get: () => c.get().then(_ok, _bad), doc: id => wrapRef(c.doc(id)), onSnapshot: (a, b) => c.onSnapshot(a, b) }; }
function wrapDb(raw) { return { raw, doc: p => wrapRef(raw.doc(mapPath(p))), collection: p => wrapCol(raw.collection(mapPath(p))) }; }

/* ---------- Lagbanken: övningar och pass som tränarna delar med varandra ---------- */
let TEAM = {}, TEAM_ON = false;
function initTeam() {
  if (!db || TEAM_ON) return; TEAM_ON = true;
  try {
    db.raw.collection('team').onSnapshot(snap => {
      const m = {}; snap.docs.forEach(d => { const x = d.data(); if (x && (x.kind === 'ex' || x.kind === 'sess')) m[d.id] = x; });
      TEAM = m; if (ST.view === 'saved' && !DET && !SOPEN) render();
    }, () => { });
  } catch (e) { }
}
const lbList = kind => Object.entries(TEAM).filter(([, x]) => x.kind === kind && x[kind]).sort((a, b) => (b[1].sharedAt || 0) - (a[1].sharedAt || 0));
const teamDocId = (kind, id) => (kind + '-' + String(id)).replace(/[^\w-]/g, '_').slice(0, 120);
function teamEx(id) { const t = TEAM[teamDocId('ex', id)]; return t ? t.ex : null; }
function cleanSess(s) {
  const x = clone(s); ['refl', 'reflection', 'reflNote', 'rpe', 'week', 'time'].forEach(k => delete x[k]);
  (x.blocks || []).forEach(b => { if (b.ex) delete b.ex.adapting; }); return x;
}
async function teamShare(kind, obj) {
  if (!db) { toast('Logga in på claude.ai för att dela med laget'); return; }
  const id = teamDocId(kind, obj.id);
  const data = { kind, sharedAt: Date.now(), by: ME.uid || '' };
  data[kind] = kind === 'sess' ? cleanSess(obj) : (o => { delete o.adapting; return o; })(clone(obj));
  try { await db.raw.doc('team/' + id).set(data); toast(kind === 'sess' ? 'Passet finns nu i Lagbanken' : 'Övningen finns nu i Lagbanken'); }
  catch (e) { toast(e && e.code === 'invalid_argument' ? 'Du kan läsa Lagbanken men inte dela. Be ägaren bjuda in dig som redigerare.' : 'Kunde inte dela just nu – försök igen'); }
}
function teamHTML() {
  const ex = lbList('ex'), ss = lbList('sess');
  let h = '<section class="sec team-sec"><div class="sec-head"><span class="sec-bar" style="--c:var(--pitch)"></span><div class="grow"><h2>Lagbanken <span class="cnt num">' + (ex.length + ss.length) + '</span></h2>' +
    '<p class="small muted">Övningar och pass som tränarna i klubben delar. Skriv inga spelarnamn i det du delar. Reflektioner och betyg följer aldrig med.</p></div></div>';
  if (!db) return '';
  if (!ex.length && !ss.length) return h + '<div class="card empty"><p>Inget delat än. Öppna ett pass och tryck <b>Dela</b> → <b>Dela med laget</b>, eller tryck <b>Dela med laget</b> på en övning.</p></div></section>';
  if (ss.length) h += '<div class="sess-list">' + ss.map(([id, x]) => { const s = x.sess; const tot = (s.blocks || []).reduce((a, b) => a + (b.min || 0), 0); const mine = ME.owner || (x.by && x.by === ME.uid);
    return '<div class="sess-card sm team-sess"><span class="sess-date">Delat pass · ' + tot + ' min · ' + (s.blocks || []).length + ' block</span><b>' + esc(s.name || 'Pass') + '</b>' + (s.focus ? '<span class="small muted">' + esc(String(s.focus).slice(0, 140)) + '</span>' : '') +
      '<div class="row"><button type="button" class="btn sm primary" data-a="teamUse" data-id="' + esc(id) + '">Kopiera till mina pass</button>' + (mine ? '<button type="button" class="btn sm ghost danger" data-a="teamDel" data-id="' + esc(id) + '">Ta bort ur Lagbanken</button>' : '') + '</div></div>'; }).join('') + '</div>';
  if (ex.length) h += '<div class="tiles">' + ex.map(([, x]) => exTile(x.ex)).join('') + '</div>';
  return h + '</section>';
}

/* Koppla in: hitta delade övningar, knappar i detaljvy och pass, sektion i Sparat */
const __findEx27 = findEx;
findEx = function (id) { return __findEx27(id) || teamEx(id); };
const __detHTML27 = detHTML;
detHTML = function (ex) {
  const h = __detHTML27.apply(this, arguments); if (!ex || !ex.id) return h;
  return h.replace(/(data-a="copy"[^>]*>[^<]*<\/button>)/, '$1<button type="button" class="btn" data-a="teamShareEx" data-id="' + esc(ex.id) + '">Dela med laget</button>');
};
const __sessHTML27 = sessHTML;
sessHTML = function (s) {
  const h = __sessHTML27.apply(this, arguments); if (!s || !s.id) return h;
  return h.replace('data-a="shareSess">Dela</button>', 'data-a="shareSess">Dela …</button>');
};
const __render27 = render;
render = function () {
  __render27.apply(this, arguments);
  if (ST.view === 'saved' && ST.savedSub === 'club' && db) { const box = $('#saved-club'); if (box) box.innerHTML = teamHTML(); }
  paintSync();
};
Object.assign(A, {
  syncInfo: el => toast(el.getAttribute('title') || ''),
  teamShareEx: el => {
    const id = el.dataset.id; const ex = findEx(id); if (!ex) return;
    if (A.teamShareEx.armed !== id) { A.teamShareEx.armed = id; el.textContent = 'Tryck igen för att dela'; return; }
    A.teamShareEx.armed = null; el.textContent = 'Delad med laget'; el.disabled = true; teamShare('ex', ex);
  },
  teamShareSess: el => {
    const s = SESS[el.dataset.id]; if (!s) return;
    if (A.teamShareSess.armed !== s.id) { A.teamShareSess.armed = s.id; el.textContent = 'Inga spelarnamn med? Tryck igen'; return; }
    A.teamShareSess.armed = null; el.textContent = 'Delad med laget'; el.disabled = true; teamShare('sess', s);
  },
  teamUse: el => {
    const x = TEAM[el.dataset.id]; if (!x || !x.sess) return;
    const n = newSess(x.sess.name); const c = clone(x.sess);
    Object.assign(n, c, { id: n.id, date: n.date, createdAt: Date.now(), updatedAt: Date.now(), reflection: '' });
    saveSess(n); ST.view = 'plan'; ST.planSub = 'pass'; persist(); render(); openSess(n.id); toast('Passet finns nu bland dina pass');
  },
  teamDel: el => {
    const id = el.dataset.id; if (A.teamDel.armed !== id) { A.teamDel.armed = id; el.textContent = 'Tryck igen för att ta bort'; return; }
    A.teamDel.armed = null; if (db) db.raw.doc('team/' + id).delete().then(() => toast('Borttaget ur Lagbanken'), () => toast('Kunde inte ta bort'));
  },
});

/* ---------- Lagets erfarenhet in i AI:n: betyg från reflektionerna styr nästa pass ---------- */
function reflPromptText() {
  let r; try { r = teamRatings(); } catch (e) { return ''; }
  const good = [], bad = [];
  Object.entries(r || {}).forEach(([id, o]) => { if (!bankById(id)) return; if (o.up > o.down && o.up >= 1) good.push(id); else if (o.down > o.up) bad.push(id); });
  const pat = ST.patterns && ST.patterns.items && ST.patterns.items.length ? '\nMönster från reflektionerna: ' + ST.patterns.items.join(' ') : '';
  if (!good.length && !bad.length && !pat) return '';
  return '\n\nLAGETS ERFARENHET (från tränarens reflektioner efter tidigare pass):' +
    (good.length ? '\nFungerade bra – välj gärna igen eller bygg vidare på: ' + good.slice(0, 25).join(', ') + '.' : '') +
    (bad.length ? '\nFungerade dåligt – undvik om det finns andra som passar: ' + bad.slice(0, 25).join(', ') + '.' : '') + pat;
}

