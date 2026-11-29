/* ============ v12: mobilvänlighet, liknande övningar, visuell matchplan, skarpare AI ============ */
function sharp(n, sf) {
  const s = sfOf(sf || ST.spelform);
  return 'KRAV PÅ SVARET: Var konkret och användbar direkt på planen. Ange mått i meter, hur många per lag eller grupp, antal touch, tider och poängregler. Anpassa till ' + (n || ST.n) + ' spelare och åldern ' + (s ? s[2] + ' (' + s[1] + ', matchplan ' + s[3] + ')' : ST.age) + '. Skriv inga allmänna råd ("var aggressiva", "kommunicera mer") utan att säga exakt vem som gör vad, var och när.';
}
function cleanArrows(a) {
  const cl = (v, mx) => Math.max(2, Math.min(mx, Number(v) || 0));
  return (Array.isArray(a) ? a : []).filter(x => x && Array.isArray(x.from) && Array.isArray(x.to)).slice(0, 5).map(x => ({ type: x.type === 'protect' ? 'protect' : 'beat', from: [cl(x.from[0], 66), cl(x.from[1], 103)], to: [cl(x.to[0], 66), cl(x.to[1], 103)], label: String(x.label || '').slice(0, 12) }));
}

/* ---------- Visuell matchplan ---------- */
function ourFormOf(m) {
  const code = String((m.plan && m.plan.formation) || '').trim().split(/\s/)[0];
  return formsOf(m.sf).find(f => f.code === code) || formsOf(m.sf).find(f => code && f.label.startsWith(code)) || formsOf(m.sf)[0];
}
function planArrows(m) {
  if (m.plan && (m.plan.arrows || []).length) return m.plan.arrows;
  const F = m.fd; const gk = hasGk(m.sf); const out = [];
  const back = F.rows[0] || 3; const pos = F.pos.slice(gk ? 1 : 0);
  const ys = [...new Set(pos.map(p => Math.round(p.y)))].sort((a, b) => a - b);
  if (back <= 3) { out.push({ type: 'beat', from: [12, 52], to: [7, 14], label: 'kant' }); out.push({ type: 'beat', from: [56, 52], to: [61, 14], label: 'kant' }); }
  else { const mid = ys.length > 1 ? (ys[0] + ys[1]) / 2 : 30; out.push({ type: 'beat', from: [34, 62], to: [22, mid], label: 'mellan' }); out.push({ type: 'beat', from: [34, 62], to: [46, mid], label: 'mellan' }); }
  const dg = (m.danger || []).filter(d => d.dot != null).map(d => (m[d.w || 'fd'].pos || [])[d.dot]).filter(Boolean);
  const thr = dg.length ? dg : [pos.slice().sort((a, b) => b.y - a.y)[0]].filter(Boolean);
  thr.slice(0, 2).forEach(p => out.push({ type: 'protect', from: [p.x, p.y], to: [p.x + (34 - p.x) * 0.4, Math.min(100, p.y + 26)], label: 'stäng' }));
  return out;
}
function planSVG(m, big) {
  const our = ourFormOf(m); const gk = hasGk(m.sf);
  const ours = rowsToPos(our.rows, gk, 'att').map(p => ({ x: p.x, y: 105 - p.y }));
  const theirs = m.fd.pos; const marks = {}; (m.danger || []).forEach(d => { if (d.dot != null && (d.w || 'fd') === 'fd') marks[d.dot] = d.nr || '!'; });
  const arrows = planArrows(m);
  let s = '<svg class="fsvg plan-svg' + (big ? ' big' : '') + '" viewBox="-1 -2 70 109" role="img" aria-label="Matchplanen på planen"><defs><marker id="mpb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#FFE45C"/></marker><marker id="mpp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#FF3B30"/></marker></defs>' + PITCH_P;
  const dot = (p, i, col, lab, gkDot, mk) => '<g transform="translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')">' + (mk ? '<circle r="4.8" fill="none" stroke="#FF3B30" stroke-width="1"/>' : '') + '<circle r="3" fill="' + (gkDot ? 'var(--cone)' : col) + '" stroke="#fff" stroke-width=".5"/><text y="1.1" font-size="2.8" text-anchor="middle" fill="' + (gkDot ? '#000' : '#fff') + '" font-weight="700">' + esc(lab) + '</text></g>';
  theirs.forEach((p, i) => s += dot(p, i, 'var(--bib-b)', marks[i] || String(i + 1), gk && i === 0, marks[i]));
  ours.forEach((p, i) => s += dot(p, i, 'var(--bib-a)', String(i + 1), gk && i === 0));
  arrows.forEach((a, i) => {
    const col = a.type === 'protect' ? '#FF3B30' : '#FFE45C'; const mx = (a.from[0] + a.to[0]) / 2, my = (a.from[1] + a.to[1]) / 2;
    const cx = mx + (a.to[1] - a.from[1]) * 0.12, cy = my - (a.to[0] - a.from[0]) * 0.12;
    s += '<path class="pa" style="animation-delay:' + (i * 0.35) + 's" d="M' + a.from[0].toFixed(1) + ' ' + a.from[1].toFixed(1) + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + a.to[0].toFixed(1) + ' ' + a.to[1].toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="' + (a.type === 'protect' ? '2 1.4' : '0') + '" marker-end="url(#' + (a.type === 'protect' ? 'mpp' : 'mpb') + ')"/>';
    if (a.label) s += '<text x="' + cx.toFixed(1) + '" y="' + cy.toFixed(1) + '" font-size="2.8" fill="#fff" stroke="rgba(0,0,0,.6)" stroke-width=".5" paint-order="stroke" text-anchor="middle" font-weight="700">' + esc(a.label) + '</text>';
  });
  s += '<text x="66" y="4" font-size="2.6" fill="#fff" opacity=".8" text-anchor="end">deras mål</text><text x="66" y="103" font-size="2.6" fill="#fff" opacity=".8" text-anchor="end">vårt mål</text>';
  return s + '</svg>';
}
function planVisHTML(m) {
  if (!m.plan) return '';
  const our = ourFormOf(m);
  return '<div class="plan-vis"><div class="spread"><span class="label">Matchplanen på planen</span><button type="button" class="btn sm" data-a="planBig">Visa stort</button></div><div class="ffield">' + planSVG(m) + '</div><p class="tiny muted plan-leg"><span class="lg-o"></span>Vi (' + esc(our.label) + ') <span class="lg-b"></span>De (' + esc(m.fd.label) + ') <span class="lg-y"></span>Så slår vi dem <span class="lg-r"></span>Hot vi stänger</p></div>';
}
const __planHTML12 = planHTML;
planHTML = function (m) {
  const h = __planHTML12(m); if (!m.plan) return h;
  const re = /<div class="row" style="gap:8px"><button type="button" class="btn[^"]*" data-a="planOk"/; const i = h.search(re);
  return i >= 0 ? h.slice(0, i) + planVisHTML(m) + h.slice(i) : h + planVisHTML(m);
};
function planBig(m) {
  const P = m.plan; const li = a => (a || []).map(x => '<li>' + esc(x) + '</li>').join('');
  $('#run-root').innerHTML = '<div class="run plan-full" role="dialog" aria-label="Matchplan"><div class="run-in"><div class="run-top"><button type="button" class="run-x" data-a="planBigClose">Stäng</button><span class="run-k">Matchplan mot ' + esc(m.oppName || 'motståndaren') + '</span></div><div class="pf-grid"><div class="pf-field">' + planSVG(m, true) + '</div><div class="pf-txt"><div class="board-k">Så slår vi dem</div><ol class="board-ul">' + li(P.beat) + '</ol><div class="board-k">Så skyddar vi oss</div><ol class="board-ul">' + li(P.protect) + '</ol></div></div></div></div>';
  document.body.style.overflow = 'hidden';
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => planBig.lock = l).catch(() => { }); } catch (e) { }
}

/* ---------- Visa liknande ---------- */
function similarOf(ex, n) {
  const b0 = ex.fromBank ? bankById(ex.basedOn) : null; const st = ex.stage, c = exCat(ex);
  const score = b => (b.stage === st ? 3 : 0) + (catOf(b) === c ? 2 : 0) + (FITS(b, n) ? 2 : 0) + (b0 && b.type === b0.type ? 1 : 0) + (b0 && b.ages === b0.ages ? 0.5 : 0);
  return BANK.filter(b => !b0 || b.id !== b0.id).map(b => [b, score(b)]).filter(x => x[1] >= 3).sort((a, b) => b[1] - a[1]).slice(0, 12).map(x => x[0]);
}
function similarHTML(ex) {
  const n = ST.n; const list = similarOf(ex, n);
  return '<div class="modal-wrap m2" data-a="m2Bg"><div class="modal pick" role="dialog" aria-modal="true" aria-label="Liknande övningar"><div class="spread"><h2>Liknande övningar</h2><button type="button" class="btn sm ghost" data-a="m2Close">Stäng</button></div><p class="small muted">Samma syfte som <b>' + esc(ex.name) + '</b>' + (ex.stage ? ' (' + esc(ex.stage) + ')' : '') + '. De som passar ' + n + ' spelare visas först.</p><div class="pick-list">' +
    (list.length ? list.map(b => '<button type="button" class="pick-i" data-a="simOpen" data-id="bank-' + b.id + '">' + thumbSVG(bankToEx(b)) + '<span><b>' + esc(b.name) + '</b><small class="' + (FITS(b, n) ? 'fit' : '') + '">' + b.min + '–' + b.max + ' spelare · ' + esc(catName(catOf(b))) + ' · från ' + esc(b.ages) + '</small></span></button>').join('') : '<p class="muted">Hittade inga liknande övningar.</p>') + '</div></div></div>';
}

/* ---------- Mobil: fasta knappar längst ner ---------- */
const PLAY_IC = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
const __detHTML12 = detHTML;
detHTML = function (ex) {
  let h = __detHTML12(ex);
  h = h.replace('<button type="button" class="btn" data-a="show" data-id="' + esc(ex.id) + '">Visa för spelarna</button>', '<button type="button" class="btn" data-a="show" data-id="' + esc(ex.id) + '">Visa för spelarna</button><button type="button" class="btn" data-a="similar" data-id="' + esc(ex.id) + '">Visa liknande</button>');
  const bar = '<div class="m-bar"><button type="button" class="mb-b primary" data-a="addTo" data-id="' + esc(ex.id) + '"><b>+</b><span>Lägg i pass</span></button><button type="button" class="mb-b" data-a="similar" data-id="' + esc(ex.id) + '"><b>≈</b><span>Liknande</span></button><button type="button" class="mb-b" data-a="show" data-id="' + esc(ex.id) + '"><b>⛶</b><span>Visa spelarna</span></button></div>';
  const end = '</div></div></div>'; const at = h.lastIndexOf(end);
  return h.slice(0, at) + '</div></div>' + bar + '</div>';
};
const __sessHTML12 = sessHTML;
sessHTML = function (s) {
  const h = __sessHTML12(s);
  const bar = '<div class="m-bar"><button type="button" class="mb-b primary wide" data-a="runSess"' + (s.blocks.length ? '' : ' disabled') + '>' + PLAY_IC + '<span>Kör passet <small>' + sessTotal(s) + ' min</small></span></button><button type="button" class="mb-b" data-a="shareSess"><b>↗</b><span>Dela</span></button><button type="button" class="mb-b" data-a="printSess"><b>⎙</b><span>Skriv ut</span></button></div>';
  return h.replace(/<\/div><\/div>$/, '</div>' + bar + '</div>');
};
const __matchHTML12 = matchHTML;
matchHTML = function (m) {
  let h = __matchHTML12(m);
  h = h.replace('⏱ Matchdag – startelva, speltid och byten', '⏱ Matchdag<small>startelva, speltid och byten</small>');
  const bar = '<div class="m-bar"><button type="button" class="mb-b primary wide" data-a="liveOpen"><b>⏱</b><span>Matchdag</span></button>' + (m.plan ? '<button type="button" class="mb-b" data-a="planBig"><b>⛶</b><span>Matchplan</span></button>' : '<button type="button" class="mb-b" data-a="mkPlan"><b>✦</b><span>Matchplan</span></button>') + '</div>';
  if (m.draft) return h.replace('class="det sess mdet"', 'class="det sess mdet is-draft"');   /* utkast: inga matchdagsknappar förrän matchen är sparad */
  return h.replace(/<\/div><\/div>$/, '</div>' + bar + '</div>');
};
/* Enter skickar */
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return; const id = e.target && e.target.id;
  const map = { pq: 'buildPass', 'pr-text': 'addPrinc', 'tm-d': 'addTerm', 'lv-note': 'liveNoteTxt', 'cf-code': 'cfCheck' };
  if (map[id] && A[map[id]]) { e.preventDefault(); A[map[id]](e.target); }
  else if (id === 'pick-q') { e.preventDefault(); e.target.blur(); }
});

Object.assign(A, {
  similar: el => { const ex = findEx(el.dataset.id); if (ex) $('#m2-root').innerHTML = similarHTML(ex); },
  simOpen: el => { closeM2(); openDet(el.dataset.id); const d = $('#detail-root .det'); if (d) d.scrollTop = 0; },
  planBig: () => { const m = curM(); if (!m) return; if (!m.plan) { toast('Skapa matchplanen först'); return; } planBig(m); },
  planBigClose: () => { $('#run-root').innerHTML = ''; try { if (planBig.lock) planBig.lock.release(); } catch (e) { } planBig.lock = null; if (!SOPEN && !MOPEN && !DET) document.body.style.overflow = ''; },
});
window.addEventListener('keydown', e => { if (e.key === 'Escape' && $('.plan-full')) { A.planBigClose(); e.stopImmediatePropagation(); } }, true);

/* ---------- v18: Dela passet som bild + lagets betyg i banken ---------- */
