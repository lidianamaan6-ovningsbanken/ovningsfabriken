/* ===== Delad matchdag: en ledare loggar, övriga följer =====
 * Kräver databasändringen 0016_delad_matchdag.sql. Finns den inte syns ingenting av det här – appen fungerar som förut.
 * – "Dela med lagets ledare" på matchen. Laget = det lag du har valt i appen, klubben = din klubb.
 * – Den som öppnar Matchdagen först blir redigerare. Öppnar en kollega samtidigt ser kollegan läget (ställning, klocka,
 *   vilka som är på planen, speltid) men kan inte logga – inga dubbla mål eller byten.
 * – Redigeraren släpps efter 2 minuter utan kontakt. Kollegan kan också ta över direkt (appen frågar först).
 * – Utan nät loggar redigeraren vidare på sin enhet och skickar läget när nätet är tillbaka. */
let DL_AV = false;            /* databasändringen är inte gjord: dölj allt */
const DLS = {};               /* per match: { mine, email, active, at } */
let DL_LISTA = null, DL_LISTA_AT = 0, DL_POLL = null, DL_HB = null;
const DL_DELAD = id => String(id || '').startsWith('delad-');
function dlCtx() {
  const M = window.OF_MOLN; const c = typeof coachClub === 'function' ? coachClub() : null; const t = clubTeam();
  if (DL_AV || !M || typeof M.rpc !== 'function' || !M.state || !M.state.user || !c || !t) return null;
  return { M, cid: c.id, tid: t.id };
}
const dlSaknas = e => /PGRST202|42883|42P01|Could not find the function|does not exist/i.test(String((e && (e.code + ' ' + e.message)) || e));
async function dlRpc(fn, args) {
  const M = window.OF_MOLN; if (!M || typeof M.rpc !== 'function') throw new Error('offline');
  try { return await M.rpc(fn, args); } catch (e) { if (dlSaknas(e)) { DL_AV = true; } throw e; }
}
const dlNamn = e => e ? String(e).split('@')[0] : 'En annan ledare';
function dlData(m) { const x = clone(m); delete x.share; delete x.shareRo; delete x.removed; delete x.draft; x.id = m.shareRo ? m.shareRo.mid : m.id; return x; }
const dlRef = m => m.shareRo ? { cid: m.shareRo.cid, mid: m.shareRo.mid } : m.share ? { cid: m.share.cid, mid: m.id } : null;

/* ---------- Matchdagen-kortet ---------- */
function dlKort(m) {
  const day = $('#match-root .m-day'); if (!day || !m || m.draft || (typeof LSF !== 'undefined' && LSF && LSF.id === m.id)) return;
  const ctx = dlCtx(); if (!ctx) return;
  const s = DLS[m.id];
  if (!m.share) day.insertAdjacentHTML('beforeend', '<div class="dl-rad"><button type="button" class="btn sm ghost" data-a="dlDela">Dela med lagets ledare</button><span class="tiny muted">En ledare loggar, de andra följer matchen. Inga dubbla mål eller byten.</span></div>');
  else day.insertAdjacentHTML('beforeend', '<div class="dl-rad"><span class="small">Delad med lagets ledare' + (s && s.active && !s.mine ? ' · <b>' + esc(dlNamn(s.email)) + ' loggar just nu</b>' : s && s.mine ? ' · du loggar' : '') + '</span><button type="button" class="link-b" data-a="dlSluta">Sluta dela</button></div>');
}
const __openMatchDl = openMatch;
openMatch = function (id) { const r = __openMatchDl.apply(this, arguments); try { dlKort(MX.matches[id] || MX_DRAFT[id]); } catch (e) { console.error(e); } return r; };

/* ---------- Matchlistan: matcher som kollegor delat ---------- */
async function dlHamtaLista(tvinga) {
  if (!dlCtx() || (!tvinga && Date.now() - DL_LISTA_AT < 60000)) return;
  DL_LISTA_AT = Date.now();
  try { const L0 = await dlRpc('my_shared_matches'); const L = Array.isArray(L0) ? L0 : []; const ny = JSON.stringify(L); if (ny !== JSON.stringify(DL_LISTA)) { DL_LISTA = L; if (ST.view === 'match' && !MOPEN && !LIVE) render(); } }
  catch (e) { if (DL_AV && DL_LISTA) { DL_LISTA = null; } }
}
const __matchTabDl = matchTabHTML;
matchTabHTML = function () {
  let h = __matchTabDl.apply(this, arguments); setTimeout(() => dlHamtaLista(), 0);
  const L = (Array.isArray(DL_LISTA) ? DL_LISTA : []).filter(x => !x.owned && x.date && x.date >= addDays(todayStr(), -2));
  if (!L.length || !dlCtx()) return h;
  return h + '<section class="dl-lista" aria-labelledby="dl-h"><h2 id="dl-h">Delade av lagets ledare</h2>' + L.map(x => '<div class="dl-m"><div><b>' + esc(x.opp ? 'Mot ' + x.opp : 'Match') + '</b><span class="small muted"> · ' + esc(typeof fdDatum === 'function' ? fdDatum(x.date) : x.date) + (x.editor_email ? ' · ' + esc(dlNamn(x.editor_email)) + ' loggar' : '') + '</span></div><button type="button" class="btn sm" data-a="dlFolj" data-c="' + esc(x.club_id) + '" data-m="' + esc(x.match_id) + '">Följ matchen</button></div>').join('') + '</section>';
};

/* ---------- Bara läsa: kollegan loggar ---------- */
function dlLasVy(on) {
  if (!LIVE) return; LIVE.ro = !!on;
  if (on) { const m = MX.matches[LIVE.id]; if (m && m.live) m.live.running = false; clearInterval(LIVET); dlStartaPoll(); }
  renderLive();
}
const __renderLiveDl = renderLive;
renderLive = function () {
  const r = __renderLiveDl.apply(this, arguments);
  if (!LIVE) return r; const m = MX.matches[LIVE.id]; const ref = m && dlRef(m); if (!ref) return r;
  const live = $('#live-root .live'); if (!live) return r; const s = DLS[m.id] || {};
  if (LIVE.ro) {
    live.classList.add('dl-ro-on');
    live.querySelectorAll('button[data-a]').forEach(b => { if (!/^(liveClose|dlTaOver|halfClose)$/.test(b.dataset.a)) { b.disabled = true; b.setAttribute('aria-disabled', 'true'); } });
    live.querySelectorAll('input,textarea,select').forEach(i => { i.disabled = true; });
    const vem = s.active ? esc(dlNamn(s.email)) + ' loggar matchen.' : 'Ingen loggar just nu.';
    live.querySelector('.run-top')?.insertAdjacentHTML('afterend', '<div class="dl-ro" role="status"><b>' + vem + '</b> Du ser läget här – det uppdateras var 10:e sekund.' + (s.at ? ' <span class="tiny">Senast ' + new Date(s.at).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '.</span>' : '') + ' <button type="button" class="btn sm" data-a="dlTaOver">' + (s.active ? 'Ta över loggningen' : 'Börja logga') + '</button></div>');
  } else if (s.mine) live.querySelector('.run-top')?.insertAdjacentHTML('afterend', '<p class="tiny dl-du">Du loggar. Lagets andra ledare ser läget men kan inte ändra.' + (s.offline ? ' <b>Ingen kontakt just nu – skickas när nätet är tillbaka.</b>' : '') + '</p>');
  return r;
};
const __liveTapDl = FIELD_H.live.tap;
FIELD_H.live.tap = function () { if (LIVE && LIVE.ro) return; return __liveTapDl.apply(this, arguments); };
document.addEventListener('pointerdown', e => { if (LIVE && LIVE.ro && e.target.closest && e.target.closest('#live-root [data-bench], #live-root .lv-field')) { e.stopPropagation(); e.preventDefault(); } }, true);

function dlTillampa(m, row) {
  const d = row && row.data; DLS[m.id] = { mine: !!row.mine, email: row.editor_email, active: !!row.editor_active, at: Date.now() };
  if (d && d.live && !row.mine) { m.live = d.live; m.live.running = false; if (d.obs) m.obs = d.obs; if (!DL_DELAD(m.id)) saveMxRaw(m); }
}
async function dlHamta(m) {
  const ref = dlRef(m); if (!ref) return null;
  const row = await dlRpc('get_shared_match', { cid: ref.cid, mid: ref.mid }); if (!row) return null;
  dlTillampa(m, row); return row;
}
function dlStartaPoll() {
  clearInterval(DL_POLL);
  DL_POLL = setInterval(async () => {
    if (!LIVE || !LIVE.ro) { clearInterval(DL_POLL); return; }
    const m = MX.matches[LIVE.id]; if (!m) return;
    try { await dlHamta(m); if (LIVE && LIVE.ro) renderLive(); } catch (e) { }
  }, 10000);
}
function dlStartaHjartslag(m) {
  clearInterval(DL_HB); const ref = dlRef(m);
  DL_HB = setInterval(async () => {
    if (!LIVE || LIVE.ro || !DLS[m.id] || !DLS[m.id].mine) { clearInterval(DL_HB); return; }
    try { const ok = await dlRpc('push_match', { cid: ref.cid, mid: ref.mid, d: null }); if (!ok) dlTagenOver(m); else if (DLS[m.id].offline) { DLS[m.id].offline = false; dlSkicka(m, true); } }
    catch (e) { if (!DL_AV && DLS[m.id]) { DLS[m.id].offline = true; } }
  }, 30000);
}
async function dlTagenOver(m) {
  const s = DLS[m.id] = DLS[m.id] || {}; s.mine = false;
  try { await dlHamta(m); } catch (e) { }
  toast((s.email ? dlNamn(s.email) : 'En annan ledare') + ' har tagit över loggningen');
  if (LIVE && LIVE.id === m.id) dlLasVy(true);
}

/* ---------- Redigeraren skickar läget ---------- */
const saveMxRaw = (m) => { m.updatedAt = Date.now(); MX.matches[m.id] = m; persistMx(); };
function dlSkicka(m, nu) {
  const ref = dlRef(m); if (!ref || !DLS[m.id] || !DLS[m.id].mine) return;
  clearTimeout(dlSkicka['t' + m.id]);
  dlSkicka['t' + m.id] = setTimeout(async () => {
    try { const ok = await dlRpc('push_match', { cid: ref.cid, mid: ref.mid, d: dlData(m) }); if (!ok) dlTagenOver(m); else if (DLS[m.id].offline) { DLS[m.id].offline = false; if (LIVE) renderLive(); } }
    catch (e) { if (!DL_AV && DLS[m.id] && !DLS[m.id].offline) { DLS[m.id].offline = true; if (LIVE) renderLive(); } }
  }, nu ? 0 : 2500);
}
const __saveMxDl = saveMx;
saveMx = function (kind, o) {
  if (kind === 'matches' && o && DL_DELAD(o.id)) { o.updatedAt = Date.now(); MX.matches[o.id] = o; dlSkicka(o); return; }
  const r = __saveMxDl.apply(this, arguments);
  if (kind === 'matches' && o && o.share) dlSkicka(o);
  return r;
};
/* Matcher man följer hos en kollega sparas aldrig i ens egna matcher */
const __persistMxDl = persistMx;
persistMx = function () {
  const ut = Object.keys(MX.matches).filter(DL_DELAD); const spar = ut.map(k => MX.matches[k]); ut.forEach(k => delete MX.matches[k]);
  try { return __persistMxDl.apply(this, arguments); } finally { ut.forEach((k, i) => { MX.matches[k] = spar[i]; }); }
};

/* ---------- Öppna och stänga Matchdagen ---------- */
const __liveOpenDl = liveOpen;
liveOpen = function (m) {
  const r = __liveOpenDl.apply(this, arguments);
  const ref = dlRef(m);
  if (ref && dlCtx()) (async () => {
    try {
      const row = await dlRpc('claim_match', { cid: ref.cid, mid: ref.mid, force: false });
      if (!LIVE || LIVE.id !== m.id) return;
      if (row && row.mine) { DLS[m.id] = { mine: true, email: row.editor_email, active: true, at: Date.now() }; dlStartaHjartslag(m); dlSkicka(m, true); renderLive(); }
      else if (row) { dlTillampa(m, row); dlLasVy(true); }
    } catch (e) { if (!DL_AV) { DLS[m.id] = { mine: true, offline: true }; renderLive(); } }
  })();
  return r;
};
const __liveCloseDl = liveClose;
liveClose = function () {
  const id = LIVE && LIVE.id; const m = id && MX.matches[id]; const ref = m && dlRef(m); const mine = id && DLS[id] && DLS[id].mine;
  clearInterval(DL_POLL); clearInterval(DL_HB);
  if (ref && mine) { const d = dlData(m); dlRpc('push_match', { cid: ref.cid, mid: ref.mid, d }).catch(() => { }).finally(() => dlRpc('release_match', { cid: ref.cid, mid: ref.mid }).catch(() => { })); }
  if (id && DLS[id]) DLS[id].mine = false;
  const r = __liveCloseDl.apply(this, arguments);
  if (id && DL_DELAD(id)) { delete MX.matches[id]; if (ST.view === 'match' && !MOPEN) render(); }
  return r;
};
const __liveEndDl = A.liveEnd;
A.liveEnd = el => {
  const id = LIVE && LIVE.id; if (!id || !DL_DELAD(id)) return __liveEndDl(el);
  const m = MX.matches[id]; m.live.running = false; m.live.ended = true; clearInterval(LIVET); dlSkicka(m, true);
  setTimeout(() => liveClose(), 50); toast('Matchen är avslutad – ägaren av matchen ser resultatet');
};

Object.assign(A, {
  dlDela: async () => {
    const m = curM(); const ctx = dlCtx(); if (!m || !ctx) return; if (m.draft) { toast('Spara matchen först'); return; }
    try { await dlRpc('share_match', { cid: ctx.cid, mid: m.id, tid: ctx.tid, d: dlData(m) }); m.share = { cid: ctx.cid, tid: ctx.tid }; saveMx('matches', m); openMatch(m.id, true); toast('Lagets ledare kan nu följa matchen'); }
    catch (e) { toast(DL_AV ? 'Delad matchdag är inte aktiverad än' : 'Kunde inte dela just nu – försök igen'); if (DL_AV) openMatch(m.id, true); }
  },
  dlSluta: async () => {
    const m = curM(); if (!m || !m.share) return; if (!confirm('Sluta dela matchen? Kollegorna ser den inte längre.')) return;
    try { await dlRpc('unshare_match', { cid: m.share.cid, mid: m.id }); } catch (e) { }
    delete m.share; delete DLS[m.id]; saveMx('matches', m); openMatch(m.id, true);
  },
  dlFolj: async el => {
    const cid = el.dataset.c, mid = el.dataset.m;
    try {
      const row = await dlRpc('get_shared_match', { cid, mid }); if (!row || !row.data) { toast('Matchen finns inte längre'); return; }
      const m = Object.assign(clone(row.data), { id: 'delad-' + cid + '-' + mid, shareRo: { cid, mid }, removed: true });
      if (!m.live) liveInit(m);
      MX.matches[m.id] = m; dlTillampa(m, row);
      LIVE = { id: m.id, selS: null, selB: null, ro: true }; renderLive(); dlStartaPoll();
      if (!row.editor_active) toast('Ingen loggar matchen just nu – tryck Börja logga om du ska föra den');
    } catch (e) { toast('Kunde inte hämta matchen just nu'); }
  },
  dlTaOver: async () => {
    const m = LIVE && MX.matches[LIVE.id]; const ref = m && dlRef(m); if (!ref) return; const s = DLS[m.id] || {};
    if (s.active && !confirm(dlNamn(s.email) + ' loggar matchen. Ta över? Då slutar deras telefon att logga.')) return;
    try {
      await dlHamta(m);
      const row = await dlRpc('claim_match', { cid: ref.cid, mid: ref.mid, force: true });
      if (!row || !row.mine) { toast('Kunde inte ta över'); return; }
      DLS[m.id] = { mine: true, email: row.editor_email, active: true, at: Date.now() };
      clearInterval(DL_POLL); LIVE.ro = false; dlStartaHjartslag(m); renderLive(); toast('Du loggar nu matchen');
    } catch (e) { toast('Kunde inte ta över just nu'); }
  },
});
(function () {
  const css = document.createElement('style');
  css.textContent = '.dl-rad{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin-top:10px}.dl-ro{margin:6px 0 10px;padding:10px;border-radius:10px;background:#fff3cd;color:#3d2e00;font-size:14px}.dl-ro .btn{margin-top:6px}'
    + '.dl-du{margin:4px 0 8px;opacity:.9}.dl-ro-on .lv-grid,.dl-ro-on .qn,.dl-ro-on .rw-txt,.dl-ro-on .lv-set,.dl-ro-on .lv-mal,.dl-ro-on .lv-ctl,.dl-ro-on .lv-score button{pointer-events:none}.dl-ro-on .lv-ctl,.dl-ro-on .qn,.dl-ro-on .rw-txt,.dl-ro-on .lv-end{opacity:.45}'
    + '.dl-lista{margin:16px 0}.dl-lista h2{font-size:17px;margin:0 0 6px}.dl-m{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:10px 12px;border:1px solid var(--line,#d8ddd4);border-radius:12px;margin:6px 0;background:var(--surface,#fff)}';
  document.head.appendChild(css);
})();
