
/* ===== Rätt skede för varje övning och snabbval som riktiga filter =====
 * – Lekar ligger under Förberedelse, inte under Speluppbyggnad
 * – Målvaktsövningar med skott, inlägg och djupledsbollar ligger under Förhindra och rädda avslut.
 *   Målvaktens speluppbyggnad (speldjup, igångsättning, utkast och inspark) står kvar.
 * – Snabbvalen (Press, Avslut, Rondo …) filtrerar på skede och övningstyp i stället för att söka efter ordet i texten
 * – Organisationsrader som bara upprepar formatraden tas bort */
{
  const FLYTT = {
    svb95: ['Försvar', 'Förhindra och rädda avslut'], svb96: ['Försvar', 'Förhindra och rädda avslut'], svb69779: ['Försvar', 'Förhindra och rädda avslut'],
    svb99: ['Anfall', 'Kontring'], svb296: ['Anfall', 'Komma till avslut och göra mål'],
  };
  BANK.forEach(b => {
    if (FLYTT[b.id]) { b.phase = FLYTT[b.id][0]; b.stage = FLYTT[b.id][1]; }
    else if (/^Lek/.test(b.type || '') && b.phase !== 'Förberedelse' && /speluppbyggnad/i.test(b.stage || '')) { b.phase = 'Förberedelse'; b.stage = ''; }
    if (b.org && b.orig && String(b.org).trim() === String(b.orig).trim()) b.org = '';
  });
}

const SV_FILTER = {
  'speluppbyggnad': b => b.stage === 'Speluppbyggnad',
  'kontring': b => b.stage === 'Kontring' || b.stage === 'Omställning till anfall',
  'atererovring': b => b.stage === 'Återerövring' || b.stage === 'Omställning till försvar',
  'avslut': b => b.stage === 'Komma till avslut och göra mål' || catOf(b) === 'fin',
  'forsvar': b => b.phase === 'Försvar',
  'press': b => b.stage === 'Förhindra speluppbyggnad' || b.stage === 'Återerövring' || catOf(b) === 'press',
  'rondo': b => b.type === 'Rondo' || /rondo/i.test(b.name || ''),
  '1 mot 1': b => catOf(b) === 'duel' || /(^|\D)1 ?mot ?1(\D|$)/i.test(b.name || ''),
  'uppvarmning': b => b.phase === 'Förberedelse' || ['fys', 'prev'].includes(catOf(b)) || /uppvärm/i.test(b.name || ''),
  'knakontroll': b => catOf(b) === 'prev' || /knäkontroll/i.test(b.name || ''),
};
const svFilter = q => SV_FILTER[sokFold(String(q || '').trim())] || null;

/* Snabbval: bara övningar i rätt skede eller av rätt typ, bäst passande och med film eller animation först */
{
  const f0 = searchBank;
  searchBank = function (q, pool, n) {
    const f = svFilter(q); if (!f) return f0.apply(this, arguments);
    const rang = b => { const s = passarIdag(b).status; return s === 'direkt' ? 2 : s === 'anpassning' ? 1 : 0; };
    const media = b => OF_EXERCISE_FILM_IDS.has(b.id) ? 2 : (ANIMS[b.id] ? 1 : 0);
    const lista = (pool || BANK).filter(f);
    const sc = new Map(lista.map(b => [b, [rang(b), media(b), Number(b.src === 'svb')]]));
    lista.sort((a, b) => { const A2 = sc.get(a), B2 = sc.get(b); return B2[0] - A2[0] || B2[1] - A2[1] || A2[2] - B2[2]; });
    return n ? lista.slice(0, n) : lista;
  };
  const r0 = svRelevant;
  svRelevant = function (b, q) { const f = svFilter(q); return f ? f(b) : r0(b, q); };
}

/* Tre bra val: när inget kontrollerat passar exakt idag – säg vad man kan göra i stället */
{
  const f0 = svTreHTML;
  svTreHTML = function (matches, q) {
    const h = f0(matches, q);
    if (!/sv-tom/.test(h) || !matches.length) return h;
    return '<section class="sv-tre sv-tom" aria-labelledby="sv-h"><h2 id="sv-h">' + matches.length + ' övningar för ”' + esc(q) + '”</h2><p class="small">Ingen av dem är ännu kontrollerad för just ' + ST.n + ' spelare och ' + piGk() + ' MV, så vi föreslår inga tre automatiskt. Öppna en övning nedan – grupperna och ytan räknas om efter er trupp.</p></section>';
  };
}
