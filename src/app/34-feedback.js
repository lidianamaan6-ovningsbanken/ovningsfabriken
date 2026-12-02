/* ===== Ge feedback =====
 * En tydlig flik ”Ge feedback” på skärmens högra kant, på alla sidor. Den öppnar en ruta där tränaren:
 * – väljer typ (något fungerar inte / förslag / annat) och skriver vad det gäller,
 * – kan bifoga en skärmbild: ”Ta bild av skärmen” (bild av appen bakom rutan) eller ”Välj bild” (egen skärmdump),
 *   och rita på bilden för att visa var.
 * Med följer automatiskt: sida i appen, lag, appversion och enhet. Meddelandet sparas i Supabase (send_feedback)
 * och Sam läser det under Utvecklare → Feedback. Går det inte att skicka (inget nät, eller databasen saknar
 * funktionen än) sparas det på enheten och skickas automatiskt senare. */
const FB_KO = 'of-feedback-ko';
let FB = null;   // { kind, text, img (canvas), drawn }
const fbVer = () => (document.querySelector('meta[name="of-app"]')?.content || '').split('v=')[1] || '';
const fbKontext = () => {
  let lag = ''; try { lag = (clubTeam() || {}).name || ''; } catch (e) { }
  const vy = (typeof ST !== 'undefined' && ST.view) || '';
  return { vw: (vy + ' ' + location.hash).trim().slice(0, 200), tm: lag, ver: fbVer(), dev: (navigator.userAgent.slice(0, 150) + ' · ' + innerWidth + 'x' + innerHeight).slice(0, 200) };
};
const fbKoLas = () => { try { return JSON.parse(localStorage.getItem(FB_KO) || '[]'); } catch (e) { return []; } };
const fbKoSpara = L => { try { localStorage.setItem(FB_KO, JSON.stringify(L.slice(-5))); return true; } catch (e) { try { localStorage.setItem(FB_KO, JSON.stringify(L.slice(-5).map(x => Object.assign({}, x, { img: null, msg: x.msg + (x.img ? '\n[Skärmbilden fick inte plats på enheten]' : '') })))); return true; } catch (e2) { return false; } } };
async function fbSkicka(p) {
  const M = window.OF_MOLN; if (!M || typeof M.rpc !== 'function') throw new Error('offline');
  return M.rpc('send_feedback', { msg: p.msg, knd: p.knd, img: p.img || null, vw: p.vw, tm: p.tm, ver: p.ver, dev: p.dev });
}
async function fbSkickaKo() {
  const L = fbKoLas(); if (!L.length || !navigator.onLine) return;
  const kvar = [];
  for (const p of L) { try { await fbSkicka(p); } catch (e) { kvar.push(p); } }
  if (kvar.length) fbKoSpara(kvar); else try { localStorage.removeItem(FB_KO); } catch (e) { }
}
/* Fliken */
function fbFlik() {
  if (document.getElementById('fb-tab')) return;
  const b = document.createElement('button');
  b.type = 'button'; b.id = 'fb-tab'; b.className = 'fb-tab'; b.dataset.a = 'fbOpen';
  b.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 4h16v12H8l-4 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>Ge feedback</span>';
  document.body.appendChild(b);
}
/* Rutan */
function fbHTML() {
  const k = FB.kind; const chip = (v, t) => '<button type="button" class="chip' + (k === v ? ' on' : '') + '" data-a="fbKind" data-v="' + v + '" aria-pressed="' + (k === v) + '">' + t + '</button>';
  return '<div class="modal-wrap fb-wrap" role="dialog" aria-modal="true" aria-labelledby="fb-h"><div class="modal fb-modal">'
    + '<div class="spread"><h2 id="fb-h">Ge feedback</h2><button type="button" class="btn ghost sm" data-a="fbClose" aria-label="Stäng">Stäng</button></div>'
    + '<p class="small muted">Har du hittat ett fel eller har en idé? Skriv vad du menar – gärna med en skärmbild. Allt läses och åtgärdas.</p>'
    + '<div class="chips" role="group" aria-label="Vad gäller det?">' + chip('fel', 'Något fungerar inte') + chip('forslag', 'Förslag') + chip('annat', 'Annat') + '</div>'
    + '<label class="stack" style="gap:6px"><span class="label">' + (k === 'fel' ? 'Vad hände? Vad gjorde du precis innan?' : k === 'forslag' ? 'Vad vill du kunna göra?' : 'Ditt meddelande') + '</span>'
    + '<textarea id="fb-txt" rows="5" maxlength="4000" placeholder="' + (k === 'fel' ? 'T.ex. När jag tryckte på PDF i veckan hände ingenting.' : k === 'forslag' ? 'T.ex. Jag vill kunna kopiera ett pass till ett annat lag.' : 'Skriv här …') + '">' + esc(FB.text || '') + '</textarea></label>'
    + '<div class="fb-bild"><span class="label">Skärmbild (valfritt)</span>'
    + (FB.img ? '<p class="tiny muted">Rita på bilden med fingret eller musen för att visa var du menar.</p><div class="fb-canvas-wrap" id="fb-cw"></div>'
      + '<div class="row fb-bild-knappar"><button type="button" class="btn sm" data-a="fbRensa"' + (FB.drawn ? '' : ' disabled') + '>Sudda ritningen</button><button type="button" class="btn sm ghost" data-a="fbTaBort">Ta bort bilden</button></div>'
      : '<div class="row fb-bild-knappar"><button type="button" class="btn" data-a="fbFota">📸 Ta bild av skärmen</button>'
      + '<label class="btn fb-valj">🖼️ Välj bild<input type="file" id="fb-fil" accept="image/*" hidden></label></div>'
      + '<p class="tiny muted">”Ta bild av skärmen” tar en bild av sidan bakom den här rutan. Har du redan tagit en skärmdump med telefonen väljer du den med ”Välj bild”.</p>')
    + '</div>'
    + '<p class="tiny muted">Med skickas också vilken sida du var på, ditt lag och appversionen, så att felet går att hitta.</p>'
    + '<div class="row fb-skicka-rad"><button type="button" class="btn ghost" data-a="fbClose">Avbryt</button><button type="button" class="btn primary" data-a="fbSend">Skicka</button></div>'
    + '</div></div>';
}
function fbRita() {
  let r = document.getElementById('fb-root'); if (!r) { r = document.createElement('div'); r.id = 'fb-root'; document.body.appendChild(r); }
  const ta = document.getElementById('fb-txt'); if (ta && FB) FB.text = ta.value;
  if (!FB) { r.innerHTML = ''; document.body.classList.remove('fb-open'); return; }
  r.innerHTML = fbHTML(); document.body.classList.add('fb-open');
  r.querySelector('#fb-txt')?.addEventListener('input', e => { FB.text = e.target.value; });
  r.querySelector('#fb-fil')?.addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (f) fbFranFil(f); });
  const cw = r.querySelector('#fb-cw'); if (cw && FB.img) { cw.appendChild(FB.img); fbPenna(FB.img); }
}
/* Bild: nedskalad till högst 1400 px bredd, ritbar */
function fbSattBild(src, w, h) {
  const k = Math.min(1, 1400 / w); const c = document.createElement('canvas');
  c.width = Math.round(w * k); c.height = Math.round(h * k); c.className = 'fb-canvas';
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height);
  c._orig = x.getImageData(0, 0, c.width, c.height);
  FB.img = c; FB.drawn = false; fbRita();
}
function fbFranFil(f) {
  if (!/^image\//.test(f.type)) { toast('Välj en bild'); return; }
  const u = URL.createObjectURL(f); const im = new Image();
  im.onload = () => { fbSattBild(im, im.naturalWidth, im.naturalHeight); URL.revokeObjectURL(u); };
  im.onerror = () => { toast('Bilden kunde inte läsas'); URL.revokeObjectURL(u); };
  im.src = u;
}
function fbPenna(c) {
  const x = c.getContext('2d'); let ner = false, last = null;
  const pos = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) * c.width / b.width, (e.clientY - b.top) * c.height / b.height]; };
  c.onpointerdown = e => { ner = true; last = pos(e); c.setPointerCapture?.(e.pointerId); e.preventDefault(); };
  c.onpointermove = e => {
    if (!ner) return; const p = pos(e);
    x.strokeStyle = '#e5262b'; x.lineWidth = Math.max(4, c.width / 160); x.lineCap = 'round'; x.lineJoin = 'round';
    x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(p[0], p[1]); x.stroke(); last = p;
    if (!FB.drawn) { FB.drawn = true; const b = document.querySelector('[data-a=fbRensa]'); if (b) b.disabled = false; }
    e.preventDefault();
  };
  c.onpointerup = c.onpointercancel = () => { ner = false; };
}
let H2C_P = null;
function loadH2C() {
  if (window.html2canvas) return Promise.resolve(window.html2canvas);
  if (H2C_P) return H2C_P;
  H2C_P = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'assets/vendor/html2canvas-1.4.1.min.js?v=1.4.1'; s.onload = () => window.html2canvas ? res(window.html2canvas) : rej(new Error('html2canvas')); s.onerror = () => { H2C_P = null; rej(new Error('html2canvas')); }; document.head.appendChild(s); });
  return H2C_P;
}
async function fbFota() {
  const r = document.getElementById('fb-root'); const tab = document.getElementById('fb-tab');
  const ta = document.getElementById('fb-txt'); if (ta) FB.text = ta.value;
  try {
    const h2c = await loadH2C();
    if (r) r.style.display = 'none'; if (tab) tab.style.visibility = 'hidden';
    await new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
    const c = await h2c(document.body, { x: scrollX, y: scrollY, width: innerWidth, height: innerHeight, windowWidth: innerWidth, windowHeight: innerHeight,
      scale: Math.min(2, devicePixelRatio || 1), useCORS: true, logging: false, backgroundColor: getComputedStyle(document.body).backgroundColor || '#fff',
      ignoreElements: el => el.id === 'fb-root' || el.id === 'fb-tab' || el.id === 'toast' });
    if (r) r.style.display = ''; if (tab) tab.style.visibility = '';
    fbSattBild(c, c.width, c.height);
  } catch (e) {
    if (r) r.style.display = ''; if (tab) tab.style.visibility = '';
    toast('Skärmbilden gick inte att ta här – ta en skärmdump med telefonen och välj den med Välj bild');
  }
}
function fbBildData() {
  const c = FB && FB.img; if (!c) return null;
  for (const q of [0.82, 0.7, 0.55, 0.4]) { const d = c.toDataURL('image/jpeg', q); if (d.length < 2400000) return d; }
  return null;
}
Object.assign(A, {
  fbOpen: () => { FB = { kind: 'fel', text: '', img: null, drawn: false }; fbRita(); setTimeout(() => document.getElementById('fb-txt')?.focus(), 50); },
  fbClose: () => { const t = (document.getElementById('fb-txt')?.value || '').trim(); if ((t || (FB && FB.img)) && !confirm('Stäng utan att skicka?')) return; FB = null; fbRita(); document.getElementById('fb-tab')?.focus(); },
  fbKind: el => { const ta = document.getElementById('fb-txt'); if (ta) FB.text = ta.value; FB.kind = el.dataset.v; fbRita(); },
  fbFota: () => fbFota(),
  fbRensa: () => { const c = FB && FB.img; if (!c || !c._orig) return; c.getContext('2d').putImageData(c._orig, 0, 0); FB.drawn = false; fbRita(); },
  fbTaBort: () => { if (!FB) return; FB.img = null; FB.drawn = false; fbRita(); },
  fbSend: async el => {
    if (!FB) return; const msg = (document.getElementById('fb-txt')?.value || '').trim();
    if (!msg && !FB.img) { toast('Skriv vad det gäller eller bifoga en bild'); document.getElementById('fb-txt')?.focus(); return; }
    el.disabled = true; el.textContent = 'Skickar …';
    const p = Object.assign({ msg, knd: FB.kind, img: fbBildData(), at: Date.now() }, fbKontext());
    let ok = false;
    try { await fbSkicka(p); ok = true; } catch (e) { }
    if (!ok) { const L = fbKoLas(); L.push(p); fbKoSpara(L); }
    FB = null; fbRita();
    toast(ok ? 'Tack! Ditt meddelande är skickat.' : 'Tack! Meddelandet är sparat och skickas automatiskt så fort det går.');
  },
});
/* Tangenten Esc stänger rutan */
document.addEventListener('keydown', e => { if (e.key === 'Escape' && FB && document.getElementById('fb-root')?.firstChild) A.fbClose(); });
/* Klick utanför rutan stänger inte (så att text inte försvinner av misstag) */
(function () {
  const css = document.createElement('style');
  css.textContent = '.fb-tab{position:fixed;right:0;top:46%;z-index:60;display:flex;align-items:center;gap:6px;writing-mode:vertical-rl;transform:rotate(180deg);'
    + 'padding:14px 8px;border:0;border-radius:0 12px 12px 0;background:#c8551f;color:#fff;font:600 14px/1 inherit;font-family:inherit;letter-spacing:.02em;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.25)}'
    + '.fb-tab svg{transform:rotate(90deg)}.fb-tab:hover{background:#a8441a}.fb-tab:focus-visible{outline:3px solid #183d2c;outline-offset:2px}'
    + 'body.printing .fb-tab,body.fb-open .fb-tab,body:has(.board) .fb-tab,body:has(.ma-backdrop) .fb-tab,body:has(#m2-root .modal-wrap) .fb-tab{display:none}'
    + '@media print{.fb-tab,#fb-root{display:none!important}}'
    + '#fb-root .fb-wrap{z-index:1000}.fb-modal{display:grid;gap:12px;max-width:560px}.fb-modal h2{margin:0}'
    + '.fb-modal textarea{width:100%;font:inherit;font-size:16px;line-height:1.45;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#cfd6cc);resize:vertical}'
    + '.fb-bild{display:grid;gap:8px}.fb-bild-knappar{gap:8px;flex-wrap:wrap}.fb-valj{position:relative;cursor:pointer}'
    + '.fb-canvas-wrap{border:1px solid var(--line,#cfd6cc);border-radius:12px;overflow:hidden;max-height:46vh;overflow-y:auto;background:#f4f4f1}'
    + '.fb-canvas{display:block;width:100%;height:auto;touch-action:none;cursor:crosshair}'
    + '.fb-skicka-rad{justify-content:flex-end;gap:10px}.fb-skicka-rad .btn{min-height:48px;min-width:110px}'
    + '@media (max-width:520px){.fb-tab{padding:12px 6px;font-size:13px;top:40%}}';
  document.head.appendChild(css);
  const start = () => { fbFlik(); Promise.resolve(window.OF_MOLN && window.OF_MOLN.ready).then(() => setTimeout(fbSkickaKo, 3000)).catch(() => { }); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  addEventListener('online', () => fbSkickaKo());
})();
