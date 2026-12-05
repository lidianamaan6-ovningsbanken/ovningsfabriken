/* ===== Matchdagen: gå in mitt i matchen, rapportera bara resultatet, mät matchmålet från sidlinjen =====
 * – "Matchen har redan börjat": period, matchtid, ställning och vilka som är på planen. Tiden före räknas som
 *   "inte registrerad" – ingen får påhittad speltid, och bytesförslagen räknar bara den registrerade tiden.
 * – "Rapportera resultat": bara slutresultatet, utan Matchdagen. Märks "Resultat registrerat, ingen speltid loggad"
 *   och räknas inte in i speltid eller startelvaförslag.
 * – Matchmålet från sidlinjen: två snabbknappar per observation (t.ex. "Vi stoppade" / "De lyckades"). */
let LSF = null;   /* formuläret i Matchdagen-kortet: { id, mode: 'sen' | 'res', per, min, us, them, on: [] } */
const lsAntal = m => SFN[m.sf] + (hasGk(m.sf) ? 1 : 0);
const lsPer = m => (m.live && m.live.periods ? [m.live.periods, m.live.perMin] : PERIODS[m.sf] || [2, 30]);
const lsMmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

function lsFormHTML(m) {
  const n = lsAntal(m); const [P, pm] = lsPer(m);
  if (LSF.mode === 'res') {
    return '<b>Rapportera resultat</b><p class="small muted">Bara slutresultatet. Ingen speltid loggas, och matchen räknas inte in i speltidsförslagen.</p>'
      + '<div class="row ls-sc"><label class="fd-f"><span class="label">Vi</span><input type="number" id="ls-us" min="0" max="99" value="' + LSF.us + '"></label><label class="fd-f"><span class="label">De</span><input type="number" id="ls-them" min="0" max="99" value="' + LSF.them + '"></label></div>'
      + '<div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn primary" data-a="lsResSpara">Spara resultat</button><button type="button" class="btn ghost" data-a="lsAvbryt">Avbryt</button></div>';
  }
  const trupp = rosterOf();
  let h = '<b>Matchen har redan börjat</b><p class="small muted">Fyll i läget nu. Tiden före registreras inte – ingen får påhittad speltid.</p>';
  h += '<div class="row ls-sc"><label class="fd-f"><span class="label">Period</span><select id="ls-per">' + Array.from({ length: P }, (_, i) => '<option value="' + (i + 1) + '"' + (LSF.per === i + 1 ? ' selected' : '') + '>' + (i + 1) + ' av ' + P + '</option>').join('') + '</select></label>'
    + '<label class="fd-f"><span class="label">Minut i perioden</span><input type="number" id="ls-min" min="0" max="' + pm + '" value="' + LSF.min + '"></label>'
    + '<label class="fd-f"><span class="label">Vi</span><input type="number" id="ls-us" min="0" max="99" value="' + LSF.us + '"></label><label class="fd-f"><span class="label">De</span><input type="number" id="ls-them" min="0" max="99" value="' + LSF.them + '"></label></div>';
  h += '<span class="label">Vilka är på planen? (' + LSF.on.length + ' av ' + n + (hasGk(m.sf) ? ', målvakten först' : '') + ')</span><div class="chips ls-on" role="group" aria-label="Spelare på planen">'
    + trupp.map(x => { const i = LSF.on.indexOf(x); return '<button type="button" class="chip' + (i >= 0 ? ' on' : '') + '" data-a="lsOn" data-v="' + x + '" aria-pressed="' + (i >= 0) + '">' + x + (i === 0 && hasGk(m.sf) ? ' MV' : '') + '</button>'; }).join('') + '</div>';
  h += '<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn primary" data-a="lsSenStart"' + (LSF.on.length ? '' : ' disabled') + '>Fortsätt härifrån</button><button type="button" class="btn ghost" data-a="lsAvbryt">Avbryt</button></div>';
  return h;
}
function lsKort(m) {
  const day = $('#match-root .m-day'); if (!day || !m) return;
  const L = m.live;
  if (L && L.resultOnly) {
    day.innerHTML = '<div class="m-day-h"><b>Matchdagen</b></div><p><b class="num">Vi ' + L.score[0] + '–' + L.score[1] + ' De</b></p><p class="small">Resultat registrerat, ingen speltid loggad.</p><button type="button" class="btn sm" data-a="lsRes">Ändra resultat</button>';
  }
  if (LSF && LSF.id === m.id) { day.innerHTML = lsFormHTML(m); return; }
  const startad = L && (L.clock || L.ended);
  if (!startad) day.insertAdjacentHTML('beforeend', '<div class="row ls-alt" style="gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn sm ghost" data-a="lsSen">Matchen har redan börjat</button><button type="button" class="btn sm ghost" data-a="lsRes">Rapportera bara resultatet</button></div>');
}
const __openMatchLs = openMatch;
openMatch = function (id) { const r = __openMatchLs.apply(this, arguments); try { lsKort(MX.matches[id] || MX_DRAFT[id]); } catch (e) { console.error(e); } return r; };
const lsLas = () => { const v = (s, d) => { const x = Number($(s)?.value); return Number.isFinite(x) ? x : d; }; if (!LSF) return; LSF.per = v('#ls-per', LSF.per); LSF.min = v('#ls-min', LSF.min); LSF.us = Math.max(0, v('#ls-us', LSF.us)); LSF.them = Math.max(0, v('#ls-them', LSF.them)); };
Object.assign(A, {
  lsSen: () => { const m = curM(); if (!m) return; if (m.draft) { toast('Spara matchen först'); return; } LSF = { id: m.id, mode: 'sen', per: 1, min: 10, us: 0, them: 0, on: [] }; openMatch(m.id, true); $('#match-root .m-day')?.scrollIntoView({ block: 'start' }); },
  lsRes: () => { const m = curM(); if (!m) return; if (m.draft) { toast('Spara matchen först'); return; } const s = m.live && m.live.score || [0, 0]; LSF = { id: m.id, mode: 'res', us: s[0], them: s[1], on: [] }; openMatch(m.id, true); $('#ls-us')?.focus(); },
  lsAvbryt: () => { LSF = null; openMatch(MOPEN, true); },
  lsOn: el => {
    lsLas(); const m = curM(); const x = +el.dataset.v; const i = LSF.on.indexOf(x);
    if (i >= 0) LSF.on.splice(i, 1); else if (LSF.on.length < lsAntal(m)) LSF.on.push(x); else { toast('Det får bara vara ' + lsAntal(m) + ' på planen'); return; }
    openMatch(m.id, true); $('#match-root [data-a=lsOn][data-v="' + x + '"]')?.focus();
  },
  lsSenStart: () => {
    lsLas(); const m = curM(); if (!m || !LSF.on.length) return; ensureTeam(m);
    const L = liveInit(m); const pm = L.perMin; const per = Math.max(1, Math.min(L.periods, LSF.per)); const min = Math.max(0, Math.min(pm, LSF.min));
    L.period = per; L.clock = (per - 1) * pm * 60 + min * 60; L.lateStart = L.clock; L.score = [LSF.us, LSF.them]; L.running = false; L.ended = false;
    LSF.on.forEach(x => { if (!L.squad.includes(x)) L.squad.push(x); });
    L.slots = Array.from({ length: L.slots.length }, (_, i) => LSF.on[i] != null ? LSF.on[i] : null);
    L.lastSub = {}; LSF.on.forEach(x => { L.lastSub[x] = L.clock; });
    L.notes.push({ min: Math.floor(L.clock / 60), txt: 'Registreringen började här (period ' + per + ', ' + min + ' min). Tiden före är inte registrerad.' });
    LSF = null; saveMx('matches', m); liveOpen(m); toast('Klockan står på ' + lsMmss(min * 60) + ' – tryck Fortsätt när spelet är igång');
  },
  lsResSpara: () => {
    lsLas(); const m = curM(); if (!m) return;
    if (m.live && !m.live.resultOnly && Object.keys(m.live.played || {}).length) { m.live.score = [LSF.us, LSF.them]; m.live.ended = true; }
    else { delete m.live; const L = liveInit(m); L.resultOnly = true; L.ended = true; L.score = [LSF.us, LSF.them]; L.played = {}; L.start = null; }
    LSF = null; saveMx('matches', m); openMatch(m.id, true); toast('Resultatet är sparat – ingen speltid loggad');
  },
  lvMal: el => {
    const m = MX.matches[LIVE.id]; const L = m.live; L.mal = L.mal || {}; const o = (m.obs || []).find(x => x.id === el.dataset.id); if (!o) return;
    const r = L.mal[o.id] = L.mal[o.id] || [0, 0]; r[+el.dataset.v]++;
    L.notes.push({ min: Math.floor(L.clock / 60) + 1, txt: lvMalEtikett(o)[+el.dataset.v] + ': ' + o.txt });
    saveMx('matches', m, true); renderLive(); toast(lvMalEtikett(o)[+el.dataset.v]);
  },
});
/* Matchdag-knappen på en match med bara resultat öppnar resultatet i stället */
const __liveOpenLs = A.liveOpen;
A.liveOpen = el => { const m = curM(); if (m && m.live && m.live.resultOnly) { A.lsRes(); return; } return __liveOpenLs(el); };

/* Speltid och bytesförslag räknar bara den registrerade tiden */
const __liveSuggLs = liveSugg;
liveSugg = function (m) {
  const L = m && m.live; if (!L || !L.lateStart) return __liveSuggLs.apply(this, arguments);
  const c = L.clock; const ls = {}; Object.keys(L.lastSub || {}).forEach(k => { ls[k] = L.lastSub[k]; L.lastSub[k] -= L.lateStart; });
  L.clock = Math.max(0, c - L.lateStart);
  try { return __liveSuggLs.apply(this, arguments); } finally { L.clock = c; Object.assign(L.lastSub, ls); }
};
const lvMalEtikett = o => o.typ === 'utnyttja' ? ['Vi utnyttjade det', 'Missade läget'] : ['Vi stoppade det', 'De lyckades'];
const __liveHTMLLs = liveHTML;
liveHTML = function (m) {
  let h = __liveHTMLLs.apply(this, arguments); const L = m.live;
  if (L.lateStart) {
    const tot = L.periods * L.perMin * 60 - L.lateStart; const on = L.slots.filter(x => x != null).length;
    const fair = Math.round(tot * on / Math.max(1, L.squad.length) / 60);
    h = h.replace(/Speltid \(rättvist ≈ \d+ min var\)/, 'Speltid från ' + lsMmss(L.lateStart) + ' (rättvist ≈ ' + fair + ' min var)');
    h = h.replace('<div class="lv-sug"', '<p class="tiny lv-sen">Registrerat från period ' + (Math.floor(L.lateStart / (L.perMin * 60)) + 1) + ', ' + lsMmss(L.lateStart % (L.perMin * 60)) + '. Tiden före är inte registrerad.</p><div class="lv-sug"');
  }
  const O = (m.obs || []).slice(0, 2);
  if (O.length) {
    const M = L.mal || {};
    h = h.replace('<div class="lv-sug"', '<div class="lv-mal" role="group" aria-label="Matchmål från sidlinjen"><span class="label">Matchmål</span>' + O.map(o => { const r = M[o.id] || [0, 0]; const e = lvMalEtikett(o); return '<div class="lv-mal-r"><span class="small">' + esc(o.vill || o.txt) + '</span><div class="row" style="gap:6px"><button type="button" class="btn sm" data-a="lvMal" data-id="' + o.id + '" data-v="0">' + e[0] + ' <b class="num">' + r[0] + '</b></button><button type="button" class="btn sm ghost" data-a="lvMal" data-id="' + o.id + '" data-v="1">' + e[1] + ' <b class="num">' + r[1] + '</b></button></div></div>'; }).join('') + '</div><div class="lv-sug"');
  }
  return h;
};
/* Efter matchen: siffrorna från sidlinjen vid varje observation */
const __afterHTMLLs = afterHTML;
afterHTML = function (m) {
  let h = __afterHTMLLs.apply(this, arguments); const M = m.live && m.live.mal; if (!M) return h;
  (m.obs || []).forEach(o => { const r = M[o.id]; if (!r) return; const e = lvMalEtikett(o); h = h.replace('<span class="small">' + esc(o.txt) + '</span><div class="mini-seg"', '<span class="small">' + esc(o.txt) + ' <span class="muted">· från sidlinjen: ' + e[0].toLowerCase() + ' ' + r[0] + ', ' + e[1].toLowerCase() + ' ' + r[1] + '</span></span><div class="mini-seg"'); });
  return h;
};
/* Säsongens speltid räknar aldrig matcher med bara resultat */
const __seasonPlayLs = seasonPlay;
seasonPlay = function (exceptId) {
  const dolda = matchList().filter(m => m.live && m.live.resultOnly); const spar = dolda.map(m => m.live.played); dolda.forEach(m => { m.live.played = {}; });
  try { return __seasonPlayLs.apply(this, arguments); } finally { dolda.forEach((m, i) => { m.live.played = spar[i]; }); }
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.ls-sc{gap:8px;flex-wrap:wrap}.ls-sc .fd-f{max-width:120px}.ls-on{margin:4px 0}.lv-sen{margin:4px 0;opacity:.85}'
    + '.lv-mal{margin:8px 0;padding:8px;border-radius:10px;background:rgba(255,255,255,.08)}.lv-mal-r{display:flex;flex-direction:column;gap:4px;margin:6px 0}';
  document.head.appendChild(css);
})();
