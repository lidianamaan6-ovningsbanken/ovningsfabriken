/* ---------- G8: Så sparas dina data ---------- */
function dataInfoHTML() {
  const inl = !!window.OF_MOLN?.state.user; const club = window.OF_PROFILE?.club?.name;
  const sec = (t, items, note) => '<section class="di-sec"><h3>' + t + '</h3><ul>' + items.map(x => '<li>' + x + '</li>').join('') + '</ul>' + (note ? '<p class="small muted">' + note + '</p>' : '') + '</section>';
  return '<div class="modal-wrap di-wrap" role="dialog" aria-modal="true" aria-labelledby="di-h"><div class="modal di">'
    + '<h2 id="di-h">Så sparas dina data</h2>'
    + (inl ? sec('På ditt konto – finns på alla dina enheter', ['Träningspass, reflektioner och säsongsplan', 'Matcher, motståndare och formationer', 'Sparade övningar och dina egna övningar (även uppladdade bilder och PDF-sidor)', 'Inställningar som valt lag och antal spelare'],
        'Bara du ser det här. Varken andra tränare eller klubbens ansvariga kommer åt dina pass, matcher eller anteckningar.')
      : sec('Du är inte inloggad', ['Allt sparas bara i den här webbläsaren', 'Logga in så sparas det på ditt konto och finns på alla dina enheter'], ''))
    + sec('Bara på den här enheten', ['Matchvideo och matchanalyser – videon laddas aldrig upp', 'Osparade utkast, till exempel en ny match innan du tryckt Spara'],
        'Det försvinner om du rensar webbläsarens data eller byter enhet.')
    + sec('Delas med klubben', [(club ? esc(club) + ': ' : '') + 'klubbens ansvariga ser vilka tränare som är med (e-post och roll) och hur aktiva de är: aktiva dagar och antal pass, matcher, säsongsperioder och egna övningar – aldrig vad som står i dem', 'Ingenting av det du skapar delas automatiskt'], '')
    + sec('Spelare', ['Skriv aldrig spelarnas namn – använd tröjnummer', 'Ladda inte upp bilder där spelare syns'], '')
    + sec('Ta bort', ['Ett pass, en match eller en övning tar du bort i appen – den försvinner då från alla dina enheter', 'Matchvideo: Match → Matchanalys → välj videon → Ta bort', inl ? 'Hela kontot tar du bort med knappen nedan. Allt på kontot raderas och kan inte återställas.' : 'Vill du ta bort hela kontot? Logga in och öppna den här rutan igen'], '')
    + (inl ? '<section class="di-sec"><h3>Dina uppgifter</h3><div class="up-btns" style="justify-content:flex-start;flex-wrap:wrap"><button type="button" class="btn" data-a="dataExport">Ladda ner mina uppgifter</button><button type="button" class="btn ghost" data-a="dataDelete">Ta bort mitt konto</button></div><p class="small muted">Nedladdningen är en JSON-fil med dina pass, matcher, sparade övningar och inställningar.</p></section>' : '')
    + '<div class="up-btns"><button type="button" class="btn primary" data-a="dataInfoClose">Stäng</button></div></div></div>';
}
window.OF_DATA_INFO = () => { const r = $('#m2-root'); if (r) { r.innerHTML = dataInfoHTML(); r.querySelector('[data-a=dataInfoClose]')?.focus(); } };
Object.assign(A, { dataInfo: () => window.OF_DATA_INFO(), dataInfoClose: () => closeM2() });
/* GR-024: tränaren laddar själv ner sina uppgifter och kan ta bort kontot (GDPR art. 15, 17, 20) */
function dataExportNow() {
  const u = window.OF_MOLN?.state.user;
  const keys = ['team', 'n', 'gk', 'age', 'level', 'passDur', 'idea', 'season', 'lpAge', 'lpWeeks', 'lpLen'];
  const inst = {}; keys.forEach(k => { if (ST[k] !== undefined) inst[k] = ST[k]; });
  const data = { app: 'Övningsfabriken', exporterad: new Date().toISOString(), konto: u ? { id: u.id, epost: u.email } : null,
    installningar: inst, pass: SESS, matcher: MX?.matches || {}, lag: MX?.teams || {}, formationer: MX?.forms || {}, sparat: SAVED };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = 'ovningsfabriken-mina-uppgifter-' + new Date().toLocaleDateString('sv-SE') + '.json';
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast('Dina uppgifter laddas ner');
}
async function dataDeleteNow() {
  const M = window.OF_MOLN; const u = M?.state.user; if (!u) return;
  if (!confirm('Ta bort kontot ' + u.email + '?\n\nAlla pass, matcher och sparade övningar på kontot raderas för alltid. Ladda gärna ner dina uppgifter först.')) return;
  if (!confirm('Är du helt säker? Det går inte att ångra.')) return;
  try { await M.rpc('delete_my_account'); }
  catch (e) {
    const m = e?.message || '';
    if (/delete_my_account|function|schema cache/i.test(m) && !/ansvarig|Admin/.test(m)) { alert('Kontoradering är inte aktiverad än. Kontakta Övningsfabriken så tar vi bort kontot.'); return; }
    alert(/Failed to fetch|network/i.test(m) ? 'Ingen kontakt med servern. Försök igen när du har nät.' : m); return;
  }
  try { await M.signOut({ force: true }); } catch (e) { }
  closeM2(); alert('Kontot är borttaget.'); location.reload();
}
Object.assign(A, { dataExport: dataExportNow, dataDelete: () => { dataDeleteNow(); } });

/* ---------- G9: matchvideo – vem ser den, hur länge, hur den tas bort ---------- */
async function maVideoDel(id) { const db = await maDb(); return new Promise((resolve) => { const tx = db.transaction('videos', 'readwrite'); tx.objectStore('videos').delete(id); tx.oncomplete = resolve; tx.onerror = () => resolve(); }); }
const __maRender = maRender;
maRender = function () {
  __maRender.apply(this, arguments);
  const root = document.querySelector('#match-analysis-root'); const side = root && root.querySelector('.ma-side'); if (!side || side.querySelector('.ma-priv2')) return;
  root.querySelectorAll('.ma-privacy:not(.ma-priv2)').forEach(e => e.remove());
  const item = MA_VIDEO && maRead().find(x => x.id === MA_VIDEO);
  side.insertAdjacentHTML('beforeend', '<div class="ma-privacy ma-priv2"><b>Om videon</b><ul>'
    + '<li>Finns bara på den här enheten, i webbläsaren. Den laddas aldrig upp.</li>'
    + '<li>Ingen annan ser den – inte andra tränare och inte klubben.</li>'
    + '<li>Ligger kvar tills du tar bort den eller rensar webbläsarens data.</li>'
    + '<li>Observationerna sparas också bara här.</li></ul>'
    + (item && MA_SAVE[item.id] ? '<p class="ma-save" role="status">' + (MA_SAVE[item.id] === 'saving' ? '<span class="ball-spin sm"></span> Sparar videon på enheten … du kan börja analysera under tiden.' : MA_SAVE[item.id] === 'saved' ? '✓ Videon är sparad på enheten.' : '⚠ Videon kunde inte sparas på enheten – den finns kvar tills du stänger sidan.') + '</p>' : '')
    + (item ? '<button type="button" class="btn sm ma-del" data-a="deleteMatchAnalysis" data-id="' + esc(item.id) + '">Ta bort videon och analysen</button>' : '') + '</div>');
};
Object.assign(A, {
  deleteMatchAnalysis: async el => {
    const id = el.dataset.id; const item = maRead().find(x => x.id === id); if (!item) return;
    if (!confirm('Ta bort "' + item.name + '" och alla observationer? Det går inte att ångra.')) return;
    maWrite(maRead().filter(x => x.id !== id)); await maVideoDel(id).catch(() => { });
    if (MA_VIDEO === id) { MA_VIDEO = maRead()[0]?.id || null; if (MA_URL) URL.revokeObjectURL(MA_URL); MA_URL = ''; if (MA_VIDEO) { const f = await maVideoGet(MA_VIDEO).catch(() => null); if (f) MA_URL = URL.createObjectURL(f); } }
    maRender(); render(); toast('Videon och analysen är borttagna från enheten');
  },
});

/* ---------- G11/G12: start på Idag, egen adress per vy och fungerande bakåtknapp ---------- */
const NAV_SLUG = { today: 'idag', plan: 'planering', bank: 'ovningsbank', match: 'match', tools: 'verktyg', draw: 'rita', saved: 'sparade', make: 'snabbt-pass', dev: 'utvecklare' };
const NAV_SUB = { pass: '', lp: 'laroplan', season: 'sasong', idea: 'spelide', dev: 'utveckling' };
const navHash = () => { const v = ST.view || 'today'; const base = NAV_SLUG[v] || v; const sub = v === 'plan' ? NAV_SUB[ST.planSub || 'pass'] : v === 'match' && ST.matchSub === 'analys' ? 'analys' : ''; return '#' + base + (sub ? '/' + sub : ''); };
function navParse(h) {
  const [a, b] = String(h || '').replace(/^#\/?/, '').split('/');
  if (!a) return null;
  const view = Object.keys(NAV_SLUG).find(k => NAV_SLUG[k] === a) || null; if (!view) return null;
  const sub = view === 'plan' ? (Object.keys(NAV_SUB).find(k => NAV_SUB[k] === (b || '')) || 'pass') : null;
  return { view, sub, msub: view === 'match' ? (b === 'analys' ? 'analys' : 'matcher') : null };
}
let NAV_POP = false;
const __renderNav = render;
render = function () {
  __renderNav.apply(this, arguments);
  if (NAV_POP) return;
  const h = navHash();
  if (location.hash !== h) { try { history.pushState({ v: ST.view, sub: ST.planSub || 'pass' }, '', h); } catch (e) { } }
};
window.addEventListener('popstate', () => {
  if (DET || SOPEN || MOPEN || (typeof LIVE !== 'undefined' && LIVE)) return;   /* öppen detalj/pass/match stängs av sina egna hanterare */
  const p = navParse(location.hash) || { view: 'today', sub: 'pass' };
  if (p.view === ST.view && (p.view !== 'plan' || p.sub === (ST.planSub || 'pass')) && (p.view !== 'match' || p.msub === (ST.matchSub === 'analys' ? 'analys' : 'matcher'))) return;
  if (p.view === 'dev' && !devOk()) return;
  ST.view = p.view; if (p.sub) ST.planSub = p.sub; if (p.msub) ST.matchSub = p.msub;
  NAV_POP = true; try { persist(); render(); } finally { NAV_POP = false; }
  window.scrollTo(0, 0);
});
(function navStart() {
  const p = navParse(location.hash);
  const allowed = p && !(p.view === 'dev' && !devOk()) && !(p.view === 'plan' && p.sub === 'lp' && !ofIsJfa());
  ST.bankQ = '';   /* G19: en gammal sökning ligger aldrig kvar i sökfältet vid start */
  ST.view = allowed ? p.view : 'today'; if (allowed && p.sub) ST.planSub = p.sub; if (allowed && p.msub) ST.matchSub = p.msub;
  try { history.replaceState({ v: ST.view, sub: ST.planSub || 'pass' }, '', navHash()); } catch (e) { }
  persist(); try { render(); } catch (e) { }
})();

Object.assign(A, { perFormOpen: () => { ST.perFormOpen = true; persist(); render(); setTimeout(() => { const d = $('details.per-form'); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 30); } });
/* G16/G26: Utveckling – riktigt tomläge med nästa steg */
const __devHTMLEmpty = devHTML;
devHTML = function () {
  const h = __devHTMLEmpty.apply(this, arguments);
  const done = sessList().length, rated = ownMatches().length;
  if (done && rated) return h;
  const step = (ok, t, d, btn) => '<li class="' + (ok ? 'ok' : '') + '"><span class="dev-st">' + (ok ? '✓' : '') + '</span><div class="grow"><b>' + t + '</b><small>' + d + '</small></div>' + (ok ? '' : btn) + '</li>';
  const card = '<section class="card dev-empty"><h3>Så fylls Utveckling på</h3><p class="small muted">Här jämförs vad ni har tränat med hur ni har spelat. Det behövs två saker:</p><ol class="dev-steps">'
    + step(done, 'Pass i planeringen', done ? done + ' pass finns' : 'Skapa och genomför pass – minuterna räknas per skede.', '<button type="button" class="btn sm primary" data-a="planSub" data-v="pass">Skapa pass</button>')
    + step(rated, 'Betyg efter matcher', rated ? rated + ' matcher betygsatta' : 'Öppna en spelad match och betygsätt Vårt eget spel.', '<button type="button" class="btn sm" data-a="view" data-v="match">Gå till Match</button>')
    + '</ol></section>';
  const i = h.indexOf('<section class="card dev-ins">');
  return i >= 0 ? h.slice(0, i) + card + h.slice(i) : card + h;
};

/* ---------- G17: Match och Matchanalys som två egna flikar ---------- */
const __matchTabSplit = matchTabHTML;
matchTabHTML = function () {
  const h = __matchTabSplit.apply(this, arguments);
  const sub = ST.matchSub === 'analys' ? 'analys' : 'matcher';
  const i = h.indexOf('<section class="ma-entry">'); const j = i >= 0 ? h.indexOf('</section>', i) + 10 : -1;
  const entry = i >= 0 ? h.slice(i, j) : ''; const rest = i >= 0 ? h.slice(0, i) + h.slice(j) : h;
  const hd = rest.indexOf('<div class="of-page-heading">'); const hdEnd = hd >= 0 ? rest.indexOf('</button></div>', hd) + 15 : -1;
  const btn = (v, t) => '<button type="button" data-a="matchSub" data-v="' + v + '" class="' + (sub === v ? 'on' : '') + '" aria-pressed="' + (sub === v) + '">' + t + '</button>';
  const seg = '<div class="seg lp-seg m-seg">' + btn('matcher', 'Matcher') + btn('analys', 'Matchanalys (video)') + '</div>';
  if (hdEnd < 15) return seg + (sub === 'analys' ? entry : rest);
  const head = rest.slice(0, hdEnd), body = rest.slice(hdEnd);
  if (sub === 'matcher') return head + seg + body;
  const head2 = '<div class="of-page-heading"><div><h1>Matchanalys</h1><p>Titta på matchvideo, märk ut situationer och få förslag på vad ni ska träna.</p></div></div>';
  const how = '<ol class="ma-how"><li><b>Välj en matchvideo</b> från telefonen eller datorn. Den stannar på enheten.</li><li><b>Märk ut situationer</b> – press, omställning, avslut eller uppbyggnad – med en kort anteckning.</li><li><b>Få övningsförslag</b> utifrån det ni såg, och lägg dem i nästa pass.</li></ol>';
  return head2 + seg + entry.replace('NYTT · MATCHVIDEO', 'MATCHVIDEO') + how;
};
Object.assign(A, { matchSub: el => { ST.matchSub = el.dataset.v; persist(); render(); } });

/* G19: sökfältet och resultaten visar alltid samma sak */
Object.assign(A, { workspaceBankClearQ: () => { ST.bankQ = ''; workspaceBankLimit = BANK_PAGE_SIZE; persist(); render(); $('#of-bank-query')?.focus(); } });
const bankSyncQ = () => { const i = $('#of-bank-query'); if (i && i.value !== (ST.bankQ || '')) { ST.bankQ = i.value; refreshWorkspaceBank(); } };
window.addEventListener('pageshow', () => setTimeout(bankSyncQ, 0));

Object.assign(A, { workspaceTeamDefaults: () => { const t = clubTeam(); if (!t) return; const d = supOf(t); if (d) { ST.n = d.n; ST.gk = typeof d.gk === 'number' ? d.gk : ST.gk; ST.passDur = d.durDef; } persist(); render(); toast('Lagets förval är tillbaka'); } });

/* G23: 6–7 år i läroplanen */
Object.assign(A, {
  lpYoung: () => { ST.lpYoung = !ST.lpYoung; if (ST.lpYoung) ST.lpAge = 8; persist(); render(); },
  lpYoungBank: () => { ST.bankJ = { t: '', sf: '3v3' }; ST.workspaceBankAllAges = false; ST.view = 'bank'; persist(); render(); window.scrollTo(0, 0); },
});
const __lpAgeAct = A.lpAge; A.lpAge = el => { ST.lpYoung = false; return __lpAgeAct(el); };

/* G25: tydligt besked när spelidén sparas */
const __addPrincT = A.addPrinc, __addTermT = A.addTerm, __delPrincT = A.delPrinc, __delTermT = A.delTerm;
A.addPrinc = el => { const n = idea().principles.length; __addPrincT(el); if (idea().principles.length > n) toast('Principen är sparad'); };
A.addTerm = el => { const n = idea().terms.length; __addTermT(el); if (idea().terms.length > n) toast('Ordet är sparat'); };
if (__delPrincT) A.delPrinc = el => { __delPrincT(el); toast('Principen är borttagen'); };
if (__delTermT) A.delTerm = el => { __delTermT(el); toast('Ordet är borttaget'); };

/* ---------- G31: Sparade – Favoriter / Mina egna övningar / Klubbens delade ---------- */
function savedSegHTML() {
  const sub = ST.savedSub || 'fav'; const fav = savedList().length, own = ownList().length;
  const b = (v, t) => '<button type="button" data-a="savedSub" data-v="' + v + '" class="' + (sub === v ? 'on' : '') + '" aria-pressed="' + (sub === v) + '">' + t + '</button>';
  return '<div class="of-page-heading"><div><h1>Sparade övningar</h1><p>' + (sub === 'fav' ? 'Övningar du har stjärnmärkt. Bara du ser dem.' : sub === 'own' ? 'Övningar du har ritat eller laddat upp. Bara du ser dem.' : 'Övningar och pass som tränarna i klubben delar med varandra.') + '</p></div></div>'
    + '<div class="seg lp-seg">' + b('fav', 'Favoriter (' + fav + ')') + b('own', 'Mina egna (' + own + ')') + b('club', 'Klubbens delade') + '</div>';
}
function savedSplitHTML() {
  const sub = ST.savedSub; let h = savedSegHTML();
  if (sub === 'own') {
    const own = ownList();
    h += '<div class="pass-ways"><label class="pass-way primary"><input type="file" id="up-file3" accept="image/*,application/pdf,.pdf" hidden><b>Ladda upp bild eller PDF</b><small>Foto, skärmbild, whiteboard eller PDF.</small></label>'
      + '<button type="button" class="pass-way" data-a="drNew"><b>Rita ny övning</b><small>Lägg ut spelare och dra dem steg för steg.</small></button></div>';
    h += own.length ? '<div class="tiles">' + own.map(ex => exTile(ex)).join('') + '</div>' : '<div class="card empty"><h3 style="color:var(--ink)">Inga egna övningar än</h3><p>Det du ritar eller laddar upp hamnar här och synkas till dina andra enheter.</p></div>';
    return h;
  }
  h += '<div id="saved-club">' + (db ? '' : '<div class="card empty"><h3 style="color:var(--ink)">Inget delat än</h3><p>Här kommer övningar och pass som tränarna i klubben delar med varandra. Delning mellan tränare är inte påslagen ännu – tills dess delar du ett pass med <b>Dela</b> eller som PDF.</p><p class="small muted">Dina favoriter och egna övningar är privata och delas aldrig automatiskt.</p></div>') + '</div>';
  return h;
}
Object.assign(A, { savedSub: el => { ST.savedSub = el.dataset.v; persist(); render(); window.scrollTo(0, 0); } });

/* ---------- G32: PDF – förhandsvisning och tydlig status ---------- */
let PDF_LAST = null;
savePdf = async function (doc, name) {
  const blob = doc.output('blob'); const fn = (String(name || 'ovningar').replace(/[^\wåäöÅÄÖ \-]+/g, '').trim().slice(0, 60) || 'ovningar') + '.pdf';
  const pages = typeof doc.getNumberOfPages === 'function' ? doc.getNumberOfPages() : 0;
  if (PDF_LAST?.url) URL.revokeObjectURL(PDF_LAST.url);
  PDF_LAST = { blob, fn, name, pages, url: URL.createObjectURL(blob) };
  const canShare = (() => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File([blob], fn, { type: 'application/pdf' })] })); } catch (e) { return false; } })();
  const big = matchMedia('(min-width: 760px)').matches;
  const r = $('#m2-root'); if (!r) return;
  r.innerHTML = '<div class="modal-wrap pdf-wrap" role="dialog" aria-modal="true" aria-labelledby="pdf-h"><div class="modal pdfm">'
    + '<p class="pdf-status" role="status"><span class="pdf-ok">✓</span> PDF:en är klar</p>'
    + '<h2 id="pdf-h">' + esc(fn) + '</h2><p class="small muted">' + (pages ? pages + (pages === 1 ? ' sida' : ' sidor') + ' · ' : '') + Math.max(1, Math.round(blob.size / 1024)) + ' kB</p>'
    + (big ? '<object class="pdf-prev" data="' + PDF_LAST.url + '#view=FitH" type="application/pdf" aria-label="Förhandsvisning av PDF:en"><p class="small">Förhandsvisningen går inte att visa här. Tryck på Öppna.</p></object>' : '')
    + '<div class="up-btns pdf-btns"><button type="button" class="btn ghost" data-a="pdfClose">Stäng</button><button type="button" class="btn" data-a="pdfOpen">Öppna' + (big ? ' i ny flik' : '') + '</button>'
    + (canShare ? '<button type="button" class="btn" data-a="pdfShare">Dela</button>' : '')
    + '<button type="button" class="btn primary" data-a="pdfDl">Ladda ner</button></div></div></div>';
  r.querySelector('[data-a=pdfDl]')?.focus();
};
Object.assign(A, {
  pdfDl: () => { const P = PDF_LAST; if (!P) return; const a = document.createElement('a'); a.href = P.url; a.download = P.fn; document.body.appendChild(a); a.click(); a.remove(); toast('PDF:en laddas ner som ' + P.fn); },
  pdfOpen: () => { const P = PDF_LAST; if (!P) return; const w = window.open(P.url, '_blank', 'noopener'); if (!w) A.pdfDl(); },
  pdfShare: async () => { const P = PDF_LAST; if (!P) return; try { await navigator.share({ files: [new File([P.blob], P.fn, { type: 'application/pdf' })], title: P.name }); } catch (e) { if (!e || e.name !== 'AbortError') toast('Kunde inte dela – ladda ner i stället'); } },
  pdfClose: () => { closeM2(); },
});
/* G31: ”Dela med laget” visas bara när klubbens delning finns */
if (IS_OPEN) document.documentElement.classList.add('no-team-bank');

/* G34: matchvideo – status medan videon sparas på enheten */
const MA_SAVE = {};
const __maVideoPutS = maVideoPut;
maVideoPut = function (id, file) {
  MA_SAVE[id] = 'saving'; if (MA_OPEN) maRender();
  return __maVideoPutS(id, file).then(r => { MA_SAVE[id] = 'saved'; if (MA_OPEN) maRender(); return r; }, e => { MA_SAVE[id] = 'error'; if (MA_OPEN) maRender(); throw e; });
};
/* G37: Solläge (hög kontrast utomhus) gäller alla vyer, även den nya layouten */
const __renderSun = render;
render = function () { applySun(); return __renderSun.apply(this, arguments); };
applySun();

