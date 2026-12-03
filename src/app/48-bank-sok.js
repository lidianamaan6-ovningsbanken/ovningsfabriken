/* ===== Sökningen i Övningsbanken =====
 * – Tål saknade svenska tecken: ”atererovring” hittar samma som ”återerövring”, ”knakontroll” hittar Knäkontroll.
 * – Titel och kategori väger tyngst. En övning vars namn innehåller sökordet hamnar alltid före övningar där
 *   ordet bara nämns i texten.
 * – Synonymerna (”kontra” → Kontring osv.) matchar bara början av ett ord, så ”knäkontroll” räknas inte som kontring.
 * – Bara övningar där sökordet faktiskt finns visas; synonymträffar utan ordet i texten fyller inte på listan. */
const sokFold = s => normQ(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
const SOK_SYN = SYN.map(([re, st]) => [new RegExp('(?:^|[^a-z0-9])(?:' + sokFold(re.source.replace(/\\/g, '')) + ')'), st]);
const SOK_TYP = TYPE_SYN.map(([re, ty]) => [new RegExp('(?:^|[^a-z0-9])(?:' + sokFold(re.source.replace(/\\/g, '')) + ')'), ty]);
const SOK_STOP = new Set([...STOP].map(sokFold));
const SOK_IDX = new Map();
function sokIdx(b) {
  let x = SOK_IDX.get(b); if (x) return x;
  x = { name: sokFold(b.name), cat: sokFold(catName(catOf(b)) + ' ' + (b.type || '') + ' ' + (b.stage || '')), tx: sokFold([b.phase, b.org, b.rules, (b.points || []).join(' '), b.orig, b.easier, b.harder].join(' ')) };
  SOK_IDX.set(b, x); return x;
}
searchBank = function (q, pool = BANK, limit = 8) {
  const t = sokFold(q);
  const phrases = t.match(/\d+ mot \d+/g) || [];
  const words = t.replace(/\d+ mot \d+/g, ' ').split(/[^a-z0-9]+/).filter(w => w.length > 2 && !SOK_STOP.has(w) && w !== 'mot' && w !== 'fran');
  const toks = [...phrases.map(p => ({ stem: p, ph: true })), ...words.map(w => ({ stem: w.length > 5 ? w.slice(0, w.length - 2) : w }))];
  const stageHits = new Set(); SOK_SYN.forEach(([re, st]) => { if (re.test(t)) st.forEach(s => stageHits.add(s)); });
  const typeHits = new Set(); SOK_TYP.forEach(([re, ty]) => { if (re.test(t)) typeHits.add(ty); });
  const ordStart = (txt, st) => { const i = txt.indexOf(st); return i === 0 || (i > 0 && !/[a-z0-9]/.test(txt[i - 1])); };
  return pool.map(b => {
    const I = sokIdx(b); let sc = 0, iNamn = 0, iKat = 0, iText = 0;
    if (t.length > 2) { if (I.name === t) sc += 400; else if (I.name.startsWith(t)) sc += 300; else if (I.name.includes(t)) sc += 250; else if (I.cat.includes(t)) sc += 120; }
    toks.forEach(k => {
      if (I.name.includes(k.stem)) { sc += (k.ph ? 12 : 8) + (ordStart(I.name, k.stem) ? 4 : 0); iNamn++; }
      else if (I.cat.includes(k.stem)) { sc += 6; iKat++; }
      else if (I.tx.includes(k.stem)) { sc += k.ph ? 3 : 1; iText++; }
    });
    const iAlla = iNamn + iKat + iText;
    if (toks.length) {
      if (iNamn === toks.length) sc += 40 + 5 * toks.length;
      else if (iNamn + iKat === toks.length) sc += 20 + toks.length;
      else if (iAlla === toks.length) sc += 4 + toks.length;
      if (iAlla < Math.ceil(toks.length / 2) && !(t.length > 2 && (I.name.includes(t) || I.cat.includes(t)))) return { b, sc: 0 };   /* ordet måste finnas */
    }
    if (stageHits.has(b.stage)) sc += 5;
    if (typeHits.has(b.type)) sc += 2;
    if (sc > 0 && typeof passarIdag === 'function') { const s = passarIdag(b).status; sc += s === 'direkt' ? 1 : s === 'anpassning' ? 0.5 : 0; }
    return { b, sc };
  }).filter(x => x.sc >= 1).sort((x, y) => y.sc - x.sc || lc(x.b.name).localeCompare(lc(y.b.name), 'sv')).slice(0, limit).map(x => x.b);
};
