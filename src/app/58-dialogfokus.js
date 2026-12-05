/* ===== Fokus i dialoger (Hjälp, övningsvisning, ritverktyget, Matchanalys …) =====
 * – När en dialog öppnas flyttas fokus in i den (om fokus låg utanför).
 * – Tab och Shift+Tab stannar i den översta dialogen – fokus hamnar aldrig på knappar bakom den.
 * – När dialogen stängs går fokus tillbaka till knappen som öppnade den. */
const DF_SEL = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';
const dfSynlig = el => !!(el && el.getClientRects().length) && getComputedStyle(el).visibility !== 'hidden';
const dfOversta = () => { const L = [...document.querySelectorAll('[aria-modal="true"]')].filter(dfSynlig); return L[L.length - 1] || null; };
const dfFokuserbara = d => [...d.querySelectorAll(DF_SEL)].filter(e => dfSynlig(e) && !e.closest('[inert]') && !(e.closest('details:not([open])') && e.tagName !== 'SUMMARY'));
const DF_STACK = [];   /* [{ dialog, tillbaka }] */
function dfKoll() {
  /* stängda dialoger: ge tillbaka fokus */
  for (let i = DF_STACK.length - 1; i >= 0; i--) {
    const x = DF_STACK[i]; if (x.dialog.isConnected && dfSynlig(x.dialog)) continue;
    DF_STACK.splice(i, 1);
    const a = document.activeElement; const tappat = !a || a === document.body || !a.isConnected || x.dialog.contains(a) || !dfSynlig(a);
    let t = x.tillbaka; if (t && !t.isConnected && x.sel) t = document.querySelector(x.sel);
    if (tappat && t && t.isConnected && dfSynlig(t)) { try { t.focus({ preventScroll: true }); } catch (e) { } }
  }
  /* ny dialog: flytta in fokus */
  const d = dfOversta(); if (!d || DF_STACK.some(x => x.dialog === d)) return;
  const fore = document.activeElement; const tb = fore && fore !== document.body && !d.contains(fore) ? fore : null;
  const sel = tb ? (tb.id ? '#' + CSS.escape(tb.id) : tb.dataset && tb.dataset.a ? '[data-a="' + tb.dataset.a + '"]' + (tb.dataset.id ? '[data-id="' + CSS.escape(tb.dataset.id) + '"]' : '') : tb.classList.length ? '.' + [...tb.classList].map(c => CSS.escape(c)).join('.') : '') : '';
  DF_STACK.push({ dialog: d, tillbaka: tb, sel });
  if (!d.contains(document.activeElement)) {
    const m = d.querySelector('[autofocus]') || dfFokuserbara(d)[0];
    try { if (m) m.focus({ preventScroll: true }); else { d.setAttribute('tabindex', '-1'); d.focus({ preventScroll: true }); } } catch (e) { }
  }
}
let DF_T = 0;
new MutationObserver(() => { clearTimeout(DF_T); DF_T = setTimeout(dfKoll, 0); }).observe(document.body, { childList: true, subtree: true });
document.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return; const d = dfOversta(); if (!d) return;
  const F = dfFokuserbara(d); if (!F.length) { e.preventDefault(); return; }
  const a = document.activeElement; const i = F.indexOf(a);
  if (!d.contains(a)) { e.preventDefault(); (e.shiftKey ? F[F.length - 1] : F[0]).focus(); return; }
  if (e.shiftKey && i <= 0) { e.preventDefault(); F[F.length - 1].focus(); }
  else if (!e.shiftKey && i === F.length - 1) { e.preventDefault(); F[0].focus(); }
}, true);
