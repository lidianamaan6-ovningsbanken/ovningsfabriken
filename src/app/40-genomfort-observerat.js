/* ===== Planerat, genomfört och observerat =====
 * Planerat: blocken i passet. Genomfört: det som faktiskt kördes – timern registrerar minuter per block och
 * block som hoppades över; utan timer markerar tränaren passet som genomfört och kan ändra per block.
 * Observerat: en kort anteckning per block (”närmaste spelare gick direkt, men spelare två stängde inte passningen”)
 * som visas i nästa pass och kan tas med som ”Titta efter idag”.
 * Vyn som tidigare hette Utveckling mäter tid och heter därför Träningshistorik. Den räknar bara genomförda minuter. */

/* Genomförda minuter för ett block (null = inte genomfört) */
function gjortMin(s, b) {
  if (b.gjort) return b.gjort.hoppad ? 0 : (b.gjort.min ?? b.min);
  return s.completedAt && !s.gjortPerBlock ? b.min : null;
}
const gjortStatus = (s, b) => b.gjort ? (b.gjort.hoppad ? 'hoppad' : 'gjort') : s.completedAt && !s.gjortPerBlock ? 'gjort' : '';
/* Körd, Anpassad eller Hoppades över ('' = okänt). Anpassad = övningen byttes eller tiden skilde sig minst tre minuter. */
function blockStatus(s, b) {
  const g = gjortStatus(s, b); if (!g) return ''; if (g === 'hoppad') return 'hoppad';
  if (b.gjort && b.gjort.st) return b.gjort.st;
  return b.byttIKor || b.attendanceReplaces || (b.gjort && b.gjort.min != null && Math.abs(b.gjort.min - b.min) >= 3) ? 'anpassad' : 'kord';
}
const STATUS_NAMN = { kord: 'Körd', anpassad: 'Anpassad', hoppad: 'Hoppades över' };
function satStatus(s, b, st) {
  if (!s.gjortPerBlock) { s.blocks.forEach(x => { if (!x.gjort && x !== b) x.gjort = { min: x.min, at: Date.now() }; }); s.gjortPerBlock = true; }
  if (st === 'hoppad') b.gjort = { hoppad: true, at: Date.now() };
  else b.gjort = { min: b.gjort && !b.gjort.hoppad && b.gjort.min != null ? b.gjort.min : b.min, at: Date.now(), st };
}

/* ---------- Timern registrerar vad som kördes ---------- */
function gjortRegistrera(i, full) {
  if (!RUN) return; const s = SESS[RUN.sid]; const b = s && s.blocks[i]; if (!b) return;
  const ran = full ? b.min * 60 : Math.max(0, b.min * 60 - RUN.left);
  if (ran >= 30) b.gjort = { min: Math.max(1, Math.round(ran / 60)), at: Date.now() };
  else if (!b.gjort) b.gjort = { hoppad: true, at: Date.now() };
  s.gjortPerBlock = true; saveSess(s);
}
const __runGoGj = runGo;
runGo = function (i) { if (RUN && i > RUN.i) gjortRegistrera(RUN.i, RUN.done); return __runGoGj.apply(this, arguments); };
const __finishGj = A.workspaceFinish;
A.workspaceFinish = function () {
  if (RUN && RUN.done) { const s = SESS[RUN.sid]; gjortRegistrera(RUN.i, true); if (s) s.blocks.forEach(b => { if (!b.gjort) b.gjort = { hoppad: true, at: Date.now() }; }); }
  return __finishGj.apply(this, arguments);
};

/* ---------- Observation i timern ---------- */
const __renderRunGj = renderRun;
renderRun = function () {
  __renderRunGj.apply(this, arguments);
  if (!RUN) return; const s = SESS[RUN.sid]; const b = s && s.blocks[RUN.i]; const in_ = $('#run-root .run-in'); if (!b || !in_) return;
  const fokus = s.obsFokus ? '<p class="obs-fokus"><b>Titta efter idag:</b> ' + esc(s.obsFokus.text) + '</p>' : '';
  in_.insertAdjacentHTML('beforeend', fokus + '<label class="obs-run"><span>Vad såg du i det här blocket? (valfritt)</span><textarea data-obs-run="' + RUN.i + '" rows="2" maxlength="400" placeholder="T.ex. närmaste spelare gick direkt, men spelare två stängde inte passningen">' + esc(b.obs || '') + '</textarea></label>');
};

/* ---------- Passvyn: status per block, observation och Markera som genomfört ---------- */
function obsForraPass(s) {
  let team = s.teamId || ''; const d = s.date || todayStr();
  return sessList().filter(x => x.id !== s.id && x.date && x.date < d && (!team || !x.teamId || x.teamId === team) && x.blocks && x.blocks.some(b => b.obs))
    .sort((a, b) => b.date.localeCompare(a.date))[0] || null;
}
const __sessHTMLGj = sessHTML;
sessHTML = function (s) {
  let h = __sessHTMLGj.apply(this, arguments); if (!s || !Array.isArray(s.blocks)) return h;
  const plan = s.blocks.reduce((a, b) => a + (Number(b.min) || 0), 0);
  const gj = s.blocks.reduce((a, b) => a + (gjortMin(s, b) || 0), 0);
  const harGjort = s.completedAt || s.blocks.some(b => b.gjort);
  const nHopp = s.blocks.filter(b => gjortStatus(s, b) === 'hoppad').length; const nAnp = s.blocks.filter(b => blockStatus(s, b) === 'anpassad').length;
  let topp = '<div class="gj-sum card"><p><b>Planerat ' + plan + ' min</b>' + (harGjort ? ' · <b>genomfört ' + gj + ' min</b>' + (nAnp ? ' · ' + nAnp + (nAnp === 1 ? ' block anpassat' : ' block anpassade') : '') + (nHopp ? ' · ' + nHopp + ' block hoppades över' : '') : ' · inte genomfört än') + '</p>'
    + (!s.completedAt && s.blocks.length && s.date && s.date <= todayStr() ? '<button type="button" class="btn sm" data-a="gjortPass">Markera passet som genomfört</button>' : '') + '</div>';
  if (s.obsFokus) topp += '<div class="obs-fokus card"><p><b>Titta efter idag:</b> ' + esc(s.obsFokus.text) + '</p><p class="tiny muted">Från ' + esc(s.obsFokus.from || 'förra passet') + ' · <button type="button" class="linkb" data-a="obsFokusBort">Ta bort</button></p></div>';
  const f = obsForraPass(s);
  if (f) {
    const L = f.blocks.filter(b => b.obs);
    topp += '<div class="obs-forra card"><p><b>Observerat förra passet</b> <span class="small muted">' + esc(f.name) + ' · ' + esc(fmtDate(f.date)) + '</span></p><ul>'
      + L.map(b => '<li><span><b>' + esc(b.ex.name) + ':</b> ”' + esc(b.obs) + '”</span>' + (s.obsFokus && s.obsFokus.text === b.obs ? '<span class="tiny muted">Tagen med</span>' : '<button type="button" class="btn sm" data-a="obsTaMed" data-sid="' + esc(f.id) + '" data-bid="' + esc(b.id) + '">Ta med till idag</button>') + '</li>').join('') + '</ul></div>';
  }
  const i = h.indexOf('<div class="of-section-head"><h2>Passets upplägg'); if (i >= 0) h = h.slice(0, i) + topp + h.slice(i);
  const parts = h.split('<details class="of-block-edit">');
  if (parts.length === s.blocks.length + 1) {
    h = parts[0] + s.blocks.map((b, k) => {
      const bs = blockStatus(s, b);
      const chip = bs ? '<span class="gj-chip ' + (bs === 'hoppad' ? 'skip' : bs === 'anpassad' ? 'anp' : 'ok') + '">' + (bs === 'kord' ? '✓ ' : '') + STATUS_NAMN[bs]
        + (bs !== 'hoppad' && b.gjort && b.gjort.min != null && b.gjort.min !== b.min ? ' ' + b.gjort.min + ' av ' + b.min + ' min' : '')
        + (bs === 'anpassad' && (b.byttIKor || b.attendanceReplaces) ? ' · bytt från ' + esc(b.byttIKor || b.attendanceReplaces) : '') + '</span>'
        : b.skipPlan ? '<span class="gj-chip skip">Hoppas över idag</span>' : '';
      const vx = harGjort ? '<span class="gj-seg" role="group" aria-label="Vad blev av ' + esc(b.ex.name) + '?">' + ['kord', 'anpassad', 'hoppad'].map(x => '<button type="button" class="gj-sb' + (bs === x ? ' on' : '') + '" aria-pressed="' + (bs === x) + '" data-a="gjortSatt" data-i="' + k + '" data-st="' + x + '">' + STATUS_NAMN[x] + '</button>').join('') + '</span>' : '';
      return '<div class="gj-rad">' + chip + vx + '</div>'
        + '<details class="obs-blk"' + (b.obs ? ' open' : '') + '><summary>' + (b.obs ? 'Observation' : 'Skriv observation') + '</summary><textarea data-obs="' + k + '" rows="2" maxlength="400" placeholder="Vad såg du? T.ex. närmaste spelare gick direkt, men spelare två stängde inte passningen">' + esc(b.obs || '') + '</textarea></details>'
        + '<details class="of-block-edit">' + parts[k + 1];
    }).join('');
  }
  return h;
};
document.addEventListener('change', e => {
  const t = e.target; if (!t || !t.matches) return;
  if (t.matches('[data-obs]')) { const s = curSess(); const b = s && s.blocks[+t.dataset.obs]; if (!b) return; b.obs = t.value.trim().slice(0, 400); if (!b.obs) delete b.obs; saveSess(s); toast(b && b.obs ? 'Observationen är sparad' : 'Observationen är borttagen'); }
});
document.addEventListener('input', e => {
  const t = e.target; if (!t || !t.matches || !t.matches('[data-obs-run]') || !RUN) return;
  const s = SESS[RUN.sid]; const b = s && s.blocks[+t.dataset.obsRun]; if (!b) return;
  b.obs = t.value.trim().slice(0, 400); if (!b.obs) delete b.obs; clearTimeout(t._t); t._t = setTimeout(() => saveSess(s), 400);
});
Object.assign(A, {
  gjortPass: () => {
    const s = curSess(); if (!s) return; s.completedAt = Date.now();
    /* Kördes passet delvis med timern räknas block som timern aldrig nådde som överhoppade, inte som genomförda */
    let ej = 0; if (s.gjortPerBlock) s.blocks.forEach(b => { if (!b.gjort) { b.gjort = { hoppad: true, at: Date.now() }; ej++; } });
    saveSess(s); openSess(s.id, true); toast(ej ? 'Passet är genomfört. ' + ej + (ej === 1 ? ' block som timern inte nådde är markerat' : ' block som timern inte nådde är markerade') + ' som överhoppade. Ändra om det inte stämmer.' : 'Passet är genomfört. Ändra block som hoppades över, och skriv gärna vad du såg.');
  },
  gjortSatt: el => {
    const s = curSess(); const b = s && s.blocks[+el.dataset.i]; if (!b) return;
    satStatus(s, b, el.dataset.st); saveSess(s); openSess(s.id, true);
    $('[data-a="gjortSatt"][data-i="' + el.dataset.i + '"][data-st="' + el.dataset.st + '"]')?.focus();
  },
  gjortVaxla: el => {
    const s = curSess(); const b = s && s.blocks[+el.dataset.i]; if (!b) return;
    if (!s.gjortPerBlock) { s.blocks.forEach(x => { if (!x.gjort) x.gjort = { min: x.min, at: Date.now() }; }); s.gjortPerBlock = true; }
    b.gjort = gjortStatus(s, b) === 'hoppad' ? { min: b.min, at: Date.now() } : { hoppad: true, at: Date.now() };
    saveSess(s); openSess(s.id, true);
  },
  obsTaMed: el => {
    const s = curSess(); const f = SESS[el.dataset.sid]; const b = f && f.blocks.find(x => x.id === el.dataset.bid); if (!s || !b) return;
    s.obsFokus = { text: b.obs, from: f.name + ' (' + fmtDate(f.date).replace(/\.$/, '') + ')', fromId: f.id };
    saveSess(s); openSess(s.id, true); toast('Med i dagens pass: Titta efter idag');
  },
  obsFokusBort: () => { const s = curSess(); if (!s) return; delete s.obsFokus; saveSess(s); openSess(s.id, true); },
});
/* Kör igen: det nya passet börjar ogenomfört och utan observationer; förra gångens visas och kan tas med */
const __igenSkapaGj = igenSkapa;
igenSkapa = function (s) {
  const n = __igenSkapaGj.apply(this, arguments);
  n.blocks.forEach(b => { delete b.gjort; delete b.obs; });
  delete n.gjortPerBlock; delete n.obsFokus;
  return n;
};

/* ---------- Träningshistorik: bara genomförda minuter ---------- */
devMinutes = function (from, to) {
  const m = {}; const last = {}; DEV_STAGES.forEach(x => { m[x.stage] = 0; last[x.stage] = ''; });
  sessList().filter(s => s.date && s.date >= from && s.date <= to).forEach(s => (s.blocks || []).forEach(b => {
    if (!b || !b.ex || b.kind === 'warm') return; const st = b.ex.stage; if (!(st in m)) return;
    const g = gjortMin(s, b); if (!g) return;
    m[st] += g; if (!last[st] || s.date > last[st]) last[st] = s.date;
  }));
  return { m, last };
};
lastTrained = function (stage) {
  let d = ''; sessList().forEach(s => (s.blocks || []).forEach(b => { if (b && b.ex && b.ex.stage === stage && b.kind !== 'warm' && gjortMin(s, b) && s.date > d) d = s.date; })); return d || null;
};
const __devHTMLGj = devHTML;
devHTML = function () {
  let h = __devHTMLGj.apply(this, arguments);
  h = h.replace('Så fylls Utveckling på', 'Så fylls Träningshistoriken på').replace(/ minuter i huvudövningar och spel/, ' genomförda minuter i huvudövningar och spel');
  const R = ST.devRange || '8'; const to = todayStr(); const from = R === 'all' ? '0000' : addDays(to, -7 * Number(R));
  const L = sessList().filter(s => s.date && s.date >= from && s.date <= to && !s.installt && s.blocks && s.blocks.length);   /* inställda pass är inte planerade */
  const plan = L.reduce((a, s) => a + s.blocks.reduce((x, b) => x + (b.kind === 'warm' ? 0 : Number(b.min) || 0), 0), 0);
  const gj = L.reduce((a, s) => a + s.blocks.reduce((x, b) => x + (b.kind === 'warm' ? 0 : gjortMin(s, b) || 0), 0), 0);
  const obs = []; L.slice().sort((a, b) => b.date.localeCompare(a.date)).forEach(s => s.blocks.forEach(b => { if (b.obs) obs.push({ s, b }); }));
  const intro = '<section class="card gj-hist"><h3>Planerat, genomfört och observerat</h3>'
    + '<p class="small"><b>' + plan + ' min planerade</b> · <b>' + gj + ' min genomförda</b> · <b>' + obs.length + ' observationer</b> (huvudövningar och spel, ' + (R === 'all' ? 'allt' : 'senaste ' + R + ' veckorna') + ')</p>'
    + '<p class="tiny muted">Det här är en träningshistorik: den visar vad ni har tränat, inte om laget har blivit bättre. Det säger dina observationer och matchbetygen. Pass räknas som genomförda när de körts med timern eller markerats som genomförda.</p>'
    + (obs.length ? '<ul class="gj-obs">' + obs.slice(0, 8).map(({ s, b }) => '<li><span class="small muted">' + esc(fmtDate(s.date)) + ' · ' + esc(b.ex.name) + '</span>”' + esc(b.obs) + '”</li>').join('') + '</ul>' : '<p class="small muted">Inga observationer än. Skriv vad du såg under ett block i passvyn eller i timern.</p>')
    + '</section>';
  /* Granskningen: påminn om skeden som inte tränats på fyra veckor. Bara när det finns genomförda pass, så nya användare inte påminns. */
  const harGjort = sessList().some(s => s.completedAt);
  const luckor = harGjort ? DEV_STAGES.filter(x => { const d = lastTrained(x.stage); return !d || d < addDays(to, -28); }).slice(0, 3) : [];
  const paminn = luckor.length ? '<div class="gj-luckor" role="note"><b>Påminnelse</b>' + luckor.map(x => {
    const d = lastTrained(x.stage); const namn = devShort(x.stage).toLowerCase();
    return '<p class="small">' + (d ? 'Ni har inte tränat ' + esc(namn) + ' på fyra veckor.' : 'Ni har ännu inte tränat ' + esc(namn) + '.') + '</p>';
  }).join('') + '</div>' : '';
  const introMedPaminn = intro.replace(/<\/section>$/, paminn + '</section>');
  const i = h.indexOf('<section'); return i >= 0 ? h.slice(0, i) + introMedPaminn + h.slice(i) : h + introMedPaminn;
};
const __planTabGj = planTabHTML;
planTabHTML = function () { return __planTabGj.apply(this, arguments).replace(/(data-v="dev"[^>]*>)Utveckling</, '$1Träningshistorik<'); };

(function () {
  const css = document.createElement('style');
  css.textContent = '.gj-sum{padding:10px 14px;margin:12px 0;display:flex;gap:8px 14px;align-items:center;flex-wrap:wrap}.gj-sum p{margin:0;flex:1 1 220px}'
    + '.gj-rad{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:4px 0}.gj-rad:empty{display:none}.gj-chip{font-size:12px;font-weight:700;border-radius:999px;padding:2px 10px}.gj-chip.ok{background:#dcefe2;color:#1f5a38}.gj-chip.skip{background:#f3e1d6;color:#8a3b12}.gj-chip.anp{background:#fbefd2;color:#6b4500}'
    + '.gj-seg{display:inline-flex;border:1px solid var(--line,#cfd6cc);border-radius:999px;overflow:hidden}.gj-sb{font:inherit;font-size:13px;font-weight:600;border:0;background:transparent;color:inherit;padding:6px 12px;min-height:36px;cursor:pointer}.gj-sb+.gj-sb{border-left:1px solid var(--line,#cfd6cc)}.gj-sb.on{background:var(--gras,#14402E);color:#fff}@media (pointer:coarse){.gj-sb{min-height:44px}}'
    + '.obs-blk{margin:4px 0 6px}.obs-blk summary{cursor:pointer;font-size:14px;font-weight:600;color:var(--accent,#1f6b45)}.obs-blk textarea,.obs-run textarea{width:100%;font:inherit;font-size:15px;padding:8px 10px;border-radius:10px;border:1px solid var(--line,#cfd6cc);margin-top:6px;resize:vertical}'
    + '.obs-run{display:grid;gap:4px;margin-top:14px;font-size:14px;text-align:left}.obs-run textarea{background:rgba(255,255,255,.95);color:#14221a}'
    + '.obs-fokus{margin:10px 0;padding:10px 14px;background:#eef6ff;border:1px solid #9cbfe6;border-radius:12px;color:#14263a}.obs-fokus p{margin:0 0 2px}'
    + '.obs-forra{padding:10px 14px;margin:10px 0}.obs-forra p{margin:0 0 6px}.obs-forra ul,.gj-obs{list-style:none;padding:0;margin:0;display:grid;gap:8px}'
    + '.obs-forra li{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}.gj-obs li{display:grid;gap:2px;font-size:14px}';
  document.head.appendChild(css);
})();
