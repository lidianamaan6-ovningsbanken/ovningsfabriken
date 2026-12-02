/* ===== Matchanalys med videolänk (Veo, YouTube, Vimeo) =====
 * I matchanalysen kan tränaren klistra in en länk i stället för att ladda upp en fil.
 * – YouTube och Vimeo visas inbäddade i analysen. Klick på en observation spelar videon från den tiden.
 * – Veo tillåter inte att deras matcher visas inuti andra webbplatser (Veos server skickar X-Frame-Options: DENY
 *   och frame-ancestors som bara tillåter Veos egna sidor). Därför visas ett Veo-kort: matchen öppnas i Veo
 *   bredvid (eget fönster på datorn, Veo-appen eller en ny flik på mobilen) och observationerna skrivs här.
 * Observationerna får matchtid som tränaren skriver in (mm:ss), eftersom appen inte kan läsa tiden i en annan sajts spelare. */
function maLankTyp(u) {
  let url; try { url = new URL(String(u || '').trim()); } catch (e) { return null; }
  if (!/^https?:$/.test(url.protocol)) return null;
  const h = url.hostname.replace(/^www\.|^m\./, '');
  if (/(^|\.)veo\.(co|com)$/.test(h)) return { typ: 'veo', url: url.href, namn: 'Veo-match' };
  let yt = null;
  if (h === 'youtu.be') yt = url.pathname.slice(1).split('/')[0];
  else if (/(^|\.)youtube(-nocookie)?\.com$/.test(h)) yt = url.searchParams.get('v') || (url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/) || [])[1];
  if (yt && /^[\w-]{6,20}$/.test(yt)) return { typ: 'youtube', url: url.href, id: yt, namn: 'YouTube-video' };
  if (/(^|\.)vimeo\.com$/.test(h)) {
    const m = url.pathname.match(/(?:\/video)?\/(\d{5,})(?:\/([\da-f]{6,}))?/); if (m) return { typ: 'vimeo', url: url.href, id: m[1], hash: m[2] || url.searchParams.get('h') || '', namn: 'Vimeo-video' };
  }
  return null;
}
function maEmbedSrc(it, start) {
  const s = Math.max(0, Math.floor(start || 0));
  if (it.lank.typ === 'youtube') return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(it.lank.id) + '?rel=0&playsinline=1' + (s ? '&start=' + s + '&autoplay=1' : '');
  if (it.lank.typ === 'vimeo') return 'https://player.vimeo.com/video/' + encodeURIComponent(it.lank.id) + '?' + (it.lank.hash ? 'h=' + encodeURIComponent(it.lank.hash) + '&' : '') + 'dnt=1' + (s ? '&autoplay=1#t=' + s + 's' : '');
  return '';
}
const maTidTolka = t => { const m = String(t || '').trim().match(/^(?:(\d{1,3})[:.,](\d{1,2})|(\d{1,3}))$/); if (!m) return null; return m[3] != null ? Number(m[3]) * 60 : Number(m[1]) * 60 + Math.min(59, Number(m[2])); };
const maVeoOppna = url => {
  const big = matchMedia('(min-width: 900px)').matches;
  const w = big ? window.open(url, 'of-veo', 'popup,width=' + Math.round(screen.availWidth * 0.55) + ',height=' + Math.round(screen.availHeight * 0.9) + ',left=0,top=0') : window.open(url, '_blank', 'noopener');
  if (!w) location.href = url;
};
let MA_LANK_START = 0;
const __maRenderLank = maRender;
maRender = function () {
  __maRenderLank.apply(this, arguments);
  const root = $('#match-analysis-root'); if (!root || !MA_OPEN) return;
  /* Länkfältet under uppladdningen */
  const up = root.querySelector('.ma-upload');
  if (up && !root.querySelector('.ma-lank')) up.insertAdjacentHTML('afterend', '<form class="ma-lank" data-ma-lank><label class="ma-label" for="ma-lank-in">Eller klistra in en länk</label>'
    + '<div class="ma-lank-rad"><input id="ma-lank-in" type="url" inputmode="url" placeholder="Veo-, YouTube- eller Vimeo-länk" autocomplete="off"><button class="btn" type="submit">Lägg till</button></div>'
    + '<small>Veo öppnas bredvid analysen. YouTube och Vimeo visas här.</small></form>');
  const it = maRead().find(x => x.id === MA_VIDEO); if (!it || !it.lank) return;
  /* Spelaren ersätts av inbäddningen eller Veo-kortet */
  const wrap = root.querySelector('.ma-player-wrap');
  if (wrap) {
    if (it.lank.typ === 'veo') wrap.outerHTML = '<div class="ma-veo"><div class="ma-veo-logo" aria-hidden="true">VEO</div><div><b>' + esc(it.name) + '</b>'
      + '<p>Veo tillåter inte att deras matcher visas inuti andra appar. Öppna matchen i Veo bredvid och skriv dina observationer här med matchtiden.</p>'
      + '<div class="row"><button class="btn primary" type="button" data-a="maVeoOppna">Öppna matchen i Veo ↗</button><button class="of-text-action" type="button" data-a="maLankKopiera">Kopiera länken</button></div></div></div>';
    else wrap.outerHTML = '<div class="ma-embed"><iframe id="ma-iframe" src="' + esc(maEmbedSrc(it, MA_LANK_START)) + '" title="' + esc(it.name) + '" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
  }
  /* Klipp bygger på videons egen tid – inte för länkar */
  root.querySelector('.ma-clipbar')?.remove();
  /* Matchtid skrivs in */
  const add = root.querySelector('[data-a=addMatchEvent]');
  if (add && !root.querySelector('#ma-tid')) {
    const sista = (it.events || []).slice(-1)[0];
    const tb = add.closest('.ma-toolbar'); tb?.classList.add('ma-toolbar-tid');
    (tb || add.parentElement).insertAdjacentHTML('afterbegin', '<label class="ma-tid"><span class="ma-label">Matchtid (mm:ss)</span><input id="ma-tid" inputmode="numeric" placeholder="23:40" value="' + (sista ? maFmt(sista.time) : '') + '"></label>');
    add.textContent = '＋ Lägg till observation';
  }
  /* Klick på tiden spelar från den tiden (YouTube/Vimeo) */
  if (it.lank.typ !== 'veo') root.querySelectorAll('.ma-event').forEach((ev, i, all) => {
    const t = ev.querySelector('time'); const e = (it.events || []).slice().reverse()[i]; if (!t || !e) return;
    t.outerHTML = '<button type="button" class="ma-tid-knapp" data-a="maLankSpela" data-t="' + Math.floor(e.time) + '" aria-label="Spela från ' + maFmt(e.time) + '">' + maFmt(e.time) + ' ▶</button>';
  });
  const tom = root.querySelector('.ma-main .ma-empty'); if (tom && /Pausa videon/.test(tom.textContent)) tom.textContent = 'Skriv matchtiden och din första observation.';
};
const __maSaveEventLank = maSaveEvent;
maSaveEvent = function () {
  const rows = maRead(); const it = rows.find(x => x.id === MA_VIDEO);
  if (!it || !it.lank) return __maSaveEventLank.apply(this, arguments);
  const note = ($('#ma-note')?.value || '').trim(); const t = maTidTolka($('#ma-tid')?.value);
  if (t == null) { toast('Skriv matchtiden, t.ex. 23:40'); $('#ma-tid')?.focus(); return; }
  if (!note) { toast('Skriv en kort observation'); $('#ma-note')?.focus(); return; }
  it.events.push({ id: uid(), time: t, kind: MA_KIND, note }); it.events.sort((a, b) => a.time - b.time); it.updated = Date.now();
  maWrite(rows); const n = $('#ma-note'); if (n) n.value = ''; maRender();
};
document.addEventListener('submit', e => {
  if (!e.target.matches || !e.target.matches('[data-ma-lank]')) return;
  e.preventDefault();
  const v = e.target.querySelector('#ma-lank-in').value; const l = maLankTyp(v);
  if (!l) { toast('Länken känns inte igen – klistra in en länk från Veo, YouTube eller Vimeo'); return; }
  const rows = maRead(); const finns = rows.find(x => x.lank && x.lank.url === l.url);
  if (finns) { MA_VIDEO = finns.id; maRender(); return; }
  const namn = (prompt('Vad heter matchen?', l.namn + ' ' + new Date().toLocaleDateString('sv-SE')) || '').trim() || l.namn;
  const id = 'ma-' + uid();
  rows.unshift({ id, name: namn.slice(0, 90), lank: l, updated: Date.now(), events: [], clips: [] });
  maWrite(rows); MA_VIDEO = id; MA_LANK_START = 0;
  if (MA_URL) { URL.revokeObjectURL(MA_URL); MA_URL = ''; }
  maRender(); toast(l.typ === 'veo' ? 'Veo-matchen är tillagd – öppna den bredvid' : 'Videon är tillagd');
});
Object.assign(A, {
  maVeoOppna: () => { const it = maRead().find(x => x.id === MA_VIDEO); if (it && it.lank) maVeoOppna(it.lank.url); },
  maLankKopiera: async () => { const it = maRead().find(x => x.id === MA_VIDEO); if (!it || !it.lank) return; try { await navigator.clipboard.writeText(it.lank.url); toast('Länken är kopierad'); } catch (e) { prompt('Kopiera länken:', it.lank.url); } },
  maLankSpela: el => {
    const it = maRead().find(x => x.id === MA_VIDEO); if (!it || !it.lank) return;
    MA_LANK_START = Number(el.dataset.t) || 0; const f = $('#ma-iframe'); if (f) f.src = maEmbedSrc(it, MA_LANK_START);
    f?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },
});
/* Vid byte till en länkanalys: ingen gammal videofil ska visas */
const __selMA = A.selectMatchAnalysis;
if (__selMA) A.selectMatchAnalysis = function (el) { MA_LANK_START = 0; const it = maRead().find(x => x.id === el.dataset.id); if (it && it.lank) { MA_VIDEO = it.id; if (MA_URL) { URL.revokeObjectURL(MA_URL); MA_URL = ''; } maRender(); return; } return __selMA.apply(this, arguments); };
(function () {
  const css = document.createElement('style');
  css.textContent = '.ma-lank{display:grid;gap:6px;margin:10px 0 14px;min-width:0;max-width:100%}.ma-lank-rad{display:flex;flex-wrap:wrap;gap:8px;min-width:0}.ma-lank-rad .btn{flex:1 1 auto;min-height:44px}.ma-lank-rad input{flex:1 1 100%;width:100%;min-width:0;box-sizing:border-box;min-height:44px;padding:8px 12px;border-radius:12px;border:1px solid var(--line,#cfd6cc);font:inherit;font-size:16px}'
    + '.ma-lank small{color:var(--muted,#667)}'
    + '.ma-embed{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:16px;overflow:hidden}.ma-embed iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
    + '.ma-veo{display:flex;gap:16px;align-items:flex-start;padding:20px;border-radius:16px;background:#0f1f19;color:#fff}.ma-veo p{margin:6px 0 14px;opacity:.85;line-height:1.5}'
    + '.ma-veo-logo{flex:none;width:56px;height:56px;border-radius:14px;display:grid;place-items:center;background:#fff;color:#0f1f19;font-weight:800;letter-spacing:.06em}'
    + '.ma-veo .of-text-action{color:#fff}.ma-veo .row{gap:14px;flex-wrap:wrap;align-items:center}'
    + '.ma-tid{display:grid;gap:4px}.ma-toolbar.ma-toolbar-tid{grid-template-columns:120px 165px minmax(160px,1fr) auto}@media (max-width:760px){.ma-toolbar.ma-toolbar-tid{grid-template-columns:1fr 1fr}.ma-toolbar-tid textarea,.ma-toolbar-tid .btn{grid-column:1/-1}}.ma-tid .ma-label{display:block;margin:0 0 6px}.ma-tid input{width:100%;box-sizing:border-box;min-height:44px;padding:8px 12px;border-radius:12px;border:1px solid var(--line,#cfd6cc);font:inherit;font-size:16px}.ma-tid small{color:var(--muted,#667)}'
    + '.ma-tid-knapp{border:0;background:#e9f3c9;color:#183d2c;font:inherit;font-weight:700;border-radius:8px;padding:4px 8px;cursor:pointer;white-space:nowrap}';
  document.head.appendChild(css);
})();
