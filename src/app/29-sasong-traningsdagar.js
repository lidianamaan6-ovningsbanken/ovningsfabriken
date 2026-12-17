
/* ===== Säsongsplanering utifrån träningsdagar =====
 * Steg 1 Laget: lag, ålder, spelform och antal spelare/målvakter (måste väljas – inget förval)
 * Steg 2 Träningsdagar och passlängd
 * Steg 3 Perioden: första träningen, antal veckor, veckor per tema, lov
 * Steg 4 Översikt: temana i ordning – sedan skapas alla pass med datum
 *
 * Röd tråd: varje tema har ett fåtal kärnövningar som passar lagets ålder, spelform och antal spelare.
 * Samma kärnövningar används hela veckan och trappas upp dag för dag (lär in → öka kraven → tävla/matchlikt).
 * Nästa vecka i samma tema tar nästa, svårare steg (enklare övningstyp och lägre nivå först).
 * Uppvärmningen är densamma hela veckan (rutin). Säsongen visas vecka för vecka: måndag, onsdag … i ordning,
 * och varje vecka kan skrivas ut eller sparas som PDF. */
const SE_DAGAR = [[1, 'Mån', 'Måndag'], [2, 'Tis', 'Tisdag'], [3, 'Ons', 'Onsdag'], [4, 'Tors', 'Torsdag'], [5, 'Fre', 'Fredag'], [6, 'Lör', 'Lördag'], [0, 'Sön', 'Söndag']];
const seYmd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const seNextMonday = () => { const d = new Date(); d.setDate(d.getDate() + (((8 - d.getDay()) % 7) || 7)); return seYmd(d); };
const seLov = w => w === 44 || w === 52 || w === 53 || w === 1 || w === 9 || (w >= 26 && w <= 32);   // v.53 finns vissa år och ligger i jullovet
const seLovNamn = w => w === 44 ? 'höstlov' : (w === 52 || w === 53 || w === 1) ? 'jullov' : w === 9 ? 'sportlov' : 'sommaruppehåll';
const seDagNamn = d => (SE_DAGAR.find(x => x[0] === d.getDay()) || ['', '', ''])[2];
const seDatum = d => d.toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' });
function seOpt() {
  /* Granskningen: säsongsplaneringen ska utgå från lagets förval (antal spelare, målvakter, längd) precis som snabbpasset.
   * Användarens egna val i säsongen (ST.seDays) går alltid före förvalet. Utan lag krävs fortfarande ett val av spelare. */
  const t = clubTeam(); const d = t ? (supOf(t) || {}) : {};
  const forval = t ? { min: d.durDef || ST.passDur || 60, n: d.n || ST.n || 0, gk: typeof d.gk === 'number' ? d.gk : (typeof ST.gk === 'number' ? ST.gk : -1) } : { min: 60, n: 0, gk: -1 };
  const o = Object.assign({ dagar: [], start: seNextMonday(), lov: true }, forval, ST.seDays || {});
  o.veckor = ST.seWeeks || 8; o.len = ST.seLen || 2;
  if (o.start < seYmd(new Date())) o.start = seNextMonday();
  return o;
}
function seSet(k, v) { ST.seDays = Object.assign({}, ST.seDays || {}, { [k]: v }); persist(); render(); }
const seLag = () => { const t = clubTeam(); const age = ofIsJfa() ? lpAge() : (t ? t.u : (ST.lpAge || 12)); return { t, age, prof: t ? teamProfile() : (SF_PROF[lpSfKey(age)] || null), sf: t ? t.sf : lpSfKey(age) }; };
const lpSfKey = age => age <= 7 ? '3v3' : age <= 9 ? '5v5' : age <= 12 ? '7v7' : age <= 14 ? '9v9' : '11v11';
function seWeeks(o) {
  const out = [], skip = []; const d = new Date(o.start + 'T12:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  for (let g = 0; out.length < o.veckor && g < 80; g++) { const w = isoWeek(d); if (o.lov && seLov(w)) skip.push(w); else out.push({ w, mon: new Date(d) }); d.setDate(d.getDate() + 7); }
  return { weeks: out, skip };
}
function seDates(o, mon) { return o.dagar.map(g => { const d = new Date(mon); d.setDate(d.getDate() + ((g + 6) % 7)); return d; }).filter(d => seYmd(d) >= o.start).sort((a, b) => a - b); }
function seThemes(age) {
  if (ofIsJfa()) { const th = lpThemes(age); if (th.length) return th; }
  const a = PHASES.att.stages, d = PHASES.def.stages; const out = [];
  for (let i = 0; i < Math.max(a.length, d.length); i++) { if (a[i]) out.push({ stage: a[i] }); if (d[i]) out.push({ stage: d[i] }); }
  return out;
}
const seTemaNamn = t => t.fard || t.spel ? lpThemeName(t) : t.stage;
/* Dagens steg i veckan */
function seSteg(i, k) {
  if (k === 1) return { k: 'mitt', t: 'Lär in och spela', d: 'Ett pass i veckan: lär in temat och spela det' };
  if (i === 0) return { k: 'in', t: 'Lär in', d: 'Lugnt tempo, passiva motståndare och många repetitioner' };
  if (i === k - 1) return { k: 'match', t: 'Tävla och spela', d: 'Poäng, tid och mer matchspel – temat ska synas i spelet' };
  return { k: 'mitt', t: 'Öka kraven', d: 'Aktiva motståndare, mindre yta eller färre tillslag' };
}
/* Minuter per block utifrån passlängd och steg: uppvärmning, färdighet, huvuddel, spelform */
function seMinuter(M, steg) {
  const bas = steg === 'in' ? [10, 20, 20, 10] : steg === 'match' ? [10, 10, 15, 25] : [10, 15, 20, 15];
  const f = M / 60; const m = bas.map(x => Math.max(5, Math.round(x * f / 5) * 5));
  m[3] += M - m.reduce((a, b) => a + b, 0); return m;
}
/* Kärnövningarna för ett tema: varma, färdighet (lilla problemet), huvuddel (större problemet), spelform */
const SE_CX = b => { const i = TYPE_ORDER.indexOf(b.type); return (i < 0 ? 6 : i) + ({ C: 0, B: 1, A: 2 }[b.level] || 1) * 2; };
function seKarna(th, age, prof, n, len, used) {
  const rel = b => (th.fard || th.spel ? lpScore(b, th, age) : (b.stage === th.stage ? 6 : stagePhase(b.stage) === stagePhase(th.stage) ? 1 : 0)) + (prof ? Math.max(-3, Math.min(3, profScore(b, prof))) * 0.4 : 0) + (used.has(b.id) ? -4 : 0);
  let pool = BANK.filter(b => passOk(b) && catOf(b) !== 'fast' && (!prof || profOk(b, prof)) && FITS(b, n) && (!ofIsJfa() || lpOk(b, age)));
  if (pool.length < 40) pool = BANK.filter(b => passOk(b) && catOf(b) !== 'fast' && (!prof || profOk(b, prof)) && b.min <= n);
  const tag = new Map(pool.map(b => [b.id, rel(b)]));
  const top = (list, k) => list.sort((a, b) => tag.get(b.id) - tag.get(a.id)).slice(0, k);
  const ladder = list => list.sort((a, b) => SE_CX(a) - SE_CX(b) || tag.get(b.id) - tag.get(a.id));
  const taken = new Set(); const ta = l => l.filter(b => !taken.has(b.id));
  const SKILL = /Teknik|Passningsövning|Rondo|Duell|Avslutsövning|Överlägsenhet/;
  const MAIN = /Spelövning med riktning|Överlägsenhet|Positionsspel|Smålagsspel/;
  const steg = (list, k) => ladder(top(ta(list), k + 1)).slice(0, k);   // de mest relevanta, sorterade från enklast till svårast
  const warm = pool.filter(b => blockFit(b, 'warm') && b.level !== 'A' && !/kontring|avslut/i.test(b.name)).sort((a, b) => (tag.get(b.id) - SE_CX(b) * 0.3) - (tag.get(a.id) - SE_CX(a) * 0.3)).slice(0, Math.max(2, len)); warm.forEach(b => taken.add(b.id));
  const skill = steg(pool.filter(b => SKILL.test(b.type || '') && !blockFit(b, 'game') && catOf(b) !== 'lek'), len); skill.forEach(b => taken.add(b.id));
  const main = steg(pool.filter(b => MAIN.test(b.type || '') && catOf(b) !== 'lek'), len); main.forEach(b => taken.add(b.id));
  const game = top(ta(pool.filter(b => blockFit(b, 'game') && /Smålagsspel|Matchlikt|Spelövning med riktning/.test(b.type || ''))), 1);   // samma spelform hela temat
  [warm, skill, main, game].flat().forEach(b => used.add(b.id));
  return { warm, skill, main, game };
}
const seBlock = (b, kind, min, note) => { const x = mkBlock(bankToEx(b), kind, min); x.note = note || ''; return x; };
function seMake() {
  const o = seOpt(); const L = seLag();
  if (!o.n) { toast('Välj antal spelare först'); return; }
  if (!o.dagar.length) { toast('Välj minst en träningsdag'); return; }
  const { weeks } = seWeeks(o); if (!weeks.length) { toast('Hittade inga veckor'); return; }
  const old = sessList().filter(s => s.seAuto);
  if (old.length && !confirm('Det finns ' + old.length + ' pass från en tidigare säsongsplan. Ersätt dem med den nya planen?\n\nPass du har skapat själv påverkas inte.')) return;
  old.forEach(s => { SESS[s.id] = { id: s.id, removed: true, updatedAt: Date.now() }; });
  const se = ST.season || (ST.season = { periods: [] });
  se.periods = se.periods.filter(p => !p.auto && !p.lp);
  const themes = seThemes(L.age); const used = new Set(); let n = 0, k = 0;
  const gk = o.gk >= 0 ? o.gk : 1;
  for (let i = 0; i < weeks.length; i += o.len) {
    const g = weeks.slice(i, i + o.len); const t = themes[k++ % themes.length];
    const th = { fard: t.fard, spel: t.spel, stage: t.stage };
    const p = { id: 'per-' + uid(), from: g[0].w, to: g[g.length - 1].w, stage: t.stage, auto: true, weeks: g.map(x => x.w), lp: t.fard || t.spel ? { age: L.age, fard: t.fard, spel: t.spel } : undefined };
    se.periods.push(p);
    const K = seKarna(th, L.age, L.prof, o.n, g.length, used);
    const mf = th.fard ? lpGoal('fard', th.fard, L.age) : ''; const ms = th.spel ? lpGoal('spel', th.spel, L.age) : '';
    g.forEach(({ w, mon }, j) => {
      const ds = seDates(o, mon); const warm = K.warm[j % Math.max(1, K.warm.length)];
      const sk = K.skill[Math.min(j, K.skill.length - 1)], mn = K.main[Math.min(j, K.main.length - 1)], gm = K.game[0];
      ds.forEach((d, di) => {
        const st = seSteg(di, ds.length); const m = seMinuter(o.min, st.k);
        const blocks = [];
        if (warm) blocks.push(seBlock(warm, 'warm', m[0], 'Samma uppvärmning hela veckan – spelarna känner igen den och kommer snabbt igång.'));
        if (sk) blocks.push(seBlock(sk, 'skill', m[1], (th.fard ? 'Lilla problemet – ' + lpName(th.fard) + (mf ? ': ' + mf : '') + '. ' : '') + st.t + ': ' + st.d.toLowerCase() + '.' + (st.k === 'in' && sk.easier ? ' Börja med: ' + sk.easier : st.k === 'match' && sk.harder ? ' Gör det svårare: ' + sk.harder : '')));
        if (mn) blocks.push(seBlock(mn, 'main', m[2], (th.spel ? 'Större problemet – ' + lpName(th.spel) + (ms ? ': ' + ms : '') + '. ' : 'Temat ' + t.stage.toLowerCase() + ' i spel. ') + (st.k === 'in' ? 'Stanna spelet och visa när temat syns.' : st.k === 'match' ? 'Låt spelet gå – ge poäng när temat lyckas.' : 'Färre stopp – coacha i spelet.')));
        if (gm) blocks.push(seBlock(gm, 'game', m[3], 'Samma spelform under hela temat – här syns om temat sitter. ' + (j > 0 && gm.harder ? 'Vecka ' + (j + 1) + ': ' + gm.harder + ' ' : '') + (st.k === 'match' ? 'Längre spel med matchlika regler.' : 'Påminn om dagens tema innan ni startar.')));
        const s = newSess(seDagNamn(d) + ' ' + seDatum(d) + ' – ' + seTemaNamn(t));
        Object.assign(s, { date: seYmd(d), dur: o.min, players: o.n, gk, week: w, periodId: p.id, seAuto: true, seDag: di, seDagar: ds.length, seVecka: j + 1, seVeckor: g.length, blocks,
          focus: seTemaNamn(t) + ' · vecka ' + (j + 1) + ' av ' + g.length + ' i temat · dag ' + (di + 1) + ' av ' + ds.length + ': ' + st.t,
          coach: mf || ms || '' });
        if (p.lp) s.lp = { age: L.age, fard: th.fard, spel: th.spel, stage: t.stage, step: st.t };
        SESS[s.id] = Object.assign(s, { updatedAt: Date.now() }); n++;
      });
    });
  }
  ST.n = o.n; ST.gk = gk; ST.seOpen = false; saveSeason(); persistSess(); persist(); render(); window.scrollTo(0, 0);
  toast(n + ' pass skapade – ' + weeks.length + ' veckor');
}
/* ---------- Visning ---------- */
const seVeckorISasong = () => {
  const L = sessList().filter(s => s.seAuto).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
  const by = new Map(); L.forEach(s => { const k = s.date.slice(0, 4) + '-' + String(s.week).padStart(2, '0'); if (!by.has(k)) by.set(k, []); by.get(k).push(s); });
  return [...by.entries()].map(([k, list]) => ({ k, w: list[0].week, list }));
};
function seVeckaHTML(v) {
  const s0 = v.list[0]; const p = ((ST.season || {}).periods || []).find(x => x.id === s0.periodId) || {};
  const tema = p.lp ? lpThemeName(p.lp) : (p.stage || ''); const kcls = p.stage ? PHASES[phaseKey(stagePhase(p.stage))].cls : '';
  const from = new Date(s0.date + 'T12:00'); const to = new Date(v.list[v.list.length - 1].date + 'T12:00');
  const idag = seYmd(new Date()); const nu = v.list.some(s => s.date >= idag) && v.list.some(s => s.date <= idag) ? ' se-nu' : '';
  return '<section class="card se-vecka' + nu + '"><div class="se-vh"><div><span class="se-vnr">v.' + v.w + '</span> <span class="small muted">' + seDatum(from) + (v.list.length > 1 ? ' – ' + seDatum(to) : '') + '</span>'
    + '<h3><span class="pill ' + kcls + '">' + esc(p.stage || '') + '</span> ' + esc(tema) + '</h3><p class="small muted">Vecka ' + (s0.seVecka || 1) + ' av ' + (s0.seVeckor || 1) + ' i temat' + (s0.seVecka === s0.seVeckor && s0.seVeckor > 1 ? ' · svårare steg' : '') + '</p></div>'
    + '<div class="se-vact"><button type="button" class="btn sm" data-a="seSkrivVecka" data-k="' + v.k + '">Skriv ut veckan</button><button type="button" class="btn sm" data-a="sePdfVecka" data-k="' + v.k + '">PDF</button></div></div>'
    + '<ol class="se-dagar-lista">' + v.list.map(s => {
      const d = new Date(s.date + 'T12:00'); const st = s.lp && s.lp.step || (s.focus || '').split(': ').pop();
      return '<li><button type="button" class="se-dag" data-a="openSess" data-id="' + esc(s.id) + '"><span class="se-dn"><b>' + seDagNamn(d) + '</b><small>' + seDatum(d) + ' · ' + sessTotal(s) + ' min · ' + (s.players || '') + ' spelare</small></span>'
        + '<span class="se-steg">' + esc(st) + '</span><span class="se-ovn">' + s.blocks.map(b => '<span class="se-b k-' + b.kind + '"><i></i><em>' + b.min + '′</em>' + esc(b.ex.name) + '</span>').join('') + '</span><span class="se-pil" aria-hidden="true">›</span></button></li>';
    }).join('') + '</ol></section>';
}
function seKortHTML(guided) {
  guided = guided || 0;
  const o = seOpt(); const L = seLag(); const { weeks, skip } = seWeeks(o);
  const nPass = weeks.reduce((a, x) => a + seDates(o, x.mon).length, 0); const themes = seThemes(L.age);
  const teman = []; for (let i = 0, k = 0; i < weeks.length; i += o.len, k++) { const g = weeks.slice(i, i + o.len); teman.push({ t: themes[k % themes.length], from: g[0].w, to: g[g.length - 1].w, ws: g.map(y => y.w) }); }
  const forsta = weeks.length ? seDates(o, weeks[0].mon)[0] : null;
  const sfTxt = sfOf(L.sf) ? sfOf(L.sf)[1] : L.sf; const redo = o.n > 0 && o.dagar.length > 0;
  /* Granskningen: guiden visar ett steg i taget. Utan guidesteg (0) visas alla steg, som förut. */
  const STEG_NAMN = ['Laget', 'Träningsdagar och tid', 'Perioden', 'Översikt'];
  const steg = (nr, titel, body) => (!guided || guided === nr) ? '<div class="se-steg-k"><span class="se-nr">' + nr + '</span><div class="grow"><h4>' + titel + '</h4>' + body + '</div></div>' : '';
  const stegrad = guided ? '<ol class="se-stegrad" aria-label="Steg i säsongsplaneringen">' + STEG_NAMN.map((n, i) => '<li' + (i + 1 === guided ? ' class="on" aria-current="step"' : (i + 1 < guided ? ' class="done"' : '')) + '><span>' + (i + 1) + '</span>' + n + '</li>').join('') + '</ol>' : '';
  const nav = guided ? '<div class="se-nav">' + (guided > 1 ? '<button type="button" class="btn" data-a="seStep" data-v="' + (guided - 1) + '">Tillbaka</button>' : '<span></span>')
    + (guided < 4 ? '<button type="button" class="btn primary" data-a="seStep" data-v="' + (guided + 1) + '">Nästa: ' + STEG_NAMN[guided] + '</button>' : '') + '</div>' : '';
  /* Översikt som bild: en ruta per vecka, färgad efter fas, lovveckor utelämnade */
  const vis = '<div class="se-vis" role="list" aria-label="Veckor i säsongen">' + weeks.map((x, i) => { const t = teman[Math.floor(i / o.len)]; return t ? '<span role="listitem" class="se-vt" title="v.' + x.w + ' · ' + esc(seTemaNamn(t.t)) + '"><b>v.' + x.w + '</b><i class="' + PHASES[phaseKey(stagePhase(t.t.stage))].cls + '"></i></span>' : ''; }).join('') + '</div>'
    + (skip.length ? '<p class="tiny muted">Lovveckor hoppas över: v.' + skip.join(', ') + '.</p>' : '');
  const step = (k, v, min, max) => '<div class="se-step"><button type="button" class="se-sb" data-a="seAdd" data-k="' + k + '" data-v="-1" aria-label="Färre">−</button><b>' + (v < 0 || (k === 'n' && !v) ? '–' : v) + '</b><button type="button" class="se-sb" data-a="seAdd" data-k="' + k + '" data-v="1" aria-label="Fler">+</button></div>';
  return '<section class="card se-kort' + (guided ? ' se-guide' : '') + '"><span class="label">Säsongsplanering</span><h3>Planera säsongen</h3>' + stegrad
    + steg(1, 'Laget', '<p class="small">' + (L.t ? '<b>' + esc(L.t.name) + '</b> · ' : '') + (L.age >= 18 ? 'Senior' : L.age + ' år') + ' · ' + esc(sfTxt || '') + '<br><span class="muted">Övningarna väljs efter ålder, spelform och antal spelare.' + (L.t ? '' : ' Välj lag i menyn för att använda lagets spelform.') + '</span></p>'
      + '<div class="se-two"><div><span class="label">Antal spelare på träningen</span>' + step('n', o.n, 4, 30) + '</div><div><span class="label">Varav målvakter</span>' + step('gk', o.gk, 0, 4) + '</div></div>'
      + (o.n ? '' : '<p class="se-krav">Välj antal spelare – passen byggs för exakt så många.</p>'))
    + steg(2, 'Träningsdagar och tid', '<div class="se-dagval" role="group" aria-label="Träningsdagar">' + SE_DAGAR.map(([g, kort, lang]) => '<button type="button" class="chip' + (o.dagar.includes(g) ? ' on' : '') + '" data-a="seDag" data-v="' + g + '" aria-pressed="' + o.dagar.includes(g) + '" aria-label="' + lang + '">' + kort + '</button>').join('') + '</div>'
      + '<div class="mini-seg se-min">' + [45, 60, 75, 90].map(x => '<button type="button" data-a="seMin" data-v="' + x + '" class="' + (o.min === x ? 'on' : '') + '">' + x + ' min</button>').join('') + '</div>')
    + steg(3, 'Perioden', '<div class="se-three"><label><span class="label">Planen börjar</span><input type="date" data-se="start" value="' + o.start + '" min="' + seYmd(new Date()) + '">' + (forsta ? '<small class="se-forsta">Första passet: ' + seDagNamn(forsta) + ' ' + seDatum(forsta) + '</small>' : '') + '</label>'
      + '<div><span class="label">Antal veckor</span><div class="mini-seg">' + [4, 6, 8, 10, 12, 16].map(x => '<button type="button" data-a="seVeckor" data-v="' + x + '" class="' + (o.veckor === x ? 'on' : '') + '">' + x + '</button>').join('') + '</div></div>'
      + '<div><span class="label">Veckor per tema</span><div class="mini-seg">' + [1, 2, 3, 4].map(x => '<button type="button" data-a="seLen" data-v="' + x + '" class="' + (o.len === x ? 'on' : '') + '">' + x + '</button>').join('') + '</div></div></div>'
      + '<label class="se-lov"><input type="checkbox" data-se="lov"' + (o.lov ? ' checked' : '') + '> Hoppa över lovveckor' + (skip.length ? ' <span class="muted">(v.' + skip.join(', ') + ' – ' + [...new Set(skip.map(seLovNamn))].join(', ') + ')</span>' : '') + '</label>')
    + steg(4, 'Översikt', vis + '<ol class="se-teman">' + teman.map(x => '<li><span class="se-tw">v.' + (x.ws.every((w, i) => !i || w === x.ws[i - 1] + 1) ? x.from + (x.to !== x.from ? '–' + x.to : '') : x.ws.join(', ')) + '</span><span class="pill ' + PHASES[phaseKey(stagePhase(x.t.stage))].cls + '">' + esc(x.t.stage) + '</span> ' + esc(seTemaNamn(x.t)) + '</li>').join('') + '</ol>' + (skip.length ? '<p class="small">Uppehåll: v.' + skip.join(', ') + '. Ni tränar v.' + weeks.map(x => x.w).join(', ') + '.</p>' : '')
      + '<p class="se-sum"><b>' + nPass + ' pass</b> · ' + o.dagar.length + ' dagar i veckan × ' + weeks.length + ' veckor · ' + o.min + ' min · ' + (o.n || '–') + ' spelare</p>'
      + '<p class="small muted">Varje tema har några få kärnövningar. Samma övningar hela veckan, svårare för varje dag: <b>lär in → öka kraven → tävla och spela</b>. Nästa vecka i temat tar ett svårare steg.</p>'
      + '<button type="button" class="btn primary" data-a="seMake"' + (redo ? '' : ' disabled') + '>' + (redo ? 'Skapa ' + nPass + ' pass' : o.n ? 'Välj träningsdagar' : 'Välj antal spelare') + '</button>')
    + nav + '</section>';
}
const __seasonHTMLDagar = seasonHTML;
seasonHTML = function () {
  const se = ST.season || (ST.season = { periods: [] }); const alla = se.periods;
  se.periods = alla.filter(p => !p.auto);   // de gamla periodkorten visar bara egna perioder
  let rest; try { rest = __seasonHTMLDagar.apply(this, arguments); } finally { se.periods = alla; }
  rest = rest.replace(/<section class="card lp-gen">[\s\S]*?<\/section>/, '');   // ersätts av kortet nedan
  const V = seVeckorISasong();
  if (!V.length) return seKortHTML(ST.seStep || 1) + rest;
  const ny = '<details class="card se-andra"' + (ST.seOpen ? ' open' : '') + '><summary><b>Ändra eller skapa om säsongen</b></summary>' + seKortHTML(0) + '</details>';
  return '<div class="se-head"><div><span class="label">Säsongen</span><h2>' + V.length + ' veckor · ' + V.reduce((a, v) => a + v.list.length, 0) + ' pass</h2><p class="small muted">Tryck på en dag för att öppna passet. Allt går att ändra.</p></div></div>'
    + V.map(seVeckaHTML).join('') + ny + rest;
};
/* Skriv ut och PDF för en vecka */
const seVeckaAv = k => (seVeckorISasong().find(v => v.k === k) || { list: [] });
/* Utskrift av en vecka – samma upplägg som PDF:en: översikt, en sida per dag med dagens upptrappning, varje övning en gång */
function seVeckaPrintHTML(v) {
  const dag = s => new Date(s.date + 'T12:00'); const steg = s => s.lp && s.lp.step || (s.focus || '').split(': ').pop();
  const tema = (v.list[0].focus || '').split(' · ')[0];
  let h = '<div class="se-pb pd"><header class="pd-h"><div><h1>Vecka ' + v.w + '</h1><p class="pd-f">' + esc(tema) + '</p><p>' + v.list.length + ' pass · ' + esc(v.list[0].focus.split(' · ')[1] || '') + '</p></div></header>'
    + v.list.map(s => '<section class="se-pr-dag"><h2>' + seDagNamn(dag(s)) + ' ' + seDatum(dag(s)) + ' · ' + sessTotal(s) + ' min · ' + esc(steg(s)) + '</h2><ol>' + s.blocks.map(b => '<li><b>' + esc(kindName(b.kind)) + ' ' + b.min + ' min:</b> ' + esc(b.ex.name) + '</li>').join('') + '</ol></section>').join('')
    + '<p class="pd-v">Samma övningar hela veckan – svårare för varje dag: lär in → öka kraven → tävla och spela. Övningarna med bild finns efter dagarna.</p></div>';
  v.list.forEach(s => {
    const head = (sessDocHTML(s, false).match(/<header class="pd-h">[\s\S]*?<\/header>/) || [''])[0];
    let t = 0;
    h += '<div class="se-pb pd">' + head + '<table class="se-pr-t"><thead><tr><th>Tid</th><th>Övning</th><th>Så gör ni idag</th></tr></thead><tbody>' + s.blocks.map(b => { const st = t; t += Number(b.min) || 0;
      return '<tr><td>' + st + '–' + t + '<br><small>' + b.min + ' min</small></td><td><b>' + esc(kindName(b.kind)) + '</b><br>' + esc(b.ex.name) + '</td><td>' + esc(b.note || '') + '</td></tr>'; }).join('') + '</tbody></table>'
      + (s.coach ? '<p class="pd-c"><b>Coacha idag:</b> ' + esc(s.coach) + '</p>' : '') + '</div>';
  });
  const ovn = new Map(); v.list.forEach(s => s.blocks.forEach(b => { const k = b.ex.basedOn || b.ex.id; if (!ovn.has(k)) ovn.set(k, { s, b, dagar: [] }); ovn.get(k).dagar.push(SE_DAGAR.find(x => x[0] === dag(s).getDay())[1].toLowerCase()); }));
  const L = [...ovn.values()];
  for (let i = 0; i < L.length; i += 2) {   // två övningar per sida
    h += '<div class="se-pb pd"><h1 class="se-pr-h">Veckans övningar</h1>' + L.slice(i, i + 2).map(({ s, b, dagar }) => {
      const sec = (sessDocHTML(Object.assign({}, s, { blocks: [Object.assign({}, b, { note: '' })], coach: '' }), false).match(/<section class="pd-b">[\s\S]*<\/section>/) || [''])[0];
      return sec.replace(/<div class="pd-k">[\s\S]*?<\/div>/, '<div class="pd-k">' + esc(kindName(b.kind)) + ' <span>· används ' + dagar.join(', ') + '</span></div>');
    }).join('') + '</div>';
  }
  return h + '<footer class="pd-foot">Övningsfabriken.</footer>';
}
function seSkrivVecka(k) {
  const v = seVeckaAv(k); if (!v.list.length) return;
  const root = $('#print-root');
  root.innerHTML = '<style>' + PD_CSS + '.se-pb{page-break-after:always;break-after:page}.se-pb:last-of-type{page-break-after:auto;break-after:auto}'
    + '.se-pr-dag{border-bottom:1px solid #ccc;padding:6px 0;break-inside:avoid}.se-pr-dag h2{color:#1F6143}.se-pr-dag ol{margin:2px 0;padding-left:18px}'
    + '.se-pr-t{width:100%;border-collapse:collapse;margin-top:6px}.se-pr-t th{text-align:left;font-size:11px;text-transform:uppercase;color:#555;border-bottom:2px solid #C2410C;padding:4px}'
    + '.se-pr-t td{vertical-align:top;padding:8px 4px;border-bottom:1px solid #ccc}.se-pr-t td:first-child{white-space:nowrap;width:60px}.se-pr-t td:nth-child(2){width:30%}.se-pr-h{font-size:18px;margin:0 0 6px}</style>' + seVeckaPrintHTML(v);
  document.body.classList.add('printing');
  setTimeout(() => { try { window.print(); } catch (e) { toast('Utskrift stöds inte här – använd PDF i stället'); } setTimeout(() => document.body.classList.remove('printing'), 800); }, 80);
}
function sePdfVecka(k) {
  const v = seVeckaAv(k); if (!v.list.length) return;
  return runPdf('Vecka ' + v.w + ' - ' + v.list.length + ' pass', async P => {
    P.text('Vecka ' + v.w, { size: 22, bold: true, lh: 2 });
    P.text(v.list[0].focus.split(' · ')[0], { size: 12, color: PDF_MUTED }); P.y += 3;
    v.list.forEach(s => { const d = new Date(s.date + 'T12:00'); P.section(seDagNamn(d) + ' ' + seDatum(d) + ' · ' + sessTotal(s) + ' min · ' + (s.lp && s.lp.step || ''), '', s.blocks.map(b => kindName(b.kind) + ' ' + b.min + ' min: ' + b.ex.name)); });
    for (const s of v.list) { P.newPage(); await pdfSessBody(P, s, true); }
    const ovn = new Map(); v.list.forEach(s => s.blocks.forEach(b => { const k = b.ex.basedOn || b.ex.id; if (!ovn.has(k)) ovn.set(k, { b, dagar: [] }); ovn.get(k).dagar.push(SE_DAGAR.find(x => x[0] === new Date(s.date + 'T12:00').getDay())[1].toLowerCase()); }));
    await Promise.all([...ovn.values()].map(x => exImgData(x.b.ex)));
    for (const { b, dagar } of ovn.values()) { P.newPage(); await pdfExercise(P, b.ex, kindName(b.kind) + ' · används ' + dagar.join(', ')); }
  });
}
Object.assign(A, {
  seDag: el => { const g = Number(el.dataset.v); const o = seOpt(); const d = o.dagar.includes(g) ? o.dagar.filter(x => x !== g) : o.dagar.concat(g); seSet('dagar', d.sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7))); },
  seMin: el => seSet('min', Number(el.dataset.v)),
  seStep: el => { ST.seStep = Math.max(1, Math.min(4, Number(el.dataset.v) || 1)); persist(); render(); },
  seVeckor: el => { ST.seWeeks = Number(el.dataset.v); persist(); render(); },
  seLen: el => { ST.seLen = Number(el.dataset.v); persist(); render(); },
  seAdd: el => { const o = seOpt(); const k = el.dataset.k, dv = Number(el.dataset.v); if (k === 'n') seSet('n', Math.max(4, Math.min(30, (o.n || ST.n || 12) + (o.n ? dv : 0)))); else seSet('gk', Math.max(0, Math.min(4, (o.gk < 0 ? 1 : o.gk) + (o.gk < 0 ? 0 : dv)))); },
  seMake: () => seMake(),
  seSkrivVecka: el => seSkrivVecka(el.dataset.k),
  sePdfVecka: el => sePdfVecka(el.dataset.k)
});
document.addEventListener('toggle', e => { if (e.target && e.target.classList && e.target.classList.contains('se-andra')) { ST.seOpen = e.target.open; persist(); } }, true);
document.addEventListener('change', e => {
  const k = e.target && e.target.dataset && e.target.dataset.se; if (!k) return;
  if (k === 'start' && e.target.value) seSet('start', e.target.value);
  if (k === 'lov') seSet('lov', !!e.target.checked);
});
(function () {
  const css = document.createElement('style');
  css.textContent = [
    '.se-kort h3{margin:2px 0 14px}.se-steg-k{display:flex;gap:12px;padding:14px 0;border-top:1px solid var(--line,#e5e7e1)}.se-steg-k h4{margin:2px 0 8px;font-size:16px}',
    '.se-nr{flex:0 0 28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--ink,#13241b);color:var(--bg,#fff);font-weight:800;font-size:14px}',
    '.se-two,.se-three{display:flex;flex-wrap:wrap;gap:12px 22px}.se-forsta{display:block;font-size:13px;margin-top:4px}.se-step{display:flex;align-items:center;gap:10px;margin-top:4px}.se-step b{min-width:28px;text-align:center;font-size:20px}',
    '.se-sb{width:40px;height:40px;border-radius:50%;border:1px solid var(--line,#ddd);background:var(--surface,#fff);font-size:20px;cursor:pointer;color:inherit}.se-krav{margin:8px 0 0;font-size:13px;color:#a3530f;font-weight:600}',
    '.se-dagval{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.se-dagval .chip{min-width:54px;justify-content:center}',
    '.se-three input[type=date]{font:inherit;padding:8px 10px;border:1px solid var(--line,#ddd);border-radius:10px;background:var(--surface,#fff);color:inherit}.se-lov{display:flex;gap:8px;align-items:center;margin-top:10px;font-size:14px}',
    '.se-teman{list-style:none;padding:0;margin:0 0 10px;display:grid;gap:6px}.se-teman li{display:flex;gap:8px;align-items:center;font-size:14px;flex-wrap:wrap}.se-tw{min-width:64px;font-variant-numeric:tabular-nums;color:var(--muted,#5b6b62)}',
    '.se-sum{margin:10px 0;padding:10px 12px;border-radius:12px;background:var(--surface-2,#f1f4ef)}',
    '.se-head h2{margin:2px 0 4px}.se-vecka{margin-top:12px}.se-vecka.se-nu{box-shadow:0 0 0 2px var(--accent,#1f6143)}.se-vh{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:flex-start}',
    '.se-vh h3{margin:6px 0 2px;font-size:17px}.se-vnr{font-weight:800;font-size:13px;letter-spacing:.06em}.se-vact{display:flex;gap:6px}',
    '.se-dagar-lista{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:8px}',
    '.se-dag{width:100%;display:grid;grid-template-columns:170px 120px 1fr 16px;gap:10px;align-items:center;text-align:left;padding:12px;border-radius:12px;border:1px solid var(--line,#e5e7e1);background:var(--surface,#fff);color:inherit;font:inherit;cursor:pointer}',
    '.se-dag:hover{border-color:var(--accent,#1f6143)}.se-dn b{display:block;font-size:15px}.se-dn small{color:var(--muted,#5b6b62)}',
    '.se-steg{font-size:12px;font-weight:700;padding:4px 8px;border-radius:999px;background:var(--surface-2,#eef2ec);justify-self:start}',
    '.se-ovn{display:flex;flex-direction:column;gap:2px;font-size:13px;min-width:0}.se-b{display:flex;gap:6px;align-items:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.se-b em{font-style:normal;color:var(--muted,#5b6b62);min-width:26px;font-variant-numeric:tabular-nums}.se-b i{flex:0 0 8px;height:8px;border-radius:50%;background:#d9a404}.se-b.k-skill i{background:#e07b39}.se-b.k-main i{background:#e07b39;opacity:.75}.se-b.k-game i{background:#1f6143}.se-pil{font-size:22px;color:var(--muted,#999)}',
    '@media(max-width:700px){.se-dag{grid-template-columns:1fr auto;}.se-steg{grid-column:2;grid-row:1}.se-ovn{grid-column:1/-1}.se-pil{display:none}}',
    '.se-andra{margin-top:14px}.se-andra>summary{cursor:pointer;padding:4px 0}.se-andra .se-kort{box-shadow:none;border:0;padding:8px 0 0}'
  ].join('');
  document.head.appendChild(css);
})();
