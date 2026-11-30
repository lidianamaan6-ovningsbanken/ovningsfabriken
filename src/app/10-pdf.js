/* ===== 2. PDF ===== */
let JSPDF_P = null;
function loadJsPDF() {
  if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
  if (JSPDF_P) return JSPDF_P;
  JSPDF_P = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'assets/vendor/jspdf-2.5.1.umd.min.js?v=2.5.1'; s.onload = () => (window.jspdf && window.jspdf.jsPDF) ? res(window.jspdf.jsPDF) : rej(new Error('jspdf')); s.onerror = () => { JSPDF_P = null; rej(new Error('jspdf')); }; document.head.appendChild(s); });
  return JSPDF_P;
}
const PDF_GREEN = [31, 97, 67], PDF_GOLD = [201, 162, 39], PDF_INK = [25, 28, 26], PDF_MUTED = [105, 112, 108], PDF_LINE = [200, 206, 202];
function pT(s) {
  return String(s == null ? '' : s).replace(/[→⇒]/g, '->').replace(/[←]/g, '<-').replace(/[–—−]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...').replace(/≈/g, '~').replace(/[•·]/g, m => m === '·' ? '·' : '-').replace(/ /g, ' ').replace(/[^\x00-\xff]/g, '').replace(/\s+\n/g, '\n');
}
const PDF_IMG = new Map();   /* Prestanda: varje övningsbild ritas en gång och återanvänds */
function exImgData(ex) {
  const k = (ex && (ex.id || ex.name)) + '|' + (ex && ex.anim ? JSON.stringify(ex.anim).length : 0);
  if (!PDF_IMG.has(k)) { PDF_IMG.set(k, exImgData0(ex).catch(() => null)); if (PDF_IMG.size > 60) PDF_IMG.delete(PDF_IMG.keys().next().value); }
  return PDF_IMG.get(k);
}
async function exImgData0(ex) {
  const svg = svgForImg(ex, 1400); const im = await loadSvgImg(svg); if (!im) return null;
  const c = document.createElement('canvas'); c.width = 1400; c.height = Math.round(1400 * BH / BW);
  const x = c.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.9);
}
function pdfDoc(J) {
  const doc = new J({ unit: 'mm', format: 'a4' }); doc.setProperties({ title: 'Övningsfabriken', author: 'Sam Nouman', creator: 'Övningsfabriken' });
  const P = { doc, W: 210, H: 297, M: 14, y: 0, page: 0 };
  P.header = () => {
    P.page++; doc.setFillColor(...PDF_GREEN); doc.rect(0, 0, 210, 24, 'F'); doc.setFillColor(...PDF_GOLD); doc.rect(0, 24, 210, 1.2, 'F');
    const club = clubTeam()?.club;
    if (club === JFA_NAME) try { doc.addImage(CLUB_LOGO, 'PNG', 14, 3, 16.6, 18); } catch (e) { }
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text('Övningsfabriken', 35, 11.5);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.text(pT(club || 'Skapad av Sam Nouman'), 35, 17.5);
    const t = typeof clubTeam === 'function' ? clubTeam() : null; if (t) { doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.text(pT(t.name + ' · ' + sfOf(t.sf)[1]), 196, 13.5, { align: 'right' }); }
    doc.setDrawColor(...PDF_LINE); doc.setLineWidth(0.2); doc.line(14, 285, 196, 285);
    doc.setTextColor(...PDF_MUTED); doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.text(pT('Övningsfabriken · Skapad av Sam Nouman'), 14, 290); doc.text('Sida ' + P.page, 196, 290, { align: 'right' });
    doc.setTextColor(...PDF_INK); P.y = 33;
  };
  P.newPage = () => { doc.addPage(); P.header(); };
  P.need = h => { if (P.y + h > 280) P.newPage(); };
  P.text = (s, o) => {
    o = o || {}; const size = o.size || 10, lh = size * 0.42 + (o.lh || 1.4), w = o.w || 182, x = o.x || 14;
    doc.setFont('helvetica', o.bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(...(o.color || PDF_INK));
    const lines = doc.splitTextToSize(pT(s), w);
    lines.forEach(l => { P.need(lh); doc.text(l, x, P.y + size * 0.35); P.y += lh; });
  };
  P.section = (title, body, bullets) => {
    if (!body && !(bullets && bullets.length)) return;
    P.need(14); P.y += 2; doc.setFillColor(...PDF_GREEN); doc.rect(14, P.y, 1.6, 5, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...PDF_GREEN); doc.text(pT(title), 18, P.y + 4); P.y += 7.5;
    if (body) P.text(body, { size: 10 });
    (bullets || []).forEach(b => { P.need(6); doc.setFillColor(...PDF_GREEN); doc.circle(16.2, P.y + 2.2, 0.9, 'F'); P.text(b, { size: 10, x: 19.5, w: 176 }); P.y += 0.6; });
    P.y += 1.5;
  };
  P.lines = (title, n) => {
    P.need(10 + n * 7.5); P.y += 2; doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...PDF_GREEN); doc.text(pT(title), 14, P.y + 4); P.y += 8;
    doc.setDrawColor(...PDF_LINE); doc.setLineWidth(0.25); for (let i = 0; i < n; i++) { P.y += 7.5; doc.line(14, P.y, 196, P.y); } P.y += 3;
  };
  P.header(); return P;
}
async function pdfExercise(P, ex, blk, opt) {
  opt = opt || {};
  const doc = P.doc; const b = ex.fromBank ? bankById(ex.basedOn) : null;
  if (blk) { doc.setFillColor(244, 238, 214); doc.roundedRect(14, P.y, 182, 9, 2, 2, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...PDF_INK); doc.text(pT(blk), 18, P.y + 6); P.y += 13; }
  P.text(ex.name, { size: 19, bold: true, lh: 2 }); P.y += 1;
  const meta = [catName(exCat(ex)), ex.stage, b ? (b.min === b.max ? b.min : b.min + '–' + b.max) + ' spelare' : ex.players ? ex.players + ' spelare' : '', b ? 'från ' + b.ages : '', b && typeof sfFitLabel === 'function' ? sfFitLabel(b) : '', exSource(ex)].filter(Boolean).join(' · ');
  P.text(meta, { size: 9.5, color: PDF_MUTED }); P.y += 3;
  const img = await exImgData(ex);
  if (img) { const w = opt.imgW || 166, h = w * BH / BW; P.need(h + 4); const ix = 105 - w / 2; doc.addImage(img, 'JPEG', ix, P.y, w, h); doc.setDrawColor(...PDF_LINE); doc.roundedRect(ix, P.y, w, h, 1.5, 1.5, 'S'); P.y += h + 6; }
  P.section('Organisation', [ex.division, ex.organisation, ex.area ? 'Yta: ' + ex.area : '', ex.equipment ? 'Material: ' + ex.equipment : ''].filter(Boolean).join('\n'));
  P.section('Regler och poäng', ex.rules);
  P.section('Coachpunkter', '', (ex.coachingPoints || []).slice(0, 6));
  if (ex.easier || ex.harder) P.section('Variationer', [ex.easier ? 'Lättare: ' + ex.easier : '', ex.harder ? 'Svårare: ' + ex.harder : ''].filter(Boolean).join('\n'));
  if (!opt.noNotes && P.y < 240) P.lines('Anteckningar', Math.min(5, Math.floor((276 - P.y - 12) / 7.5)));
}
async function savePdf(doc, name) {
  const blob = doc.output('blob'); const fn = (String(name || 'ovningar').replace(/[^\wåäöÅÄÖ \-]+/g, '').trim().slice(0, 60) || 'ovningar') + '.pdf';
  const dl = await useCap('downloads');
  if (dl) { try { await dl.save({ filename: fn, data: blob }); toast('PDF:en är sparad'); return; } catch (e) { if (e && e.code === 'declined') return; } }
  try { const file = new File([blob], fn, { type: 'application/pdf' }); if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
}
let PDF_BUSY = false;
async function runPdf(name, build) {
  if (PDF_BUSY) return; PDF_BUSY = true; toast('Skapar PDF …');
  try { const J = await loadJsPDF(); const P = pdfDoc(J); await build(P); await savePdf(P.doc, name); }
  catch (e) { toast('PDF:en kunde inte skapas här just nu'); }
  finally { PDF_BUSY = false; }
}
function pdfExs(list, name) { return runPdf(name, async P => { await Promise.all(list.map(exImgData)); for (let i = 0; i < list.length; i++) { if (i) P.newPage(); await pdfExercise(P, list[i]); } }); }
function pdfSess(s) { return runPdf((s.name || 'Träningspass') + ' ' + (s.date || ''), P => pdfSessBody(P, s)); }
/* Ett pass i en PDF – används både för ett pass och för en hel vecka (flera pass i samma fil) */
async function pdfSessBody(P, s, kort) {
  {
    const doc = P.doc; const kit = sessKit(s);
    P.text(s.name || 'Träningspass', { size: 20, bold: true, lh: 2 });
    P.text([fmtDate(s.date), sessTotal(s) + ' min', (s.players || ST.n) + ' spelare', sfOf(ST.spelform) ? sfOf(ST.spelform)[1] : ''].filter(Boolean).join(' · '), { size: 10.5, color: PDF_MUTED }); P.y += 2;
    if (s.focus) P.section('Fokus', s.focus);
    const kitTxt = [kit.a && kit.a + ' västar lag 1', kit.b && kit.b + ' västar lag 2', kit.j && kit.j + ' jokervästar', kit.cones && kit.cones + ' koner', kit.goals && kit.goals + ' mål', kit.balls && kit.balls + ' bollar'].filter(Boolean).join(', ');
    if (kitTxt) P.section('Material', kitTxt);
    P.need(14); P.y += 2; doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...PDF_GREEN); doc.text('Passets upplägg', 14, P.y + 4); P.y += 8;
    let t = 0;
    s.blocks.forEach((b, i) => { const st = t; t += Number(b.min) || 0; P.need(10); doc.setFillColor(i % 2 ? 255 : 244, i % 2 ? 255 : 246, i % 2 ? 255 : 244); doc.rect(14, P.y, 182, 9, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...PDF_INK); doc.text(String(i + 1), 18, P.y + 6); doc.setFont('helvetica', 'normal'); doc.text(pT(kindName(b.kind)), 25, P.y + 6); doc.text(st + '-' + t + ' min', 62, P.y + 6); doc.setFont('helvetica', 'bold'); doc.text(doc.splitTextToSize(pT(b.ex.name), 108)[0], 88, P.y + 6); P.y += 9; });
    P.y += 3; if (s.coach) P.section('Coacha idag', s.coach);
    if (kort) { s.blocks.forEach(b => { if (b.note) P.section(kindName(b.kind) + ' · ' + b.ex.name, b.note); }); return; }   // veckans PDF: övningarna visas en gång efter dagarna
    t = 0;
    await Promise.all(s.blocks.map(b => b.ex && exImgData(b.ex)));
    for (let i = 0; i < s.blocks.length; i++) { const b = s.blocks[i]; const st = t; t += Number(b.min) || 0; P.newPage(); await pdfExercise(P, b.ex, (i + 1) + '. ' + kindName(b.kind) + ' · ' + b.min + ' min (' + st + '-' + t + ')' + (b.note ? '   ' + b.note.slice(0, 90) : '')); }
  }
}
