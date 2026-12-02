/* ===== Idag: dagens pass från säsongen =====
 * Kortet för dagens träning visar var i säsongen passet ligger (tema, vecka, dag och dagens steg i upptrappningen)
 * och har knapparna Skriv ut och Visa för spelarna. ”Visa för spelarna” bläddrar genom passets övningar i helskärm.
 * ”Spelarantal” heter nu ”Närvaro idag”: tränaren anger hur många som kom och passet anpassas. */
function idagSteg(s) {
  if (!s || !s.seAuto) return null;
  const st = seSteg((s.seDag || 1) - 1, s.seDagar || 1);
  const tema = String(s.name || '').split(' – ').slice(1).join(' – ');
  return { st, tema, rad: 'Vecka ' + (s.seVecka || 1) + ' av ' + (s.seVeckor || 1) + ' i temat · dag ' + (s.seDag || 1) + ' av ' + (s.seDagar || 1) };
}
const __wtpIdag = workspaceTodayPasses;
workspaceTodayPasses = function (passes) {
  let h = __wtpIdag.apply(this, arguments);
  h = h.split('>Spelarantal</button>').join('>Närvaro idag</button>');
  passes.forEach(s => {
    const id = esc(s.id);
    const run = h.indexOf('data-a="workspaceRun" data-id="' + id + '"'); if (run < 0) return;
    /* Extra knappar efter ”Närvaro idag” */
    const att = h.indexOf('</button>', h.indexOf('data-a="workspaceAttendance" data-id="' + id + '"', run));
    if (att > 0) {
      const extra = '<button type="button" class="of-pass-link" data-a="idagSkriv" data-id="' + id + '">Skriv ut</button>'
        + '<button type="button" class="of-pass-link" data-a="idagVisa" data-id="' + id + '">Visa för spelarna</button>';
      h = h.slice(0, att + 9) + extra + h.slice(att + 9);
    }
    /* Var i säsongen passet ligger */
    const i = idagSteg(s); if (!i) return;
    const art = h.lastIndexOf('<article', run); const p = h.indexOf('</p>', art); if (art < 0 || p < 0 || p > run) return;
    const info = '<div class="idag-se"><span class="idag-se-steg idag-se-' + i.st.k + '">' + esc(i.st.t) + '</span>'
      + '<span class="idag-se-rad">' + esc(i.rad) + '</span><span class="idag-se-d">' + esc(i.st.d) + '</span></div>';
    h = h.slice(0, p + 4) + info + h.slice(p + 4);
  });
  return h;
};
/* Visa för spelarna: hela passet, en övning i taget */
let IDAG_VISA = null;
function idagVisaRita() {
  const v = IDAG_VISA; const s = v && SESS[v.sid]; if (!s || !s.blocks.length) return;
  const bl = s.blocks[v.i]; if (!bl || !bl.ex) return;
  openBoard(bl.ex);
  const inn = document.querySelector('#board-root .board-in'); if (!inn) return;
  const n = s.blocks.length;
  const nav = document.createElement('div'); nav.className = 'idag-visa-nav';
  nav.innerHTML = '<button type="button" class="btn" data-a="idagVisaSteg" data-d="-1"' + (v.i === 0 ? ' disabled' : '') + '>‹ Förra</button>'
    + '<span class="idag-visa-pos"><b>' + (v.i + 1) + ' av ' + n + '</b> · ' + esc(kindName(bl.kind)) + ' · ' + esc(String(bl.min || '')) + ' min</span>'
    + '<button type="button" class="btn primary" data-a="idagVisaSteg" data-d="1"' + (v.i === n - 1 ? ' disabled' : '') + '>Nästa ›</button>';
  inn.insertBefore(nav, inn.children[1] || null);
}
Object.assign(A, {
  idagSkriv: el => { const s = SESS[el.dataset.id]; if (s && !s.removed) printSess(s); },
  idagVisa: el => { const s = SESS[el.dataset.id]; if (!s || s.removed || !s.blocks.length) return; IDAG_VISA = { sid: s.id, i: 0 }; idagVisaRita(); },
  idagVisaSteg: el => {
    const v = IDAG_VISA; const s = v && SESS[v.sid]; if (!s) return;
    v.i = Math.max(0, Math.min(s.blocks.length - 1, v.i + Number(el.dataset.d || 0)));
    idagVisaRita(); document.querySelector('#board-root [data-a=idagVisaSteg][data-d="' + el.dataset.d + '"]:not([disabled])')?.focus();
  },
});
/* Piltangenter bläddrar när passet visas för spelarna */
document.addEventListener('keydown', e => {
  if (!IDAG_VISA || !document.querySelector('#board-root .idag-visa-nav')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); A.idagVisaSteg({ dataset: { d: e.key === 'ArrowRight' ? '1' : '-1' } }); }
});
(function () {
  const css = document.createElement('style');
  css.textContent = '.idag-se{display:grid;gap:4px;margin:10px 0 4px}'
    + '.idag-se-steg{justify-self:start;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;padding:4px 10px;border-radius:999px;background:#e9f3c9;color:#183d2c}'
    + '.idag-se-steg.idag-se-mitt{background:#f6e3b4}'
    + '.idag-se-steg.idag-se-match{background:#f4c7b4;color:#5a1d0a}'
    + '.idag-se-rad{font-size:14px;opacity:.9}.idag-se-d{font-size:13px;opacity:.75}'
    + '.idag-visa-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0 10px}'
    + '.idag-visa-nav .btn{min-height:48px;min-width:96px;background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.35)}'
    + '.idag-visa-nav .btn.primary{background:#e9f3c9;color:#183d2c;border-color:#e9f3c9}.idag-visa-nav .btn:disabled{opacity:.3}'
    + '.idag-visa-pos{text-align:center;font-size:15px}'
    + '@media (max-width:420px){.idag-visa-pos{font-size:13px}.idag-visa-nav .btn{min-width:80px}}';
  document.head.appendChild(css);
})();
