/* ===== Match → Fördjupning: Vad vet vi om motståndet? → Vad gör vi åt det? → Fungerade det? =====
 * – Observationer i fritext ("Nr 9 går på första stolpen"). Varje observation har typ (måste stoppa / kan utnyttja),
 *   källa (sett själv / uppgift från annan / antagande), när det händer och vårt beslut.
 * – Träningsveckan förhandsvisas innan något sparas. Den räknar med hur många spelare och målvakter som kommer,
 *   visar konflikter (t.ex. en hörnövning som kräver målvakt) innan passet sparas och skriver i varje block
 *   vad vi såg → vad vi vill göra → hur vi tränar det. Motståndarens formation används bara om gruppen räcker till.
 * – Inget pass hänvisar till en matchplan som inte finns. Matchplanen kan alltid skrivas för hand (2–3 punkter);
 *   AI-knappen visas bara där AI faktiskt går att använda.
 * – Efter matchen skiljer på det vi trodde och det vi såg. Före matchen sparas bara ett utkast, aldrig ett utfall. */

const FD_TYP = [['stoppa', 'Det här måste vi stoppa'], ['utnyttja', 'Det här kan vi utnyttja']];
const FD_KALLA = [['sett', 'Sett själv'], ['annan', 'Uppgift från annan'], ['antagande', 'Antagande']];
const FD_FAST = ['horn', 'fris', 'inka'];
const fdAI = () => !IS_OPEN && !NO_AI && !!(window.claude && window.claude.use);
const fdObs = m => (m.obs = Array.isArray(m.obs) ? m.obs : []);
const fdSpelad = m => !!(m.live && m.live.ended) || (!!m.date && m.date < todayStr());
const FD_DAG = ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'], FD_MAN = ['jan', 'feb', 'mars', 'apr', 'maj', 'juni', 'juli', 'aug', 'sep', 'okt', 'nov', 'dec'];
const fdDatum = d => { if (!d) return ''; const x = new Date(d + 'T12:00'); return FD_DAG[x.getDay()] + ' ' + x.getDate() + ' ' + FD_MAN[x.getMonth()]; };
const fdFore = (d, md) => { const n = days(d, md); return n === 0 ? 'matchdagen' : n === 1 ? '1 dag före match' : n + ' dagar före match'; };

/* ---------- Tolka en observation ---------- */
function fdSkede(t) {
  t = String(t || '').toLowerCase();
  if (/hörn/.test(t)) return 'horn'; if (/frispark/.test(t)) return 'fris'; if (/inkast/.test(t)) return 'inka';
  if (/när vi (passar|har bollen|bygger|spelar|slår)|vårt uppspel|vår uppbyggnad|press|kliver|stör/.test(t)) return 'fupp';
  if (/kontr/.test(t)) return 'kont';
  if (/tappar (bollen|boll)|efter bollförlust|vid bollförlust/.test(t)) return 'af';
  if (/backlinje|bakom (deras )?back|offside|djupled/.test(t)) return 'favsl';
  if (/inlägg|avslut|skott|skjut|nick|stolpe|straffområde/.test(t)) return 'avsl';
  if (/uppspel|inspark|bygger upp|målvakten spelar|speluppbygg/.test(t)) return 'upp';
  return '';
}
const fdGissaTyp = t => /lämnar|svag|långsam|kliver|yta bakom|hinner inte|släpper|tappar|osäker|glipa|lucka/i.test(t) ? 'utnyttja' : 'stoppa';
function fdNar(t) { const x = String(t || '').match(/(?:^|\s)(när|vid|efter)\s+(.+?)(?=\s+(?:och|så|men|då)\s|[.,;–]|$)/i); return x ? (x[1].toLowerCase() + ' ' + x[2].trim()).slice(0, 80) : ''; }
function fdNr(t) { const x = String(t || '').match(/\bn(?:r|ummer)\.?\s*(\d{1,2})\b|\b(\d{1,2}):?(?:an|en)\b/i); return x ? (x[1] || x[2]) : ''; }
function fdVillForslag(o) {
  const nr = fdNr(o.txt), nar = o.nar || fdNar(o.txt);
  if (FD_FAST.includes(o.k)) {
    if (o.typ === 'utnyttja') return 'Använd det i våra egna ' + (o.k === 'horn' ? 'hörnor' : o.k === 'fris' ? 'frisparkar' : 'inkast');
    return (/första stolpen|främre stolpen|närstolpe/i.test(o.txt) ? 'En egen spelare står på första stolpen innan bollen slås' : 'Bestäm vem som markerar vem innan bollen slås') + (nr ? '. En spelare följer deras nr ' + nr : '');
  }
  if (o.typ === 'utnyttja') return (/bakom/i.test(o.txt) ? 'Hitta spelaren i ytan bakom dem' : 'Spela in i ytan de lämnar') + (nar ? '. Signal: ' + nar.replace(/^(när|vid|efter) /, '') : '');
  return 'Stäng det' + (nar ? ' ' + nar : '') + (nr ? '. En spelare har ansvar för nr ' + nr : '');
}
function fdNyObs(txt) {
  const o = { id: 'o' + uid(), txt: String(txt || '').trim().slice(0, 200), k: fdSkede(txt), kalla: 'sett' };
  o.typ = FD_FAST.includes(o.k) && !/lämnar|svag/i.test(txt) ? 'stoppa' : fdGissaTyp(txt);
  o.nar = fdNar(txt); o.vill = fdVillForslag(o); o.villAuto = true;
  return o;
}
const fdSkedeNamn = k => { const x = OPP_ALL.find(y => y.k === k); return x ? x.label : 'Allmänt'; };
const fdVart = o => { const x = OPP_ALL.find(y => y.k === o.k); return x ? x.our : ''; };

/* ---------- Motståndaren: observationerna först ---------- */
let FD_NY = false;
function fdObsHTML(m) {
  const L = fdObs(m);
  let h = '<p class="small muted">Börja med det ni vet. Två observationer och två beslut räcker.</p>';
  h += L.map((o, i) => '<div class="fd-obs" data-id="' + o.id + '"><div class="fd-obs-h"><b>' + esc(o.txt) + '</b><button type="button" class="icon-b" data-a="fdObsBort" data-id="' + o.id + '" aria-label="Ta bort observationen ' + esc(o.txt) + '">✕</button></div>'
    + '<div class="mini-seg fd-seg" role="group" aria-label="Typ av observation">' + FD_TYP.map(([k, l]) => '<button type="button" data-a="fdObsSet" data-id="' + o.id + '" data-f="typ" data-v="' + k + '" class="' + (o.typ === k ? 'on' : '') + '" aria-pressed="' + (o.typ === k) + '">' + l + '</button>').join('') + '</div>'
    + '<div class="mini-seg fd-seg" role="group" aria-label="Källa">' + FD_KALLA.map(([k, l]) => '<button type="button" data-a="fdObsSet" data-id="' + o.id + '" data-f="kalla" data-v="' + k + '" class="' + (o.kalla === k ? 'on' : '') + '" aria-pressed="' + (o.kalla === k) + '">' + l + '</button>').join('') + '</div>'
    + '<label class="fd-f"><span class="label">När händer det?</span><input type="text" data-fdobs="nar" data-id="' + o.id + '" value="' + esc(o.nar || '') + '" maxlength="80" placeholder="t.ex. vid inspark, när vi passar hem" aria-label="När händer det: ' + esc(o.txt) + '"></label>'
    + '<label class="fd-f"><span class="label">Vad gör vi åt det?</span><input type="text" data-fdobs="vill" data-id="' + o.id + '" value="' + esc(o.vill || '') + '" maxlength="140" aria-label="Vårt beslut: ' + esc(o.txt) + '"></label>'
    + '<p class="tiny muted">Skede: ' + esc(fdSkedeNamn(o.k)) + (fdVart(o) && fdVart(o) !== 'fast' ? ' · tränas som ' + esc(fdVart(o).toLowerCase()) : FD_FAST.includes(o.k) ? ' · tränas som fast situation' : '') + '</p></div>').join('');
  h += FD_NY ? '<div class="fd-ny"><label class="fd-f"><span class="label">Ny observation</span><input type="text" id="fd-ny-txt" maxlength="200" placeholder="t.ex. Nr 9 går på första stolpen vid hörnor" aria-label="Ny observation"></label><div class="row" style="gap:8px"><button type="button" class="btn primary" data-a="fdObsSpara">Lägg till</button><button type="button" class="btn ghost" data-a="fdObsAvbryt">Avbryt</button></div></div>'
    : '<button type="button" class="btn' + (L.length ? '' : ' primary') + '" data-a="fdObsNy">+ Lägg till observation</button>';
  return h;
}
const fdObsStatus = m => { const n = fdObs(m).length; return n ? n + (n === 1 ? ' observation' : ' observationer') : 'Inga observationer än'; };

/* ---------- Manuell matchplan (alltid möjlig) ---------- */
function fdPlanHTML(m) {
  const P = m.mplan || [];
  const forslag = fdObs(m).filter(o => o.vill).slice(0, 3).map(o => o.vill);
  let h = '<p class="small muted">Två eller tre punkter som alla ledare och spelare kan säga.</p>';
  h += [0, 1, 2].map(i => '<label class="fd-f"><span class="label">Punkt ' + (i + 1) + '</span><input type="text" data-fdplan="' + i + '" value="' + esc(P[i] || '') + '" maxlength="140" aria-label="Matchplan punkt ' + (i + 1) + '"' + (forslag[i] && !P[i] ? ' placeholder="' + esc(forslag[i]) + '"' : '') + '></label>').join('');
  if (forslag.length && !P.filter(Boolean).length) h += '<button type="button" class="btn sm" data-a="fdPlanFyll">Använd besluten från observationerna</button>';
  h += '<label class="fd-f"><span class="label">Fasta situationer: vem gör vad?</span><input type="text" data-fdfasta="1" value="' + esc(m.fastaVem || '') + '" maxlength="160" placeholder="t.ex. nr 4 på första stolpen, nr 6 tar deras nr 9" aria-label="Fasta situationer: vem gör vad"></label>';
  if (!fdAI()) h += '<p class="tiny muted fd-ai-av">AI-matchplan finns bara när du är inloggad i appen. Skriv punkterna själv – de används i passen och i matchbriefen.</p>';
  return h;
}
const fdPlan = m => (m.mplan || []).map(x => String(x || '').trim()).filter(Boolean);

/* ---------- Matchbrief (30 sekunder) ---------- */
function fdBrief(m) {
  const L = fdObs(m); const P = fdPlan(m);
  const medBoll = L.find(o => o.typ === 'utnyttja' && !FD_FAST.includes(o.k));
  const utanBoll = L.find(o => o.typ === 'stoppa' && !FD_FAST.includes(o.k));
  const fasta = L.filter(o => FD_FAST.includes(o.k));
  return {
    med: medBoll ? medBoll.vill || medBoll.txt : P[0] || '', utan: utanBoll ? utanBoll.vill || utanBoll.txt : P[1] || '',
    fasta: [m.fastaVem, ...fasta.map(o => o.vill)].filter(Boolean).join('. '),
  };
}
function fdBriefHTML(m, liten) {
  const B = fdBrief(m); if (!B.med && !B.utan && !B.fasta) return '';
  const rad = (t, v) => '<div class="fd-br-r"><span>' + t + '</span><b>' + (v ? esc(v) : '<i class="muted">Inte bestämt</i>') + '</b></div>';
  return '<section class="card fd-brief" aria-labelledby="fd-br-h"><h3 id="fd-br-h">Matchbrief' + (m.oppName ? ' mot ' + esc(m.oppName) : '') + '</h3>' + rad('Med boll', B.med) + rad('Utan boll', B.utan) + rad('Fasta situationer', B.fasta)
    + (liten ? '' : '<p class="tiny muted">Visas också i Matchdagen.</p>') + '</section>';
}

/* ---------- Träningsveckan: bygg utan att spara ---------- */
const fdKravMv = b => { const k = kpKit(bankToEx(b)); return (k && k.gk) || 0; };
function fdKorbar(b, n, gk) { const r = passarIdag(b, n, gk); return r.status !== 'inte'; }
function fdValj(stage, kind, n, gk, used) {
  const c = BANK.filter(b => b.stage === stage && blockFit(b, kind) && catOf(b) !== 'fast' && !used.includes(b.id) && !piFutsal(b) && kvKoll(b).ok && fdKorbar(b, n, gk));
  c.sort((a, b) => (kvKontrollerad(b) - kvKontrollerad(a)) || ((passarIdag(b, n, gk).status === 'direkt') - (passarIdag(a, n, gk).status === 'direkt')) || a.id.localeCompare(b.id));
  return c[0] || null;
}
function fdLag(m, n, gk) {
  const ute = n - gk; const per = Math.floor(ute / 2); const full = SFN[m.sf] || 10;
  return { per, ute, kanFormation: per >= full, text: 'Ni är ' + n + ' spelare' + (gk ? ' varav ' + gk + ' MV' : ' utan målvakt') + ': två lag om ' + per + (ute % 2 ? ' (en extra byter in)' : '') + '.' };
}
function fdNot(o, hur) { return 'Vi såg: ' + o.txt + (o.kalla !== 'sett' ? ' (' + (o.kalla === 'annan' ? 'uppgift från annan' : 'antagande') + ')' : '') + ' → Vi vill: ' + String(o.vill || fdVillForslag(o)).replace(/\.$/, '') + ' → Så tränar vi: ' + hur; }
function fdPass(m, date, del, obs, n, gk, dur, used) {
  const s = newSess(); s.date = date; s.players = n; s.gk = gk; s.matchId = m.id; s.dur = dur; s.fdGen = true;
  const sista = del === 'sista';
  s.name = (sista ? 'Matchförberedelse' : obs.some(o => o.typ === 'utnyttja') && obs.some(o => o.typ === 'stoppa') ? 'Utnyttja och stoppa' : obs.some(o => o.typ === 'utnyttja') ? 'Utnyttja det vi såg' : obs.length ? 'Stoppa det vi såg' : 'Vårt eget spel') + ' – ' + (m.oppName || 'match') + ' (' + fdFore(date, m.date) + ')';
  s.int = sista ? 'låg' : mdAdvice(days(date, m.date));
  const varn = []; const lag = fdLag(m, n, gk);
  /* uppvärmning */
  if (!sista) { const kk = bankById('kk1'); if (kk) { const b = mkBlock(bankToEx(kk), 'warm', 15); b.note = 'Knäkontroll 2–3 gånger i veckan minskar skaderisken.'; s.blocks.push(b); used.push('kk1'); } }
  else { const w = BANK.find(b => blockFit(b, 'warm') && /Rondo/.test(b.type || '') && kvKoll(b).ok && fdKorbar(b, n, gk) && !used.includes(b.id)); if (w) { used.push(w.id); s.blocks.push(Object.assign(mkBlock(bankToEx(w), 'warm', 10), { note: 'Kort och lätt uppvärmning med boll.' })); } }
  /* ett block per observation */
  const huvud = [], fasta = [];
  obs.forEach(o => {
    if (FD_FAST.includes(o.k)) {
      const ids = (SP_FOR[o.k] || {})[o.typ === 'utnyttja' ? 'weak' : 'str'] || [];
      const b = ids.map(bankById).find(x => x && !used.includes(x.id)) || bankById(ids[0]); if (!b) return; used.push(b.id);
      const hur = o.typ === 'stoppa' ? 'Blått slår ' + (o.k === 'horn' ? 'hörnorna' : o.k === 'fris' ? 'frisparkarna' : 'inkasten') + ' som motståndaren gör, och vi försvarar enligt beslutet.' : 'Vi övar våra egna ' + (o.k === 'horn' ? 'hörnor' : o.k === 'fris' ? 'frisparkar' : 'inkast') + ' mot det de är svaga på.';
      const blk = mkBlock(bankToEx(b), 'main', 15); blk.note = fdNot(o, hur); blk.fdObs = o.id; fasta.push(blk);
      const mv = fdKravMv(b); if (mv > gk) varn.push({ id: blk.id, typ: 'mv', text: b.name + ' behöver ' + mv + ' målvakt' + (mv > 1 ? 'er' : '') + ' – ni har ' + gk + '.' });
      return;
    }
    const st = fdVart(o) || 'Speluppbyggnad';
    const b = fdValj(st, 'main', n, gk, used);
    if (!b) { varn.push({ typ: 'saknas', text: 'Ingen övning för ' + st.toLowerCase() + ' går att köra med ' + n + ' spelare och ' + gk + ' MV. Observationen tränas i spelet i stället.' }); return; }
    used.push(b.id);
    const hur = (o.typ === 'utnyttja' ? 'Försvararna gör som motståndaren: ”' + o.txt + '”. Anfallarna övar på att utnyttja det.' : 'Anfallarna gör som motståndaren: ”' + o.txt + '”. Försvararna övar på att stoppa det.') + (o.nar && !(o.vill || '').includes(o.nar.replace(/^(när|vid|efter) /, '')) ? ' Signalen: ' + o.nar + '.' : '');
    const blk = mkBlock(bankToEx(b), 'main', 20); blk.note = fdNot(o, hur); blk.fdObs = o.id; huvud.push(blk);
  });
  if (sista) huvud.length = 0;
  /* spel där beteendet testas */
  const o0 = obs.find(o => !FD_FAST.includes(o.k)) || null;
  const g = fdValj(o0 ? fdVart(o0) : 'Speluppbyggnad', 'game', n, gk, used) || BANK.find(b => blockFit(b, 'game') && /Smålagsspel|Matchlikt/.test(b.type || '') && catOf(b) !== 'fast' && !used.includes(b.id) && !piFutsal(b) && kvKoll(b).ok && fdKorbar(b, n, gk));
  if (g) {
    used.push(g.id); const blk = mkBlock(bankToEx(g), 'game', sista ? 25 : 20);
    const plan = fdPlan(m);
    const blatt = o0 ? 'Blått lag gör som motståndaren: ”' + o0.txt + '”.' + (lag.kanFormation ? ' Ställ gärna upp som deras ' + (m.fd.example ? 'formation' : m.fd.label) + '.' : '') : '';
    blk.note = sista ? (plan.length ? 'Spela med matchplanen: ' + plan.map((p, i) => (i + 1) + ') ' + p).join(' ') : 'Spela med veckans beslut: ' + (fdObs(m).map(o => o.vill || fdVillForslag(o)).filter(Boolean).map(v => v.replace(/\.$/, '')).join('. ') || 'vårt eget spel') + '.') + ' Lugnt tempo, tydliga roller. ' + lag.text
      : (o0 ? fdNot(o0, blatt + ' Ge en extra poäng varje gång vi lyckas.') : 'Spel där veckans fokus uppstår.') + ' ' + lag.text;
    blk.fdObs = o0 && o0.id; huvud.push(blk);
  } else varn.push({ typ: 'saknas', text: 'Inget spel i banken går att köra med ' + n + ' spelare och ' + gk + ' MV.' });
  const spel = huvud.filter(b => b.kind === 'game'); const ovr = huvud.filter(b => b.kind !== 'game');
  s.blocks.push(...ovr, ...fasta.slice(0, sista ? 2 : 1), ...spel);
  /* längd */
  const tot = sessTotal(s); const mb = s.blocks.find(b => b.kind === 'main' && !b.fdObs) || ovr[0] || spel[0];
  if (mb && tot !== dur) mb.min = Math.max(10, mb.min + Math.round((dur - tot) / 5) * 5);
  s.focus = obs.length ? obs.map(o => (o.typ === 'utnyttja' ? 'utnyttja: ' : 'stoppa: ') + o.txt).join(' · ') : 'Vårt eget spel';
  s.coach = (obs[0] && obs[0].vill) || fdPlan(m)[0] || '';
  return { s, varn, val: {} };
}
let WK = null;   /* förhandsvisningen: { id, n, gk, pass: [{ date, s, varn, val }] } */
function fdForslagDatum(m) { return trainDates(m); }
function fdByggVecka(m, n, gk, datum) {
  const L = fdObs(m).slice();
  /* gamla bedömningar per skede räknas också som observationer om inga finns */
  if (!L.length) OPP_ALL.forEach(x => { const it = m.items[x.k] || {}; if (it.s && it.s !== 'unk') L.push({ id: 'i-' + x.k, txt: it.c || x.label, k: x.k, typ: it.s === 'weak' ? 'utnyttja' : 'stoppa', kalla: it.kalla || 'sett', nar: '', vill: '' }); });
  L.forEach(o => { if (!o.vill) o.vill = fdVillForslag(o); });
  const utn = L.filter(o => o.typ === 'utnyttja'), sto = L.filter(o => o.typ === 'stoppa');
  const N = datum.length; const used = []; const dur = ST.passDur || 75;
  return datum.map((d, i) => {
    let del, obs;
    if (i === N - 1 && N > 1) { del = 'sista'; obs = L.filter(o => FD_FAST.includes(o.k)).slice(0, 2); }
    else if (N <= 2) { del = 'blandat'; obs = utn.slice(0, 1).concat(sto.slice(0, 1)); if (!obs.length) obs = L.slice(0, 2); }
    else if (i === 0) { del = 'forsta'; obs = utn.slice(0, 2); if (!obs.length) obs = L.slice(0, 2); }
    else { del = 'mitt'; obs = sto.slice((i - 1) * 2, (i - 1) * 2 + 2); if (!obs.length) obs = sto.slice(0, 2); }
    if (isUnder13(m.sf) && del !== 'sista') obs = obs.slice(0, 1);
    const p = fdPass(m, d, del, obs, n, gk, del === 'sista' ? Math.min(60, dur) : dur, used); p.date = d; return p;
  });
}
const fdGenSig = s => JSON.stringify((s.blocks || []).map(b => [b.ex && (b.ex.basedOn || b.ex.id), b.min, b.note || '', b.kind]).concat([s.date, s.name]));
function fdVecka(m) { return (m.week || []).map(id => SESS[id]).filter(s => s && !s.removed); }
function fdVeckaHTML(m) {
  const sparade = fdVecka(m);
  if (m.week && m.week.length !== sparade.length) { m.week = sparade.map(s => s.id); saveMx('matches', m, true); }
  let h = '';
  if (!WK || WK.id !== m.id) {
    const datum = fdForslagDatum(m); const td = ST.trainDays && ST.trainDays.length ? ST.trainDays : [2, 4];
    h += '<p class="small muted">Appen föreslår passen utifrån observationerna. Inget sparas förrän du har sett förslaget.</p>';
    h += '<span class="label">Vanliga träningsdagar</span><div class="chips">' + [1, 2, 3, 4, 5, 6, 7].map(d => '<button type="button" class="chip' + (td.includes(d) ? ' on' : '') + '" data-a="trainDay" data-v="' + d + '" aria-pressed="' + td.includes(d) + '">' + DOW[d] + '</button>').join('') + '</div>';
    h += '<p class="small">' + (datum.length ? datum.map(d => esc(fdDatum(d)) + ' (' + fdFore(d, m.date) + ')').join(', ') : 'Inga träningar fram till matchen med de valda dagarna.') + '</p>';
    h += '<div class="row wrap-g fd-nk"><label class="fd-f"><span class="label">Spelare som kommer</span><input type="number" id="fd-n" min="4" max="30" value="' + (m.wkN || ST.n) + '"></label><label class="fd-f"><span class="label">Varav målvakter</span><input type="number" id="fd-gk" min="0" max="4" value="' + (m.wkGk != null ? m.wkGk : ST.gk) + '"></label></div>';
    h += '<button type="button" class="btn primary" data-a="mkWeek"' + (datum.length ? '' : ' disabled') + '>Förhandsvisa träningsveckan</button>';
  } else h += fdForhandsHTML(m);
  if (sparade.length) h += '<span class="label">Sparade pass</span><div class="sess-list wk-l">' + sparade.map(s => '<button type="button" class="sess-card sm" data-a="openSessM" data-id="' + s.id + '"><span class="sess-date">' + esc(fdDatum(s.date)) + ' · ' + esc(fdFore(s.date, m.date)) + '</span><b>' + esc(s.name) + '</b><span class="small muted">' + s.blocks.length + ' block · ' + sessTotal(s) + ' min' + (s.fdSig && s.fdSig !== fdGenSig(s) ? ' · ändrat av dig' : '') + '</span></button>').join('') + '</div>';
  return h;
}
function fdForhandsHTML(m) {
  const P = WK.pass.filter(p => !p.bort); const finns = fdVecka(m);
  let h = '<div class="fd-prev" role="region" aria-label="Förhandsvisning av träningsveckan"><p class="small"><b>Förhandsvisning – inget är sparat än.</b> ' + WK.n + ' spelare, ' + WK.gk + ' MV. Ändra datum eller ta bort ett pass innan du sparar.</p>';
  h += WK.pass.map((p, i) => {
    if (p.bort) return '<div class="fd-pp bort"><span class="small muted">' + esc(fdDatum(p.date)) + ': borttaget</span> <button type="button" class="link-b" data-a="fdPassAter" data-i="' + i + '">Ångra</button></div>';
    const s = p.s; const olost = p.varn.filter(v => v.typ === 'mv' && !p.val[v.id]);
    return '<div class="fd-pp"><div class="fd-pp-top"><div><b class="fd-pp-namn">' + esc(s.name.replace(/ – .*$/, '')) + '</b><span class="fd-pp-info">' + sessTotal(s) + ' min · intensitet ' + esc(s.int || '–') + '</span></div>'
      + '<button type="button" class="fd-pp-bort" data-a="fdPassBort" data-i="' + i + '" aria-label="Ta bort passet ' + esc(fdDatum(p.date)) + '">Ta bort</button></div>'
      + '<div class="fd-pp-dag"><input type="date" data-fddatum="' + i + '" value="' + esc(p.date) + '" max="' + esc(m.date) + '" aria-label="Datum för passet"><span class="fd-pp-fore">' + esc(fdFore(p.date, m.date)) + '</span></div>'
      + '<ol class="fd-bl">' + s.blocks.map(b => '<li><span class="fd-bl-min">' + b.min + ' min</span><span class="fd-bl-t"><b>' + esc(kindName(b.kind)) + '</b>' + esc(b.ex.name) + (b.note && b.fdObs ? '<span class="small fd-bl-not">' + esc(b.note) + '</span>' : '') + (p.val[b.id] === 'ute' ? '<span class="small fd-ok">En utespelare står i mål.</span>' : '') + '</span></li>').join('') + '</ol>'
      + p.varn.map(v => v.typ === 'mv' ? '<div class="warn-box fd-varn"><b>' + esc(v.text) + '</b>' + (p.val[v.id] ? ' <span class="small">Löst: ' + (p.val[v.id] === 'ute' ? 'en utespelare står i mål' : 'blocket tas bort') + '.</span> <button type="button" class="link-b" data-a="fdVal" data-i="' + i + '" data-b="' + v.id + '" data-v="">Ändra</button>' : '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn sm" data-a="fdVal" data-i="' + i + '" data-b="' + v.id + '" data-v="ute">En utespelare står i mål</button><button type="button" class="btn sm ghost" data-a="fdVal" data-i="' + i + '" data-b="' + v.id + '" data-v="bort">Ta bort blocket</button></div>') + '</div>' : '<p class="small fd-varn-s">' + esc(v.text) + '</p>').join('')
      + (olost.length ? '<p class="tiny err-t">Välj hur ni löser målvakten innan passet sparas.</p>' : '') + '</div>';
  }).join('');
  const olosta = P.some(p => p.varn.some(v => v.typ === 'mv' && !p.val[v.id]));
  const andrade = finns.filter(s => s.fdSig && s.fdSig !== fdGenSig(s));
  h += '<div class="row fd-knappar" style="gap:8px;flex-wrap:wrap">';
  if (finns.length) {
    h += '<p class="small" style="flex-basis:100%">' + finns.length + ' pass är redan sparade för matchen.' + (andrade.length ? ' ' + andrade.length + ' av dem har du ändrat – de behålls: ' + andrade.map(s => esc(s.name)).join(', ') + '.' : '') + '</p>';
    h += '<button type="button" class="btn primary" data-a="fdSpara" data-v="uppdatera"' + (olosta || !P.length ? ' disabled' : '') + '>Uppdatera befintliga pass</button>';
    h += '<button type="button" class="btn" data-a="fdSpara" data-v="ny"' + (olosta || !P.length ? ' disabled' : '') + '>Spara som nya pass</button>';
  } else h += '<button type="button" class="btn primary" data-a="fdSpara" data-v="ny"' + (olosta || !P.length ? ' disabled' : '') + '>Spara ' + P.length + ' pass</button>';
  h += '<button type="button" class="btn ghost" data-a="fdAvbryt">Avbryt</button></div></div>';
  return h;
}
function fdTillamp(p) {
  /* löser målvaktskonflikter: ta bort blocket eller låt en utespelare stå i mål */
  p.varn.filter(v => v.typ === 'mv').forEach(v => {
    const i = p.s.blocks.findIndex(b => b.id === v.id); if (i < 0) return;
    if (p.val[v.id] === 'bort') p.s.blocks.splice(i, 1);
    else if (p.val[v.id] === 'ute') { const b = p.s.blocks[i]; b.note = (b.note || '') + ' En utespelare står i mål – byt varannan omgång.'; b.uteIMal = true; b.ex = Object.assign({}, b.ex, { uteIMal: true }); }
  });
}
/* Fasta situationer som kräver målvakt går inte att köra utan målvakt – om inte tränaren valt att en utespelare står i mål */
const __kpSetupFd = kpSetup;
kpSetup = function (ex, n, gk) {
  const S = __kpSetupFd.apply(this, arguments);
  if (S && S.ok && S.mode === 'alla' && !(ex && ex.uteIMal)) { const k = kpKit(ex); const g = Math.max(0, Number(gk) || 0); if (k && k.gk && k.gk > g) return Object.assign({}, S, { ok: false, why: 'kräver ' + (k.gk === 1 ? 'en målvakt' : k.gk + ' målvakter') + ', ni har ' + g, text: 'Går inte att köra: kräver målvakt' }); }
  return S;
};

/* ---------- Efter matchen: det vi trodde och det vi såg ---------- */
afterAreas = function (m) {
  const a = []; const seen = new Set(); const add = t => { const k = String(t || '').trim(); const l = k.toLowerCase(); if (!k || seen.has(l)) return; seen.add(l); a.push(k[0].toUpperCase() + k.slice(1)); };
  if (fdPlan(m).length || m.plan) add('Matchplanen i stort');
  fdObs(m).forEach(o => add(o.vill || o.txt));
  fdVecka(m).forEach(s => String(s.focus || '').split(/ · |, /).forEach(f => { if (f && f !== 'Vårt eget spel' && !/^(utnyttja|stoppa): /.test(f)) add(f); }));
  return a.slice(0, 6);
};
const __afterHTMLFd = afterHTML;
afterHTML = function (m) {
  let h = __afterHTMLFd.apply(this, arguments);
  const L = fdObs(m); const A = m.after || {}; const sag = A.obsSag || {};
  const trodde = '<div class="fd-trodde"><h4>Det vi trodde</h4>' + (L.length || !m.fd.example ? '<ul class="small">' + (!m.fd.example ? '<li>Formation: ' + esc(m.fd.label) + (m.same ? '' : ' / ' + esc(m.fa.label)) + '</li>' : '') + L.map(o => '<li>' + esc(o.txt) + ' <span class="muted">(' + esc((FD_KALLA.find(k => k[0] === o.kalla) || [0, ''])[1].toLowerCase()) + ')</span></li>').join('') + '</ul>' : '<p class="small muted">Inga observationer före matchen.</p>') + '</div>';
  const sagHTML = L.length ? '<div class="fd-sag"><h4>Det vi såg</h4>' + L.map(o => '<div class="fd-sag-r"><span class="small">' + esc(o.txt) + '</span><div class="mini-seg" role="group" aria-label="Stämde det: ' + esc(o.txt) + '">' + [['ja', 'Stämde'], ['nej', 'Stämde inte'], ['vet', 'Såg inte']].map(([k, l]) => '<button type="button" data-a="fdSag" data-id="' + o.id + '" data-v="' + k + '" class="' + (sag[o.id] === k ? 'on' : '') + '" aria-pressed="' + (sag[o.id] === k) + '">' + l + '</button>').join('') + '</div></div>').join('') + '</div>' : '<h4>Det vi såg</h4>';
  h = h.replace('<p class="small muted">Svaren sparas på lagprofilen och används automatiskt nästa gång ni möter dem.</p>', trodde + sagHTML);
  if (!fdSpelad(m)) {
    h = '<p class="small warn-box">Matchen är inte spelad än. Det du skriver här sparas som utkast och blir inte matchutfall förrän efter matchen.</p>' + h;
    h = h.replace(/<button type="button" class="btn primary" data-a="afDone">[^<]*<\/button>/, '<button type="button" class="btn" data-a="afUtkast">' + (A.utkast ? '✓ Utkast sparat' : 'Spara utkast') + '</button>');
  }
  /* kommentarsfält med namn som går att skilja åt */
  h = h.replace(/<input type="text" data-af="item" data-k="([^"]*)"([^>]*) placeholder="Kort kommentar"/g, (x, k, rest) => '<input type="text" data-af="item" data-k="' + k + '"' + rest + ' placeholder="Kommentar om ' + k.toLowerCase() + '" aria-label="Kommentar om ' + k.toLowerCase() + '"');
  return h;
};

/* ---------- Händelser ---------- */
const fdObsById = (m, id) => fdObs(m).find(o => o.id === id);
Object.assign(A, {
  fdObsNy: () => { FD_NY = true; openMatch(MOPEN, true); setTimeout(() => $('#fd-ny-txt')?.focus(), 30); },
  fdObsAvbryt: () => { FD_NY = false; openMatch(MOPEN, true); },
  fdObsSpara: () => {
    const m = curM(); const t = ($('#fd-ny-txt')?.value || '').trim(); if (!t) { toast('Skriv vad ni har sett'); $('#fd-ny-txt')?.focus(); return; }
    const o = fdNyObs(t); fdObs(m).push(o); FD_NY = false;
    if (o.k) { m.items[o.k] = Object.assign(m.items[o.k] || {}, { s: o.typ === 'utnyttja' ? 'weak' : 'dang' }); if (!m.items[o.k].c) m.items[o.k].c = o.txt.slice(0, 140); }
    reM(); fdSparat(); setTimeout(() => $('.fd-obs[data-id="' + o.id + '"] input[data-fdobs="vill"]')?.focus(), 30);
  },
  fdObsBort: el => { const m = curM(); m.obs = fdObs(m).filter(o => o.id !== el.dataset.id); reM(); fdSparat(); },
  fdObsSet: el => { const m = curM(); const o = fdObsById(m, el.dataset.id); if (!o) return; o[el.dataset.f] = el.dataset.v; if (el.dataset.f === 'typ' && o.villAuto) o.vill = fdVillForslag(o); if (o.k && el.dataset.f === 'typ') m.items[o.k] = Object.assign(m.items[o.k] || {}, { s: o.typ === 'utnyttja' ? 'weak' : 'dang' }); reM(); fdSparat(); },
  fdPlanFyll: () => { const m = curM(); m.mplan = fdObs(m).filter(o => o.vill).slice(0, 3).map(o => o.vill); reM(); fdSparat(); },
  mkWeek: () => {
    const m = curM(); if (!m) return; ensureTeam(m);
    const n = Math.max(4, Math.min(30, Number($('#fd-n')?.value) || ST.n)); const gk = Math.max(0, Math.min(4, Number($('#fd-gk')?.value ?? ST.gk) || 0));
    m.wkN = n; m.wkGk = gk; saveMx('matches', m, true);
    const datum = fdForslagDatum(m); if (!datum.length) return;
    WK = { id: m.id, n, gk, pass: fdByggVecka(m, n, gk, datum) };
    openMatch(m.id, true); const d = $('details[data-sec="week"]'); if (d) d.open = true; $('.fd-prev')?.scrollIntoView({ block: 'start' });
  },
  fdAvbryt: () => { WK = null; openMatch(MOPEN, true); },
  fdPassBort: el => { WK.pass[+el.dataset.i].bort = true; openMatch(MOPEN, true); },
  fdPassAter: el => { WK.pass[+el.dataset.i].bort = false; openMatch(MOPEN, true); },
  fdVal: el => { const p = WK.pass[+el.dataset.i]; if (el.dataset.v) p.val[el.dataset.b] = el.dataset.v; else delete p.val[el.dataset.b]; openMatch(MOPEN, true); },
  fdSpara: el => {
    const m = curM(); if (!WK || !m) return; const uppd = el.dataset.v === 'uppdatera';
    const nya = WK.pass.filter(p => !p.bort);
    if (nya.some(p => p.varn.some(v => v.typ === 'mv' && !p.val[v.id]))) { toast('Välj hur ni löser målvakten först'); return; }
    let behall = [];
    if (uppd) fdVecka(m).forEach(s => { if (s.fdSig && s.fdSig !== fdGenSig(s)) { behall.push(s.id); return; } if (s.refl && s.refl.done) { behall.push(s.id); return; } SESS[s.id] = { id: s.id, removed: true, updatedAt: Date.now() }; if (db) db.doc('sessions/' + s.id).set(SESS[s.id]).catch(() => { }); });
    else behall = (m.week || []).filter(id => SESS[id] && !SESS[id].removed);
    const ids = nya.map(p => { fdTillamp(p); p.s.date = p.date; p.s.name = p.s.name.replace(/\([^)]*\)$/, '(' + fdFore(p.date, m.date) + ')'); p.s.fdSig = fdGenSig(p.s); saveSess(p.s); return p.s.id; });
    m.week = behall.concat(ids); saveMx('matches', m); WK = null; persistSess(); renderNav(); openMatch(m.id, true);
    toast(ids.length + ' pass sparade' + (behall.length && uppd ? ', ' + behall.length + ' som du ändrat behölls' : ''));
  },
  fdSag: el => { const m = curM(); m.after = m.after || {}; m.after.obsSag = m.after.obsSag || {}; m.after.obsSag[el.dataset.id] = m.after.obsSag[el.dataset.id] === el.dataset.v ? '' : el.dataset.v; reM(); },
  afUtkast: () => { const m = curM(); m.after = m.after || {}; m.after.utkast = true; m.after.done = false; reM(); toast('Utkast sparat – det blir matchutfall först när matchen är spelad'); },
});
/* Spara på lagprofilen går bara efter matchen */
const __afDoneFd = A.afDone;
A.afDone = el => { const m = curM(); if (m && !fdSpelad(m)) { A.afUtkast(); return; } __afDoneFd(el); };
document.addEventListener('input', e => {
  const m = curM(); if (!m) return; const d = e.target.dataset || {};
  if (d.fdobs) { const o = fdObsById(m, d.id); if (!o) return; o[d.fdobs] = e.target.value; if (d.fdobs === 'vill') o.villAuto = false; saveMx('matches', m, true); fdSparat(); }
  else if (d.fdplan != null) { m.mplan = (m.mplan || ['', '', '']).slice(); m.mplan[+d.fdplan] = e.target.value; saveMx('matches', m, true); fdSparat(); }
  else if (d.fdfasta) { m.fastaVem = e.target.value; saveMx('matches', m, true); fdSparat(); }
  else if (d.mstyleNar) { m.styleNar = m.styleNar || {}; m.styleNar[d.mstyleNar] = e.target.value; saveMx('matches', m, true); fdSparat(); }
  else if (d.mf || d.mitem || d.dg || d.af) fdSparat();
});
document.addEventListener('change', e => {
  const d = e.target.dataset || {};
  if (d.fddatum != null && WK) { const p = WK.pass[+d.fddatum]; const m = curM(); if (e.target.value && m && e.target.value <= m.date) { p.date = e.target.value; p.s.date = p.date; } openMatch(MOPEN, true); }
  if (d.mkalla) { const m = curM(); m.items[d.mkalla] = Object.assign(m.items[d.mkalla] || {}, { kalla: e.target.value }); saveMx('matches', m, true); fdSparat(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target && e.target.id === 'fd-ny-txt') { e.preventDefault(); A.fdObsSpara(); } });
function fdSparat() { const el = $('.mdet .fd-sparat'); const m = curM(); if (!el || !m) return; el.textContent = m.draft ? 'Inte sparad – tryck Spara match' : 'Sparat som utkast'; el.classList.add('on'); clearTimeout(fdSparat.t); fdSparat.t = setTimeout(() => el.classList.remove('on'), 2500); }

/* Raderat pass: länken försvinner från matchen */
const __closeSessFd = closeSess;
closeSess = function () { const r = __closeSessFd.apply(this, arguments); if (MOPEN) setTimeout(() => { if (MOPEN && !SOPEN) openMatch(MOPEN, true); }, 0); return r; };

/* ---------- Matchvyn: två rader under Fördjupning, inga stegnummer ---------- */
const FD_SKEDE_ETIKETT = { dang: 'Måste stoppa', str: 'Måste stoppa', weak: 'Kan utnyttja', unk: 'Inte bedömt' };
const __openMatchFd = openMatch;
openMatch = function (id, keep) {
  const root = $('#match-root'); const oppna = keep && root ? [...root.querySelectorAll('details.msec[open]')].map(d => d.dataset.sec) : null;
  const sc = keep && root && root.firstChild ? root.firstChild.scrollTop : 0;
  const r = __openMatchFd.apply(this, arguments);
  try { fdOmforma(MX.matches[id] || MX_DRAFT[id]); } catch (e) { console.error(e); }
  if (oppna) { root.querySelectorAll('details.msec').forEach(d => { if (oppna.includes(d.dataset.sec)) d.open = true; }); if (sc && root.firstChild) root.firstChild.scrollTop = sc; }
  return r;
};
function fdOmforma(m) {
  const root = $('#match-root'); if (!m || !root) return;
  /* rubrik: vilken match */
  const bt = root.querySelector('.det-bar-t'); if (bt) bt.textContent = m.oppName ? 'Mot ' + m.oppName + (m.date ? ' · ' + fdDatum(m.date) : '') : 'Ny match';
  const bar = root.querySelector('.det-bar'); if (bar && !bar.querySelector('.fd-sparat')) bar.insertAdjacentHTML('beforeend', '<span class="fd-sparat" role="status" aria-live="polite"></span>');
  root.querySelectorAll('.msec-n').forEach(x => x.remove());
  const sec = k => root.querySelector('details.msec[data-sec="' + k + '"]');
  const deep = root.querySelector('details.m-deep'); const inn = deep && deep.querySelector('.m-deep-in');
  /* Motståndaren */
  const mot = document.createElement('details'); mot.className = 'card msec fd-rad'; mot.dataset.sec = 'motst';
  const fs = m.fd.example ? 'Formation okänd' : m.fd.label + (m.same ? '' : ' med boll / ' + m.fa.label);
  const forsta = fdObs(m).slice(0, 2).map(o => o.txt);
  mot.innerHTML = '<summary><b>Motståndaren</b><span class="msec-s">' + esc(fdObsStatus(m)) + '</span>' + (forsta.length || !m.fd.example ? '<span class="fd-sum">' + esc([...forsta, m.fd.example ? '' : fs].filter(Boolean).join(' · ')) + '</span>' : '') + '</summary><div class="msec-b">' + fdObsHTML(m) + '<details class="fd-mer"' + (ST.fdMer ? ' open' : '') + '><summary>Visa mer: formation, spelstil, alla skeden och farliga spelare</summary><div class="fd-mer-in"></div></details></div>';
  const mer = mot.querySelector('.fd-mer-in');
  ['form', 'style', 'items'].forEach(k => { const d = sec(k); if (d) mer.appendChild(d); });
  mot.querySelector('.fd-mer').addEventListener('toggle', ev => { ST.fdMer = ev.target.open; });
  /* Matchplan */
  const plan = document.createElement('details'); plan.className = 'card msec fd-rad'; plan.dataset.sec = 'mplan';
  plan.innerHTML = '<summary><b>Matchplan</b><span class="msec-s">' + (fdPlan(m).length ? fdPlan(m).length + ' punkter' : 'Inte skriven') + '</span>' + (fdPlan(m)[0] ? '<span class="fd-sum">' + esc(fdPlan(m)[0]) + '</span>' : '') + '</summary><div class="msec-b">' + fdPlanHTML(m) + '</div>';
  const ai = sec('plan'); if (ai) { if (fdAI()) { ai.querySelector('summary b').textContent = 'AI-matchplan (valfritt)'; plan.querySelector('.msec-b').appendChild(ai); } else ai.remove(); }
  /* Träningsveckan */
  const vk = sec('week'); if (vk) { vk.querySelector('.msec-b').innerHTML = fdVeckaHTML(m); const s = vk.querySelector('summary .msec-s') || vk.querySelector('summary').appendChild(Object.assign(document.createElement('span'), { className: 'msec-s' })); const sp = fdVecka(m).length; s.textContent = WK && WK.id === m.id ? 'Förhandsvisning – inte sparad' : sp ? sp + ' pass sparade' : 'Inga pass än'; vk.classList.add('fd-rad'); if (WK && WK.id === m.id) vk.open = true; }
  if (inn) { inn.innerHTML = ''; inn.appendChild(mot); inn.appendChild(plan); if (vk) inn.appendChild(vk); const s = deep.querySelector('summary .small'); if (s) s.textContent = 'Motståndaren, matchplan och träningsveckan'; if (FD_NY || (WK && WK.id === m.id)) deep.open = true; }
  if (FD_NY) mot.open = true;
  /* Utvärdera motståndaren hör hemma efter matchen */
  /* Granskningen: i ett osparat nytt matchformulär visas inte eftermatchsektionen. Den hör till när matchen är spelad. */
  let aft = sec('after'); if (aft && m.draft) { aft.remove(); aft = null; }
  if (aft) { const b = aft.querySelector('summary b'); if (b) b.textContent = 'Efter matchen: motståndaren'; if (deep && deep.contains(aft)) deep.insertAdjacentElement('beforebegin', aft); }
  /* matchbrief */
  const brief = fdBriefHTML(m); const day = root.querySelector('.m-day');
  if (brief && day) day.insertAdjacentHTML('afterend', brief);
  /* skeden: begripliga bedömningar, källa och kommentarer med namn */
  root.querySelectorAll('.sk').forEach(sk => {
    const inp = sk.querySelector('input[data-mitem]'); if (!inp) return; const k = inp.dataset.mitem; const it = m.items[k] || {}; const lab = (OPP_ALL.find(x => x.k === k) || {}).label || '';
    inp.placeholder = 'Kommentar om ' + lab.toLowerCase(); inp.setAttribute('aria-label', 'Kommentar om ' + lab.toLowerCase());
    sk.querySelectorAll('.sst').forEach(b => { const v = b.dataset.v; if (v === 'str') { b.remove(); return; } b.textContent = FD_SKEDE_ETIKETT[v]; if (v === 'dang' && it.s === 'str') b.classList.add('on'); });
    if (!sk.querySelector('select[data-mkalla]')) inp.insertAdjacentHTML('afterend', '<select data-mkalla="' + k + '" aria-label="Källa för ' + esc(lab.toLowerCase()) + '">' + FD_KALLA.map(([v, l]) => '<option value="' + v + '"' + ((it.kalla || 'sett') === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select>');
  });
  const itSum = sec('items') && sec('items').querySelector('summary .msec-s'); if (itSum) { const n = OPP_ALL.filter(x => m.items[x.k] && m.items[x.k].s && m.items[x.k].s !== 'unk').length; itSum.textContent = n ? n + ' bedömda' : 'Inga bedömningar än'; }
  /* spelstil: när händer det? */
  root.querySelectorAll('.sq').forEach((q, i) => { const k = STYLE_Q[i] && STYLE_Q[i][0]; if (!k || q.querySelector('[data-mstyle-nar]')) return; q.insertAdjacentHTML('beforeend', '<input type="text" class="fd-nar" data-mstyle-nar="' + k + '" value="' + esc((m.styleNar || {})[k] || '') + '" maxlength="80" placeholder="När? t.ex. högt vid inspark, lågt i öppet spel" aria-label="När: ' + esc(STYLE_Q[i][1].toLowerCase()) + '">'); });
  /* formation: Okänd som eget val */
  const fsec = sec('form'); if (fsec) {
    const st = fsec.querySelector('summary .msec-s'); if (st && m.fd.example) st.textContent = 'Okänd';
    if (m.fd.example && !MSUB.pick && !MSUB.cf) { const g = fsec.querySelector('.fgrid'); if (g) g.hidden = true; const p = fsec.querySelector('.msec-b > p.small.muted'); if (p) p.innerHTML = 'Formationen är okänd. <button type="button" class="link-b" data-a="fdFormVisa">Välj formation</button>'; }
    else if (!m.fd.example) fsec.querySelector('.msec-b').insertAdjacentHTML('afterbegin', '<button type="button" class="btn sm ghost" data-a="fdFormOkand">Sätt till okänd</button>');
  }
  /* farliga spelare: välj anfall eller försvar, visa var markeringen hamnade */
  root.querySelectorAll('.dg').forEach(row => {
    const i = +(row.querySelector('[data-i]') || {}).dataset?.i; const d = (m.danger || [])[i]; const btn = row.querySelector('[data-a="dgMark"]'); if (!d || !btn) return;
    const vart = d.dot != null ? 'Markerad: prick ' + (d.dot + 1) + (m.same ? '' : d.w === 'fa' ? ' med boll' : ' utan boll') + ' (' + zoneName(m[d.w || 'fd'].pos[d.dot] || { x: 34, y: 50 }) + ')' : '';
    const knappar = m.same ? '<button type="button" class="btn sm' + (d.dot != null ? ' ghost' : ' primary') + '" data-a="dgMark" data-i="' + i + '" data-w="fd">' + (d.dot != null ? 'Ändra markering' : 'Markera på planen') + '</button>'
      : '<button type="button" class="btn sm" data-a="dgMark" data-i="' + i + '" data-w="fa">Markera med boll</button><button type="button" class="btn sm" data-a="dgMark" data-i="' + i + '" data-w="fd">Markera utan boll</button>';
    btn.outerHTML = (vart ? '<span class="tiny fd-mark">' + esc(vart) + '</span>' : '') + knappar;
  });
  /* nedre raden: utan AI öppnar Matchplan den egna planen */
  const mb = root.querySelector('.m-bar [data-a=mkPlan]'); if (mb && !fdAI()) mb.dataset.a = 'fdPlanOppna';
  /* feedbackfliken konkurrerar inte med innehållet på mobilen */
  document.body.classList.add('fd-match-oppen');
  if (!root.querySelector('.fd-fb')) { const inner = root.querySelector('.sess-in'); if (inner) inner.insertAdjacentHTML('beforeend', '<button type="button" class="btn ghost sm fd-fb" data-a="fbOpen">Ge feedback om Match</button>'); }
}
const __closeMatchFd = closeMatch;
closeMatch = function () { document.body.classList.remove('fd-match-oppen'); FD_NY = false; return __closeMatchFd.apply(this, arguments); };
Object.assign(A, {
  fdPlanOppna: () => { const d = $('.mdet details.m-deep'); if (d) d.open = true; const p = $('.mdet details[data-sec="mplan"]'); if (p) { p.open = true; p.scrollIntoView({ block: 'start' }); p.querySelector('input')?.focus(); } },
  fdFormVisa: () => { MSUB.pick = 'fd'; openMatch(MOPEN, true); },
  fdFormOkand: () => { const m = curM(); m.fd.example = true; if (m.same) m.fa = clone(m.fd); else m.fa.example = true; MSUB.pick = null; reM(); },
  dgMark: el => {
    const m = curM(); const w = el.dataset.w || 'fd'; MSUB.mark = { i: +el.dataset.i, w }; ST.fdMer = true; if (m.fd.example) MSUB.pick = w;
    openMatch(m.id, true); const f = $('.mdet .ffield.marking') || $('.mdet .ffield'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast('Tryck på pricken ' + (m.same ? 'på planen' : w === 'fa' ? 'i formationen med boll' : 'i formationen utan boll'));
  },
});
/* Matchdagen: samma brief */
const __liveHTMLFd = liveHTML;
liveHTML = function (m) {
  const h = __liveHTMLFd.apply(this, arguments); const b = fdBriefHTML(m, true); if (!b) return h;
  return h.replace('<div class="lv-sug"', '<details class="fd-live-brief"><summary>Matchbrief</summary>' + b + '</details><div class="lv-sug"');
};
(function () {
  const css = document.createElement('style');
  css.textContent = '.fd-obs{border:1px solid var(--line,#d8ddd4);border-radius:12px;padding:10px;margin:0 0 10px;display:flex;flex-direction:column;gap:6px}.fd-obs-h{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}'
    + '.fd-seg{flex-wrap:wrap}.fd-seg button{min-width:0;font-size:13px}.fd-f{display:flex;flex-direction:column;gap:2px;margin:4px 0}.fd-f input{width:100%}'
    + '.fd-sum{display:block;flex-basis:100%;font-size:13px;color:var(--muted,#5a6b60);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.mdet details.msec>summary{flex-wrap:wrap}.mdet .msec-s{white-space:normal}.fd-mer{margin-top:10px}.fd-mer>summary{cursor:pointer;font-weight:700;padding:6px 0}'
    + '.fd-brief{border-left:4px solid var(--accent,#e85d1a)}.fd-brief h3{margin:0 0 6px;font-size:16px}.fd-br-r{display:grid;grid-template-columns:110px 1fr;gap:8px;padding:4px 0;border-top:1px solid var(--line,#e2e6de)}.fd-br-r span{font-size:13px;color:var(--muted,#5a6b60)}'
    + '.fd-prev{margin:6px 0}.fd-prev>p.small{margin:0 0 10px;padding:9px 12px;border-radius:10px;background:var(--surface-2,#eef2ec);font-size:13px;line-height:1.4}'
    + '.fd-pp{border:1px solid var(--line,#d8ddd4);border-radius:14px;padding:12px 14px;margin:0 0 10px;background:var(--surface,#fff)}.fd-pp.bort{background:none;border-style:dashed;padding:8px 14px}'
    + '.fd-pp-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}.fd-pp-namn{display:block;font-size:16px;line-height:1.25}.fd-pp-info{display:block;font-size:12.5px;color:var(--muted,#5a6b60);margin-top:2px}'
    + '.fd-pp-bort{flex:0 0 auto;font:inherit;font-size:13px;padding:5px 12px;border:1px solid var(--line,#d8ddd4);border-radius:999px;background:none;color:var(--muted,#5a6b60);cursor:pointer}'
    + '.fd-pp-dag{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:10px 0 4px}.fd-pp .fd-pp-dag input[type=date]{width:auto;max-width:160px;min-height:34px;height:34px;padding:3px 10px;font-size:14px;border-radius:10px;border-width:1px;box-shadow:none}.fd-pp-fore{font-size:12.5px;color:var(--muted,#5a6b60)}'
    + '.fd-bl{list-style:none;margin:8px 0 0;padding:0}.fd-bl li{display:grid;grid-template-columns:52px minmax(0,1fr);gap:10px;align-items:start;padding:8px 0;margin:0;border-top:1px solid var(--line,#e2e6de)}'
    + '.fd-bl-min{font-size:12px;font-weight:800;text-align:center;padding:3px 0;border-radius:8px;background:var(--surface-2,#eef2ec);color:var(--ink)}.fd-bl-t{font-size:14.5px;line-height:1.35}.fd-bl-t b{display:block;font-size:11.5px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted,#5a6b60)}.fd-bl-not,.fd-bl-t .fd-ok{display:block;margin-top:3px}'
    + '@media (max-width:520px){.mdet details[data-sec="week"] .msec-b{padding-left:10px;padding-right:10px}.fd-pp{padding:12px}}'
    + '.fd-dat{max-width:200px}.fd-varn{margin-top:6px}.fd-ok{color:#1f7a4d}.fd-nk .fd-f{max-width:160px}'
    + '.fd-sparat{font-size:12px;color:var(--muted,#5a6b60);opacity:0;transition:opacity .3s;margin-left:auto;margin-right:8px}.fd-sparat.on{opacity:1}'
    + '.fd-trodde,.fd-sag{margin:0 0 10px}.fd-trodde h4,.fd-sag h4{margin:6px 0}.fd-sag-r{display:flex;flex-direction:column;gap:4px;margin:6px 0}.fd-mark{display:block;flex-basis:100%}'
    + '.sk select[data-mkalla]{margin-top:4px;font-size:13px}.fd-nar{margin-top:6px;width:100%}.fd-live-brief{margin:6px 0}.fd-live-brief>summary{cursor:pointer;font-weight:700}.fd-fb{margin:16px 0 8px}'
    + '@media (max-width:700px){.mdet .det-bar-t{white-space:normal;overflow:visible;text-overflow:clip;font-size:15px;line-height:1.2}body.fd-match-oppen #fb-tab{display:none}.fd-br-r{grid-template-columns:1fr;gap:0}}';
  document.head.appendChild(css);
})();
