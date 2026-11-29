/* ===== Språk i PDF och sparade bilder =====
 * När ett annat språk än svenska är valt översätts texterna i PDF:er och bilder med samma ordlista som skärmen
 * (sprak.js), och PDF:en får ett inbäddat typsnitt med alla tecken: Noto Sans för latinska och kyrilliska språk,
 * Noto Sans + Noto Sans Arabic för arabiska och persiska. Typsnitten hämtas bara när någon skapar en PDF. */
(function () {
  const L = () => (window.OF_SPRAK && OF_SPRAK.lang !== 'sv') ? OF_SPRAK.lang : null;
  const T = s => (L() && typeof s === 'string') ? OF_SPRAK.t(s) : s;
  const RTL = l => l === 'ar' || l === 'fa';
  const __pT = pT;
  pT = function (s) {
    if (!L()) return __pT(s);
    return String(s == null ? '' : s).split('\n').map(x => T(x)).join('\n').replace(/[→⇒]/g, '->').replace(/[←]/g, '<-').replace(/…/g, '...').replace(/ /g, ' ');
  };
  const __wrap = wrapLines;
  wrapLines = function (ctx, text, maxW) { return __wrap(ctx, T(text), maxW); };
  const FONTS = {};
  const b64 = buf => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
  const getFont = f => FONTS[f] || (FONTS[f] = fetch('fonts/pdf/' + f + '?v=1').then(r => { if (!r.ok) throw new Error('typsnitt'); return r.arrayBuffer(); }).then(b64).catch(e => { delete FONTS[f]; throw e; }));
  let patched = false;
  const __load = loadJsPDF;
  loadJsPDF = function () {
    return __load().then(async J => {
      const l = L(); if (!l) return J;
      const fam = RTL(l) ? 'OFArab' : 'OFSans';
      try { const [r, b] = await Promise.all([getFont(fam + '-Regular.ttf'), getFont(fam + '-Bold.ttf')]); J.__ofFonts = { fam, r, b }; }
      catch (e) { J.__ofFonts = null; return J; }   // utan typsnitt: PDF:en skapas ändå, med de tecken standardtypsnittet har
      if (!patched) {
        patched = true;
        J.API.events.push(['addFonts', function () {
          const f = J.__ofFonts; if (!f || !L()) return;
          this.addFileToVFS(f.fam + '-R.ttf', f.r); this.addFont(f.fam + '-R.ttf', f.fam, 'normal');
          this.addFileToVFS(f.fam + '-B.ttf', f.b); this.addFont(f.fam + '-B.ttf', f.fam, 'bold');
        }]);
        J.API.events.push(['initialized', function () {   // jsPDF lägger setFont och text på varje dokument
          const f = J.__ofFonts; if (!f || !L()) return;
          const sf = this.setFont, tx = this.text;
          this.setFont = function (name, style, weight) { if (/helvetica/i.test(name || '')) name = f.fam; return sf.call(this, name, style, weight); };
          this.text = function (text, x, y, opt, ...rest) { text = Array.isArray(text) ? text.map(T) : T(text); return tx.call(this, text, x, y, opt, ...rest); };
          this.setFont(f.fam, 'normal');
        }]);
      }
      return J;
    });
  };
})();

/* ===== Filmernas text på andra språk =====
 * Texten i filmerna är inbränd på svenska. På andra språk visas en rad under filmen med en knapp till
 * animationen (”Visa för spelarna”), där samma steg och instruktioner visas på det valda språket. */
(function () {
  if (!window.OF_SPRAK || OF_SPRAK.lang === 'sv') return;
  const note = v => {
    if (v.nextElementSibling && v.nextElementSibling.classList.contains('of-film-sprak')) return;
    const scope = v.closest('#detail-root, .modal, .det, section, article') || document;
    if (!scope.querySelector('[data-a="show"]')) return;
    v.insertAdjacentHTML('afterend', '<p class="of-film-sprak">Texten i filmen är på svenska. <button type="button" class="link-b" data-film-anim>Visa animationen med texter på ditt språk</button></p>');
  };
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-film-anim]'); if (!b) return;
    const scope = b.closest('#detail-root, .modal, .det, section, article') || document;
    const s = scope.querySelector('[data-a="show"]'); if (s) s.click();
  });
  const scan = () => document.querySelectorAll('video.of-exercise-film').forEach(note);
  new MutationObserver(() => { clearTimeout(scan.t); scan.t = setTimeout(scan, 50); }).observe(document.body, { childList: true, subtree: true });
  scan();
})();

/* ===== Filmen går före den gamla animationen =====
 * Övningar med ny film: ”Visa för spelarna” visar filmen (stor, i loop) och PDF:en använder filmens bild,
 * så att bilden stämmer med filmen och instruktionerna. Övningar utan film fungerar som förut. */
const FILM_OF = new Map();
function exFilm(ex) {   // mönstret är delat i bitar så att bygg_lista.py inte läser det som ett filnamn
  if (!ex || !ex.id) return null;
  if (FILM_OF.has(ex.id)) return FILM_OF.get(ex.id);
  let f = null;
  try { const m = detHTML(ex).match(new RegExp('data-skydd-' + 'poster=.([^"]+).[^>]*>\\s*<source data-skydd-' + 'src=.([^"]+\\.mp4).')); if (m) f = { poster: m[1], src: m[2] }; } catch (e) { }
  FILM_OF.set(ex.id, f); return f;
}
const __openBoardFilm = openBoard;
openBoard = function (ex) {
  const f = exFilm(ex);
  if (!f) return __openBoardFilm(ex);
  BOARD_ID = ex.id;
  $('#board-root').innerHTML = '<div class="board" role="dialog" aria-label="Visa för spelarna"><div class="board-in">' +
    '<div class="spread"><span class="board-k">' + esc(ex.phase + (ex.stage ? ' · ' + ex.stage : '')) + '</span><button type="button" class="board-close" data-a="closeBoard">Stäng</button></div>' +
    '<h2 class="board-h">' + esc(ex.name) + '</h2>' + (ex.division ? '<div class="board-div num">' + esc(ex.division) + '</div>' : '') +
    '<video class="board-film" controls autoplay muted loop playsinline preload="auto" data-skydd-poster="' + esc(f.poster) + '" aria-label="' + esc(ex.name) + ' – övningsfilm"><source data-skydd-src="' + esc(f.src) + '" type="video/mp4"></video>' +
    kitRow(ex) +
    (ex.rules ? '<div><div class="board-k">Regler</div><p class="board-p">' + esc(ex.rules) + '</p></div>' : '') +
    ((ex.coachingPoints || []).length ? '<div><div class="board-k">Tänk på</div><ul class="board-ul">' + ex.coachingPoints.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul></div>' : '') +
    '</div></div>';
  document.body.style.overflow = 'hidden';
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => wakeLock = l).catch(() => { }); } catch (e) { }
  try { window.OF_SKYDD?.scan(document.getElementById('board-root')); } catch (e) { }
};
/* PDF: filmens bild (samma som filmens första bild) i stället för den gamla ritningen */
function filmPosterData(name) {
  return new Promise(res => {
    const im = new Image(); im.crossOrigin = 'anonymous'; im.setAttribute('data-skydd-src', name);
    im.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:0;top:0';
    const done = v => { clearTimeout(t); im.remove(); res(v); };
    const t = setTimeout(() => done(null), 5000);
    im.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = 1400; c.height = Math.round(1400 * BH / BW);
        const x = c.getContext('2d'); x.fillStyle = '#0d1a14'; x.fillRect(0, 0, c.width, c.height);   // hela filmbilden syns
        const s = Math.min(c.width / im.naturalWidth, c.height / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
        x.drawImage(im, (c.width - w) / 2, (c.height - h) / 2, w, h);
        done(c.toDataURL('image/jpeg', 0.9));
      } catch (e) { done(null); }
    };
    im.onerror = () => done(null);
    document.body.appendChild(im);
    try { window.OF_SKYDD?.scan(); } catch (e) { }
  });
}
const __exImgData0Film = exImgData0;
exImgData0 = async function (ex) {
  const f = exFilm(ex);
  if (f) { const d = await filmPosterData(f.poster); if (d) return d; }
  return __exImgData0Film(ex);
};
