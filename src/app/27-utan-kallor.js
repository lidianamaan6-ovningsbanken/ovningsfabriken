
/* ===== Inga källor =====
 * Övningarna visas som Övningsfabrikens egna: inga hänvisningar till FIFA, UEFA, FA, 360Player, SvFF:s övningsbank
 * eller andra länders förbund. Nivåerna heter Grund, Fördjupning och Avancerad i stället för UEFA C, B och A.
 * Sparade inställningar från tidigare versioner (”UEFA B”) översätts här. */
(function () {
  const NY = { 'UEFA C': 'Grund', 'UEFA B': 'Fördjupning', 'UEFA A': 'Avancerad' };
  try { if (NY[ST.level]) { ST.level = NY[ST.level]; persist(); } } catch (e) { }
  try { if (ST.bankLand && ST.bankLand !== 'all') { ST.bankLand = 'all'; persist(); } } catch (e) { }   // gammalt källfilter ska inte gömma övningar
  try { if (ST.bankStyle && ST.bankStyle !== 'all') { ST.bankStyle = 'all'; persist(); } } catch (e) { }
})();

/* Övningarnas texter: ta bort ”Inspirerat av …”-meningar och förbundsnamn i titlar som ”Spel 8v8 (UEFA B)” */
(function () {
  const INSP = /\s*[Ii]nspirera[dt] av [^.]*\.(?=\s|$)/g;
  const JFA = /\s*[^.]*\bJFA\b[^.]*\.(?=\s|$)/g;   // japanska förbundet nämns i några lekar
  const TITEL = /\s*\((?:UEFA|FIFA|SvFF|FA)\b[^)]*\)/g;
  const tvätta = b => {
    if (b.name) b.name = b.name.replace(TITEL, '').replace(/^SvFF( [A-E])?\s*[-–]\s*/, '').trim();
    for (const k of ['orig', 'org', 'rules', 'explanation', 'purpose', 'easier', 'harder']) if (typeof b[k] === 'string') b[k] = b[k].replace(INSP, '').replace(JFA, '').replace(/\bSvFF( [A-E])?\s*[-–]\s*/g, '').trim();
  };
  try { BANK.forEach(tvätta); } catch (e) { }
})();
