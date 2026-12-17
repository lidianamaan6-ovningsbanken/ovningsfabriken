/* Granskningen: matchen i tre lägen – före match, under match och efter match. Ett val överst visar bara det som
 * hör till den delen. Allt ligger kvar i vyn (döljs med CSS), så att befintliga åtgärder och sparade värden fungerar som förut.
 * Standardläget följer matchens status: ny eller planerad match = före, pågående = under, avslutad = efter. */
const MFASE = {};
const MFASER = [['fore', 'Före match'], ['under', 'Under match'], ['efter', 'Efter match']];
function matchFas(m) { return MFASE[m.id] || (m.live && m.live.ended ? 'efter' : m.live ? 'under' : 'fore'); }
const __matchHTMLFaser = matchHTML;
matchHTML = function (m) {
  const ph = matchFas(m);
  let h = __matchHTMLFaser.apply(this, arguments);
  const seg = '<div class="mini-seg match-fas" role="group" aria-label="Del av matchen">'
    + MFASER.map(([k, l]) => '<button type="button" data-a="mPhase" data-v="' + k + '" class="' + (ph === k ? 'on' : '') + '" aria-pressed="' + (ph === k) + '">' + l + '</button>').join('') + '</div>';
  h = h.replace('<button type="button" class="btn primary big live-go"', seg + '<button type="button" class="btn primary big live-go"');
  return h.replace('<div class="det sess mdet"', '<div class="det sess mdet" data-phase="' + ph + '"');
};
A.mPhase = el => { if (MOPEN) { MFASE[MOPEN] = el.dataset.v; openMatch(MOPEN, true); } };
