/* ===== Provläge: syns alltid när tränaren inte är inloggad =====
 * Ett klubbnamn eller lagval är ingen inloggning. Utan konto sparas allt bara i den här webbläsaren –
 * det står överst på varje sida, med knappar för att logga in och läsa hur data sparas. */
let PROV_KLAR = false;
const provInloggad = () => !!(window.OF_MOLN && OF_MOLN.state && OF_MOLN.state.user);
function provHTML() {
  let lag = ''; try { const t = clubTeam(); lag = t ? t.name : ''; } catch (e) { }
  return '<div class="of-prov" role="note" aria-label="Provläge">'
    + '<span class="of-prov-pill">Provläge</span>'
    + '<p><b>Du är inte inloggad.</b> ' + (lag ? esc(lag) + ' är bara valt här. ' : '')
    + 'Pass, säsong och matcher sparas bara i den här webbläsaren – inte på ett konto och inte hos klubben.</p>'
    + '<span class="of-prov-btns"><button type="button" class="btn sm primary" data-a="ofAccount">Logga in och spara</button>'
    + '<button type="button" class="btn sm ghost" data-a="dataInfo">Så sparas dina data</button></span></div>';
}
function provVisa() {
  const app = document.getElementById('app'); if (!app) return;
  let el = app.querySelector(':scope > .of-prov');
  if (!PROV_KLAR || provInloggad()) { if (el) el.remove(); document.documentElement.classList.remove('of-provlage'); return; }
  document.documentElement.classList.add('of-provlage');
  const h = provHTML();
  if (el && el.outerHTML === h) { if (app.firstElementChild !== el) app.prepend(el); return; }
  if (el) el.remove();
  app.insertAdjacentHTML('afterbegin', h);
}
const __renderProv = render;
render = function () { const r = __renderProv.apply(this, arguments); try { provVisa(); } catch (e) { } return r; };
(function () {
  const M = window.OF_MOLN;
  const klar = () => { PROV_KLAR = true; provVisa(); };
  if (M && M.ready && typeof M.ready.then === 'function') M.ready.then(klar, klar); else setTimeout(klar, 0);
  if (M && typeof M.on === 'function') M.on(() => provVisa());
  const css = document.createElement('style');
  css.textContent = '.of-prov{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap;margin:10px 0 4px;padding:10px 14px;border-radius:14px;background:#fff6e5;border:1px solid #e7b85c;color:#3d2c08}'
    + '.of-prov p{margin:0;flex:1 1 320px;font-size:14px;line-height:1.4}.of-prov-pill{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;background:#e7a72b;color:#2b1d00;border-radius:999px;padding:3px 10px}'
    + '.of-prov-btns{display:flex;gap:8px;flex-wrap:wrap}'
    + '@media (max-width:600px){.of-prov{padding:9px 12px;gap:6px 10px;margin:8px 0 2px}.of-prov-pill{font-size:11px;padding:2px 8px}.of-prov p{font-size:13px;flex-basis:100%}.of-prov-btns .btn{min-height:36px;padding:6px 12px;font-size:14px}}'
    + '@media print{.of-prov{display:none}}';
  document.head.appendChild(css);
})();
