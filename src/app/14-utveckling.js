/* ---------- v28: Utveckling – match ↔ träning och säsongsöversikt per skede ---------- */
/* Data: varje match får m.own = { '<skede>': 'up'|'ok'|'down' } och m.ownNote. Utvecklingspass får s.devFrom (match-id) och s.devStage. */
const DEV_STAGES = allStages();
const DEV_PH = st => phaseKey((DEV_STAGES.find(x => x.stage === st) || {}).phase);
const DEV_SHORT = { 'Komma till avslut och göra mål': 'Avslut och mål', 'Förhindra och rädda avslut': 'Förhindra avslut', 'Förhindra speluppbyggnad': 'Förhindra speluppb.' };
const devShort = st => DEV_SHORT[st] || st;
const RATE_IC = { up: '👍', ok: '👌', down: '👎' };
const RATE_TXT = { up: 'bra', ok: 'okej', down: 'dåligt' };
/* Läroplanens tyngdpunkt per skede för lagets ålder (via kopplingen färdighet → skede) */
const LP_SK = { speluppbyggnad: 'Speluppbyggnad', kontring: 'Kontring', avslut: 'Komma till avslut och göra mål', atererovring: 'Återerövring', forhindra_speluppbyggnad: 'Förhindra speluppbyggnad', forhindra_avslut: 'Förhindra och rädda avslut' };
function lpStageFocus() {
  try {
    const K = lpCard(lpAge()); if (!K) return [];
    const w = {}; Object.entries(K.prioritet_fardighet || {}).forEach(([f, p]) => { const k = (LP.kopplingar || {})[f]; if (!k || !k.skeden || !k.skeden.length) return; k.skeden.forEach(s => { const n = LP_SK[s]; if (n) w[n] = (w[n] || 0) + p / k.skeden.length; }); });
    return Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
  } catch (e) { return []; }
}
/* Minuter per skede i en period (uppvärmning räknas inte) */
function devMinutes(from, to) {
  const m = {}; const last = {}; DEV_STAGES.forEach(x => { m[x.stage] = 0; last[x.stage] = ''; });
  sessList().filter(s => s.date && s.date >= from && s.date <= to).forEach(s => (s.blocks || []).forEach(b => {
    if (!b || !b.ex || b.kind === 'warm') return; const st = b.ex.stage; if (!(st in m)) return;
    m[st] += b.min || 0; if (s.date > last[st]) last[st] = s.date;
  }));
  return { m, last };
}
function lastTrained(st) { let d = ''; sessList().forEach(s => { if (s.date && s.date <= todayStr() && (s.blocks || []).some(b => b && b.ex && b.kind !== 'warm' && b.ex.stage === st) && s.date > d) d = s.date; }); return d; }
const ownMatches = () => matchList().filter(m => m.own && Object.keys(m.own).some(k => m.own[k]));
function prevOwn(m) { return ownMatches().filter(x => x.id !== m.id && (x.date || '') < (m.date || '9')).pop() || null; }
function devFocus(m) {
  const o = m.own || {}; const down = DEV_STAGES.filter(x => o[x.stage] === 'down').map(x => x.stage);
  return (down.length ? down : DEV_STAGES.filter(x => o[x.stage] === 'ok').map(x => x.stage)).slice(0, 2);
}
const devSessFor = (m, st) => sessList().filter(s => s.devFrom === m.id && (!st || s.devStage === st));

/* ---------- I matchen: steg 8 ---------- */
function ownHTML(m) {
  const o = m.own || {}; const pv = prevOwn(m);
  let h = '<p class="small muted">Betygsätt vårt eget spel i varje skede. Det som inte fungerade blir nästa veckas träningsfokus, och nästa match visar om det blev bättre.</p>';
  ['att', 'def', 'tra'].forEach(k => {
    h += '<div class="own-g ' + k + '"><h4>' + PHASES[k].label + '</h4>' + PHASES[k].stages.map(st => {
      const was = pv && pv.own[st];
      return '<div class="own-i"><div class="grow"><b>' + esc(st) + '</b>' + (was ? '<small class="muted">Förra matchen (' + esc(pv.oppName || fmtDate(pv.date)) + '): ' + RATE_IC[was] + ' ' + RATE_TXT[was] + '</small>' : '') + '</div>' + rateHTML('ownRate', o[st], ' data-k="' + esc(st) + '"') + '</div>';
    }).join('') + '</div>';
  });
  h += '<label class="plan-k"><span class="label">Vad såg du? (valfritt, inga spelarnamn)</span><textarea data-own="note" rows="2" maxlength="400">' + esc(m.ownNote || '') + '</textarea></label>';
  const f = devFocus(m);
  if (f.length) {
    const since = devMinutes(addDays(todayStr(), -14), todayStr()).m;
    h += '<div class="dev-take"><span class="label">Det här tar vi med till träningen</span>' + f.map(st => {
      const made = devSessFor(m, st);
      return '<div class="dev-row"><span class="dev-dot ' + DEV_PH(st) + '"></span><div class="grow"><b>' + esc(st) + '</b><small class="muted">' + RATE_IC[o[st]] + ' i matchen · tränat ' + since[st] + ' min senaste 14 dagarna</small></div>' +
        (made.length ? '<button type="button" class="btn sm" data-a="openSessM" data-id="' + made[0].id + '">Öppna passet</button>' : '<button type="button" class="btn sm primary" data-a="devMake" data-k="' + esc(st) + '">Skapa pass</button>') + '</div>';
    }).join('') + '</div>';
  }
  return h;
}
const __matchHTML28 = matchHTML;
matchHTML = function (m) {
  const h = __matchHTML28.apply(this, arguments); if (!m) return h;
  /* Lägg steg 8 direkt efter steg 7 (före knappraden längst ner) */
  const k = h.indexOf('<div class="msec-b">', h.indexOf('data-sec="after"')); if (k < 0) return h;
  let d = 0, end = -1; const re = /<\/?div\b/g; re.lastIndex = k; let x;
  while ((x = re.exec(h))) { d += x[0] === '<div' ? 1 : -1; if (d === 0) { end = h.indexOf('>', x.index) + 1; break; } }
  const close = h.indexOf('</details>', end); if (close < 0) return h; const at = close + '</details>'.length;
  const n = DEV_STAGES.filter(x => (m.own || {})[x.stage]).length;
  const played = (m.live && m.live.ended) || (m.date && m.date <= todayStr());
  return h.slice(0, at) + msec('own', ['8', 'Vårt eget spel', n ? n + ' av ' + DEV_STAGES.length + ' bedömda' : ''], ownHTML(m), !!played && !n && !!(m.after && m.after.done)) + h.slice(at);
};
document.addEventListener('input', e => { const m = curM(); if (!m || !e.target.dataset || e.target.dataset.own !== 'note') return; m.ownNote = e.target.value; clearTimeout(document.ownT); document.ownT = setTimeout(() => saveMx('matches', m, true), 600); });

async function devMake(m, st) {
  const ctx = 'Senaste matchen mot ' + (m.oppName || 'motståndaren') + ' (' + (m.date || '') + '): vårt lag bedömde skedet "' + st + '" som ' + RATE_TXT[(m.own || {})[st]] + '.' + (m.ownNote ? ' Tränarens iakttagelse: ' + String(m.ownNote).slice(0, 300) : '') + ' Bygg ett utvecklingspass för vårt eget spel i det skedet (inte motståndaranpassat): från enklare till mer matchlikt, och avsluta med spel där skedet uppstår ofta.';
  toast('Bygger passet…');
  const s = await buildSession('Utveckla vårt spel i ' + st.toLowerCase(), { stage: st, context: ctx, name: devShort(st) + ' – efter matchen mot ' + (m.oppName || 'motståndaren'), onBusy: () => { } });
  if (!s) { toast('Kunde inte bygga passet – försök igen'); return; }
  /* Huvudövningarna ska träna just det skedet: byt ut de som hamnat i ett annat */
  if (!s.ai || !s.blocks.some(b => b.kind === 'main' && b.ex && b.ex.stage === st)) {
    const used = s.blocks.map(b => b.ex && (b.ex.basedOn || b.ex.id));
    s.blocks.forEach((b, i) => {
      if (b.kind !== 'main' || (b.ex && b.ex.stage === st)) return;
      const nb = pickStage(st, 'main', s.players || ST.n, used); if (!nb) return; used.push(nb.id);
      const blk = mkBlock(bankToEx(nb), 'main', b.min); blk.note = 'Valt för skedet ' + st.toLowerCase() + ' som inte fungerade i matchen.'; s.blocks[i] = blk;
    });
    if (!s.blocks.some(b => b.kind === 'main')) { const nb = pickStage(st, 'main', s.players || ST.n, used); if (nb) s.blocks.splice(1, 0, mkBlock(bankToEx(nb), 'main', 20)); }
  }
  s.devFrom = m.id; s.devStage = st; saveSess(s); if (SOPEN === s.id) openSess(s.id, true);
  if (MOPEN === m.id) openMatch(m.id, true);
}

/* ---------- Pass → Utveckling: säsongsöversikt ---------- */
function devHTML() {
  const R = ST.devRange || '8'; const to = todayStr();
  const from = R === 'all' ? '0000' : addDays(to, -7 * Number(R));
  const { m, last } = devMinutes(from, to);
  const tot = Object.values(m).reduce((a, b) => a + b, 0); const max = Math.max(1, ...Object.values(m));
  const lpf = lpStageFocus();
  const om = ownMatches(); const lastM = om[om.length - 1];
  let h = '<div class="dev"><p class="small muted">Hur ni har tränat jämfört med hur ni har spelat. Bygger på passen under Pass och betygen du sätter under <b>Vårt eget spel</b> i varje match.</p>';
  /* insikter */
  const ins = [];
  if (lastM) devFocus(lastM).forEach(st => { if (lastM.own[st] !== 'down') return; const since = devMinutes(lastM.date || from, to).m[st]; if (since < 20) ins.push(['bad', '<b>' + esc(st) + '</b> fick 👎 mot ' + esc(lastM.oppName || 'senaste motståndaren') + ' men har tränats ' + since + ' min sedan dess.', '<button type="button" class="btn sm primary" data-a="devMakeL" data-id="' + lastM.id + '" data-k="' + esc(st) + '">Skapa pass</button>']); });
  DEV_STAGES.forEach(x => { const d = lastTrained(x.stage); const gap = d ? days(d, to) : null; if (sessList().length >= 3 && (gap === null || gap >= 28)) ins.push(['warn', '<b>' + esc(x.stage) + '</b> ' + (d ? 'har inte tränats sedan ' + esc(fmtDate(d)) + ' (' + Math.round(gap / 7) + ' veckor).' : 'har inte tränats alls.'), '']); });
  /* effekt: skede som var dåligt, fick utvecklingspass och sedan betygsattes igen */
  om.forEach((a, i) => DEV_STAGES.forEach(x => {
    const st = x.stage; if (!a.own[st] || a.own[st] === 'up') return; const ds = devSessFor(a, st).filter(s => s.completedAt || (s.blocks || []).some(b => b.gjort && !b.gjort.hoppad)); if (!ds.length) return;
    const b = om.slice(i + 1).find(y => y.own[st]); if (!b) return;
    const better = rateNum(b.own[st]) > rateNum(a.own[st]), worse = rateNum(b.own[st]) < rateNum(a.own[st]);
    ins.push([better ? 'good' : worse ? 'bad' : 'info', '<b>' + esc(st) + '</b>: ' + RATE_IC[a.own[st]] + ' mot ' + esc(a.oppName || '–') + ' → ' + ds.length + ' genomförda pass → ' + RATE_IC[b.own[st]] + ' mot ' + esc(b.oppName || '–') + (better ? '. Betyget blev bättre – en ledtråd, inte ett bevis på att träningen gjorde skillnaden.' : worse ? '. Betyget blev sämre – titta på dina observationer innan du byter övning.' : '. Oförändrat betyg – fortsätt eller byt vinkel.'), '']);
  }));
  /* Tomt läge: kortet ”Så fylls Träningshistoriken på” förklarar redan vad som behövs */
  if (ins.length || om.length) h += '<section class="card dev-ins"><h3>Att tänka på</h3>' + (ins.length ? ins.slice(0, 8).map(([k, t, b]) => '<div class="ins ' + k + '"><i></i><p class="grow">' + t + '</p>' + b + '</div>').join('') : '<p class="small muted">' + (om.length ? 'Inget som sticker ut just nu. Fortsätt betygsätta efter matcherna.' : 'När du har betygsatt vårt eget spel efter en match (Match → öppna matchen → Vårt eget spel) visas här vad ni behöver träna och om det gav effekt.') + '</p>') + '</section>';
  /* minuter per skede */
  h += '<section class="card"><div class="spread"><h3>Tränat per skede</h3><div class="mini-seg">' + [['4', '4 v'], ['8', '8 v'], ['all', 'Allt']].map(([v, l]) => '<button type="button" data-a="devRange" data-v="' + v + '" class="' + (R === v ? 'on' : '') + '">' + l + '</button>').join('') + '</div></div>';
  h += '<p class="small muted num">' + tot + ' minuter i huvudövningar och spel' + (lpf.length ? '. ★ = läroplanens tyngdpunkt för ' + lpAge() + ' år' : '') + '.</p>';
  ['att', 'def', 'tra'].forEach(k => {
    h += '<div class="dev-g"><span class="label">' + PHASES[k].label + '</span>' + PHASES[k].stages.map(st => {
      const v = m[st]; const pct = tot ? Math.round(v / tot * 100) : 0; const lr = lastM && lastM.own[st];
      return '<div class="bar-r" title="' + esc(st) + ': ' + v + ' min (' + pct + ' %)"><span class="bar-l">' + (lpf.includes(st) ? '<b class="star" aria-label="Läroplanens tyngdpunkt">★</b> ' : '') + esc(devShort(st)) + '</span><span class="bar-t"><span class="bar-f ' + k + '" style="width:' + Math.max(v ? 3 : 0, v / max * 100) + '%"></span></span><span class="bar-v num">' + v + '<small> min</small></span><span class="bar-m" aria-label="Senaste matchbetyg">' + (lr ? RATE_IC[lr] : '') + '</span></div>';
    }).join('') + '</div>';
  });
  h += '<p class="tiny muted">Ikonen till höger är betyget från senaste bedömda matchen' + (lastM ? ' (' + esc(lastM.oppName || fmtDate(lastM.date)) + ')' : '') + '.</p></section>';
  /* matcher */
  if (om.length) {
    const L = om.slice(-6);
    h += '<section class="card"><h3>Vårt spel match för match</h3><div class="mt-wrap"><table class="mt"><thead><tr><th>Skede</th>' + L.map(x => '<th><button type="button" class="linkb" data-a="devOpenM" data-id="' + x.id + '">' + esc((x.oppName || '–').slice(0, 10)) + '</button><small>' + esc(x.date ? x.date.slice(5).replace('-', '/') : '') + '</small></th>').join('') + '</tr></thead><tbody>' +
      DEV_STAGES.map(x => '<tr><th><span class="dev-dot ' + DEV_PH(x.stage) + '"></span>' + esc(devShort(x.stage)) + '</th>' + L.map(y => '<td>' + (y.own[x.stage] ? '<span title="' + RATE_TXT[y.own[x.stage]] + '">' + RATE_IC[y.own[x.stage]] + '</span>' : '<span class="muted">·</span>') + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></section>';
  }
  return h + '</div>';
}
const __planTab28 = planTabHTML;
planTabHTML = function () {
  const devBtn = on => '<button type="button" data-a="planSub" data-v="dev" class="' + (on ? 'on' : '') + '">Utveckling</button>';
  const addBtn = (h, on) => { const i = h.indexOf('<div class="seg'); if (i < 0) return h; const j = h.indexOf('</div>', i); return h.slice(0, j) + devBtn(on) + h.slice(j); };
  if (ST.planSub !== 'dev') return addBtn(__planTab28.apply(this, arguments), false);
  ST.planSub = 'pass'; let h; try { h = __planTab28.apply(this, arguments); } finally { ST.planSub = 'dev'; }
  const i = h.indexOf('<div class="seg'); if (i < 0) return h + devHTML(); const j = h.indexOf('</div>', i) + 6;
  return addBtn(h.slice(0, i) + h.slice(i, j).replace(/ class="on"/g, ' class=""'), true) + devHTML();
};
Object.assign(A, {
  ownRate: el => { const m = curM(); if (!m) return; m.own = m.own || {}; const k = el.dataset.k; m.own[k] = m.own[k] === el.dataset.v ? '' : el.dataset.v; reM(); },
  devMake: el => { const m = curM(); if (!m || el.disabled) return; el.disabled = true; el.textContent = 'Bygger…'; devMake(m, el.dataset.k); },
  devMakeL: el => { const m = MX.matches[el.dataset.id]; if (!m || el.disabled) return; el.disabled = true; el.textContent = 'Bygger…'; devMake(m, el.dataset.k); },
  devRange: el => { ST.devRange = el.dataset.v; persist(); render(); },
  devOpenM: el => openMatch(el.dataset.id),
});

/* AI:n får också veta vad som inte fungerade i senaste matchen */
const __reflPrompt28 = reflPromptText;
reflPromptText = function () {
  const base = __reflPrompt28(); const om = ownMatches(); const L = om[om.length - 1]; if (!L) return base;
  const bad = DEV_STAGES.filter(x => L.own[x.stage] === 'down').map(x => x.stage), good = DEV_STAGES.filter(x => L.own[x.stage] === 'up').map(x => x.stage);
  if (!bad.length && !good.length) return base;
  return base + '\n\nSENASTE MATCHEN (' + (L.date || '') + '): ' + (bad.length ? 'fungerade dåligt i ' + bad.join(', ') + '. ' : '') + (good.length ? 'fungerade bra i ' + good.join(', ') + '.' : '') + ' Väg in detta om tränarens behov är allmänt.';
};

