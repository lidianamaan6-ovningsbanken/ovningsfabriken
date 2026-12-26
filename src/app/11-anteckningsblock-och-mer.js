/* ===== 3. Anteckningsblock – fotbollsplan att fylla i ===== */
function drawPitch(doc, x, y, w, h, kind) {
  doc.setDrawColor(...PDF_GREEN); doc.setLineWidth(0.5); doc.setFillColor(246, 250, 247); doc.roundedRect(x, y, w, h, 1.5, 1.5, 'FD');
  doc.setLineWidth(0.35);
  if (kind === 'ruta') { doc.setDrawColor(210, 222, 214); doc.setLineWidth(0.15); for (let gx = x + w / 10; gx < x + w - 0.1; gx += w / 10) doc.line(gx, y, gx, y + h); for (let gy = y + h / 6; gy < y + h - 0.1; gy += h / 6) doc.line(x, gy, x + w, gy); return; }
  if (kind === 'hel') {
    const s = w / 105; doc.line(x + w / 2, y, x + w / 2, y + h); doc.circle(x + w / 2, y + h / 2, 9.15 * s, 'S'); doc.circle(x + w / 2, y + h / 2, 0.5, 'F');
    [0, 1].forEach(side => { const sx = side ? x + w : x, d = side ? -1 : 1; const pb = 16.5 * s, ph = 40.3 * s, gb = 5.5 * s, gh = 18.3 * s;
      doc.rect(side ? sx - pb : sx, y + h / 2 - ph / 2, pb, ph, 'S'); doc.rect(side ? sx - gb : sx, y + h / 2 - gh / 2, gb, gh, 'S'); doc.circle(sx + d * 11 * s, y + h / 2, 0.5, 'F');
      doc.setLineWidth(0.8); doc.line(sx, y + h / 2 - 3.66 * s, sx, y + h / 2 + 3.66 * s); doc.setLineWidth(0.35); });
  } else {
    const s = w / 68; const pb = 16.5 * s, pw = 40.3 * s, gb = 5.5 * s, gw = 18.3 * s, cx = x + w / 2;
    doc.rect(cx - pw / 2, y, pw, pb, 'S'); doc.rect(cx - gw / 2, y, gw, gb, 'S'); doc.circle(cx, y + 11 * s, 0.5, 'F');
    doc.setLineWidth(0.8); doc.line(cx - 3.66 * s, y, cx + 3.66 * s, y); doc.setLineWidth(0.35);
    doc.circle(cx, y + h, 9.15 * s, 'S'); doc.setFillColor(255, 255, 255); doc.rect(x - 1, y + h + 0.3, w + 2, 10 * s, 'F');
  }
}
function nbField(doc, label, x, y, w) { doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(...PDF_MUTED); doc.text(pT(label), x, y); doc.setDrawColor(...PDF_LINE); doc.setLineWidth(0.25); doc.line(x, y + 6, x + w, y + 6); }
function nbBox(doc, label, x, y, w, h, lines) {
  doc.setDrawColor(...PDF_LINE); doc.setLineWidth(0.3); doc.roundedRect(x, y, w, h, 1.5, 1.5, 'S');
  doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...PDF_GREEN); doc.text(pT(label), x + 3, y + 5);
  doc.setDrawColor(228, 232, 229); doc.setLineWidth(0.2); for (let ly = y + 12; ly < y + h - 2; ly += 7) doc.line(x + 3, ly, x + w - 3, ly);
}
function nbCheck(doc, items, x, y) { doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(...PDF_INK); let cx = x; items.forEach(t => { doc.setDrawColor(...PDF_GREEN); doc.setLineWidth(0.3); doc.rect(cx, y - 3, 3.4, 3.4, 'S'); doc.text(pT(t), cx + 5, y); cx += doc.getTextWidth(pT(t)) + 11; }); }
function nbOne(P, pitch) {
  const d = P.doc; const t = typeof clubTeam === 'function' ? clubTeam() : null; let y = P.y;
  nbField(d, 'Övning', 14, y, 104); nbField(d, 'Datum', 124, y, 30); nbField(d, 'Lag', 160, y, 36);
  if (t) { d.setFont('helvetica', 'normal'); d.setFontSize(10); d.setTextColor(150, 158, 153); d.text(pT(t.name.split(' – ')[0]), 161, y + 5); }
  y += 11; nbField(d, 'Tid (min)', 14, y, 24); nbField(d, 'Spelare', 44, y, 24); nbField(d, 'Yta (m)', 74, y, 34); nbField(d, 'Material', 114, y, 82);
  y += 13; nbCheck(d, ['Anfall', 'Försvar', 'Omställning', 'Fast situation', 'Uppvärmning', 'Spel'], 14, y);
  y += 5; const ph = pitch === 'halv' ? 112 : 104; const pw = pitch === 'halv' ? ph * 68 / 52.5 : 182; drawPitch(d, 14 + (182 - pw) / 2, y, pw, ph, pitch); y += ph + 5;
  nbBox(d, 'Organisation och regler', 14, y, 89, 54); nbBox(d, 'Coachpunkter', 107, y, 89, 54); y += 58;
  nbBox(d, 'Lättare', 14, y, 89, 34); nbBox(d, 'Svårare', 107, y, 89, 34);
}
function nbTwo(P, pitch) {
  const d = P.doc;
  [P.y, P.y + 125].forEach(y => {
    nbField(d, 'Övning', 14, y, 120); nbField(d, 'Tid', 140, y, 22); nbField(d, 'Spelare', 168, y, 28);
    y += 11; const ph = 70, pw = pitch === 'halv' ? ph * 68 / 52.5 : pitch === 'ruta' ? 100 : 108; drawPitch(d, 14, y, pw, ph, pitch === 'halv' ? 'halv' : pitch);
    const bx = 14 + pw + 4, bw = 196 - bx; nbBox(d, 'Organisation och regler', bx, y, bw, 42); nbBox(d, 'Coachpunkter', bx, y + 45, bw, 25);
    y += ph + 4; nbCheck(d, ['Anfall', 'Försvar', 'Omställning', 'Fast situation'], 14, y + 3); nbField(d, 'Lättare / svårare', 108, y - 2, 88);
  });
  d.setDrawColor(...PDF_LINE); d.setLineDashPattern([1.5, 1.5], 0); d.line(14, P.y + 119, 196, P.y + 119); d.setLineDashPattern([], 0);
}
function nbPass(P) {
  const d = P.doc; const t = typeof clubTeam === 'function' ? clubTeam() : null; let y = P.y;
  d.setFont('helvetica', 'bold'); d.setFontSize(18); d.setTextColor(...PDF_INK); d.text('Träningspass', 14, y + 5); y += 12;
  nbField(d, 'Datum', 14, y, 40); nbField(d, 'Lag', 60, y, 50); nbField(d, 'Spelare', 116, y, 30); nbField(d, 'Längd (min)', 152, y, 44);
  if (t) { d.setFont('helvetica', 'normal'); d.setFontSize(10); d.setTextColor(150, 158, 153); d.text(pT(t.name), 61, y + 5); }
  y += 12; nbField(d, 'Tema / skede', 14, y, 118); nbField(d, 'Material', 138, y, 58); y += 14;
  const rows = [['Uppvärmning', '10-15'], ['Huvudövning 1', '15-20'], ['Huvudövning 2', '15-20'], ['Spel', '15-25'], ['Avslutning', '5']];
  rows.forEach(([k, m]) => {
    d.setDrawColor(...PDF_LINE); d.setLineWidth(0.3); d.roundedRect(14, y, 182, 36, 1.5, 1.5, 'S');
    d.setFont('helvetica', 'bold'); d.setFontSize(10); d.setTextColor(...PDF_GREEN); d.text(pT(k), 18, y + 6); d.setFont('helvetica', 'normal'); d.setFontSize(8); d.setTextColor(...PDF_MUTED); d.text(pT('ca ' + m + ' min'), 18, y + 10.5);
    drawPitch(d, 18, y + 13, 33, 21, 'ruta');
    d.setDrawColor(228, 232, 229); d.setLineWidth(0.2); for (let ly = y + 9; ly < y + 34; ly += 6.5) d.line(56, ly, 192, ly);
    y += 39;
  });
  d.setFont('helvetica', 'bold'); d.setFontSize(9); d.setTextColor(...PDF_GREEN); d.text('Coacha idag', 14, y + 4); d.setDrawColor(...PDF_LINE); d.line(36, y + 4, 196, y + 4);
}
function pdfNotebook(layout, pitch, pages) {
  const nm = { one: 'en övning per sida', two: 'två övningar per sida', pass: 'träningspass' }[layout];
  return runPdf('Anteckningsblock – ' + nm, async P => {
    for (let i = 0; i < pages; i++) {
      if (i) P.newPage();
      if (layout === 'pass') { if (i % 3 === 0) nbPass(P); else nbOne(P, pitch); }
      else if (layout === 'two') nbTwo(P, pitch); else nbOne(P, pitch);
    }
  });
}
function notebookHTML() {
  const L = ST.nbLayout || 'one', Pi = ST.nbPitch || 'hel', N = ST.nbPages || 5;
  const seg = (a, cur, arr) => '<div class="mini-seg nb-seg">' + arr.map(([k, l]) => '<button type="button" data-a="' + a + '" data-v="' + k + '" class="' + (String(cur) === String(k) ? 'on' : '') + '">' + l + '</button>').join('') + '</div>';
  return '<section class="card nb-card"><div class="nb-head"><svg viewBox="0 0 64 44" aria-hidden="true"><rect x="2" y="2" width="60" height="40" rx="3" fill="#F6FAF7" stroke="#1F6143" stroke-width="2"/><path d="M32 2v40M2 13h9v18H2M62 13h-9v18h9" fill="none" stroke="#1F6143" stroke-width="1.6"/><circle cx="32" cy="22" r="6" fill="none" stroke="#1F6143" stroke-width="1.6"/></svg><div><h2>Anteckningsblock</h2><p class="small muted">Skriv ut tomma planer med rutor för egna övningar. Rita och fyll i för hand på planen eller i bilen.</p></div></div>' +
    '<div class="nb-opt"><span class="label">Upplägg</span>' + seg('nbLayout', L, [['one', 'En övning/sida'], ['two', 'Två/sida'], ['pass', 'Träningspass']]) + '</div>' +
    '<div class="nb-opt"><span class="label">Plan</span>' + seg('nbPitch', Pi, [['hel', 'Helplan'], ['halv', 'Halvplan'], ['ruta', 'Rutnät']]) + '</div>' +
    '<div class="nb-opt"><span class="label">Sidor</span>' + seg('nbPages', N, [[1, '1'], [5, '5'], [10, '10'], [20, '20']]) + '</div>' +
    '<button type="button" class="btn primary big nb-go" data-a="nbMake">Ladda ner som PDF</button>' +
    (ownList().length ? '<button type="button" class="btn nb-go" data-a="pdfOwn">PDF av mina egna övningar (' + ownList().length + ')</button>' : '') + '</section>';
}
const __drawTab17 = drawTabHTML;
drawTabHTML = function () { const h = __drawTab17(); const i = h.indexOf('<div class="spread" style="margin-top:6px"><h2>Mina egna övningar'); return i >= 0 ? h.slice(0, i) + notebookHTML() + h.slice(i) : h + notebookHTML(); };
/* Knappar i övningsvyn, favoriter och pass */
const __detHTML17 = detHTML;
detHTML = function (ex) {
  let h = __detHTML17(ex);
  h = h.replace('data-a="similar" data-id="' + esc(ex.id) + '">Visa liknande</button>', 'data-a="similar" data-id="' + esc(ex.id) + '">Visa liknande</button><button type="button" class="btn" data-a="pdfEx" data-id="' + esc(ex.id) + '">PDF</button>');
  h = h.replace('<button type="button" class="mb-b" data-a="show" data-id="' + esc(ex.id) + '"><b>⛶</b><span>Visa spelarna</span></button>', '<button type="button" class="mb-b" data-a="show" data-id="' + esc(ex.id) + '"><b>⛶</b><span>Visa spelarna</span></button><button type="button" class="mb-b" data-a="pdfEx" data-id="' + esc(ex.id) + '"><b>⤓</b><span>PDF</span></button>');
  return h;
};
const __packHTML17 = packHTML;
packHTML = function () { const sv = savedList(); return __packHTML17() + (sv.length ? '<div class="pdf-row"><button type="button" class="btn" data-a="pdfFav">⤓ Ladda ner favoriterna som PDF (' + sv.length + ')</button></div>' : ''); };
const __sessHTML17 = sessHTML;
sessHTML = function (s) { return __sessHTML17(s).replace('data-a="printSess">Skriv ut / PDF</button>', 'data-a="printSess">Ladda ner PDF</button>').replace('<b>⎙</b><span>Skriv ut</span>', '<b>⤓</b><span>PDF</span>'); };
Object.assign(A, {
  pdfEx: el => { const ex = findEx(el.dataset.id); if (ex) pdfExs([ex], ex.name); },
  pdfFav: () => { const f = ST.savedFilter || 'all'; const l = savedList().filter(x => f === 'all' || phaseKey(x.phase) === f); if (l.length) pdfExs(l, 'Favoritövningar'); },
  pdfOwn: () => { const l = ownList(); if (l.length) pdfExs(l, 'Mina egna övningar'); },
  printSess: () => { const s = curSess(); if (s) pdfSess(s); },
  nbLayout: el => { ST.nbLayout = el.dataset.v; persist(); render(); },
  nbPitch: el => { ST.nbPitch = el.dataset.v; persist(); render(); },
  nbPages: el => { ST.nbPages = Number(el.dataset.v); persist(); render(); },
  nbMake: () => pdfNotebook(ST.nbLayout || 'one', ST.nbPitch || 'hel', ST.nbPages || 5),
});


/* ---------- v22: JFA-läroplanen – röd tråd SUP → läroplan (ålderskort) → säsongsplan → övningar ---------- */
const LP = {"laroplan":{"8":{"alder":8,"spelform":"5v5","passfordelning":{"fardighetstraning":50,"speltraning":50},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":7,"mottagning":7,"kort_passning":7},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"atererovring":7},"prioritet_fys":{"koordination":10,"snabbhet":10,"styrka":4,"rorlighet":4,"uthallighet":2},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrullning":7},"larandemal_fardighet":{"driva":"Driva/riktningsförändra in i fri yta med fotens utsida, insida och sula","vanda":"Vända bort motståndare med fotens sula, utsida och insida","skjuta":"Viljan att skjuta vid målchans","utmana":"Ta dig förbi en motståndare med dribbling eller fint","mottagning":"Stanna bollen med insida/utsida, flytta till fri yta","kort_passning":"Passning mellan två spelare"},"larandemal_spelkoncept":{"spelavstand":"Positionera dig utifrån målsättningen att ha mer bollinnehav","spelbarhet":"Skapa passningslinje","atererovring":"Viljan att ta tillbaka bollen vid alla bolltapp"},"observera_i_speltraning":["Försvarssida – kommer på rätt sida om bollen","Press/tackling – pressar och försöker återerövra bollen"],"exempelkoppling":["kort_passning","spelbarhet"],"smalagsspel":"max 4v4","positioner":"alla tränar på alla positioner","alla_roterar_malvakt":true},"9":{"alder":9,"spelform":"5v5","passfordelning":{"fardighetstraning":50,"speltraning":50},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":7,"mottagning":7,"kort_passning":7,"press_tackling":4},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"atererovring":7},"prioritet_fys":{"koordination":10,"snabbhet":10,"styrka":4,"rorlighet":7,"uthallighet":2},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrullning":7,"utkast":7},"larandemal_fardighet":{"driva":"Driva/riktningsförändra ifrån motståndare med fotens utsida, insida och sula","vanda":"Vända bort motståndare med sula, utsida och insida","skjuta":"Använda vristskott och avslut med fotens insida","utmana":"Ta dig förbi motståndare med dribbling eller fint","mottagning":"Huvudrörelse innan mottag, flytta boll till fri yta med anfallsfot","kort_passning":"Passera motståndare med passning","press_tackling":"Anpassa hastighet till motståndaren för att förhindra förbipassering, återerövra bollen"},"larandemal_spelkoncept":{"spelavstand":"Positionera dig utifrån målsättningen att ha mer bollinnehav","spelbarhet":"Skapa passningslinje","atererovring":"Viljan att ta tillbaka bollen vid alla bolltapp"},"observera_i_speltraning":["Försvarssida – kommer på rätt sida om bollen"],"exempelkoppling":["press_tackling","atererovring"],"smalagsspel":"max 4v4","positioner":"alla tränar på alla positioner","alla_roterar_malvakt":true},"10":{"alder":10,"spelform":"7v7","passfordelning":{"fardighetstraning":50,"speltraning":50},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":7,"mottagning":7,"kort_passning":7,"langre_passning":7,"press_tackling":4,"huvudspel":2},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"speldjup":7,"spelbredd":7,"press":4,"markering":4,"direkt_atererovring":4},"prioritet_fys":{"koordination":10,"snabbhet":10,"styrka":4,"rorlighet":7,"uthallighet":2},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrusning":7,"kommunikation":7,"positionering":7,"utrullning":7,"utkast":7,"inlagg":2},"larandemal_fardighet":{"driva":"Driva/riktningsförändra ifrån motståndare med fotens utsida, insida och sula","vanda":"Vända bort motståndare med sula, utsida och insida, ta dig till fri yta","skjuta":"Använda vristskott och avslut med fotens insida","utmana":"Värdera hastighet och avstånd vid utmaning","mottagning":"Huvudrörelse innan mottag, flytta boll till fri yta","kort_passning":"Passningar mellan tre eller fler spelare","langre_passning":"Använda vristpassning längs marken","press_tackling":"Anpassa kroppsställning och hastighet för att återerövra bollen","huvudspel":"Stående, rikta nick till medspelare (enbart förberedelseträning)"},"larandemal_spelkoncept":{"spelavstand":"Skapa korta och längre passningslinjer","spelbarhet":"Skapa minst tre passningslinjer för bollhållaren","speldjup":"Skapa passningslinjer framåt och bakåt","spelbredd":"Skapa passningslinjer åt höger och vänster","press":"När och hur vi pressar","markering":"När och hur vi markerar","direkt_atererovring":"Vid bolltapp: press på bollhållaren, flytt mot boll för resterande"},"observera_i_speltraning":["Försvarssida – positionerar sig mellan motståndare och eget mål","Markering – söker upp en motståndare"],"exempelkoppling":["mottagning","speldjup"],"smalagsspel":"max 4v4","positioner":"alla tränar på alla positioner","alla_roterar_malvakt":true},"11":{"alder":11,"spelform":"7v7","passfordelning":{"fardighetstraning":50,"speltraning":50},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":7,"mottagning":7,"kort_passning":10,"langre_passning":7,"press_tackling":7,"huvudspel":2},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"speldjup":10,"spelbredd":10,"spelvandning":7,"press":7,"markering":7,"tackning":4,"uppflyttning":4,"overflyttning":4,"nedflyttning":4,"direkt_atererovring":4},"prioritet_fys":{"koordination":10,"snabbhet":7,"styrka":4,"rorlighet":7,"uthallighet":2},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrusning":7,"kommunikation":7,"positionering":7,"utrullning":7,"utkast":7,"inlagg":2},"larandemal_fardighet":{"driva":"Driva/riktningsförändra ifrån motståndare framåt, bakåt och i sidled","vanda":"Vända bort motståndare med sula, utsida och insida, ta dig till fri yta","skjuta":"Avsluta med ett och fler tillslag","utmana":"Värdera hastighet och avstånd vid utmaning","mottagning":"Huvudrörelse innan mottag, flytta boll till fri yta","kort_passning":"Passningar mellan tre eller fler spelare","langre_passning":"Använda vristpassning längs marken","press_tackling":"Anpassa kroppsställning och hastighet för att återerövra bollen","huvudspel":"Stående och hoppandes, rikta nick till medspelare (enbart förberedelseträning)"},"larandemal_spelkoncept":{"spelavstand":"Skapa korta och längre passningslinjer","spelbarhet":"Skapa minst tre passningslinjer för bollhållaren","speldjup":"Passningslinjer framåt och bakåt för bollhållaren","spelbredd":"Passningslinjer till höger och vänster för bollhållaren","spelvandning":"Vända sida via korta/längre passningar längs marken eller i luften","press":"När och hur vi pressar","markering":"När och hur vi markerar","tackning":"Identifiera attraktiva ytor för motståndaren","uppflyttning":"Kollektiv uppflyttning när bollen spelas bakåt","overflyttning":"Kollektiv flytt mot bollhållaren i sidled","nedflyttning":"Kollektiv nedflyttning när motståndaren är rättvänd utan press","direkt_atererovring":"Press på bollhållaren, flytt mot boll för resterande spelare"},"observera_i_speltraning":["Försvarssida – positionerar sig mellan motståndare och eget mål","Markering – söker upp en motståndare"],"exempelkoppling":["langre_passning","spelvandning"],"smalagsspel":"max 4v4","positioner":"alla tränar på alla positioner","alla_roterar_malvakt":false},"12":{"alder":12,"spelform":"7v7","passfordelning":{"fardighetstraning":50,"speltraning":50},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":7,"mottagning":7,"kort_passning":10,"langre_passning":7,"press_tackling":7,"huvudspel":2},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"speldjup":10,"spelbredd":10,"spelvandning":7,"press":7,"markering":7,"tackning":4,"uppflyttning":4,"overflyttning":4,"nedflyttning":4,"direkt_atererovring":4},"prioritet_fys":{"koordination":10,"snabbhet":7,"styrka":4,"rorlighet":7,"uthallighet":2},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrusning":7,"kommunikation":7,"positionering":7,"utrullning":7,"utkast":7,"inlagg":2},"larandemal_fardighet":{"driva":"Värdera när, var, hur och åt vilket håll du driver med bollen","vanda":"Värdera när, var och hur du vänder bort motståndare till fri yta","skjuta":"Avsluta med ett och fler tillslag","utmana":"Värdera när, var och hur du utmanar, dribblar och fintar","mottagning":"Huvudrörelse innan mottag, flytta boll till fri yta","kort_passning":"Passningar mellan tre eller fler spelare","langre_passning":"Använda vristpassning längs marken och i luften","press_tackling":"Anpassa kroppsställning och hastighet, styr motståndaren till täckning","huvudspel":"Stående och hoppandes, duellera och rikta nick (enbart förberedelseträning)"},"larandemal_spelkoncept":{"spelavstand":"Skapa korta och längre passningslinjer","spelbarhet":"Skapa minst tre passningslinjer för bollhållaren","speldjup":"Nyttja passningslinjer framåt och bakåt","spelbredd":"Värdera spelbredd utifrån attraktiva ytor och motståndare","spelvandning":"Vända sida via korta/längre passningar längs marken eller i luften","press":"Samspel mellan press och en täckande spelare","markering":"Samspel mellan press och en markerande spelare","tackning":"Identifiera attraktiva ytor för motståndaren","uppflyttning":"Kollektiv uppflyttning när bollen spelas bakåt","overflyttning":"Kollektiv flytt mot bollhållaren i sidled","nedflyttning":"Kollektiv nedflyttning när motståndaren är rättvänd utan press","direkt_atererovring":"Press på bollhållaren, flytt mot boll för resterande spelare"},"observera_i_speltraning":["Försvarssida – positionerar sig mellan motståndare och eget mål","Markering – värderar markeringsavstånd"],"exempelkoppling":["langre_passning","spelvandning"],"smalagsspel":"max 4v4","positioner":"alla tränar på alla positioner","alla_roterar_malvakt":false},"13":{"alder":13,"spelform":"9v9","passfordelning":{"fardighetstraning":50,"speltraning":50},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":10,"mottagning":10,"kort_passning":7,"langre_passning":7,"press_tackling":4,"huvudspel":4},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"speldjup":7,"spelbredd":7,"spelvandning":7,"press":7,"markering":7,"tackning":4,"uppflyttning":4,"overflyttning":4,"nedflyttning":4,"direkt_atererovring":4},"prioritet_fys":{"koordination":7,"snabbhet":7,"styrka":7,"rorlighet":7,"uthallighet":4},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrusning":7,"kommunikation":7,"positionering":7,"utrullning":7,"utkast":7,"inlagg":7,"utspark":4,"passningsspel":4},"larandemal_fardighet":{"driva":"Värdera när, var, hur och åt vilket håll du driver med bollen","vanda":"Värdera när, var och hur du vänder bort motståndare till fri yta","skjuta":"Värdera vilken typ och antal tillslag vid avslutsläge","utmana":"Värdera när och var du utmanar, dribblar och fintar","mottagning":"Huvudrörelse innan mottag, flytta boll till fri yta med anfallsfot","kort_passning":"Värdera när, var, hur och till vem du passar","langre_passning":"Använda vristpassning längs marken eller i luften","press_tackling":"Anpassa kroppsställning och hastighet, styr till täckning, återerövra bollen","huvudspel":"Duellera och hitta timing, rikta nickar till medspelare hoppandes och stående"},"larandemal_spelkoncept":{"spelavstand":"Värdera spelavstånd utifrån medspelare, motspelare och boll","spelbarhet":"Skapa spelbarhet i varje spelyta","speldjup":"Nyttja passningslinjer framåt och bakåt via kort eller lång passning","spelbredd":"Värdera spelbredd utifrån attraktiva ytor och motståndare","spelvandning":"Vända sida via korta/längre passningar längs marken eller i luften","press":"Samspel mellan press och en täckande spelare","markering":"Samspel mellan press och fler markerande spelare","tackning":"Täcka attraktiva ytor","uppflyttning":"Hålla lagdelarna kompakta","overflyttning":"Kollektiv flytt mot bollhållaren","nedflyttning":"Hålla lagdelarna kompakta","direkt_atererovring":"Värdera när laget ska återerövra via direkt återerövring"},"observera_i_speltraning":["Försvarssida – anpassar positionering utifrån motståndare, boll och eget mål","Markering – värderar markeringsavstånd"],"exempelkoppling":["langre_passning","spelvandning"],"smalagsspel":"2v2–4v4 och/eller 5v5–7v7","positioner":"introducera positionsspecialisering","alla_roterar_malvakt":false},"14":{"alder":14,"spelform":"9v9","passfordelning":{"fardighetstraning":40,"speltraning":60},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":10,"mottagning":10,"kort_passning":7,"langre_passning":7,"press_tackling":4,"huvudspel":4},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"speldjup":7,"spelbredd":7,"spelvandning":7,"press":7,"markering":7,"tackning":7,"uppflyttning":7,"overflyttning":7,"nedflyttning":7,"direkt_atererovring":7},"prioritet_fys":{"koordination":7,"snabbhet":7,"styrka":7,"rorlighet":4,"uthallighet":7},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrusning":7,"kommunikation":7,"positionering":7,"utrullning":7,"utkast":7,"inlagg":7,"utspark":7,"passningsspel":7},"larandemal_fardighet":{"driva":"Värdera när, var, hur och åt vilket håll du driver med bollen","vanda":"Värdera när, var och hur du vänder bort motståndare till fri yta","skjuta":"Värdera vilken typ och antal tillslag vid avslutsläge","utmana":"Värdera när och var du utmanar, dribblar och fintar","mottagning":"Huvudrörelse innan mottag, flytta boll till fri yta med anfallsfot","kort_passning":"Värdera när, var, hur och till vem du passar","langre_passning":"Värdera när, var, hur och till vem du passar","press_tackling":"Anpassa kroppsställning och hastighet, styr till täckning, återerövra bollen","huvudspel":"Duellera och hitta timing, rikta nickar till medspelare hoppandes och stående"},"larandemal_spelkoncept":{"spelavstand":"Värdera spelavstånd utifrån medspelare, motspelare och boll","spelbarhet":"Värdera spelbarhet i spelyta utifrån medspelare, motståndare och boll","speldjup":"Värdera nyttjande av passningslinjer framåt och bakåt","spelbredd":"Värdera spelbredd utifrån attraktiva ytor och motståndare","spelvandning":"Värdera när och hur vi spelvänder utifrån medspelare och motståndare","press":"Värdera när och hur samspel mellan press och täckande spelare sker","markering":"Värdera hur och när vi markerar utifrån pressande medspelare och motståndare","tackning":"Värdera när och hur vi täcker attraktiva ytor","uppflyttning":"Värdera uppflyttning utifrån bollen och motståndarnas position","overflyttning":"Värdera överflyttning utifrån bollen och motståndarnas position","nedflyttning":"Värdera nedflyttning utifrån bollen och motståndarnas position","direkt_atererovring":"Värdera när laget ska återerövra bollen via direkt återerövring"},"observera_i_speltraning":["Försvarssida – positionerar sig mellan boll och eget mål","Markering – värderar markeringsavstånd"],"exempelkoppling":["langre_passning","spelvandning"],"smalagsspel":"2v2–4v4 och/eller 5v5–7v7","positioner":"positionsspecialisering","alla_roterar_malvakt":false},"15":{"alder":15,"spelform":"11v11","passfordelning":{"fardighetstraning":40,"speltraning":60},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":10,"mottagning":10,"kort_passning":7,"langre_passning":7,"press_tackling":4,"huvudspel":4},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"speldjup":7,"spelbredd":7,"spelvandning":7,"press":7,"markering":7,"tackning":7,"uppflyttning":7,"overflyttning":7,"nedflyttning":7,"direkt_atererovring":7},"prioritet_fys":{"koordination":7,"snabbhet":7,"styrka":7,"rorlighet":4,"uthallighet":7},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrusning":7,"kommunikation":7,"positionering":7,"utrullning":7,"utkast":7,"inlagg":7,"utspark":7,"passningsspel":7},"larandemal_fardighet":{"driva":"Värdera när, var, hur och åt vilket håll du driver med bollen","vanda":"Värdera när, var och hur du vänder bort motståndare till fri yta","skjuta":"Värdera vilken typ och antal tillslag vid avslutsläge","utmana":"Värdera när och var du utmanar, dribblar och fintar","mottagning":"Huvudrörelse innan mottag, flytta boll till fri yta med anfallsfot","kort_passning":"Värdera när, var, hur och till vem du passar","langre_passning":"Värdera när, var, hur och till vem du passar","press_tackling":"Anpassa kroppsställning och hastighet, styr till täckning, återerövra bollen","huvudspel":"Duellera och hitta timing, rikta nickar till medspelare hoppandes och stående"},"larandemal_spelkoncept":{"spelavstand":"Värdera spelavstånd utifrån medspelare, motspelare och boll","spelbarhet":"Värdera spelbarhet i spelyta utifrån medspelare, motståndare och boll","speldjup":"Värdera nyttjande av passningslinjer framåt och bakåt","spelbredd":"Värdera spelbredd utifrån attraktiva ytor och motståndare","spelvandning":"Värdera när och hur vi spelvänder utifrån medspelare och motståndare","press":"Värdera när och hur samspel mellan press och täckande spelare sker","markering":"Värdera hur och när vi markerar utifrån pressande medspelare och motståndare","tackning":"Värdera när och hur vi täcker attraktiva ytor","uppflyttning":"Värdera uppflyttning utifrån bollen och motståndarnas position","overflyttning":"Värdera överflyttning utifrån bollen och motståndarnas position","nedflyttning":"Värdera nedflyttning utifrån bollen och motståndarnas position","direkt_atererovring":"Värdera när laget ska återerövra bollen via direkt återerövring"},"observera_i_speltraning":["Försvarssida – positionerar sig mellan boll och eget mål","Markering – värderar markeringsavstånd"],"exempelkoppling":["langre_passning","spelvandning"],"smalagsspel":"2v2–4v4 och/eller 5v5–7v7","positioner":"positionsspecialisering","alla_roterar_malvakt":false},"16":{"alder":16,"spelform":"11v11","passfordelning":{"fardighetstraning":40,"speltraning":60},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":10,"mottagning":10,"kort_passning":7,"langre_passning":7,"press_tackling":4,"huvudspel":4},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"speldjup":7,"spelbredd":7,"spelvandning":7,"press":7,"markering":7,"tackning":7,"uppflyttning":7,"overflyttning":7,"nedflyttning":7,"direkt_atererovring":7},"prioritet_fys":{"koordination":7,"snabbhet":7,"styrka":10,"rorlighet":4,"uthallighet":7},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrusning":7,"kommunikation":7,"positionering":7,"utrullning":7,"utkast":7,"inlagg":7,"utspark":7,"passningsspel":7},"larandemal_fardighet":{"driva":"Värdera när, var, hur och åt vilket håll du driver med bollen","vanda":"Värdera när, var och hur du vänder bort motståndare till fri yta","skjuta":"Värdera vilken typ och antal tillslag vid avslutsläge","utmana":"Värdera när och var du utmanar, dribblar och fintar","mottagning":"Huvudrörelse innan mottag, flytta boll till fri yta med anfallsfot","kort_passning":"Värdera när, var, hur och till vem du passar","langre_passning":"Värdera när, var, hur och till vem du passar","press_tackling":"Anpassa kroppsställning och hastighet, styr till täckning, återerövra bollen","huvudspel":"Duellera och hitta timing, rikta nickar till medspelare hoppandes och stående"},"larandemal_spelkoncept":{"spelavstand":"Värdera spelavstånd utifrån medspelare, motspelare och boll","spelbarhet":"Värdera spelbarhet i spelyta utifrån medspelare, motståndare och boll","speldjup":"Värdera nyttjande av passningslinjer framåt och bakåt","spelbredd":"Värdera spelbredd utifrån attraktiva ytor och motståndare","spelvandning":"Värdera när och hur vi spelvänder utifrån medspelare och motståndare","press":"Värdera när och hur samspel mellan press och täckande spelare sker","markering":"Värdera hur och när vi markerar utifrån pressande medspelare och motståndare","tackning":"Värdera när och hur vi täcker attraktiva ytor","uppflyttning":"Värdera uppflyttning utifrån bollen och motståndarnas position","overflyttning":"Värdera överflyttning utifrån bollen och motståndarnas position","nedflyttning":"Värdera nedflyttning utifrån bollen och motståndarnas position","direkt_atererovring":"Värdera när laget ska återerövra bollen via direkt återerövring"},"observera_i_speltraning":["Försvarssida – positionerar sig mellan boll och eget mål","Markering – värderar markeringsavstånd"],"exempelkoppling":["langre_passning","spelvandning"],"smalagsspel":"2v2–4v4 och/eller 5v5–7v7","positioner":"positionsspecialisering","alla_roterar_malvakt":false},"17":{"alder":17,"spelform":"11v11","passfordelning":{"fardighetstraning":40,"speltraning":60},"prioritet_fardighet":{"driva":10,"vanda":10,"skjuta":10,"utmana":10,"mottagning":10,"kort_passning":7,"langre_passning":7,"press_tackling":4,"huvudspel":4},"prioritet_spelkoncept":{"spelavstand":10,"spelbarhet":10,"speldjup":7,"spelbredd":7,"spelvandning":7,"press":7,"markering":7,"tackning":7,"uppflyttning":7,"overflyttning":7,"nedflyttning":7,"direkt_atererovring":7},"prioritet_fys":{"koordination":7,"snabbhet":7,"styrka":10,"rorlighet":4,"uthallighet":7},"prioritet_malvakt":{"radda_skott":10,"en_mot_en":10,"fallteknik":7,"utrusning":7,"kommunikation":7,"positionering":7,"utrullning":7,"utkast":7,"inlagg":7,"utspark":7,"passningsspel":7},"larandemal_fardighet":{"driva":"Värdera när, var, hur och åt vilket håll du driver med bollen","vanda":"Värdera när, var och hur du vänder bort motståndare till fri yta","skjuta":"Värdera vilken typ och antal tillslag vid avslutsläge","utmana":"Värdera när och var du utmanar, dribblar och fintar","mottagning":"Huvudrörelse innan mottag, flytta boll till fri yta med anfallsfot","kort_passning":"Värdera när, var, hur och till vem du passar","langre_passning":"Värdera när, var, hur och till vem du passar","press_tackling":"Anpassa kroppsställning och hastighet, styr till täckning, återerövra bollen","huvudspel":"Duellera och hitta timing, rikta nickar till medspelare hoppandes och stående"},"larandemal_spelkoncept":{"spelavstand":"Värdera spelavstånd utifrån medspelare, motspelare och boll","spelbarhet":"Värdera spelbarhet i spelyta utifrån medspelare, motståndare och boll","speldjup":"Värdera nyttjande av passningslinjer framåt och bakåt","spelbredd":"Värdera spelbredd utifrån attraktiva ytor och motståndare","spelvandning":"Värdera när och hur vi spelvänder utifrån medspelare och motståndare","press":"Värdera när och hur samspel mellan press och täckande spelare sker","markering":"Värdera hur och när vi markerar utifrån pressande medspelare och motståndare","tackning":"Värdera när och hur vi täcker attraktiva ytor","uppflyttning":"Värdera uppflyttning utifrån bollen och motståndarnas position","overflyttning":"Värdera överflyttning utifrån bollen och motståndarnas position","nedflyttning":"Värdera nedflyttning utifrån bollen och motståndarnas position","direkt_atererovring":"Värdera när laget ska återerövra bollen via direkt återerövring"},"observera_i_speltraning":["Försvarssida – positionerar sig mellan boll och eget mål","Markering – värderar markeringsavstånd"],"exempelkoppling":["langre_passning","spelvandning"],"smalagsspel":"2v2–4v4 och/eller 5v5–7v7","positioner":"positionsspecialisering","alla_roterar_malvakt":false}},"kopplingar":{"kort_passning":{"spelkoncept":["spelbarhet","spelavstand"],"skeden":["speluppbyggnad"],"kalla":"jfa"},"press_tackling":{"spelkoncept":["atererovring","press","direkt_atererovring"],"skeden":["atererovring","forhindra_speluppbyggnad"],"kalla":"jfa"},"mottagning":{"spelkoncept":["speldjup","spelbarhet"],"skeden":["speluppbyggnad"],"kalla":"jfa"},"langre_passning":{"spelkoncept":["spelvandning","spelbredd"],"skeden":["speluppbyggnad","kontring"],"kalla":"jfa"},"driva":{"spelkoncept":["speldjup"],"skeden":["kontring","speluppbyggnad"],"kalla":"forslag"},"vanda":{"spelkoncept":["spelbarhet","speldjup"],"skeden":["speluppbyggnad"],"kalla":"forslag"},"skjuta":{"spelkoncept":[],"skeden":["avslut"],"kalla":"forslag"},"utmana":{"spelkoncept":["spelbredd"],"skeden":["avslut","kontring"],"kalla":"forslag"},"huvudspel":{"spelkoncept":[],"skeden":["avslut","forhindra_avslut"],"kalla":"forslag"}},"lexikon":{"skeden":{"speluppbyggnad":{"namn":"Speluppbyggnad","fas":"med_boll","motsats":"forhindra_speluppbyggnad"},"kontring":{"namn":"Kontring","fas":"med_boll","motsats":"atererovring"},"avslut":{"namn":"Komma till avslut och göra mål","fas":"med_boll","motsats":"forhindra_avslut"},"forhindra_speluppbyggnad":{"namn":"Förhindra speluppbyggnad","fas":"utan_boll","motsats":"speluppbyggnad"},"atererovring":{"namn":"Återerövring av bollen","fas":"utan_boll","motsats":"kontring"},"forhindra_avslut":{"namn":"Förhindra och rädda avslut","fas":"utan_boll","motsats":"avslut"}},"fardigheter":{"driva":"Driva","vanda":"Vända","skjuta":"Skjuta","utmana":"Utmana, finta, dribbla","mottagning":"Mottagning/Medtagning","kort_passning":"Kort passning","langre_passning":"Längre passning","press_tackling":"Press/Tackling","huvudspel":"Huvudspel"},"spelkoncept":{"spelavstand":{"namn":"Spelavstånd","fas":"anfall"},"spelbarhet":{"namn":"Spelbarhet","fas":"anfall"},"speldjup":{"namn":"Speldjup","fas":"anfall"},"spelbredd":{"namn":"Spelbredd","fas":"anfall"},"spelvandning":{"namn":"Spelvändning","fas":"anfall"},"press":{"namn":"Press","fas":"forsvar"},"markering":{"namn":"Markering","fas":"forsvar"},"tackning":{"namn":"Täckning","fas":"forsvar"},"uppflyttning":{"namn":"Uppflyttning","fas":"forsvar"},"overflyttning":{"namn":"Överflyttning","fas":"forsvar"},"nedflyttning":{"namn":"Nedflyttning","fas":"forsvar"},"direkt_atererovring":{"namn":"Direkt återerövring","fas":"forsvar"},"atererovring":{"namn":"Återerövring","fas":"forsvar"}},"fys":{"koordination":"Koordination","snabbhet":"Snabbhet","styrka":"Styrka","rorlighet":"Rörlighet","uthallighet":"Uthållighet"},"malvakt":{"radda_skott":"Rädda skott","en_mot_en":"1 mot 1","fallteknik":"Fallteknik","utrusning":"Utrusning","kommunikation":"Kommunikation","positionering":"Positionering","inlagg":"Inlägg/Inspel","utrullning":"Utrullning","utkast":"Utkast","utspark":"Utspark","passningsspel":"Passningsspel"}},"sup":{"3v3":{"alder":[6,7],"traningar_per_vecka":"1","traningslangd_min":"60","innehall":"Stationsträning med hög aktivitet och massa lekar","fokus_anfall":"Spela bollen framåt och sprida ut oss – bollen är snabbare än spelaren","fokus_forsvar":"Ta tillbaka bollen direkt, samla oss närmare varandra","uppstallning":null},"5v5":{"alder":[8,9],"traningar_per_vecka":"2","traningslangd_min":"75","innehall":"Stationsträning med inslag av lekar","fokus_anfall":"Spela oss ur alla situationer – inga långa bollar","fokus_forsvar":"Vinna tillbaka bollen snabbt som ett lag, veta var vi ska stå","uppstallning":null},"7v7":{"alder":[10,11,12],"traningar_per_vecka":"3","traningslangd_min":"75-90","innehall":"Fokus på 1v1 och färdighetsövningar","fokus_anfall":"Spela oss ur alla situationer, våga 1 mot 1 och misslyckas, inga långa bollar","fokus_forsvar":"Hög press som enhet oavsett motstånd, understöd och aggressiv återerövring","uppstallning":["2-3-1","1-2-1-2"]},"9v9":{"alder":[13,14],"traningar_per_vecka":"3-4","traningslangd_min":"75-90","innehall":"Matchlika övningar med hög aktivitet, spelövningar i fokus","fokus_anfall":"Spelbarhet i alla spelytor, rulla ut från målvakt, längre alternativ med tanke","fokus_forsvar":"Överbelastning i pressen – styr motståndaren mot en kant, kompakt lag","uppstallning":["4-3-1 defensivt","2-4-2 offensivt"]},"11v11":{"alder":[14,15,16,17,18,19],"traningar_per_vecka":"4-5","traningslangd_min":"75-90","innehall":"Matchlikt och positionsanpassat, stort fokus på spelövningar","fokus_anfall":"Fem korridorer, spelbar i alla, rörelse utan boll, aldrig långboll utan tanke","fokus_forsvar":"Samla laget i lagdelar och i de 3 korridorer närmast bollen, överbelastning","uppstallning":["3-5-2","3-4-3","4-3-3"]}},"skala":{"10":{"prio":1,"betydelse":"Tränas regelbundet","frekvens":"varje vecka"},"7":{"prio":2,"betydelse":"Tränas mindre regelbundet","frekvens":"varannan vecka"},"4":{"prio":3,"betydelse":"Tränas ibland","frekvens":"var 3–4:e vecka"},"2":{"prio":4,"betydelse":"Tränas endast som inslag i övning","frekvens":"bara som inslag, aldrig huvudtema"}},"coachsprak":{"anfall":["1. Bollhållare – spela till fördel","2. Närmaste – bli spelbar","3. Övriga – skapa position (bredd, djup, kontringsskydd)"],"forsvar":["1. Press och styr","2. Understöd, täck och säkra","3. Flytta laget kompakt"]}};
const LP_STAGE = { speluppbyggnad: 'Speluppbyggnad', kontring: 'Kontring', avslut: 'Komma till avslut och göra mål', atererovring: 'Återerövring', forhindra_speluppbyggnad: 'Förhindra speluppbyggnad', forhindra_avslut: 'Förhindra och rädda avslut' };
const LP_AGES = Object.keys(LP.laroplan).map(Number).sort((a, b) => a - b);
const LP_PRIO = { 10: ['Varje vecka', 1], 7: ['Varannan vecka', 2], 4: ['Ibland', 3], 2: ['Bara som inslag', 4] };
const lpName = k => LP.lexikon.fardigheter[k] || (LP.lexikon.spelkoncept[k] || {}).namn || LP.lexikon.fys[k] || LP.lexikon.malvakt[k] || k || '';
const lpCard = a => LP.laroplan[String(a)] || null;
function lpAge() {
  const a = Number(ST.lpAge); if (lpCard(a)) return a;
  const t = clubTeam(); if (t) return Math.max(8, Math.min(17, t.u));
  if (ST.age === 'Senior') return 17;
  const m = parseInt(ST.age); return m ? Math.max(8, Math.min(17, m + 1)) : 12;
}
function lpSf(age) { const t = clubTeam(); if (t && Math.max(8, Math.min(17, t.u)) === age) return t.sf; const K = lpCard(age); return K ? K.spelform : '7v7'; }
function lpProf(age) { const sf = lpSf(age); return { u: age, sf, prefer: (SF_PROF[sf] || {}).prefer || [] }; }
const lpOk = (b, age) => profOk(b, lpProf(age || lpAge()));

/* Taggar: vilka färdigheter och spelkoncept tränar en övning? Skedet ger grunden, texten resten. */
const LP_RX = {
  fard: {
    driva: /\bdriv|dribbl\w* (in i|framåt|förbi)|med bollen (framåt|in)|löp\w* med boll/i,
    vanda: /vänd(a|er|ning|ningar)?\b(?! sida)|vändning/i,
    skjuta: /avslut|skott|skjut|göra mål|mot mål/i,
    utmana: /1 mot 1|1v1|utman|fint|dribbl/i,
    mottagning: /mottag|medtag|ta emot|första ?touch|riktad (första|touch|mottag)/i,
    kort_passning: /väggspel|kort\w* pass|passningsruta|passningsspel|tredje spelare|(ett|två|få) (tillslag|touch)|passa i (par|trianglar)/i,
    langre_passning: /lång\w* (passning|boll)|längre passning|spelvänd|byt\w* sida|diagonal|vristpass|crossboll/i,
    press_tackling: /press|tackl|vinn\w* (tillbaka )?boll|återerövr|bryt|duell/i,
    huvudspel: /nick|huvudspel|inlägg|centrer/i,
  },
  spel: {
    spelavstand: /avstånd|kompakt|sprid/i,
    spelbarhet: /spelbar|passningslinj|tredje spelare|joker|jokrar|fri yta/i,
    speldjup: /djup|bakom|zon för zon|genom|vertikal|mellan linjerna/i,
    spelbredd: /bredd|kanten|ytter|sidozon|korridor/i,
    spelvandning: /spelvänd|byt\w* sida|andra sidan/i,
    press: /press/i,
    markering: /marker|man mot man/i,
    tackning: /täck|understöd|säkra/i,
    uppflyttning: /uppflytt|flytta upp|kliv\w* (upp|ut)|stå högt/i,
    overflyttning: /överflytt|förskjut|sidled|mot bollsidan|styr\w* mot (en )?kant/i,
    nedflyttning: /nedflytt|retreat|backa hem|falla tillbaka/i,
    direkt_atererovring: /motpress|gegenpress|sekunder|efter bollförlust|bolltapp|direkt återerövr/i,
    atererovring: /återerövr|vinn\w* tillbaka|ta tillbaka/i,
  },
};
const LP_STAGE_DEF = {
  'Speluppbyggnad': { fard: [], spel: ['spelbarhet'] },
  'Kontring': { fard: ['driva'], spel: ['speldjup'] },
  'Komma till avslut och göra mål': { fard: ['skjuta'], spel: [] },
  'Återerövring': { fard: ['press_tackling'], spel: ['atererovring', 'direkt_atererovring'] },
  'Förhindra speluppbyggnad': { fard: ['press_tackling'], spel: ['press', 'markering'] },
  'Förhindra och rädda avslut': { fard: ['press_tackling'], spel: ['tackning', 'markering'] },
  'Omställning till anfall': { fard: ['driva'], spel: ['speldjup'] },
  'Omställning till försvar': { fard: ['press_tackling'], spel: ['direkt_atererovring', 'atererovring'] },
};
const LP_DEF_SPEL = ['press', 'markering', 'tackning', 'uppflyttning', 'overflyttning', 'nedflyttning', 'direkt_atererovring', 'atererovring'];
const LP_TAGS = new Map();
function lpText(o) {
  const out = [];
  for (const k of ['name', 'orig', 'org', 'rules', 'type', 'explain', 'division', 'desc', 'how', 'coach', 'points', 'cp', 'focus']) {
    const v = o[k]; if (typeof v === 'string') out.push(v); else if (Array.isArray(v)) v.forEach(x => typeof x === 'string' && out.push(x));
  }
  return out.join(' ');
}
function lpTags(o) {
  if (!o) return { fard: [], spel: [] };
  const key = (o.id || o.name || '') + '|' + (o.stage || ''); if (LP_TAGS.has(key)) return LP_TAGS.get(key);
  const d = LP_STAGE_DEF[o.stage] || { fard: [], spel: [] }; const txt = lpText(o);
  const def = /Försvar/.test(o.phase || '') || ['Återerövring', 'Förhindra speluppbyggnad', 'Förhindra och rädda avslut', 'Omställning till försvar'].includes(o.stage);
  const fard = d.fard.slice(), spel = d.spel.slice();
  for (const [k, rx] of Object.entries(LP_RX.fard)) if (!fard.includes(k) && rx.test(txt) && !(def && ['driva', 'vanda', 'skjuta'].includes(k)) && !(!def && k === 'press_tackling' && !/Duell/.test(o.type || ''))) fard.push(k);
  for (const [k, rx] of Object.entries(LP_RX.spel)) if (!spel.includes(k) && rx.test(txt) && (def ? LP_DEF_SPEL.includes(k) : !LP_DEF_SPEL.includes(k))) spel.push(k);
  if (/Rondo|Positionsspel|Passningsövning/.test(o.type || '') && !def) { ['kort_passning', 'mottagning'].forEach(k => fard.includes(k) || fard.unshift(k)); spel.includes('spelavstand') || spel.push('spelavstand'); }
  const r = { fard: fard.slice(0, 5), spel: spel.slice(0, 5) }; LP_TAGS.set(key, r); return r;
}
function lpScore(b, th, age) {
  const t = lpTags(b); let s = 0;
  if (th.fard) { const i = t.fard.indexOf(th.fard); if (i >= 0) s += i === 0 ? 4 : 3; }
  if (th.spel) { const i = t.spel.indexOf(th.spel); if (i >= 0) s += i === 0 ? 4 : 3; }
  if (b.stage === th.stage) s += 2;
  if (!lpOk(b, age)) s -= 10;
  return s;
}

/* Säsongsplanering: teman ur ålderskortets prioriteringar, anfall och försvar varvas */
function lpThemes(age) {
  const K = lpCard(age); if (!K) return [];
  const F = K.prioritet_fardighet, S = K.prioritet_spelkoncept; const att = [], def = [];
  const mk = f => { const k = LP.kopplingar[f] || { spelkoncept: [], skeden: [] }; const spel = k.spelkoncept.find(s => (S[s] || 0) >= 4) || null; return { fard: f, spel, stage: LP_STAGE[k.skeden[0]] || 'Speluppbyggnad' }; };
  const fs = Object.entries(F).filter(([, p]) => p >= 7).sort((a, b) => b[1] - a[1]);
  const r1 = fs.map(([f]) => mk(f)), r2 = fs.filter(([, p]) => p >= 10).map(([f]) => mk(f));
  r1.concat(r2).forEach(t => (t.fard === 'press_tackling' ? def : att).push(t));
  let ds = LP_DEF_SPEL.filter(s => (S[s] || 0) >= 7);
  if (!ds.length) ds = LP_DEF_SPEL.filter(s => S[s]).sort((a, b) => S[b] - S[a]).slice(0, 1);
  ds.forEach(s => { if (def.some(t => t.spel === s)) return; def.push({ fard: F.press_tackling ? 'press_tackling' : null, spel: s, stage: /press|markering|flytt/.test(s) ? 'Förhindra speluppbyggnad' : s === 'tackning' ? 'Förhindra och rädda avslut' : 'Återerövring' }); });
  const out = []; let i = 0, j = 0;
  while (i < att.length) { out.push(att[i++]); if (i < att.length) out.push(att[i++]); if (def.length) out.push(def[j++ % def.length]); }
  while (j < def.length) out.push(def[j++]);
  return out;
}
const lpThemeName = th => [th.fard && lpName(th.fard), th.spel && lpName(th.spel)].filter(Boolean).join(' → ');
function lpGoal(kind, k, age) { const K = lpCard(age); if (!K || !k) return ''; return (kind === 'fard' ? K.larandemal_fardighet : K.larandemal_spelkoncept)[k] || ''; }
function lpMakeSeason() {
  const age = lpAge(); const th = lpThemes(age); if (!th.length) return 0;
  const weeks = ST.lpWeeks || 16, len = ST.lpLen || 2;
  const se = ST.season || (ST.season = { periods: [] });
  se.periods = se.periods.filter(p => !p.lp);
  const taken = new Set(se.periods.flatMap(weekRange));
  let w = isoWeek(new Date()); const nP = Math.ceil(weeks / len); let made = 0, guard = 0;
  while (made < nP && guard < 60) {
    guard++; const ws = []; for (let i = 0; i < len; i++) { ws.push(w); w = (w % ofV()) + 1; }
    if (ws.some(x => taken.has(x))) continue;
    const t = th[made % th.length];
    se.periods.push({ id: 'per-' + uid(), from: ws[0], to: ws[ws.length - 1], stage: t.stage, lp: { age, fard: t.fard, spel: t.spel } });
    made++;
  }
  saveSeason(); return made;
}
function lpProgression(p, k, n) {
  const age = p.lp.age || lpAge(); const th = { fard: p.lp.fard, spel: p.lp.spel, stage: p.stage };
  let c = BANK.filter(b => catOf(b) !== 'fast' && lpScore(b, th, age) >= 3);
  const fit = c.filter(b => FITS(b, n)); if (fit.length >= k) c = fit;
  c.sort((a, b) => lpScore(b, th, age) - lpScore(a, th, age)); c = c.slice(0, Math.max(k * 2, 6));
  const lv = { C: 0, B: 1, A: 2 };
  c.sort((a, b) => (TYPE_ORDER.indexOf(a.type) + lv[a.level] * 2) - (TYPE_ORDER.indexOf(b.type) + lv[b.level] * 2));
  return Array.from({ length: k }, (_, i) => c.length ? c[Math.min(c.length - 1, Math.round(i * (c.length - 1) / Math.max(1, k - 1)))] : null);
}

/* Bygg pass för en läroplansvecka: färdighet först (lilla problemet), sedan spelkonceptet (större problem) */
function lpContext(th, age) {
  const K = lpCard(age);
  const ids = BANK.filter(b => lpScore(b, th, age) >= 6).sort((a, b) => lpScore(b, th, age) - lpScore(a, th, age)).slice(0, 14).map(b => b.id);
  return 'JFA:S LÄROPLAN, ålderskort ' + age + ' år (' + lpSf(age) + '). Passfördelning ' + K.passfordelning.fardighetstraning + ' % färdighetsträning och ' + K.passfordelning.speltraning + ' % speltraning. ' +
    (th.fard ? 'Veckans färdighet: ' + lpName(th.fard) + ' – lärandemål: ' + lpGoal('fard', th.fard, age) + '. ' : '') +
    (th.spel ? 'Kopplat spelkoncept: ' + lpName(th.spel) + ' – lärandemål: ' + lpGoal('spel', th.spel, age) + '. ' : '') +
    'Skede: ' + th.stage + '. Bygg passet enligt JFA-modellen: aktivering, "lilla problemet" (1 mot 1 till 3 mot 3 eller rondo) som tränar färdigheten, "större problem" (spelövning med riktning) som tränar spelkonceptet, och matchspel där det uppstår. ' +
    'Observera i spelet: ' + K.observera_i_speltraning.join('; ') + '. Övningar i banken som tränar detta (välj helst bland dem): ' + ids.join(', ') + '.';
}
async function lpBuild(p, w, i) {
  const ws = weekRange(p); const st = stepFor(i, ws.length); const age = p.lp.age || lpAge();
  const th = { fard: p.lp.fard, spel: p.lp.spel, stage: p.stage };
  const orig = BANK.slice();
  BANK.sort((a, b) => lpScore(b, th, age) - lpScore(a, th, age) || orig.indexOf(a) - orig.indexOf(b));
  let s = null;
  try {
    s = await buildSession([th.fard && lpName(th.fard), th.spel && lpName(th.spel)].filter(Boolean).join(' '), { name: lpThemeName(th) + ' v.' + w + ' (' + st[0] + ')', stage: p.stage, week: w, context: lpContext(th, age) + ' Vecka ' + (i + 1) + ' av ' + ws.length + ' i perioden. Steg: ' + st[0] + ' – ' + st[1] + '.' });
  } finally { BANK.splice(0, BANK.length, ...orig); }
  if (!s) return;
  s.periodId = p.id; s.week = w; s.lp = { age, fard: th.fard, spel: th.spel, stage: p.stage, step: st[0] };
  const mains = s.blocks.filter(b => b.kind === 'main'); const game = s.blocks.find(b => b.kind === 'game');
  const small = mains[0], big = mains[1] || game;
  if (small && th.fard) small.note = 'Lilla problemet – ' + lpName(th.fard) + ': ' + lpGoal('fard', th.fard, age) + (small.note ? ' · ' + small.note : '');
  if (big && th.spel) big.note = 'Större problem – ' + lpName(th.spel) + ': ' + lpGoal('spel', th.spel, age) + (big.note ? ' · ' + big.note : '');
  s.focus = lpThemeName(th) + ' i ' + p.stage.toLowerCase() + ' – ' + st[0].toLowerCase() + ': ' + st[1].toLowerCase();
  if (!s.coach) s.coach = lpGoal('fard', th.fard, age) || lpGoal('spel', th.spel, age);
  saveSess(s); if (SOPEN === s.id) openSess(s.id, true);
}

/* ---------- Visning ---------- */
const lpPhaseCls = stage => PHASES[phaseKey(stagePhase(stage))].cls;
function lpChain(on) {
  const st = [['Spelformer', 'Ålder och format'], ['Läroplan', 'Ålderskort'], ['Säsong', 'Teman'], ['Pass', 'Övningar']];
  return '<ol class="lp-chain" aria-label="Röd tråd">' + st.map((x, i) => '<li class="' + (i === on ? 'on' : i < on ? 'done' : '') + '"><b>' + x[0] + '</b><span>' + x[1] + '</span></li>').join('') + '</ol>';
}
function lpAgePick() {
  const a = lpAge(); const t = clubTeam();
  return '<div class="lp-ages"><span class="label">Ålder' + (t ? ' · ' + esc(t.name.split(' – ')[0]) : '') + '</span><div class="chip-scroll" role="group" aria-label="Välj ålder">' +
    '<button type="button" class="chip' + (ST.lpYoung ? ' on' : '') + '" data-a="lpYoung" aria-pressed="' + !!ST.lpYoung + '">6–7 år<span class="cnt">3 mot 3</span></button>' +
    LP_AGES.map(x => '<button type="button" class="chip' + (x === a && !ST.lpYoung ? ' on' : '') + '" data-a="lpAge" data-v="' + x + '" aria-pressed="' + (x === a && !ST.lpYoung) + '">' + x + ' år<span class="cnt">' + esc(lpCard(x).spelform.replace('v', ' mot ')) + '</span></button>').join('') + '</div>'
    + (ST.lpYoung ? '<div class="card lp-young"><b>6–7 år</b><p class="small">Ålderskorten i läroplanen börjar vid 8 år. För 6–7 år gäller lek och 3 mot 3: många bollkontakter, korta lekar och alla får spela. Korten nedan visar 8 år som nästa steg.</p><button type="button" class="btn sm" data-a="lpYoungBank">Visa övningar för 3 mot 3</button></div>'
      : (!t && !Number(ST.lpAge) ? '<p class="small muted lp-default">Inget lag valt – visar ' + a + ' år. Tryck på lagets ålder ovan.</p>' : '')) + '</div>';
}
function lpBar(k, p, kind, age, grp) {
  const pr = LP_PRIO[p] || ['', 4]; const goal = kind === 'fard' ? lpGoal('fard', k, age) : kind === 'spel' ? lpGoal('spel', k, age) : '';
  const cnt = kind ? BANK.filter(b => lpOk(b, age) && lpTags(b)[kind].includes(k)).length : 0;
  const row = '<span class="lp-k">' + esc(lpName(k)) + '</span><span class="lp-track"><i class="g-' + grp + '" style="width:' + p * 10 + '%"></i></span><span class="lp-p">' + esc(pr[0]) + '</span>';
  if (!goal) return '<div class="lp-row plain">' + row + '</div>';
  return '<details class="lp-row"><summary>' + row + '</summary><div class="lp-goal"><p>' + esc(goal) + '</p>' + (cnt ? '<button type="button" class="btn sm" data-a="lpGo" data-k="' + k + '">' + cnt + ' övningar i banken ›</button>' : '') + '</div></details>';
}
function lpGroup(title, obj, kind, age, grp, filter) {
  const e = Object.entries(obj).filter(([k]) => !filter || filter(k)).sort((a, b) => b[1] - a[1]); if (!e.length) return '';
  return '<section class="card lp-sec"><h3>' + title + '</h3>' + e.map(([k, p]) => lpBar(k, p, kind, age, grp)).join('') + '</section>';
}
function lpViewHTML() {
  const age = lpAge(); const K = lpCard(age); const SFm = lpSf(age); const sup = LP.sup[SFm] || {};
  const S = K.prioritet_spelkoncept; const isDef = k => (LP.lexikon.spelkoncept[k] || {}).fas === 'forsvar';
  let h = lpChain(1) + lpAgePick();
  h += '<section class="lp-hero"><div><span class="label">Ålderskort</span><h2>' + age + ' år · ' + esc(SFm.replace('v', ' mot ')) + '</h2><p class="small">' + esc(sup.traningar_per_vecka || '') + ' pass/vecka · ' + esc(sup.traningslangd_min || '') + ' min · ' + esc(K.smalagsspel) + ' i smålagsspel · ' + esc(K.positioner) + '</p></div>' +
    '<div class="lp-split" aria-label="Passfördelning"><span style="flex:' + K.passfordelning.fardighetstraning + '">Färdighet ' + K.passfordelning.fardighetstraning + ' %</span><span style="flex:' + K.passfordelning.speltraning + '">Spel ' + K.passfordelning.speltraning + ' %</span></div>' +
    '<p class="small"><b>Koppla ihop:</b> ' + esc(lpName(K.exempelkoppling[0])) + ' → ' + esc(lpName(K.exempelkoppling[1])) + '. Färdigheten tränas i lilla problemet och syns sedan i spelet.</p>' +
    '<button type="button" class="btn primary" data-a="lpToSeason">Skapa säsongsplan från ålderskortet ›</button></section>';
  h += '<p class="small muted lp-legend">Stapeln visar prioritet: full = varje vecka, ¾ = varannan vecka, under hälften = ibland. Tryck på en rad för lärandemålet.</p>';
  h += lpGroup('Färdigheter', K.prioritet_fardighet, 'fard', age, 'f');
  h += lpGroup('Spelkoncept i anfall', S, 'spel', age, 'a', k => !isDef(k));
  h += lpGroup('Spelkoncept i försvar', S, 'spel', age, 'd', isDef);
  if (K.observera_i_speltraning.length) h += '<section class="card lp-sec"><h3>Observera i spelträningen</h3><ul class="lp-ul">' + K.observera_i_speltraning.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></section>';
  h += lpGroup('Fys', K.prioritet_fys, '', age, 't');
  h += lpGroup('Målvakt' + (K.alla_roterar_malvakt ? ' – alla roterar' : ''), K.prioritet_malvakt, '', age, 'g');
  h += '<section class="card lp-sec"><h3>Coachspråket 1–2–3</h3><div class="lp-123"><div><span class="pill att">Anfall</span><ol>' + LP.coachsprak.anfall.map(x => '<li>' + esc(x.replace(/^\d\.\s*/, '')) + '</li>').join('') + '</ol></div><div><span class="pill def">Försvar</span><ol>' + LP.coachsprak.forsvar.map(x => '<li>' + esc(x.replace(/^\d\.\s*/, '')) + '</li>').join('') + '</ol></div></div></section>';
  h += '<p class="tiny muted">Från JFA:s ålderskort och spelarutbildningsplan. Materialet tillhör Järfälla Football Academy.</p>';
  return h;
}
function lpSeasonCard() {
  const age = lpAge(); const th = lpThemes(age); const has = ((ST.season || {}).periods || []).some(p => p.lp);
  const wk = ST.lpWeeks || 16, len = ST.lpLen || 2;
  return lpChain(2) + '<section class="card lp-gen"><span class="label">Röd tråd</span><h3>Säsong från JFA-läroplanen</h3>' + lpAgePick() +
    '<p class="small muted">Ålderskortet för ' + age + ' år ger ' + th.length + ' teman. Prio 1 kommer oftast, och försvarsteman läggs in var tredje period. Varje tema kopplar en färdighet till ett spelkoncept.</p>' +
    '<div class="lp-opts"><div><span class="label">Antal veckor</span><div class="mini-seg">' + [8, 12, 16, 20].map(x => '<button type="button" data-a="lpWeeks" data-v="' + x + '" class="' + (wk === x ? 'on' : '') + '">' + x + '</button>').join('') + '</div></div>' +
    '<div><span class="label">Veckor per tema</span><div class="mini-seg">' + [1, 2, 3].map(x => '<button type="button" data-a="lpLen" data-v="' + x + '" class="' + (len === x ? 'on' : '') + '">' + x + '</button>').join('') + '</div></div></div>' +
    '<button type="button" class="btn primary" data-a="lpSeason">' + (has ? 'Skapa om läroplansperioderna' : 'Skapa säsongsplan för ' + age + ' år') + '</button>' +
    (has ? '<p class="tiny muted">Egna perioder behålls. Pass du redan skapat finns kvar under Träningspass.</p>' : '') + '</section>';
}
seasonHTML = function () {
  const se = ST.season || (ST.season = { periods: [] }); const w0 = isoWeek(new Date());
  const weeks = Array.from({ length: 20 }, (_, i) => ((w0 - 1 + i) % ofV()) + 1);
  const perOf = w => se.periods.find(p => weekRange(p).includes(w));
  let h = ofIsJfa() ? lpSeasonCard() : '';
  /* G24: kalendern visar lika många veckor som planen (minst 12), med årtal och vanliga lov */
  const ahead = p => ((p.to - w0 + ofV()) % ofV()) + 1; const span = Math.min(ofV(), Math.max(12, ...se.periods.map(ahead)));
  const y0 = new Date().getFullYear(); const cal = Array.from({ length: span }, (_, i) => { const w = ((w0 - 1 + i) % ofV()) + 1; return { w, y: y0 + (w0 - 1 + i >= ofV() ? 1 : 0), first: i === 0 || w === 1 }; });
  const lov = w => w === 44 ? 'Höstlov' : (w >= 52 || w === 1) ? 'Jullov' : w === 9 ? 'Sportlov (Stockholm)' : (w >= 26 && w <= 32) ? 'Sommaruppehåll' : '';
  h += '<p class="small muted wk-legend">' + span + ' veckor framåt' + (se.periods.length ? ' – så långt planen räcker' : '') + '. <span class="wk-lov-key"></span> = vanligt lov eller uppehåll (kontrollera er kommun).</p>';
  h += '<div class="weeks" role="list">' + cal.map(({ w, y, first }) => { const p = perOf(w); const k = p ? phaseKey(stagePhase(p.stage)) : ''; const l = lov(w); return (first ? '<span class="wk-year">' + y + '</span>' : '') + '<span role="listitem" class="wk' + (p ? ' on ' + k : '') + (w === w0 ? ' now' : '') + (l ? ' lov' : '') + '" title="Vecka ' + w + ' ' + y + (l ? ' · ' + l : '') + (p ? ': ' + esc(p.lp ? lpThemeName(p.lp) : p.stage) : '') + '"><b class="num">' + w + '</b></span>'; }).join('') + '</div>';
  const F = Object.assign({ from: w0, to: ((w0 + 1) % ofV()) + 1, stage: 'Speluppbyggnad' }, ST.perForm || {});
  if (!se.periods.length) h += '<div class="card empty"><h3 style="color:var(--ink)">Ingen säsongsplan än</h3><p>Lägg till en period, till exempel <i>Speluppbyggnad v. ' + w0 + '–' + (((w0 + 2) % ofV()) + 1) + '</i>. Då får du förslag på pass vecka för vecka.</p><button type="button" class="btn primary" data-a="perFormOpen">+ Lägg till en period</button></div>';
  h += '<details class="card per-form"' + (ST.perFormOpen ? ' open' : '') + '><summary><b>+ Egen period (bara skede)</b></summary><div class="stack" style="gap:10px;padding-top:10px">' +
    '<div class="row"><label class="meta-i"><span class="label">Från vecka</span><select data-pf="from">' + weeks.map(w => '<option' + (w === F.from ? ' selected' : '') + '>' + w + '</option>').join('') + '</select></label><label class="meta-i"><span class="label">Till vecka</span><select data-pf="to">' + weeks.map(w => '<option' + (w === F.to ? ' selected' : '') + '>' + w + '</option>').join('') + '</select></label></div>' +
    '<span class="label">Tema</span>' + ['att', 'def', 'tra'].map(k => '<div class="chips">' + PHASES[k].stages.map(st => '<button type="button" class="chip' + (F.stage === st ? ' on' : '') + '" data-a="pfStage" data-v="' + esc(st) + '"><span class="dot" style="background:var(--' + PHASES[k].cls + ')"></span>' + esc(st) + '</button>').join('') + '</div>').join('') +
    '<button type="button" class="btn primary" data-a="addPeriod">Lägg till perioden</button></div></details>';
  const ord = p => { const i = weeks.indexOf(p.from); return i < 0 ? 99 + p.from : i; };
  se.periods.slice().sort((a, b) => ord(a) - ord(b)).forEach(p => {
    const ws = weekRange(p); const k = phaseKey(stagePhase(p.stage)); const L = p.lp; const age = L ? (L.age || lpAge()) : 0;
    const prog = L ? lpProgression(p, ws.length, ST.n) : progression(p.stage, ws.length, ST.n);
    h += '<section class="card per k-' + k + (L ? ' lp-per' : '') + '"><div class="spread"><div><span class="pill ' + PHASES[k].cls + '">' + esc(stagePhase(p.stage)) + '</span>' + (L ? ' <span class="pill lp-pill">JFA ' + age + ' år</span>' : '') +
      '<h3>' + esc(L ? lpThemeName(L) : p.stage) + '</h3><p class="small muted">' + (L ? esc(p.stage) + ' · ' : '') + 'v. ' + p.from + (p.to !== p.from ? '–' + p.to : '') + '</p></div><button type="button" class="icon-b" data-a="delPeriod" data-id="' + p.id + '" aria-label="Ta bort perioden">✕</button></div>';
    if (L) h += '<div class="lp-goals">' + (L.fard ? '<p><span class="lp-tag f">Färdighet</span>' + esc(lpGoal('fard', L.fard, age)) + '</p>' : '') + (L.spel ? '<p><span class="lp-tag ' + (LP_DEF_SPEL.includes(L.spel) ? 'd' : 'a') + '">Spelkoncept</span>' + esc(lpGoal('spel', L.spel, age)) + '</p>' : '') + '</div>';
    h += '<ol class="prog">';
    ws.forEach((w, i) => {
      const st = stepFor(i, ws.length); const b = prog[i]; const made = sessList().find(s => s.week === w && s.periodId === p.id);
      h += '<li><span class="wk-n num">v.' + w + '</span><div class="grow"><b>' + st[0] + '</b><span class="small muted"> · ' + st[1] + '</span>' + (b ? '<br><button type="button" class="link-b" data-a="open" data-id="bank-' + b.id + '">' + esc(b.name) + '</button>' : '') + '</div>' +
        (made ? '<button type="button" class="btn sm" data-a="openSess" data-id="' + made.id + '">Öppna passet</button>' : '<button type="button" class="btn sm primary" data-a="weekPass" data-pid="' + p.id + '" data-w="' + w + '" data-i="' + i + '">Skapa pass</button>') + '</li>';
    });
    h += '</ol></section>';
  });
  return h;
};
const __planTab22 = planTabHTML;
planTabHTML = function () {
  if (!ofIsJfa()) { if (ST.planSub === 'lp') ST.planSub = 'pass'; return __planTab22().replace('<div class="seg">', '<div class="seg lp-seg">'); }
  const lpBtn = '<button type="button" data-a="planSub" data-v="lp" class="' + (ST.planSub === 'lp' ? 'on' : '') + '">Läroplan</button>';
  if (ST.planSub === 'lp') {
    const save = ST.planSub; ST.planSub = 'pass'; let h; try { h = __planTab22(); } finally { ST.planSub = save; }
    const i = h.indexOf('<div class="seg">'); const j = h.indexOf('</div>', i);
    const seg = h.slice(i, j + 6).replace(/ class="on"/g, ' class=""').replace('<button type="button" data-a="planSub" data-v="season"', lpBtn + '<button type="button" data-a="planSub" data-v="season"');
    return h.slice(0, i) + seg.replace('<div class="seg">', '<div class="seg lp-seg">') + lpViewHTML();
  }
  return __planTab22().replace('<div class="seg">', '<div class="seg lp-seg">').replace('<button type="button" data-a="planSub" data-v="season"', lpBtn + '<button type="button" data-a="planSub" data-v="season"');
};
/* Passvyn: veckans läroplanstema */
function lpSessCard(s) {
  const L = s.lp; const K = L && lpCard(L.age); if (!K) return '';
  const def = phaseKey(stagePhase(L.stage)) === 'def';
  return '<section class="card lp-card"><div class="spread"><span class="label">JFA-läroplan · ' + L.age + ' år · ' + esc(L.step || '') + '</span><span class="pill ' + lpPhaseCls(L.stage) + '">' + esc(L.stage) + '</span></div>' +
    '<h3>' + esc(lpThemeName(L)) + '</h3><div class="lp-goals">' +
    (L.fard ? '<p><span class="lp-tag f">Lilla problemet</span><b>' + esc(lpName(L.fard)) + ':</b> ' + esc(lpGoal('fard', L.fard, L.age)) + '</p>' : '') +
    (L.spel ? '<p><span class="lp-tag ' + (def ? 'd' : 'a') + '">Större problem</span><b>' + esc(lpName(L.spel)) + ':</b> ' + esc(lpGoal('spel', L.spel, L.age)) + '</p>' : '') + '</div>' +
    '<details class="lp-more"><summary>Coachspråk och vad du observerar</summary><ol class="lp-ol">' + LP.coachsprak[def ? 'forsvar' : 'anfall'].map(x => '<li>' + esc(x.replace(/^\d\.\s*/, '')) + '</li>').join('') + '</ol>' +
    '<ul class="lp-ul">' + K.observera_i_speltraning.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></details></section>';
}
const __sessHTML22 = sessHTML;
sessHTML = function (s) { const h = __sessHTML22(s); const c = lpSessCard(s); return c ? h.replace('<div class="sess-actions">', c + '<div class="sess-actions">') : h; };
/* Övningsvyn: vad tränar övningen enligt läroplanen? */
function lpDetSec(o) {
  if (!ofIsJfa()) return '';
  const t = lpTags(o); if (!t.fard.length && !t.spel.length) return '';
  const age = lpAge(); const K = lpCard(age);
  const chip = (k, kind) => { const p = (kind === 'fard' ? K.prioritet_fardighet : K.prioritet_spelkoncept)[k]; const g = kind === 'fard' ? 'f' : LP_DEF_SPEL.includes(k) ? 'd' : 'a'; return '<span class="lp-chip g-' + g + (p ? '' : ' off') + '" title="' + esc(p ? LP_PRIO[p][0] : 'Inte på ålderskortet för ' + age + ' år') + '">' + esc(lpName(k)) + (p ? '<i>' + LP_PRIO[p][1] + '</i>' : '') + '</span>'; };
  const f = t.fard.find(k => K.prioritet_fardighet[k]), s = t.spel.find(k => K.prioritet_spelkoncept[k]);
  return '<section class="det-sec lp-det"><h3>Läroplan · ' + age + ' år</h3><div class="lp-chips">' + t.fard.map(k => chip(k, 'fard')).join('') + t.spel.map(k => chip(k, 'spel')).join('') + '</div>' +
    (f ? '<p class="small"><b>' + esc(lpName(f)) + ':</b> ' + esc(lpGoal('fard', f, age)) + '</p>' : '') + (s ? '<p class="small"><b>' + esc(lpName(s)) + ':</b> ' + esc(lpGoal('spel', s, age)) + '</p>' : '') +
    '<p class="tiny muted">Siffran är prioriteten på ålderskortet (1 = varje vecka). Grå = inte prioriterat för åldern.</p></section>';
}
const __detHTML22 = detHTML;
detHTML = function (ex) { let h = __detHTML22(ex); try { const b = ex.fromBank ? bankById(ex.basedOn) : null; const sec = lpDetSec(b || ex); if (sec) h = h.replace('<div class="det-side">', '<div class="det-side">' + sec); } catch (e) { } return h; };
/* Banken: filtrera på färdighet eller spelkoncept */
function lpBankBar() {
  const age = lpAge(); const K = lpCard(age); const f = ST.lpF || '';
  const keys = Object.keys(K.prioritet_fardighet).concat(Object.keys(K.prioritet_spelkoncept));
  const cnt = k => BANK.filter(b => { const t = lpTags(b); return t.fard.includes(k) || t.spel.includes(k); }).length;
  return '<div class="lp-bank"><span class="label">Läroplan ' + age + ' år – vad ska tränas?</span><div class="chip-scroll" role="group" aria-label="Filtrera på läroplanen">' +
    '<button type="button" class="chip' + (f ? '' : ' on') + '" data-a="lpF" data-k="">Allt</button>' +
    keys.map(k => '<button type="button" class="chip' + (f === k ? ' on' : '') + '" data-a="lpF" data-k="' + k + '" aria-pressed="' + (f === k) + '">' + esc(lpName(k)) + '<span class="cnt num">' + cnt(k) + '</span></button>').join('') + '</div>' +
    (f ? '<p class="small lp-bank-goal"><b>' + esc(lpName(f)) + ':</b> ' + esc(lpGoal(K.prioritet_fardighet[f] !== undefined ? 'fard' : 'spel', f, age)) + '</p>' : '') + '</div>';
}
const __bankBrowse22 = bankBrowseHTML;
bankBrowseHTML = function () {
  const f = ST.lpF; let h;
  if (f) { const orig = BANK.slice(); const keep = orig.filter(b => { const t = lpTags(b); return t.fard.includes(f) || t.spel.includes(f); }); BANK.splice(0, BANK.length, ...keep); try { h = __bankBrowse22(); } finally { BANK.splice(0, BANK.length, ...orig); } }
  else h = __bankBrowse22();
  return (ofIsJfa() ? lpBankBar() : '') + h;
};
/* Väljer man lag följer åldern med */
const __pickTeam22 = A.pickTeam;
A.pickTeam = el => { const t = CLUB_TEAMS.find(x => x.id === el.dataset.k); if (t && ST.team !== t.id) ST.lpAge = Math.max(8, Math.min(17, t.u)); __pickTeam22(el); };
const __weekPass22 = A.weekPass;
Object.assign(A, {
  weekPass: el => { const p = ((ST.season || {}).periods || []).find(x => x.id === el.dataset.pid); if (!p || !p.lp) return __weekPass22(el); return lpBuild(p, Number(el.dataset.w), Number(el.dataset.i)); },
  lpAge: el => { ST.lpAge = Number(el.dataset.v); persist(); render(); setTimeout(() => document.querySelectorAll('.lp-ages .chip.on').forEach(c => c.scrollIntoView({ inline: 'center', block: 'nearest' })), 30); },
  lpWeeks: el => { ST.lpWeeks = Number(el.dataset.v); persist(); render(); },
  lpLen: el => { ST.lpLen = Number(el.dataset.v); persist(); render(); },
  lpSeason: () => { const n = lpMakeSeason(); render(); toast(n ? n + ' perioder skapade från ålderskortet för ' + lpAge() + ' år' : 'Hittade inga lediga veckor'); },
  lpToSeason: () => { ST.planSub = 'season'; persist(); render(); window.scrollTo(0, 0); },
  lpF: el => { ST.lpF = el.dataset.k || ''; persist(); render(); setTimeout(() => document.querySelectorAll('.lp-bank .chip.on').forEach(c => c.scrollIntoView({ inline: 'center', block: 'nearest' })), 30); },
  lpGo: el => { ST.lpF = el.dataset.k; ST.view = 'bank'; persist(); render(); window.scrollTo(0, 0); },
});
(function () {
  const css = document.createElement('style');
  css.textContent = `
.lp-chain{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.lp-chain li{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:8px 4px;border-radius:10px;background:var(--surface-2);color:var(--muted);text-align:center}
.lp-chain li b{font-family:var(--f-display);font-size:16px}
.lp-chain li span{font-size:11.5px;font-weight:600}
.lp-chain li.done{background:var(--tra-soft);color:var(--tra)}
.lp-chain li.on{background:var(--accent);color:var(--accent-ink)}
.lp-ages{display:flex;flex-direction:column;gap:4px}
.lp-ages .chip-scroll{position:static;background:none}
.lp-hero{border-radius:var(--r);background:var(--pitch);color:#fff;padding:16px;display:flex;flex-direction:column;gap:12px}
.lp-hero h2{color:#fff;font-size:30px}
.lp-hero .label{color:rgba(255,255,255,.75)}
.lp-hero .btn.primary{align-self:flex-start}
.lp-split{display:flex;gap:4px;height:34px;border-radius:8px;overflow:hidden;font-weight:700;font-size:13.5px}
.lp-split span{display:flex;align-items:center;justify-content:center}
.lp-split span:first-child{background:#FFC9A8;color:#3A1505}
.lp-split span:last-child{background:#fff;color:#174A33}
.lp-legend{margin:0}
.lp-sec{display:flex;flex-direction:column;gap:2px}
.lp-sec h3{margin-bottom:6px}
.lp-row summary,.lp-row.plain{display:grid;grid-template-columns:36% 1fr 100px;align-items:center;gap:10px;min-height:44px;cursor:pointer;list-style:none;border-top:1px solid var(--line)}
.lp-row.plain{cursor:default}
.lp-row summary::-webkit-details-marker{display:none}
.lp-k{font-weight:600;font-size:15px;min-width:0;overflow-wrap:anywhere;hyphens:auto}
.lp-track{height:12px;border-radius:6px;background:var(--surface-2);overflow:hidden}
.lp-track i{display:block;height:100%;border-radius:6px}
.g-f{background:var(--accent)}.g-a{background:#E07A3C}.g-d{background:var(--def)}.g-t{background:var(--tra)}.g-g{background:var(--warn)}
.lp-p{font-size:12.5px;color:var(--muted);font-weight:600;text-align:right}
.lp-row[open] summary .lp-k{color:var(--accent)}
.lp-goal{display:flex;flex-direction:column;gap:8px;align-items:flex-start;padding:2px 0 12px}
.lp-goal p{margin:0;padding-left:10px;border-left:3px solid var(--accent)}
.lp-ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px}
.lp-123{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.lp-123 ol,.lp-ol{margin:6px 0 0;padding-left:22px;display:flex;flex-direction:column;gap:4px}
@media (max-width:420px){.lp-123{grid-template-columns:1fr}.lp-row summary,.lp-row.plain{grid-template-columns:40% 1fr 84px;gap:8px}.lp-k{font-size:14px}.lp-p{font-size:11.5px}}
.lp-gen{display:flex;flex-direction:column;gap:10px;border:2px solid var(--accent)}
.lp-gen .chip-scroll{position:static;background:none}
.lp-opts{display:flex;flex-wrap:wrap;gap:12px 20px}
.lp-opts>div{display:flex;flex-direction:column;gap:4px}
.lp-gen .btn.primary{align-self:flex-start}
.lp-pill{background:var(--pitch);color:#fff}
.lp-goals{display:flex;flex-direction:column;gap:6px}
.lp-goals p{margin:0;font-size:14.5px;line-height:1.4}
.lp-tag{display:inline-block;font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:2px 8px;border-radius:999px;margin-right:8px;color:#fff;vertical-align:1px}
.lp-tag.f{background:var(--accent)}.lp-tag.a{background:#E07A3C}.lp-tag.d{background:var(--def)}
.lp-card{display:flex;flex-direction:column;gap:8px;border-left:6px solid var(--accent)}
.lp-more summary{cursor:pointer;font-weight:700;color:var(--accent);min-height:40px;display:flex;align-items:center}
.lp-chips{display:flex;flex-wrap:wrap;gap:6px}
.lp-chip{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:700;padding:4px 6px 4px 10px;border-radius:999px;color:#fff}
.lp-chip i{font-style:normal;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.9);color:#13201A;font-size:12px}
.lp-chip.off{background:var(--surface-2);color:var(--muted);padding-right:10px}
.lp-det p{margin:0}
.lp-bank{display:flex;flex-direction:column;gap:4px}
.lp-bank .chip-scroll{position:static;background:none}
.lp-bank-goal{margin:0;padding:8px 12px;border-radius:var(--r-sm);background:var(--accent-soft)}
.seg.lp-seg{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:16px}
.seg.lp-seg button{padding:0 2px;font-size:14px;border-radius:12px;white-space:normal;line-height:1.1;min-width:0}
@media (max-width:420px){.seg.lp-seg button{font-size:13px}}
`;
  document.head.appendChild(css);
})();

/* ---------- v23: mobilanpassning ---------- */
const __planTab23 = planTabHTML;
planTabHTML = function () {
  return __planTab23().replace(/(<div class="seg lp-seg">[\s\S]*?<\/div>)/, m => m.replace('>Träningspass</button>', '>Pass</button>').replace('>Säsongsplan</button>', '>Säsong</button>'));
};
const __bankBrowse23 = bankBrowseHTML;
bankBrowseHTML = function () {
  let h = __bankBrowse23();
  const a = h.indexOf('<div class="lp-bank">'); const b = h.indexOf('<div class="bank-jfa">');
  if (a < 0 || b < 0) return h;
  const lpEnd = h.indexOf('<div class="', a + 1) >= 0 ? (() => { let d = 0, i = a; const re = /<\/?div\b/g; re.lastIndex = a; let m; while ((m = re.exec(h))) { d += m[0] === '<div' ? 1 : -1; if (d === 0) return h.indexOf('>', m.index) + 1; } return -1; })() : -1;
  let d = 0, bEnd = -1; const re = /<\/?div\b/g; re.lastIndex = b; let m;
  while ((m = re.exec(h))) { d += m[0] === '<div' ? 1 : -1; if (d === 0) { bEnd = h.indexOf('>', m.index) + 1; break; } }
  if (lpEnd < 0 || bEnd < 0 || b < lpEnd) return h;
  const lp = h.slice(a, lpEnd), bj = h.slice(b, bEnd);
  const p = bankProf(); const f = ST.lpF;
  const sum = [p ? (p.sfOnly ? sfOf(p.sf)[1] : p.label) : 'Alla lag', f ? lpName(f) : ''].filter(Boolean).join(' · ');
  const open = ST.bankFiltOpen ? ' open' : '';
  const box = '<details class="bank-filt card"' + open + '><summary data-a="bankFilt"><span class="label">Filter</span><b>' + esc(sum) + '</b><span class="bf-chev" aria-hidden="true">▾</span></summary><div class="bf-in">' + lp + bj + '</div></details>';
  return h.slice(0, a) + box + h.slice(lpEnd, b) + h.slice(bEnd);
};
Object.assign(A, { bankFilt: () => { ST.bankFiltOpen = !ST.bankFiltOpen; persist(); } });
(function () {
  const css = document.createElement('style');
  css.textContent = `
.tile h3{overflow-wrap:anywhere;hyphens:auto;-webkit-hyphens:auto}
.lp-hero .btn{white-space:normal;text-align:center;line-height:1.2;padding:10px 18px;max-width:100%}
.lp-gen .btn{white-space:normal;max-width:100%}
.bank-filt{padding:0}
.bank-filt summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;min-height:52px;padding:8px 16px}
.bank-filt summary::-webkit-details-marker{display:none}
.bank-filt summary b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bf-chev{transition:transform .15s;color:var(--muted)}
.bank-filt[open] .bf-chev{transform:rotate(180deg)}
.bf-in{display:flex;flex-direction:column;gap:12px;padding:0 16px 14px}
.bf-in .bank-jfa{border:0;box-shadow:none;padding:0;margin:0}
@media (max-width:480px){
  h1{font-size:28px}
  .det-actions{grid-template-columns:1fr}
  .sess-name{font-size:24px}
  .blk-ctl{flex-wrap:wrap}
  .wrap{padding-inline:14px}
}
`;
  document.head.appendChild(css);
})();

/* v24: antal målvakter ska alltid vara en siffra (rättar gamla sparade värden) */
function fixGk() { if (typeof ST.gk !== 'number' || isNaN(ST.gk)) { const n = parseInt(ST.gk); ST.gk = !isNaN(n) ? n : (ST.spelform === '7v7' || ST.spelform === '5v5' || ST.spelform === '3v3' ? 1 : ST.spelform ? 2 : 1); try { persist(); } catch (e) { } } }
const __restore24 = restore;
restore = function () { const r = __restore24.apply(this, arguments); fixGk(); return r; };
const __render24 = render;
render = function () { fixGk(); return __render24.apply(this, arguments); };

/* Rätt spelform direkt från SvFF */
const __sfFitList19 = sfFitList;
sfFitList = function (b) { return b && b.sfx && b.sfx.length ? b.sfx.map(n => n + 'v' + n) : __sfFitList19(b); };
/* Förberedelse och fys i passbyggaren: bara uppvärmning */
const __blockFit19 = blockFit;
blockFit = function (b, kind) { if (b && catOf(b) === 'fys') return kind === 'warm' && b.type === 'Skadeförebyggande uppvärmning'; return __blockFit19(b, kind); };
/* Länk till SvFF i övningsvyn */
const __detHTML19 = detHTML;
detHTML = function (ex) {
  return __detHTML19(ex);   // länken till SvFF:s övningsbank visas inte (inga källor)
  const h = __detHTML19(ex); const b = ex && ex.fromBank ? bankById(ex.basedOn) : null; if (!b || !b.url) return h;
  const box = '<section class="det-sec svb-link"><h3>Hela övningen hos SvFF</h3><p>Anvisningar, progression, frågeexempel och SvFF:s egen bild finns i Övningsbanken.</p><a class="btn primary" href="' + esc(b.url) + '" target="_blank" rel="noopener">Öppna hos SvFF ↗</a></section>';
  const i = h.indexOf('<section class="det-sec">'); return i >= 0 ? h.slice(0, i) + box + h.slice(i) : h + box;
};
/* Land/källa i rullgardinen */
LANDS.splice(1, 0, ['svff', 'SvFF Övningsbanken']); LAND_NAME.svff = 'SvFF Övningsbanken';
const __landOf19 = landOf;
landOf = function (b) { return b && b.style === 'svb' ? 'svff' : __landOf19(b); };

/* ---------- v25: 360Player – Ditt innehåll (Sams egna), Delad (idéer från FC Sollentuna) och 360 Content (idéer från 360Player Coaching) ---------- */
SOURCES.p360own = { org: 'Ditt innehåll i 360Player (Sam Nouman)', title: 'Egna övningar i träningsbiblioteket', url: 'https://app.360player.com/organization/56603/development/56875/training-library/own' };
SOURCES.p360sh = { org: 'Inspirerat av delade övningar i 360Player (FC Sollentuna)', title: 'Egna övningar utifrån idéer', url: 'https://app.360player.com/organization/56603/development/56875/training-library/shared' };
SOURCES.p360lib = { org: 'Inspirerat av 360 Content (360Player Coaching)', title: 'Egna övningar utifrån idéer', url: 'https://app.360player.com/organization/56603/development/56875/training-library/library' };
const _Q0 = o => Object.assign({ style: 'mine', src: 'p360own', phase: 'Anfall', stage: 'Speluppbyggnad', ages: '11+', level: 'B' }, o);
const _QS = o => Object.assign({ style: 'web', src: 'p360sh', phase: 'Anfall', stage: 'Speluppbyggnad', ages: '9+' }, o);
const _QL = o => Object.assign({ style: 'web', src: 'p360lib', phase: 'Anfall', stage: 'Speluppbyggnad', ages: '11+', level: 'B' }, o);
const AV20 = 'Komma till avslut och göra mål';

