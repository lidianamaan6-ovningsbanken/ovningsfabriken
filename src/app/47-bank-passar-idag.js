/* ===== Övningsbanken: ”Passar idag” bygger på en uppställning som går att köra =====
 * Filtret, kortet, detaljvyn, skissen och passet använder samma beräkning (kpSetup): antal grupper, vad varje grupp
 * spelar, yta och målvakter. Tre besked: Passar direkt (grundövningen går att köra), Passar med anpassning
 * (t.ex. grundövningen 5 mot 2 blir 2 × 4 mot 2) och Passar inte (med skälet). Det som inte står i övningen
 * – till exempel ytan – skrivs som ”ej angiven”, aldrig gissat.
 * Lägg i pass: tränaren ser block och föreslagen tid och kan ändra dem, ser passets nya total, får frågan om
 * övningen redan finns i passet, och stannar kvar i banken med Ångra och Öppna passet. */
const PI_MEMO = new Map();
const piGk = () => Math.max(0, Number(ST.gk) || 0);
const piBas = b => { const m = [b.orig, b.org, b.name].join(' ').match(/\d{1,2}\s*mot\s*\d{1,2}(?:\s*\+\s*\d{1,2}(?:\s*(?:jokrar|joker|neutrala|neutral|målvakter|målvakt))?)?/i); return m ? m[0].replace(/\s+/g, ' ') : ''; };
const piYta = (b, g) => {
  const m = [b.orig, b.org].join(' ').match(/(\d{1,3})\s*[x×]\s*(\d{1,3})\s*m\b/i); if (!m) return 'yta ej angiven';
  return (g > 1 ? g + ' ytor på ' : 'yta ') + m[1] + ' × ' + m[2] + ' m';
};
function passarIdag(b, n, gk) {
  n = n == null ? ST.n : n; gk = gk == null ? piGk() : gk;
  const key = b.id + '|' + n + '|' + gk; if (PI_MEMO.has(key)) return PI_MEMO.get(key);
  const ex = bankToEx(b); let S; try { S = kpSetup(ex, n, gk, null); } catch (e) { S = { ok: false, why: 'Uppställningen gick inte att räkna ut', grupper: [], g: 1 }; }
  const k = kpKit(ex); const bas = piBas(b);
  const G = S.grupper || [];
  const ko = S.mode === 'ko', alla = S.mode === 'lek' || S.mode === 'alla';
  const anpassad = !ko && !alla && !!(k && k.players && G.some(gr => gr.st && (gr.st.a !== k.a || gr.st.b !== k.b || (gr.st.j || 0) !== (k.j || 0) || gr.st.byt)));
  const texter = [...new Set(G.map(gr => gr.t))];
  const grupper = ko && G.length ? (G.length > 1 ? G.length + ' stationer à ' + G[0].s + ' spelare' : 'en station med ' + G[0].s + ' spelare') + (bas ? ', ' + bas + ' i tur och ordning' : ', i tur och ordning')
    : alla ? 'alla ' + n + ' samtidigt' + (G.length > 1 ? ' i ' + G.length + ' grupper' : '')
    : !G.length ? S.text : G.length > 1 && texter.length === 1 ? G.length + ' × ' + texter[0] : G.map(gr => gr.t).join(' + ');
  const r = {
    status: !S.ok ? 'inte' : anpassad ? 'anpassning' : 'direkt', S, bas, anpassad, grupper,
    yta: piYta(b, S.g || 1), mv: (S.gkNeed || 0) + (S.gkNeed === 1 ? ' målvakt' : ' målvakter'), why: S.why || '', n,
  };
  if (PI_MEMO.size > 6000) PI_MEMO.clear();
  PI_MEMO.set(key, r); return r;
}
const PI_TXT = { direkt: 'Passar direkt', anpassning: 'Passar med anpassning', inte: 'Passar inte' };
const piRad = r => r.status === 'inte' ? esc(r.why || 'Går inte att köra med ' + r.n + ' spelare')
  : [r.n + ' spelare', r.grupper, r.yta === 'yta ej angiven' ? '' : r.yta, /målvakt/.test(r.grupper) ? '' : r.mv].filter(Boolean).map(esc).join(' · ');
const piBadge = r => r.status !== 'inte' && r.granskad === false ? '<span class="pi pi-ogr" title="Går att ställa upp, men övningen är inte granskad än">Ej granskad</span>' : '<span class="pi pi-' + r.status + '">' + PI_TXT[r.status] + '</span>';

/* ---------- Skiss av dagens uppställning ---------- */
function piSkiss(r) {
  const G = r.S.grupper || []; if (!G.length) return '';
  const W = 96, P = 10;
  const ruta = (gr, i) => {
    const st = gr.st || {}; const dots = [];
    const lag = [['a', '#e85d1a'], ['b', '#2f6fd6'], ['j', '#e8c547']];
    lag.forEach(([k2, c]) => { for (let x = 0; x < (st[k2] || 0); x++) dots.push(c); });
    const per = Math.ceil(Math.sqrt(dots.length || 1));
    const cell = (W - 2 * P) / per;
    return '<svg viewBox="0 0 ' + W + ' ' + W + '" class="pi-sk" role="img" aria-label="Grupp ' + (i + 1) + ': ' + esc(gr.t) + '"><rect x="2" y="2" width="' + (W - 4) + '" height="' + (W - 4) + '" rx="6" fill="#2a7a4b" stroke="#fff" stroke-width="1.5"/>'
      + dots.map((c, d) => '<circle cx="' + (P + cell * (d % per) + cell / 2) + '" cy="' + (P + cell * Math.floor(d / per) + cell / 2) + '" r="' + Math.min(8, cell / 3) + '" fill="' + c + '" stroke="#fff" stroke-width="1"/>').join('')
      + '</svg><span class="tiny">Grupp ' + (i + 1) + ': ' + esc(gr.t) + (st.byt && !/byter in/.test(gr.t) ? ' (' + st.byt + ' byter in)' : '') + '</span>';
  };
  return '<div class="pi-skiss">' + G.map((gr, i) => '<figure>' + ruta(gr, i) + '</figure>').join('') + '</div>'
    + '<p class="tiny muted pi-leg"><i style="background:#e85d1a"></i>Lag 1 <i style="background:#2f6fd6"></i>Lag 2 <i style="background:#e8c547"></i>Jokrar</p>';
}

/* ---------- Detaljvyn: Dagens uppställning överst ---------- */
function piDetHTML(ex) {
  const b = ex.fromBank || /^bank-/.test(ex.id) ? bankById(ex.basedOn || String(ex.id).replace(/^bank-/, '')) : null; if (!b) return '';
  const r = passarIdag(b);
  const media = (typeof OF_EXERCISE_FILM_IDS !== 'undefined' && OF_EXERCISE_FILM_IDS.has(b.id)) ? 'Filmen' : getAnim(ex) ? 'Animationen' : '';
  let h = '<section class="det-sec pi-det"><div class="spread"><h3>Dagens uppställning</h3>' + piBadge(r) + '</div>';
  if (r.status === 'inte') h += '<p class="small">' + esc(r.why || 'Övningen går inte att köra med ' + r.n + ' spelare.') + '</p><p class="tiny muted">Ändra antal spelare under Mer, eller välj en annan övning.</p>';
  else {
    h += '<p class="small"><b>' + piRad(r) + '</b></p>';
    if (r.anpassad && r.bas) h += '<p class="small pi-anp">Grundövningen är <b>' + esc(r.bas) + '</b>. Med ' + r.n + ' spelare blir det <b>' + esc(r.grupper) + '</b>.' + (media ? ' ' + media + ' visar grundövningen.' : '') + '</p>';
    h += piSkiss(r);
    h += '<p class="tiny muted">Samma uppställning följer med när du lägger övningen i ett pass.</p>';
  }
  return h + '</section>';
}
const __detHTMLPi = detHTML;
detHTML = function (ex) {
  let h = __detHTMLPi.apply(this, arguments);
  const box = piDetHTML(ex); if (!box) return h;
  /* filmen/animationen: märk att den visar grundövningen när dagens variant är en annan */
  const b = bankById(ex.basedOn || String(ex.id).replace(/^bank-/, '')); const r = b && passarIdag(b);
  if (r && r.anpassad && r.bas) h = h.replace(/(<video class="of-exercise-film")/, '<p class="pi-grund">Visar grundövningen (' + esc(r.bas) + ')</p>$1');
  const i = h.indexOf('<div class="det-side">'); return i >= 0 ? h.slice(0, i + 22) + box + h.slice(i + 22) : h + box;
};

/* ---------- Kortet i banken och filtret ---------- */
const piFutsal = b => /futsal/i.test(b.name || '') || /^futsal/i.test(b.orig || '');
function piMiljo() { return ST.bankMiljo || (clubTeam() ? 'ute' : 'alla'); }
workspaceBankCards = function () {
  const q = (ST.bankQ || '').trim();
  const profile = ST.workspaceBankAllAges ? null : (teamProfile() || bankProf());
  const category = ST.bankCat || 'all'; const stage = ST.workspaceBankStage || ''; const miljo = piMiljo();
  const memoKey = ['pi', q, category, stage, ST.workspaceBankFit ? 1 : 0, ST.bankInsp ? 1 : 0, ST.n, piGk(), miljo, ST.lpF || '', profile ? [profile.u, profile.sf, profile.label] : '-', BANK.length].join('|');
  let matches = WS_BANK_MEMO.key === memoKey ? WS_BANK_MEMO.list : null;
  if (!matches) {
    let pool = BANK.filter(b => (category === 'all' || catOf(b) === category)
      && (!stage || b.stage === stage)
      && (!profile || q || profOk(b, profile))
      && (miljo === 'alla' || (miljo === 'futsal') === piFutsal(b))
      && (!ST.lpF || [...lpTags(b).fard, ...lpTags(b).spel].includes(ST.lpF)));
    if (ST.workspaceBankFit) pool = pool.filter(b => ST.bankInsp ? passarIdag(b).status !== 'inte' : llStrikt(b));
    const rang = b => { const s = passarIdag(b).status; return s === 'direkt' ? 2 : s === 'anpassning' ? 1 : 0; };
    if (q) matches = searchBank(q, pool, pool.length);
    else {
      const media = b => OF_EXERCISE_FILM_IDS.has(b.id) ? 2 : exerciseAnimationState(bankToEx(b)).level !== 'text' ? 1 : 0;
      const sc = new Map(pool.map(b => [b, [rang(b), media(b), profile ? profScore(b, profile) : 0, Number(b.src === 'svb')]]));
      /* bäst passande först; inom samma nivå övningar med film eller animation före rena textövningar */
      matches = pool.sort((a, b) => { const A2 = sc.get(a), B2 = sc.get(b); return B2[0] - A2[0] || B2[1] - A2[1] || B2[2] - A2[2] || A2[3] - B2[3]; });
    }
    WS_BANK_MEMO.key = memoKey; WS_BANK_MEMO.list = matches;
  }
  const tpAll = teamProfile();
  const ageNote = tpAll ? '<div class="of-bank-age">' + (profile
    ? '<span><b>Anpassat för ' + esc(tpAll.label) + '</b> · ' + esc(sfOf(tpAll.sf)?.[1] || '') + ' · bäst lämpade först</span><button type="button" class="of-text-action" data-a="workspaceAllAges" data-v="1">Visa alla åldrar</button>'
    : '<span>Visar övningar för alla åldrar</span><button type="button" class="of-text-action" data-a="workspaceAllAges" data-v="0">Anpassa efter ' + esc(tpAll.label) + '</button>') + '</div>' : '';
  const cards = matches.slice(0, workspaceBankLimit).map(b => {
    const exercise = bankToEx(b); const id = esc(exercise.id); const label = esc(exercise.name);
    const starred = Boolean(SAVED[exercise.id] && !SAVED[exercise.id].removed);
    const state = exerciseAnimationState(exercise).level; const hasDiagram = state !== 'text';
    const film = OF_EXERCISE_FILM_IDS.has(b.id);
    const r = passarIdag(b);
    return '<article class="of-exercise pi-k-' + r.status + '"><div class="of-exercise-visual' + (hasDiagram ? '' : ' of-exercise-cover') + '">'
      + '<button type="button" class="of-exercise-preview" data-a="open" data-id="' + id + '" aria-label="Öppna ' + label + '">'
      + (hasDiagram ? thumbSVG(exercise) : '<span class="of-cover-icon" aria-hidden="true">' + workspaceIcon(2) + '</span>') + '</button></div>'
      + '<div class="of-exercise-body"><span class="of-exercise-stage">' + esc(b.stage || catName(catOf(b))) + (piFutsal(b) ? ' · Futsal' : '') + '</span>'
      + '<h2><button type="button" data-a="open" data-id="' + id + '">' + label + '</button></h2>'
      + piBadge(r) + '<p class="pi-rad">' + piRad(r) + '</p>'
      + (r.anpassad && r.bas ? '<p class="tiny muted">Grundövningen: ' + esc(r.bas) + (film ? ' · filmen visar grundövningen' : '') + '</p>' : film ? '<p class="tiny muted">Övningsfilm</p>' : '')
      + '<div class="pi-knappar"><button type="button" class="btn of-exercise-add" data-a="addTo" data-id="' + id + '" aria-label="Lägg till ' + label + ' i pass"' + (r.status === 'inte' ? ' disabled' : '') + '>Lägg i pass</button>'
      + '<button type="button" class="btn ghost pi-fav" data-a="workspaceBankFavorite" data-id="' + id + '" aria-pressed="' + starred + '" aria-label="' + (starred ? 'Ta bort favorit: ' : 'Spara som favorit: ') + label + '" title="' + (starred ? 'Favorit' : 'Spara som favorit') + '">' + (starred ? '★' : '☆') + '</button></div></div></article>';
  });
  const miljoSeg = '<div class="mini-seg pi-miljo" role="group" aria-label="Utomhus eller futsal">' + [['ute', 'Utomhus'], ['futsal', 'Futsal'], ['alla', 'Alla']].map(([k, l]) => '<button type="button" data-a="bankMiljo" data-v="' + k + '" class="' + (miljo === k ? 'on' : '') + '" aria-pressed="' + (miljo === k) + '">' + l + '</button>').join('') + '</div>';
  const forut = '<div class="pi-forut"><span>Idag:</span>'
    + '<span class="chip pi-st"><button type="button" data-a="n" data-d="-1" aria-label="En spelare färre">−</button><b>' + ST.n + ' spelare</b><button type="button" data-a="n" data-d="1" aria-label="En spelare fler">+</button></span>'
    + '<span class="chip pi-st"><button type="button" data-a="piGkD" data-d="-1" aria-label="En målvakt färre">−</button><b>' + piGk() + ' MV</b><button type="button" data-a="piGkD" data-d="1" aria-label="En målvakt fler">+</button></span>'
    + miljoSeg + '<label class="pi-fit"><input type="checkbox" data-bank-field="fit"' + (ST.workspaceBankFit ? ' checked' : '') + '> Visa bara det som passar idag</label>' + (ST.workspaceBankFit ? '<label class="pi-fit pi-insp"><input type="checkbox" data-bank-field="insp"' + (ST.bankInsp ? ' checked' : '') + '> Visa även övningar som kräver egen anpassning</label>' : '') + '</div>';
  return forut + ageNote + '<p class="of-bank-count" role="status">' + matches.length + (matches.length === 1 ? ' övning' : ' övningar') + (q ? ' för ”' + esc(q) + '” <button type="button" class="of-text-action" data-a="workspaceBankClearQ">Rensa sökningen</button>' : profile ? ' av ' + BANK.length.toLocaleString('sv-SE') : '') + '</p>'
    + (matches.length ? '<div class="of-bank-grid">' + cards.join('') + '</div>'
      : '<div class="of-card"><h2>Vi hittade inga övningar</h2><p>' + (ST.workspaceBankFit ? 'Ingen övning med de här valen går att köra med ' + ST.n + ' spelare och ' + piGk() + ' målvakter. Prova ett annat sökord eller stäng av ”Visa bara det som passar idag”.' : 'Prova ett annat sökord eller justera dina filter.') + '</p>'
        + '<button type="button" class="of-text-action" data-a="workspaceBankReset">Rensa sökning och filter</button></div>')
    + (matches.length > workspaceBankLimit ? '<button class="btn of-bank-more" type="button" data-a="workspaceBankMore">Visa fler övningar</button>' : '');
};
/* Filtermenyn: ”Passar N spelare” flyttas upp till dagens förutsättningar; lag sätter förvalen, spelform är eget val */
const __bankHTMLPi = bankHTML;
bankHTML = function () {
  let h = __bankHTMLPi.apply(this, arguments);
  h = h.replace(/<label class="of-bank-fit">[\s\S]*?<\/label>/, '');
  h = h.replace(/<label>Lag eller spelform<select data-bank-field="profile">([\s\S]*?)<\/select><\/label>/, (m, opts) => {
    const forms = (opts.match(/<optgroup label="Spelform[^"]*">[\s\S]*?<\/optgroup>/) || [''])[0].replace(/<\/?optgroup[^>]*>/g, '');
    return '<label>Spelform<select data-bank-field="profile"><option value="">Alla spelformer' + (clubTeam() ? ' (laget styr förvalen)' : '') + '</option>' + forms + '</select></label>';
  });
  h = h.replace('<button class="of-text-action" type="button" data-a="workspaceBankReset">', '<button class="of-text-action" type="button" data-a="view" data-v="saved">Mina övningar och favoriter →</button><button class="of-text-action" type="button" data-a="workspaceBankReset">');
  return h.replace('Fler filter', 'Avancerade filter');
};

/* ---------- Lägg i pass: block, tid, total, dubbletter – och stanna kvar ---------- */
const PI_MIN = { warm: 15, skill: 15, main: 20, game: 20, cool: 5 };
let PI_ADD = null;   /* { id, kind, min, target, armed } */
const piPassLista = () => { const t = todayStr(); return sessList().filter(s => s.date && s.date >= t && !s.installt && !s.completedAt && s.blocks && vkTeam(s)).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6); };
const piFinns = (s, ex) => s.blocks.some(b => b.ex && (b.ex.id === ex.id || b.ex.basedOn === (ex.basedOn || String(ex.id).replace(/^bank-/, ''))));
function piAddHTML() {
  const ex = findEx(PI_ADD.id); if (!ex) return '';
  const b = bankById(ex.basedOn || String(ex.id).replace(/^bank-/, '')); const r = b ? passarIdag(b) : null;
  const L = piPassLista(); const knamn = kindName(PI_ADD.kind);
  let h = '<div class="modal-wrap m2" data-a="m2Bg"><div class="modal pi-add" role="dialog" aria-modal="true" aria-labelledby="pi-add-h"><div class="spread"><h2 id="pi-add-h">Lägg i pass</h2><button type="button" class="btn sm ghost" data-a="m2Close">Stäng</button></div>'
    + '<p class="small"><b>' + esc(ex.name) + '</b>' + (r && r.status !== 'inte' ? '<br><span class="muted">' + piRad(r) + '</span>' : '') + '</p>'
    + '<span class="label">Block</span><div class="mini-seg wide">' + KINDS.slice(0, 5).map(k => '<button type="button" data-a="piKind" data-v="' + k[0] + '" class="' + (PI_ADD.kind === k[0] ? 'on' : '') + '" aria-pressed="' + (PI_ADD.kind === k[0]) + '">' + k[1] + '</button>').join('') + '</div>'
    + '<div class="pi-tid"><span class="label">Tid</span><button type="button" class="se-sb" data-a="piMin" data-v="-5" aria-label="5 minuter kortare">−</button><b>' + PI_ADD.min + ' min</b><button type="button" class="se-sb" data-a="piMin" data-v="5" aria-label="5 minuter längre">+</button><span class="tiny muted">' + esc(knamn) + ' · föreslagen tid ' + (PI_MIN[PI_ADD.kind] || 15) + ' min</span></div>'
    + '<span class="label">Till</span><div class="stack" style="gap:8px">'
    + '<button type="button" class="btn primary" data-a="piTill" data-id="">+ Nytt pass med övningen (' + PI_ADD.min + ' min)</button>'
    + L.map(s => {
      const dub = piFinns(s, ex); const armed = PI_ADD.armed === s.id;
      return '<button type="button" class="sess-card sm pi-mal' + (dub ? ' dub' : '') + '" data-a="piTill" data-id="' + esc(s.id) + '"><b>' + esc(s.name) + '</b><span class="small muted">' + esc(fmtDate(s.date).replace(/\.$/, '')) + ' · ' + sessTotal(s) + ' min → ' + (sessTotal(s) + PI_ADD.min) + ' min</span>'
        + (dub ? '<span class="small pi-dub">' + (armed ? 'Tryck igen för att lägga in den en gång till' : 'Övningen finns redan i passet') + '</span>' : '') + '</button>';
    }).join('') + '</div></div></div>';
  return h;
}
const piVisa = () => { $('#m2-root').innerHTML = piAddHTML(); };
function piLaggTill(sid) {
  const u = PI_ADD; const ex = findEx(u.id); if (!ex) return;
  let s = sid ? SESS[sid] : null;
  if (s && piFinns(s, ex) && u.armed !== s.id) { u.armed = s.id; piVisa(); return; }
  const ny = !s; if (ny) s = newSess();
  const blk = mkBlock(ex, u.kind, u.min); blk.min = u.min;
  const b = bankById(ex.basedOn || String(ex.id).replace(/^bank-/, '')); if (b) { const r = passarIdag(b, s.players || ST.n, sessionGoalkeepers(s, s.players || ST.n)); blk.uppst = { n: r.n, text: r.grupper, status: r.status, bas: r.bas }; }
  const i = KINDS.findIndex(k => k[0] === u.kind); let at = s.blocks.findIndex(x => KINDS.findIndex(k => k[0] === x.kind) > i); if (at < 0) at = s.blocks.length;
  s.blocks.splice(at, 0, blk); saveSess(s);
  PI_ADD = null; closeM2();
  PI_ANGRA = { sid: s.id, bid: blk.id, ny };
  const t = $('#toast-root'); t.innerHTML = '<div class="toast se-angra-t">Tillagd som ' + esc(kindName(blk.kind).toLowerCase()) + ', ' + blk.min + ' min' + (ny ? ' i ett nytt pass' : ' i ' + esc(s.name)) + ' <button type="button" class="link-b" data-a="piAngra">Ångra</button><button type="button" class="link-b" data-a="piOppna" data-id="' + esc(s.id) + '">Öppna passet</button></div>';
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.innerHTML = ''; }, 9000);
}
let PI_ANGRA = null;
Object.assign(A, {
  addTo: el => { const ex = findEx(el.dataset.id); if (!ex) return; const k = defKind(ex); PI_ADD = { id: ex.id, kind: k, min: PI_MIN[k] || 15, armed: null }; piVisa(); $('#m2-root [data-a=piTill]')?.focus(); },
  piKind: el => { if (!PI_ADD) return; PI_ADD.kind = el.dataset.v; PI_ADD.min = PI_MIN[PI_ADD.kind] || PI_ADD.min; piVisa(); },
  piMin: el => { if (!PI_ADD) return; PI_ADD.min = Math.max(5, Math.min(60, PI_ADD.min + Number(el.dataset.v))); piVisa(); },
  piTill: el => piLaggTill(el.dataset.id),
  piAngra: () => {
    const u = PI_ANGRA; if (!u) return; PI_ANGRA = null; const s = SESS[u.sid]; if (!s) return;
    if (u.ny) SESS[s.id] = { id: s.id, removed: true, updatedAt: Date.now() }; else { s.blocks = s.blocks.filter(b => b.id !== u.bid); SESS[s.id] = Object.assign(s, { updatedAt: Date.now() }); }
    persistSess(); $('#toast-root').innerHTML = ''; toast('Ångrat – övningen är inte tillagd');
    if (SOPEN === s.id) openSess(s.id, true);
  },
  piOppna: el => { $('#toast-root').innerHTML = ''; if (DET) closeDet(); ST.view = 'plan'; ST.planSub = 'pass'; persist(); render(); openSess(el.dataset.id); },
  bankMiljo: el => { ST.bankMiljo = el.dataset.v; workspaceBankLimit = BANK_PAGE_SIZE; persist(); refreshWorkspaceBank(); $('[data-a=bankMiljo].on')?.focus(); },
  piGkD: el => { ST.gk = Math.max(0, Math.min(Math.max(0, ST.n - 2), piGk() + Number(el.dataset.d))); persist(); render(); },
});
/* Passvyn: säg till när passets spelarantal skiljer sig från uppställningen som valdes i banken */
const __sessHTMLPi = sessHTML;
sessHTML = function (s) {
  let h = __sessHTMLPi.apply(this, arguments); if (!s || !Array.isArray(s.blocks)) return h;
  const parts = h.split('<details class="of-block-edit">'); if (parts.length !== s.blocks.length + 1) return h;
  return parts[0] + s.blocks.map((b, i) => {
    const u = b.uppst; let x = '';
    if (u && b.ex) {
      const bb = bankById(b.ex.basedOn || String(b.ex.id).replace(/^bank-/, '')); const n = s.players || ST.n;
      const r = bb ? passarIdag(bb, n, sessionGoalkeepers(s, n)) : null;
      x = '<p class="tiny muted pi-pass">' + (r && r.n !== u.n ? 'Vald i banken för ' + u.n + ' spelare (' + esc(u.text) + '). Passet har ' + n + ' spelare: ' + esc(r.status === 'inte' ? r.why : r.grupper) + '.' : 'Uppställning från banken: ' + esc(u.text) + (u.bas && u.status === 'anpassning' ? ' (grundövningen ' + esc(u.bas) + ')' : '') + '.') + '</p>';
    }
    return x + '<details class="of-block-edit">' + parts[i + 1];
  }).join('');
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.pi{display:inline-block;align-self:flex-start;font-size:12px;font-weight:800;border-radius:999px;padding:2px 10px;margin:2px 0}.pi-direkt{background:#dcefe2;color:#1f5a38}.pi-anpassning{background:#fff0cc;color:#6b4a00}.pi-inte{background:#f6dcdc;color:#7a1f1f}'
    + '.pi-rad{font-size:13px;margin:2px 0}.pi-k-inte{opacity:.72}.pi-knappar{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.pi-fav{font-size:13px}'
    + '.pi-forut{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin:8px 0}.pi-forut>span{font-size:13px;font-weight:700}.pi-fit{display:inline-flex;gap:6px;align-items:center;font-size:14px}.pi-miljo{margin:0}.pi-miljo button{min-width:0}.pi-st{display:inline-flex;gap:6px;align-items:center;padding:2px 4px}.pi-st button{border:0;background:none;font:inherit;font-size:18px;width:28px;height:28px;border-radius:50%;cursor:pointer;color:inherit}'
    + '.pi-det{border:2px solid #9cc3a9;border-radius:14px;padding:10px 12px}.pi-det p{margin:4px 0}.pi-anp{background:#fff6e5;border-radius:10px;padding:6px 10px}'
    + '.pi-skiss{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}.pi-skiss figure{margin:0;display:grid;gap:2px;justify-items:center}.pi-sk{width:88px;height:88px}'
    + '.pi-leg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin:0 4px 0 8px;vertical-align:middle}.pi-grund{margin:4px 0;font-size:13px;font-weight:700;color:#6b4a00}'
    + '.pi-add .pi-tid{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0}.pi-mal{text-align:left}.pi-mal.dub{border-color:#e7b85c}.pi-dub{color:#7a4300;font-weight:700}.pi-pass{margin:2px 0}';
  document.head.appendChild(css);
})();
