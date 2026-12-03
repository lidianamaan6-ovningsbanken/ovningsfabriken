/* ===== Timern tål att mobilen används som vanligt =====
 * Tiden räknas redan på klockan, så låst skärm och appbyte ger rätt tid. Men om Safari stänger fliken i bakgrunden
 * började passet om från block 1. Nu sparas pågående pass (block, tid kvar, igång/paus) på enheten och återupptas
 * när appen öppnas igen. Tiden som gått medan appen var stängd räknas med. Tar tiden slut stannar timern på blocket –
 * den går aldrig vidare till nästa block utan att tränaren trycker. */
const RUN_KEY = workspaceStorageKey('of-run');
const RUN_MAX_MS = 5 * 3600 * 1000;
function runSpara() {
  try {
    if (!RUN) { localStorage.removeItem(RUN_KEY); return; }
    const { sid, i, left, running, done, warned, last } = RUN;
    localStorage.setItem(RUN_KEY, JSON.stringify({ sid, i, left, running, done, warned, last: running ? last : Date.now(), at: Date.now() }));
  } catch (e) { }
}
function runAterstall() {
  if (RUN) return false;
  let d = null; try { d = JSON.parse(localStorage.getItem(RUN_KEY) || 'null'); } catch (e) { }
  if (!d || !d.sid) return false;
  const s = SESS[d.sid];
  if (!s || !s.blocks || !s.blocks[d.i] || Date.now() - (d.at || 0) > RUN_MAX_MS) { try { localStorage.removeItem(RUN_KEY); } catch (e) { } return false; }
  RUN = { sid: d.sid, i: d.i, left: Number(d.left) || 0, running: !!d.running, done: !!d.done, warned: !!d.warned, last: Number(d.last) || Date.now() };
  keepRunScreenAwake();
  if (RUN.running) {
    /* räkna in tiden medan appen var stängd; tar den slut stannar timern på blocket */
    RUN.left -= Math.max(0, Date.now() - RUN.last) / 1000; RUN.last = Date.now();
    if (RUN.left <= 0) { RUN.left = 0; RUN.running = false; RUN.done = true; }
    else { clearInterval(RUNT); RUNT = setInterval(runTick, 250); }
  }
  renderRun(); runSpara();
  const b = s.blocks[RUN.i];
  toast('Passet fortsätter: block ' + (RUN.i + 1) + ' av ' + s.blocks.length + ', ' + b.ex.name + (RUN.done ? ' – tiden är ute' : ', ' + mmss(RUN.left) + ' kvar' + (RUN.running ? '' : ' (pausad)')));
  return true;
}
/* Spara vid varje ändring: start, paus, nästa block, +1 min, stäng */
const __runStartSp = runStart; runStart = function () { const r = __runStartSp.apply(this, arguments); runSpara(); return r; };
const __runGoSp = runGo; runGo = function () { const r = __runGoSp.apply(this, arguments); runSpara(); return r; };
const __runCloseSp = runClose; runClose = function () { const r = __runCloseSp.apply(this, arguments); runSpara(); return r; };
const __runTickSp = runTick; let RUN_SP_T = 0;
runTick = function () { const r = __runTickSp.apply(this, arguments); const now = Date.now(); if (!RUN || !RUN.running || now - RUN_SP_T > 1000) { RUN_SP_T = now; runSpara(); } return r; };
document.addEventListener('click', e => { const a = e.target && e.target.closest && e.target.closest('[data-a^="run"],[data-a="workspaceFinish"]'); if (a) setTimeout(runSpara, 0); });
document.addEventListener('visibilitychange', () => { if (document.hidden) runSpara(); });
window.addEventListener('pagehide', () => runSpara());
/* När appen öppnas: återuppta ett pågående pass */
setTimeout(() => { try { runAterstall(); } catch (e) { } }, 400);
