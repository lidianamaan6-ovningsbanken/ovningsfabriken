/* ---------- Klubbens översikt för ansvariga: aktivitet och om spelarutbildningsplanen följs ---------- */
(function logOpenDaily() {
  const go = () => { const M = window.OF_MOLN; if (!M?.state?.user || !M.rpc) return; const k = 'of-open-' + M.state.user.id; const d = new Date().toISOString().slice(0, 10); let last = ''; try { last = localStorage.getItem(k) || ''; } catch (e) { } if (last === d) return; M.rpc('log_open').then(() => { try { localStorage.setItem(k, d); } catch (e) { } }).catch(() => { }); };
  setTimeout(go, 3000); document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); });
})();
let USAGE = null;
const agoTxt = t => { if (!t) return 'aldrig'; const d = Math.floor((Date.now() - new Date(t)) / 86400000); return d <= 0 ? 'idag' : d === 1 ? 'igår' : d + ' dagar sedan'; };
function usageHTML() {
  const c = coachClub(); const U = USAGE;
  let h = '<div class="modal-wrap us-wrap" role="dialog" aria-modal="true" aria-labelledby="us-h"><div class="modal us"><div class="spread"><h2 id="us-h">Klubbens översikt</h2><button type="button" class="btn sm ghost" data-a="usageClose">Stäng</button></div>'
    + '<p class="small muted">' + esc(c?.name || '') + ' · Hur aktiva tränarna är och om de planerar enligt spelarutbildningsplanen. Bara siffror – innehållet i pass, matcher och anteckningar ser du aldrig.</p>';
  if (!U) return h + '<p>Hämtar …</p></div></div>';
  if (U.err) return h + '<p class="err">' + esc(U.err) + '</p></div></div>';
  const L = U.list; const n = L.length, act = L.filter(x => x.active_30 > 0).length, p30 = L.reduce((a, x) => a + x.pass_30, 0), season = L.filter(x => x.season_periods > 0).length, lp = L.filter(x => x.lp_periods > 0).length;
  const card = (v, t) => '<div class="us-k"><b class="num">' + v + '</b><span>' + t + '</span></div>';
  h += '<div class="us-kpi">' + card(act + ' / ' + n, 'aktiva senaste 30 dagarna') + card(p30, 'pass senaste 30 dagarna') + card(season + ' / ' + n, 'har en säsongsplan') + card(lp + ' / ' + n, 'följer läroplanen i säsongen') + '</div>';
  h += '<div class="us-tbl-w"><table class="us-tbl"><thead><tr><th>Tränare</th><th>Aktiva dagar<br><small>30 d / totalt</small></th><th>Senast aktiv</th><th>Pass<br><small>30 d / totalt</small></th><th>Genomförda</th><th>Från säsongsplan</th><th>Säsongsperioder<br><small>varav läroplan</small></th><th>Matcher</th><th>Egna övningar</th><th>Spelidé<br><small>principer</small></th></tr></thead><tbody>'
    + L.map(x => '<tr class="' + (x.active_30 ? '' : 'idle') + '"><td><b>' + esc(x.email || 'Tränare') + '</b><small>' + (x.role === 'owner' ? 'Ansvarig' : 'Tränare') + '</small></td><td class="num">' + x.active_30 + ' / ' + x.active_total + '</td><td>' + agoTxt(x.last_seen) + '</td><td class="num">' + x.pass_30 + ' / ' + x.pass_total + '</td><td class="num">' + x.pass_done + '</td><td class="num">' + x.pass_season + '</td><td class="num">' + x.season_periods + ' / ' + x.lp_periods + '</td><td class="num">' + x.matches + '</td><td class="num">' + x.own_exercises + '</td><td class="num">' + x.idea_principles + '</td></tr>').join('')
    + '</tbody></table></div><p class="tiny muted">Aktiva dagar räknas från och med att översikten slogs på. ”Följer läroplanen” = säsongsperioder skapade från läroplanens ålderskort. Grå rad = inte aktiv senaste 30 dagarna.</p></div></div>';
  return h;
}
async function openUsage() {
  const c = coachClub(); const r = $('#m2-root'); if (!c || !r) return; USAGE = null; r.innerHTML = usageHTML();
  try { const d = await window.OF_MOLN.rpc('club_usage', { cid: c.id }); USAGE = { list: Array.isArray(d) ? d : [] }; }
  catch (e) { USAGE = { err: /function|schema cache|does not exist/i.test(e?.message || '') ? 'Översikten är inte påslagen i databasen än. Kör SQL-filen 0011_klubbens_oversikt.sql i Supabase.' : (e?.message || 'Kunde inte hämta översikten') }; }
  if ($('.us')) r.innerHTML = usageHTML();
}
Object.assign(A, { usageOpen: () => openUsage(), usageClose: () => closeM2() });
const __coachesHTMLUsage = coachesHTML;
coachesHTML = function () {
  const h = __coachesHTMLUsage.apply(this, arguments); const c = coachClub();
  if (!h || !c || !(c.role === 'owner' || window.OF_ACCESS?.admin)) return h;
  return h.replace('<button type="button" class="of-text-action coach-leave"', '<button type="button" class="btn coach-usage" data-a="usageOpen">Klubbens översikt – aktivitet och läroplan</button><button type="button" class="of-text-action coach-leave"');
};

/* Utvecklarfliken dyker upp så fort appen vet att man är admin */
const __renderDev = render;
render = function () { syncDevPage(); return __renderDev.apply(this, arguments); };
/* Tränarlaget: väntande inbjudningar (med namn) för ansvariga */
let INVITES = null;
let INVITES_BUSY = false;
async function loadInvites() {
  const M = window.OF_MOLN, c = coachClub(); if (!M?.sb || !c || c.role !== 'owner' || INVITES_BUSY) return; INVITES_BUSY = true;
  try { const { data } = await M.sb.from('club_invites').select('token,label,role,expires_at,created_at').eq('club_id', c.id).is('used_by', null).eq('revoked', false).gt('expires_at', new Date().toISOString()).order('created_at'); INVITES = { club: c.id, list: Array.isArray(data) ? data : [] }; }
  catch (e) { INVITES = { club: c.id, list: [] }; }
  INVITES_BUSY = false; const box = $('#of-coaches'); if (box) box.outerHTML = coachesHTML();
}
const inviteUrl = t => location.origin + location.pathname.replace(/[^/]*$/, '') + 'app.html?inbjudan=' + t;
const __coachesHTMLInv = coachesHTML;
coachesHTML = function () {
  let h = __coachesHTMLInv.apply(this, arguments); const c = coachClub(); if (!h || !c || c.role !== 'owner') return h;
  if (!INVITES || INVITES.club !== c.id) { setTimeout(loadInvites, 0); return h; }
  const L = INVITES.list.filter(i => i.role !== 'owner');
  const block = '<div class="coach-pend"><span class="d2-h">Inbjudna – väntar på att gå med (' + L.length + ')</span>' + (L.length ? '<ul class="coach-list">' + L.map(i => '<li><span class="coach-av pend">…</span><span class="grow">' + esc(i.label || 'Inbjudan utan namn') + '<small class="muted"> · gäller till ' + esc(String(i.expires_at).slice(0, 10)) + '</small></span><button type="button" class="of-text-action" data-a="invCopy" data-t="' + esc(i.token) + '">Skicka igen</button><button type="button" class="of-text-action red" data-a="invRevoke" data-t="' + esc(i.token) + '">Ta bort</button></li>').join('') + '</ul>' : '<p class="small muted">Inga väntande inbjudningar.</p>') + '</div>';
  return h.replace('<button type="button" class="btn primary coach-inv"', block + '<button type="button" class="btn primary coach-inv"');
};
const __coachInvite = A.coachInvite;
A.coachInvite = async el => {
  const c = coachClub(); if (!c) return;
  const name = prompt('Vem bjuder du in? Skriv namn och gärna lag, t.ex. ”Anna – P2012”.'); if (name === null) return;
  el.disabled = true; el.textContent = 'Skapar länk …';
  try {
    const t = await window.OF_MOLN.rpc('create_invite', { cid: c.id, invite_label: name.trim().slice(0, 80) || null });
    await shareInvite(inviteUrl(t), c.name, name.trim());
    INVITES = null; loadInvites(); loadCoaches(true);
  } catch (e) { toast(/plats|seats|full/i.test(e?.message || '') ? 'Alla platser är använda. Ta bort någon eller utöka licensen.' : 'Kunde inte skapa länken: ' + (e?.message || 'försök igen')); }
  el.disabled = false; el.textContent = 'Bjud in kollega';
};
async function shareInvite(url, club, name) {
  const text = (name ? 'Hej ' + name.split(/[–-]/)[0].trim() + '! ' : '') + 'Du är inbjuden till ' + club + ' i Övningsfabriken. Öppna länken och skapa ditt konto:';
  try { if (navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)) { await navigator.share({ title: 'Inbjudan till ' + club, text, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text + ' ' + url); toast('Inbjudan är kopierad – klistra in den i sms, mejl eller WhatsApp'); } catch (e) { prompt('Kopiera och skicka:', text + ' ' + url); }
}
Object.assign(A, {
  invCopy: el => { const c = coachClub(); const i = (INVITES?.list || []).find(x => x.token === el.dataset.t); shareInvite(inviteUrl(el.dataset.t), c?.name || 'klubben', i?.label || ''); },
  invRevoke: async el => { if (!confirm('Ta bort inbjudan? Länken slutar fungera och platsen blir ledig.')) return; try { await window.OF_MOLN.rpc('revoke_invite', { invite_token: el.dataset.t }); toast('Inbjudan är borttagen'); } catch (e) { toast('Kunde inte ta bort: ' + (e?.message || '')); } INVITES = null; loadInvites(); },
});

/* Mobil: fyra flikar + ”Mer” (Verktyg, Konto, data och – för admin – Utvecklare) */
Object.assign(A, {
  navMore: () => {
    const r = $('#m2-root'); if (!r) return;
    const it = (a, v, t, d) => '<button type="button" class="more-i" data-a="' + a + '"' + (v ? ' data-v="' + v + '"' : '') + '><b>' + t + '</b><small>' + d + '</small></button>';
    r.innerHTML = '<div class="modal-wrap more-wrap" data-a="moreClose" role="dialog" aria-modal="true" aria-label="Mer"><div class="modal more">'
      + it('moreGo', 'tools', 'Verktyg', 'Rita och ladda upp övningar, sparade övningar, säsongsplan')
      + it('moreGo', 'saved', 'Sparade övningar', 'Favoriter, mina egna och klubbens delade')
      + it('moreAcc', '', 'Konto och klubb', 'Inloggning, tränarlaget, enheter och lösenord')
      + it('moreData', '', 'Så sparas dina data', 'Vad som finns på kontot och vem som ser vad')
      + (devOk() ? it('moreGo', 'dev', 'Utvecklare', 'Klubbar, licenser och ägarlänkar (admin)') : '')
      + it('moreFeedback', '', 'Ge feedback', 'Skriv eller rita vad som inte fungerar. Syns också som knapp nere till höger')
      + '<button type="button" class="more-i more-lang" data-sprak-open><b>' + LANG_ICON + '<span translate="no">Språk · Language</span></b><small>' + langName() + '</small></button>'
      + '<button type="button" class="btn ghost" data-a="moreClose">Stäng</button></div></div>';
  },
  moreClose: (el, e) => { if (el.classList.contains('modal-wrap') && e && e.target !== el) return; closeM2(); },
  moreGo: el => { closeM2(); A.view({ dataset: { v: el.dataset.v } }); },
  moreFeedback: () => { closeM2(); if (A.fbOpen) A.fbOpen({}); },
  moreAcc: () => { closeM2(); A.ofAccount(); },
  moreData: () => { closeM2(); A.dataInfo(); },
});
/* Felbevakning: fel hos tränarna skickas till Supabase (client_errors), högst ett av varje sort per session */
(function errorReport() {
  const seen = new Set(); let n = 0;
  const ver = (document.querySelector('meta[name="of-app"]')?.content || '').split('v=')[1] || '';
  const send = (msg, src) => {
    try {
      msg = String(msg || '').slice(0, 500); if (!msg || /ResizeObserver|Script error\.?$|AbortError|NetworkError|Failed to fetch|Load failed/i.test(msg)) return;
      const k = msg + '|' + src; if (seen.has(k) || ++n > 10) return; seen.add(k);
      const M = window.OF_MOLN; if (!M?.rpc) return;
      M.rpc('report_error', { msg, src: String(src || '').slice(0, 300), ver, vw: (typeof ST !== 'undefined' && ST.view) || '', dev: navigator.userAgent.slice(0, 120) }).catch(() => { });
    } catch (e) { }
  };
  window.addEventListener('error', e => send(e.message, (e.filename || '').split('/').pop() + ':' + (e.lineno || 0)));
  window.addEventListener('unhandledrejection', e => send(e.reason && (e.reason.message || e.reason), 'promise'));
  window.OF_REPORT = send;
})();

