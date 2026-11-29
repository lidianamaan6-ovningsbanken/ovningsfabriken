/* ---------- v29: kvalitetskontroll av animationer mot övningens text ---------- */
/* animCheck(b) jämför animationen med texten: spelarantal, målvakter, mål, zoner, egen boll och om rörelsen delas med många andra övningar.
   Nivåer: ok (stämmer) · schematic (stämmer men är en generell rörelse) · mismatch (visar inte det texten beskriver). */
let __animSig = null;
function animSigCount(id) {
  if (!__animSig) { __animSig = {}; const by = {}; Object.entries(ANIMS).forEach(([k, a]) => { const s = JSON.stringify(a.frames.map(f => [f.p, f.b])); (by[s] = by[s] || []).push(k); __animSig[k] = s; }); __animSig.__by = by; }
  const s = __animSig[id]; return s ? __animSig.__by[s].length : 0;
}
const AQ = {};
function animCheck(b) {
  if (!b) return null; if (AQ[b.id]) return AQ[b.id];
  const an = ANIMS[b.id]; if (!an) return null;
  const ids = Object.keys(an.labels); const cnt = c => ids.filter(k => k[0] === c).length;
  const na = cnt('a'), nb = cnt('b'), nj = cnt('j'), ng = cnt('g');
  const st = an.s || []; const goals = st.filter(e => e.t === 'goal').length, zones = st.filter(e => e.t === 'zone').length, lines = st.filter(e => e.t === 'line').length;
  const own = b.src === 'svb' ? '' : ' ' + (b.org || '') + ' ' + (b.rules || '');
  const name = String(b.name || ''), text = name + ' ' + (b.orig || '') + own;
  const issues = [];
  const t = ssgCount(name) || ssgCount(b.orig || '');
  const nSp = (b.orig || '').match(/(\d+)\s*(?:barn|spelare|utespelare)/i); const smallGroup = nSp && +nSp[1] < (t ? t.a + t.b : 0) && /målvakt/i.test(name);
  if (t && t.a + t.b > 2 && !smallGroup) {
    const ga = ng >= 1 ? 1 : 0, gb = ng >= 2 ? 1 : 0; const A2 = na + ga, B2 = nb + gb;
    const fits = (A2 >= t.a && B2 >= t.b) || (A2 >= t.b && B2 >= t.a) || (na >= t.a && nb >= t.b) || (na >= t.b && nb >= t.a) || (na + nj >= t.a && nb >= t.b) || (na + nj >= t.b && nb >= t.a);
    if (!fits) issues.push('Texten: ' + t.a + (t.j ? '+' + t.j : '') + ' mot ' + t.b + ' – animationen visar ' + na + (nj ? '+' + nj : '') + ' mot ' + nb + '.');
  }
  if (/målvakt/i.test(text) && !/utan målvakt|ingen målvakt/i.test(text) && !ng && !/målvakt/i.test(Object.values(an.labels).join(' ')) && !Object.values(an.labels).includes('MV')) issues.push('Texten har målvakt – animationen saknar målvakt.');
  if (/minimål|småmål|små mål|konmål|stora mål|två mål|fyra mål|mål med målvakt/i.test(text) && !goals) issues.push('Texten har mål – animationen saknar mål.');
  if (/\bzon(er|en|erna)?\b|\bkorridor/i.test(text) && zones <= 1 && !lines) issues.push('Texten delar in ytan i zoner – animationen visar dem inte.');
  if (/alla (har |med )(en |egen )?boll|varsin boll|egen boll|en boll var/i.test(text) && !an.ballAll && na > 1) issues.push('Texten: alla har en boll – animationen visar bara en boll.');
  const shared = animSigCount(b.id);
  const level = issues.length ? 'mismatch' : (shared > 3 || an.tpl) ? 'schematic' : 'ok';
  return AQ[b.id] = { level, issues, shared, tpl: an.tpl || (b.src === 'svb' ? 'svb' : '') };
}
function animReport() {
  const r = { ok: 0, schematic: 0, mismatch: 0, total: 0, bySrc: {} };
  BANK.forEach(b => { const q = animCheck(b); if (!q) return; r.total++; r[q.level]++; const k = b.src === 'svb' ? 'svb' : 'egen'; const o = r.bySrc[k] = r.bySrc[k] || { ok: 0, schematic: 0, mismatch: 0 }; o[q.level]++; });
  return r;
}
const bankOfEx = ex => ex ? (ex.fromBank ? bankById(ex.basedOn) : (BANK.find(b => b.id === ex.id) || null)) : null;
function exerciseAnimationState(ex, animation = getAnim(ex)) {
  const bank = bankOfEx(ex);
  if (!animation?.frames?.length) return { level: 'text' };
  if (!bank) return { level: 'personal' };
  if (REVIEWED_ANIMATIONS.has(bank.id)) return { level: 'reviewed' };
  if (bank.src === 'svb') return { level: 'schematic', sourceUrl: bank.url };
  const quality = animCheck(bank);
  if (quality?.level === 'mismatch') return { level: 'schematic', issues: quality.issues };
  if (!quality || quality.level === 'schematic') return { level: 'schematic' };
  return { level: 'example' };
}
const renderExerciseAnimation = animBlock;
animBlock = function (ex, u, opts) {
  const animation = getAnim(ex);
  const state = exerciseAnimationState(ex, animation);
  const html = renderExerciseAnimation(ex, u, opts);
  if (!html || state.level === 'personal' || state.level === 'text') return html;
  const ids = Object.keys(animation.labels);
  const teams = [['a', 'Orange lag'], ['b', 'Blått lag'], ['g', 'Målvakter'], ['j', 'Jokrar']].filter(([k]) => ids.some(id => id.startsWith(k)));
  const legend = '<div class="of-animation-legend" aria-label="Symboler på planen">' + teams.map(([k, label]) =>
    '<span><i class="of-role-' + k + '"></i>' + label + '</span>').join('') + '<span><i class="of-role-ball"></i>Boll</span></div>';
  let context = '';
  if (state.level === 'schematic') {
    context = '<div class="of-animation-context"><p>Illustrationen visar en variant. Följ övningens instruktion för uppställning och regler.</p>'
      + (state.issues?.length ? '<details><summary>Skillnader i planskissen</summary><ul>'
        + state.issues.map(issue => '<li>' + esc(issue.replaceAll('Texten:', 'Instruktionen:')) + '</li>').join('') + '</ul></details>' : '')
      + (state.sourceUrl ? '<a href="' + esc(state.sourceUrl) + '" target="_blank" rel="noopener">Öppna originalet hos SvFF</a>' : '')
      + '</div>';
  }
  const label = state.level === 'reviewed' ? 'Genomgången sekvens'
    : state.level === 'schematic' ? 'Schematisk animation' : 'Exempel på en repetition';
  return '<div class="of-animation-head"><strong>Animation</strong><span>' + label + '</span></div>'
    + html.replace('<div class="anim-cap"', legend + '<div class="anim-cap"') + context;
};
/* Egen boll till alla: en liten boll följer varje spelare, och den stora bollen göms */
const __animSVG29 = animSVG;
animSVG = function (ex, u) {
  let s = __animSVG29.apply(this, arguments); const an = getAnim(ex); if (!an || !an.ballAll) return s;
  const ball = '<g transform="translate(1.6 1.4)" pointer-events="none"><circle r="1.05" fill="#fff" stroke="#1a1a1a" stroke-width=".25"/></g>';
  s = s.replace(new RegExp('(<g id="P-' + String(u).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-a\\d+"[\\s\\S]*?</text>)</g>', 'g'), '$1' + ball + '</g>');
  return s.replace('<g id="B-' + u + '"', '<g id="B-' + u + '" style="display:none"');
};

