/* ===== Kör igen nästa vecka =====
 * Tränare återanvänder ofta ett upplägg och ändrar en sak. Ett pass kan köras igen med ett klick:
 * samma block, spelare och fokus på ett nytt datum. Varje block har ”Byt övning” med övningar som går att köra.
 * Det nya passet visar vad som är behållet och vad som är bytt, och hur blocken gick förra gången. */
function igenSenaste() {
  const today = todayStr(); let team = null; try { team = clubTeam(); } catch (e) { }
  return sessList().filter(s => s.date && s.date < today && !s.installt && s.blocks && s.blocks.length && (!team || !s.teamId || s.teamId === team.id))
    .sort((a, b) => b.date.localeCompare(a.date))[0] || null;
}
function igenSkapa(s, datum) {
  const n = newSess(s.name);
  ['focus', 'coach', 'players', 'gk', 'goals', 'dur', 'teamId', 'q', 'time', 'lp', 'periodId'].forEach(k => { if (s[k] !== undefined) n[k] = clone(s[k]); });
  n.date = datum;
  n.blocks = s.blocks.map(b => { const x = clone(b); x.id = 'blk-' + uid(); x.igenFran = b.id; delete x.kpSwap; delete x.kpMissing; delete x.attendanceReplaces; delete x.adapting; return x; });
  n.igenFran = { id: s.id, name: s.name, date: s.date };
  return n;
}
function igenDatum(s, idag) { const t = todayStr(); if (idag) return t; const d = addDays(s.date || t, 7); return d < t ? t : d; }
function igenKor(id, idag) {
  const s = SESS[id]; if (!s || !s.blocks) return;
  const n = igenSkapa(s, igenDatum(s, idag)); kpEnsure(n); saveSess(n);
  if (DET) closeDet(); if (SOPEN) closeSess();
  ST.view = 'plan'; ST.planSub = 'pass'; persist(); render(); openSess(n.id);
  toast('Passet är kopierat till ' + fmtDate(n.date).replace(/\.$/, '') + '. Byt det block som inte fungerade.');
}
/* Förra gångens betyg och anteckning för ett block */
function igenForra(s, b) {
  const f = s.igenFran && SESS[s.igenFran.id]; if (!f || !b.igenFran) return null;
  const it = f.refl && f.refl.items && f.refl.items[b.igenFran];
  const fb = f.blocks.find(x => x.id === b.igenFran);
  return { r: it && it.r, text: it && it.text, obs: fb && fb.obs, fran: fb && fb.ex && fb.ex.name };
}
/* Alternativ till ett block: samma sorts block, helst samma skede och typ, och går att köra med dagens spelare */
function igenAlternativ(s, i, max) {
  const blk = s.blocks[i]; if (!blk || !blk.ex) return [];
  const n = s.players || ST.n, gk = sessionGoalkeepers(s, n), goals = s.goals ?? null;
  const o = blk.ex; const ty = kpTyp(o); const c = exCat(o);
  const used = new Set(s.blocks.map(b => b.ex && String(b.ex.basedOn || b.ex.id).replace(/^bank-/, '')));
  const out = [];
  BANK.filter(b => !used.has(b.id) && passOk(b) && blockFit(b, blk.kind) && catOf(b) !== 'fast')
    .map(b => ({ b, p: (b.stage === o.stage) * 4 + (b.type === ty) * 2 + (catOf(b) === c) * 2 + (b.phase === o.phase) + FITS(b, n) }))
    .sort((x, y) => y.p - x.p).slice(0, 150)
    .some(({ b }) => { const S = kpSetup(bankToEx(b), n, gk, goals); if (S.ok) out.push({ b, S }); return out.length >= max; });
  return out;
}
function igenBytHTML(s, i) {
  const blk = s.blocks[i]; const alt = igenAlternativ(s, i, 5);
  return '<div class="modal-wrap" role="dialog" aria-modal="true" aria-labelledby="byt-h"><div class="modal igen-byt">'
    + '<h2 id="byt-h">Byt ' + esc(kindName(blk.kind).toLowerCase()) + '</h2><p class="small muted">Nu: <b>' + esc(blk.ex.name) + '</b>. Samma tid (' + blk.min + ' min) och samma tema, räknat för ' + (s.players || ST.n) + ' spelare.</p>'
    + (alt.length ? '<ul class="igen-alt">' + alt.map(({ b, S }) => '<li><div><b>' + esc(b.name) + '</b><span class="small muted">' + esc(b.stage || '') + ' · ' + esc(S.text) + '</span></div>'
      + '<button type="button" class="btn sm primary" data-a="igenBytVal" data-i="' + i + '" data-id="' + esc(b.id) + '">Välj</button></li>').join('') + '</ul>'
      : '<p class="small">Hittade ingen övning som går att köra med de här spelarna.</p>')
    + '<div class="up-btns"><button type="button" class="btn ghost" data-a="igenBytStang">Behåll som det är</button></div></div></div>';
}
const igenRadHTML = (s, b) => {
  const f = igenForra(s, b); const bytt = b.igenByttFran;
  let t = bytt ? '<span class="igen-tag bytt">Bytt</span> från ' + esc(bytt) : b.igenFran ? '<span class="igen-tag kvar">Behållet</span>' : '';
  if (f && (f.r || f.text || f.obs)) t += ' · Förra gången: ' + (f.r ? RATE_IC[f.r] + ' ' + RATE_TXT[f.r] : '') + (f.text ? ' – ”' + esc(String(f.text).slice(0, 140)) + '”' : '') + (f.obs ? ' – ”' + esc(String(f.obs).slice(0, 140)) + '”' : '');
  return t ? '<p class="small igen-rad">' + t + '</p>' : '';
};

const __sessHTMLIgen = sessHTML;
sessHTML = function (s) {
  let h = __sessHTMLIgen.apply(this, arguments); if (!s || !Array.isArray(s.blocks)) return h;
  /* Knappen Kör igen nästa vecka bredvid Återbud */
  const kn = '<button type="button" class="btn" data-a="sessIgen" data-id="' + esc(s.id) + '">↻ Kör igen nästa vecka</button>';
  const ab = h.indexOf('data-a="sessAttend"'); const st = ab >= 0 ? h.lastIndexOf('<button', ab) : -1;
  if (st >= 0 && s.blocks.length) h = h.slice(0, st) + kn + h.slice(st);
  /* Överst i ett återanvänt pass */
  if (s.igenFran) {
    const kvar = s.blocks.filter(b => b.igenFran && !b.igenByttFran).length, bytt = s.blocks.filter(b => b.igenByttFran).length;
    const box = '<div class="igen-box card"><p><b>Återanvänt från ' + esc(s.igenFran.name) + ' (' + esc(fmtDate(s.igenFran.date)) + ').</b> ' + kvar + ' block behållna, ' + bytt + ' bytta.</p>'
      + '<p class="small muted">Behåll det som fungerade och byt det som inte gjorde det – tryck <b>Byt övning</b> på blocket.</p></div>';
    const i = h.indexOf('<div class="of-section-head"><h2>Passets upplägg'); if (i >= 0) h = h.slice(0, i) + box + h.slice(i);
  }
  /* Byt övning och status per block */
  const parts = h.split('<details class="of-block-edit">');
  if (parts.length === s.blocks.length + 1) {
    h = parts[0] + s.blocks.map((b, i) => igenRadHTML(s, b) + '<button type="button" class="btn sm igen-bytk" data-a="igenByt" data-i="' + i + '">Byt övning</button><details class="of-block-edit">' + parts[i + 1]).join('');
  }
  return h;
};

/* Idag: när inget pass är planerat idag – kör förra passet igen */
const __workspaceTodayIgen = workspaceToday;
workspaceToday = function () {
  let h = __workspaceTodayIgen.apply(this, arguments);
  const today = todayStr(); let team = null; try { team = clubTeam(); } catch (e) { }
  const idag = sessList().some(s => s.date === today && s.blocks && s.blocks.length && (!team || !s.teamId || s.teamId === team.id));
  const f = !idag && igenSenaste(); if (!f) return h;
  const kn = '<div class="igen-hero"><button type="button" class="of-hero-btn igen-hero-btn" data-a="sessIgenIdag" data-id="' + esc(f.id) + '">↻ Kör förra passet igen <small>' + esc(f.name) + ' · ' + esc(fmtDate(f.date)) + '</small></button></div>';
  const m = h.match(/<p class="of-hero-status">[\s\S]*?<\/p>/);
  return m ? h.replace(m[0], m[0] + kn) : h;
};

Object.assign(A, {
  sessIgen: el => igenKor(el.dataset.id, false),
  sessIgenIdag: el => igenKor(el.dataset.id, true),
  igenByt: el => { const s = curSess(); if (!s) return; $('#m2-root').innerHTML = igenBytHTML(s, +el.dataset.i); $('#m2-root [data-a=igenBytVal], #m2-root [data-a=igenBytStang]')?.focus(); },
  igenBytVal: el => {
    const s = curSess(); const i = +el.dataset.i; const b = bankById(el.dataset.id); if (!s || !b || !s.blocks[i]) return;
    const blk = s.blocks[i]; if (!blk.igenByttFran) blk.igenByttFran = blk.ex.name;
    blk.ex = snapEx(bankToEx(b)); blk.note = ''; delete blk.kpSwap; delete blk.kpMissing;
    if (blk.igenByttFran === blk.ex.name) delete blk.igenByttFran;
    saveSess(s); closeM2(); openSess(s.id, true); toast(kindName(blk.kind) + ' är bytt till ' + b.name);
  },
  igenBytStang: () => closeM2(),
});

(function () {
  const css = document.createElement('style');
  css.textContent = '.igen-box{padding:12px 14px;margin:12px 0;border-color:#9cc3a9;background:#f1f8f2}.igen-box p{margin:0 0 4px}'
    + '.igen-rad{margin:4px 0}.igen-tag{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;border-radius:999px;padding:1px 8px;margin-right:4px}'
    + '.igen-tag.kvar{background:#dcefe2;color:#1f5a38}.igen-tag.bytt{background:#ffe6c7;color:#7a4300}.igen-bytk{margin:6px 0 2px}'
    + '.igen-alt{list-style:none;padding:0;margin:10px 0;display:grid;gap:8px}.igen-alt li{display:flex;gap:10px;align-items:center;justify-content:space-between;border:1px solid var(--line,#d8ddd4);border-radius:12px;padding:10px 12px}'
    + '.igen-alt li div{display:grid;gap:2px;min-width:0}.igen-hero{margin-top:12px}.igen-hero-btn{display:inline-flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;max-width:100%}'
    + '.igen-hero-btn small{font-size:12px;font-weight:500;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:70vw}';
  document.head.appendChild(css);
})();
