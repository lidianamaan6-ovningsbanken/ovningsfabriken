
/* ===== Utskrift och PDF: tydliga instruktioner och en bild för varje övning =====
 * – ”Så går det till” med numrerade steg, gjorda av övningens regeltext (även på övningssidan)
 * – Formatraden (t.ex. ”6 mot 6 + 1 joker + 2 målvakter”) står först under Organisation
 * – Filmens bild beskärs till planen och får vit bakgrund – lättare att läsa och mindre bläck
 * – Utskriften av ett pass (Skriv ut på Idag, veckoutskriften och offlinefilen) får samma bild som PDF:en,
 *   i stället för en tom ruta för övningar som bara har film */

/* Delar en text i steg: en mening per steg. Förkortningar som ”t.ex.” och ”ca.” bryter inte. */
const STEG_FORK = /(?:^|\s)(?:t\.ex|bl\.a|ca|m\.m|o\.s\.v|osv|st|resp|dvs|d\.v\.s|nr|ev|inkl|exkl|s\.k|mv|kl|jfr)\.$/i;
function ovnSteg(text) {
  const t = String(text || '').replace(/\s+/g, ' ').trim(); if (!t) return [];
  const ut = [];
  t.split(/(?<=[.!?])\s+(?=[A-ZÅÄÖÉ0-9"”'(])/).forEach(d => {
    if (ut.length && STEG_FORK.test(ut[ut.length - 1])) ut[ut.length - 1] += ' ' + d; else ut.push(d);
  });
  return ut;
}
/* Organisation: formatraden först och inga dubbletter */
function ovnOrg(ex) {
  const rader = [ex.division, ex.organisation, ex.area ? 'Yta: ' + ex.area : '', ex.equipment ? 'Material: ' + ex.equipment : ''].map(x => String(x || '').trim()).filter(Boolean);
  return rader.filter((r, i) => rader.indexOf(r) === i);
}

/* ---------- Ljus bild av filmen: beskär till planen och gör den mörka bakgrunden vit ---------- */
function ljusFilmbild(dataUrl) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => {
      try {
        const W = im.naturalWidth, H = im.naturalHeight;
        const c0 = document.createElement('canvas'); c0.width = W; c0.height = H;
        const x0 = c0.getContext('2d'); x0.drawImage(im, 0, 0);
        const d = x0.getImageData(0, 0, W, H).data;
        const gron = i => { const r = d[i], g = d[i + 1], b = d[i + 2]; return g > 70 && g > r + 12 && g > b + 4; };
        const rad = [];
        for (let y = 0; y < H; y++) { let n = 0; for (let x = 0; x < W; x += 2) if (gron((y * W + x) * 4)) n++; rad.push(n / (W / 2)); }
        /* planen = det längsta sammanhängande bandet av gröna rader (filmens rubrik och textruta faller bort) */
        let y1 = -1, y2 = -1;
        for (let y = 0, s0 = -1; y <= H; y++) { const g = y < H && rad[y] > 0.25; if (g && s0 < 0) s0 = y; if (!g && s0 >= 0) { if (y - 1 - s0 > y2 - y1) { y1 = s0; y2 = y - 1; } s0 = -1; } }
        const kol = new Array(W).fill(0);
        if (y1 >= 0) for (let y = y1; y <= y2; y += 2) for (let x = 0; x < W; x++) if (gron((y * W + x) * 4)) kol[x]++;
        const n = Math.max(1, (y2 - y1) / 2);
        let xa = kol.findIndex(v => v > n * 0.3), xb = W - 1 - [...kol].reverse().findIndex(v => v > n * 0.3);
        if (y1 < 0 || y2 - y1 < H * 0.2) { y1 = 0; y2 = H - 1; }
        if (xa < 0 || xb - xa < W * 0.2) { xa = 0; xb = W - 1; }
        const p = Math.round(Math.max(W, H) * 0.025);
        y1 = Math.max(0, y1 - p); y2 = Math.min(H - 1, y2 + p); xa = Math.max(0, xa - p); xb = Math.min(W - 1, xb + p);
        const cw = xb - xa + 1, ch = y2 - y1 + 1;
        const del = x0.getImageData(xa, y1, cw, ch), q = del.data;
        for (let i = 0; i < q.length; i += 4) { if (Math.max(q[i], q[i + 1], q[i + 2]) < 58) { q[i] = q[i + 1] = q[i + 2] = 255; } }
        const c = document.createElement('canvas'); c.width = 1400; c.height = Math.round(1400 * BH / BW);
        const x = c.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
        const tmp = document.createElement('canvas'); tmp.width = cw; tmp.height = ch; tmp.getContext('2d').putImageData(del, 0, 0);
        const s = Math.min(c.width / cw, c.height / ch), w = cw * s, h = ch * s;
        x.drawImage(tmp, (c.width - w) / 2, (c.height - h) / 2, w, h);
        res(c.toDataURL('image/jpeg', 0.88));
      } catch (e) { res(dataUrl); }
    };
    im.onerror = () => res(dataUrl);
    im.src = dataUrl;
  });
}
{
  const f0 = exImgData0;
  exImgData0 = async function (ex) {
    const film = typeof exFilm === 'function' ? exFilm(ex) : null;
    if (film) { const d = await filmPosterData(film.poster); if (d) return ljusFilmbild(d); }
    if (!getAnim(ex)) return null;   // ingen bild alls: hellre ingen ruta än en tom ikon
    return f0(ex);
  };
}
/* Bilderna som är klara, så att utskriften (som byggs direkt) kan använda dem */
const UTSKRIFT_BILD = new Map();
{
  const f0 = exImgData;
  exImgData = function (ex) {
    const p = f0(ex);
    if (ex && p && p.then) p.then(d => { if (d) UTSKRIFT_BILD.set(ex.id || ex.name, d); });
    return p;
  };
}
async function forladdaBilder(lista) {
  const ex = lista.filter(Boolean);
  await Promise.race([Promise.all(ex.map(e => exImgData(e))), new Promise(r => setTimeout(r, 8000))]);
}

/* ---------- PDF för en övning ---------- */
function utRubrik(P, title) {
  const doc = P.doc; P.need(14); P.y += 2; doc.setFillColor(...PDF_GREEN); doc.rect(14, P.y, 1.6, 5, 'F');
  doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...PDF_GREEN); doc.text(pT(title), 18, P.y + 4); P.y += 7.5;
}
pdfExercise = async function (P, ex, blk, opt) {
  opt = opt || {};
  const doc = P.doc; const b = ex.fromBank ? bankById(ex.basedOn) : null;
  if (blk) { doc.setFillColor(244, 238, 214); doc.roundedRect(14, P.y, 182, 9, 2, 2, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...PDF_INK); doc.text(pT(blk), 18, P.y + 6); P.y += 13; }
  P.text(ex.name, { size: 19, bold: true, lh: 2 }); P.y += 1;
  const meta = [catName(exCat(ex)), ex.stage, b ? (b.min === b.max ? b.min : b.min + '–' + b.max) + ' spelare' : ex.players ? ex.players + ' spelare' : '', b ? 'från ' + b.ages : '', b && typeof sfFitLabel === 'function' ? sfFitLabel(b) : '', exSource(ex)].filter(Boolean).join(' · ');
  P.text(meta, { size: 9.5, color: PDF_MUTED }); P.y += 3;
  const img = await exImgData(ex);
  if (img) { const w = opt.imgW || 166, h = w * BH / BW; P.need(h + 4); const ix = 105 - w / 2; doc.addImage(img, 'JPEG', ix, P.y, w, h); doc.setDrawColor(...PDF_LINE); doc.roundedRect(ix, P.y, w, h, 1.5, 1.5, 'S'); P.y += h + 6; }
  const org = ovnOrg(ex);
  if (org.length) {
    utRubrik(P, 'Organisation');
    org.forEach((r, i) => P.text(r, { size: 10, bold: i === 0 && !!ex.division && r === String(ex.division).trim() }));
    P.y += 1.5;
  }
  const steg = ovnSteg(pT(ex.rules));
  if (steg.length > 1) {
    utRubrik(P, 'Så går det till');
    steg.forEach((s, i) => {
      P.need(6); doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...PDF_GREEN); doc.text((i + 1) + '.', 15, P.y + 3.5);
      P.text(s, { size: 10, x: 20.5, w: 175 }); P.y += 0.8;
    });
    P.y += 1;
  } else if (steg.length) P.section('Så går det till', steg[0]);
  P.section('Coachpunkter', '', (ex.coachingPoints || []).slice(0, 6));
  if (ex.easier || ex.harder) P.section('Variationer', [ex.easier ? 'Lättare: ' + ex.easier : '', ex.harder ? 'Svårare: ' + ex.harder : ''].filter(Boolean).join('\n'));
  if (!opt.noNotes && P.y < 240) P.lines('Anteckningar', Math.min(5, Math.floor((276 - P.y - 12) / 7.5)));
};

/* ---------- Utskrift av pass (HTML) ---------- */
const UT_CSS = '.pd-b0{grid-template-columns:1fr}.pd-b{break-inside:avoid;page-break-inside:avoid}.pd-img img{display:block;width:100%;height:auto;border:1px solid #ccc;border-radius:6px}'
  + '.pd-fmt{font-weight:700;margin:2px 0}.pd-sub{font-size:11px;font-weight:700;color:#1F6143;text-transform:uppercase;letter-spacing:.04em;margin:8px 0 2px}'
  + '.pd ol.pd-steg{margin:2px 0 4px;padding-left:20px}.pd ol.pd-steg li{margin:2px 0}';
function utskriftBlock(ex) {
  const bild = UTSKRIFT_BILD.get(ex.id || ex.name);
  const img = bild ? '<img src="' + bild + '" alt="">' : !getAnim(ex) ? '' : thumbSVG(ex).replace(/var\(--pitch\)/g, '#1F6143').replace(/var\(--pitch-2\)/g, '#22694A').replace(/var\(--bib-a\)/g, '#EA580C').replace(/var\(--bib-b\)/g, '#1D4ED8').replace(/var\(--cone\)/g, '#F2B705');
  const org = ovnOrg(ex); const steg = ovnSteg(ex.rules);
  const orgH = org.length ? '<div class="pd-sub">Organisation</div>' + org.map((r, i) => '<p' + (i === 0 && ex.division && r === String(ex.division).trim() ? ' class="pd-fmt"' : '') + '>' + esc(r) + '</p>').join('') : '';
  const stegH = steg.length ? '<div class="pd-sub">Så går det till</div>' + (steg.length > 1 ? '<ol class="pd-steg">' + steg.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' : '<p>' + esc(steg[0]) + '</p>') : '';
  const cp = (ex.coachingPoints || []).length ? '<div class="pd-sub">Coachpunkter</div><ul>' + ex.coachingPoints.slice(0, 5).map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>' : '';
  const v = (ex.easier || ex.harder) ? '<p class="pd-v">' + (ex.easier ? '<b>Lättare:</b> ' + esc(ex.easier) + ' ' : '') + (ex.harder ? '<b>Svårare:</b> ' + esc(ex.harder) : '') + '</p>' : '';
  return { img, text: orgH + stegH + cp + v };
}
{
  const f0 = sessDocHTML;
  sessDocHTML = function (s, standalone) {
    let h = f0(s, standalone);
    let i = 0;
    h = h.replace(/<section class="pd-b"><div class="pd-img">[\s\S]*?<\/div><div class="pd-t">(<div class="pd-k">[\s\S]*?<\/div><h2>[\s\S]*?<\/h2>)[\s\S]*?<\/div><\/section>/g, (m, rubrik) => {
      const b = s.blocks[i++]; if (!b || !b.ex) return m;
      const u = utskriftBlock(b.ex);
      return u.img ? '<section class="pd-b"><div class="pd-img">' + u.img + '</div><div class="pd-t">' + rubrik + u.text + '</div></section>'
        : '<section class="pd-b pd-b0"><div class="pd-t">' + rubrik + u.text + '</div></section>';
    });
    return standalone ? h.replace('</style>', UT_CSS + '</style>') : '<style>' + UT_CSS + '</style>' + h;
  };
}
{
  const f0 = printSess;
  printSess = async function (s) {
    if (!s) return;
    toast('Förbereder utskriften …');
    await forladdaBilder(s.blocks.map(b => b.ex));
    f0(s);
  };
  const f1 = dlSess;
  dlSess = async function (s) { if (s) await forladdaBilder(s.blocks.map(b => b.ex)); return f1(s); };
  if (typeof seSkrivVecka === 'function') {
    const f2 = seSkrivVecka;
    seSkrivVecka = async function (k) {
      const v = seVeckaAv(k); if (!v.list.length) return;
      toast('Förbereder utskriften …');
      await forladdaBilder(v.list.flatMap(s => s.blocks.map(b => b.ex)));
      f2(k);
      const r = $('#print-root'); if (r && !r.querySelector('.of-ut-css')) r.insertAdjacentHTML('afterbegin', '<style class="of-ut-css">' + UT_CSS + '</style>');
    };
  }
}

const utFys = ex => { const b = ex && ex.fromBank ? bankById(ex.basedOn) : null; return ['prev', 'fys'].includes(b ? catOf(b) : exCat(ex)); };
/* ---------- Övningssidan: samma rubriker och numrerade steg som utskriften ---------- */
{
  const f0 = detHTML;
  detHTML = function (ex) {
    let h = f0.apply(this, arguments);
    const m = h.match(/<section class="det-sec"><h3>Regler och poäng<\/h3><p>([\s\S]*?)<\/p><\/section>/);
    if (!m) return h;
    const steg = ovnSteg(m[1]);
    const ny = '<section class="det-sec"><h3>Så går det till</h3>' + (steg.length > 1 ? '<ol class="det-steg">' + steg.map(s => '<li>' + s + '</li>').join('') + '</ol>' : '<p>' + m[1] + '</p>') + '</section>';
    return h.replace('<section class="det-sec"><h3>Så går det till</h3>', '<section class="det-sec"><h3>Organisation</h3>').replace('<section class="det-sec"><h3>Ordning och tid</h3>', utFys(ex) ? '<section class="det-sec"><h3>Ordning och tid</h3>' : '<section class="det-sec"><h3>Organisation</h3>').replace(m[0], ny);
  };
}
(function () {
  const st = document.createElement('style');
  st.textContent = '.det-steg{margin:4px 0 0;padding-left:22px}.det-steg li{margin:4px 0;line-height:1.45}.det-steg li::marker{font-weight:700;color:var(--accent,#1F6143)}';
  document.head.appendChild(st);
})();
