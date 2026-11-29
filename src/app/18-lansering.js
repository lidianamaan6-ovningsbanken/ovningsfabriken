/* ---------- v33: lansering – välkomstguide, exempel att trycka på, tydlig synkstatus och ärlig AI-info ---------- */
let AI_OK = null; useCap('sample').then(s => { AI_OK = !!s; if (ST.view === 'make') render(); });
const WELCOME_V = 1;
function welcomeHTML() {
  const step = (n, t, d) => '<li><span class="wl-n num">' + n + '</span><div><b>' + t + '</b><p>' + d + '</p></div></li>';
  return '<div class="modal-wrap wl-wrap" role="dialog" aria-modal="true" aria-labelledby="wl-h"><div class="modal wl">' +
    (() => { const c = window.OF_PROFILE?.club; const jfa = ofIsJfa(); const nm = jfa ? 'Järfälla Football Academy' : (c?.name || ''); const img = jfa ? CLUB_LOGO : (window.OF_PROFILE?.crest || ''); return '<div class="wl-top">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(nm) + '" width="56" height="60">' : '') + '<div>' + (nm ? '<span class="label">' + esc(nm) + '</span>' : ''); })() + '<h2 id="wl-h">Välkommen till Övningsfabriken</h2></div></div>' +
    '<p class="wl-lead">Bygg ett träningspass anpassat efter ditt lag, med tider, materiallista och animationer du kan visa för spelarna.</p>' +
    '<ol class="wl-steps">' +
    step(1, 'Välj ditt lag', ofIsJfa() ? 'Övningarna anpassas efter ålder, spelform och klubbens spelarutbildningsplan.' : 'Övningarna anpassas efter lagets ålder och spelform.') +
    step(2, 'Skriv vad ni behöver träna', 'Med egna ord, till exempel "vi tappar bollen när vi spelar ut från målvakten".') +
    step(3, 'Kör passet på planen', 'Stor timer, grupper för dagens antal spelare och "Visa för spelarna" i helskärm.') +
    '</ol>' +
    '<p class="wl-match"><b>På matchdagen:</b> startelva, rättvis speltid över hela säsongen och byten med ett tryck.</p>' +
    '<p class="tiny muted wl-note">' + (window.OF_MOLN?.state.user ? 'Pass, matcher och övningar sparas på ditt konto och finns på alla dina enheter. Bara du ser dem.' : 'Pass, matcher och övningar sparas i den här webbläsaren.') + ' Använd bara tröjnummer, aldrig spelarnas namn. <button type="button" class="link-b" data-a="dataInfo">Så sparas dina data</button></p>' +
    '<button type="button" class="btn primary big" data-a="wlGo">Kom igång</button></div></div>';
}
function showWelcome() { const r = $('#m2-root'); if (r) r.innerHTML = welcomeHTML(); }
const EXAMPLES = ['Spela ut från målvakten', 'Göra fler mål', 'Försvara 1 mot 1', 'Vinna tillbaka bollen', 'Rolig träning'];
const __render33 = render;
render = function () {
  if (ST.view === 'vt') ST.view = 'make';
  __render33.apply(this, arguments);
  /* hjälp-knapp i sidhuvudet */
  const top = $('#app header.top'); if (top && !top.querySelector('.help-b')) { const sun = top.querySelector('.sun-b'); const b = '<button type="button" class="help-b" data-a="wlShow" aria-label="Hjälp – så funkar appen" title="Hjälp">?<span class="help-t">Hjälp</span></button>'; if (sun) sun.insertAdjacentHTML('beforebegin', b); else top.insertAdjacentHTML('beforeend', b); }
  if (ST.view !== 'make') return;
  const hero = $('#app .ai-hero'); if (!hero) return;
  const ta = hero.querySelector('textarea');
  if (ta && !hero.querySelector('.ex-chips')) ta.insertAdjacentHTML('afterend', '<div class="ex-chips" role="group" aria-label="Exempel"><span>Eller tryck på ett exempel:</span>' + EXAMPLES.map(e => '<button type="button" data-a="exGo" data-v="' + esc(e) + '">' + esc(e) + '</button>').join('') + '</div>');
  const note = hero.querySelector('.ai-note'); if (note && AI_OK === false && !hero.querySelector('.ai-off')) note.insertAdjacentHTML('afterend', '<p class="ai-off">Passet byggs ur klubbens övningsbank.</p>');
};
Object.assign(A, {
  wlGo: () => { ST.welcomed = WELCOME_V; persist(); const r = $('#m2-root'); if (r) r.innerHTML = ''; ST.view = 'make'; render(); window.scrollTo(0, 0); const t = $('#app .team-pick, #app .team-cur'); if (t) t.scrollIntoView({ block: 'start' }); },
  wlShow: () => showWelcome(),
  exGo: el => { const ta = $('#app .ai-hero textarea'); if (!ta) return; ta.value = el.dataset.v; ST.pq = el.dataset.v; const go = $('#app .ai-hero .hero-go'); if (go) go.click(); },
});
/* Synkstatus: kort text även på mobilen */
const __syncLabel33 = syncLabel;
syncLabel = function () { const l = __syncLabel33(); if (l && l[0] === 'local') return ['local', 'Sparas lokalt']; return l; };
/* Första besöket: visa välkomstguiden */
setTimeout(() => { if (!window.__noWelcome && ST.view === 'make' && ST.welcomed !== WELCOME_V && !SOPEN && !DET && !MOPEN) showWelcome(); }, 300);

