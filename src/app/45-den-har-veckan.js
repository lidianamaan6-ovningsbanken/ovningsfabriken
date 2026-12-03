/* ===== Den här veckan, uppehåll och ”Träna det här på nästa pass” =====
 * Planering öppnar på Den här veckan: veckans mål, lagets princip, veckans pass med datum och status,
 * nästa pass, vad som är genomfört och vad som ska tas med från förra passet.
 * En enskild vecka kan få uppehåll: ställ in veckans pass, eller skjut fram resten av säsongen en vecka.
 * I Läroplan kan en rad på ålderskortet läggas in i nästa pass. */
const vkTeam = s => { let t = null; try { t = clubTeam(); } catch (e) { } return !t || !s.teamId || s.teamId === t.id; };
function vkVecka(w) {
  const mon = veckaMandag(w); const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
  const a = seYmd(mon), b = seYmd(sun);
  const pass = sessList().filter(s => s.date && s.date >= a && s.date <= b && s.blocks && s.blocks.length && vkTeam(s)).sort((x, y) => x.date.localeCompare(y.date) || (x.time || '').localeCompare(y.time || ''));
  const per = ((ST.season || {}).periods || []).find(p => weekRange(p).includes(w));
  return { w, mon, sun, a, b, pass, per };
}
const vkKlar = s => !!s.completedAt || s.blocks.some(b => b.gjort && !b.gjort.hoppad);
const vkGjMin = s => s.blocks.reduce((x, b) => x + (gjortMin(s, b) || 0), 0);
function vkNasta() {
  const t = todayStr();
  return sessList().filter(s => s.date && s.date >= t && !s.installt && !s.completedAt && s.blocks && s.blocks.length && vkTeam(s)).sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''))[0] || null;
}
function vkForra() {
  const t = todayStr();
  return sessList().filter(s => s.date && s.date <= t && !s.installt && vkKlar(s) && vkTeam(s)).sort((a, b) => b.date.localeCompare(a.date))[0] || null;
}
function veckanHTML() {
  const w = isoWeek(new Date()); const V = vkVecka(w); const p = V.per; const idag = todayStr();
  const datum = d => d.getDate() + ' ' + d.toLocaleDateString('sv-SE', { month: 'short' }).replace(/\.$/, '');
  let h = '<section class="vk-head"><span class="label">Den här veckan</span><h2>Vecka ' + w + ' <span class="muted vk-d">' + datum(V.mon) + '–' + datum(V.sun) + '</span></h2></section>';
  const upp = ((ST.season || {}).uppehall || []).includes(w);
  if (upp) h += '<p class="card vk-upp small"><b>Uppehåll den här veckan.</b> Säsongens teman fortsätter efter uppehållet.</p>';
  /* Veckans mål och lagets princip */
  if (p && !upp) {
    const i = weekRange(p).indexOf(w); const n = weekRange(p).length;
    const mf = p.lp && p.lp.fard ? lpGoal('fard', p.lp.fard, p.lp.age) : ''; const ms = p.lp && p.lp.spel ? lpGoal('spel', p.lp.spel, p.lp.age) : '';
    const pr = idePrinciper(p.stage).list[0];
    h += '<section class="card vk-mal"><span class="label">Veckans mål · vecka ' + (i + 1) + ' av ' + n + ' i temat</span><h3>' + esc(p.lp ? lpThemeName(p.lp) : p.stage) + '</h3>'
      + (mf ? '<p class="small"><b>Lilla problemet:</b> ' + esc(mf) + '</p>' : '') + (ms ? '<p class="small"><b>Större problemet:</b> ' + esc(ms) + '</p>' : '')
      + (pr ? '<p class="small ide-princ"><b>Lagets princip:</b> ' + esc(pr.text) + '</p>' : '<p class="small muted">Ingen av lagets principer gäller ' + esc(String(p.stage).toLowerCase()) + '.</p>')
      + '</section>';
  } else {
    h += '<section class="card vk-mal"><span class="label">Veckans mål</span><p class="small">Veckan har inget tema i säsongsplanen.</p><button type="button" class="btn sm" data-a="planSub" data-v="season">Planera säsongen</button></section>';
  }
  /* Veckans pass */
  const aktiva = V.pass.filter(s => !s.installt); const klara = aktiva.filter(vkKlar);
  const plan = aktiva.reduce((x, s) => x + sessTotal(s), 0); const gj = aktiva.reduce((x, s) => x + vkGjMin(s), 0);
  const nasta = vkNasta();
  h += '<section class="card vk-pass"><div class="spread"><span class="label">Veckans pass</span>' + (V.pass.length ? '<span class="small"><b>' + klara.length + ' av ' + aktiva.length + '</b> genomförda · ' + gj + ' av ' + plan + ' min</span>' : '') + '</div>';
  if (V.pass.length) {
    h += '<ol class="vk-lista">' + V.pass.map(s => {
      const d = new Date(s.date + 'T12:00'); const st = s.installt ? '<span class="fly-tag">Inställt</span>' : vkKlar(s) ? '<span class="vk-st ok">✓ Genomfört ' + vkGjMin(s) + ' min</span>' : s.date < idag ? '<span class="vk-st">Inte markerat</span>' : nasta && nasta.id === s.id ? '<span class="vk-st nu">Nästa pass</span>' : '<span class="vk-st">Kommande</span>';
      return '<li><button type="button" class="vk-rad' + (s.installt ? ' fly-inst' : '') + (nasta && nasta.id === s.id ? ' vk-nasta' : '') + '" data-a="openSess" data-id="' + esc(s.id) + '"><span class="vk-dag"><b>' + seDagNamn(d) + '</b><small>' + datum(d) + (s.time ? ' · ' + esc(s.time) : '') + '</small></span><span class="vk-namn">' + esc(s.name) + '<small>' + sessTotal(s) + ' min</small></span>' + st + '</button></li>';
    }).join('') + '</ol>';
  } else h += '<p class="small muted">Inga pass den här veckan än.</p>';
  h += '<div class="row vk-knappar">' + (p ? '<button type="button" class="btn sm primary" data-a="vkBygg">Bygg pass från veckans tema</button>' : '<button type="button" class="btn sm primary" data-a="planSub" data-v="pass">Skapa pass</button>')
    + (aktiva.some(s => s.date >= idag) || (p && V.pass.some(s => s.seAuto)) ? '<button type="button" class="btn sm" data-a="upOppna" data-w="' + w + '">Uppehåll den här veckan</button>' : '') + '</div></section>';
  /* Nästa pass utanför veckan */
  if (nasta && !V.pass.some(s => s.id === nasta.id)) h += '<section class="card vk-nx"><span class="label">Nästa pass</span><p><b>' + esc(nasta.name) + '</b> · ' + esc(fmtDate(nasta.date).replace(/\.$/, '')) + '</p><button type="button" class="btn sm" data-a="openSess" data-id="' + esc(nasta.id) + '">Öppna</button></section>';
  /* Ta med från förra passet */
  const f = vkForra(); const obs = f ? f.blocks.filter(b => b.obs) : [];
  if (f && nasta) {
    h += '<section class="card vk-med"><span class="label">Ta med till nästa pass</span><p class="small muted">Från ' + esc(f.name) + ' (' + esc(fmtDate(f.date).replace(/\.$/, '')) + ')</p>';
    if (nasta.obsFokus) h += '<p class="small">✓ <b>Titta efter</b> i nästa pass: ' + esc(nasta.obsFokus.text) + '</p>';
    else if (obs.length) h += '<ul class="vk-obs">' + obs.slice(0, 3).map(b => '<li><span>”' + esc(b.obs) + '”<small>' + esc(b.ex.name) + '</small></span><button type="button" class="btn sm" data-a="vkTaMed" data-sid="' + esc(f.id) + '" data-bid="' + esc(b.id) + '" data-n="' + esc(nasta.id) + '">Ta med</button></li>').join('') + '</ul>';
    else h += '<p class="small muted">Inga observationer från förra passet. Skriv vad du såg i passet eller i timern, så kan du ta med det hit.</p>';
    h += '</section>';
  }
  return h;
}
/* Fliken */
NAV_SUB.vecka = 'veckan';
const __planTabVk = planTabHTML;
planTabHTML = function () {
  const on = ST.planSub === 'vecka';
  const kn = '<button type="button" data-a="planSub" data-v="vecka" class="' + (on ? 'on' : '') + '">Den här veckan</button>';
  const sattIn = h => h.replace(/(<div class="seg[^"]*">)/, '$1' + kn);
  if (!on) return sattIn(__planTabVk.apply(this, arguments));
  ST.planSub = 'pass'; let h; try { h = __planTabVk.apply(this, arguments); } finally { ST.planSub = 'vecka'; }
  const i = h.search(/<div class="seg[^"]*">/); if (i < 0) return h + veckanHTML();
  const j = h.indexOf('</div>', i); const seg = h.slice(i, j + 6).replace(/ class="on"/g, ' class=""');
  return h.slice(0, i) + sattIn(seg) + '<div class="vk">' + veckanHTML() + '</div>';
};
/* Planering startar på Den här veckan när man kommer från en annan vy */
const __viewVk = A.view;
A.view = function (el) { if (el && el.dataset && el.dataset.v === 'plan' && ST.view !== 'plan') ST.planSub = 'vecka'; return __viewVk.apply(this, arguments); };

/* ---------- Uppehåll en vecka ---------- */
let UPH = null;
function upPaverkas(w) {
  const t = todayStr(); const V = vkVecka(w);
  const veckans = V.pass.filter(s => !s.installt && !vkKlar(s) && s.date >= t);
  const senare = sessList().filter(s => s.seAuto && !s.installt && !vkKlar(s) && s.date > V.b);
  const sista = [...veckans, ...senare].map(s => s.date).sort().pop();
  return { V, veckans, senare, sista };
}
function upHTML() {
  const P = upPaverkas(UPH.w); const slut = P.sista ? isoWeek(new Date(P.sista + 'T12:00')) : null;
  const nySlut = P.sista ? isoWeek(new Date(addDays(P.sista, 7) + 'T12:00')) : null;
  return '<div class="modal-wrap" role="dialog" aria-modal="true" aria-labelledby="up-h"><div class="modal wp up">'
    + '<h2 id="up-h">Uppehåll vecka ' + UPH.w + '</h2>'
    + '<label class="up-val"><input type="radio" name="up-v" data-up-v="stall"' + (UPH.v === 'stall' ? ' checked' : '') + '><span><b>Ställ in veckans pass</b><small>' + P.veckans.length + ' pass ställs in. Resten av säsongen ligger kvar. Veckans tema hoppas över.</small></span></label>'
    + '<label class="up-val"><input type="radio" name="up-v" data-up-v="skjut"' + (UPH.v === 'skjut' ? ' checked' : '') + '><span><b>Skjut fram resten av säsongen en vecka</b><small>' + (P.veckans.length + P.senare.length) + ' pass flyttas en vecka fram och behåller sina teman.' + (slut ? ' Säsongen slutar v.' + nySlut + ' i stället för v.' + slut + '.' : '') + '</small></span></label>'
    + '<p class="tiny muted">Genomförda pass ändras inte. Du kan ångra direkt efteråt.</p>'
    + '<div class="up-btns"><button type="button" class="btn primary" data-a="upKor">Gör uppehåll</button><button type="button" class="btn ghost" data-a="upStang">Avbryt</button></div></div></div>';
}
function upVisa() { const r = $('#m2-root'); if (!r || !UPH) return; r.innerHTML = upHTML(); r.querySelectorAll('[data-up-v]').forEach(i => i.addEventListener('change', e => { UPH.v = e.target.dataset.upV; upVisa(); })); }
let UPH_ANGRA = null;
function upKor() {
  const u = UPH; if (!u) return; const P = upPaverkas(u.w);
  const berorda = u.v === 'skjut' ? [...P.veckans, ...P.senare] : P.veckans;
  UPH_ANGRA = { sess: berorda.map(s => clone(s)), season: clone(ST.season || { periods: [] }) };
  if (u.v === 'stall') { P.veckans.forEach(s => { s.installt = { at: Date.now(), orsak: 'Uppehåll vecka ' + u.w }; saveSess(s); }); const se = ST.season || (ST.season = { periods: [] }); (se.uppehall = se.uppehall || []).push(u.w); saveSeason(); }
  else {
    berorda.slice().sort((a, b) => b.date.localeCompare(a.date)).forEach(s => { flyByt(s, addDays(s.date, 7)); if (s.week) s.week = isoWeek(new Date(s.date + 'T12:00')); saveSess(s); });
    const V = ofV(); const ny = x => (x % V) + 1;
    ((ST.season || {}).periods || []).forEach(p => {
      const r = weekRange(p); if (!r.includes(u.w) && !P.senare.some(s => s.periodId === p.id)) return;
      if (!r.includes(u.w) || r[0] === u.w) p.from = ny(p.from);
      p.to = ny(p.to); if (Array.isArray(p.weeks)) p.weeks = p.weeks.map(x => (r.indexOf(x) >= r.indexOf(u.w) && r.includes(u.w)) || !r.includes(u.w) ? ny(x) : x);
    });
    (ST.season.uppehall = ST.season.uppehall || []).push(u.w);
    saveSeason();
  }
  UPH = null; closeM2(); persistSess(); persist(); render();
  const t = $('#toast-root'); t.innerHTML = '<div class="toast se-angra-t">' + (u.v === 'stall' ? berorda.length + ' pass inställda vecka ' + u.w : berorda.length + ' pass flyttade en vecka fram') + ' <button type="button" class="link-b" data-a="upAngra">Ångra</button></div>';
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.innerHTML = ''; }, 9000);
}

/* ---------- Läroplan: Träna det här på nästa pass ---------- */
function lpNastaPass(kind, k) {
  const age = lpAge(); const th = kind === 'fard' ? { fard: k } : { spel: k };
  let s = vkNasta(); let ny = false;
  if (!s) {
    const L = lagDagar(); let d = addDays(todayStr(), 1); for (let i = 0; i < 7 && L.length && !L.includes(new Date(d + 'T12:00').getDay()); i++) d = addDays(d, 1);
    s = newSess('Pass ' + fmtDate(d).replace(/\.$/, '')); s.date = d; s.players = ST.n; s.blocks = []; ny = true;
  }
  const want = kind === 'fard' ? 'skill' : 'main';
  const n = s.players || ST.n, gk = sessionGoalkeepers(s, n);
  const used = new Set(s.blocks.map(b => b.ex && String(b.ex.basedOn || b.ex.id).replace(/^bank-/, '')));
  const kand = BANK.filter(b => !used.has(b.id) && passOk(b) && lpOk(b, age) && blockFit(b, want) && catOf(b) !== 'fast').map(b => ({ b, p: lpScore(b, th, age) + FITS(b, n) })).filter(x => x.p > 0).sort((a, b) => b.p - a.p);
  const val = kand.find(({ b }) => kpSetup(bankToEx(b), n, gk, s.goals ?? null).ok);
  if (!val) { toast('Hittade ingen övning för ' + lpName(k) + ' som går att köra med ' + n + ' spelare'); return; }
  const not = 'Från ålderskortet: ' + lpName(k) + ' – ' + lpGoal(kind, k, age);
  let blk = s.blocks.find(b => b.kind === want) || (kind === 'fard' ? null : s.blocks.find(b => b.kind === 'game'));
  const fore = blk && blk.ex ? blk.ex.name : '';
  if (blk) { blk.ex = snapEx(bankToEx(val.b)); blk.note = not; delete blk.kpSwap; delete blk.kpMissing; }
  else { blk = mkBlock(bankToEx(val.b), want, 20); blk.note = not; const i = s.blocks.findIndex(b => b.kind !== 'warm'); s.blocks.splice(i < 0 ? s.blocks.length : i, 0, blk); }
  blk.lpExtra = { kind, k, fran: fore };
  saveSess(s); if (DET) closeDet(); ST.view = 'plan'; ST.planSub = 'pass'; persist(); render(); openSess(s.id);
  toast(lpName(k) + ' ligger i ' + (ny ? 'ett nytt pass ' : 'nästa pass, ') + fmtDate(s.date).replace(/\.$/, '') + (fore ? ' (ersätter ' + fore + ')' : ''));
}
const __lpBarVk = lpBar;
lpBar = function (k, p, kind) {
  const h = __lpBarVk.apply(this, arguments);
  if (kind !== 'fard' && kind !== 'spel') return h;
  return h.replace('</div></details>', '<button type="button" class="btn sm primary" data-a="lpNasta" data-kind="' + kind + '" data-k="' + esc(k) + '">Träna det här på nästa pass</button></div></details>');
};
/* Passvyn: visa varifrån blocket kom */
const __sessHTMLVk = sessHTML;
sessHTML = function (s) {
  let h = __sessHTMLVk.apply(this, arguments); if (!s || !Array.isArray(s.blocks)) return h;
  const parts = h.split('<details class="of-block-edit">'); if (parts.length !== s.blocks.length + 1) return h;
  return parts[0] + s.blocks.map((b, i) => (b.lpExtra ? '<p class="small vk-extra"><span class="igen-tag kvar">Ålderskortet</span> ' + esc(lpName(b.lpExtra.k)) + (b.lpExtra.fran ? ' · ersatte ' + esc(b.lpExtra.fran) : '') + '</p>' : '') + '<details class="of-block-edit">' + parts[i + 1]).join('');
};

Object.assign(A, {
  vkBygg: () => {
    const w = isoWeek(new Date()); const p = vkVecka(w).per; if (!p) return;
    wpDialog({ dataset: { pid: p.id, w: String(w), i: String(weekRange(p).indexOf(w)) } });
  },
  vkTaMed: el => {
    const n = SESS[el.dataset.n]; const f = SESS[el.dataset.sid]; const b = f && f.blocks.find(x => x.id === el.dataset.bid); if (!n || !b) return;
    n.obsFokus = { text: b.obs, from: f.name + ' (' + fmtDate(f.date).replace(/\.$/, '') + ')', fromId: f.id }; saveSess(n); render();
    toast('Med i ' + n.name + ': Titta efter idag');
  },
  upOppna: el => { UPH = { w: Number(el.dataset.w), v: 'stall' }; upVisa(); },
  upStang: () => { UPH = null; closeM2(); },
  upKor: () => upKor(),
  upAngra: () => {
    const u = UPH_ANGRA; if (!u) return; UPH_ANGRA = null;
    u.sess.forEach(s => { SESS[s.id] = Object.assign(s, { updatedAt: Date.now() }); });
    ST.season = u.season; saveSeason(); persistSess(); persist(); render(); toast('Uppehållet är ångrat');
  },
  lpNasta: el => lpNastaPass(el.dataset.kind, el.dataset.k),
});
/* Uppehåll från säsongsveckan */
const __seVeckaHTMLVk = seVeckaHTML;
seVeckaHTML = function (v) {
  const h = __seVeckaHTMLVk.apply(this, arguments);
  if (!v.list.some(s => !s.installt && !vkKlar(s) && s.date >= todayStr())) return h;
  return h.replace('<div class="se-vact">', '<div class="se-vact"><button type="button" class="btn sm" data-a="upOppna" data-w="' + v.w + '">Uppehåll</button>');
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.vk{display:grid;gap:12px;margin-top:12px}.vk .card{padding:12px 14px;display:grid;gap:6px}.vk .card p,.vk h2,.vk h3{margin:0}.vk-d{font-size:.7em;font-weight:500}'
    + '.vk-lista{list-style:none;margin:0;padding:0;display:grid;gap:6px}.vk-rad{width:100%;display:grid;grid-template-columns:88px 1fr auto;gap:8px;align-items:center;text-align:left;border:1px solid var(--line,#d8ddd4);border-radius:12px;padding:8px 10px;background:none;color:inherit;font:inherit;cursor:pointer}'
    + '.vk-rad small{display:block;font-size:12px;opacity:.75}.vk-namn{min-width:0;overflow:hidden;text-overflow:ellipsis}.vk-nasta{border-color:#1f7a4d;border-width:2px}'
    + '.vk-st{font-size:12px;font-weight:700;white-space:nowrap}.vk-st.ok{color:#1f7a4d}.vk-st.nu{color:#1f7a4d}.vk-knappar{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}'
    + '.vk-obs{list-style:none;margin:0;padding:0;display:grid;gap:6px}.vk-obs li{display:flex;gap:8px;align-items:center;justify-content:space-between}.vk-obs small{display:block;font-size:12px;opacity:.7}'
    + '.up-val{display:flex;gap:10px;align-items:flex-start;margin:8px 0;padding:10px 12px;border:1px solid var(--line,#d8ddd4);border-radius:12px}.up-val small{display:block;font-size:13px;opacity:.8;margin-top:2px}.up-val input{margin-top:4px}'
    + '.vk-pass .spread{flex-wrap:wrap;gap:2px 10px}.seg [data-v=vecka]{white-space:nowrap}.vk-extra{margin:4px 0}@media(max-width:520px){.vk-rad{grid-template-columns:70px 1fr}.vk-rad .vk-st,.vk-rad .fly-tag{grid-column:2}}';
  document.head.appendChild(css);
})();
