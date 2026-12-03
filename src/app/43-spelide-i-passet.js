/* ===== Spelidén syns i passet, och det syns vad som styr passet =====
 * Överst i passet: varifrån fokus kommer (veckan i säsongsplanen, ett återanvänt pass eller tränaren själv),
 * varifrån coachpunkten kommer (läroplanens mål, lagets spelidé eller tränaren), och vilken princip i lagets spelidé
 * passet tränar. Säger veckans mål och lagets princip olika saker väljer tränaren vad som gäller idag.
 * På varje block utom uppvärmningen: lagets princip för blockets skede och vad tränaren ska titta efter –
 * eller att ingen av lagets principer gäller det skedet. */
const IDE_PAR = { 'Kontring': 'Omställning till anfall', 'Omställning till anfall': 'Kontring', 'Återerövring': 'Omställning till försvar', 'Omställning till försvar': 'Återerövring' };
/* Lagets principer för ett skede: exakt skede först, sedan närliggande, sist övergripande */
function idePrinciper(stage) {
  const P = (idea().principles || []).map((p, i) => Object.assign({ nr: i + 1 }, p));
  if (P.length) {
    const exakt = P.filter(p => p.stage === stage), nara = P.filter(p => p.stage === IDE_PAR[stage]), over = P.filter(p => p.stage === 'Övergripande');
    return { egen: true, list: exakt.length ? exakt : nara.length ? nara : over, over: !exakt.length && !nara.length };
  }
  if (ofIsJfa() && typeof CLUB_IDEA !== 'undefined') {   /* klubbens spelidé när laget inte skrivit egna principer */
    const fas = stagePhase(stage); const t = fas === 'Försvar' ? CLUB_IDEA.forsvar : fas === 'Omställning' ? CLUB_IDEA.omst : CLUB_IDEA.anfall;
    return { egen: false, list: [{ nr: 0, stage: fas, text: t.split('. ')[0].replace(/\.$/, '') + '.' }], over: false };
  }
  return { egen: false, list: [], over: false };
}
const ideTitta = ex => { const c = ex && (ex.coachingPoints || ex.points); const a = Array.isArray(c) ? c : String(c || '').split(/\n+/); return String(a.find(x => String(x).trim()) || '').trim(); };
const ideNamn = p => p.nr ? 'Princip ' + p.nr : 'Klubbens spelidé';
/* Passets skede: säsongens tema, annars huvuddelens övning */
function passSkede(s) {
  if (s.lp && s.lp.stage) return s.lp.stage;
  const b = s.blocks.find(x => x.kind === 'main') || s.blocks.find(x => x.kind !== 'warm') || s.blocks[0];
  return b && b.ex && b.ex.stage || '';
}
function styrHTML(s) {
  const sk = passSkede(s); const I = idePrinciper(sk); const p = I.list[0];
  const per = s.periodId && ((ST.season || {}).periods || []).find(x => x.id === s.periodId);
  const tema = s.lp ? lpThemeName(s.lp) : per ? per.stage : '';
  const fokus = s.week && (s.lp || per) ? 'Fokus kommer från <b>vecka ' + esc(String(s.week)) + '</b> i säsongsplanen' + (tema ? ' (' + esc(tema) + ')' : '') + '.'
    : s.igenFran ? 'Fokus kommer från passet du körde igen (' + esc(s.igenFran.name) + ').'
    : s.focus ? 'Fokus har du satt själv.' : 'Passet har inget fokus än.';
  const coachLp = s.coachLp !== undefined ? s.coachLp : (s.coachKalla === 'ide' ? '' : s.coach || '');
  const coach = s.coachKalla === 'ide' && p ? 'Coachpunkten kommer från <b>lagets spelidé</b> (' + esc(ideNamn(p)) + ').'
    : s.coach && s.lp ? 'Coachpunkten kommer från <b>läroplanens lärandemål</b> för veckans tema.'
    : s.coach ? 'Coachpunkten har du eller AI:n skrivit.' : '';
  let h = '<div class="styr card" aria-label="Vad styr passet"><span class="label">Vad styr passet</span><p class="small">' + fokus + (coach ? ' ' + coach : '') + '</p>';
  if (p) {
    h += '<p class="small ide-princ"><b>Lagets princip' + (I.egen ? '' : ' (klubbens spelidé)') + ':</b> ' + esc(p.text) + (I.over ? ' <span class="muted">– övergripande, laget har ingen princip för ' + esc(sk.toLowerCase()) + '</span>' : '') + '</p>';
    if (coachLp && p.text && coachLp.trim() !== p.text.trim()) {
      const val = s.coachKalla === 'ide' ? 'ide' : s.coachKalla === 'lp' ? 'lp' : '';
      h += '<div class="styr-val"><p class="small">' + (val ? 'Du har valt att coacha på <b>' + (val === 'ide' ? 'lagets princip' : 'veckans mål') + '</b> idag.' : 'Veckans mål och lagets princip säger olika saker. <b>Vad ska du coacha idag?</b>') + '</p><div class="row">'
        + '<button type="button" class="chip' + (val === 'lp' ? ' on' : '') + '" data-a="styrVal" data-v="lp" aria-pressed="' + (val === 'lp') + '">Veckans mål</button>'
        + '<button type="button" class="chip' + (val === 'ide' ? ' on' : '') + '" data-a="styrVal" data-v="ide" aria-pressed="' + (val === 'ide') + '">Lagets princip</button></div></div>';
    }
  } else if (sk) {
    h += '<p class="small muted">' + ((idea().principles || []).length ? 'Ingen av lagets principer gäller ' + esc(sk.toLowerCase()) + ' – passet styrs av ' + (s.lp ? 'veckans tema' : 'fokus') + '.'
      : 'Laget har ingen spelidé inskriven. <button type="button" class="link-b" data-a="styrIde">Lägg till principer</button> så syns de här i varje pass.') + '</p>';
  }
  return h + '</div>';
}
function ideBlockHTML(b) {
  if (!b || !b.ex || b.kind === 'warm') return '';
  const sk = b.ex.stage || ''; if (!sk) return '';
  const I = idePrinciper(sk); const p = I.list[0]; const t = ideTitta(b.ex);
  if (!p) return (idea().principles || []).length ? '<p class="tiny muted ide-rad">Ingen av lagets principer gäller ' + esc(sk.toLowerCase()) + '.</p>' : '';
  return '<p class="small ide-rad"><b>Lagets princip:</b> ' + esc(p.text) + (I.over ? ' <span class="muted">(övergripande)</span>' : '') + (t ? '<br><b>Titta efter:</b> ' + esc(t) : '') + '</p>';
}
const __sessHTMLIde = sessHTML;
sessHTML = function (s) {
  let h = __sessHTMLIde.apply(this, arguments); if (!s || !Array.isArray(s.blocks) || !s.blocks.length) return h;
  const i = h.indexOf('<div class="of-section-head"><h2>Passets upplägg'); if (i >= 0) h = h.slice(0, i) + styrHTML(s) + h.slice(i);
  const parts = h.split('<details class="of-block-edit">');
  if (parts.length === s.blocks.length + 1) h = parts[0] + s.blocks.map((b, k) => ideBlockHTML(b) + '<details class="of-block-edit">' + parts[k + 1]).join('');
  return h;
};
Object.assign(A, {
  styrVal: el => {
    const s = curSess(); if (!s) return; const v = el.dataset.v;
    if (s.coachLp === undefined) s.coachLp = s.coach || '';
    const p = idePrinciper(passSkede(s)).list[0];
    if (v === 'ide' && p) { s.coach = p.text; s.coachKalla = 'ide'; } else { s.coach = s.coachLp; s.coachKalla = 'lp'; }
    saveSess(s); openSess(s.id, true); toast(v === 'ide' ? 'Coacha idag: lagets princip' : 'Coacha idag: veckans mål');
  },
  styrIde: () => { if (SOPEN) closeSess(); ST.view = 'plan'; ST.planSub = 'idea'; persist(); render(); },
});
(function () {
  const css = document.createElement('style');
  css.textContent = '.styr{padding:10px 14px;margin:12px 0;display:grid;gap:4px}.styr p{margin:0}.ide-princ{padding-left:10px;border-left:3px solid #1f7a4d}'
    + '.styr-val{margin-top:4px}.styr-val .row{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}.ide-rad{margin:4px 0;padding-left:10px;border-left:3px solid #9cc3a9}';
  document.head.appendChild(css);
})();
