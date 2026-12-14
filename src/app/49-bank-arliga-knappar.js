/* ===== Övningsbanken: ärliga knappar, spelarläget, relaterade övningar och kort per övningstyp =====
 * – ”Dela med laget” visar ”Delad” först när delningen faktiskt lyckats; utan inloggning syns knappen inte.
 * – Spelarläget: fokus flyttas in, Tab stannar där, Escape stänger ett lager i taget och lämnar fokus på övningen.
 * – ”Visa liknande” heter Relaterade och delas upp i ”Kan ersätta övningen” och ”Kompletterar övningen” med motivering.
 * – Kopierad text får med var den kommer ifrån.
 * – Uppvärmning, skadeförebyggande och fys visar inte ”Regler och poäng” eller coachning per roll;
 *   övningar utan motståndare visar inte coachning per roll.
 * – ”Rapportera fel” på varje övning: fel spelarantal, film och text stämmer inte, annat. Övning och variant följer med. */

/* ---------- Dela med laget ---------- */
const __teamShareAr = teamShare;
teamShare = async function (kind, obj) {
  if (!db) { toast('Logga in för att dela med laget'); return false; }
  const id = teamDocId(kind, obj.id); const data = { kind, sharedAt: Date.now(), by: ME.uid || '' };
  data[kind] = kind === 'sess' ? cleanSess(obj) : (o => { delete o.adapting; return o; })(clone(obj));
  try { await db.raw.doc('team/' + id).set(data); toast(kind === 'sess' ? 'Passet finns nu i Lagbanken' : 'Övningen finns nu i Lagbanken'); return true; }
  catch (e) { toast(e && e.code === 'invalid_argument' ? 'Du kan läsa Lagbanken men inte dela. Be ägaren bjuda in dig som redigerare.' : 'Kunde inte dela just nu – försök igen'); return false; }
};
async function arDela(el, kind, obj, forsta, armKey) {
  if (A[armKey].armed !== obj.id) { A[armKey].armed = obj.id; el.textContent = forsta; return; }
  A[armKey].armed = null; const fore = el.dataset.txt || 'Dela med laget';
  el.disabled = true; el.textContent = 'Delar …';
  const ok = await teamShare(kind, obj);
  if (ok) el.textContent = 'Delad med laget'; else { el.disabled = false; el.textContent = fore; }
}
Object.assign(A, {
  teamShareEx: el => { const ex = findEx(el.dataset.id); if (ex) arDela(el, 'ex', ex, 'Tryck igen för att dela', 'teamShareEx'); },
  teamShareSess: el => { const s = SESS[el.dataset.id]; if (s) arDela(el, 'sess', s, 'Inga spelarnamn med? Tryck igen', 'teamShareSess'); },
});
/* Knappen visas bara när delningen går att göra */
const __detHTMLAr = detHTML;
detHTML = function (ex) {
  let h = __detHTMLAr.apply(this, arguments);
  if (!db) h = h.replace(/<button type="button" class="btn" data-a="teamShareEx"[^>]*>[^<]*<\/button>/, '');
  return h;
};

/* ---------- Spelarläget: fokus och Escape ---------- */
let AR_FORE = null;   /* elementet som hade fokus innan spelarläget öppnades */
(function () {
  const root = document.getElementById('board-root'); if (!root) return;
  const andra = () => ['#app', '#detail-root', '#m2-root', '#fb-tab'].map(s => document.querySelector(s)).filter(Boolean);
  new MutationObserver(() => {
    const oppen = !!root.firstElementChild;
    andra().forEach(e => { if (oppen) e.setAttribute('inert', ''); else e.removeAttribute('inert'); });
    if (oppen && !root.contains(document.activeElement)) {
      if (!AR_FORE) AR_FORE = document.activeElement;
      const b = root.querySelector('.board-close') || root.querySelector('button,[href],[tabindex]');
      if (b) { b.focus(); }
    }
    if (!oppen && AR_FORE) { const f = AR_FORE; AR_FORE = null; if (f && f.isConnected) f.focus(); else document.querySelector('#detail-root [data-a=show]')?.focus(); }
  }).observe(root, { childList: true });
  /* Escape stänger bara spelarläget – inte övningen bakom */
  window.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !root.firstElementChild) return;
    e.stopImmediatePropagation(); e.preventDefault(); closeBoard();
  }, true);
})();

/* ---------- Relaterade övningar ---------- */
const arUtanMotst = b => { const k = kpKit(bankToEx(b)); return !k || !k.b; };
const AR_FORB = new Set(['prev', 'fys', 'lek']);
function arRelaterade(ex) {
  const b0 = bankById(ex.basedOn || String(ex.id).replace(/^bank-/, '')); if (!b0) return { ers: [], komp: [] };
  const c0 = catOf(b0), k0 = defKind(ex);
  const ers = [], komp = [];
  BANK.forEach(b => {
    if (b.id === b0.id) return;
    const c = catOf(b); const r = passarIdag(b); if (r.status === 'inte') return;
    const sammaKat = c === c0, sammaSked = b.stage && b.stage === b0.stage, sammaTyp = b.type && b.type === b0.type;
    if (sammaKat && (AR_FORB.has(c0) || sammaSked) && blockFit(b, k0)) {
      ers.push({ b, r, p: 3 + (sammaTyp ? 2 : 0) + (r.status === 'direkt' ? 1 : 0), why: (AR_FORB.has(c0) ? 'Samma sorts ' + catName(c0).toLowerCase() : 'Samma skede (' + b.stage + ')') + (sammaTyp ? ' och samma övningstyp' : '') + ' · ' + r.grupper });
    } else if (sammaSked || (AR_FORB.has(c0) && AR_FORB.has(c))) {
      komp.push({ b, r, p: (sammaSked ? 2 : 1) + (r.status === 'direkt' ? 1 : 0), why: sammaSked ? catName(c) + ' i samma skede – bygger vidare på övningen' : catName(c) + ' – kan läggas före eller efter' });
    }
  });
  const top = L => L.sort((a, b) => b.p - a.p || a.b.name.localeCompare(b.b.name, 'sv')).slice(0, 6);
  return { ers: top(ers), komp: top(komp) };
}
similarHTML = function (ex) {
  const R = arRelaterade(ex);
  const rad = x => '<button type="button" class="pick-i" data-a="simOpen" data-id="bank-' + x.b.id + '">' + thumbSVG(bankToEx(x.b)) + '<span><b>' + esc(x.b.name) + '</b><small>' + esc(x.why) + '</small>' + piBadge(x.r) + '</span></button>';
  return '<div class="modal-wrap m2" data-a="m2Bg"><div class="modal pick" role="dialog" aria-modal="true" aria-labelledby="rel-h"><div class="spread"><h2 id="rel-h">Relaterade övningar</h2><button type="button" class="btn sm ghost" data-a="m2Close">Stäng</button></div>'
    + '<p class="small muted">Till <b>' + esc(ex.name) + '</b>, räknat för ' + ST.n + ' spelare.</p>'
    + '<h3 class="ar-h">Kan ersätta övningen</h3><div class="pick-list">' + (R.ers.length ? R.ers.map(rad).join('') : '<p class="small">Ingen övning i banken kan ersätta den här helt.</p>') + '</div>'
    + '<h3 class="ar-h">Kompletterar övningen</h3><div class="pick-list">' + (R.komp.length ? R.komp.map(rad).join('') : '<p class="small muted">Inga förslag.</p>') + '</div></div></div>';
};

/* ---------- Kort per övningstyp, knappnamn, Rapportera fel ---------- */
const __detHTMLTyp = detHTML;
detHTML = function (ex) {
  let h = __detHTMLTyp.apply(this, arguments);
  const b = bankById(ex.basedOn || String(ex.id).replace(/^bank-/, ''));
  const c = b ? catOf(b) : exCat(ex);
  const tillRegler = !['prev', 'fys'].includes(c) && defKind(ex) !== 'warm';
  const motst = b ? !arUtanMotst(b) : true;
  if (['prev', 'fys'].includes(c) && !(b && String(b.rules || '').trim())) h = h.replace(/<section class="det-sec"><h3>Regler och poäng<\/h3>[\s\S]*?<\/section>/, '');   // uppvärmning som är en riktig övning behåller sina steg
  if (!tillRegler) h = h.replace('<h3>Så går det till</h3>', '<h3>Ordning och tid</h3>').replace('<h3>Coachpunkter</h3>', '<h3>Titta efter</h3>');
  if (!tillRegler || !motst) h = h.replace(/<section class="det-sec"><h3>Coachning per roll<\/h3>[\s\S]*?<\/section>/, '');
  h = h.replace(/(data-a="similar" data-id="[^"]*">)Visa liknande</g, '$1Relaterade övningar<').replace(/<b>≈<\/b><span>Liknande<\/span>/, '<b>≈</b><span>Relaterade</span>');
  const fel = '<button type="button" class="btn ghost sm ar-fel" data-a="ovFel" data-id="' + esc(ex.id) + '">Rapportera fel</button>';
  const i = h.lastIndexOf('</div></div></div>'); return i >= 0 ? h.slice(0, i) + fel + h.slice(i) : h + fel;
};
let AR_FEL = null;
Object.assign(A, {
  ovFel: el => {
    const ex = findEx(el.dataset.id); if (!ex) return; AR_FEL = ex.id;
    $('#m2-root').innerHTML = '<div class="modal-wrap m2" data-a="m2Bg"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="fel-h"><div class="spread"><h2 id="fel-h">Rapportera fel</h2><button type="button" class="btn sm ghost" data-a="m2Close">Stäng</button></div>'
      + '<p class="small muted">' + esc(ex.name) + '. Övningen och dagens uppställning skickas med automatiskt.</p><div class="stack" style="gap:8px">'
      + [['spelare', 'Fel spelarantal eller grupper'], ['film', 'Film och text stämmer inte'], ['annat', 'Annat']].map(([k, l]) => '<button type="button" class="btn" data-a="ovFelVal" data-v="' + k + '">' + l + '</button>').join('') + '</div></div></div>';
    $('#m2-root [data-a=ovFelVal]')?.focus();
  },
  ovFelVal: el => {
    const ex = findEx(AR_FEL); if (!ex) return; closeM2();
    const b = bankById(ex.basedOn || String(ex.id).replace(/^bank-/, '')); const r = b ? passarIdag(b) : null;
    const typ = { spelare: 'Fel spelarantal eller grupper', film: 'Film och text stämmer inte', annat: 'Annat' }[el.dataset.v];
    const pre = 'Övning: ' + ex.name + ' (' + (b ? b.id : ex.id) + ')\nFel: ' + typ + (r ? '\nDagens uppställning: ' + r.n + ' spelare, ' + piGk() + ' MV – ' + PI_TXT[r.status] + (r.status === 'inte' ? ' (' + r.why + ')' : ': ' + r.grupper + ' · ' + r.yta) + (r.bas ? ' · grundövning ' + r.bas : '') : '') + '\n\nVad är fel? ';
    A.fbOpen();
    setTimeout(() => { const t = document.getElementById('fb-txt'); if (t) { t.value = pre; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); t.setSelectionRange(pre.length, pre.length); } }, 80);
  },
});
/* Kopierad text: vart den kommer ifrån */
const __asTextAr = asText;
asText = function (ex) {
  let t = __asTextAr.apply(this, arguments);
  const b = bankById(ex.basedOn || String(ex.id).replace(/^bank-/, '')); const r = b ? passarIdag(b) : null;
  if (r && r.status !== 'inte') t += '\n\nDagens uppställning (' + r.n + ' spelare): ' + r.grupper + ' · ' + r.yta + ' · ' + r.mv;
  return t + '\n\nFrån Övningsfabriken – ovningsfabriken.se';
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.ar-h{font-size:15px;margin:12px 0 6px}.ar-fel{margin:12px 0 4px;font-size:13px}.pick-i small{display:block}';
  document.head.appendChild(css);
})();
