/* ===== 1. Dela som bild ===== */
const IMG_W = 1080, IMG_PAD = 48;
const IMG_FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
function imgSafeName(s) { return ((s.name || 'pass').replace(/[^\wåäöÅÄÖ \-]+/g, '').trim().slice(0, 60) || 'pass') + ' ' + (s.date || ''); }
function svgForImg(ex, w) {
  let s = thumbSVG(ex).replace(/var\(--pitch\)/g, '#1F6143').replace(/var\(--pitch-2\)/g, '#22694A').replace(/var\(--bib-a\)/g, '#EA580C').replace(/var\(--bib-b\)/g, '#1D4ED8').replace(/var\(--cone\)/g, '#F2B705');
  const cs = getComputedStyle(document.documentElement);
  s = s.replace(/var\((--[\w-]+)\)/g, (m, n) => (cs.getPropertyValue(n) || '').trim() || '#ffffff');
  const h = Math.round(w * BH / BW);
  return s.replace(/^<svg class="thumb"/, '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"');
}
function loadSvgImg(svg) {
  return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
}
function wrapLines(ctx, text, maxW) {
  const out = []; String(text || '').split('\n').forEach(par => {
    let line = ''; par.split(/\s+/).filter(Boolean).forEach(w => { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; });
    if (line) out.push(line);
  });
  return out;
}
async function sessPNG(s) {
  const IW = 400, IH = Math.round(IW * BH / BW), TX = IMG_PAD + IW + 32, TW = IMG_W - TX - IMG_PAD;
  const imgs = await Promise.all(s.blocks.map(b => loadSvgImg(svgForImg(b.ex, IW * 2))));
  const kit = sessKit(s);
  const kitTxt = [kit.a && kit.a + ' västar lag 1', kit.b && kit.b + ' västar lag 2', kit.j && kit.j + ' jokervästar', kit.cones && kit.cones + ' koner', kit.goals && kit.goals + ' mål', kit.balls && kit.balls + ' bollar'].filter(Boolean).join(' · ');
  const meta = [fmtDate(s.date), sessTotal(s) + ' min', (s.players || ST.n) + ' spelare', sfOf(lagSf()) ? sfOf(lagSf())[1] : ''].filter(Boolean).join(' · ');
  const c = document.createElement('canvas'); const x = c.getContext('2d');
  // Mät höjder
  x.font = '800 50px ' + IMG_FONT; const titleL = wrapLines(x, s.name || 'Träningspass', IMG_W - IMG_PAD * 2);
  x.font = '500 28px ' + IMG_FONT; const focusL = s.focus ? wrapLines(x, s.focus, IMG_W - IMG_PAD * 2) : [];
  const kitL = kitTxt ? wrapLines(x, 'Material: ' + kitTxt, IMG_W - IMG_PAD * 2) : [];
  const headH = IMG_PAD + titleL.length * 58 + 44 + focusL.length * 36 + 24;
  let t = 0;
  const rows = s.blocks.map((b, i) => {
    const st = t; t += Number(b.min) || 0;
    x.font = '800 34px ' + IMG_FONT; const nameL = wrapLines(x, b.ex.name, TW);
    x.font = '400 26px ' + IMG_FONT; const pts = (b.ex.coachingPoints || []).slice(0, 3).map(p => wrapLines(x, p, TW - 26));
    const textH = 34 + nameL.length * 42 + 12 + pts.reduce((a, p) => a + p.length * 34 + 6, 0);
    return { b, i, st, en: t, nameL, pts, h: Math.max(IH, textH) + 40 };
  });
  const bodyH = rows.reduce((a, r) => a + r.h, 0);
  const footH = (kitL.length ? kitL.length * 36 + 24 : 0) + (s.coach ? 80 : 0) + 72;
  c.width = IMG_W; c.height = headH + 24 + bodyH + footH;
  // Bakgrund och rubrik
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = '#1F6143'; x.fillRect(0, 0, c.width, headH);
  x.fillStyle = '#ffffff'; x.textBaseline = 'top';
  let y = IMG_PAD; x.font = '800 50px ' + IMG_FONT; titleL.forEach(l => { x.fillText(l, IMG_PAD, y); y += 58; });
  x.font = '600 28px ' + IMG_FONT; x.fillStyle = '#CFE8DA'; x.fillText(meta, IMG_PAD, y + 4); y += 44;
  x.font = '500 28px ' + IMG_FONT; x.fillStyle = '#ffffff'; focusL.forEach(l => { x.fillText(l, IMG_PAD, y); y += 36; });
  y = headH + 24;
  // Block
  rows.forEach((r, k) => {
    const im = imgs[r.i];
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(IMG_PAD, y, IW, IH, 18); else x.rect(IMG_PAD, y, IW, IH); x.clip();
    if (im) x.drawImage(im, IMG_PAD, y, IW, IH); else { x.fillStyle = '#1F6143'; x.fillRect(IMG_PAD, y, IW, IH); }
    x.restore();
    let ty = y; x.font = '700 24px ' + IMG_FONT; x.fillStyle = '#EA580C';
    x.fillText((r.i + 1) + '. ' + kindName(r.b.kind).toUpperCase() + ' · ' + r.b.min + ' MIN  (' + r.st + '–' + r.en + ')', TX, ty); ty += 34;
    x.font = '800 34px ' + IMG_FONT; x.fillStyle = '#111111'; r.nameL.forEach(l => { x.fillText(l, TX, ty); ty += 42; }); ty += 12;
    x.font = '400 26px ' + IMG_FONT; x.fillStyle = '#333333';
    r.pts.forEach(p => { x.fillStyle = '#1F6143'; x.fillText('•', TX, ty); x.fillStyle = '#333333'; p.forEach(l => { x.fillText(l, TX + 26, ty); ty += 34; }); ty += 6; });
    y += r.h;
    if (k < rows.length - 1) { x.fillStyle = '#E5E7EB'; x.fillRect(IMG_PAD, y - 20, IMG_W - IMG_PAD * 2, 2); }
  });
  // Fot
  x.font = '500 26px ' + IMG_FONT; x.fillStyle = '#333333'; kitL.forEach(l => { x.fillText(l, IMG_PAD, y); y += 36; }); if (kitL.length) y += 24;
  if (s.coach) { x.font = '700 28px ' + IMG_FONT; x.fillStyle = '#1F6143'; const cl = wrapLines(x, 'Coacha idag: ' + s.coach, IMG_W - IMG_PAD * 2).slice(0, 2); cl.forEach(l => { x.fillText(l, IMG_PAD, y); y += 36; }); y += 8; }
  x.font = '600 22px ' + IMG_FONT; x.fillStyle = '#9CA3AF'; x.fillText('Övningsfabriken', IMG_PAD, c.height - 48);
  return await new Promise(res => { try { c.toBlob(b => res(b), 'image/png'); } catch (e) { res(null); } });
}
let SHARE_IMG = null;
async function buildSharePreview(s) {
  const box = $('#share-prev'); if (!box) return;
  try {
    const blob = await sessPNG(s); if (!blob) throw 0;
    if (SHARE_IMG && SHARE_IMG.url) URL.revokeObjectURL(SHARE_IMG.url);
    SHARE_IMG = { id: s.id, blob, url: URL.createObjectURL(blob) };
    const b2 = $('#share-prev'); if (b2) b2.innerHTML = '<img src="' + SHARE_IMG.url + '" alt="Förhandsvisning av passet som bild">';
    const btn = $('[data-a="shareImg"]'); if (btn) btn.disabled = false;
  } catch (e) { const b2 = $('#share-prev'); if (b2) b2.innerHTML = '<p class="small muted">Bilden kunde inte skapas här. Använd text eller fil nedan.</p>'; }
}
async function shareImg(s) {
  if (!SHARE_IMG || SHARE_IMG.id !== s.id) { toast('Skapar bilden …'); await buildSharePreview(s); }
  if (!SHARE_IMG || !SHARE_IMG.blob) { toast('Kunde inte skapa bilden här'); return; }
  const fn = imgSafeName(s) + '.png';
  try {
    const file = new File([SHARE_IMG.blob], fn, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: s.name }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  try { const r = await saveFileOnDevice(fn, SHARE_IMG.blob, 'image/png'); if (r === 'saved') toast('Bilden är sparad – skicka den i WhatsApp eller SMS'); }
  catch (e) { toast('Kunde inte spara bilden här'); }
}
const __shareHTML13 = shareHTML;
shareHTML = function (s) {
  const top = '<div class="share-img"><div id="share-prev" class="share-prev"><p class="small muted">Skapar bilden …</p></div>' +
    '<button type="button" class="btn primary share-img-b" data-a="shareImg" disabled>Skicka som bild</button>' +
    '<p class="tiny muted">Hela passet med skisser, tider och coachpunkter i en bild. Perfekt för WhatsApp till ledarna.</p></div>';
  return __shareHTML13(s).replace(/<p class="small muted">Skicka passet som text[^<]*<\/p>/, top + '<p class="small muted">Eller skicka passet som text, eller spara det som en fil med skisserna som går att öppna utan uppkoppling.</p>');
};
/* ===== 2. Lagets betyg i banken ===== */
let __rtCache = null, __rtAt = 0;
function teamRatings() {
  const now = Date.now(); if (__rtCache && now - __rtAt < 400) return __rtCache;
  const m = {};
  sessList().filter(s => s.refl && s.refl.done).forEach(s => s.blocks.forEach(b => {
    const it = (s.refl.items || {})[b.id]; if (!it || !it.r) return;
    const k = b.ex.basedOn || b.ex.id; if (!k) return;
    const o = m[k] || (m[k] = { sum: 0, n: 0, up: 0, down: 0, last: '' });
    o.sum += rateNum(it.r); o.n++; if (it.r === 'up') o.up++; if (it.r === 'down') o.down++; if ((s.date || '') > o.last) o.last = s.date || '';
  }));
  Object.values(m).forEach(o => { o.avg = o.sum / o.n; o.score = (o.sum + 1) / (o.n + 2); });
  __rtCache = m; __rtAt = now; return m;
}
const rtOf = id => teamRatings()[id] || null;
function rtBadge(o) {
  if (!o) return '';
  const ic = o.avg >= 0.75 ? '👍' : o.avg >= 0.4 ? '👌' : '👎';
  return '<span class="tile-rt" title="Ert lags betyg: ' + o.up + ' bra av ' + o.n + '">' + ic + ' <b class="num">' + (o.up || o.n) + '</b></span>';
}
const __exTile13 = exTile;
exTile = function (ex, why) {
  const h = __exTile13(ex, why); const o = rtOf(ex.basedOn || ex.id);
  return o ? h.replace('<div class="tile-img">', '<div class="tile-img">' + rtBadge(o)) : h;
};
const __bankBrowse13 = bankBrowseHTML;
bankBrowseHTML = function () {
  const R = teamRatings(); const has = Object.keys(R).some(k => bankById(k));
  const sort = has && ST.bankSort === 'rate' ? 'rate' : 'std';
  let h;
  if (sort === 'rate') {
    const orig = BANK.slice(); const sc = b => R[b.id] ? R[b.id].score : -1;
    BANK.sort((a, b) => sc(b) - sc(a) || orig.indexOf(a) - orig.indexOf(b));
    try { h = __bankBrowse13(); } finally { BANK.splice(0, BANK.length, ...orig); }
  } else h = __bankBrowse13();
  if (!has) return h;
  const seg = '<div class="seg seg-sm rt-seg" role="group" aria-label="Ordning i banken"><button type="button" data-a="bankSort" data-k="std" class="' + (sort === 'std' ? 'on' : '') + '">Standard</button><button type="button" data-a="bankSort" data-k="rate" class="' + (sort === 'rate' ? 'on' : '') + '">Bäst betyg</button></div>';
  h = h.replace('<label class="src-sel">', seg + '<label class="src-sel">');
  const favs = BANK.filter(b => R[b.id] && R[b.id].up >= 1 && R[b.id].avg >= 0.75).sort((a, b) => R[b.id].score - R[a.id].score || R[b.id].n - R[a.id].n);
  if (favs.length) {
    const sec = '<section class="sec rt-sec"><div class="sec-head"><span class="sec-bar"></span><div class="grow"><h2>Ert lags favoriter <span class="cnt num">' + favs.length + '</span></h2><p class="small muted">Övningar du gett 👍 när du reflekterat efter träning. Ju fler bra betyg, desto högre upp.</p></div></div>' + tilesOf(favs.slice(0, 8).map(b => bankCard(b))) + '</section>';
    const i = h.indexOf('<section class="sec'); h = i >= 0 ? h.slice(0, i) + sec + h.slice(i) : h + sec;
  }
  return h;
};
Object.assign(A, {
  shareSess: () => { const s = curSess(); if (!s) return; $('#m2-root').innerHTML = shareHTML(s); setTimeout(() => buildSharePreview(s), 30); },
  shareImg: () => { const s = curSess(); if (s) shareImg(s); },
  bankSort: el => { ST.bankSort = el.dataset.k; persist(); render(); },
});

/* ---------- v19: Järfälla Football Academy – lag och spelarutbildningsplan (SUP 2025) ---------- */
SOURCES.jfa_sup = { org: 'Järfälla Football Academy', title: 'Spelarutbildningsplan (SUP) 2025', url: 'https://irp.cdn-website.com/1dba161b/files/uploaded/JFA+Spelarutbildningsplan+2025.pdf' };
const CLUB_IDEA = {
  anfall: 'Spelbarhet i alla spelytor (sprid ut er). Rulla ut bollen från målvakten och spela er ur situationer längs marken. Använd speldjup framåt och bakåt – börja om när det inte finns något framåt. Utnyttja numerära överlägen och rörelse utan boll. Inga långa slag utan tanke.',
  forsvar: 'Pressa bollhållaren, och hela laget följer med och täcker. Stå högt när motståndarnas målvakt har bollen. Förhindra passningsalternativ och spel bakom och framför backlinjen. Samla laget i lagdelar och styr motståndaren mot en kant (överbelastning i pressen).',
  omst: 'Kontring: snabbt avslut och aggressivt uppåt i planen för numerärt överläge. Återerövring: vinn tillbaka bollen direkt som lag, med understöd och press.'
};
const SUP = {
  '7v7': {
    age: '10–12 år', per: 3, dur: '75–90', durDef: 75, level: 'Grund', forms: '2-3-1 och 1-2-1-2', days: [1, 3, 5], n: 12, gk: 1,
    style: 'Fokus på 1 mot 1 och färdighetsövningar. Våga misslyckas och bryta mönster.',
    team: 'Spelbarhet, spelbredd, speldjup, spelavstånd, positionering, spelvändning, väggspel, djupledsspel, upp- och nedflyttning, försvarssida, understöd och täckning.',
    skills: 'Driva, skjuta, ta emot, väggspel, vända, passa, utmana, bryta, markera, nicka, pressa, tackla.',
    gk: 'Rulla, kasta, fånga, kasta sig, palming och bryta djupledspassning.',
    phys: 'Koordination, parövningar och egen kroppsvikt.',
    mental: 'Reflektera över vad man lärt sig, fortsätt vara spelbar efter motgång, beröm medspelare.',
    princ: 'Pressa högt och aggressivt oavsett motstånd. Vid kontring: aggressivt uppåt för numerärt överläge. Rulla ut bollen – inga långa bollar ännu.',
    match: 'Max 1,5 matcher per spelare och vecka. Alla spelar minst halva speltiden och turas om att starta.',
    prefer: ['Duell (1 mot 1, 2 mot 2)', 'Teknik och samarbete', 'Rondo', 'Passningsövning', 'Överlägsenhet (t.ex. 3 mot 2)', 'Smålagsspel'],
  },
  '9v9': {
    age: '13–15 år', per: 3.5, dur: '75–90', durDef: 90, level: 'Fördjupning', forms: '4-3-1 i försvar och 2-4-2 i anfall', days: [1, 3, 5], n: 16, gk: 2,
    style: 'Matchlika övningar med tyngdpunkt på spelövningar.',
    team: 'Spelförståelse utifrån de fyra S:en (spelbarhet, spelbredd, speldjup, spelavstånd). Rörelse utan boll, överlappning, centrering, överflyttning och avledande rörelser.',
    skills: 'Driva, skjuta, ta emot, nicka, dribbla, vända, passa, utmana, bryta, markera, pressa, tackla, blockera.',
    gk: 'Rulla, utspark, kasta, fånga, kasta sig, boxa, palming, bryta djupledspassning och upphopp.',
    phys: 'Koordination, parövningar och löpningar med hastighets- och riktningsförändringar.',
    mental: 'Sätt mål inför träning och match och utvärdera dem. Gå in i nästa nickduell även efter en förlorad. Positiva gester mot lagkamrater.',
    princ: 'Rulla ut bollen men introducera det längre alternativet med en tydlig tanke. Kompakt försvar, styr motståndaren till ena sidan och överbelasta i pressen. Utan retreatlinje krävs mer rörelse.',
    match: 'Max 1,5 matcher per vecka i snitt. Alla spelar minst halva speltiden och turas om att starta.',
    prefer: ['Spelövning med riktning', 'Smålagsspel', 'Positionsspel', 'Överlägsenhet (t.ex. 3 mot 2)', 'Avslutsövning', 'Rondo'],
  },
  '11v11': {
    age: '16–19 år', per: 4.5, dur: '75–90', durDef: 90, level: 'Fördjupning', forms: '3-5-2, 3-4-3 eller 4-3-3', days: [1, 2, 4, 5], n: 18, gk: 2,
    style: 'Matchlikt och positionsanpassat, med stort fokus på spelövningar. Den taktiska fotbollen tar form.',
    team: 'Förstå begreppen korridorer och spelytor. Speluppbyggnad genom de fem korridorerna med tydliga lösningar och rörelsemönster. Försvar: samla laget i lagdelar och i de tre korridorerna närmast bollen.',
    skills: 'Driva, skjuta, ta emot, nicka, dribbla, vända, passa, utmana, bryta, markera, pressa, tackla, blockera.',
    gk: 'Rulla, utspark, kasta, fånga, kasta sig, boxa, palming, bryta djupledspassning och upphopp.',
    phys: 'Koordination, parövningar med motståndsband och fria vikter, löpningar med accelerationer och inbromsningar.',
    mental: 'Planera och prioritera mellan fotboll, skola och fritid. Håll fast vid lagets arbetssätt i motgång. Diskutera lösningar med varandra på planen.',
    princ: 'Spelbarhet i alla ytor, rulla ut bollen och introducera det längre alternativet med tanke. Pressa med täckning, förhindra spel framför och bakom backlinjen, överbelastning i pressen.',
    match: 'Max 1,5 matcher per vecka i snitt. Alla spelare erbjuds matchspel.',
    prefer: ['Matchlikt spel', 'Spelövning med riktning', 'Positionsspel', 'Smålagsspel', 'Överlägsenhet (t.ex. 3 mot 2)'],
  },
};
const JFA_NAME = 'Järfälla FA';
const JFA_TEAMS = [
  ['f2012', 'U14 – F2012', 'Flickor', 2012, 14, '11v11', ''],
  ['f2013', 'U13 – F2013', 'Flickor', 2013, 13, '11v11', ''],
  ['f2014', 'U12 – F2014', 'Flickor', 2014, 12, '11v11', ''],
  ['p2011', 'U15 – P2011', 'Pojkar', 2011, 15, '11v11', 'u15_-_p2011'],
  ['p2012', 'U14 – P2012', 'Pojkar', 2012, 14, '11v11', 'u14-p2012'],
  ['p2013a', 'U13 – P2013A', 'Pojkar', 2013, 13, '11v11', 'u13a-p2013a'],
  ['p2013u', 'U13 – P2013U', 'Pojkar', 2013, 13, '11v11', 'u13---p2013u-88743'],
  ['p2014a', 'U12 – P2014A', 'Pojkar', 2014, 12, '9v9', 'u12_-_p2014'],
  ['p2014u', 'U12 – P2014U', 'Pojkar', 2014, 12, '9v9', ''],
  ['p2015a', 'U11 – P2015A', 'Pojkar', 2015, 11, '9v9', ''],
  ['p2015u', 'U11 – P2015U', 'Pojkar', 2015, 11, '9v9', 'p2015u'],
  ['p2016u1', 'U10 – P2016U1', 'Pojkar', 2016, 10, '7v7', 'u10_-_p2016'],
  ['p2016u2', 'U10 – P2016U2', 'Pojkar', 2016, 10, '7v7', ''],
  ['p2017u1', 'U9 – P2017U1', 'Pojkar', 2017, 9, '7v7', ''],
  ['p2017u2', 'U9 – P2017U2', 'Pojkar', 2017, 9, '7v7', ''],
  ['p2018u1', 'U8 – P2018U1', 'Pojkar', 2018, 8, '7v7', ''],
  ['p2018u2', 'U8 – P2018U2', 'Pojkar', 2018, 8, '7v7', ''],
  ['p2018u3', 'U8 – P2018U3', 'Pojkar', 2018, 8, '7v7', ''],
  ['p2019', 'U7 – P2019', 'Pojkar', 2019, 7, '7v7', ''],
].map(([id, name, g, y, u, sf, slug]) => ({ id, name, g, y, u, sf, club: JFA_NAME, url: slug ? 'https://www.jarfallafa.se/groups/' + slug : 'https://www.jarfallafa.se' }));
/* Lag som bytt id när JFA:s laglista uppdaterades (dec 2026) – tränare som valt det gamla laget flyttas till det nya */
const JFA_ALIAS = { p2014: 'p2014a', p2015f: 'p2015a', p2016: 'p2016u1' };
const STOCKHOLM_TEAMS = (globalThis.OF_STOCKHOLM_P2009 || []).map(t => ({
  ...t, g: 'Pojkar', y: 2009, u: Math.max(16, new Date().getFullYear() - 2009), sf: '11v11',
}));
const IMPORTED_TEAMS = (globalThis.OF_SIGN_IN?.teams || []).filter(t => t.group).map(t => {
  const u = t.y ? Math.max(6, new Date().getFullYear() - t.y) : 20;
  const sf = u <= 7 ? '3v3' : u <= 9 ? '5v5' : u <= 12 ? '7v7' : u <= 14 ? '9v9' : '11v11';
  return { ...t, u, sf, url: 'https://www.svenskalag.se/bollstanassk-fotboll/lag' };
});
const importedIds = new Set(IMPORTED_TEAMS.map(t => t.id));
const CLUB_TEAMS = [...JFA_TEAMS, ...STOCKHOLM_TEAMS.filter(t => !importedIds.has(t.id)), ...IMPORTED_TEAMS];
const workspaceVisibleTeams = () => {
  const signedIn = CLUB_TEAMS.find(t => t.id === SIGNED_IN_TEAM);
  /* G7: inloggad klubb ser bara sina egna lag */
  const pc = window.OF_PROFILE?.club; const myClub = pc && (pc.catalog || pc.name);
  /* Tränare ser bara sina egna lag; ansvariga och admin ser klubbens alla lag */
  const acc = (window.OF_ACCESS?.clubs || []).find(c => c.id === pc?.id); const mine = acc && acc.role !== 'owner' && !window.OF_ACCESS?.admin && Array.isArray(acc.teams) && acc.teams.length ? acc.teams.map(id => JFA_ALIAS[id] || id) : null;
  if (!signedIn) return SIGNED_IN_TEAM ? [] : myClub ? CLUB_TEAMS.filter(t => t.club === myClub && (!mine || mine.includes(t.id))) : CLUB_TEAMS;
  return HAS_CLUB_LICENSE ? CLUB_TEAMS.filter(t => t.club === signedIn.club) : [signedIn];
};
const CLUB_NAMES = [...new Set(CLUB_TEAMS.map(t => t.club))].sort((a, b) => a.localeCompare(b, 'sv'));
const clubTeam = () => CLUB_TEAMS.find(t => t.id === ST.team) || null;
/* G4: inloggad klubb (eller valt lags klubb). JFA:s läroplan, SUP och logga visas bara för JFA. */
const ofClubName = () => { const c = window.OF_PROFILE?.club; return (c && (c.catalog || c.name)) || clubTeam()?.club || ''; };
const ofIsJfa = () => { const c = ofClubName(); return ['Järfälla FA', 'Järfälla Football Academy', 'Järfälla FF Akademi', 'Järfälla FF Academy', 'Järfälla FF'].includes(c); };
const YOUNG_TEAM_DEFAULTS = {
  '3v3': { level: 'Grund', n: 8, gk: 0, durDef: 45, days: [2], prefer: ['Lek', 'Smålagsspel'] },
  '5v5': { level: 'Grund', n: 10, gk: 1, durDef: 60, days: [2, 4], prefer: ['Teknik och samarbete', 'Smålagsspel'] },
};
const supOf = t => t ? SUP[t.sf] || YOUNG_TEAM_DEFAULTS[t.sf] : null;
const ageGroupOf = t => t.u <= 9 ? '6–9 år' : t.u <= 12 ? '10–12 år' : t.u <= 15 ? '13–15 år' : t.u <= 19 ? '16–19 år' : 'Senior';
function teamText() {
  const t = clubTeam(); if (!t) return '';
  if (t.club !== JFA_NAME) {
    return '\n\nLAGET: ' + t.name + (t.y && t.g ? ', ' + t.g.toLowerCase() + ' födda ' + t.y : '')
      + '. Spelform ' + sfOf(t.sf)[1] + '. Anpassa övningarna efter ålder och spelform.';
  }
  const s = supOf(t);
  return '\n\nLAGET: ' + t.name + ' (' + t.g.toLowerCase() + ' födda ' + t.y + ') i Järfälla Football Academy, en elitförberedande förening. Spelform ' + sfOf(t.sf)[1] + ', uppställning ' + s.forms + '.' +
    '\nKLUBBENS SPELARUTBILDNINGSPLAN för åldern: ' + s.per + ' träningar per vecka à ' + s.dur + ' min. ' + s.style +
    '\nLagets fokus: ' + s.team + '\nSpelarens färdigheter: ' + s.skills + '\nMålvakt: ' + s.gk + '\nFysik: ' + s.phys + '\nMentalt: ' + s.mental + '\nPrinciper för åldern: ' + s.princ +
    '\nKLUBBENS SPELIDÉ – Anfall: ' + CLUB_IDEA.anfall + ' Försvar: ' + CLUB_IDEA.forsvar + ' Omställning: ' + CLUB_IDEA.omst +
    '\nVälj och anpassa övningarna efter detta: rätt ytor och antal för ' + sfOf(t.sf)[1] + ', övningstyper som planen förordar för åldern och coachpunkter med klubbens ord.';
}
const __ideaText14 = ideaText;
ideaText = function () { return __ideaText14() + teamText(); };
var teamScore; /* äldre version borttagen, den aktuella definieras längre ner */
const teamOk = b => !clubTeam() || teamScore(b) > -3.5;
const __pickBy14 = pickBy;
pickBy = function (filter, n, avoid, prefer) {
  if (!clubTeam()) return __pickBy14(filter, n, avoid, prefer);
  let c = BANK.filter(b => filter(b) && !avoid.includes(b.id) && teamOk(b));
  if (!c.length) return __pickBy14(filter, n, avoid, prefer);
  const fit = c.filter(b => FITS(b, n)); if (fit.length) c = fit;
  if (prefer) { const p = c.filter(prefer); if (p.length) c = p; }
  c.sort((a, b) => teamScore(b) - teamScore(a) + (Math.random() - .5) * 1.5);
  return c[Math.floor(Math.random() * Math.min(c.length, 4))];
};
const __pickStage14 = pickStage;
pickStage = function (stage, kind, n, used) {
  if (!clubTeam()) return __pickStage14(stage, kind, n, used);
  let c = BANK.filter(b => b.stage === stage && blockFit(b, kind) && !used.includes(b.id) && catOf(b) !== 'fast' && teamOk(b));
  if (!c.length) return __pickStage14(stage, kind, n, used);
  const f = c.filter(b => FITS(b, n)); if (f.length) c = f;
  c.sort((a, b) => teamScore(b) - teamScore(a) + (Math.random() - .5));
  return c[0] || null;
};
/* AI-listan: skicka bara övningar som passar åldern */
const __bankFit14 = bankFit;
bankFit = function (b, n, age) { return __bankFit14(b, n, age) + (clubTeam() ? teamScore(b) : 0); };
/* Välj lag */
function applyTeam(t) {
  const s = supOf(t);
  ST.team = t.id; ST.spelform = t.sf; ST.age = ageGroupOf(t); ST.level = s.level; ST.n = s.n; ST.gk = typeof s.gk === 'number' ? s.gk : (t.sf === '7v7' ? 1 : 2); ST.passDur = s.durDef;
  ST.trainDays = s.days.slice();
}
function teamCardHTML(t) {
  if (t.group) {
    return '<div class="team-card"><div class="team-top"><div><b>' + esc(t.name) + '</b><small>'
      + esc(t.group + ' · ' + sfOf(t.sf)[1]) + '</small></div>'
      + '<a class="small" href="' + esc(t.url) + '" target="_blank" rel="noopener">Klubbens laglista ↗</a></div></div>';
  }
  if (t.series) {
    return '<div class="team-card"><div class="team-top"><div><b>' + esc(t.name) + '</b><small>'
      + esc([t.series, '2026', sfOf(t.sf)[1], t.status].filter(Boolean).join(' · ')) + '</small></div>'
      + '<a class="small" href="' + esc(t.url) + '" target="_blank" rel="noopener">Visa tabell hos SvFF ↗</a></div></div>';
  }
  const s = supOf(t);
  return '<div class="team-card"><div class="team-top"><div><b>' + esc(t.name) + '</b><small>' + esc(t.g) + ' födda ' + t.y + ' · ' + esc(sfOf(t.sf)[1]) + ' · ' + esc(s.forms) + '</small></div><a class="small" href="' + esc(t.url) + '" target="_blank" rel="noopener">Lagsida ↗</a></div>' +
    '<div class="team-facts"><span><b class="num">' + String(s.per).replace('.5', '–' + Math.ceil(s.per)) + '</b> pass/vecka</span><span><b class="num">' + s.dur + '</b> min</span><span><b class="num">' + ST.n + '</b> spelare</span></div>' +
    (t.club !== JFA_NAME ? '</div>' : '<p class="small">' + esc(s.style) + '</p>' +
    '<details class="team-more"><summary>Klubbens plan för ' + esc(s.age.replace('16–19', '14–19')) + '</summary><dl>' +
    [['Lagets fokus', s.team], ['Spelarens färdigheter', s.skills], ['Målvakt', s.gk], ['Fysik', s.phys], ['Mentalt', s.mental], ['Principer', s.princ], ['Match', s.match]].map(([k, v]) => '<dt>' + k + '</dt><dd>' + esc(v) + '</dd>').join('') +
    '<dt>Klubbens spelidé</dt><dd><b>Anfall:</b> ' + esc(CLUB_IDEA.anfall) + '<br><b>Försvar:</b> ' + esc(CLUB_IDEA.forsvar) + '<br><b>Omställning:</b> ' + esc(CLUB_IDEA.omst) + '</dd></dl>' +
    '<p class="tiny muted">Från <a href="' + esc(SOURCES.jfa_sup.url) + '" target="_blank" rel="noopener">JFA:s spelarutbildningsplan 2025</a>. Passen och övningarna anpassas efter detta.</p></details></div>');
}
function teamPickHTML() {
  const t = clubTeam();
  if (SIGNED_IN_TEAM) return t ? teamCardHTML(t) : '';
  const club = ofClubName() || t?.club; const teams = club ? CLUB_TEAMS.filter(option => option.club === club) : [];
  if (!teams.length) return t ? teamCardHTML(t) : '';
  return '<div class="team-pick"><span class="label">Lag i ' + esc(club) + '</span><div class="chip-scroll" role="group" aria-label="Välj lag">' +
    teams.map(x => '<button type="button" class="chip' + (ST.team === x.id ? ' on' : '') + '" data-a="pickTeam" data-k="' + x.id + '" aria-pressed="' + (ST.team === x.id) + '">' + esc(x.name.replace(' – ', ' ')) + '<span class="cnt">' + esc(sfOf(x.sf)[1]) + '</span></button>').join('') +
    (t ? '<button type="button" class="chip ghost" data-a="pickTeam" data-k="">Inget lag</button>' : '') + '</div>' + (t ? teamCardHTML(t) : '<p class="tiny muted">Välj ett lag så anpassas spelform, ålder, passlängd och övningsval efter laget.</p>') + '</div>';
}
const __startHero14 = startHeroHTML;
startHeroHTML = function () { const h = __startHero14(); const i = h.indexOf('<div class="sf">'); return i >= 0 ? h.slice(0, i) + teamPickHTML() + h.slice(i) : h + teamPickHTML(); };
/* Banken: "Passar laget" */
const __bankBrowse14 = bankBrowseHTML;
var bankBrowseHTML; /* äldre version borttagen, den aktuella definieras längre ner */
Object.assign(A, {
  pickTeam: el => { if (SIGNED_IN_TEAM) return; const k = el.dataset.k; if (!k || ST.team === k) { ST.team = ''; persist(); render(); return; } const t = CLUB_TEAMS.find(x => x.id === k); if (!t) return; applyTeam(t); persist(); render(); setTimeout(() => { const c = document.querySelector('.team-pick .chip.on'); if (c) c.scrollIntoView({ inline: 'center', block: 'nearest' }); }, 30); toast(t.name + ': ' + sfOf(t.sf)[1] + ', ' + ST.passDur + ' min pass, ' + ST.n + ' spelare'); },
  bankTeam: () => { ST.bankTeam = ST.bankTeam === false; persist(); render(); },
});

/* ---------- v20: Banken – välj övningar efter JFA-lag, ålder och spelform ---------- */
const SF_PROF = {
  '3v3': { u: 7, sf: '3v3', prefer: ['Lek med boll', 'Lek och reaktion', 'Lek och stafett', 'Teknik och samarbete', 'Duell (1 mot 1, 2 mot 2)', 'Smålagsspel'] },
  '5v5': { u: 9, sf: '5v5', prefer: ['Lek med boll', 'Teknik och samarbete', 'Duell (1 mot 1, 2 mot 2)', 'Lek och reaktion', 'Smålagsspel', 'Rondo', 'Passningsövning'] },
  '7v7': { u: 11, sf: '7v7', prefer: SUP['7v7'].prefer },
  '9v9': { u: 13, sf: '9v9', prefer: SUP['9v9'].prefer },
  '11v11': { u: 16, sf: '11v11', prefer: SUP['11v11'].prefer },
};
const profOfTeam = t => t ? { u: t.u, sf: t.sf, prefer: supOf(t).prefer } : null;
function profScore(b, p) {
  if (!b || !p) return 0;
  const minAge = parseInt(b.ages) || 6; const c = catOf(b); const ty = b.type || ''; let sc = 0;
  if (minAge > p.u + 1) sc -= 10;
  const pi = p.prefer.indexOf(ty); if (pi >= 0) sc += 2 - pi * 0.25;
  if (p.sf === '3v3' || p.sf === '5v5') {
    if (b.level === 'A') sc -= 6; else if (b.level === 'B') sc -= 2;
    if (b.min > 12 || /Matchlikt/.test(ty)) sc -= 4;
    if (/Positionsspel/.test(ty)) sc -= 2;
  } else if (p.sf === '7v7') {
    if (b.level === 'A') sc -= 2; if (c === 'duel') sc += 1; if (b.min > 16) sc -= 2;
  } else if (p.sf === '9v9') {
    if (b.level === 'A') sc -= 0.5; if (minAge <= 6 && c === 'lek') sc -= 2;
  } else {
    if (b.level === 'A') sc += 1; if (b.level === 'C' && ['lek', 'pass'].includes(c)) sc -= 1;
    if (c === 'lek' || /^Lek/.test(ty)) sc -= 4;
  }
  /* Ålder: övningar gjorda för lagets ålder först, för små barn längre ner för äldre lag */
  const gap = p.u - minAge;
  if (gap >= 0 && gap <= 4) sc += 1.5; else if (gap >= 8 && p.u >= 13) sc -= 1.5;
  if (p.u <= 9 && b.level === 'C') sc += 1; if (p.u >= 14 && b.level === 'A') sc += 0.5;
  return sc;
}
const profOk = (b, p) => !p || profScore(b, p) > -3.5;
/* Det aktiva lagets profil (ålder och spelform), eller null om inget lag är valt */
function teamProfile() { const t = clubTeam(); return t ? Object.assign(profOfTeam(t), { label: t.name, team: t }) : null; }
teamScore = function (b) { return profScore(b, profOfTeam(clubTeam())); };
const SF_ORDER = ['3v3', '5v5', '7v7', '9v9', '11v11'];
function sfFitList(b) { return SF_ORDER.filter(k => profOk(b, SF_PROF[k])); }
function sfFitLabel(b) {
  const l = sfFitList(b); if (!l.length) return '';
  const nm = k => sfOf(k)[1];
  if (l.length === 1) return nm(l[0]);
  const contiguous = SF_ORDER.indexOf(l[l.length - 1]) - SF_ORDER.indexOf(l[0]) === l.length - 1;
  return contiguous ? nm(l[0]) + ' – ' + nm(l[l.length - 1]) : l.map(nm).join(', ');
}
/* Bankens urval */
function bankSel() {
  if (!ST.bankJ) ST.bankJ = { t: ST.team || '', sf: '' };
  return ST.bankJ;
}
function bankProf() {
  const s = bankSel();
  if (s.t) { const t = CLUB_TEAMS.find(x => x.id === s.t); if (t) return Object.assign(profOfTeam(t), { label: t.name.replace(' – ', ' '), team: t }); }
  if (s.sf && SF_PROF[s.sf]) return Object.assign({}, SF_PROF[s.sf], { label: 'Alla lag', sfOnly: true });
  return null;
}
function withBankFilter(fn) {
  const p = bankProf(); if (!p) return fn();
  const orig = BANK.slice(); const keep = orig.filter(b => profOk(b, p));
  keep.sort((a, b) => profScore(b, p) - profScore(a, p) || orig.indexOf(a) - orig.indexOf(b));
  BANK.splice(0, BANK.length, ...keep);
  try { return fn(); } finally { BANK.splice(0, BANK.length, ...orig); }
}
function bankJfaHTML() {
  const s = bankSel(); const p = bankProf();
  const cnt = pr => BANK.filter(b => profOk(b, pr)).length;
  const myTeams = CLUB_TEAMS.filter(t => t.club === ofClubName());
  let h = '<div class="bank-jfa">' + (myTeams.length ? '<div class="bj-row"><span class="label">' + (ofIsJfa() ? 'JFA-lag' : 'Lag') + '</span><div class="chip-scroll" role="group" aria-label="Välj lag">' +
    '<button type="button" class="chip' + (!s.t && !s.sf ? ' on' : '') + '" data-a="bankJ" data-t="" data-sf="">Alla</button>' +
    myTeams.map(t => '<button type="button" class="chip' + (s.t === t.id ? ' on' : '') + '" data-a="bankJ" data-t="' + t.id + '" aria-pressed="' + (s.t === t.id) + '">' + esc(t.name.replace(' – ', ' ')) + '<span class="cnt num">' + cnt(profOfTeam(t)) + '</span></button>').join('') + '</div></div>' : '') +
    '<div class="bj-row"><span class="label">Spelform och ålder</span><div class="chip-scroll" role="group" aria-label="Välj spelform">' +
    SF_ORDER.map(k => { const on = s.sf === k || (s.t && p && p.sf === k); return '<button type="button" class="chip' + (on ? ' on' : '') + (s.t && p && p.sf === k ? ' soft' : '') + '" data-a="bankJ" data-t="" data-sf="' + k + '" aria-pressed="' + (s.sf === k) + '">' + esc(sfOf(k)[1]) + '<span class="cnt">' + esc(sfOf(k)[2]) + '</span></button>'; }).join('') + '</div></div>';
  if (p) h += '<p class="bj-info"><b>' + esc(p.sfOnly ? sfOf(p.sf)[1] + ' (' + sfOf(p.sf)[2] + ')' : p.label + ' · ' + sfOf(p.sf)[1]) + '</b>' + ' · ' + cnt(p) + ' övningar som passar, de mest passande först.' + (p.team && ofIsJfa() ? ' ' + esc(SUP[p.sf].style) : '') + '</p>';
  return h + '</div>';
}
bankBrowseHTML = function () {
  const h = withBankFilter(() => __bankBrowse14());
  const i = h.indexOf('<div class="chip-scroll"'); const bar = bankJfaHTML();
  return i >= 0 ? h.slice(0, i) + bar + h.slice(i) : bar + h;
};
const __bankList15 = bankListHTML;
bankListHTML = function () {
  const q = (ST.bankQ || '').trim();
  if (q.length < 2) return __bankList15();
  return bankJfaHTML() + withBankFilter(() => __bankList15());
};
/* Visa spelform på varje övning */
const __exTile15 = exTile;
exTile = function (ex, why) {
  const h = __exTile15(ex, why); const b = ex.fromBank ? bankById(ex.basedOn) : null; if (!b) return h;
  const l = sfFitLabel(b); if (!l) return h;
  return h.replace('<p class="tile-meta">', '<p class="tile-sf"><span>' + esc(l) + '</span> · från ' + esc(b.ages) + '</p><p class="tile-meta">');
};
Object.assign(A, {
  bankJ: el => { const s = bankSel(); const t = el.dataset.t || '', sf = el.dataset.sf || '';
    if (t) { s.t = s.t === t ? '' : t; s.sf = ''; } else if (sf) { s.sf = s.sf === sf && !s.t ? '' : sf; s.t = ''; } else { s.t = ''; s.sf = ''; }
    persist(); render(); setTimeout(() => document.querySelectorAll('.bank-jfa .chip.on').forEach(c => c.scrollIntoView({ inline: 'center', block: 'nearest' })), 30); },
});
/* Väljer man lag på startsidan följer banken med */
const __pickTeam15 = A.pickTeam;
A.pickTeam = el => { __pickTeam15(el); const s = bankSel(); s.t = ST.team || ''; s.sf = ''; persist(); };

/* ---------- v21: JFA-loggan under Övningsfabriken ---------- */
const CLUB_LOGO = 'data:image/png;base64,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';
function addClubBar() {
  document.querySelectorAll('.club-bar').forEach(e => e.remove());
  document.querySelectorAll('header.top .brand').forEach(b => {
    const sub = b.querySelector('span span'); if (sub && sub.textContent !== 'Skapad av Sam Nouman') sub.textContent = 'Skapad av Sam Nouman';
    if (!b.dataset.a) { b.dataset.a = 'view'; b.dataset.v = 'today'; b.setAttribute('role', 'link'); b.setAttribute('tabindex', '0'); b.setAttribute('aria-label', 'Till Idag'); b.style.cursor = 'pointer'; b.onkeydown = e => { if (e.key === 'Enter') b.click(); }; }   // logotypen tar dig till Idag
  });
}
const __render21 = render;
render = function () { __render21.apply(this, arguments); try { addClubBar(); } catch (e) { } };

/* ---------- v23: länder i stället för "webben", PDF av övningar och anteckningsblock ---------- */
/* ===== 1. Inspiration från andra länder ===== */
const LANDS = [['se', 'Sverige'], ['en', 'England och Wales'], ['ie', 'Irland'], ['dk', 'Danmark'], ['no', 'Norge'], ['de', 'Tyskland'], ['es', 'Spanien'], ['it', 'Italien'], ['na', 'USA och Kanada'], ['br', 'Brasilien'], ['au', 'Australien'], ['af', 'Afrika och arabvärlden'], ['jp', 'Japan'], ['fifa', 'FIFA och UEFA'], ['intl', 'Internationellt'], ['mine', 'Mina övningar']];
const LAND_NAME = Object.fromEntries(LANDS);
const LAND_SRC = { fit57: 'se', fit79: 'se', osk: 'se', slab: 'se', sreg: 'se', fcai: 'se', fcag: 'se', xxl: 'se', jfa_sup: 'se', dbu13: 'dk', dbu15: 'dk', dbuo: 'dk', veo: 'dk', veo1: 'dk', veo2: 'dk', xxno: 'no', ifa: 'ie', wood: 'na', mck: 'na', ysa: 'na', ssd: 'na', smg: 'na', gh: 'na', sdad: 'na', sxp: 'na', sx_combo: 'na', ffa: 'au', pjr: 'br', usp: 'br', disc: 'af', giz: 'af', gizl: 'af', wld: 'af', jfa: 'jp', cult: 'es', ctla: 'es', once_esp: 'es', fbb: 'de', sbl: 'en', st_rondo: 'en', ssp_pass: 'en', icoach: 'en', eafc: 'fifa', cten: 'intl', ctsv: 'intl' };
function landOf(b) {
  if (!b) return 'intl';
  if (b.style === 'mine') return 'mine';
  if (b.style === 'sv' || b.style === 'of') return 'se';
  if (b.style === 'es' || b.style === 'de' || b.style === 'it') return b.style;
  const s = String(b.src || '');
  if (LAND_SRC[s]) return LAND_SRC[s];
  if (/^(fa_|scw|pdp|crosses|faw)/.test(s)) return 'en';
  if (/^(fifa|ua_|ub_)/.test(s)) return 'fifa';
  return 'intl';
}
const __exSource17 = exSource;
exSource = function (ex) {
  const b = ex && ex.fromBank ? bankById(ex.basedOn) : null;
  if (!b) return __exSource17(ex);
  const l = landOf(b); return l === 'mine' ? 'Din övning' : '';   // källor visas inte
};
STYLES.web.label = 'Inspiration från andra länder'; STYLES.web.short = 'Andra länder';
function landSelectHTML() {
  const cur = ST.bankLand || 'all'; const cnt = {}; BANK.forEach(b => { const l = landOf(b); cnt[l] = (cnt[l] || 0) + 1; });
  const opts = [['all', 'Alla länder', BANK.length]].concat(LANDS.filter(([k]) => cnt[k]).map(([k, l]) => [k, l, cnt[k]]));
  return '<label class="src-sel land-sel"><span class="land-q">Vill du ha inspiration från andra länder?</span><select aria-label="Inspiration från andra länder" data-change="bankLand">' + opts.map(([k, l, n]) => '<option value="' + k + '"' + (cur === k ? ' selected' : '') + '>' + esc(l) + ' (' + n + ')</option>').join('') + '</select></label>';
}
function withLand(fn) {
  ST.bankStyle = 'all';
  const l = ST.bankLand || 'all'; if (l === 'all') return fn();
  const orig = BANK.slice(); BANK.splice(0, BANK.length, ...orig.filter(b => landOf(b) === l));
  try { return fn(); } finally { BANK.splice(0, BANK.length, ...orig); }
}
const __bankBrowse17 = bankBrowseHTML;
bankBrowseHTML = function () {
  const h = withLand(() => __bankBrowse17());
  return h.replace(/<label class="src-sel">[\s\S]*?<\/select><\/label>/, '');   // ingen källväljare
};
const __bankList17 = bankListHTML;
bankListHTML = function () { const q = (ST.bankQ || '').trim(); return q.length < 2 ? __bankList17() : withLand(() => __bankList17()); };
document.addEventListener('change', e => { const k = e.target && e.target.dataset && e.target.dataset.change; if (k === 'bankLand') { ST.bankLand = e.target.value; persist(); render(); } });


/* ---------- Lagets uppgifter måste hänga ihop: namn, kategori, födelseår och ålder ---------- */
function lagVarningar(t) {
  if (!t || t.group || t.series) return [];
  const v = [], namn = String(t.name || '');
  if (!t.y) v.push('Födelseår saknas. Åldern ' + t.u + ' år är en uppskattning. Ange lagets födelseår.');
  if ((t.g === 'Pojkar' || t.g === 'Flickor') && Number(t.u) >= 18) v.push('Lagets kategori är ' + t.g + ' men åldern är ' + t.u + ' år. Kontrollera att kategori och ålder stämmer.');
  /* Namn med tvåsiffrigt tal (t.ex. JFA14) ska stämma med födelseåret eller åldern. ”U12” är en åldersbeteckning och kontrolleras inte */
  if (!/U\d/i.test(namn)) { const m = namn.match(/(?<!\d)(\d{2})(?!\d)/); if (m) { const n = Number(m[1]); const stammer = (t.y && n === t.y % 100) || n === Number(t.u); if (!stammer) v.push('Namnet anger ' + n + ' men lagets uppgifter säger ' + (t.y ? 'född ' + t.y : t.u + ' år') + '. Kontrollera.'); } }
  return v;
}
const __teamCardHTML10 = teamCardHTML;
teamCardHTML = function (t) {
  const h = __teamCardHTML10(t); const v = lagVarningar(t);
  return v.length ? h + '<div class="kl-varn" role="note">' + v.map(esc).join('<br>') + '</div>' : h;
};
