/* ===== Ställ in eller flytta ett pass =====
 * Tisdagens träning ställs in: tränaren flyttar passet till en annan dag samma vecka (lagets träningsdagar markerade).
 * Passet behåller vecka, tema och steg. Har dagen redan ett pass väljer tränaren om det ska ersättas eller ligga kvar.
 * Ett inställt pass ligger kvar synligt som ”Inställt”, räknas inte som planerat och kan inte markeras som genomfört.
 * Båda passen visar vad som ändrades, och flytten går att ångra. */
let FLY = null;   /* { sid, date, ersatt } medan dialogen är öppen */
const flyD = ymd => new Date(ymd + 'T12:00');
const flyNamn = ymd => { const d = flyD(ymd); return seDagNamn(d) + ' ' + seDatum(d).replace(/\.$/, ''); };
const flyNamnRa = ymd => { const d = flyD(ymd); return seDagNamn(d) + ' ' + seDatum(d); };   /* som säsongen skriver namnet */
const flyKort = ymd => fmtDate(ymd).replace(/\.$/, '');
/* Dagar att flytta till: resten av passets vecka (säsongspass behåller veckans tema), annars kommande 7 dagar */
function flyDagar(s) {
  const idag = todayStr(); const out = [];
  if (s.week && s.date) {
    const d = flyD(s.date); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    for (let k = 0; k < 7; k++) { const x = new Date(d); x.setDate(d.getDate() + k); const y = seYmd(x); if (y >= idag && y !== s.date) out.push(y); }
  } else { for (let k = 0; k < 8; k++) { const y = addDays(idag, k); if (y !== s.date) out.push(y); } }
  return out;
}
const flyAnnat = (s, ymd) => sessList().find(x => x.id !== s.id && x.date === ymd && !x.installt && x.blocks && x.blocks.length && (!s.teamId || !x.teamId || x.teamId === s.teamId));
function flyHTML(s) {
  const L = lagDagar(); const D = flyDagar(s);
  const forval = FLY.date; const krock = forval && flyAnnat(s, forval);
  const tema = s.lp ? lpThemeName(s.lp) : (s.focus || '').split(' · ')[0];
  return '<div class="modal-wrap" role="dialog" aria-modal="true" aria-labelledby="fly-h"><div class="modal wp fly">'
    + '<h2 id="fly-h">Ställ in eller flytta passet</h2><p class="small muted">' + esc(s.name) + ' · ' + esc(flyKort(s.date)) + '</p>'
    + '<span class="label">Flytta till</span>'
    + (D.length ? '<div class="wp-dagar" role="group" aria-label="Välj dag">' + D.map(y => { const d = flyD(y); const on = y === forval; const har = flyAnnat(s, y);
      return '<button type="button" class="chip' + (on ? ' on' : '') + (L.includes(d.getDay()) ? ' lag' : '') + '" data-a="flyDag" data-d="' + y + '" aria-pressed="' + on + '">' + seDagNamn(d).slice(0, 3) + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + (har ? ' ·  har pass' : '') + '</button>'; }).join('') + '</div>'
      : '<p class="small muted">Det finns ingen dag kvar den här veckan att flytta till.</p>')
    + (s.week && tema ? '<p class="tiny muted">Passet behåller vecka ' + esc(String(s.week)) + ' och temat ' + esc(tema) + '. ' + (L.length ? 'Markerade dagar är lagets träningsdagar.' : '') + '</p>' : '')
    + (krock ? '<div class="fly-krock small"><p><b>Den dagen finns redan ett pass:</b> ' + esc(krock.name) + '</p>'
      + '<label><input type="radio" name="fly-e" data-fly-e="1"' + (FLY.ersatt ? ' checked' : '') + '> Ersätt det – det passet blir inställt</label>'
      + '<label><input type="radio" name="fly-e" data-fly-e="0"' + (FLY.ersatt ? '' : ' checked') + '> Behåll båda passen den dagen</label></div>' : '')
    + '<div class="up-btns">' + (forval ? '<button type="button" class="btn primary" data-a="flyFlytta">Flytta till ' + esc(flyNamn(forval).toLowerCase()) + '</button>' : '')
    + '<button type="button" class="btn" data-a="flyInstall">Ställ in utan att flytta</button><button type="button" class="btn ghost" data-a="flyStang">Avbryt</button></div></div></div>';
}
function flyVisa() {
  const s = FLY && SESS[FLY.sid]; const r = $('#m2-root'); if (!s || !r) return;
  r.innerHTML = flyHTML(s);
  r.querySelectorAll('[data-fly-e]').forEach(i => i.addEventListener('change', e => { if (FLY) FLY.ersatt = e.target.dataset.flyE === '1'; }));
}
function flyOppna(s) {
  const L = lagDagar(); const D = flyDagar(s);
  const fri = y => !flyAnnat(s, y);
  const forval = D.find(y => L.includes(flyD(y).getDay()) && fri(y)) || D.find(y => L.includes(flyD(y).getDay())) || D.find(fri) || D[0] || '';
  FLY = { sid: s.id, date: forval, ersatt: true }; flyVisa();
}
/* Namnet följer med dagen: ”Tisdag 8 dec – …” blir ”Torsdag 10 dec – …” */
function flyByt(s, ny) {
  for (const f of [flyNamnRa, flyNamn]) { const g = f(s.date); if (s.name && s.name.toLowerCase().startsWith(g.toLowerCase())) { s.name = f(ny) + s.name.slice(g.length); break; } }
  s.date = ny;
}
function flyFlytta() {
  const u = FLY; const s = u && SESS[u.sid]; if (!s || !u.date) return;
  const fran = s.date, franNamn = s.name; const annat = flyAnnat(s, u.date);
  const ersatte = annat && u.ersatt ? annat : null;
  flyByt(s, u.date);
  s.flyttad = { fran, franNamn, till: u.date, at: Date.now(), ersatte: ersatte ? ersatte.id : null };
  delete s.installt; saveSess(s);
  if (ersatte) { ersatte.installt = { at: Date.now(), ersattAv: s.id, orsak: 'Ersatt av ' + s.name }; saveSess(ersatte); }
  FLY = null; closeM2(); persistSess(); openSess(s.id, true);
  toast('Passet ligger nu ' + flyKort(u.date) + (ersatte ? ' · det tidigare passet den dagen är inställt' : ''));
}
function flyAngra(s) {
  const f = s && s.flyttad; if (!f) return;
  const nu = s.date; if (f.franNamn) { s.name = f.franNamn; s.date = f.fran; } else flyByt(s, f.fran);
  if (f.ersatte && SESS[f.ersatte]) { delete SESS[f.ersatte].installt; saveSess(SESS[f.ersatte]); }
  delete s.flyttad; saveSess(s); persistSess(); openSess(s.id, true); toast('Flytten är ångrad – passet ligger ' + flyKort(s.date) + ' igen' + (nu ? '' : ''));
}
/* Passvyn: knappen, och vad som har ändrats */
const __sessHTMLFly = sessHTML;
sessHTML = function (s) {
  let h = __sessHTMLFly.apply(this, arguments); if (!s || !Array.isArray(s.blocks)) return h;
  const kn = '<button type="button" class="btn" data-a="flyOppna">Ställ in / flytta</button>';
  const ab = h.indexOf('data-a="sessAttend"'); const st = ab >= 0 ? h.lastIndexOf('<button', ab) : -1;
  if (st >= 0 && !s.installt) h = h.slice(0, st) + kn + h.slice(st);
  let box = '';
  if (s.installt) {
    const av = s.installt.ersattAv && SESS[s.installt.ersattAv];
    box = '<div class="fly-box inst card" role="status"><p><b>Passet är inställt.</b> ' + (av ? esc(av.name) + ' (flyttat hit från ' + esc(flyKort(av.flyttad.fran)) + ') ligger på den här dagen i stället.' : 'Det räknas inte som planerat eller genomfört i träningshistoriken.') + '</p>'
      + '<button type="button" class="btn sm" data-a="flyTillbaka">Ta tillbaka passet</button></div>';
    h = h.replace(/<section class="card gj-sum">[\s\S]*?<\/section>/, '').replace(/<div class="gj-sum[\s\S]*?<\/div>/, '');
  } else if (s.flyttad) {
    const e = s.flyttad.ersatte && SESS[s.flyttad.ersatte];
    box = '<div class="fly-box card" role="status"><p><b>Flyttat från ' + esc(flyNamn(s.flyttad.fran).toLowerCase()) + '.</b>' + (s.week ? ' Vecka ' + esc(String(s.week)) + ' och temat är kvar.' : '') + (e ? ' ' + esc(e.name) + ' är inställt.' : '') + '</p>'
      + '<button type="button" class="btn sm" data-a="flyAngra">Ångra flytten</button></div>';
  }
  if (box) { const i = h.indexOf('<div class="of-section-head"><h2>Passets upplägg'); h = i >= 0 ? h.slice(0, i) + box + h.slice(i) : box + h; }
  return h;
};
/* Listor: inställda pass syns men är markerade */
function flyMarkera(h) {
  sessList().filter(s => s.installt).forEach(s => {
    h = h.replace(new RegExp('<button type="button" class="(sess-card|se-dag)"( data-a="openSess" data-id="' + s.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '">)'), '<button type="button" class="$1 fly-inst"$2<span class="fly-tag">Inställt</span>');
  });
  sessList().filter(s => s.flyttad && !s.installt).forEach(s => {
    h = h.replace(new RegExp('(<button type="button" class="(?:sess-card|se-dag)" data-a="openSess" data-id="' + s.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '">)'), '$1<span class="fly-tag flyttad">Flyttat</span>');
  });
  return h;
}
const __passListHTMLFly = passListHTML; passListHTML = function () { return flyMarkera(__passListHTMLFly.apply(this, arguments)); };
const __seasonHTMLFly = seasonHTML; seasonHTML = function () { return flyMarkera(__seasonHTMLFly.apply(this, arguments)); };
Object.assign(A, {
  flyOppna: () => { const s = curSess(); if (s) flyOppna(s); },
  flyDag: el => { if (!FLY) return; FLY.date = el.dataset.d; flyVisa(); },
  flyStang: () => { FLY = null; closeM2(); },
  flyFlytta: () => flyFlytta(),
  flyInstall: () => {
    const s = FLY && SESS[FLY.sid]; if (!s) return; FLY = null; closeM2();
    s.installt = { at: Date.now() }; saveSess(s); persistSess(); openSess(s.id, true); toast('Passet är inställt. Det räknas inte som planerat.');
  },
  flyTillbaka: () => {
    const s = curSess(); if (!s || !s.installt) return; const av = s.installt.ersattAv && SESS[s.installt.ersattAv];
    if (av && av.flyttad) { flyAngra(av); openSess(s.id, true); return; }
    delete s.installt; saveSess(s); persistSess(); openSess(s.id, true); toast('Passet är tillbaka');
  },
  flyAngra: () => flyAngra(curSess()),
});
(function () {
  const css = document.createElement('style');
  css.textContent = '.fly-box{padding:10px 14px;margin:12px 0;background:#eef4fb;border-color:#9bb8d8}.fly-box.inst{background:#f4f1ec;border-color:#c9bfae}.fly-box p{margin:0 0 6px}'
    + '.fly .up-btns{flex-wrap:wrap}.fly-krock{margin:8px 0;padding:8px 12px;border-radius:12px;background:#fff6e5;display:grid;gap:4px}.fly-krock p{margin:0}.fly-krock label{display:flex;gap:8px;align-items:center}'
    + '.fly-inst{opacity:.6}.fly-inst b,.fly-inst .se-ovn{text-decoration:line-through}.fly-tag{display:inline-block;align-self:flex-start;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;border-radius:999px;padding:1px 8px;background:#e7e1d6;color:#5a4a2e}'
    + '.fly-tag.flyttad{background:#dbe8f6;color:#1e4a7a}';
  document.head.appendChild(css);
})();
/* Ett inställt pass kan inte bli genomfört av misstag */
['gjortPass', 'gjortVaxla'].forEach(k => { const f = A[k]; A[k] = function () { const s = curSess(); if (s && s.installt) { toast('Passet är inställt – ta tillbaka det först'); return; } return f.apply(this, arguments); }; });
