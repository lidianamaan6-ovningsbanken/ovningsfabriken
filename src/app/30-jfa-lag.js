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

/* ===== Spelformen styr övningarna strikt =====
 * 1. En övning som uttryckligen spelas med fler spelare per lag än lagets spelform (”8 mot 5” för 7 mot 7) visas inte.
 * 2. Begrepp som bara finns i större spelformer visas inte: fem korridorer och 11-mannaformationer för 7 mot 7 och 9 mot 9,
 *    ytterbackar och backfyra för 7 mot 7 (där spelar laget 2-3-1 eller 1-2-1-2).
 * 3. Läroplanens filter använder lagets spelform – inte den spelform läroplanen räknar med för åldern. */
const SF_STOR = /fem korridorer|5 korridorer|3-2-5|4-3-3|4-4-2|3-5-2|3-4-3|4-2-3-1|11 mot 11|11v11/i;
const SF_STOR7 = /ytterback|backfyra|fyrbackslinje|mittback(?:ar|sparet)|9 mot 9|9v9/i;
function sfText(b) { return [b.name, b.orig, b.org, b.rules].filter(x => typeof x === 'string').join(' '); }
function sfForStor(b, sf) {
  const n = parseInt(sf, 10); if (!n || n >= 11) return false;
  const t = sfText(b);
  if (SF_STOR.test(t)) return true;
  if (n <= 7 && SF_STOR7.test(t)) return true;
  return [...t.matchAll(/(\d{1,2})\s*(?:mot|v|vs)\s*(\d{1,2})/gi)].some(m => { const a = +m[1], c = +m[2]; return a <= 11 && c <= 11 && Math.max(a, c) > n && a + c > 2 * n - 1; });
}
const __profScoreLag = profScore;
profScore = function (b, p) {
  let sc = __profScoreLag(b, p);
  if (b && p && p.sf && !(Array.isArray(b.sfx) && b.sfx.length) && sfForStor(b, p.sf)) sc -= 50;   // Sams egna övningar har redan sin spelform angiven
  return sc;
};
const __lpProfLag = lpProf;
lpProf = function (age) { const p = __lpProfLag(age); const t = clubTeam(); if (t && t.sf && age === lpAge()) { p.sf = t.sf; p.prefer = (SF_PROF[t.sf] || {}).prefer || p.prefer; } return p; };
