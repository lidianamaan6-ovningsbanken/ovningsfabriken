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
