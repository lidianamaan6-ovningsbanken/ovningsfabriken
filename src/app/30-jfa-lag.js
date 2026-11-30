/* ===== JFA:s laglista (december 2026) =====
 * 19 lag med spelform från klubben. När appen startar:
 *  – tränare som valt ett lag som bytt id (P2014 → P2014A, P2015F → P2015A, P2016 → P2016U1) flyttas till det nya laget
 *  – lagets spelform, antal spelare, passlängd och träningsdagar sätts om ifall lagets spelform har ändrats
 * Övningsbanken, passbyggaren, säsongen, utskrifter och PDF:er läser sedan spelformen från laget. */
(function () {
  let ändrat = false;
  if (ST.team && JFA_ALIAS[ST.team]) { ST.team = JFA_ALIAS[ST.team]; ändrat = true; }
  const t = clubTeam();
  if (t && (ändrat || (ST.jfaLag !== 1 && ST.spelform !== t.sf))) { applyTeam(t); ändrat = true; }
  if (ST.jfaLag !== 1) { ST.jfaLag = 1; ändrat = true; }
  if (ändrat) { try { persist(); } catch (e) { } }
})();
