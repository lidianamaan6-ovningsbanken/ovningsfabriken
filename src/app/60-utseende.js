/* ---------- Utseende: övningsbankens kort, feedbackfliken och matchfliken ----------
 * – Textövningar (utan film och animation) får ett ljust, lugnt omslag i stället för ett mörkt gräsfoto.
 *   Den ärliga texten "Textinstruktion · Ingen animation ännu" flyttas från bilden till kortets text,
 *   så att den inte klipps på mobil.
 * – Mobil: bilden överst i kortet i full bredd; textövningar visas utan tomt omslag.
 * – "Lägg i pass" och favoritstjärnan på samma rad.
 * – Feedbackfliken är mindre och täcker inte innehållet.
 * – På dator syns loggan bara en gång (i sidomenyn).
 */
const __bankCardsUts = workspaceBankCards;
workspaceBankCards = function () {
  const h = __bankCardsUts.apply(this, arguments);
  return h.replace(/<article class="of-exercise[\s\S]*?<\/article>/g, kort => {
    const m = kort.match(/<span class="an-ingen-kort">([^<]*)<\/span>/);
    if (!m) return kort;
    return kort.replace(m[0], '')
      .replace('of-exercise-visual of-exercise-cover"', 'of-exercise-visual of-exercise-cover uts-text"')
      .replace(/(<h2>[\s\S]*?<\/h2>)/, '$1<p class="uts-ingen">' + m[1] + '</p>');
  });
};
(function () {
  const css = document.createElement('style');
  css.textContent = [
    /* ljust omslag för textövningar */
    '.of-exercise-cover.uts-text{background:#e9efe9;background-image:repeating-linear-gradient(90deg,transparent 0 23px,rgba(28,77,53,.06) 23px 24px),linear-gradient(#eef3ee,#e3ebe4)}',
    '.of-exercise-cover.uts-text .of-cover-icon{color:#2a5a43;background:#fff;border-color:#cfdcd2;box-shadow:0 1px 3px rgba(20,50,35,.08);margin-top:0}',
    '.of-exercise-cover.uts-text .of-exercise-preview{min-height:84px}',
    ':root[data-theme="dark"] .of-exercise-cover.uts-text{background:#1d2a23;background-image:none}',
    ':root[data-theme="dark"] .of-exercise-cover.uts-text .of-cover-icon{background:#26372e;color:#cfe3d6;border-color:#3a5245}',
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .of-exercise-cover.uts-text{background:#1d2a23;background-image:none}:root:not([data-theme="light"]) .of-exercise-cover.uts-text .of-cover-icon{background:#26372e;color:#cfe3d6;border-color:#3a5245}}',
    '.uts-ingen{margin:2px 0 4px;font-size:12px;color:var(--muted,#5d6b62)}',
    /* märkning och knappar */
    '.of-exercise .pi{white-space:nowrap;font-size:12px;padding:3px 9px}',
    '.pi-knappar{flex-wrap:nowrap;align-items:center}',
    '.pi-knappar .of-exercise-add{flex:1 1 auto}',
    '.pi-knappar .pi-fav{flex:0 0 auto;width:44px;height:44px;padding:0;display:grid;place-items:center;font-size:20px;line-height:1;border-radius:12px}',
    '.pi-knappar .pi-fav[aria-pressed="true"]{color:#c58a00}',
    /* mobil: bilden överst i full bredd, textövningar utan tomt omslag */
    '.of-cover-icon svg{min-height:0!important;height:20px!important;width:20px}',
    '@media (max-width:475px){',
    '  .of-exercise{grid-template-columns:1fr}',
    '  .of-exercise-visual:not(.of-exercise-cover) .of-exercise-preview{height:150px;min-height:0}',
    '  .of-exercise-visual:not(.of-exercise-cover) .of-exercise-preview svg{height:100%;min-height:0;width:100%}',
    '  .of-exercise-cover.uts-text{display:none}',
    '  .of-exercise-cover:not(.uts-text) .of-exercise-preview{min-height:90px}',
    '  .of-exercise-body{padding:12px 14px 14px}',
    '  .of-exercise-body h2{font-size:18px;line-height:1.2}',
    '  .of-exercise .pi-rad{font-size:13px;line-height:1.35}',
    '  .pi-knappar .of-exercise-add{min-height:42px;padding:8px 18px;font-size:15px}',
    '  .pi-knappar .pi-fav{width:42px;height:42px}',
    '}',
    /* feedbackfliken: liten och ur vägen */
    '.fb-tab{padding:10px 5px;font-size:12px;opacity:.92;border-radius:0 10px 10px 0}',
    '@media (min-width:1050px){.fb-tab{top:auto;bottom:24px}}',
    '@media (max-width:1049px){.fb-tab{writing-mode:horizontal-tb;transform:none;top:auto;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));padding:0;width:42px;height:42px;border-radius:50%;justify-content:center}.fb-tab span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.fb-tab svg{transform:none;width:20px;height:20px}}',
    /* dator: loggan visas redan i sidomenyn */
    '@media (min-width:1050px){header.top .brand{display:none}header.top{justify-content:flex-end}}',
    /* matchfliken: tomläge */
    '.m-tom{display:grid;justify-items:center;gap:10px;padding:26px 20px}',
    '.m-tom p{max-width:520px;margin:0}',
    '.m-tom-steg{list-style:none;margin:8px 0 6px;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:100%;max-width:620px;counter-reset:mt}',
    '.m-tom-steg li{counter-increment:mt;display:grid;gap:3px;text-align:left;padding:12px 12px 12px 46px;position:relative;border:1px solid var(--line,#dfe5df);border-radius:14px;background:var(--surface-2,#f5f7f4)}',
    '.m-tom-steg li::before{content:counter(mt);position:absolute;left:12px;top:12px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:13px;background:#1f5a40;color:#fff}',
    '.m-tom-steg b{color:var(--ink)}.m-tom-steg span{font-size:13px;color:var(--muted,#5d6b62)}',
    '@media (max-width:640px){.m-tom{padding:20px 14px}.m-tom-steg{grid-template-columns:1fr;gap:6px}.m-tom-steg li{padding:8px 10px 8px 42px;grid-template-columns:auto 1fr;gap:8px;align-items:baseline}.m-tom-steg li::before{top:8px;left:10px;width:22px;height:22px}}',
  ].join('\n');
  document.head.appendChild(css);
})();

/* ---------- Matchsidan: matchkort överst, fasindikator och tydligare sektioner ---------- */
function utsMatchKort(m) {
  const idag = todayStr(); const d = m.date || '';
  const dagar = d ? Math.round((new Date(d + 'T12:00') - new Date(idag + 'T12:00')) / 864e5) : null;
  const L = m.live || {}; const slut = !!L.ended; const res = Array.isArray(L.score) ? L.score : null;
  const fas = slut || (dagar != null && dagar < 0) ? 'efter' : (dagar === 0 || (L.start && !slut)) ? 'dag' : 'fore';
  const nar = slut && res ? 'Slutresultat ' + res[0] + '–' + res[1]
    : dagar == null ? 'Datum saknas' : dagar === 0 ? 'Match i dag' : dagar === 1 ? 'I morgon' : dagar > 1 ? 'Om ' + dagar + ' dagar' : 'Spelad';
  const sf = sfOf(m.sf); const plats = m.home ? m.home[0].toUpperCase() + m.home.slice(1) : '';
  const steg = [['fore', 'Före'], ['dag', 'Matchdag'], ['efter', 'Efter']]; const fi = steg.findIndex(s => s[0] === fas);
  return '<section class="uts-mk" aria-label="Matchen i korthet">'
    + '<div class="uts-mk-top"><span class="uts-mk-tag">' + [plats, sf && sf[1]].filter(Boolean).map(esc).join(' · ') + '</span><span class="uts-mk-nar' + (fas === 'dag' ? ' idag' : '') + '">' + esc(nar) + '</span></div>'
    + '<h2 class="uts-mk-mot"><span>Mot</span> ' + esc(m.oppName || 'motståndare') + '</h2>'
    + '<p class="uts-mk-tid">' + (d ? esc(fmtDate(d)) : 'Välj datum') + (m.time ? ' · avspark ' + esc(m.time) : '') + (m.surface ? ' · ' + esc(m.surface) : '') + '</p>'
    + '<ol class="uts-fas" aria-label="Var i matchen ni är">' + steg.map(([k, t], i) => '<li class="' + (i < fi ? 'klar' : i === fi ? 'nu' : '') + '"' + (i === fi ? ' aria-current="step"' : '') + '><span></span>' + t + '</li>').join('') + '</ol>'
    + '</section>';
}
const __openMatchUts = openMatch;
openMatch = function (id) {
  const r = __openMatchUts.apply(this, arguments);
  try {
    const m = MX.matches[id] || MX_DRAFT[id]; const inn = document.querySelector('#match-root .mdet .sess-in, .mdet .sess-in');
    if (m && inn && !m.draft) { inn.querySelector('.uts-mk')?.remove(); inn.insertAdjacentHTML('afterbegin', utsMatchKort(m)); }
    /* spelad match: Matchdagen är historik, inte nästa steg – ta bort den gröna/orange framhävningen */
    if (m && m.live && m.live.ended) document.querySelectorAll('#match-root .m-day [data-a=liveOpen], #match-root .m-bar [data-a=liveOpen]').forEach(b => b.classList.remove('primary'));
  } catch (e) { }
  return r;
};
(function () {
  const css = document.createElement('style');
  css.textContent = [
    /* matchkortet: mörkgrönt i båda lägena */
    '.uts-mk{position:relative;overflow:hidden;margin:2px 0 14px;padding:18px 18px 16px;border-radius:20px;color:#f1f7f2;background:radial-gradient(120% 140% at 100% 0%,#2f7a55 0%,#1b4a35 45%,#11291f 100%);box-shadow:0 10px 30px rgba(10,30,20,.25)}',
    '.uts-mk::after{content:"";position:absolute;right:-40px;bottom:-60px;width:180px;height:180px;border:2px solid rgba(255,255,255,.08);border-radius:50%}',
    '.uts-mk-top{display:flex;justify-content:space-between;align-items:center;gap:8px}',
    '.uts-mk-tag{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#b9dcc6}',
    '.uts-mk-nar{font-size:12.5px;font-weight:800;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;white-space:nowrap}',
    '.uts-mk-nar.idag{background:#ff8a3d;color:#1b1206}',
    '.uts-mk-mot{margin:10px 0 2px;font-size:clamp(26px,7.5vw,34px);line-height:1.05;letter-spacing:-.03em;color:#fff}',
    '.uts-mk-mot span{font-weight:500;opacity:.7}',
    '.uts-mk-tid{margin:0;font-size:14px;color:#cfe5d7}',
    '.uts-fas{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:16px 0 0;padding:0;position:relative;z-index:1}',
    '.uts-fas li{display:grid;gap:6px;font-size:12px;font-weight:700;color:#a9c9b5}',
    '.uts-fas li span{height:5px;border-radius:3px;background:rgba(255,255,255,.16)}',
    '.uts-fas li.klar span{background:#8fd3a8}.uts-fas li.nu span{background:#ff8a3d}.uts-fas li.nu{color:#fff}',
    /* toppraden: Ta bort lugnare */
    '.det-bar .btn.danger{color:var(--muted)!important;font-weight:600;font-size:13px;opacity:.85}',
    '.mdet .det-bar-t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    /* sektionerna */
    '.mdet .sess-in>details.card,.mdet .sess-in>.card{border-radius:18px}',
    '.mdet details.msec>summary,.mdet details.m-deep>summary{list-style:none;position:relative;padding-right:30px;cursor:pointer}',
    '.mdet details.msec>summary::-webkit-details-marker,.mdet details.m-deep>summary::-webkit-details-marker{display:none}',
    '.mdet details.msec>summary::after,.mdet details.m-deep>summary::after{content:"";position:absolute;right:4px;top:50%;width:9px;height:9px;margin-top:-6px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg);transition:transform .2s}',
    '.mdet details[open]>summary::after{transform:rotate(225deg);margin-top:-1px}',
    '.mdet details.msec>summary b,.mdet details.m-deep>summary b{font-size:17px}',
    '.mdet .msec-s{font-size:12px;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--surface-2);color:var(--muted)}',
    '.mdet details.m-deep>summary{display:grid;gap:2px}',
    '.mdet .m-deep>summary b::before,.mdet .m-deep[open]>summary b::before{content:none}',
    '.mdet .msec-s{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:48%}',
    '.mdet details.msec>summary{gap:8px;align-items:center}',
    '.mdet .m-deep>summary .small{font-size:13px}',
    '@media (max-width:520px){.mdet details.m-deep{padding-left:12px;padding-right:12px}.mdet .m-deep-in details.card{border-radius:14px}}',
    /* Matchdagen-kortet */
    '.mdet .m-day{border-width:1.5px;padding:16px}',
    '.mdet .m-day-h b{font-size:19px}',
    '.mdet .m-day .btn.primary.big{width:100%;margin:10px 0 6px}',
    '.mdet .m-day .ls-alt{display:grid!important;gap:0;margin:4px 0 0}',
    '.mdet .m-day .ls-alt .btn,.mdet .m-day .dl-rad .btn{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:48px;padding:10px 2px;border:0;border-top:1px solid var(--line);border-radius:0;background:none;font-size:15px;font-weight:650;text-align:left}',
    '.mdet .m-day .ls-alt .btn::after,.mdet .m-day .dl-rad .btn::after{content:"›";font-size:22px;line-height:1;color:var(--muted)}',
    '.mdet .m-day .dl-rad{display:grid;gap:2px;margin:0}',
    '.mdet .m-day .dl-rad .tiny{padding:0 2px 2px}',
  ].join('\n');
  document.head.appendChild(css);
})();

/* ---------- Matchlistan: datumblock, nedräkning och nästa match framhävd ---------- */
const __matchTabUts = matchTabHTML;
matchTabHTML = function () {
  let h = __matchTabUts.apply(this, arguments); let forst = true;
  const kom = h.indexOf('<h3>Kommande</h3>'), spel = h.indexOf('<h3>Spelade</h3>');
  return h.replace(/<button type="button" class="sess-card" data-a="openMatch" data-id="([^"]+)"><span class="sess-date">[^<]*<\/span>/g, (hel, id, pos) => {
    const m = MX.matches[id]; if (!m || !m.date) return hel;
    const x = new Date(m.date + 'T12:00'); if (isNaN(x)) return hel;
    const dagar = Math.round((x - new Date(todayStr() + 'T12:00')) / 864e5);
    const kommande = kom >= 0 && pos > kom && (spel < 0 || pos < spel);
    const nasta = kommande && forst; if (nasta) forst = false;
    const nar = m.live && m.live.ended ? '' : dagar === 0 ? 'I dag' : dagar === 1 ? 'I morgon' : dagar > 1 ? 'Om ' + dagar + ' d' : '';
    const vd = x.toLocaleDateString('sv-SE', { weekday: 'short' }).replace('.', '');
    const man = x.toLocaleDateString('sv-SE', { month: 'short' }).replace('.', '');
    return '<button type="button" class="sess-card uts-mc' + (nasta ? ' uts-nasta' : '') + (m.live && m.live.ended ? ' uts-spelad' : '') + '" data-a="openMatch" data-id="' + id + '">'
      + '<span class="uts-mc-dag" aria-hidden="true"><small>' + esc(vd) + '</small><strong>' + x.getDate() + '</strong><small>' + esc(man) + '</small></span>'
      + (nar ? '<span class="uts-mc-nar">' + nar + '</span>' : '')
      + (m.live && m.live.ended && Array.isArray(m.live.score) ? '<span class="uts-mc-nar uts-res uts-res-' + (m.live.score[0] > m.live.score[1] ? 'v' : m.live.score[0] < m.live.score[1] ? 'f' : 'o') + '" aria-label="Resultat ' + m.live.score[0] + ' mot ' + m.live.score[1] + '">' + m.live.score[0] + '–' + m.live.score[1] + '</span>' : '')
      + '<span class="sess-date">' + [nasta ? 'Nästa match' : '', m.time ? 'kl ' + esc(m.time) : '', esc(m.home || '')].filter(Boolean).join(' · ') + '</span>';
  });
};
(function () {
  const css = document.createElement('style');
  css.textContent = [
    '.sess-card.uts-mc{position:relative;display:grid;grid-template-columns:58px minmax(0,1fr);column-gap:14px;row-gap:2px;align-items:center;text-align:left;padding:14px 16px;border-radius:18px}',
    '.uts-mc>*:not(.uts-mc-dag):not(.uts-mc-nar){grid-column:2}',
    '.uts-mc-dag{grid-column:1;grid-row:1/span 3;display:grid;justify-items:center;align-content:center;height:62px;border-radius:14px;background:var(--surface-2);color:var(--ink);line-height:1.05}',
    '.uts-mc-dag strong{font-size:24px;letter-spacing:-.02em}.uts-mc-dag small{font-size:11px;font-weight:700;text-transform:uppercase;color:var(--muted)}',
    '.uts-mc .sess-date{font-size:11.5px;padding-right:72px}',
    '.uts-mc b{font-size:19px}',
    '.uts-mc-nar{position:absolute;top:12px;right:12px;font-size:12px;font-weight:800;padding:3px 9px;border-radius:999px;background:var(--surface-2);color:var(--ink)}',
    '.uts-mc.uts-spelad .uts-mc-dag{opacity:.7}',
    '.of-hero-sub{display:block;margin-top:2px;font-size:12px;font-weight:600;opacity:.75;white-space:nowrap}',
    '.uts-res{font-size:14px;padding:4px 11px;font-variant-numeric:tabular-nums}',
    '.uts-res-v{background:#2f7a55;color:#fff}',
    '.uts-res-f{background:rgba(190,60,40,.14);color:#b0402a}',
    ':root[data-theme=dark] .uts-res-f{background:rgba(240,110,80,.18);color:#ff9d84}',
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .uts-res-f{background:rgba(240,110,80,.18);color:#ff9d84}}',
    /* nästa match: samma gröna känsla som matchkortet */
    '.sess-card.uts-nasta{border:0;color:#f1f7f2;background:radial-gradient(120% 160% at 100% 0%,#2f7a55 0%,#1b4a35 50%,#11291f 100%);box-shadow:0 10px 26px rgba(10,30,20,.22)}',
    '.uts-nasta .sess-date{color:#ffb27d!important}.uts-nasta b{color:#fff}.uts-nasta .small,.uts-nasta .muted{color:#c6dfcf!important}',
    '.uts-nasta .uts-mc-dag{background:rgba(255,255,255,.12);color:#fff}.uts-nasta .uts-mc-dag small{color:#b9dcc6}',
    '.uts-nasta .uts-mc-nar{background:#ff8a3d;color:#1b1206}',
  ].join('\n');
  document.head.appendChild(css);
})();

/* ---------- Flikrader: får alltid plats (rullar i sidled på mobil i stället för att klippas) ---------- */
(function () {
  const css = document.createElement('style');
  css.textContent = [
    '@media (max-width:640px){',
    '  .seg.lp-seg:not(.m-seg){display:flex!important;overflow-x:auto;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:none;gap:4px;padding:4px;mask-image:linear-gradient(90deg,#000 88%,transparent);-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent)}',
    '  .seg.lp-seg:not(.m-seg)::-webkit-scrollbar{display:none}',
    '  .seg.lp-seg:not(.m-seg) button{flex:0 0 auto;white-space:nowrap!important;padding:0 14px!important;font-size:13.5px!important;scroll-snap-align:start;min-height:40px}',
    '}',
  ].join('\n');
  document.head.appendChild(css);
})();
/* aktiv flik rullas fram så att den syns */
const __renderSegUts = render;
render = function () {
  const r = __renderSegUts.apply(this, arguments);
  try { const on = document.querySelector('.seg.lp-seg:not(.m-seg) button.on'); if (on && on.parentElement.scrollWidth > on.parentElement.clientWidth) on.parentElement.scrollLeft = Math.max(0, on.offsetLeft - 16); } catch (e) { }
  return r;
};

/* ---------- Läroplan: rutan "Vad betyder 40/60" läsbar i det gröna ålderskortet ---------- */
(function () {
  const css = document.createElement('style');
  css.textContent = '.lp-hero .fv.card{background:rgba(255,255,255,.1)!important;border:1px solid rgba(255,255,255,.22)!important;color:#fff!important;box-shadow:none}'
    + '.lp-hero .fv.card *{color:inherit}.lp-hero .fv.card .muted{color:#d5e8dc!important}';
  document.head.appendChild(css);
})();
