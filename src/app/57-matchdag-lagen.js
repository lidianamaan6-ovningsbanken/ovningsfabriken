/* ===== Matchdag: tydliga lägen och en klocka man kan lita på =====
 * – Läget står överst: Förberedd, Pågår, Periodpaus eller Avslutad.
 * – Klockan fortsätter när Matchdagen stängs eller telefonen låses. När den öppnas igen räknas tiden ikapp
 *   (som mest till periodens slut) – både matchklockan och speltiden för dem som var på planen.
 * – "Nästa period" går inte före avspark. Att avsluta matchen innan full tid måste bekräftas. */
function mdLage(L) {
  if (!L) return ['forb', 'Förberedd'];
  if (L.ended) return ['slut', 'Avslutad'];
  if (L.running) return ['pagar', 'Pågår'];
  if (!L.clock || L.clock === (L.lateStart || 0) && !L.everRun) return ['forb', 'Förberedd'];
  return ['paus', L.clock >= L.period * L.perMin * 60 ? 'Periodpaus' : 'Paus'];
}
const __liveCloseMd = liveClose;
liveClose = function () {
  const m = LIVE && MX.matches[LIVE.id]; const L = m && m.live; const gick = !!(L && L.running && !LIVE.ro);
  const r = __liveCloseMd.apply(this, arguments);
  if (gick) { L.running = true; L.runAt = Date.now(); saveMx('matches', m, true); toast('Klockan fortsätter – öppna Matchdagen för att se den'); }
  return r;
};
const __liveOpenMd = liveOpen;
liveOpen = function (m) {
  const L = m && m.live;
  if (L && L.running && L.runAt) { const ms = Math.max(0, Date.now() - L.runAt); delete L.runAt; LIVE = { id: m.id, last: performance.now() - ms }; try { liveTick(); } catch (e) { } LIVE = null; }
  return __liveOpenMd.apply(this, arguments);
};
/* Telefonen låst eller annan app: tiden räknas också ikapp (setInterval sover i bakgrunden) */
document.addEventListener('visibilitychange', () => {
  if (!LIVE || document.visibilityState !== 'visible') return; const m = MX.matches[LIVE.id]; if (!m || !m.live || !m.live.running || LIVE.ro) return;
  try { liveTick(); } catch (e) { }
});
const __liveHTMLMd = liveHTML;
liveHTML = function (m) {
  let h = __liveHTMLMd.apply(this, arguments); const L = m.live; const [k, t] = mdLage(L);
  const forb = k === 'forb';
  h = h.replace('<div class="lv-score">', '<div class="md-lage md-' + k + '" role="status"><b>' + t + '</b>' + (forb ? '<span>Klockan fortsätter även om du stänger Matchdagen eller låser telefonen.</span>' : k === 'pagar' ? '<span>Period ' + L.period + ' av ' + L.periods + '</span>' : '') + '</div><div class="lv-score">');
  if (forb) h = h.replace('data-a="livePeriod"', 'data-a="livePeriod" disabled title="Starta matchen först"');
  return h;
};
const __liveToggleMd = A.liveToggle;
A.liveToggle = el => { const m = MX.matches[LIVE.id]; if (m && m.live) m.live.everRun = true; return __liveToggleMd(el); };
const __livePeriodMd = A.livePeriod;
A.livePeriod = el => { const m = MX.matches[LIVE.id]; const L = m && m.live; if (!L || !L.everRun && !L.clock) { toast('Starta matchen först'); return; } return __livePeriodMd(el); };
const __liveEndMd = A.liveEnd;
A.liveEnd = el => {
  const m = LIVE && MX.matches[LIVE.id]; const L = m && m.live;
  if (L && !L.ended) {
    const tot = L.periods * L.perMin * 60;
    if (L.clock < tot - 1) { const mm = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); if (!confirm('Matchen är inte slut enligt klockan (' + mm(L.clock) + ' av ' + mm(tot) + '). Avsluta ändå?')) return; }
  }
  return __liveEndMd(el);
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.md-lage{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;margin:4px 0 8px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.1);font-size:14px}.md-lage b{text-transform:uppercase;letter-spacing:.04em}.md-pagar b{color:#7ee2a8}.md-paus b{color:#ffd36b}.md-slut b{color:#ffb3a7}';
  document.head.appendChild(css);
})();
