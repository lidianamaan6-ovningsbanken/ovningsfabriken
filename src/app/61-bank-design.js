/* ---------- Övningsbanken: ny design ----------
 * – Mörkgrön toppyta (planens färger) med sökfält och filter, sidan får en lugn gräsrandig bakgrund.
 * – Ämneschips och "Idag" ligger i en gemensam filterpanel.
 * – Alla omslag ser ut som en plan: animation, filmens stillbild eller ett grönt textomslag.
 *   Sams övningar visar animationen på kortet (ritningen finns kvar i övningen).
 * – En liten märkning på bilden säger vad som finns: Film, Animation eller Textinstruktion.
 * – "Ej granskad" visas inte längre på korten. Granskade övningar har fortfarande sin gröna märkning.
 */
const BD_CAT = { lek: 'Lek', pass: 'Passning', poss: 'Possession', duel: 'Duell', fin: 'Avslut', spel: 'Spel', press: 'Press', def: 'Försvar', fast: 'Fasta situationer', prev: 'Skadeförebyggande', fys: 'Fys och koordination' };
const BD_SVG = {
  film: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
  anim: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="17" r="2.4" fill="currentColor"/><circle cx="18" cy="7" r="2.4" fill="currentColor"/><path d="M8 15.5 16 8.5" stroke="currentColor" stroke-width="2" stroke-dasharray="2.5 2.5" fill="none"/></svg>',
  text: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h12M6 10h12M6 15h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
  sok: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
};

/* Sams övningar: animationen som miniatyr i stället för den ljusa ritningen */
const __thumbBd = thumbSVG;
thumbSVG = function (ex) {
  const id = ex && (ex.basedOn || String(ex.id || '').replace(/^bank-/, ''));
  if (id && typeof SAM_ANIM !== 'undefined' && SAM_ANIM.has(id) && ANIMS[id]) {
    try { return __thumbSVGSam.apply(this, arguments); } catch (e) { }
  }
  return __thumbBd.apply(this, arguments);
};

function bdMedia(b) {
  const film = OF_EXERCISE_FILM_IDS.has(b.id);
  const lv = exerciseAnimationState(bankToEx(b)).level;
  const sam = typeof SAM_ANIM !== 'undefined' && SAM_ANIM.has(b.id);
  if (film) return { k: 'film', t: lv !== 'text' ? 'Film + animation' : 'Film', cover: lv === 'text' };
  if (sam) return { k: 'anim', t: 'Animation + ritning', cover: false };
  if (lv === 'text') return { k: 'text', t: 'Textinstruktion', cover: true };
  if (lv === 'bild') return { k: 'text', t: 'Ritning', cover: false };
  return { k: 'anim', t: 'Animation', cover: false };
}

const __bankCardsBd = workspaceBankCards;
workspaceBankCards = function () {
  let h = __bankCardsBd.apply(this, arguments);
  h = h.replace(/<span class="pi pi-ogr"[^>]*>[^<]*<\/span>/g, '');
  return h.replace(/<article class="of-exercise([^"]*)">([\s\S]*?)<\/article>/g, (hel, cls, inner) => {
    const id = (inner.match(/data-id="bank-([^"]+)"/) || [])[1];
    const b = id && bankById(id);
    if (!b) return hel;
    const m = bdMedia(b); const cat = catOf(b);
    let v = inner;
    if (m.cover) {
      const poster = m.k === 'film' && OF_FILM_POSTERS[id];
      const omslag = poster
        ? '<span class="of-crop bd-poster"><img data-skydd-src="' + esc(skyddName(poster)) + '" alt="" loading="lazy" width="720" height="720"></span><span class="bd-play" aria-hidden="true">' + BD_SVG.film + '</span>'
        : '<span class="bd-tc" aria-hidden="true"><span class="bd-tc-ico">' + BD_SVG.text + '</span><span class="bd-tc-t">' + esc(BD_CAT[cat] || 'Övning') + '</span></span>';
      v = v.replace(/(<button type="button" class="of-exercise-preview"[^>]*>)[\s\S]*?(<\/button>)/, '$1' + omslag + '$2')
        .replace(/of-exercise-visual of-exercise-cover( uts-text)?"/, 'of-exercise-visual ' + (poster ? 'bd-film-cover' : 'bd-text-cover') + '"');
    }
    v = v.replace(/(<div class="of-exercise-visual[^"]*">)/, '$1<span class="bd-tag bd-tag-' + m.k + '">' + BD_SVG[m.k] + esc(m.t) + '</span>')
      .replace(/<p class="tiny muted">Övningsfilm<\/p>/, '')
      .replace(/<p class="uts-ingen">[^<]*<\/p>/, '')
      .replace('<span class="of-exercise-stage">', '<span class="of-exercise-stage bd-c bd-c-' + esc(cat) + '">');
    return '<article class="of-exercise bd-kort' + cls + '">' + v + '</article>';
  });
};

/* Toppytan: rubrik, siffror, sök och avancerade filter på mörkgrön plan */
const __bankHTMLBd = bankHTML;
bankHTML = function () {
  let h = __bankHTMLBd.apply(this, arguments);
  const start = h.indexOf('<section class="of-bank">'); const slut = h.indexOf('<div id="of-bank-results">');
  if (start < 0 || slut < 0) return h;
  const s = start + '<section class="of-bank">'.length;
  const film = BANK.filter(b => OF_EXERCISE_FILM_IDS.has(b.id)).length;
  const fakta = '<p class="bd-fakta"><span><b>' + BANK.length.toLocaleString('sv-SE') + '</b> övningar</span><span><b>' + film.toLocaleString('sv-SE') + '</b> med film</span><span><b>' + CATS.length + '</b> kategorier</span></p>';
  let topp = h.slice(s, slut)
    .replace('<label for="of-bank-query">Sök övning</label>', '<label for="of-bank-query" class="bd-sr">Sök övning</label><span class="bd-sok-ikon" aria-hidden="true">' + BD_SVG.sok + '</span>')
    .replace(/(<p>Hitta en övning[^<]*<\/p>)/, '$1' + fakta);
  return h.slice(0, s) + '<div class="bd-hero">' + topp + '</div>' + h.slice(slut);
};

/* Sidans bakgrund följer med när banken visas */
const __renderBd = render;
render = function () {
  const r = __renderBd.apply(this, arguments);
  document.documentElement.classList.toggle('bd-bank', ST.view === 'bank');
  return r;
};

(function () {
  const plan = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 260' fill='none' stroke='%23ffffff' stroke-opacity='.10' stroke-width='2'%3E%3Crect x='10' y='10' width='380' height='240' rx='4'/%3E%3Cpath d='M200 10v240'/%3E%3Ccircle cx='200' cy='130' r='44'/%3E%3Crect x='10' y='70' width='60' height='120'/%3E%3Crect x='330' y='70' width='60' height='120'/%3E%3C/svg%3E\")";
  const css = document.createElement('style');
  css.textContent = [
    /* färger per kategori */
    ':root{--bd-lek:#c2410c;--bd-pass:#0f766e;--bd-poss:#4f46e5;--bd-duel:#be123c;--bd-fin:#b45309;--bd-spel:#15803d;--bd-press:#7c3aed;--bd-def:#1d4ed8;--bd-bg1:#edf2ea;--bd-bg2:#e7eee4;--bd-panel:#fff}',
    ':root[data-theme="dark"]{--bd-lek:#fb923c;--bd-pass:#2dd4bf;--bd-poss:#a5b4fc;--bd-duel:#fda4af;--bd-fin:#fbbf24;--bd-spel:#86efac;--bd-press:#c4b5fd;--bd-def:#93c5fd;--bd-bg1:#13201a;--bd-bg2:#16241d;--bd-panel:#1d2d25}',
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bd-lek:#fb923c;--bd-pass:#2dd4bf;--bd-poss:#a5b4fc;--bd-duel:#fda4af;--bd-fin:#fbbf24;--bd-spel:#86efac;--bd-press:#c4b5fd;--bd-def:#93c5fd;--bd-bg1:#13201a;--bd-bg2:#16241d;--bd-panel:#1d2d25}}',
    /* sidans bakgrund: svaga klippränder som på en gräsplan */
    'html.bd-bank body,html.bd-bank main{background-color:var(--bd-bg1);background-image:repeating-linear-gradient(90deg,var(--bd-bg1) 0 72px,var(--bd-bg2) 72px 144px)}',
    /* toppytan */
    '.bd-hero{position:relative;overflow:hidden;border-radius:24px;padding:28px 28px 22px;margin-bottom:18px;color:#fff;background:' + plan + ' right -40px center/auto 128% no-repeat,radial-gradient(120% 140% at 0% 0%,#1B4D38 0%,#14402E 50%,#0E3123 100%);box-shadow:0 18px 40px -22px rgba(9,40,26,.7)}',
    '.bd-hero .of-page-heading h1{color:#fff}',
    '.bd-hero .of-page-heading p{color:#cfe6d6;margin-top:4px}',
    '.bd-fakta{display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 0 0!important;font-size:13px;color:#b9dcc5!important}',
    '.bd-fakta b{color:#fff;font-size:15px;margin-right:4px}',
    '.bd-hero .of-bank-toolbar{margin-top:20px;gap:10px}',
    '.bd-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '.bd-hero .of-bank-search{position:relative}',
    '.bd-sok-ikon{position:absolute;left:18px;top:50%;transform:translateY(-50%);width:20px;height:20px;color:#2a6b4b;pointer-events:none;z-index:1}',
    '.bd-sok-ikon svg{width:20px;height:20px;display:block}',
    '.bd-hero #of-bank-query{width:100%;min-height:56px;border-radius:16px;border:0;padding:0 18px 0 50px;font-size:17px;background:#fff;color:#14261d;box-shadow:0 8px 24px -10px rgba(0,0,0,.45)}',
    '.bd-hero #of-bank-query::placeholder{color:#6d7f74}',
    '.bd-hero #of-bank-query:focus-visible{outline:3px solid #d9ecb8;outline-offset:2px}',
    '.bd-hero .of-bank-filters{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);border-radius:14px;color:#fff;padding:0 14px}',
    '.bd-hero .of-bank-filters summary{color:#fff;list-style:none;display:flex;align-items:center;gap:8px;padding:11px 0}',
    '.bd-hero .of-bank-filters summary::-webkit-details-marker{display:none}',
    '.bd-hero .of-bank-filters summary::before{content:"";width:16px;height:16px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M3 5h18l-7 8v6l-4 2v-8z\'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M3 5h18l-7 8v6l-4 2v-8z\'/%3E%3C/svg%3E") center/contain no-repeat}',
    '.bd-hero .of-bank-filters summary::after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .15s}',
    '.bd-hero .of-bank-filters[open] summary::after{transform:rotate(-135deg)}',
    '.bd-hero .of-bank-filters[open]{background:var(--bd-panel);color:var(--ink);border-color:transparent;padding-bottom:14px}',
    '.bd-hero .of-bank-filters[open] summary{color:var(--ink)}',
    '.bd-hero .of-bank-filters .of-text-action,.bd-hero .of-bank-hint{color:var(--ink)}',
    /* filterpanel: ämneschips + idag i ett kort */
    '#of-bank-results .sv-chips{background:var(--bd-panel);border:1px solid var(--line);border-bottom:0;border-radius:18px 18px 0 0;padding:14px 16px 10px;margin:0;gap:8px}',
    '#of-bank-results .sv-chips > span{width:100%;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:2px}',
    '#of-bank-results .sv-chip{min-height:38px;border-radius:999px;padding:6px 15px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font-weight:600;transition:background .15s,border-color .15s,transform .1s}',
    '#of-bank-results .sv-chip:hover{border-color:#2a7a55;background:var(--accent-soft)}',
    '#of-bank-results .sv-chip.on{background:#1f6143;border-color:#1f6143;color:#fff}',
    '#of-bank-results .sv-chip.on::before{content:"✓ "}',
    '#of-bank-results .pi-forut{background:var(--bd-panel);border:1px solid var(--line);border-top:1px dashed var(--line);border-radius:0 0 18px 18px;padding:10px 16px 14px;margin:0 0 16px;box-shadow:0 10px 24px -18px rgba(16,40,32,.35)}',
    '#of-bank-results .pi-forut > span:first-child{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}',
    '#of-bank-results .of-bank-age{border-radius:14px;background:var(--bd-panel);border:1px solid var(--line);border-left:5px solid #2a7a55;color:var(--ink);padding:12px 16px}',
    '#of-bank-results .of-bank-age *{color:var(--ink)}',
    '#of-bank-results .of-bank-count{font-size:15px;font-weight:700;color:var(--ink);margin:14px 2px 10px}',
    '#of-bank-results .sv-tre{border-radius:18px;border-left:5px solid #2a7a55}',
    /* korten */
    '.of-bank-grid{gap:18px}',
    '.bd-kort{border:0;border-radius:18px;background:var(--bd-panel);box-shadow:0 1px 2px rgba(16,40,32,.06),0 10px 26px -14px rgba(16,40,32,.28);transition:transform .15s ease,box-shadow .15s ease}',
    '.bd-kort:hover{transform:translateY(-3px);box-shadow:0 2px 4px rgba(16,40,32,.08),0 18px 34px -16px rgba(16,40,32,.38)}',
    '@media (prefers-reduced-motion:reduce){.bd-kort,.bd-kort:hover{transition:none;transform:none}}',
    '.bd-kort .of-exercise-visual{background:#1f5a40;min-height:0}',
    '.bd-kort .of-exercise-preview > svg{height:150px}',
    '.bd-kort .of-exercise-preview{height:150px;overflow:hidden;position:relative}',
    '.bd-tag{position:absolute;left:10px;top:10px;z-index:2;display:inline-flex;align-items:center;gap:5px;padding:4px 10px 4px 7px;border-radius:999px;font-size:12px;font-weight:700;line-height:1.2;color:#fff;background:rgba(8,28,20,.72);backdrop-filter:blur(4px);pointer-events:none}',
    '.bd-tag svg{width:14px;height:14px;flex:0 0 14px}',
    '.bd-tag-film{background:rgba(194,65,12,.92)}',
    '.bd-tag-text{background:rgba(255,255,255,.92);color:#1d3a2c}',
    /* filmens stillbild */
    '.bd-film-cover .bd-poster{display:block;width:100%;height:150px}',
    '.bd-film-cover .bd-poster{position:relative;aspect-ratio:auto;background:#0d2219}',
    '.bd-film-cover .bd-poster img{position:static;left:auto;top:auto;max-width:100%;width:100%;height:100%;object-fit:cover;object-position:50% 50%;display:block}',
    '.bd-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.92);color:#c2410c;box-shadow:0 6px 18px rgba(0,0,0,.35)}',
    '.bd-play svg{width:24px;height:24px;margin-left:3px}',
    /* textomslag: samma plan som animationerna */
    '.bd-text-cover{background:#1f5a40}',
    '.bd-text-cover .of-exercise-preview{display:grid;place-items:center;background:' + plan + ' center/92% auto no-repeat,repeating-linear-gradient(90deg,#1f5a40 0 26px,#22624a 26px 52px)}',
    '.bd-tc{display:grid;justify-items:center;gap:8px;color:#e6f2ea}',
    '.bd-tc-ico{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25)}',
    '.bd-tc-ico svg{width:22px!important;height:22px!important;min-height:0!important}',
    '.bd-tc-t{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}',
    /* kategorirad */
    '.bd-c{display:inline-flex;align-items:center;gap:6px;color:var(--muted)}',
    '.bd-c::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--bd-c,#2a7a55);flex:0 0 8px}',
    '.bd-c-lek{--bd-c:var(--bd-lek)}.bd-c-pass{--bd-c:var(--bd-pass)}.bd-c-poss{--bd-c:var(--bd-poss)}.bd-c-duel{--bd-c:var(--bd-duel)}.bd-c-fin{--bd-c:var(--bd-fin)}.bd-c-spel{--bd-c:var(--bd-spel)}.bd-c-press{--bd-c:var(--bd-press)}.bd-c-def{--bd-c:var(--bd-def)}',
    '.bd-kort .of-exercise-body{padding:14px 16px 16px;gap:7px}',
    '.bd-kort .of-exercise-body h2{font-size:18px;line-height:1.2}',
    /* mörkt läge */
    ':root[data-theme="dark"] .bd-kort{box-shadow:0 1px 2px rgba(0,0,0,.4),0 12px 28px -16px rgba(0,0,0,.7)}',
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .bd-kort{box-shadow:0 1px 2px rgba(0,0,0,.4),0 12px 28px -16px rgba(0,0,0,.7)}}',
    /* mobil */
    '@media (max-width:640px){.bd-hero{border-radius:18px;padding:20px 16px 16px;margin:0 0 14px;background-size:auto 110%,auto}.bd-hero .of-page-heading h1{font-size:30px}.bd-hero .of-page-heading p{font-size:15px}.bd-fakta{font-size:12px!important}.bd-fakta b{font-size:14px}.bd-hero .of-bank-toolbar{margin-top:14px}.bd-fakta{gap:4px 12px}.bd-hero #of-bank-query{min-height:52px;font-size:16px}',
    '  html.bd-bank body,html.bd-bank main{background-image:none}',
    '  #of-bank-results .sv-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding:12px 12px 8px}#of-bank-results .sv-chips::-webkit-scrollbar{display:none}#of-bank-results .sv-chips > span{display:none}#of-bank-results .sv-chip{flex:0 0 auto}',
    '  #of-bank-results .pi-forut{padding:10px 12px 12px}}',
    '@media (max-width:475px){.bd-kort .of-exercise-preview,.bd-kort .of-exercise-preview > svg,.bd-film-cover .bd-poster{height:150px}.of-exercise-cover.bd-text-cover,.bd-text-cover{display:block}.bd-text-cover .of-exercise-preview{height:84px;min-height:0}.bd-tc{grid-auto-flow:column;align-items:center}.bd-tc-ico{width:36px;height:36px;border-radius:11px}}',
    /* solläge: hög kontrast, inga mönster */
    'html[data-sun].bd-bank body,html[data-sun].bd-bank main{background:#fff}',
    'html[data-sun] .bd-hero{background:#0d3323}',
  ].join('\n');
  document.head.appendChild(css);
})();
