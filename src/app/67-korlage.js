/* ===== Körläget håller när verkligheten avviker från planen =====
 * 1. Stäng timern betyder inte börja om. Läget sparas och passet visar ”Fortsätt block 2” med tiden som är kvar.
 *    ”Börja om från block 1” är ett eget val. Bara Avsluta och Markera passet som genomfört tar bort det sparade läget.
 * 2. I timern: ”Hoppa över blocket” och ”Byt övning”. Går blocket inte ihop med dagens trupp (för få spelare eller
 *    målvakter) visas valen direkt överst, innan tränaren startar. Ersättarna rangordnas efter syftet (blockSyfte).
 * 3. Efteråt: varje block är Körd, Anpassad eller Hoppades över. Reflektionen frågar först vad som blev av passet och
 *    ber bara om betyg på block som kördes. ”Spara en snabb anteckning” hoppar över genomgången block för block. */

/* ---------- 1. Fortsätt där du var ---------- */
let RUN_SLUT = false;
function runSparat(sid) {
  let d = null; try { d = JSON.parse(localStorage.getItem(RUN_KEY) || 'null'); } catch (e) { }
  if (!d || !d.sid || (sid && d.sid !== sid)) return null;
  const s = SESS[d.sid];
  if (!s || s.removed || !s.blocks || !s.blocks[d.i] || Date.now() - (d.at || 0) > RUN_MAX_MS) return null;
  return d;
}
function runKvar(d) { let left = Number(d.left) || 0; if (d.running) left -= Math.max(0, Date.now() - (Number(d.last) || Date.now())) / 1000; return Math.max(0, left); }
function runGlom() { try { localStorage.removeItem(RUN_KEY); } catch (e) { } }
function runSlut() { RUN_SLUT = true; try { runClose(); } finally { RUN_SLUT = false; } runGlom(); }

const __runSpara67 = runSpara;
runSpara = function () { if (!RUN && !RUN_SLUT) return; return __runSpara67.apply(this, arguments); };
const __runAterstall67 = runAterstall;
runAterstall = function () { const d = runSparat(); if (d && d.stangd) return false; return __runAterstall67.apply(this, arguments); };
const __runClose67 = runClose;
runClose = function () {
  const snap = RUN && !RUN_SLUT ? { sid: RUN.sid, i: RUN.i, left: RUN.left, running: RUN.running, done: RUN.done, warned: !!RUN.warned, last: RUN.running ? RUN.last : Date.now() } : null;
  const r = __runClose67.apply(this, arguments);
  if (snap) {
    try { localStorage.setItem(RUN_KEY, JSON.stringify(Object.assign(snap, { at: Date.now(), stangd: true }))); } catch (e) { }
    try { if (SOPEN === snap.sid) openSess(snap.sid, true); else if (ST.view === 'today') render(); } catch (e) { }
  }
  return r;
};
function runFortsatt(sid) {
  const d = runSparat(sid); if (!d) return __runStart67(sid);
  try { localStorage.setItem(RUN_KEY, JSON.stringify(Object.assign({}, d, { stangd: false }))); } catch (e) { }
  runAterstall();
}
const __runStart67 = runStart;
runStart = function (sid, nyStart) {
  if (!RUN && !nyStart && runSparat(sid)) { runFortsatt(sid); return; }
  if (nyStart && runSparat(sid)) runGlom();
  return __runStart67.call(this, sid);
};
const __finish67 = A.workspaceFinish;
A.workspaceFinish = function () { RUN_SLUT = true; try { return __finish67.apply(this, arguments); } finally { RUN_SLUT = false; if (!RUN) runGlom(); } };

function fortsattText(s, d) { const k = runKvar(d); return 'Fortsätt block ' + (d.i + 1) + ' av ' + s.blocks.length; }
function fortsattTid(d) { const k = runKvar(d); return d.done || k <= 0 ? 'tiden är ute' : mmss(k) + ' kvar' + (d.running ? '' : ', pausad'); }
const __sessHTML67 = sessHTML;
sessHTML = function (s) {
  let h = __sessHTML67.apply(this, arguments);
  const d = s && !(RUN && RUN.sid === s.id) ? runSparat(s.id) : null; if (!d) return h;
  h = h.replace('>▶ Kör passet med timer</button>', '>▶ ' + esc(fortsattText(s, d)) + '</button>');
  const kort = '<div class="kl-pagar-kort card" role="status"><p><b>Passet pågår:</b> block ' + (d.i + 1) + ' av ' + s.blocks.length + ', ' + esc(s.blocks[d.i].ex.name) + ', ' + fortsattTid(d) + '.</p>'
    + '<div class="kl-knappar"><button type="button" class="btn primary" data-a="runSess">▶ Fortsätt block ' + (d.i + 1) + '</button><button type="button" class="btn" data-a="runBorjaOm">Börja om från block 1</button></div></div>';
  const i = h.indexOf('<div class="of-section-head"><h2>Passets upplägg');
  h = i >= 0 ? h.slice(0, i) + kort + h.slice(i) : h.replace('<div class="sess-actions">', kort + '<div class="sess-actions">');
  h = h.replace(/(data-a="runSess"[^>]*>[\s\S]*?<span>)Kör passet <small>[^<]*<\/small>/, '$1' + esc(fortsattText(s, d)).replace(' av ' + s.blocks.length, ''));
  return h;
};
const __todayPasses67 = workspaceTodayPasses;
workspaceTodayPasses = function (passes) {
  let h = __todayPasses67.apply(this, arguments);
  const d = runSparat(); const s = d && SESS[d.sid]; if (!s || (RUN && RUN.sid === s.id)) return h;
  const m = 'data-a="workspaceRun" data-id="' + esc(s.id) + '" aria-label="Kör passet: ';
  if (h.includes(m)) h = h.replace(m, 'data-a="workspaceRun" data-id="' + esc(s.id) + '" aria-label="' + esc(fortsattText(s, d)) + ': ')
    .replace('<div class="of-pass-actions"><button type="button" class="of-pass-run" data-a="workspaceRun" data-id="' + esc(s.id) + '"',
      '<p class="kl-pagar">Pågår: ' + esc(fortsattText(s, d).replace('Fortsätt ', '')) + ', ' + fortsattTid(d) + '</p><div class="of-pass-actions"><button type="button" class="of-pass-run" data-a="workspaceRun" data-id="' + esc(s.id) + '"');
  return h;
};

/* ---------- 2. Hoppa över och byt övning i timern ---------- */
function runTrupp(s) { const n = s.players || ST.n; return { n, gk: sessionGoalkeepers(s, n) }; }
function runGarInte(s, b) { const t = runTrupp(s); return sessionBlockSetup(b.ex, t.n, t.gk).review && !b.korAnda; }
function bytForslag(s, i) {
  const b = s.blocks[i]; const t = runTrupp(s);
  const used = new Set(s.blocks.map(x => x.ex.basedOn).filter(Boolean));
  try { return attendanceAlternatives(b, t, used); } catch (e) { return []; }
}
const __renderRun67 = renderRun;
renderRun = function () {
  __renderRun67.apply(this, arguments);
  if (!RUN) return; const s = SESS[RUN.sid]; const b = s && s.blocks[RUN.i]; const root = $('#run-root'); if (!b || !root) return;
  const t = runTrupp(s); const setup = sessionBlockSetup(b.ex, t.n, t.gk); const sista = RUN.i === s.blocks.length - 1;
  let panel = '';
  if (RUN.byt) {
    const L = RUN.bytLista || (RUN.bytLista = bytForslag(s, RUN.i));
    panel = '<section class="kl-panel" aria-labelledby="kl-byt-h"><h3 id="kl-byt-h">Byt ' + esc(b.ex.name) + ' mot</h3>'
      + (L.length ? '<div class="kl-alt">' + L.map(ex => '<button type="button" class="kl-alt-b" data-a="runBytTill" data-id="' + esc(ex.id) + '"><b>' + esc(ex.name) + '</b><small>' + esc([ex.type, groupsFor(ex, t.n).g > 1 ? groupsFor(ex, t.n).g + ' grupper' : ''].filter(Boolean).join(' · ')) + '</small></button>').join('') + '</div>'
        : '<p>Ingen övning i banken med samma syfte går ihop med ' + t.n + ' spelare och ' + t.gk + ' MV. Hoppa över blocket eller kör det anpassat.</p>')
      + '<div class="kl-knappar"><button type="button" class="run-b" data-a="runBytAvbryt">Avbryt</button><button type="button" class="run-b" data-a="runHoppa">Hoppa över blocket</button></div></section>';
  } else if (b.skipPlan) {
    panel = '<section class="kl-panel kl-varn" role="alert"><h3>Ni valde att hoppa över det här blocket</h3><p>Valet gjordes vid återbud.</p>'
      + '<div class="kl-knappar"><button type="button" class="run-b main" data-a="runHoppa">Hoppa över blocket</button><button type="button" class="run-b" data-a="runKorAnda">Kör ändå</button></div></section>';
  } else if (setup.review && !b.korAnda) {
    panel = '<section class="kl-panel kl-varn" role="alert"><h3>Blocket går inte ihop med dagens trupp</h3><p>Ni är ' + t.n + ' spelare, varav ' + t.gk + ' MV.</p>' + (setup.goalkeepers || '<p>Övningen är gjord för ett annat antal spelare än ni är idag.</p>')
      + '<div class="kl-knappar"><button type="button" class="run-b main" data-a="runBytOppna">Byt övning</button><button type="button" class="run-b" data-a="runHoppa">Hoppa över blocket</button><button type="button" class="run-b" data-a="runKorAnda">Kör ändå</button></div></section>';
  }
  const top = root.querySelector('.run-top'); if (panel && top) top.insertAdjacentHTML('afterend', panel);
  const ctl = root.querySelector('.run-ctl');
  if (ctl) ctl.insertAdjacentHTML('afterend', '<div class="kl-rad">'
    + (RUN.byt ? '' : '<button type="button" class="kl-b" data-a="runBytOppna">Byt övning</button>')
    + '<button type="button" class="kl-b" data-a="runHoppa">Hoppa över blocket</button>'
    + (sista && !RUN.done ? '<button type="button" class="kl-b" data-a="runAvsluta">Avsluta passet</button>' : '') + '</div>');
  const nb = s.blocks[RUN.i + 1]; const nx = root.querySelector('.run-next');
  if (nb && nx) { const v = nb.skipPlan ? 'Ska hoppas över' : runGarInte(s, nb) ? 'Går inte ihop med dagens trupp' : ''; if (v) nx.insertAdjacentHTML('beforeend', '<span class="kl-nv">' + v + '</span>'); }
};
function avslutaPassIKor() {
  const s = SESS[RUN.sid]; if (!s) return; const b = s.blocks[RUN.i];
  if (b && !(b.gjort && b.gjort.hoppad)) gjortRegistrera(RUN.i, RUN.done);
  let ej = 0; s.blocks.forEach(x => { if (!x.gjort) { x.gjort = { hoppad: true, at: Date.now() }; ej++; } });
  s.gjortPerBlock = true; s.completedAt = Date.now(); saveSess(s);
  runSlut(); render(); if (SOPEN === s.id) openSess(s.id, true);
  const hopp = s.blocks.filter(x => x.gjort && x.gjort.hoppad).length;
  toast('Passet är genomfört' + (hopp ? '. ' + hopp + (hopp === 1 ? ' block kördes inte.' : ' block kördes inte.') : '.'));
}
Object.assign(A, {
  runBorjaOm: () => { const s = curSess(); if (s) runStart(s.id, true); },
  runHoppa: () => {
    if (!RUN) return; const s = SESS[RUN.sid]; const b = s && s.blocks[RUN.i]; if (!b) return;
    b.gjort = { hoppad: true, at: Date.now() }; delete b.skipPlan; s.gjortPerBlock = true; saveSess(s);
    RUN.byt = false; RUN.bytLista = null;
    if (RUN.i < s.blocks.length - 1) {
      const was = RUN.running; RUN.done = false; RUN.left = b.min * 60;   /* så att timern inte registrerar blocket som kört */
      runGo(RUN.i + 1); if (was) { RUN.running = false; A.runToggle(); }
      toast('Hoppade över ' + b.ex.name);
    } else avslutaPassIKor();
  },
  runAvsluta: () => { if (RUN) avslutaPassIKor(); },
  runKorAnda: () => { if (!RUN) return; const s = SESS[RUN.sid]; const b = s && s.blocks[RUN.i]; if (!b) return; delete b.skipPlan; b.korAnda = true; saveSess(s); renderRun(); },
  runBytOppna: () => { if (!RUN) return; RUN.byt = true; RUN.bytLista = null; renderRun(); $('#run-root .kl-alt-b, #run-root [data-a="runBytAvbryt"]')?.focus(); },
  runBytAvbryt: () => { if (!RUN) return; RUN.byt = false; RUN.bytLista = null; renderRun(); },
  runBytTill: el => {
    if (!RUN) return; const s = SESS[RUN.sid]; const b = s && s.blocks[RUN.i]; const ex = (RUN.bytLista || []).find(x => x.id === el.dataset.id); if (!b || !ex) return;
    const old = b.ex.name; b.byttIKor = b.byttIKor || old; b.ex = snapEx(ex); b.note = ''; delete b.skipPlan; delete b.korAnda;
    saveSess(s); RUN.byt = false; RUN.bytLista = null; renderRun(); toast('Bytte ' + old + ' mot ' + ex.name);
  },
});

/* ---------- 3. Reflektion om det som faktiskt kördes ---------- */
function reflLista(s) { return s.blocks.map((b, i) => i).filter(i => ['kord', 'anpassad'].includes(RF.st[s.blocks[i].id])); }
function reflAktuell(s) { const L = reflLista(s); return RF.i >= 1 && RF.i <= L.length ? s.blocks[L[RF.i - 1]] : null; }
function reflSparaStatus(s) {
  let andrat = false;
  s.blocks.forEach(b => {
    const st = RF.st[b.id]; if (!st || blockStatus(s, b) === st) return;
    b.gjort = st === 'hoppad' ? { hoppad: true, at: Date.now() } : { min: b.gjort && !b.gjort.hoppad && b.gjort.min != null ? b.gjort.min : b.min, at: Date.now(), st };
    andrat = true;
  });
  if (andrat || !s.gjortPerBlock) s.blocks.forEach(b => { if (!b.gjort && gjortStatus(s, b) === 'gjort') b.gjort = { min: b.min, at: Date.now() }; });
  s.gjortPerBlock = true; s.completedAt = s.completedAt || Date.now();
}
function reflStatusText(s) { return s.blocks.filter(b => RF.st[b.id] === 'hoppad').map(b => b.ex.name + ': kördes inte').join('. '); }
reflWizHTML = function () {
  const s = SESS[RF.sid]; const L = reflLista(s); const M = L.length; const N = M + 2;
  let h = '<div class="rwiz" role="dialog" aria-modal="true" aria-label="Reflektion efter träningen"><div class="rwiz-in"><div class="rw-top"><button type="button" class="btn sm ghost" data-a="reflClose">Stäng</button><div class="rw-prog">' + Array.from({ length: N }, (_, k) => '<span class="' + (k < RF.i ? 'd' : k === RF.i ? 'c' : '') + '"></span>').join('') + '</div></div>';
  if (RF.i === 0) {
    const okand = s.blocks.filter(b => !RF.st[b.id]).length;
    h += '<span class="label">Först</span><h2>Vad blev av passet?</h2><p class="small muted">Du får bara frågor om block som kördes.</p><ul class="rw-st">'
      + s.blocks.map(b => { const v = RF.st[b.id] || ''; return '<li><span class="rw-st-n"><b>' + esc(b.ex.name) + '</b><small>' + esc(kindName(b.kind)) + ' · ' + b.min + ' min</small></span><span class="gj-seg" role="group" aria-label="Vad blev av ' + esc(b.ex.name) + '?">'
        + ['kord', 'anpassad', 'hoppad'].map(x => '<button type="button" class="gj-sb' + (v === x ? ' on' : '') + '" aria-pressed="' + (v === x) + '" data-a="rfSt" data-bid="' + esc(b.id) + '" data-st="' + x + '">' + STATUS_NAMN[x] + '</button>').join('') + '</span></li>'; }).join('') + '</ul>';
    if (okand) h += '<p class="small muted">' + okand + (okand === 1 ? ' block är inte markerat.' : ' block är inte markerade.') + ' <button type="button" class="linkb" data-a="rfAllaKorda">Markera resten som körda</button></p>';
    if (RF.snabb) {
      h += '<div class="rw-txt"><label for="rf-snabb" class="small"><b>Snabb anteckning om passet</b></label><textarea id="rf-snabb" rows="3" maxlength="600" placeholder="T.ex. bara sex kom, vi körde spel hela andra halvan">' + esc(RF.snabbTxt || '') + '</textarea>' + micHTML('#rf-snabb') + '</div>';
      h += '<div class="rw-nav"><button type="button" class="btn" data-a="rfSnabb">Avbryt</button><button type="button" class="btn primary" data-a="rfSnabbSpara">Spara anteckningen</button></div>';
    } else {
      h += '<div class="rw-nav"><button type="button" class="btn" data-a="rfSnabb">Spara en snabb anteckning</button><button type="button" class="btn primary" data-a="rfNext"' + (okand ? ' disabled' : '') + '>' + (M ? 'Betygsätt ' + M + ' körda block ›' : 'Nästa ›') + '</button></div>';
    }
    return h + '</div></div>';
  }
  if (RF.i <= M) {
    const b = s.blocks[L[RF.i - 1]]; const it = RF.items[b.id] || (RF.items[b.id] = { r: '', tags: [], text: '' });
    h += '<span class="label">Block ' + RF.i + ' av ' + M + ' som kördes · ' + esc(kindName(b.kind)) + (RF.st[b.id] === 'anpassad' ? ' · anpassat' : '') + '</span><h2>' + esc(b.ex.name) + '</h2>'
      + (b.byttIKor ? '<p class="small muted">Bytt från ' + esc(b.byttIKor) + ' under passet</p>' : '') + '<div class="rw-img">' + thumbSVG(b.ex) + '</div>';
    h += rateHTML('rfRate', it.r);
    h += '<div class="chips rw-tags">' + RTAGS.map(([k, l]) => '<button type="button" class="chip' + (it.tags.includes(k) ? ' on' : '') + '" data-a="rfTag" data-k="' + k + '" aria-pressed="' + it.tags.includes(k) + '">' + l + '</button>').join('') + '</div>';
    h += '<div class="rw-txt"><textarea id="rf-text" rows="3" maxlength="500" placeholder="Vad fungerade? Vad fungerade mindre bra?">' + esc(it.text) + '</textarea>' + micHTML('#rf-text') + '</div>' + DICT_TIP;
  } else {
    h += '<span class="label">Sist</span><h2>Hur tungt var passet för spelarna?</h2><p class="small muted">1 = mycket lätt, 10 = maximalt. Används för att varna om veckan blir för tung inför match.</p><div class="rpe">' + Array.from({ length: 10 }, (_, k) => '<button type="button" class="rpe-b' + (RF.rpe === k + 1 ? ' on' : '') + '" data-a="rfRpe" data-v="' + (k + 1) + '">' + (k + 1) + '</button>').join('') + '</div>';
    h += '<div class="rw-txt"><textarea id="rf-gen" rows="2" maxlength="500" placeholder="Något mer om passet? (valfritt)">' + esc(RF.gen || '') + '</textarea>' + micHTML('#rf-gen') + '</div>';
  }
  h += '<div class="rw-nav"><button type="button" class="btn" data-a="rfPrev">‹ Tillbaka</button><button type="button" class="btn primary" data-a="rfNext">' + (RF.i <= M ? 'Nästa ›' : 'Klar') + '</button></div></div></div>';
  return h;
};
rfCapture = function () {
  if (!RF) return; const s = SESS[RF.sid]; const b = reflAktuell(s); const t = $('#rf-text');
  if (t && b && RF.items[b.id]) RF.items[b.id].text = t.value.trim();
  const g = $('#rf-gen'); if (g) RF.gen = g.value.trim();
  const q = $('#rf-snabb'); if (q) RF.snabbTxt = q.value.trim();
};
function reflAvsluta(s, toastTxt) {
  RF = null; renderRefl();
  if (SOPEN !== s.id) { if (ST.view !== 'plan') { ST.view = 'plan'; ST.planSub = 'pass'; persist(); render(); } openSess(s.id); } else openSess(s.id, true);
  toast(toastTxt);
}
Object.assign(A, {
  reflStart: el => {
    const s = SESS[el.dataset.id]; if (!s || !s.blocks.length) return; const R = s.refl || {}; const st = {};
    s.blocks.forEach(b => { const x = blockStatus(s, b) || (b.skipPlan ? 'hoppad' : ''); if (x) st[b.id] = x; });
    RF = { sid: s.id, i: 0, items: clone(R.items || {}), rpe: s.rpe || 0, gen: s.reflNote || '', st, snabb: false, snabbTxt: '' }; renderRefl();
  },
  rfSt: el => { rfCapture(); RF.st[el.dataset.bid] = el.dataset.st; renderRefl(); $('[data-a="rfSt"][data-bid="' + el.dataset.bid + '"][data-st="' + el.dataset.st + '"]')?.focus(); },
  rfAllaKorda: () => { rfCapture(); const s = SESS[RF.sid]; s.blocks.forEach(b => { if (!RF.st[b.id]) RF.st[b.id] = 'kord'; }); renderRefl(); },
  rfSnabb: () => { rfCapture(); RF.snabb = !RF.snabb; renderRefl(); if (RF.snabb) $('#rf-snabb')?.focus(); },
  rfSnabbSpara: () => {
    rfCapture(); const s = SESS[RF.sid]; const txt = RF.snabbTxt || '';
    if (!txt) { toast('Skriv anteckningen först'); $('#rf-snabb')?.focus(); return; }
    reflSparaStatus(s);
    s.refl = { done: true, quick: true, at: Date.now(), items: {}, props: [], summary: '' }; s.reflNote = txt;
    s.reflection = 'Snabb anteckning: ' + txt + (reflStatusText(s) ? '. ' + reflStatusText(s) : '');
    saveSess(s); reflAvsluta(s, 'Anteckningen är sparad');
  },
  rfRate: el => { const s = SESS[RF.sid]; const b = reflAktuell(s); if (!b) return; const it = RF.items[b.id]; it.r = it.r === el.dataset.v ? '' : el.dataset.v; rfCapture(); renderRefl(); },
  rfTag: el => { rfCapture(); const s = SESS[RF.sid]; const b = reflAktuell(s); if (!b) return; const it = RF.items[b.id]; const k = el.dataset.k; it.tags = it.tags.includes(k) ? it.tags.filter(x => x !== k) : it.tags.concat(k); renderRefl(); },
  rfPrev: () => { rfCapture(); RF.i = Math.max(0, RF.i - 1); renderRefl(); },
  rfNext: () => {
    rfCapture(); const s = SESS[RF.sid]; const L = reflLista(s); const M = L.length;
    if (RF.i === 0 && s.blocks.some(b => !RF.st[b.id])) return;
    if (RF.i <= M) { RF.i++; renderRefl(); return; }
    reflSparaStatus(s);
    const korda = new Set(L.map(i => s.blocks[i].id)); const items = {}; Object.keys(RF.items).forEach(k => { if (korda.has(k)) items[k] = RF.items[k]; });
    s.refl = { done: true, at: Date.now(), items, props: [], summary: '' }; s.rpe = RF.rpe || s.rpe || 0; s.reflNote = RF.gen;
    s.reflection = s.blocks.map(b => {
      if (!korda.has(b.id)) return b.ex.name + ': kördes inte';
      const it = items[b.id] || {}; return b.ex.name + (RF.st[b.id] === 'anpassad' ? ' (anpassad)' : '') + ': ' + (RATE.find(x => x[0] === it.r) || [0, 0, 'ej bedömd'])[2] + ((it.tags || []).length ? ' (' + it.tags.map(t => RTAGS.find(x => x[0] === t)[1]).join(', ') + ')' : '') + (it.text ? ' – ' + it.text : '');
    }).join('. ') + (RF.gen ? '. ' + RF.gen : '');
    saveSess(s); reflAvsluta(s, !M ? 'Tack! Reflektionen är sparad' : NO_AI ? 'Tack! Reflektionen är sparad' : 'Tack! AI:n gör nya versioner av övningarna');
    if (M) processRefl(s);
  },
});

(function () {
  const css = document.createElement('style');
  css.textContent = '.kl-panel{margin:12px 0;padding:14px 16px;border-radius:14px;background:rgba(255,255,255,.96);color:#13241B;text-align:left}.kl-panel h3{margin:0 0 4px;font-size:18px}.kl-panel p{margin:0 0 8px}'
    + '.kl-varn{border:3px solid #E0A100}.kl-knappar{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.kl-panel .run-b{min-height:44px;font-size:16px;font-weight:700;padding:8px 18px;color:#13241B;background:#fff;border:2px solid #C9CEC4}.kl-panel .run-b.main{background:var(--knapp,#C44D16);border-color:var(--knapp,#C44D16);color:#fff}'
    + '.kl-alt{display:grid;gap:8px}.kl-alt-b{display:grid;gap:2px;text-align:left;font:inherit;padding:10px 12px;min-height:44px;border-radius:12px;border:2px solid #C9CEC4;background:#fff;color:#13241B;cursor:pointer}.kl-alt-b small{color:#56645B}'
    + '.kl-rad{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.kl-b{font:inherit;font-size:14px;font-weight:600;min-height:44px;padding:8px 16px;border-radius:999px;border:2px solid rgba(255,255,255,.55);background:transparent;color:inherit;cursor:pointer}'
    + '.kl-nv{display:block;font-size:13px;font-weight:700;color:#FFD66B}.kl-tid{font-weight:500;opacity:.85}.kl-pagar-kort{margin:12px 0;padding:12px 14px;border:2px solid var(--knapp,#C44D16)}.kl-pagar-kort p{margin:0 0 8px}.kl-pagar{margin:6px 0;font-size:13px;font-weight:700;color:var(--knapp2,#A93F0E)}'
    + '.rw-st{list-style:none;padding:0;margin:12px 0;display:grid;gap:10px}.rw-st li{display:flex;gap:8px 12px;align-items:center;justify-content:space-between;flex-wrap:wrap}.rw-st-n{display:grid}.rw-st-n small{color:var(--muted,#56645B)}';
  document.head.appendChild(css);
})();
