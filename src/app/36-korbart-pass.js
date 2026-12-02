/* ===== Körbart pass =====
 * Varje block räknas för exakt de spelare, målvakter och mål som finns idag.
 * kpSetup() ger ett upplägg där varje spelare har en roll (eller en uttalad rotation), och säger nej när övningen inte går att köra.
 * kpEnsure() byter block som inte går att köra mot en övning som går, och sparar varför – eller säger tydligt att passet inte blev komplett.
 * Gäller: passbyggaren, AI-passen, säsongen, Spelare idag (+/−) och återbud. */
const KP_FAST = ['Rondo', 'Positionsspel', 'Överlägsenhet (t.ex. 3 mot 2)'];
const KP_SPEL = ['Smålagsspel', 'Matchlikt spel', 'Spelövning med riktning'];
let KP_MAL = null; /* antal mål passet har tillgång till (null = inte angivet) */
const kpBank = ex => (ex && ex.fromBank ? bankById(ex.basedOn) : null);
const kpTyp = ex => { const b = kpBank(ex); return (b && b.type) || ex.type || ''; };
const kpPl = (x, en, fl) => x + ' ' + (x === 1 ? en : fl);

/* Uppställningen ur animationen – eller ur namn och beskrivning (”9 mot 9”, ”4 mot 4 + 2”) när övningen saknar animation */
function kpKit(ex) {
  const k = kitOf(ex); if (k && k.players) return k;
  const b = kpBank(ex); const txt = [ex.name, b && b.orig, b && b.org, ex.division, ex.organisation].filter(Boolean).join(' ');
  const m = txt.match(/(\d{1,2})\s*mot\s*(\d{1,2})(?:\s*\+\s*(\d{1,2}))?/i);
  if (!m) return k;
  const a = +m[1], bb = +m[2], j = +(m[3] || 0); if (!a || !bb || a + bb > 24) return k;
  const gk = /målvakter|två mål|stora mål i båda|mål i båda ändar/i.test(txt) ? 2 : /målvakt|stort mål/i.test(txt) ? 1 : 0;
  return { a, b: bb, j, gk, cones: 8, goals: gk ? Math.max(1, gk) : 0, balls: Math.max(6, Math.ceil((a + bb + j) * 0.75)), players: a + bb + j + gk, tolkad: true };
}
/* Vilken sorts övning: fast struktur (rondo 5 mot 2), spel som skalar (8 mot 8), kö/stationer, hela gruppen, eller alla tillsammans */
function kpMode(ex, k) {
  const b = kpBank(ex); const ty = kpTyp(ex); const c = b ? catOf(b) : exCat(ex);
  if (!k || !k.players || c === 'prev' || c === 'fast' || c === 'fys') return 'alla';
  const f = k.a + k.b + k.j;
  if (c === 'lek') return 'lek';
  if (KP_FAST.includes(ty)) return f <= 10 ? 'fast' : 'grupp';
  if (KP_SPEL.includes(ty) || c === 'spel') return 'spel';
  return 'ko';
}
/* Gruppens uppställning när den har s utespelare (målvakterna räknas för sig) */
function kpStruktur(k, mode, s) {
  let a = k.a, b = k.b, j = k.j, byt = 0; const sym = Math.abs(a - b) <= 1;
  if (mode === 'spel') {
    if (sym) { j = s < a + b + k.j ? Math.round(k.j * s / (a + b + k.j)) : k.j; let r = s - j; if (r < 4) { j = 0; r = s; } if (r % 2) { j++; r--; } a = b = r / 2; }
    else { const r = Math.max(0, s - j); b = Math.max(1, Math.round(r * k.b / (k.a + k.b))); a = r - b; }
    return { a, b, j, byt };
  }
  let d = s - (a + b + j);
  while (d < 0) { if (j > 0) j--; else if (a > b && a > 2) a--; else if (b > a && b > 1) b--; else if (a > 1 && a >= b) a--; else if (b > 1) b--; else break; d++; }
  if (mode === 'ko' || mode === 'lek') return { a, b, j, byt: 0 };
  if (d > 0 && mode === 'grupp') { const lag = j > 0 ? ['a', 'b', 'j'] : ['a', 'b']; const o = { a, b, j }; for (let i = 0; i < d; i++) o[lag[i % lag.length]]++; return { a: o.a, b: o.b, j: o.j, byt: 0 }; }
  if (d > 0) byt = d;
  return { a, b, j, byt };
}
function kpStrukturText(st, mode, gkPer, s) {
  if (mode === 'ko' || mode === 'lek') return s + ' spelare' + (gkPer ? ' + ' + kpPl(gkPer, 'målvakt', 'målvakter') : '');
  let t = (st.a && st.b) ? st.a + ' mot ' + st.b : (st.a || st.b) + ' spelare';
  if (st.j) t += ' + ' + st.j + (mode === 'spel' ? (st.j === 1 ? ' neutral' : ' neutrala') : (st.j === 1 ? ' joker' : ' jokrar'));
  if (gkPer) t += ' + ' + kpPl(gkPer, 'målvakt', 'målvakter');
  if (st.byt) t += ' · ' + st.byt + ' byter in';
  return t;
}
/* Intervall för utespelare per grupp */
function kpGrans(ex, k, mode, n) {
  const b = kpBank(ex); const bmin = b ? b.min : 0, bmax = b ? b.max : 0; const f = k.a + k.b + k.j;
  if (mode === 'fast') { const krymp = k.j > 0 || (k.a > k.b + 1 && k.a >= 4) || (k.b > k.a + 1 && k.b >= 4); return [f - (krymp ? 1 : 0), f + 2, f + 3]; }
  if (mode === 'spel') { const hi = kpTyp(ex) === 'Smålagsspel' ? f + 4 : Math.max(f + 4, bmax - k.gk); return [Math.max(4, Math.ceil(f * 0.6)), hi, hi + 2]; }
  if (mode === 'grupp') { const lo = Math.max(2, Math.min(f, (bmin || f) - k.gk)); return [lo, f + 4, f + 6]; }
  if (mode === 'lek') { const lo = Math.max(2, Math.min(f, (bmin || f) - k.gk)); const hi = Math.max(f, (bmax || f) - k.gk); return [lo, hi, hi + 2]; }
  const lo = Math.max(2, Math.min(f, (bmin || f) - k.gk)); const hi = Math.max(2 * f, 8); return [lo, hi, hi + 4];
}
function kpDela(x, g) { const base = Math.floor(x / g); return Array.from({ length: g }, (_, i) => base + (i < x - base * g ? 1 : 0)); }

function kpSetup(ex, n, gk, goals) {
  n = Math.max(0, Number(n) || 0); gk = Math.max(0, Math.min(n, Number(gk) || 0)); goals = goals == null || goals === '' ? null : Math.max(0, Number(goals) || 0);
  const k = kpKit(ex); const mode = kpMode(ex, k); const b = kpBank(ex);
  const base = { ok: true, why: '', mode, n, gk, g: 1, sizes: [n], gkNeed: 0, goalsNeed: 0, grupper: [], rader: [] };
  if (mode === 'alla') {
    if (b && b.min && n < b.min && !(k && !k.players)) return Object.assign(base, { ok: false, why: 'gjord för minst ' + b.min + ' spelare, ni är ' + n, text: 'Gjord för ' + b.min + '–' + b.max + ' spelare' });
    if (b && b.max && !(k && !k.players) && n > b.max + 2) { const g = Math.ceil(n / b.max); const sizes = kpDela(n, g); return Object.assign(base, { g, sizes, text: g + ' grupper parallellt (' + sizes.join(' + ') + ' spelare)' }); }
    return Object.assign(base, { text: (k && !k.players) || !b ? 'Alla ' + n + ' spelare tillsammans' : 'Hela gruppen, ' + n + ' spelare, uppställd som på bilden (gjord för ' + b.min + '–' + b.max + ')', kit: k ? Object.assign({}, k, { players: n }) : null });
  }
  const [lo, hi, hi2] = kpGrans(ex, k, mode, n);
  let res = null, gkKort = 0, malKort = 0;
  /* Spel: färst möjliga planer, hellre en plan lite större än två för små.
   * Fasta strukturer och köer: helst grupper där ingen väntar; först därefter fler som byter in. */
  const tak1 = mode === 'fast' || mode === 'ko' ? [[hi], [hi2]] : [[hi, hi2]];
  for (const taks of tak1) {
    for (let g = 1; g <= 8 && !res; g++) {
      const gkNeed = k.gk * g; if (gkNeed > gk) { gkKort = gkKort || gkNeed; break; }
      const nf = n - gkNeed; if (nf < lo * g) break;
      if (goals != null && k.goals * g > goals) { malKort = malKort || k.goals * g; break; }
      const sizes = kpDela(nf, g);
      for (const tak of taks) if (!res && sizes.every(x => x <= tak)) res = { g, sizes, gkNeed, tak };
    }
    if (res) break;
  }
  if (!res) {
    const nf1 = n - Math.min(gk, k.gk);
    let why = nf1 < lo ? 'kräver minst ' + (lo + k.gk) + ' spelare' + (k.gk ? ' varav ' + kpPl(k.gk, 'målvakt', 'målvakter') : '') + ', ni är ' + n
      : gkKort ? 'kräver ' + kpPl(gkKort, 'målvakt', 'målvakter') + ' med ' + n + ' spelare, ni har ' + gk
      : malKort ? 'kräver ' + malKort + ' mål, ni har ' + goals
      : 'går inte att dela ' + n + ' spelare i grupper som passar övningen';
    if (k.gk && gk < k.gk) why = 'kräver ' + kpPl(k.gk, 'målvakt', 'målvakter') + ', ni har ' + gk;
    return Object.assign(base, { ok: false, why, text: 'Går inte att köra: ' + why });
  }
  const gkPer = k.gk; const grupper = res.sizes.map(s => { const st = kpStruktur(k, mode, s); return { s, st, t: kpStrukturText(st, mode, gkPer, s) }; });
  const fria = gk - res.gkNeed; const ute = n - res.gkNeed;
  let text;
  const lika = grupper.every(x => x.t === grupper[0].t);
  if (res.g === 1) text = grupper[0].t;
  else if (lika) text = res.g + (mode === 'ko' ? ' stationer' : mode === 'spel' ? ' planer' : ' grupper') + ' parallellt, var och en: ' + grupper[0].t;
  else text = res.g + (mode === 'ko' ? ' stationer' : mode === 'spel' ? ' planer' : ' grupper') + ' parallellt: ' + grupper.map(x => x.t).join(' och ');
  const rader = [];
  if (res.gkNeed) rader.push(ute + ' utespelare + ' + kpPl(res.gkNeed, 'målvakt', 'målvakter') + ' i mål' + (fria > 0 ? ' · ' + (fria === 1 ? 'den andra målvakten' : fria + ' målvakter') + ' spelar ute' : ''));
  else if (gk) rader.push(gk === 1 ? 'Målvakten är utespelare i den här övningen.' : 'Målvakterna är utespelare i den här övningen.');
  const byt = grupper.reduce((a, x) => a + x.st.byt, 0);
  if (byt) {
    const k0 = grupper[0].st; const forsv = mode === 'fast' && k0.b && k0.a > k0.b;
    rader.push(forsv ? 'Rotation: de som väntar går in som försvarare när bollen vinns eller efter 90 sekunder, så att alla försvarar lika mycket.' : 'Rotation: byt in de som väntar varannan minut, så att alla spelar lika mycket.');
  }
  if (mode === 'ko' && res.sizes.some(x => x > k.a + k.b + k.j)) rader.push('Spelarna går i kö och byter roll efter varje försök.');
  if (mode === 'spel' && grupper.some(x => x.st.j)) rader.push('Neutrala spelar med laget som har bollen. Byt neutrala varannan minut.');
  if (res.tak === hi2 && res.sizes.some(x => x > hi)) rader.push('Fler än övningen är tänkt för – gör ytan lite större.');
  const kit = { a: 0, b: 0, j: 0, gk: res.gkNeed, cones: k.cones * res.g, goals: k.goals * res.g, balls: 0, players: n };
  grupper.forEach(x => { kit.a += x.st.a; kit.b += x.st.b; kit.j += x.st.j; kit.balls += Math.max(k.balls, Math.ceil((x.s + gkPer) * 0.75)); });
  return Object.assign(base, { g: res.g, sizes: res.sizes, gkNeed: res.gkNeed, goalsNeed: k.goals * res.g, grupper, text, rader, kit });
}

/* Övningar som går att köra i stället för ett block */
function kpAlternativ(blk, n, gk, goals, used) {
  const o = blk.ex; const ty = kpTyp(o); const c = exCat(o);
  const kand = BANK.filter(b => !used.has(b.id) && passOk(b) && blockFit(b, blk.kind) && catOf(b) !== 'fast')
    .map(b => ({ b, p: (b.stage === o.stage) * 4 + (b.type === ty) * 2 + (catOf(b) === c) * 2 + (b.phase === o.phase) + FITS(b, n) }))
    .sort((x, y) => y.p - x.p);
  let provade = 0;
  for (const { b } of kand) { if (provade++ > 120) break; const ex = bankToEx(b); if (kpSetup(ex, n, gk, goals).ok) return b; }
  return null;
}
function kpEnsure(s) {
  if (!s || !Array.isArray(s.blocks)) return [];
  const n = s.players || ST.n; const gk = sessionGoalkeepers(s, n); const goals = s.goals ?? null;
  const used = new Set(s.blocks.map(b => b.ex && String(b.ex.basedOn || b.ex.id).replace(/^bank-/, '')));
  const out = [];
  s.blocks.forEach(blk => {
    if (!blk.ex) return;
    const S = kpSetup(blk.ex, n, gk, goals); if (S.ok) { delete blk.kpMissing; return; }
    const alt = kpAlternativ(blk, n, gk, goals, used);
    if (alt) {
      used.add(alt.id); const from = blk.ex.name;
      blk.ex = snapEx(bankToEx(alt)); blk.kpSwap = { from, why: S.why, n, gk }; delete blk.kpMissing;
      out.push({ kind: blk.kind, from, to: alt.name, why: S.why });
    } else { blk.kpMissing = S.why; out.push({ kind: blk.kind, from: blk.ex.name, why: S.why, none: true }); }
  });
  s.kpCheck = { n, gk, goals, at: Date.now() };
  return out;
}
const kpOgiltiga = s => { const n = s.players || ST.n; const gk = sessionGoalkeepers(s, n); return s.blocks.filter(b => b.ex && !kpSetup(b.ex, n, gk, s.goals ?? null).ok); };
function kpAndringText(ch) {
  return ch.map(c => c.none ? kindName(c.kind) + ': ' + c.from + ' går inte att köra (' + c.why + ') och det fanns ingen ersättare.' : kindName(c.kind) + ': ' + c.from + ' byttes mot ' + c.to + ' – ' + c.why + '.').join(' ');
}

/* ---------- Gruppindelning, material och varningar använder samma räkning ---------- */
const __groupsForKP = groupsFor;
groupsFor = function (ex, n) {
  const k = kpKit(ex); if (!k || !k.players) return __groupsForKP.apply(this, arguments);
  const S = kpSetup(ex, n, ST.gk || 0, KP_MAL);
  return { g: S.g, sizes: S.sizes, rest: 0, few: !S.ok && /minst/.test(S.why), ok: S.ok, why: S.why };
};
groupsText = function (ex, n) {
  const S = kpSetup(ex, n, ST.gk || 0, KP_MAL);
  return S.ok ? '<p class="small grp-t">' + esc(S.text) + '</p>' : '<p class="small warn-t">' + esc(S.text) + '</p>';
};
const __kitForKP = kitFor;
kitFor = function (ex, n, session, gk) {
  const k = kpKit(ex); if (!k || !k.players) return __kitForKP.apply(this, arguments);
  const S = kpSetup(ex, n, gk ?? ST.gk ?? 0, KP_MAL);
  return S.kit || __kitForKP.apply(this, arguments);
};
sessKit = function (s) {
  const tot = { a: 0, b: 0, j: 0, gk: 0, cones: 0, goals: 0, balls: 0, players: 0 }; const n = s.players || ST.n; const gk = sessionGoalkeepers(s, n);
  const mal = KP_MAL; KP_MAL = s.goals ?? null;
  try { s.blocks.forEach(b => { if (!b.ex) return; const k = kitFor(b.ex, n, true, gk); if (k) for (const key in tot) tot[key] = Math.max(tot[key], k[key] || 0); }); }
  finally { KP_MAL = mal; }
  tot.gk = Math.min(tot.gk, gk);
  return tot;
};
sessionBlockSetup = function (ex, n, gk) {
  const S = kpSetup(ex, n, gk, KP_MAL);
  return {
    review: !S.ok,
    groups: '<div class="kp-upp' + (S.ok ? '' : ' kp-nej') + '"><p class="small"><b>' + (S.ok ? 'Upplägg: ' : 'Går inte att köra: ') + '</b>' + esc(S.ok ? S.text : S.why) + '</p>'
      + (S.ok && S.rader.length ? '<ul class="tiny muted">' + S.rader.map(r => '<li>' + esc(r) + '</li>').join('') + '</ul>' : '') + '</div>',
    goalkeepers: '',
  };
};

/* ---------- Passvyn: spelarraden, byten och knappen Rätta passet ---------- */
const __sessHTMLKP = sessHTML;
sessHTML = function (s) {
  const mal = KP_MAL; KP_MAL = s && s.goals != null ? s.goals : null;
  let h;
  try { h = __sessHTMLKP.apply(this, arguments); } finally { KP_MAL = mal; }
  if (!s || !Array.isArray(s.blocks)) return h;
  const n = s.players || ST.n; const gk = sessionGoalkeepers(s, n);
  const fel = kpOgiltiga(s);
  const rad = '<div class="kp-sum card' + (fel.length ? ' kp-sum-fel' : '') + '" role="status"><p><b>' + n + ' spelare idag: ' + (n - gk) + ' utespelare + ' + kpPl(gk, 'målvakt', 'målvakter') + '</b>'
    + (s.goals != null ? ' · ' + kpPl(s.goals, 'mål', 'mål') + ' att tillgå' : '') + '</p>'
    + (fel.length ? '<p class="small">' + kpPl(fel.length, 'block går', 'block går') + ' inte att köra med de här spelarna: ' + fel.map(b => esc(b.ex.name)).join(', ') + '.</p><button type="button" class="btn primary sm" data-a="kpRatta">Byt till övningar som går att köra</button>'
      : '<p class="small muted">Alla block är räknade för exakt de här spelarna.</p>')
    + '<label class="kp-mal small">Antal mål ni har (stora och små, tomt = räcker) <input type="number" min="0" max="20" inputmode="numeric" data-kp-mal value="' + (s.goals != null ? s.goals : '') + '"></label></div>';
  const i = h.indexOf('<div class="of-section-head"><h2>Passets upplägg');
  if (i >= 0) h = h.slice(0, i) + rad + h.slice(i);
  /* Visa vad som byttes och varför */
  s.blocks.forEach(b => {
    if (!b.kpSwap && !b.kpMissing) return;
    const nm = '<h3>' + esc(b.ex.name) + '</h3>';
    const info = b.kpMissing ? '<p class="small warn-t">Kunde inte ersättas: ' + esc(b.kpMissing) + '. Ta bort blocket eller välj en annan övning.</p>'
      : '<p class="small kp-byt">Bytt från ' + esc(b.kpSwap.from) + ': ' + esc(b.kpSwap.why) + '.</p>';
    const j = h.indexOf(nm); if (j >= 0) h = h.slice(0, j + nm.length) + info + h.slice(j + nm.length);
  });
  return h;
};
function kpVisaAndringar(s, ch, pre) {
  if (!ch.length) return;
  s.kpLog = { at: Date.now(), text: kpAndringText(ch) };
  toast((pre || '') + (ch.some(c => c.none) ? 'Passet kunde inte byggas komplett – se blocken' : kpPl(ch.length, 'block byttes', 'block byttes') + ' så att passet går att köra'));
}
Object.assign(A, {
  kpRatta: () => { const s = curSess(); if (!s) return; const ch = kpEnsure(s); saveSess(s); kpVisaAndringar(s, ch); if (!ch.length) toast('Alla block går redan att köra'); openSess(s.id, true); },
});
document.addEventListener('change', e => {
  const el = e.target; if (!el || !el.matches || !el.matches('[data-kp-mal]')) return;
  const s = curSess(); if (!s) return;
  const v = el.value.trim(); s.goals = v === '' ? null : Math.max(0, Math.min(20, Math.round(Number(v) || 0)));
  const ch = kpEnsure(s); saveSess(s); kpVisaAndringar(s, ch); openSess(s.id, true);
});
const __sessNKP = A.sessN;
A.sessN = function (el) {
  __sessNKP.apply(this, arguments);
  const s = curSess(); if (!s) return; const ch = kpEnsure(s); if (ch.length) { saveSess(s); kpVisaAndringar(s, ch); openSess(s.id, true); }
};

/* ---------- Byggen: passbyggaren, AI-passen och säsongen lämnar aldrig ett block som inte går att köra ---------- */
const __buildSessionKP = buildSession;
buildSession = async function () {
  const s = await __buildSessionKP.apply(this, arguments); if (!s || !s.blocks) return s;
  const ch = kpEnsure(s); saveSess(s);
  if (ch.length) { kpVisaAndringar(s, ch); if (SOPEN === s.id) openSess(s.id, true); }
  return s;
};
const __seMakeKP = seMake;
seMake = function () {
  const fore = new Set(sessList().filter(s => s.seAuto).map(s => s.id));
  const r = __seMakeKP.apply(this, arguments);
  const nya = sessList().filter(s => s.seAuto && !fore.has(s.id));
  if (nya.length) {
    let byten = 0, saknas = 0;
    nya.forEach(s => { const ch = kpEnsure(s); byten += ch.filter(c => !c.none).length; saknas += ch.filter(c => c.none).length; SESS[s.id] = Object.assign(s, { updatedAt: Date.now() }); });
    persistSess();
    if (saknas) setTimeout(() => toast(saknas + ' block i säsongen går inte att köra med ' + nya[0].players + ' spelare – öppna passen och se blocken'), 1600);
    if (byten || saknas) render();
  }
  return r;
};
const __applyAttendanceKP = applyAttendance;
applyAttendance = function (s) {
  const r = __applyAttendanceKP.apply(this, arguments);
  const ch = kpEnsure(s); if (ch.length) { saveSess(s); kpVisaAndringar(s, ch); }
  return r;
};

(function () {
  const css = document.createElement('style');
  css.textContent = '.kp-upp{margin:6px 0 2px}.kp-upp p{margin:0}.kp-upp ul{margin:4px 0 0;padding-left:18px}.kp-upp li{margin:2px 0}.kp-nej p{color:var(--warn-t,#a4441c)}'
    + '.kp-sum{padding:12px 14px;margin:12px 0;display:grid;gap:6px}.kp-sum p{margin:0}.kp-sum-fel{border-color:#d9822b;background:#fff6ec}'
    + '.kp-sum .btn{justify-self:start}.kp-mal{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.kp-mal input{width:72px;font:inherit;padding:6px 8px;border-radius:10px;border:1px solid var(--line,#cfd6cc)}'
    + '.kp-byt{color:#1f6b45;margin:2px 0}';
  document.head.appendChild(css);
})();
