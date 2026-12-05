/* ===== Lanseringsgranskningen: rätt lagläge och inga gröna löften som inte stämmer =====
 * Lagläge
 * – Ett lag som inte hör till licensen (t.ex. ett gammalt klubblag efter byte till egen licens, eller efter
 *   "Jag tränar inget lag just nu") tas bort. Då gäller "Inget lag valt" överallt: rekommendationer, filter och formulär.
 * – Egen licens (solo) har inga klubbfunktioner: inget Tränarlaget/Bjud in kollega och ingen flik Klubbens delade.
 * Gröna löften
 * – "Passar direkt"/"Passar med anpassning" är grönt bara för granskade grundövningar. Ogranskade säger "ej granskad".
 * – En automatisk anpassning som tar bort övningens poäng (överläget vänds eller försvinner, jokrarna försvinner)
 *   räknas inte som körbar. Hellre "passar inte" än en övning som tränar något annat.
 * – "Visa bara det som passar idag" visar bara granskade övningar som går att köra. Resten ligger bakom
 *   "Visa även övningar som kräver egen anpassning".
 * – Dagens övning på Idag säger "passar <lag>" bara när ålder och spelform faktiskt passar. */

/* ---------- Ålder: "13+" passar inte ett U12-lag ---------- */
function aldersOk(b, t) {
  if (!b || !t || !t.u || !b.ages) return true;
  const min = parseInt(String(b.ages), 10); return !Number.isFinite(min) || min <= t.u;
}

/* ---------- Lagläge ---------- */
const ofSolo = () => { const c = typeof coachClub === 'function' ? coachClub() : null; return !!(c && c.kind === 'solo'); };
function llRensaLag() {
  if (SIGNED_IN_TEAM || !ST.team || !window.OF_ACCESS || !window.OF_PROFILE || !window.OF_PROFILE.club) return false;
  const syns = workspaceVisibleTeams(); if (syns.some(t => t.id === ST.team)) return false;
  ST.team = ''; ST.bankJ = { t: '', sf: '' }; ST.workspaceTeamChoice = true; persist(); return true;
}
const __renderLl = render;
render = function () { try { llRensaLag(); } catch (e) { } return __renderLl.apply(this, arguments); };
const __coachesLl = coachesHTML;
coachesHTML = function () { return ofSolo() ? '' : __coachesLl.apply(this, arguments); };
const __savedSegLl = savedSegHTML;
savedSegHTML = function () {
  if (!ofSolo()) return __savedSegLl.apply(this, arguments);
  if (ST.savedSub === 'club') ST.savedSub = 'fav';
  return __savedSegLl.apply(this, arguments).replace(/<button type="button" data-a="savedSub" data-v="club"[^>]*>[^<]*<\/button>/, '');
};

/* ---------- Två olika övningar hette Dubbelkvadrat ---------- */
[['svb29370', 'Dubbelkvadrat – 3 mot 1 eller 4 mot 2 per ruta'], ['svb122274', 'Dubbelkvadrat 40 × 20 – två lag och jokrar']].forEach(([id, namn]) => { const b = bankById(id); if (b) b.name = namn; });

/* ---------- Anpassningar som ändrar vad övningen tränar ---------- */
const __passarIdagLl = passarIdag;
passarIdag = function (b, n, gk) {
  const r = __passarIdagLl.apply(this, arguments);
  if (!r || r.llKlar) return r;
  r.llKlar = true; r.granskad = kvKontrollerad(b);
  const S = r.S || {};
  if (r.status !== 'inte' && !['alla', 'lek', 'ko'].includes(S.mode) && (S.grupper || []).length) {
    /* Grundövningens överläge läses ur namnet och texten ("4 mot 2", "3 v 1") – inte ur bilden */
    const txt = [b.name, b.orig, b.org].join(' ');
    const bas = /skapa|överläg/i.test(b.name) ? null : txt.match(/\b(\d{1,2})\s*(?:mot|v|vs)\s*(\d{1,2})\b/i);
    const x1 = bas ? +bas[1] : 0, x2 = bas ? +bas[2] : 0;
    const fel = bas && x1 !== x2 && !/\btill\b/i.test(b.name) && (S.grupper || []).find(g => {
      if (!g.st) return false; const j = g.st.j || 0; if (j > 0 || /neutral/.test(g.t || '')) return false;   /* jokrar och neutrala skapar överläget */
      const byt = g.st.a === x2 && g.st.b === x1; const a = byt ? g.st.b : g.st.a, bb = byt ? g.st.a : g.st.b;
      return Math.sign(x1 - x2) !== Math.sign((a || 0) - (bb || 0));
    });
    const joker = /joker|jokrar/i.test(txt) && (S.grupper || []).every(g => g.st && !(g.st.j > 0));
    if (fel) Object.assign(r, { status: 'inte', why: 'Med ' + r.n + ' spelare blir det ' + fel.t + ' – överläget i grundövningen (' + x1 + ' mot ' + x2 + ') försvinner. Kör den med färre spelare eller välj en annan övning.' });
    else if (joker) Object.assign(r, { status: 'inte', why: 'Med ' + r.n + ' spelare försvinner jokrarna som övningen bygger på. Kör den med färre spelare eller välj en annan övning.' });
  }
  return r;
};
/* ---------- Strikt filter ---------- */
const llStrikt = b => { const r = passarIdag(b); return r.status !== 'inte' && r.granskad; };
(function () {
  const css = document.createElement('style');
  css.textContent = '.pi.pi-ogr{background:#ece8df;color:#4a3d22}.pi-insp{display:block;font-size:14px;margin-top:4px}';
  document.head.appendChild(css);
})();
