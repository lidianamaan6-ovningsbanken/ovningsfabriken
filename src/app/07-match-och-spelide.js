/* ============ v11: match, matchdag, reflektion, spelidé, fasta situationer, belastning ============ */
document.body.insertAdjacentHTML('beforeend', '<div id="match-root"></div><div id="live-root"></div><div id="refl-root"></div>');
CATS.push(['fys', 'Fys och koordination', 'Styrka, kondition och koordination i träningen.']);
CATS.push(['fast', 'Fasta situationer', 'Hörnor, frisparkar och inkast – anfall och försvar, ritade som animationer.'], ['prev', 'Skadeförebyggande', 'Knäkontroll: SvFF:s skadeförebyggande uppvärmning, 2–3 gånger per vecka.']);
const __kitOf11 = kitOf;
kitOf = function (ex) { const b = ex && ex.fromBank ? bankById(ex.basedOn) : null; if (b && catOf(b) === 'prev') return { a: 0, b: 0, j: 0, gk: 0, cones: 4, goals: 0, balls: 0, players: 0 }; return __kitOf11(ex); };
kitItems = function (k) {
  const it = [];
  if (k.a) it.push([KI.bib('var(--bib-a)'), k.a, 'västar lag 1']);
  if (k.b) it.push([KI.bib('var(--bib-b)'), k.b, 'västar lag 2']);
  if (k.j) it.push([KI.bib('#fff'), k.j, k.j === 1 ? 'jokerväst' : 'jokervästar']);
  if (k.gk) it.push([KI.bib('var(--cone)'), k.gk, k.gk === 1 ? 'målvakt' : 'målvakter']);
  if (k.cones) it.push([KI.cone, k.cones, 'koner']);
  if (k.goals) it.push([KI.goal, k.goals, 'mål']);
  if (k.balls) it.push([KI.ball, k.balls, 'bollar']);
  return '<div class="kit-row">' + it.map(([i, n, l]) => '<span class="kit-i">' + i + '<b class="num">' + n + '</b><small>' + l + '</small></span>').join('') + '</div>';
};
kitRow = function (ex) { const k = kitFor(ex, ST.n); if (!k) return ''; return '<div class="kit"><span class="label">Material för ditt lag (' + ST.n + ' spelare)</span>' + kitItems(k) + groupsText(ex, ST.n) + '</div>'; };
const __bankBrowse11 = bankBrowseHTML;
bankBrowseHTML = function () {
  const bs = ST.bankStyle || 'all';
  const extra = [['sv', 'SvFF (Knäkontroll)'], ['of', 'Fasta situationer']].map(([k, l]) => '<option value="' + k + '"' + (bs === k ? ' selected' : '') + '>' + l + ' (' + BANK.filter(b => b.style === k).length + ')</option>').join('');
  return __bankBrowse11().replace('</select></label></div>', extra + '</select></label></div>');
};

/* ---------- Gemensamma hjälpare ---------- */
const days = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 86400000);
const addDays = (d, n) => { const x = new Date(d + 'T12:00'); x.setDate(x.getDate() + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
const dowOf = d => { const w = new Date(d + 'T12:00').getDay(); return w === 0 ? 7 : w; };
const DOW = ['', 'Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön'];
const fmtDate = d => { const x = new Date(d + 'T12:00'); return isNaN(x) ? d : x.toLocaleDateString('sv-SE', { weekday: 'short', day: 'numeric', month: 'short' }); };
const RATE = [['up', '👍', 'Bra'], ['ok', '👌', 'Okej'], ['down', '👎', 'Dåligt']];
const rateIcon = r => (RATE.find(x => x[0] === r) || ['', ''])[1];
const rateNum = r => r === 'up' ? 1 : r === 'ok' ? 0.5 : r === 'down' ? 0 : null;
function rateHTML(act, cur, extra) { return '<div class="rate">' + RATE.map(([k, i, l]) => '<button type="button" class="rate-b' + (cur === k ? ' on' : '') + '" data-a="' + act + '" data-v="' + k + '"' + (extra || '') + ' aria-pressed="' + (cur === k) + '"><span>' + i + '</span>' + l + '</button>').join('') + '</div>'; }
const MIC_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function micHTML(target) { return '<button type="button" class="mic-b" data-a="mic" data-t="' + target + '" aria-label="Prata in text">' + MIC_IC + '<span>Prata</span></button>'; }
const DICT_TIP = '<p class="tiny muted">Röst: tryck på Prata, eller på mikrofonen på mobilens tangentbord.</p>';
let REC = null;
function startMic(btn) {
  const t = $(btn.dataset.t); if (!t) return;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { t.focus(); toast('Använd mikrofonen på tangentbordet för att prata in'); return; }
  if (REC) { try { REC.stop(); } catch (e) { } REC = null; btn.classList.remove('on'); return; }
  try {
    const r = new SR(); r.lang = 'sv-SE'; r.interimResults = false; r.continuous = true; REC = r; btn.classList.add('on');
    r.onresult = e => { let s = ''; for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) s += e.results[i][0].transcript; if (s) { t.value = (t.value ? t.value.trim() + ' ' : '') + s.trim(); t.dispatchEvent(new Event('input', { bubbles: true })); } };
    r.onerror = e => { REC = null; btn.classList.remove('on'); t.focus(); toast(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Mikrofonen är blockerad här – använd mikrofonen på tangentbordet' : 'Rösten avbröts'); };
    r.onend = () => { REC = null; btn.classList.remove('on'); };
    r.start();
  } catch (e) { REC = null; btn.classList.remove('on'); t.focus(); toast('Använd mikrofonen på tangentbordet för att prata in'); }
}
const isUnder13 = sf => ['3v3', '5v5', '7v7'].includes(sf) || /6–9|10–12/.test(ST.age);

/* ---------- Lagets spelidé ---------- */
const IDEA_STAGES = ['Övergripande', 'Speluppbyggnad', 'Kontring', 'Komma till avslut och göra mål', 'Återerövring', 'Förhindra speluppbyggnad', 'Förhindra och rädda avslut', 'Omställning till anfall', 'Omställning till försvar', 'Fasta situationer'];
const idea = () => ST.idea || (ST.idea = { principles: [], terms: [] });
function ideaText() {
  const I = idea(); if (!I.principles.length && !I.terms.length) return '';
  return '\n\nLAGETS SPELIDÉ (utgå från den, använd lagets ord och säg tydligt om något går emot en princip):\n' + I.principles.map((p, i) => 'Princip ' + (i + 1) + ' (' + p.stage + '): ' + p.text).join('\n') + (I.terms.length ? '\nLagets begrepp: ' + I.terms.map(t => t.t + ' = ' + t.d).join('; ') : '');
}
const __ctx11 = contextText;
contextText = function () { return __ctx11() + ideaText(); };
function saveIdea() { idea().updatedAt = Date.now(); persist(); if (db) db.doc('plans/idea').set(clone(ST.idea)).catch(() => { }); }
function ideaHTML() {
  const I = idea(); const F = ST.ideaForm || { stage: 'Speluppbyggnad' };
  let h = '<p class="small muted">' + (NO_AI ? 'Skriv in lagets principer per skede och era egna ord, så har alla tränare samma utgångspunkt när ni planerar pass och matcher.' : 'Skriv in lagets principer per skede och era egna ord. Allt AI:n skapar – övningar, pass, matchplaner och reflektioner – utgår sedan från dem, och AI:n säger till om något går emot en princip.') + '</p>';
  const who = clubTeam(); const at = I.updatedAt;
  h += '<p class="small idea-who">Spelidén är <b>din</b>' + (who ? ' och gäller alla dina lag, även ' + esc(who.name) : '') + '. ' + (window.OF_MOLN?.state.user ? 'Den sparas på ditt konto och finns på alla dina enheter.' : 'Den sparas i den här webbläsaren.') + (at ? ' <span class="idea-saved">✓ Sparad ' + esc(new Date(at).toLocaleString('sv-SE', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) + '</span>' : '') + '</p>';
  h += '<section class="card stack" style="gap:10px"><h3>Principer</h3>';
  if (!I.principles.length) h += '<p class="small muted">Inga principer än. Exempel: "Vi bygger alltid upp kort", "Vi pressar inåt".</p>';
  else h += '<ol class="princ">' + I.principles.map((p, i) => '<li><span class="princ-n num">' + (i + 1) + '</span><div class="grow"><b>' + esc(p.text) + '</b><span class="small muted"> · ' + esc(p.stage) + '</span></div><button type="button" class="icon-b" data-a="delPrinc" data-i="' + i + '" aria-label="Ta bort principen">✕</button></li>').join('') + '</ol>';
  h += '<div class="idea-form idea-form-l"><label class="idea-f"><span class="label">Skede</span><select id="pr-stage">' + IDEA_STAGES.map(s => '<option' + (F.stage === s ? ' selected' : '') + '>' + esc(s) + '</option>').join('') + '</select></label><label class="idea-f grow"><span class="label">Princip</span><input type="text" id="pr-text" maxlength="140" placeholder="t.ex. Vi pressar inåt mot mitten"></label><button type="button" class="btn primary" data-a="addPrinc">Lägg till</button></div></section>';
  h += '<section class="card stack" style="gap:10px"><h3>Lagets ord och begrepp</h3>';
  if (I.terms.length) h += '<dl class="terms">' + I.terms.map((t, i) => '<div><dt>' + esc(t.t) + '</dt><dd>' + esc(t.d) + '</dd><button type="button" class="icon-b sm" data-a="delTerm" data-i="' + i + '" aria-label="Ta bort begreppet">✕</button></div>').join('') + '</dl>';
  h += '<div class="idea-form idea-form-l"><label class="idea-f"><span class="label">Ord</span><input type="text" id="tm-t" maxlength="40" placeholder="t.ex. Fällan"></label><label class="idea-f grow"><span class="label">Betydelse</span><input type="text" id="tm-d" maxlength="160" placeholder="t.ex. vi lockar in dem centralt och pressar"></label><button type="button" class="btn primary" data-a="addTerm">Lägg till</button></div></section>';
  return h;
}
const __planTab11 = planTabHTML;
planTabHTML = function () {
  const sub = ST.planSub || 'pass';
  if (sub !== 'idea') return __planTab11().replace('Säsongsplan</button></div>', 'Säsongsplan</button><button type="button" data-a="planSub" data-v="idea">Spelidé</button></div>');
  return '<div class="of-page-heading"><div><h1>Planering</h1><p>Dina träningspass, säsongen och lagets utveckling.</p></div></div><div class="seg"><button type="button" data-a="planSub" data-v="pass">Träningspass</button><button type="button" data-a="planSub" data-v="season">Säsongsplan</button><button type="button" data-a="planSub" data-v="idea" class="on">Spelidé</button></div>' + ideaHTML();
};
/* principer i detaljvyn */
let IDEABUSY = '';
function ideaDetHTML(ex) {
  const I = idea(); if (!I.principles.length) return '';
  const key = ex.basedOn || ex.id; const chk = (ST.ideaChk || {})[key];
  const local = I.principles.map((p, i) => [p, i]).filter(([p]) => p.stage === ex.stage || p.stage === 'Övergripande' || (p.stage === 'Fasta situationer' && /Fast/.test(ex.type || '')));
  let h = '<section class="det-sec"><h3>Er spelidé</h3>';
  if (chk) {
    h += (chk.supports || []).map(x => '<p class="idea-ok">✓ <b>Princip ' + x.nr + ':</b> ' + esc(x.how) + '</p>').join('') + (chk.conflicts || []).map(x => '<p class="idea-no">⚠ <b>Går emot princip ' + x.nr + ':</b> ' + esc(x.why) + '</p>').join('') + (chk.tweak ? '<p class="small"><b>Justera så här:</b> ' + esc(chk.tweak) + '</p>' : '');
  } else {
    h += local.length ? local.map(([p, i]) => '<p class="idea-ok">Tränar <b>Princip ' + (i + 1) + ':</b> ' + esc(p.text) + '</p>').join('') : '<p class="small muted">Ingen princip är kopplad till det här skedet.</p>';
    h += '<button type="button" class="btn" data-a="ideaChk" data-id="' + esc(ex.id) + '"' + (IDEABUSY ? ' disabled' : '') + '>' + (IDEABUSY === key ? BALL.replace('ball-spin', 'ball-spin sm') + ' Kontrollerar …' : IC_SPARK + 'Kontrollera mot spelidén') + '</button>';
  }
  return h + '</section>';
}
async function ideaCheck(ex) {
  const sample = await useCap('sample'); if (!sample) { toast('AI-funktionen är inte tillgänglig här just nu'); return; }
  const key = ex.basedOn || ex.id; IDEABUSY = key; if (DET) openDet(DET, true);
  const prompt = HEAD + ideaText() + '\n\nÖVNING: ' + JSON.stringify({ namn: ex.name, skede: ex.stage, organisation: ex.organisation || ex.division, regler: ex.rules, coachpunkter: ex.coachingPoints }) + '\n\nUPPDRAG: Vilka av lagets principer tränar övningen, och går något i den emot en princip? Föreslå i så fall en konkret justering (högst 25 ord). Svara endast med JSON: {"supports":[{"nr":1,"how":"högst 15 ord"}],"conflicts":[{"nr":2,"why":"högst 20 ord"}],"tweak":""}';
  try { const o = await sample.json(prompt, { cache: false }); const cl = (a, f) => (Array.isArray(a) ? a : []).filter(x => x && Number(x.nr) >= 1 && Number(x.nr) <= idea().principles.length).slice(0, 5).map(x => ({ nr: Number(x.nr), [f]: String(x[f] || '').slice(0, 200) }));
    ST.ideaChk = ST.ideaChk || {}; ST.ideaChk[key] = { supports: cl(o.supports, 'how'), conflicts: cl(o.conflicts, 'why'), tweak: String(o.tweak || '').slice(0, 240) }; persist();
  } catch (e) { toast(aiError(e)); }
  IDEABUSY = ''; if (DET) openDet(DET, true);
}
const __detHTML11 = detHTML;
detHTML = function (ex) { const h = __detHTML11(ex); const s = ideaDetHTML(ex); if (!s) return h; const i = h.indexOf('<section class="det-sec"><h3>Coachning per roll'); return i > 0 ? h.slice(0, i) + s + h.slice(i) : h; };

/* ---------- Belastning, matchdagar och mönster ---------- */
const INT = [['låg', 3], ['medel', 5], ['hög', 8]];
const sessRpe = s => s.rpe || (INT.find(x => x[0] === s.int) || [0, 0])[1] || 0;
const sessLoad = s => sessRpe(s) * sessTotal(s);
function nextMatchFor(date) { let best = null; Object.values(MX.matches).forEach(m => { if (m.removed || !m.date) return; const d = days(date, m.date); if (d >= 0 && d <= 7 && (!best || d < best.d)) best = { m, d }; }); return best; }
const mdTag = s => { const n = nextMatchFor(s.date); return n ? (n.d === 0 ? 'Matchdag' : 'MD-' + n.d) : ''; };
const mdAdvice = d => d <= 1 ? 'låg' : d === 2 ? 'medel' : 'hög';
function weekKey(d) { const x = new Date(d + 'T12:00'); return x.getFullYear() * 100 + isoWeek(x); }
function loadCard() {
  const list = sessList(); if (!list.length) return '';
  const wk = weekKey(todayStr()); const by = {};
  list.forEach(s => { const k = weekKey(s.date); by[k] = (by[k] || 0) + sessLoad(s); });
  const cur = by[wk] || 0; const prev = [1, 2, 3].map(i => by[weekKey(addDays(todayStr(), -7 * i))] || 0); const avg = prev.reduce((a, b) => a + b, 0) / 3;
  const warns = [];
  if (avg > 0 && cur > avg * 1.3) warns.push('Veckans belastning är ' + Math.round(cur / avg * 100 - 100) + ' % högre än snittet de tre senaste veckorna.');
  list.forEach(s => { const n = nextMatchFor(s.date); if (n && n.d >= 1 && n.d <= 2 && sessRpe(s) >= 7 && days(todayStr(), s.date) >= -1) warns.push('"' + s.name + '" (' + (n.d === 1 ? 'dagen före' : 'två dagar före') + ' matchen mot ' + (n.m.oppName || 'motståndaren') + ') är tungt, RPE ' + sessRpe(s) + '. Gör det lättare.'); });
  if (!cur && !warns.length && !avg) return '';
  const max = Math.max(cur, ...prev, 1);
  const bars = [prev[2], prev[1], prev[0], cur].map((v, i) => '<div class="lb"><span style="height:' + Math.round(v / max * 100) + '%"' + (i === 3 ? ' class="now"' : '') + '></span><small>' + (i === 3 ? 'Nu' : 'v' + (isoWeek(new Date(addDays(todayStr(), -7 * (3 - i)) + 'T12:00')))) + '</small></div>').join('');
  return '<section class="card load"><div class="spread"><div><span class="label">Belastning</span><h3>Den här veckan: <span class="num">' + cur + '</span> AU</h3><p class="tiny muted">RPE × minuter. RPE skattas efter passet (eller planerad intensitet).</p></div><div class="lbars">' + bars + '</div></div>' + warns.map(w => '<p class="warn-box">⚠ ' + esc(w) + '</p>').join('') + '</section>';
}
function patternsCard() {
  const done = sessList().filter(s => s.refl && s.refl.done);
  const all = sessList();
  const ins = [];
  const lastPh = ph => { const d = all.filter(s => s.date <= todayStr() && s.blocks.some(b => b.ex.phase === ph)).map(s => s.date).sort().pop(); return d ? days(d, todayStr()) : null; };
  if (all.length >= 3) [['Försvar', 'försvarsspel'], ['Anfall', 'anfallsspel'], ['Omställning', 'omställningar']].forEach(([p, l]) => { const d = lastPh(p); if (d === null || d >= 21) ins.push('Ni har inte tränat ' + l + (d === null ? ' i något pass här.' : ' på ' + Math.floor(d / 7) + ' veckor.')); });
  if (done.length) {
    const rows = []; done.forEach(s => s.blocks.forEach(b => { const it = (s.refl.items || {})[b.id]; if (it && it.r) rows.push({ ex: b.ex, r: rateNum(it.r), tags: it.tags || [] }); }));
    const many = rows.filter(x => String(x.ex.rules || '').length > 230), few = rows.filter(x => String(x.ex.rules || '').length <= 230);
    const avg = a => a.reduce((t, x) => t + x.r, 0) / a.length;
    if (many.length >= 2 && few.length >= 2 && avg(few) - avg(many) >= 0.25) ins.push('Övningar med många regler får sämre betyg hos ert lag (' + Math.round(avg(many) * 100) + ' % mot ' + Math.round(avg(few) * 100) + ' %).');
    const tagC = {}; rows.forEach(x => x.tags.forEach(t => tagC[t] = (tagC[t] || 0) + 1));
    Object.entries(tagC).filter(([t, c]) => c >= 3 && ['queue', 'touch', 'expl', 'easy', 'hard'].includes(t)).forEach(([t, c]) => ins.push('"' + RTAGS.find(x => x[0] === t)[1] + '" har kommit upp ' + c + ' gånger. ' + LOCAL_FIX[t] + '.'));
  }
  const ai = ST.patterns && ST.patterns.n === done.length ? ST.patterns : null;
  if (!ins.length && done.length < 2 && !ai) return '';
  return '<section class="card patt"><span class="label">Mönster över tid</span>' + (done.length < 4 ? '<p class="tiny muted">' + done.length + ' av 4 reflektioner. Mönstren blir säkrare efter 4–6 pass.</p>' : '') +
    (ins.length ? '<ul class="cp">' + ins.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
    (ai ? '<div class="ai-patt"><b>AI:n ser:</b><ul class="cp">' + ai.items.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' : done.length >= 2 ? '<button type="button" class="btn" data-a="aiPatterns"' + (PATBUSY ? ' disabled' : '') + '>' + (PATBUSY ? BALL.replace('ball-spin', 'ball-spin sm') + ' Analyserar …' : IC_SPARK + 'Låt AI:n hitta mönster') + '</button>' : '') + '</section>';
}
let PATBUSY = false;
async function aiPatterns() {
  const sample = await useCap('sample'); if (!sample) { toast('AI-funktionen är inte tillgänglig här just nu'); return; }
  const done = sessList().filter(s => s.refl && s.refl.done).slice(0, 12);
  const data = done.map(s => ({ datum: s.date, pass: s.name, rpe: s.rpe, övningar: s.blocks.map(b => { const it = (s.refl.items || {})[b.id] || {}; return { namn: b.ex.name, skede: b.ex.stage, regler_tecken: String(b.ex.rules || '').length, betyg: it.r, snabbval: (it.tags || []).map(t => (RTAGS.find(x => x[0] === t) || [0, t])[1]), text: it.text }; }) }));
  PATBUSY = true; render();
  try { const o = await sample.json(HEAD + ideaText() + '\n\nTRÄNARENS REFLEKTIONER FRÅN SENASTE PASSEN:\n' + JSON.stringify(data) + '\n\nUPPDRAG: Hitta 3–5 konkreta mönster över tid (vad laget svarar bra eller dåligt på, vad som saknas i träningen, hur belastningen ser ut) och avsluta med en rekommendation för nästa pass. Varje punkt högst 25 ord. Svara endast med JSON: {"items":["..."]}', { cache: false });
    ST.patterns = { n: sessList().filter(s => s.refl && s.refl.done).length, items: (Array.isArray(o.items) ? o.items : []).slice(0, 6).map(x => String(x).slice(0, 220)) }; persist();
  } catch (e) { toast(aiError(e)); }
  PATBUSY = false; render();
}
function reflDue() { const now = Date.now(); return sessList().filter(s => !(s.refl && s.refl.done) && s.time && s.blocks.length).filter(s => { const end = new Date(s.date + 'T' + s.time).getTime() + sessTotal(s) * 60000; return now >= end + 30 * 60000 && now - end < 4 * 86400000; }); }
function reflBanner() { const d = reflDue()[0]; return d ? '<button type="button" class="refl-banner" data-a="reflStart" data-id="' + d.id + '"><span class="rb-ic">⚽</span><span><b>Hur gick träningen? 2 minuter.</b><small>' + esc(d.name) + ' · ' + esc(fmtDate(d.date)) + '</small></span><span class="rb-go">›</span></button>' : ''; }
const __passList11 = passListHTML;
passListHTML = function () {
  let h = __passList11();
  h = h.replace(/<button type="button" class="sess-card" data-a="openSess" data-id="([^"]+)"><span class="sess-date">([^<]*)<\/span>/g, (m, id, d) => { const s = SESS[id]; const md = s ? mdTag(s) : ''; return m.replace('<span class="sess-date">' + d + '</span>', '<span class="sess-date">' + d + (md ? ' <span class="md">' + md + '</span>' : '') + (s && s.matchId ? ' <span class="md m">match</span>' : '') + '</span>'); });
  const i = h.indexOf('<div class="sess-list">'); const top = reflBanner() + loadCard() + patternsCard();
  return i >= 0 ? h.slice(0, i) + top + h.slice(i) : h + top;
};

/* ---------- Passvyn: starttid, belastning, mått, alternativ och reflektion ---------- */
const BF = [['area', 'Yta (m × m)', 'text', '20 × 15'], ['sets', 'Serier', 'number', '3'], ['work', 'Arbete (min)', 'number', '4'], ['rest', 'Vila (min)', 'number', '1'], ['video', 'Videolänk', 'url', 'https://…']];
function m2pp(b, n) { const m = String(b.area || '').match(/(\d+(?:[.,]\d+)?)\s*[x×*]\s*(\d+(?:[.,]\d+)?)/i); if (!m) return ''; const a = parseFloat(m[1].replace(',', '.')) * parseFloat(m[2].replace(',', '.')); const G = groupsFor(b.ex, n); const per = G.sizes[0] || n; return Math.round(a / per) + ' m² per spelare'; }
function blkCalc(b, n) { const out = []; const m = m2pp(b, n); if (m) out.push(m); if (b.work && b.rest) out.push('arbete:vila 1:' + (Math.round(b.rest / b.work * 10) / 10).toString().replace('.', ',')); if (b.sets && b.work) out.push(b.sets + ' × ' + b.work + ' min = ' + (b.sets * b.work + (b.sets - 1) * (b.rest || 0)) + ' min med vila'); return out.join(' · '); }
function blkExtra(s, i) {
  const b = s.blocks[i]; if (!b) return ''; const n = s.players || ST.n; const v = /^https?:\/\//.test(b.video || '') ? b.video : '';
  return (v ? '<a class="vid-l" href="' + esc(v) + '" target="_blank" rel="noopener">▶ Video till övningen</a>' : '') + '<details class="blk-more"><summary>Mått, belastning och video</summary><div class="bf-grid">' + BF.map(([k, l, t, ph]) => '<label class="' + (k === 'video' ? 'bf-wide' : '') + '"><span class="label">' + l + '</span><input type="' + t + '" data-bf="' + k + '" data-i="' + i + '" value="' + esc(b[k] || '') + '" placeholder="' + ph + '"' + (t === 'number' ? ' min="0" max="60" inputmode="numeric"' : '') + '></label>').join('') + '</div><p class="tiny muted bf-calc" id="bfc-' + i + '">' + esc(blkCalc(b, n)) + '</p></details>';
}
document.addEventListener('input', e => {
  const k = e.target.dataset && e.target.dataset.bf; if (!k) return; const s = curSess(); if (!s) return; const i = +e.target.dataset.i; const b = s.blocks[i];
  b[k] = e.target.type === 'number' ? Number(e.target.value) || '' : e.target.value; const c = $('#bfc-' + i); if (c) c.textContent = blkCalc(b, s.players || ST.n);
  clearTimeout(blkExtra.t); blkExtra.t = setTimeout(() => saveSess(s), 500);
});
function sessLoadRow(s) {
  const md = mdTag(s); const n = nextMatchFor(s.date);
  return '<div class="sess-load"><div class="meta-i"><span class="label">Planerad intensitet</span><div class="mini-seg">' + INT.map(([k]) => '<button type="button" data-a="sessInt" data-v="' + k + '" class="' + (s.int === k ? 'on' : '') + '">' + k[0].toUpperCase() + k.slice(1) + '</button>').join('') + '</div></div>' +
    (md ? '<div class="meta-i"><span class="label">Matchdag</span><b class="md big">' + md + '</b></div>' : '') +
    (n && n.d > 0 ? '<p class="tiny muted grow">' + md + ' inför ' + esc(n.m.oppName || 'match') + ': rekommenderad intensitet <b>' + mdAdvice(n.d) + '</b>.' + (s.int && INT.findIndex(x => x[0] === s.int) > INT.findIndex(x => x[0] === mdAdvice(n.d)) ? ' <span class="warn-t">Passet är tyngre än rekommenderat.</span>' : '') + '</p>' : '') + '</div>';
}
function reflSecHTML(s) {
  const R = s.refl;
  let h = '<section class="card refl"><h3>Efter träningen</h3>';
  if (!R || !R.done) {
    h += '<p class="small muted">Gå igenom en övning i taget: betyg, snabbval och en mening i text eller röst. Det tar ungefär 20 sekunder per övning. AI:n gör sedan en förbättrad version av varje övning.</p><button type="button" class="btn primary big" data-a="reflStart" data-id="' + s.id + '">Hur gick träningen? (2 min)</button>';
    if (!s.time) h += '<p class="tiny muted">Lägg in starttid så påminner appen 30 minuter efter passet nästa gång du öppnar den.</p>';
    return h + '</section>';
  }
  h += '<div class="refl-sum">' + s.blocks.map(b => { const it = (R.items || {})[b.id] || {}; return '<div class="rs-i"><span class="rs-r">' + (rateIcon(it.r) || '–') + '</span><span class="grow"><b>' + esc(b.ex.name) + '</b>' + ((it.tags || []).length ? '<small> · ' + it.tags.map(t => esc((RTAGS.find(x => x[0] === t) || [0, t])[1])).join(', ') + '</small>' : '') + (it.text ? '<br><small class="muted">"' + esc(it.text) + '"</small>' : '') + '</span></div>'; }).join('') + (s.rpe ? '<p class="small">Upplevd belastning: <b>RPE ' + s.rpe + '</b> · ' + sessLoad(s) + ' AU</p>' : '') + '</div>';
  if (REFLBUSY === s.id) h += '<div class="card phcard">' + BALL + '<div><b>AI:n bearbetar svaren …</b></div></div>';
  if ((R.props || []).length) {
    h += '<h3>Nya versioner av övningarna</h3><p class="tiny muted">Godkänn det du vill behålla. Godkända versioner sparas under Favoriter.</p>';
    h += R.props.map((p, i) => '<div class="prop' + (p.status ? ' ' + p.status : '') + '"><div class="spread"><b>' + esc(p.name) + '</b>' + (p.status === 'ok' ? '<span class="pill tra">Godkänd</span>' : p.status === 'no' ? '<span class="pill">Avvisad</span>' : '') + '</div>' +
      ((p.keep || []).length ? '<p class="small"><b>Behålls:</b> ' + p.keep.map(esc).join(' · ') + '</p>' : '') +
      (p.changes || []).map(c => '<div class="chg"><b>' + esc(c.what) + '</b><small>' + esc(c.because) + '</small></div>').join('') +
      (p.harder ? '<p class="small"><b>Nästa gång, svårare:</b> ' + esc(p.harder) + '</p>' : '') +
      (p.status ? '' : '<div class="row" style="gap:8px"><button type="button" class="btn sm primary" data-a="propOk" data-i="' + i + '">Godkänn</button><button type="button" class="btn sm" data-a="propNo" data-i="' + i + '">Avvisa</button></div>') + '</div>').join('');
  }
  if (R.summary) h += '<p class="sess-coach"><b>Till nästa pass:</b> ' + esc(R.summary) + '</p>';
  h += '<div class="row" style="gap:8px"><button type="button" class="btn primary" data-a="nextPass"' + (BUILD && BUILD.busy ? ' disabled' : '') + '>' + (BUILD && BUILD.busy ? BALL.replace('ball-spin', 'ball-spin sm') + ' Bygger nästa pass …' : IC_SPARK + 'Föreslå nästa pass') + '</button><button type="button" class="btn ghost" data-a="reflStart" data-id="' + s.id + '">Ändra svaren</button></div>';
  return h + '</section>';
}
const __sessHTML11 = sessHTML;
sessHTML = function (s) {
  let h = __sessHTML11(s);
  h = h.replace('</label><div class="meta-i"><span class="label">Spelare idag', '</label><label class="meta-i"><span class="label">Starttid</span><input type="time" data-sf="time" value="' + esc(s.time || '') + '"></label><div class="meta-i"><span class="label">Spelare idag');
  h = h.replace('<div class="sess-actions">', sessLoadRow(s) + '<div class="sess-actions">');
  h = h.replace(/<button type="button" class="icon-b" data-a="blkMove" data-i="(\d+)" data-d="-1"/g, '<button type="button" class="btn sm alt-b" data-a="altOpen" data-i="$1">Alternativ</button><button type="button" class="icon-b" data-a="blkMove" data-i="$1" data-d="-1"');
  let i = 0; h = h.replace(/<\/div><\/li>/g, () => '</div>' + blkExtra(s, i++) + '</li>');
  h = h.replace(/<section class="card refl">[\s\S]*?<\/section>/, reflSecHTML(s));
  return h;
};

/* ---------- Reflektion efter träningen: guide ---------- */
const RTAGS = [['easy', 'för lätt'], ['hard', 'för svårt'], ['touch', 'för få bollkontakter'], ['small', 'ytan för liten'], ['big', 'ytan för stor'], ['queue', 'långa köer'], ['int', 'hög intensitet'], ['beh', 'rätt beteenden syntes'], ['expl', 'svårt att förklara']];
const LOCAL_FIX = { easy: 'Max två touch, och en försvarare till', hard: 'Ta bort en försvarare eller gör ytan ca 20 % större', touch: 'Dela i två mindre grupper och minska ytan, max två touch', small: 'Gör ytan ca 20 % större', big: 'Minska ytan ca 20 % (t.ex. 10 × 10 m för en rondo)', queue: 'Två stationer i stället för en, högst tre i varje kö', expl: 'Färre regler: behåll en huvudregel och visa först, förklara sedan' };
let RF = null, REFLBUSY = '';
function reflWizHTML() {
  const s = SESS[RF.sid]; const N = s.blocks.length;
  let h = '<div class="rwiz" role="dialog" aria-modal="true" aria-label="Reflektion efter träningen"><div class="rwiz-in"><div class="rw-top"><button type="button" class="btn sm ghost" data-a="reflClose">Stäng</button><div class="rw-prog">' + Array.from({ length: N + 1 }, (_, k) => '<span class="' + (k < RF.i ? 'd' : k === RF.i ? 'c' : '') + '"></span>').join('') + '</div></div>';
  if (RF.i < N) {
    const b = s.blocks[RF.i]; const it = RF.items[b.id] || (RF.items[b.id] = { r: '', tags: [], text: '' });
    h += '<span class="label">Övning ' + (RF.i + 1) + ' av ' + N + ' · ' + esc(kindName(b.kind)) + '</span><h2>' + esc(b.ex.name) + '</h2><div class="rw-img">' + thumbSVG(b.ex) + '</div>';
    h += rateHTML('rfRate', it.r);
    h += '<div class="chips rw-tags">' + RTAGS.map(([k, l]) => '<button type="button" class="chip' + (it.tags.includes(k) ? ' on' : '') + '" data-a="rfTag" data-k="' + k + '" aria-pressed="' + it.tags.includes(k) + '">' + l + '</button>').join('') + '</div>';
    h += '<div class="rw-txt"><textarea id="rf-text" rows="3" maxlength="500" placeholder="Vad fungerade? Vad fungerade mindre bra?">' + esc(it.text) + '</textarea>' + micHTML('#rf-text') + '</div>' + DICT_TIP;
  } else {
    h += '<span class="label">Sist</span><h2>Hur tungt var passet för spelarna?</h2><p class="small muted">1 = mycket lätt, 10 = maximalt. Används för att varna om veckan blir för tung inför match.</p><div class="rpe">' + Array.from({ length: 10 }, (_, k) => '<button type="button" class="rpe-b' + (RF.rpe === k + 1 ? ' on' : '') + '" data-a="rfRpe" data-v="' + (k + 1) + '">' + (k + 1) + '</button>').join('') + '</div>';
    h += '<div class="rw-txt"><textarea id="rf-gen" rows="2" maxlength="500" placeholder="Något mer om passet? (valfritt)">' + esc(RF.gen || '') + '</textarea>' + micHTML('#rf-gen') + '</div>';
  }
  h += '<div class="rw-nav"><button type="button" class="btn" data-a="rfPrev"' + (RF.i ? '' : ' disabled') + '>‹ Tillbaka</button><button type="button" class="btn primary" data-a="rfNext">' + (RF.i < N ? 'Nästa ›' : 'Klar') + '</button></div></div></div>';
  return h;
}
function renderRefl() { const r = $('#refl-root'); if (!RF) { r.innerHTML = ''; if (!SOPEN && !DET) document.body.style.overflow = ''; return; } r.innerHTML = reflWizHTML(); document.body.style.overflow = 'hidden'; }
function rfCapture() { if (!RF) return; const s = SESS[RF.sid]; const t = $('#rf-text'); if (t && s.blocks[RF.i]) RF.items[s.blocks[RF.i].id].text = t.value.trim(); const g = $('#rf-gen'); if (g) RF.gen = g.value.trim(); }
function localProps(s) {
  return s.blocks.map(b => {
    const it = (s.refl.items || {})[b.id]; if (!it || (!it.r && !it.tags.length && !it.text)) return null;
    const changes = it.tags.filter(t => LOCAL_FIX[t]).map(t => ({ what: LOCAL_FIX[t], because: 'Ändrat eftersom du valde "' + RTAGS.find(x => x[0] === t)[1] + '"' + (it.text ? ' och skrev "' + it.text.slice(0, 80) + '"' : '') + '.' }));
    const keep = []; if (it.tags.includes('int')) keep.push('Reglerna som gav hög intensitet'); if (it.tags.includes('beh')) keep.push('Poängsystemet som belönade rätt beteende');
    if (!changes.length && it.r !== 'up' && !keep.length) return null;
    return { bid: b.id, name: b.ex.name.replace(/ – v\d+ \(din version\)$/, '') + ' – v' + ((b.ex.ver || 1) + 1) + ' (din version)', keep, changes, harder: it.r === 'up' ? (b.ex.harder || 'Max två touch eller en mindre yta') : '', rules: '', organisation: '', coachingPoints: [] };
  }).filter(Boolean);
}
async function processRefl(s) {
  s.refl.props = localProps(s); saveSess(s);
  const sample = await useCap('sample'); if (!sample) { if (SOPEN === s.id) openSess(s.id, true); return; }
  REFLBUSY = s.id; if (SOPEN === s.id) openSess(s.id, true);
  const data = s.blocks.map((b, i) => { const it = (s.refl.items || {})[b.id] || {}; return { idx: i, namn: b.ex.name, organisation: b.ex.organisation || b.ex.division, regler: b.ex.rules, coachpunkter: b.ex.coachingPoints, betyg: it.r || 'ej satt', snabbval: (it.tags || []).map(t => RTAGS.find(x => x[0] === t)[1]), tränarens_ord: it.text || '' }; });
  const prompt = HEAD + ideaText() + '\n\nPASS: "' + s.name + '", ' + (s.players || ST.n) + ' spelare, ålder ' + ST.age + '. Upplevd belastning RPE ' + (s.rpe || '?') + '. Övrigt: ' + (RF && RF.gen || s.reflNote || '') + '\nTRÄNARENS REFLEKTION PER ÖVNING:\n' + JSON.stringify(data) +
    '\n\nUPPDRAG: Gör en ny version av varje övning som tränaren har bedömt. Det som fungerade behålls och förstärks (lås de reglerna, föreslå en svårare variant till nästa gång). Det som fungerade sämre justeras konkret (yta i meter, antal touch, antal grupper eller stationer, färre regler). ' + sharp(s.players || ST.n) + '. Varje ändring ska motiveras med tränarens egna ord: "Ändrat eftersom du skrev …" eller "… valde …". Hitta inte på saker tränaren inte sagt. Skriv också en mening om vad nästa pass bör fokusera på.' +
    '\n\nSvara endast med JSON: {"items":[{"idx":0,"keep":["högst 10 ord"],"changes":[{"what":"konkret ändring, högst 16 ord","because":"Ändrat eftersom du skrev …"}],"organisation":"ny organisation, högst 40 ord","rules":"nya regler, högst 50 ord","coachingPoints":["3 st"],"harder":"svårare variant till nästa gång, högst 20 ord"}],"summary":"högst 25 ord"}';
  try {
    const o = await sample.json(prompt, { cache: false });
    const props = (Array.isArray(o.items) ? o.items : []).map(x => { const b = s.blocks[Number(x.idx)]; if (!b) return null; const sa = a => (Array.isArray(a) ? a : []).map(v => String(v).slice(0, 200)).filter(Boolean);
      return { bid: b.id, name: b.ex.name.replace(/ – v\d+ \(din version\)$/, '') + ' – v' + ((b.ex.ver || 1) + 1) + ' (din version)', keep: sa(x.keep).slice(0, 3), changes: (Array.isArray(x.changes) ? x.changes : []).slice(0, 4).map(c => ({ what: String(c && c.what || '').slice(0, 160), because: String(c && c.because || '').slice(0, 200) })).filter(c => c.what), organisation: String(x.organisation || '').slice(0, 400), rules: String(x.rules || '').slice(0, 500), coachingPoints: sa(x.coachingPoints).slice(0, 4), harder: String(x.harder || '').slice(0, 200) }; }).filter(Boolean);
    if (props.length) s.refl.props = props; s.refl.summary = String(o.summary || '').slice(0, 240);
  } catch (e) { toast(aiError(e)); }
  REFLBUSY = ''; saveSess(s); if (SOPEN === s.id) openSess(s.id, true); render();
}
function approveProp(s, p) {
  const b = s.blocks.find(x => x.id === p.bid); if (!b) return;
  const nx = clone(b.ex); nx.id = 'v2-' + uid(); nx.name = p.name; nx.fromBank = false; nx.basedOn = b.ex.basedOn || ''; nx.ver = (b.ex.ver || 1) + 1; nx.versionOf = b.ex.name; nx.created = Date.now();
  if (p.organisation) nx.organisation = p.organisation; if (p.rules) nx.rules = p.rules; if (p.coachingPoints && p.coachingPoints.length) nx.coachingPoints = p.coachingPoints; if (p.harder) nx.harder = p.harder;
  if (!nx.organisation && b.ex.division) nx.organisation = b.ex.division + '. ' + (b.ex.organisation || '');
  const ch = (p.changes || []).map(c => c.what + ' – ' + c.because);
  nx.explanation = (p.keep && p.keep.length ? 'Behålls: ' + p.keep.join(', ') + '. ' : '') + (ch.length ? 'Ändringar: ' + ch.join(' ') : '');
  if (!p.rules && ch.length) nx.rules = (nx.rules || '') + ' Ändrat: ' + p.changes.map(c => c.what).join('; ') + '.';
  saveFav(nx); b.ex = snapEx(nx); p.status = 'ok'; saveSess(s);
}

/* ---------- Alternativ med samma syfte ---------- */
const __pickHTML11 = pickHTML;
pickHTML = function () {
  if (PICK.src !== 'alt') return __pickHTML11().replace('<div class="mini-seg wide">', '<div class="mini-seg wide">' + (PICK.replace != null ? '<button type="button" data-a="pickSrc" data-v="alt">Samma syfte</button>' : ''));
  const s = curSess(); const b = s.blocks[PICK.replace]; const ex = b.ex; const n = s.players || ST.n;
  let list = BANK.filter(x => x.id !== ex.basedOn && blockFit(x, b.kind) && (x.stage === ex.stage || (catOf(x) === exCat(ex) && b.kind !== 'main')));
  list.sort((a, c) => (FITS(c, n) ? 1 : 0) - (FITS(a, n) ? 1 : 0));
  const ai = PICK.ai || null;
  let h = '<div class="modal-wrap m2" data-a="m2Bg"><div class="modal pick" role="dialog" aria-modal="true" aria-label="Alternativ"><div class="spread"><h2>Alternativ</h2><button type="button" class="btn sm ghost" data-a="m2Close">Stäng</button></div><p class="small muted">Samma syfte som <b>' + esc(ex.name) + '</b>: ' + esc(ex.stage || kindName(b.kind)) + '.</p>';
  h += '<div class="mini-seg wide"><button type="button" data-a="pickSrc" data-v="alt" class="on">Samma syfte</button><button type="button" data-a="pickSrc" data-v="sug">Förslag</button><button type="button" data-a="pickSrc" data-v="all">Hela banken</button></div>';
  if (ai && ai.busy) h += '<div class="card phcard">' + BALL + '<div><b>AI:n väljer …</b></div></div>';
  else if (ai && ai.picks) h += '<div class="ai-pick"><span class="label">AI:ns förslag</span></div>' + ai.picks.map(p => { const x = bankById(p.id); return x ? '<button type="button" class="pick-i" data-a="pickEx" data-id="bank-' + x.id + '">' + thumbSVG(bankToEx(x)) + '<span><b>' + esc(x.name) + '</b><small>' + esc(p.why) + '</small></span></button>' : ''; }).join('');
  else h += '<button type="button" class="btn" data-a="altAi">' + IC_SPARK + 'Låt AI:n föreslå tre alternativ</button>';
  h += '<div class="pick-list">' + (list.length ? list.slice(0, 40).map(x => '<button type="button" class="pick-i" data-a="pickEx" data-id="bank-' + x.id + '">' + thumbSVG(bankToEx(x)) + '<span><b>' + esc(x.name) + '</b><small class="' + (FITS(x, n) ? 'fit' : '') + '">' + x.min + '–' + x.max + ' spelare · ' + esc(catName(catOf(x))) + '</small></span></button>').join('') : '<p class="muted">Inga andra övningar med samma syfte i banken.</p>') + '</div>';
  return h + '</div></div>';
};
async function altAi() {
  const s = curSess(); const b = s.blocks[PICK.replace]; const sample = await useCap('sample'); if (!sample) { toast('AI-funktionen är inte tillgänglig här just nu'); return; }
  const cand = BANK.filter(x => x.id !== b.ex.basedOn && blockFit(x, b.kind)).map(x => x.id + '|' + x.name + '|' + x.stage + '|' + x.type + '|' + x.min + '–' + x.max).join('\n');
  PICK.ai = { busy: true }; renderPick();
  try { const o = await sample.json(HEAD + ideaText() + '\n\nBLOCK: ' + kindName(b.kind) + ', ' + b.min + ' min, ' + (s.players || ST.n) + ' spelare. Nuvarande övning: "' + b.ex.name + '" (' + b.ex.stage + '). Syfte: ' + (b.note || s.focus || b.ex.stage) + '\n\nBANK:\n' + cand + '\n\nUPPDRAG: Välj tre alternativ ur banken med samma syfte men annan form. Svara endast med JSON: {"picks":[{"id":"b01","why":"högst 15 ord"}]}', { cache: false });
    if (PICK) PICK.ai = { picks: (Array.isArray(o.picks) ? o.picks : []).filter(p => p && bankById(String(p.id))).slice(0, 3).map(p => ({ id: String(p.id), why: String(p.why || '').slice(0, 140) })) };
  } catch (e) { if (PICK) PICK.ai = null; toast(aiError(e)); }
  if (PICK) renderPick();
}

/* ---------- Match: lagring ---------- */
const LS_M = workspaceStorageKey('ovningsfabriken.match');
let MX = { teams: {}, matches: {}, forms: {} };
try { const o = JSON.parse(localStorage.getItem(LS_M) || 'null'); if (o) MX = Object.assign(MX, o); } catch (e) { }
function persistMx() { try { localStorage.setItem(LS_M, JSON.stringify(MX)); } catch (e) { } queueCoachSync('matches', MX); window.OF_MOLN?.changedLocally(); }
const MX_DRAFT = {};   /* Ny match är ett utkast tills tränaren sparar den (sparas inte på enheten eller i molnet) */
function saveMx(kind, o, quiet) { if (o && o.draft) { o.updatedAt = Date.now(); MX_DRAFT[o.id] = o; return; } o.updatedAt = Date.now(); MX[kind][o.id] = o; persistMx(); if (db) { clearTimeout(saveMx['t' + o.id]); saveMx['t' + o.id] = setTimeout(() => db.doc('mx' + kind + '/' + o.id).set(clone(o)).catch(() => { }), quiet ? 4000 : 300); } }
async function syncMx() {
  if (!db) return; let changed = false;
  try {
    for (const kind of ['teams', 'matches', 'forms']) {
      const snap = await db.collection('mx' + kind).get();
      snap.docs.forEach(d => { const r = d.data(); if (!r) return; const l = MX[kind][d.id]; if (!l || (r.updatedAt || 0) > (l.updatedAt || 0)) { MX[kind][d.id] = r; changed = true; } });
      for (const id in MX[kind]) if (!snap.docs.some(d => d.id === id)) db.doc('mx' + kind + '/' + id).set(clone(MX[kind][id])).catch(() => { });
    }
    const id = await db.doc('plans/idea').get(); const r = id && id.exists ? id.data() : null;
    if (r && (r.updatedAt || 0) > ((ST.idea || {}).updatedAt || 0)) { ST.idea = r; persist(); changed = true; }
  } catch (e) { }
  if (changed) { persistMx(); render(); if (MOPEN) openMatch(MOPEN, true); }
}
const matchList = () => Object.values(MX.matches).filter(m => m && !m.removed).sort((a, b) => (a.date || '').localeCompare(b.date || ''));
const teamList = () => Object.values(MX.teams).filter(t => t && !t.removed).sort((a, b) => a.name.localeCompare(b.name, 'sv'));
const teamMatches = tid => matchList().filter(m => m.teamId === tid);

/* ---------- Formationer ---------- */
const SFN = { '3v3': 3, '5v5': 4, '7v7': 6, '9v9': 8, '11v11': 10 };
const hasGk = sf => sf !== '3v3';
const FORMS = {
  '3v3': [['Triangel bakåt', 'Triangel bakåt (1 bak, 2 fram)', [1, 2]], ['Triangel framåt', 'Triangel framåt (2 bak, 1 fram)', [2, 1]], ['Linje', 'Linje (3 i bredd)', [3]]],
  '5v5': ['1-2-2', '1-1-2-1|romb', '1-2-1-1', '1-3-1', '1-1-3'],
  '7v7': ['1-2-3-1', '1-3-2-1', '1-3-3', '1-2-1-2-1|romb', '1-3-1-2', '1-2-2-2'],
  '9v9': ['1-3-4-1', '1-3-3-2', '1-4-3-1', '1-3-2-3', '1-4-2-2', '1-3-1-3-1', '1-4-1-2-1'],
  '11v11': [['Fyrbackslinje', ['4-4-2', '4-4-1-1', '4-1-2-1-2|4-4-2 romb', '4-3-3', '4-2-3-1', '4-1-4-1', '4-3-2-1|julgran', '4-5-1', '4-2-2-2', '4-3-1-2']], ['Trebackslinje', ['3-5-2', '3-1-4-2', '3-4-3', '3-4-2-1', '3-4-1-2']], ['Fembackslinje', ['5-3-2', '5-4-1', '5-2-3']], ['Anfallsformer (ytterbackarna högt)', ['2-3-5', '3-2-5', '3-2-2-3']]],
};
function formsOf(sf) {
  const mk = (s, group) => { const [code, ex] = s.split('|'); const nums = code.split('-').map(Number); const rows = sf === '11v11' ? nums : nums.slice(1); return { code, label: code + (ex ? ' (' + ex + ')' : ''), rows, group }; };
  if (sf === '3v3') return FORMS['3v3'].map(([code, label, rows]) => ({ code, label, rows, group: '' }));
  if (sf === '11v11') return FORMS['11v11'].flatMap(([g, l]) => l.map(s => mk(s, g)));
  return (FORMS[sf] || []).map(s => mk(s, ''));
}
function parseForm(txt, sf) {
  const out = SFN[sf]; const nm = (sfOf(sf) || [0, sf])[1];
  const nums = String(txt || '').trim().split(/[\s\-–—.,]+/).filter(Boolean).map(Number);
  if (!nums.length || nums.some(n => !Number.isInteger(n) || n < 1 || n > 6)) return { err: 'Skriv antal spelare per linje med bindestreck, till exempel ' + (sf === '11v11' ? '3-3-1-3' : '1-2-2-1-1') + '.' };
  const sum = nums.reduce((a, b) => a + b, 0);
  if (sum === out) return { rows: nums };
  if (hasGk(sf) && nums[0] === 1 && sum - 1 === out) return { rows: nums.slice(1) };
  const given = hasGk(sf) && nums[0] === 1 && sf !== '11v11' ? sum - 1 : sum;
  return { err: nm + (hasGk(sf) ? ' har ' + out + ' utespelare' : ' spelas utan målvakt med ' + out + ' spelare') + ', du har angett ' + given + '.' };
}
/* positioner: stående plan 68 × 105, motståndarnas mål överst */
function rowsToPos(rows, gk, mode) {
  const pos = []; if (gk) pos.push({ x: 34, y: 5 });
  const r = rows.length; const y0 = mode === 'att' ? 22 : 18, y1 = mode === 'att' ? 82 : 60;
  rows.forEach((k, i) => { const y = r === 1 ? (y0 + y1) / 2 : y0 + (y1 - y0) * i / (r - 1); const m = k >= 5 ? 6 : k === 4 ? 8 : k === 3 ? 13 : 20; for (let j = 0; j < k; j++) pos.push({ x: k === 1 ? 34 : m + (68 - 2 * m) * j / (k - 1), y }); });
  return pos;
}
function mkFormObj(f, sf, mode) { return { code: f.code, label: f.label, rows: f.rows.slice(), custom: f.custom || '', pos: f.pos ? clone(f.pos) : rowsToPos(f.rows, hasGk(sf), mode) }; }
function zoneName(p) { const lane = p.x < 23 ? 'vänster kant' : p.x > 45 ? 'höger kant' : 'centralt'; const d = p.y < 35 ? 'nära deras mål' : p.y < 70 ? 'mittfältet' : 'nära vårt mål'; return lane + ', ' + d; }
const PITCH_P = '<rect x="0" y="0" width="68" height="105" fill="var(--pitch)"/>' + Array.from({ length: 7 }, (_, i) => i % 2 ? '<rect x="0" y="' + i * 15 + '" width="68" height="15" fill="var(--pitch-2)"/>' : '').join('') + '<g fill="none" stroke="var(--pitch-line)" stroke-width=".5"><rect x="1" y="1" width="66" height="103"/><line x1="1" y1="52.5" x2="67" y2="52.5"/><circle cx="34" cy="52.5" r="7"/><rect x="14" y="1" width="40" height="16"/><rect x="25" y="1" width="18" height="5.5"/><rect x="14" y="88" width="40" height="16"/><rect x="25" y="98.5" width="18" height="5.5"/><rect x="30" y="-1" width="8" height="2"/><rect x="30" y="104" width="8" height="2"/></g>';
function fieldSVG(o) {
  const pos = o.pos || []; const col = o.color || 'var(--bib-b)';
  let s = '<svg class="fsvg" viewBox="-1 -2 70 109" data-fkey="' + (o.key || '') + '" role="img" aria-label="' + esc(o.aria || 'Formation') + '">' + PITCH_P;
  if (o.arrow) s += '<text x="64" y="100" font-size="3.4" fill="#fff" opacity=".8" text-anchor="end">' + esc(o.arrow) + '</text>';
  pos.forEach((p, i) => {
    const mk = o.marks && o.marks[i]; const lab = o.labels ? o.labels[i] : String(i + 1); const sel = o.sel === i;
    s += '<g class="fp' + (o.drag ? ' drag' : '') + (sel ? ' sel' : '') + '" data-i="' + i + '"' + (o.slot ? ' data-slot="' + i + '"' : '') + ' transform="translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')">' + (mk ? '<circle r="5.2" fill="none" stroke="#FF3B30" stroke-width="1.1"/>' : '') + (sel ? '<circle r="5.4" fill="none" stroke="#FFE45C" stroke-width="1"/>' : '') + '<circle r="3.4" fill="' + (lab === '' || lab == null ? 'rgba(255,255,255,.25)' : (i === 0 && o.gk ? 'var(--cone)' : col)) + '" stroke="#fff" stroke-width=".6"/><text y="1.3" font-size="' + (String(lab).length > 2 ? 2.6 : 3.4) + '" text-anchor="middle" fill="' + (i === 0 && o.gk ? '#000' : '#fff') + '" font-weight="700">' + esc(lab == null ? '' : lab) + '</text>' + (mk ? '<text y="-6.2" font-size="3" text-anchor="middle" fill="#FF3B30" font-weight="800" stroke="#fff" stroke-width=".4" paint-order="stroke">nr ' + esc(mk) + '</text>' : '') + (o.sub && o.sub[i] ? '<text y="7.6" font-size="2.6" text-anchor="middle" fill="#fff" stroke="rgba(0,0,0,.55)" stroke-width=".5" paint-order="stroke">' + esc(o.sub[i]) + '</text>' : '') + '</g>';
  });
  return s + '</svg>';
}
/* dra prickar */
let FD = null;
const FIELD_H = {};
function svgPt(svg, e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 }; }
document.addEventListener('pointerdown', e => {
  const g = e.target.closest && e.target.closest('svg[data-fkey] g.fp'); if (!g) return; const svg = g.ownerSVGElement; const key = svg.dataset.fkey; if (!FIELD_H[key]) return;
  FD = { g, svg, key, i: +g.dataset.i, moved: false, sx: e.clientX, sy: e.clientY, drag: g.classList.contains('drag') }; try { svg.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault();
});
document.addEventListener('pointermove', e => {
  if (!FD || !FD.drag) return; if (!FD.moved && Math.hypot(e.clientX - FD.sx, e.clientY - FD.sy) < 5) return; FD.moved = true;
  const p = svgPt(FD.svg, e); FD.x = Math.max(3, Math.min(65, p.x)); FD.y = Math.max(3, Math.min(102, p.y)); FD.g.setAttribute('transform', 'translate(' + FD.x.toFixed(1) + ' ' + FD.y.toFixed(1) + ')');
});
document.addEventListener('pointerup', e => { if (!FD) return; const f = FD; FD = null; const h = FIELD_H[f.key]; if (f.moved) h.move && h.move(f.i, f.x, f.y); else h.tap && h.tap(f.i); });
document.addEventListener('pointercancel', () => { FD = null; });

/* ---------- Match: vyer ---------- */
const STYLE_Q = [['upp', 'Uppbyggnad', [['kort', 'Kort uppbyggnad'], ['lang', 'Lång uppbyggnad']]], ['press', 'Press', [['hog', 'Hög press'], ['med', 'Medelpress'], ['lag', 'Låg press']]], ['yta', 'Spelar', [['cen', 'Centralt'], ['kant', 'Via kanterna']]], ['satt', 'Spelsätt', [['kont', 'Kontring'], ['boll', 'Bollinnehav']]], ['ext', 'Övrigt', [['inl', 'Mycket inlägg'], ['fast', 'Farliga på fasta situationer']]]];
const OPP = [
  ['Anfall', [['upp', 'Speluppbyggnad', 'Förhindra speluppbyggnad'], ['kont', 'Kontring', 'Omställning till försvar'], ['avsl', 'Komma till avslut och göra mål', 'Förhindra och rädda avslut']]],
  ['Försvar', [['fupp', 'Förhindra speluppbyggnad', 'Speluppbyggnad'], ['fkont', 'Förhindra kontring', 'Kontring'], ['favsl', 'Förhindra avslut och mål', 'Komma till avslut och göra mål']]],
  ['Omställning', [['af', 'Från anfall till försvar', 'Omställning till anfall'], ['fa', 'Från försvar till anfall', 'Omställning till försvar']]],
  ['Fasta situationer', [['horn', 'Hörnor', 'fast'], ['fris', 'Frisparkar', 'fast'], ['inka', 'Inkast', 'fast']]],
];
const OPP_ALL = OPP.flatMap(([g, l]) => l.map(x => ({ g, k: x[0], label: x[1], our: x[2] })));
const SST = [['str', 'Styrka'], ['weak', 'Svaghet'], ['dang', 'Farlig'], ['unk', 'Vet ej']];
const SP_FOR = { horn: { weak: ['fs1', 'fs3', 'fs2'], str: ['fs4'] }, fris: { weak: ['fs5'], str: ['fs6'] }, inka: { weak: ['fs7'], str: ['fs8'] } };
let MOPEN = null, MSUB = {};
function newMatch() {
  const sf = lagSf() || '7v7'; const fs = formsOf(sf); const f = fs[0];
  const fd = mkFormObj(f, sf, 'def'), fa = mkFormObj(f, sf, 'att'); fd.example = fa.example = true;
  return { id: 'match-' + uid(), teamId: '', oppName: '', date: addDays(todayStr(), 7), time: '', home: 'hemma', surface: 'gräs', sf, fd, fa, same: true, style: {}, items: {}, danger: [], plan: null, planOk: false, week: [], live: null, after: null, createdAt: Date.now() };
}
function prefillFromTeam(m, tid) {
  const prev = teamMatches(tid).filter(x => x.id !== m.id).pop(); if (!prev) return;
  if (prev.sf === m.sf) { m.fd = clone(prev.after && prev.after.formWas ? prev.fd : prev.fd); m.fa = clone(prev.fa); m.same = prev.same; }
  m.style = clone(prev.style || {}); m.items = clone(prev.items || {}); m.danger = clone(prev.danger || []);
  if (prev.after && prev.after.formOk === 'nej' && prev.after.formWas) { const f = formsOf(m.sf).find(x => x.code === prev.after.formWas) || (MX.forms[prev.after.formWas] && MX.forms[prev.after.formWas].sf === m.sf ? MX.forms[prev.after.formWas] : null); if (f) m.fd = mkFormObj(f, m.sf, 'def'); }
}
function matchTabHTML() {
  const list = matchList(); const up = list.filter(m => (m.date || '') >= todayStr() && !m.live?.ended); const past = list.filter(m => (m.date || '') < todayStr() || m.live?.ended).reverse();
  let h = '<div class="of-page-heading"><div><h1>Matcher</h1><p>Förbered truppen, följ matchen och samla dina observationer.</p></div>'
    + '<button type="button" class="btn primary" data-a="newMatch">Ny match</button></div>';
  const card = m => { const t = MX.teams[m.teamId]; const st = m.after && m.after.done ? 'Reflektion klar' : m.live && m.live.ended ? 'Spelad' : m.planOk ? 'Matchplan godkänd' : m.plan ? 'Matchplan finns' : 'Förberedelse'; return '<button type="button" class="sess-card" data-a="openMatch" data-id="' + m.id + '"><span class="sess-date">' + esc(fmtDate(m.date)) + (m.time ? ' ' + esc(m.time) : '') + ' · ' + esc(m.home) + '</span><b>' + esc(m.oppName || (t && t.name) || 'Motståndare') + '</b><span class="small muted">' + esc((sfOf(m.sf) || [0, m.sf])[1]) + ' · ' + esc(m.fd.label) + (m.same ? '' : ' / ' + esc(m.fa.label)) + ' · ' + st + (m.live && m.live.score ? ' · ' + m.live.score[0] + '–' + m.live.score[1] : '') + '</span></button>'; };
  if (up.length) h += '<h3>Kommande</h3><div class="sess-list">' + up.map(card).join('') + '</div>';
  if (past.length) h += '<h3>Spelade</h3><div class="sess-list">' + past.slice(0, 12).map(card).join('') + '</div>';
  const teams = teamList();
  if (teams.length) h += '<details class="card"><summary><b>Lagprofiler (' + teams.length + ')</b></summary><div class="stack" style="gap:8px;padding-top:8px">' + teams.map(t => { const ms = teamMatches(t.id); return '<div class="team-row"><b>' + esc(t.name) + '</b><span class="small muted">' + ms.length + ' match' + (ms.length === 1 ? '' : 'er') + (ms.length ? ' · senast ' + esc(fmtDate(ms[ms.length - 1].date)) : '') + '</span></div>'; }).join('') + '</div></details>';
  if (!list.length) h += '<div class="card empty m-tom"><h3 style="color:var(--ink)">Ingen match än</h3><p>Lägg in nästa match. Motståndaren sparas som lagprofil, så att analysen finns kvar nästa gång ni möts.</p>'
    + '<ol class="m-tom-steg"><li><b>Före</b><span>Trupp, startelva och matchplan</span></li><li><b>Under</b><span>Byten, speltid och noteringar live</span></li><li><b>Efter</b><span>Reflektion och vad ni tränar på</span></li></ol>'
    + '<button type="button" class="btn primary" data-a="newMatch">Lägg in första matchen</button></div>';
  return h;
}
function msec(id, title, body, open) { return '<details class="card msec"' + (open ? ' open' : '') + ' data-sec="' + id + '"><summary><span class="msec-n num">' + title[0] + '</span><b>' + title[1] + '</b>' + (title[2] ? '<span class="msec-s">' + title[2] + '</span>' : '') + '</summary><div class="msec-b">' + body + '</div></details>'; }
function formPicker(m, which) {
  const F = m[which]; const sf = m.sf; const fs = formsOf(sf); const mine = Object.values(MX.forms).filter(f => f && !f.removed && f.sf === sf);
  const groups = {}; fs.forEach(f => (groups[f.group] = groups[f.group] || []).push(f));
  let h = Object.entries(groups).map(([g, l]) => (g ? '<span class="label">' + esc(g) + '</span>' : '') + '<div class="chips">' + l.map(f => '<button type="button" class="chip' + (F.code === f.code && !F.custom ? ' on' : '') + '" data-a="mForm" data-w="' + which + '" data-k="' + esc(f.code) + '">' + esc(f.label) + '</button>').join('') + '</div>').join('');
  if (mine.length) h += '<span class="label">Mina formationer</span><div class="chips">' + mine.map(f => '<button type="button" class="chip' + (F.custom === f.id ? ' on' : '') + '" data-a="mFormMine" data-w="' + which + '" data-k="' + f.id + '">' + esc(f.name) + ' <span class="cnt">' + esc(f.code) + '</span></button>').join('') + '</div>';
  return h;
}
function oppField(m, which) {
  const F = m[which]; const marks = {}; (m.danger || []).forEach(d => { if (d.dot != null && d.w === which) marks[d.dot] = d.nr || '!'; });
  const mk = MSUB.mark && MSUB.mark.w === which;
  return '<div class="ffield' + (mk ? ' marking' : '') + '">' + fieldSVG({ pos: F.pos, key: which, drag: !mk, gk: hasGk(m.sf), marks, aria: 'Motståndarnas formation ' + F.label, arrow: 'deras mål ↑' }) + '</div><div class="row" style="gap:8px;flex-wrap:wrap"><span class="tiny muted grow">' + (mk ? 'Tryck på den prick som är den farliga spelaren.' : 'Dra en prick om de gör något speciellt. Ändringen sparas.') + '</span><button type="button" class="btn sm ghost" data-a="mFormReset" data-w="' + which + '">Återställ</button></div>';
}
function matchHTML(m) {
  const t = MX.teams[m.teamId]; const teams = teamList(); const prev = m.teamId ? teamMatches(m.teamId).filter(x => x.id !== m.id && x.date < (m.date || '9')) : [];
  let h = '<div class="det sess mdet" role="dialog" aria-modal="true" aria-label="Match"><div class="det-bar"><button type="button" class="btn sm ghost back" data-a="closeMatch">‹ Match</button><span class="det-bar-t">' + esc(m.oppName || 'Ny match') + '</span><button type="button" class="btn sm ghost danger" data-a="delMatch" data-id="' + m.id + '">Ta bort</button></div><div class="sess-in">';
  if (m.draft) h += '<div class="card m-draft" role="status"><b>Ny match – inte sparad än</b><p class="small">Fyll i motståndare och datum och tryck på Spara match. Inget sparas förrän du gör det.</p><div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn primary" data-a="matchSave">Spara match</button><button type="button" class="btn ghost" data-a="matchCancel">Avbryt</button></div></div>';
  h += '<button type="button" class="btn primary big live-go" data-a="liveOpen">⏱ Matchdag – startelva, speltid och byten</button>';
  /* 1 matchinfo */
  let b = '<label class="meta-i"><span class="label">Motståndare</span><input type="text" list="team-dl" data-mf="oppName" value="' + esc(m.oppName) + '" placeholder="Lagets namn" autocomplete="off"></label><datalist id="team-dl">' + teams.map(t => '<option value="' + esc(t.name) + '">').join('') + '</datalist>';
  b += '<div class="row wrap-g"><label class="meta-i"><span class="label">Datum</span><input type="date" data-mf="date" value="' + esc(m.date) + '"></label><label class="meta-i"><span class="label">Avspark</span><input type="time" data-mf="time" value="' + esc(m.time || '') + '"></label></div>';
  b += '<div class="row wrap-g"><div class="meta-i"><span class="label">Plats</span><div class="mini-seg">' + ['hemma', 'borta'].map(v => '<button type="button" data-a="mSet" data-k="home" data-v="' + v + '" class="' + (m.home === v ? 'on' : '') + '">' + v[0].toUpperCase() + v.slice(1) + '</button>').join('') + '</div></div><div class="meta-i"><span class="label">Underlag</span><div class="mini-seg">' + ['gräs', 'konstgräs'].map(v => '<button type="button" data-a="mSet" data-k="surface" data-v="' + v + '" class="' + (m.surface === v ? 'on' : '') + '">' + v[0].toUpperCase() + v.slice(1) + '</button>').join('') + '</div></div></div>';
  b += '<span class="label">Spelform</span><div class="chips">' + SPELFORMER.map(s => '<button type="button" class="chip' + (m.sf === s[0] ? ' on' : '') + '" data-a="mSf" data-k="' + s[0] + '">' + s[1] + '</button>').join('') + '</div>';
  if (prev.length) b += '<div class="hist"><span class="label">Tidigare möten</span>' + prev.slice(-3).reverse().map(p => '<div class="hist-i"><b>' + esc(fmtDate(p.date)) + (p.live && p.live.score ? ' · ' + p.live.score[0] + '–' + p.live.score[1] : '') + '</b><span class="small">' + esc(p.fd.label) + (p.after && p.after.formOk === 'nej' && p.after.formWas ? ' (spelade egentligen ' + esc(p.after.formWas) + ')' : '') + '</span>' + (p.after && p.after.text ? '<span class="small muted">"' + esc(p.after.text.slice(0, 160)) + '"</span>' : '') + '</div>').join('') + '<p class="tiny muted">Formation, spelstil och skeden är förifyllda från förra mötet.</p></div>';
  h += msec('info', ['1', 'Matchinfo', t ? 'Lagprofil: ' + esc(t.name) : ''], b, !m.oppName);
  /* 2–3 formation */
  b = '<label class="check"><input type="checkbox" data-mcheck="same"' + (m.same ? ' checked' : '') + '> Samma i anfall och försvar</label>';
  const ws = m.same ? [['fd', 'Formation']] : [['fd', 'Formation i försvar'], ['fa', 'Formation i anfall']];
  b += '<div class="fgrid' + (m.same ? '' : ' two') + '">' + ws.map(([w, l]) => '<div class="fcol"><h4>' + l + ': <span class="accent-t">' + (m[w].example ? 'exempel ' : '') + esc(m[w].label) + '</span></h4>' + oppField(m, w) + '<details class="fpick"' + (MSUB.pick === w ? ' open' : '') + '><summary>Byt formation</summary>' + formPicker(m, w) + '</details></div>').join('') + '</div>';
  const CF = MSUB.cf;
  b += '<div class="cf">' + (CF ? '<div class="card cf-in"><h4>Egen formation (' + esc(sfOf(m.sf)[1]) + ')</h4><div class="mini-seg wide"><button type="button" data-a="cfMode" data-v="text" class="' + (CF.mode === 'text' ? 'on' : '') + '">Skriv in</button><button type="button" data-a="cfMode" data-v="draw" class="' + (CF.mode === 'draw' ? 'on' : '') + '">Rita den</button></div>' +
    (CF.mode === 'text' ? '<input type="text" id="cf-code" value="' + esc(CF.code || '') + '" placeholder="' + (m.sf === '11v11' ? 't.ex. 3-3-1-3' : 't.ex. 1-2-2-1-1') + '" inputmode="numeric">' + (CF.err ? '<p class="err-t">' + esc(CF.err) + '</p>' : '') + (CF.rows ? fieldSVG({ pos: rowsToPos(CF.rows, hasGk(m.sf), 'def'), gk: hasGk(m.sf), aria: 'Förhandsvisning' }) : '') + '<button type="button" class="btn" data-a="cfCheck">Kontrollera</button>'
      : '<p class="tiny muted">Dra ut ' + (SFN[m.sf] + (hasGk(m.sf) ? 1 : 0)) + ' spelare till rätt positioner.</p><div class="ffield">' + fieldSVG({ pos: CF.pos, key: 'cf', drag: true, gk: hasGk(m.sf), aria: 'Rita formation' }) + '</div>') +
    '<input type="text" id="cf-name" maxlength="50" value="' + esc(CF.name || '') + '" placeholder="Namn, t.ex. IFK:s 3-3-1 med låg sexa"><div class="row" style="gap:8px"><button type="button" class="btn primary" data-a="cfSave">Spara i Mina formationer</button><button type="button" class="btn ghost" data-a="cfClose">Avbryt</button></div></div>'
    : '<button type="button" class="btn" data-a="cfOpen">+ Egen formation</button>') + '</div>';
  if (m.fd.example) b = '<p class="small muted">Ingen formation vald än. Bilden visar ett exempel – välj motståndarens formation när du vet den.</p>' + b;
  h += msec('form', ['2', 'Motståndarens formation', m.fd.example ? 'Inte vald' : esc(m.fd.label) + (m.same ? '' : ' / ' + esc(m.fa.label))], b, true);
  /* 4 spelstil */
  b = STYLE_Q.map(([k, l, opts]) => '<div class="sq"><span class="label">' + l + '</span><div class="chips">' + opts.map(([v, t]) => { const on = k === 'ext' ? !!(m.style.ext || []).includes(v) : m.style[k] === v; return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-a="mStyle" data-k="' + k + '" data-v="' + v + '" aria-pressed="' + on + '">' + t + '</button>'; }).join('') + '</div></div>').join('');
  const nSt = Object.keys(m.style).filter(k => k !== 'ext' ? m.style[k] : (m.style.ext || []).length).length;
  h += msec('style', ['3', 'Motståndarens spelstil', nSt ? nSt + ' valda' : ''], b);
  /* 5 skeden */
  b = OPP.map(([g, l]) => '<div class="sk-g"><h4>' + g + '</h4>' + l.map(([k, lab]) => { const it = m.items[k] || {}; return '<div class="sk"><b>' + esc(lab) + '</b><div class="sk-st">' + SST.map(([v, t]) => '<button type="button" class="sst ' + v + ((it.s || 'unk') === v ? ' on' : '') + '" data-a="mItem" data-k="' + k + '" data-v="' + v + '">' + t + '</button>').join('') + '</div><input type="text" data-mitem="' + k + '" value="' + esc(it.c || '') + '" placeholder="Kort kommentar" maxlength="140"></div>'; }).join('') + '</div>').join('');
  b += '<div class="sk-g"><h4>Farliga spelare</h4><p class="tiny muted">Nummer, position och kommentar. Inga namn.</p>' + (m.danger || []).map((d, i) => '<div class="dg"><input type="text" inputmode="numeric" data-dg="nr" data-i="' + i + '" value="' + esc(d.nr || '') + '" placeholder="Nr" maxlength="3" class="dg-nr"><input type="text" data-dg="pos" data-i="' + i + '" value="' + esc(d.pos || '') + '" placeholder="Position" maxlength="40"><input type="text" data-dg="note" data-i="' + i + '" value="' + esc(d.note || '') + '" placeholder="Kommentar" maxlength="140" class="dg-note"><button type="button" class="btn sm' + (d.dot != null ? '' : ' primary') + '" data-a="dgMark" data-i="' + i + '">' + (d.dot != null ? 'Prick ' + (d.dot + 1) : 'Markera på planen') + '</button><button type="button" class="icon-b" data-a="dgDel" data-i="' + i + '" aria-label="Ta bort">✕</button></div>').join('') + '<button type="button" class="btn" data-a="dgAdd">+ Farlig spelare</button></div>';
  const cnt = OPP_ALL.filter(x => m.items[x.k] && m.items[x.k].s && m.items[x.k].s !== 'unk').length;
  h += msec('items', ['4', 'Styrkor och svagheter per skede', cnt + ' av ' + OPP_ALL.length + ' bedömda'], b);
  /* 6 matchplan */
  b = planHTML(m);
  h += msec('plan', ['5', 'Vill du ha en matchplan?', m.planOk ? 'Godkänd' : m.plan ? 'Utkast' : ''], b, !!m.plan && !m.planOk);
  /* 7 träningsveckan */
  b = weekHTML(m);
  h += msec('week', ['6', 'Träningsveckan', (m.week || []).length ? m.week.length + ' pass' : ''], b);
  /* 8 efter matchen */
  b = afterHTML(m);
  h += msec('after', ['7', 'Utvärdera motståndaren', m.after && m.after.done ? 'Klar' : ''], b, m.live && m.live.ended && !(m.after && m.after.done));
  h += '</div></div>';
  return h;
}
function openMatch(id, keep) {
  const m = MX.matches[id] || MX_DRAFT[id]; if (!m) return; const was = !!MOPEN; MOPEN = id;
  const root = $('#match-root'); const sc = keep && root.firstChild ? root.firstChild.scrollTop : 0;
  const open = keep ? [...root.querySelectorAll('details.msec[open]')].map(d => d.dataset.sec) : null;
  root.innerHTML = matchHTML(m); document.body.style.overflow = 'hidden';
  if (open) root.querySelectorAll('details.msec').forEach(d => { d.open = open.includes(d.dataset.sec); });
  if (sc) root.firstChild.scrollTop = sc;
  if (!was) { try { history.pushState({ match: id }, ''); } catch (e) { } }
}
function closeMatch(fromPop) { if (!MOPEN) return; if (MX_DRAFT[MOPEN]) { delete MX_DRAFT[MOPEN]; toast('Matchen sparades inte'); } MOPEN = null; MSUB = {}; $('#match-root').innerHTML = ''; if (!DET && !SOPEN) document.body.style.overflow = ''; if (!fromPop) { try { if (history.state && history.state.match) history.back(); } catch (e) { } } render(); }
window.addEventListener('popstate', e => { if (MOPEN && !SOPEN && !DET && !LIVE && !(e.state && e.state.match === MOPEN)) closeMatch(true); });
const curM = () => MOPEN && (MX.matches[MOPEN] || MX_DRAFT[MOPEN]);
const reM = () => { const m = curM(); if (m) { saveMx('matches', m); openMatch(m.id, true); } };
FIELD_H.fd = { move: (i, x, y) => { const m = curM(); m.fd.pos[i] = { x, y }; if (m.same) m.fa.pos = clone(m.fd.pos); saveMx('matches', m); }, tap: i => { const m = curM(); if (MSUB.mark && MSUB.mark.w === 'fd') { m.danger[MSUB.mark.i].dot = i; m.danger[MSUB.mark.i].w = 'fd'; MSUB.mark = null; reM(); } } };
FIELD_H.fa = { move: (i, x, y) => { const m = curM(); m.fa.pos[i] = { x, y }; saveMx('matches', m); }, tap: i => { const m = curM(); if (MSUB.mark && MSUB.mark.w === 'fa') { m.danger[MSUB.mark.i].dot = i; m.danger[MSUB.mark.i].w = 'fa'; MSUB.mark = null; reM(); } } };
FIELD_H.cf = { move: (i, x, y) => { MSUB.cf.pos[i] = { x, y }; } };
document.addEventListener('input', e => {
  const m = curM(); if (!m) return; const d = e.target.dataset || {};
  if (d.mf) { m[d.mf] = e.target.value; if (d.mf === 'oppName') { const t = teamList().find(x => x.name.toLowerCase() === e.target.value.trim().toLowerCase()); if (t && t.id !== m.teamId) { m.teamId = t.id; prefillFromTeam(m, t.id); saveMx('matches', m); openMatch(m.id, true); toast('Lagprofilen för ' + t.name + ' är hämtad'); return; } } const bt = $('.mdet .det-bar-t'); if (bt) bt.textContent = m.oppName || 'Ny match'; saveMx('matches', m, true); }
  else if (d.mitem) { m.items[d.mitem] = Object.assign(m.items[d.mitem] || {}, { c: e.target.value }); saveMx('matches', m, true); }
  else if (d.dg) { m.danger[+d.i][d.dg] = e.target.value; saveMx('matches', m, true); }
  else if (e.target.id === 'cf-code' && MSUB.cf) { MSUB.cf.code = e.target.value; }
  else if (e.target.id === 'cf-name' && MSUB.cf) { MSUB.cf.name = e.target.value; }
  else if (d.af) { m.after = m.after || {}; if (d.af === 'item') { m.after.items = m.after.items || {}; m.after.items[d.k] = Object.assign(m.after.items[d.k] || {}, { text: e.target.value }); } else m.after[d.af] = e.target.value; saveMx('matches', m, true); }
  else if (d.plan) { const k = d.plan; const v = e.target.value; if (k === 'formation' || k === 'formationWhy') m.plan[k] = v; else m.plan[k] = v.split('\n').map(x => x.trim()).filter(Boolean); m.planOk = false; saveMx('matches', m, true); }
});
document.addEventListener('change', e => {
  const m = curM(); if (!m) return; const d = e.target.dataset || {};
  if (d.mcheck === 'same') { m.same = e.target.checked; if (m.same) m.fa = clone(m.fd); reM(); }
  if (d.mf === 'oppName') ensureTeam(m);
});
function ensureTeam(m) {
  const nm = (m.oppName || '').trim(); if (!nm) return;
  let t = teamList().find(x => x.name.toLowerCase() === nm.toLowerCase());
  if (!t) { t = { id: 'team-' + uid(), name: nm, createdAt: Date.now() }; saveMx('teams', t); }
  if (m.teamId !== t.id) { m.teamId = t.id; saveMx('matches', m); }
}

/* ---------- Matchplan ---------- */
let PLANBUSY = false;
const PLAN_K = [['beat', 'a) Så slår vi dem'], ['protect', 'b) Så skyddar vi oss'], ['warnings', 'c) Varningar att tänka på'], ['planB', 'd) Plan B']];
function planHTML(m) {
  if (NO_AI) return '';
  const P = m.plan;
  let h = '<p class="small muted">Tryck på knappen så skriver AI:n en matchplan. Den får allt ovan: båda formationerna med var spelarna står, spelstil, skeden, farliga spelare, tidigare möten och lagets spelidé.' + (isUnder13(m.sf) ? ' För lag under 13 år ligger fokus på det egna spelet och utvecklingen.' : '') + '</p>';
  h += '<button type="button" class="btn primary" data-a="mkPlan"' + (PLANBUSY ? ' disabled' : '') + '>' + (PLANBUSY ? BALL.replace('ball-spin', 'ball-spin sm') + ' AI:n skriver matchplanen …' : IC_SPARK + (P ? 'Skapa en ny matchplan' : 'Ja, skapa matchplan')) + '</button>';
  if (!P) return h;
  if ((P.assumptions || []).length) h += '<div class="warn-box"><b>Antaganden</b> (många skeden är "Vet ej"):<ul class="cp">' + P.assumptions.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>';
  h += PLAN_K.map(([k, l]) => '<label class="plan-k"><span class="label">' + l + '</span><textarea data-plan="' + k + '" rows="' + Math.max(2, (P[k] || []).length + 1) + '">' + esc((P[k] || []).join('\n')) + '</textarea></label>').join('');
  h += '<label class="plan-k"><span class="label">e) Rekommenderad egen formation</span><input type="text" data-plan="formation" value="' + esc(P.formation || '') + '"><textarea data-plan="formationWhy" rows="2">' + esc(P.formationWhy || '') + '</textarea></label>';
  if ((P.conflicts || []).length) h += '<div class="warn-box"><b>Mot er spelidé:</b><ul class="cp">' + P.conflicts.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>';
  if ((P.setPieces || []).length) h += '<div class="sp-l"><span class="label">Fasta situationer</span>' + P.setPieces.map(x => { const b = bankById(x.id); return b ? '<button type="button" class="link-b" data-a="open" data-id="bank-' + b.id + '">' + esc(b.name) + '</button> <span class="small">– ' + esc(x.why) + '</span><br>' : ''; }).join('') + '</div>';
  h += '<div class="row" style="gap:8px"><button type="button" class="btn' + (m.planOk ? '' : ' primary') + '" data-a="planOk">' + (m.planOk ? '✓ Godkänd' : 'Godkänn matchplanen') + '</button><button type="button" class="btn ghost" data-a="planCopy">Kopiera</button></div>';
  return h;
}
function oppSummary(m) {
  const fdesc = F => F.label + ' (' + F.rows.join('-') + ')' + '. Positioner (x 0–68 vänster→höger sett från vårt mål, y 0 = deras mål, 105 = vårt mål): ' + F.pos.map((p, i) => (i + 1) + ':' + Math.round(p.x) + ',' + Math.round(p.y)).join(' ');
  const base = mkFormObj(formsOf(m.sf).find(f => f.code === m.fd.code) || m.fd, m.sf, 'def');
  const moved = m.fd.pos.map((p, i) => base.pos[i] && Math.hypot(p.x - base.pos[i].x, p.y - base.pos[i].y) > 6 ? 'spelare ' + (i + 1) + ' står annorlunda: ' + zoneName(p) : '').filter(Boolean);
  const st = STYLE_Q.map(([k, l, opts]) => k === 'ext' ? (m.style.ext || []).map(v => opts.find(o => o[0] === v)[1]).join(', ') : (opts.find(o => o[0] === m.style[k]) || [0, ''])[1]).filter(Boolean);
  const items = OPP_ALL.map(x => { const it = m.items[x.k] || {}; return x.g + ' – ' + x.label + ': ' + (SST.find(s => s[0] === (it.s || 'unk'))[1]) + (it.c ? ' (' + it.c + ')' : ''); });
  const dang = (m.danger || []).map(d => 'Nr ' + (d.nr || '?') + ', ' + (d.pos || '') + (d.dot != null ? ' (prick ' + (d.dot + 1) + ', ' + zoneName(m[d.w || 'fd'].pos[d.dot] || { x: 34, y: 50 }) + ')' : '') + ': ' + (d.note || ''));
  const prev = teamMatches(m.teamId).filter(x => x.id !== m.id && x.after && x.after.done).slice(-2).map(x => 'Möte ' + x.date + (x.live && x.live.score ? ' (' + x.live.score.join('–') + ')' : '') + ': ' + afterText(x));
  return 'MATCH: ' + (m.home) + ' mot ' + (m.oppName || 'motståndaren') + ', ' + m.date + ', ' + m.surface + ', ' + (sfOf(m.sf) || [0, m.sf])[1] + ' (' + (sfOf(m.sf) || [0, 0, ST.age])[2] + ').\nFORMATION I FÖRSVAR: ' + fdesc(m.fd) + (moved.length ? '\nAvvikelser: ' + moved.join('; ') : '') + '\nFORMATION I ANFALL: ' + (m.same ? 'samma' : fdesc(m.fa)) + '\nSPELSTIL: ' + (st.join(', ') || 'okänd') + '\nSKEDEN:\n' + items.join('\n') + (dang.length ? '\nFARLIGA SPELARE:\n' + dang.join('\n') : '') + (prev.length ? '\nTIDIGARE MÖTEN:\n' + prev.join('\n') : '');
}
async function mkPlan(m) {
  const sample = await useCap('sample'); if (!sample) { toast('Matchplanen kräver AI-funktionen, som inte är tillgänglig här just nu'); return; }
  const unk = OPP_ALL.filter(x => !m.items[x.k] || !m.items[x.k].s || m.items[x.k].s === 'unk').length;
  const our = formsOf(m.sf).map(f => f.code).join(', ');
  const sp = BANK.filter(b => catOf(b) === 'fast').map(b => b.id + '|' + b.name).join('\n');
  const young = isUnder13(m.sf);
  const prompt = HEAD + MODEL_REF + ideaText() + '\n\n' + oppSummary(m) + '\n\nUPPDRAG: Skriv en matchplan för vårt lag.' + (young ? ' Laget är under 13 år: fokusera på vårt eget spel och spelarnas utveckling, låt motståndaren bara påverka små saker (till exempel var vi vill spela), och lås inte barnen i taktik mot motståndaren.' : ' Koppla gärna till deras formation och var spelarna står (till exempel "deras 3-5-2 lämnar yta bakom vingbackarna").') + (unk >= 5 ? ' ' + unk + ' skeden är markerade "Vet ej": skriv tydligt vilka antaganden du gör.' : '') +
    ' ' + sharp(ST.n, m.sf) + ' Varje punkt i a–d ska nämna en konkret yta, ett spelarnummer eller en del av deras formation och exakt vad vi gör (vem, var, när). Skriv inte allmänna råd som "var aggressiva" eller "kommunicera" utan att säga hur. Rita också 2–4 pilar: koordinatsystemet är 68 brett och 105 långt, deras mål vid y=0 och vårt vid y=105, x=0 är vänster sett från vårt mål. "beat"-pilar visar hur vi tar oss förbi dem (till exempel en löpning eller passning in i den yta deras formation lämnar), "protect"-pilar visar ett hot från dem som vi stänger. Egen formation väljs bland: ' + our + '. Om lagets spelidé finns, följ den och skriv i "conflicts" om något i planen går emot en princip. Välj också 0–2 fasta situationer ur listan som passar mot dem.\n\nFASTA SITUATIONER I BANKEN:\n' + sp +
    '\n\nSvara endast med JSON: {"beat":["3–4 punkter, högst 22 ord var"],"protect":["3–4 punkter"],"warnings":["2–3 risker med vår plan"],"planB":["2–3 punkter: om de byter formation eller spelstil"],"formation":"t.ex. 1-2-3-1","formationWhy":"högst 35 ord","assumptions":["bara om många är Vet ej"],"conflicts":[],"setPieces":[{"id":"fs1","why":"högst 15 ord"}],"arrows":[{"type":"beat","from":[20,60],"to":[10,15],"label":"a1"},{"type":"protect","from":[34,40],"to":[34,80],"label":"b1"}]}';
  PLANBUSY = true; openMatch(m.id, true);
  try {
    const o = await sample.json(prompt, { cache: false });
    const sa = (a, n) => (Array.isArray(a) ? a : []).map(x => String(x).slice(0, 260)).filter(Boolean).slice(0, n || 5);
    m.plan = { beat: sa(o.beat), protect: sa(o.protect), warnings: sa(o.warnings, 4), planB: sa(o.planB, 4), formation: String(o.formation || '').slice(0, 40), formationWhy: String(o.formationWhy || '').slice(0, 300), assumptions: sa(o.assumptions, 5), conflicts: sa(o.conflicts, 4), arrows: cleanArrows(o.arrows), setPieces: (Array.isArray(o.setPieces) ? o.setPieces : []).filter(x => x && bankById(String(x.id))).slice(0, 2).map(x => ({ id: String(x.id), why: String(x.why || '').slice(0, 140) })), at: Date.now() };
    if (!m.plan.beat.length && !m.plan.protect.length) throw { code: 'invalid_json' };
    m.planOk = false; toast('Matchplanen är klar – läs, ändra och godkänn');
  } catch (e) { toast(aiError(e)); }
  PLANBUSY = false; saveMx('matches', m); if (MOPEN === m.id) openMatch(m.id, true);
}
const planText = m => !m.plan ? '' : 'Matchplan mot ' + (m.oppName || '') + ' ' + m.date + '\n' + PLAN_K.map(([k, l]) => l + ':\n' + (m.plan[k] || []).map(x => '• ' + x).join('\n')).join('\n\n') + '\n\ne) Formation: ' + m.plan.formation + ' – ' + m.plan.formationWhy;

/* ---------- Träningsveckan ---------- */
function trainDates(m) {
  const td = ST.trainDays && ST.trainDays.length ? ST.trainDays : [2, 4]; const out = [];
  for (let d = todayStr(); d < m.date && out.length < 6; d = addDays(d, 1)) if (td.includes(dowOf(d))) out.push(d);
  return out;
}
function weekHTML(m) {
  const td = ST.trainDays && ST.trainDays.length ? ST.trainDays : [2, 4]; const dates = trainDates(m);
  let h = '<span class="label">Träningsdagar</span><div class="chips">' + [1, 2, 3, 4, 5, 6, 7].map(d => '<button type="button" class="chip' + (td.includes(d) ? ' on' : '') + '" data-a="trainDay" data-v="' + d + '">' + DOW[d] + '</button>').join('') + '</div>';
  h += '<p class="small">' + (dates.length ? dates.length + ' träning' + (dates.length === 1 ? '' : 'ar') + ' fram till matchen: ' + dates.map(d => esc(fmtDate(d)) + ' (MD-' + days(d, m.date) + ')').join(', ') : 'Inga träningar fram till matchdatumet med de valda dagarna.') + '</p>';
  h += '<p class="tiny muted">Första passet: utnyttja deras svagheter. Mellanpassen: försvara oss mot deras styrkor. Sista passet: lätt och tydligt, smålagsspel med matchplanens regler och fasta situationer.' + (dates.length === 2 ? ' Med två träningar slås fokusområdena ihop.' : '') + '</p>';
  h += '<button type="button" class="btn primary" data-a="mkWeek"' + (dates.length ? '' : ' disabled') + '>' + ((m.week || []).length ? 'Skapa träningsveckan igen' : 'Skapa träningsveckan') + '</button>';
  const ss = (m.week || []).map(id => SESS[id]).filter(s => s && !s.removed);
  if (ss.length) h += '<div class="sess-list wk-l">' + ss.map(s => '<button type="button" class="sess-card sm" data-a="openSessM" data-id="' + s.id + '"><span class="sess-date">' + esc(fmtDate(s.date)) + ' <span class="md">' + esc(mdTag(s)) + '</span></span><b>' + esc(s.name) + '</b><span class="small muted">' + s.blocks.length + ' block · ' + sessTotal(s) + ' min · intensitet ' + esc(s.int || '–') + '</span></button>').join('') + '</div>';
  return h;
}
function focusOf(m) {
  const weak = [], prot = [];
  OPP_ALL.forEach(x => { const s = (m.items[x.k] || {}).s; if (s === 'weak') weak.push(x); else if (s === 'str' || s === 'dang') prot.push(Object.assign({ dang: s === 'dang' }, x)); });
  prot.sort((a, b) => b.dang - a.dang);
  return { weak, prot };
}
function pickStage(stage, kind, n, used) {
  let c = BANK.filter(b => b.stage === stage && blockFit(b, kind) && !used.includes(b.id) && catOf(b) !== 'fast');
  const f = c.filter(b => FITS(b, n)); if (f.length) c = f;
  const lv = { C: 0, B: 1, A: 2 }; c.sort((a, b) => lv[b.level] - lv[a.level] + (Math.random() - .5));
  if (!c.length && used.length) { const all = BANK.filter(b => b.stage === stage && blockFit(b, kind) && catOf(b) !== 'fast'); const lu = used.lastIndexOf.bind(used); all.sort((a, b) => lu(a.id) - lu(b.id)); return all[0] || null; }
  return c[0] || null;
}
function weekSession(m, date, part, foci, n, dur, wused) {
  const s = newSess(); s.date = date; s.players = n; s.matchId = m.id; const md = days(date, m.date);
  s.name = (part === 'last' ? 'Matchförberedelse' : part === 'first' ? 'Utnyttja svagheter' : part === 'merged' ? 'Utnyttja och skydda' : 'Skydda oss') + ' – ' + (m.oppName || 'match') + ' (MD-' + md + ')';
  s.int = part === 'last' ? 'låg' : mdAdvice(md); s.dur = dur; const used = wused || [];
  const fnote = (stage, isDef) => { const F = isDef ? (m.same ? m.fd : m.fa) : m.fd; return 'Låt motståndarlaget (blå) ställa upp som deras ' + F.label + (isDef ? ' i anfall' : ' i försvar') + '.'; };
  const isDefStage = st => ['Förhindra speluppbyggnad', 'Förhindra och rädda avslut', 'Omställning till försvar', 'Återerövring'].includes(st);
  if (part !== 'last') { const kk = bankById('kk1'); if (kk) { const b = mkBlock(bankToEx(kk), 'warm', 15); b.note = 'Knäkontroll 2–3 gånger i veckan minskar skaderisken.'; s.blocks.push(b); used.push('kk1'); } }
  else { const w = pickBy(b => blockFit(b, 'warm') && /Rondo/.test(b.type), n, used); if (w) { s.blocks.push(Object.assign(mkBlock(bankToEx(w), 'warm', 10), { note: 'Kort och lätt uppvärmning med boll.' })); used.push(w.id); } }
  const pickNew = (f, pref) => pickBy(b => f(b) && !used.includes(b.id), n, [], pref) || pickBy(f, n, [], pref);
  const mains = [];
  foci.forEach(f => {
    if (f.our === 'fast') { const ids = (SP_FOR[f.k] || {})[f.why === 'weak' ? 'weak' : 'str'] || []; const b = ids.map(bankById).find(x => x && !used.includes(x.id)) || (part === 'last' ? bankById(ids[0]) : null); if (b) { used.push(b.id); mains.push({ b, why: 'Valt eftersom motståndaren är ' + (f.why === 'weak' ? 'svag' : f.dang ? 'farlig' : 'stark') + ' på ' + f.label.toLowerCase() + '.', fast: true }); } return; }
    const b = pickStage(f.our, 'main', n, used); if (b) { used.push(b.id); mains.push({ b, why: 'Valt eftersom motståndaren är ' + (f.why === 'weak' ? 'svag' : f.dang ? 'farlig' : 'stark') + ' i ' + f.label.toLowerCase() + '. ' + (b.cat === 'fast' ? '' : fnote(f.our, isDefStage(f.our))) }); }
  });
  const left = dur - s.blocks.reduce((t, b) => t + b.min, 0) - (part === 'last' ? 10 : 20);
  const nm = mains.filter(x => !x.fast).slice(0, part === 'last' ? 0 : 2); const fast = mains.filter(x => x.fast).slice(0, part === 'last' ? 2 : 1);
  if (nm.length === 1 && left - (fast.length ? 10 : 0) >= 35) { const b2 = pickStage(nm[0].b.stage, 'main', n, used); if (b2) { used.push(b2.id); nm.push({ b: b2, why: 'Steg 2, mer matchlikt: ' + nm[0].why }); } }
  nm.forEach(x => { const b = mkBlock(bankToEx(x.b), 'main', Math.max(10, Math.round((left - (fast.length ? 10 * fast.length : 0)) / Math.max(1, nm.length) / 5) * 5)); b.note = x.why; s.blocks.push(b); });
  fast.forEach(x => { const b = mkBlock(bankToEx(x.b), 'main', 10); b.note = x.why; s.blocks.push(b); });
  if (part === 'last' && !fast.length && m.plan && (m.plan.setPieces || []).length) { const b = bankById(m.plan.setPieces[0].id); if (b) s.blocks.push(Object.assign(mkBlock(bankToEx(b), 'main', 10), { note: 'Från matchplanen: ' + m.plan.setPieces[0].why })); }
  const st0 = nm[0] ? nm[0].b.stage : null;
  const g = pickNew(b => blockFit(b, 'game') && /Smålagsspel|Matchlikt/.test(b.type) && catOf(b) !== 'fast', st0 ? b => b.stage === st0 : null); if (g) used.push(g.id);
  if (g) { const b = mkBlock(bankToEx(g), 'game', part === 'last' ? 20 : 20); b.note = part === 'last' ? 'Spela med matchplanens regler' + (m.plan && m.plan.beat && m.plan.beat[0] ? ': ' + m.plan.beat[0] : '.') + ' Lugnt tempo, tydliga roller.' : 'Spel där veckans fokus uppstår. ' + (st0 ? fnote(st0, isDefStage(st0)) : ''); s.blocks.push(b); }
  const tot = sessTotal(s); if (part === 'last') { const gb = s.blocks.find(b => b.kind === 'game'); if (gb) gb.min = 25; } else if (tot !== dur && s.blocks.length) { const mb = part === 'last' ? (s.blocks.find(b => b.kind === 'game') || s.blocks[s.blocks.length - 1]) : (s.blocks.find(b => b.kind === 'main' && catOf(bankById(b.ex.basedOn) || {}) !== 'fast') || s.blocks[s.blocks.length - 1]); mb.min = Math.max(10, mb.min + Math.round((dur - tot) / 5) * 5); }
  s.focus = foci.length ? foci.map(f => (f.why === 'weak' ? 'utnyttja ' : 'skydda mot ') + f.label.toLowerCase()).join(', ') : 'Vårt eget spel';
  s.coach = m.plan && m.plan.beat && part !== 'mid' ? m.plan.beat[0] : m.plan && m.plan.protect ? m.plan.protect[0] : '';
  return s;
}
function mkWeek(m) {
  ensureTeam(m); const dates = trainDates(m); if (!dates.length) return;
  (m.week || []).forEach(id => { if (SESS[id] && !(SESS[id].refl && SESS[id].refl.done)) { SESS[id] = { id, removed: true, updatedAt: Date.now() }; if (db) db.doc('sessions/' + id).set(SESS[id]).catch(() => { }); } });
  const { weak, prot } = focusOf(m); const W = weak.map(x => Object.assign({ why: 'weak' }, x)), P = prot.map(x => Object.assign({ why: 'str' }, x));
  const n = ST.n; const dur = ST.passDur || 75; const out = [];
  const young = isUnder13(m.sf);
  const N = dates.length; const wused = [];
  dates.forEach((d, i) => {
    let part, foci;
    if (i === N - 1 && N > 1) { part = 'last'; foci = W.concat(P).filter(x => x.our === 'fast').slice(0, 2); }
    else if (N <= 2) { part = 'merged'; foci = W.slice(0, 1).concat(P.slice(0, 1)).concat(W.filter(x => x.our === 'fast').slice(0, 1)); }
    else if (i === 0) { part = 'first'; foci = W.slice(0, 2); }
    else { part = 'mid'; foci = P.slice((i - 1) * 2, (i - 1) * 2 + 2); if (!foci.length) foci = P.slice(0, 2); }
    if (young && part !== 'last') foci = foci.slice(0, 1);
    if (!foci.length && part !== 'last') foci = [{ our: 'Speluppbyggnad', label: 'vårt eget spel', why: 'weak', k: 'own' }];
    const s = weekSession(m, d, part, foci, n, part === 'last' ? Math.min(60, dur) : dur, wused);
    saveSess(s); out.push(s.id);
  });
  m.week = out; saveMx('matches', m); renderNav(); openMatch(m.id, true); toast(out.length + ' pass är skapade under Pass');
}

/* ---------- Efter matchen ---------- */
function afterAreas(m) { const a = ['Matchplanen i stort']; (m.week || []).map(id => SESS[id]).filter(Boolean).forEach(s => (s.focus || '').split(', ').forEach(f => { if (f && !a.includes(f) && f !== 'Vårt eget spel') a.push(f[0].toUpperCase() + f.slice(1)); })); return a.slice(0, 6); }
function afterText(m) { const A = m.after || {}; return [A.q1 && 'Planen mot svagheterna: ' + A.q1, A.q2 && 'Deras farliga skeden: ' + A.q2, A.formOk === 'nej' ? 'De spelade ' + (A.formWas || 'annan formation') + ' i stället för ' + m.fd.label : A.formOk === 'ja' ? 'Formationen stämde' : '', A.text].filter(Boolean).join('. ').slice(0, 600); }
function afterHTML(m) {
  const A = m.after || {}; const I = A.items || {};
  let h = '<p class="small muted">Svaren sparas på lagprofilen och används automatiskt nästa gång ni möter dem.</p>';
  if (m.live && (m.live.notes || []).length) h += '<details class="card"><summary><b>Anteckningar från matchen (' + m.live.notes.length + ')</b></summary><ul class="cp small">' + m.live.notes.map(n => '<li><b>' + n.min + "'</b> " + esc(n.txt) + '</li>').join('') + '</ul></details>';
  h += afterAreas(m).map(a => { const it = I[a] || {}; return '<div class="af-i"><b>' + esc(a) + '</b>' + rateHTML('afRate', it.r, ' data-k="' + esc(a) + '"') + '<input type="text" data-af="item" data-k="' + esc(a) + '" value="' + esc(it.text || '') + '" placeholder="Kort kommentar" maxlength="200"></div>'; }).join('');
  h += '<label class="plan-k"><span class="label">Fungerade planen mot deras svagheter?</span><div class="rw-txt"><textarea id="af-q1" data-af="q1" rows="2">' + esc(A.q1 || '') + '</textarea>' + micHTML('#af-q1') + '</div></label>';
  h += '<label class="plan-k"><span class="label">Stoppade vi deras farliga skeden?</span><div class="rw-txt"><textarea id="af-q2" data-af="q2" rows="2">' + esc(A.q2 || '') + '</textarea>' + micHTML('#af-q2') + '</div></label>';
  h += '<div class="plan-k"><span class="label">Spelade de i den formation vi trodde (' + esc(m.fd.label) + ')?</span><div class="mini-seg">' + ['ja', 'nej'].map(v => '<button type="button" data-a="afForm" data-v="' + v + '" class="' + (A.formOk === v ? 'on' : '') + '">' + v[0].toUpperCase() + v.slice(1) + '</button>').join('') + '</div>' + (A.formOk === 'nej' ? '<select data-afsel="formWas"><option value="">Vilken spelade de?</option>' + formsOf(m.sf).map(f => '<option value="' + esc(f.code) + '"' + (A.formWas === f.code ? ' selected' : '') + '>' + esc(f.label) + '</option>').join('') + '</select>' : '') + '</div>';
  h += '<label class="plan-k"><span class="label">Övrigt</span><div class="rw-txt"><textarea id="af-t" data-af="text" rows="2">' + esc(A.text || '') + '</textarea>' + micHTML('#af-t') + '</div></label>' + DICT_TIP;
  h += '<button type="button" class="btn primary" data-a="afDone">' + (A.done ? '✓ Sparat på lagprofilen' : 'Spara på lagprofilen') + '</button>';
  return h;
}
document.addEventListener('change', e => { const m = curM(); if (m && e.target.dataset && e.target.dataset.afsel) { m.after = m.after || {}; m.after[e.target.dataset.afsel] = e.target.value; saveMx('matches', m); } });

/* ---------- Matchdagen (live) ---------- */
let LIVE = null, LIVET = 0, LIVELOCK = null;
const PERIODS = { '3v3': [4, 3], '5v5': [3, 15], '7v7': [3, 20], '9v9': [3, 25], '11v11': [2, 45] };
const QN = ['Bra press', 'Tappade kontringen', 'Farlig hörna', 'Bra uppbyggnad', 'Bra omställning', 'Tappade boll centralt', 'Farligt inlägg', 'Bra fast situation'];
function liveInit(m) {
  if (m.live) return m.live;
  const f = formsOf(m.sf).find(x => m.plan && x.code === (m.plan.formation || '').replace(/\s*\(.*$/, '')) || formsOf(m.sf)[0];
  const P = PERIODS[m.sf] || [2, 30]; const n = SFN[m.sf] + (hasGk(m.sf) ? 1 : 0);
  m.live = { form: { code: f.code, label: f.label, rows: f.rows }, pos: rowsToPos(f.rows, hasGk(m.sf), 'def').map(p => ({ x: p.x, y: 105 - p.y })), squad: Array.from({ length: Math.min(n + 4, 16) }, (_, i) => i + 1), slots: Array(n).fill(null), periods: P[0], perMin: P[1], period: 1, clock: 0, running: false, played: {}, notes: [], subs: [], score: [0, 0], subEvery: m.sf === '11v11' ? 0 : 8, ended: false, lastSub: {} };
  return m.live;
}
function liveSugg(m) {
  const L = m.live; const on = L.slots.filter(x => x != null); const bench = L.squad.filter(x => !on.includes(x)); if (!bench.length || !on.length || !L.clock) return null;
  const elapsed = L.clock; const share = on.length / L.squad.length; const exp = elapsed * share;
  const gkNum = hasGk(m.sf) ? L.slots[0] : null;
  const outC = on.filter(x => x !== gkNum).map(x => ({ x, p: L.played[x] || 0 })).sort((a, b) => b.p - a.p)[0];
  const inC = bench.map(x => ({ x, p: L.played[x] || 0 })).sort((a, b) => a.p - b.p)[0];
  if (!outC || !inC) return null;
  const every = (L.subEvery || 0) * 60; const since = elapsed - (L.lastSub[outC.x] || 0);
  const unfair = outC.p - inC.p > Math.max(5 * 60, every * 0.9) && outC.p > exp;
  if (!unfair && !(every && since >= every && outC.p > exp)) return null;
  return { out: outC.x, in: inC.x, outMin: Math.floor(outC.p / 60), inMin: Math.floor(inC.p / 60) };
}
function liveHTML(m) {
  const L = m.live; const tot = L.periods * L.perMin * 60; const on = L.slots.filter(x => x != null); const bench = L.squad.filter(x => !on.includes(x));
  const sg = liveSugg(m); const fair = Math.round(tot * on.length / Math.max(1, L.squad.length) / 60);
  let h = '<div class="run live' + (L.ended ? ' ended' : '') + '" role="dialog" aria-label="Matchdag"><div class="run-in">';
  h += '<div class="run-top"><button type="button" class="run-x" data-a="liveClose">Stäng</button><span class="run-k grow">' + esc(m.oppName || 'Match') + ' · ' + esc(L.form.label) + '</span></div>';
  h += '<div class="lv-score"><button type="button" class="sc-b" data-a="liveGoal" data-v="0">Vi <b class="num">' + L.score[0] + '</b></button><div class="lv-clock"><span class="num" id="lv-clock">' + mmss(L.clock - (L.period - 1) * L.perMin * 60) + '</span><small>Period ' + L.period + ' av ' + L.periods + ' · ' + L.perMin + ' min</small></div><button type="button" class="sc-b" data-a="liveGoal" data-v="1">De <b class="num">' + L.score[1] + '</b></button></div>';
  h += '<div class="run-ctl lv-ctl"><button type="button" class="run-b main" data-a="liveToggle">' + (L.running ? '❚❚ Paus' : L.clock ? '▶ Fortsätt' : '▶ Avspark') + '</button><button type="button" class="run-b" data-a="livePeriod"' + (L.period >= L.periods ? ' disabled' : '') + '>Nästa period</button><button type="button" class="run-b" data-a="liveHalf">Halvtid</button></div>';
  h += '<div class="lv-sug" id="lv-sug">' + (sg ? sugHTML(sg) : '') + '</div>';
  if (LIVE.half) h += '<div class="lv-half">' + (LIVE.half.busy ? BALL + ' AI:n sammanfattar …' : '<b>Till andra halvlek</b><ol>' + LIVE.half.points.map(p => '<li>' + esc(p) + '</li>').join('') + '</ol><button type="button" class="btn sm ghost" data-a="halfClose">Dölj</button>') + '</div>';
  const labels = L.slots.map(x => x == null ? '' : String(x)); const sub = L.slots.map(x => x == null ? '' : Math.floor((L.played[x] || 0) / 60) + ' min');
  h += '<div class="lv-grid"><div class="lv-field">' + fieldSVG({ pos: L.pos, key: 'live', slot: true, labels, sub, color: 'var(--bib-a)', gk: hasGk(m.sf), sel: LIVE.selS, aria: 'Vår startelva', arrow: '' }) + '<p class="tiny lv-hint">Dra ett nummer till en position, eller tryck på en position och sedan ett nummer.</p></div>';
  h += '<div class="lv-side"><span class="label">Avbytare</span><div class="bench">' + bench.map(x => '<button type="button" class="bench-n' + (LIVE.selB === x ? ' sel' : '') + '" data-bench="' + x + '"><b>' + x + '</b><small>' + Math.floor((L.played[x] || 0) / 60) + ' min</small></button>').join('') + (bench.length ? '' : '<span class="tiny">Alla är på planen</span>') + '</div>';
  h += '<span class="label">Speltid (rättvist ≈ ' + fair + ' min var)</span><div class="ptime">' + L.squad.slice().sort((a, b) => (L.played[b] || 0) - (L.played[a] || 0)).map(x => { const p = (L.played[x] || 0) / 60; return '<div class="pt"><b>' + x + '</b><span class="pt-bar"><span style="width:' + Math.min(100, p / Math.max(1, fair) * 100).toFixed(0) + '%" class="' + (on.includes(x) ? 'on' : '') + '"></span></span><small class="num">' + Math.floor(p) + '</small></div>'; }).join('') + '</div>';
  h += '<details class="lv-set"><summary>Trupp, formation och byten</summary><span class="label">Tröjnummer i truppen</span><input type="text" id="lv-squad" value="' + esc(L.squad.join(', ')) + '" inputmode="numeric"><button type="button" class="btn sm" data-a="liveSquad">Uppdatera truppen</button><span class="label">Vår formation</span><div class="chips">' + formsOf(m.sf).map(f => '<button type="button" class="chip' + (L.form.code === f.code ? ' on' : '') + '" data-a="liveForm" data-k="' + esc(f.code) + '">' + esc(f.label) + '</button>').join('') + '</div><span class="label">Påminnelse om byte var</span><div class="mini-seg">' + [0, 5, 8, 10, 15].map(v => '<button type="button" data-a="liveEvery" data-v="' + v + '" class="' + (L.subEvery === v ? 'on' : '') + '">' + (v ? v + ' min' : 'Av') + '</button>').join('') + '</div><span class="label">Perioder</span><div class="row" style="gap:8px"><input type="number" id="lv-per" value="' + L.periods + '" min="1" max="6" style="width:70px"> × <input type="number" id="lv-min" value="' + L.perMin + '" min="1" max="60" style="width:70px"> min <button type="button" class="btn sm" data-a="livePer">Spara</button></div></details></div></div>';
  h += '<span class="label">Snabbanteckningar</span><div class="qn">' + QN.map(q => '<button type="button" class="qn-b" data-a="liveNote" data-v="' + esc(q) + '">' + esc(q) + '</button>').join('') + '</div>';
  h += '<div class="rw-txt"><textarea id="lv-note" rows="1" placeholder="Egen anteckning"></textarea>' + micHTML('#lv-note') + '<button type="button" class="btn" data-a="liveNoteTxt">Spara</button></div>';
  if (L.notes.length) h += '<ul class="lv-notes">' + L.notes.slice().reverse().slice(0, 12).map(n => '<li><b class="num">' + n.min + "'</b> " + esc(n.txt) + '</li>').join('') + '</ul>';
  h += '<button type="button" class="btn big lv-end" data-a="liveEnd">' + (L.ended ? 'Matchen är avslutad – gå till reflektion' : 'Avsluta matchen') + '</button>';
  return h + '</div></div>';
}
const sugHTML = sg => '<div class="sug"><span>Nr <b>' + sg.out + '</b> har spelat ' + sg.outMin + ' min, dags att byta. In: nr <b>' + sg.in + '</b> (' + sg.inMin + ' min)</span><button type="button" class="btn sm primary" data-a="liveSwap" data-o="' + sg.out + '" data-i="' + sg.in + '">Byt</button></div>';
function renderLive() { const r = $('#live-root'); if (!LIVE) { r.innerHTML = ''; return; } const m = MX.matches[LIVE.id]; const sc = r.firstChild ? r.firstChild.scrollTop : 0; r.innerHTML = liveHTML(m); if (sc) r.firstChild.scrollTop = sc; document.body.style.overflow = 'hidden'; }
function liveTick() {
  if (!LIVE) return; const m = MX.matches[LIVE.id]; const L = m.live; if (!L.running) return;
  const now = performance.now(); const dt = (now - LIVE.last) / 1000; LIVE.last = now;
  const end = L.period * L.perMin * 60; L.clock = Math.min(end, L.clock + dt);
  L.slots.forEach(x => { if (x != null) L.played[x] = (L.played[x] || 0) + dt; });
  if (L.clock >= end) { L.running = false; clearInterval(LIVET); beep(3); toast(L.period >= L.periods ? 'Full tid' : 'Periodens tid är slut'); saveMx('matches', m); renderLive(); return; }
  const c = $('#lv-clock'); if (c) c.textContent = mmss(L.clock - (L.period - 1) * L.perMin * 60);
  const sg = liveSugg(m); const key = sg ? sg.out + '-' + sg.in : '';
  if (key !== LIVE.sugKey) { LIVE.sugKey = key; const el = $('#lv-sug'); if (el) el.innerHTML = sg ? sugHTML(sg) : ''; if (sg) beep(1); }
  if (Math.floor(now / 15000) !== LIVE.saveSlot) { LIVE.saveSlot = Math.floor(now / 15000); saveMx('matches', m, true); if (Math.floor(now / 60000) !== LIVE.rr) { const ae = document.activeElement; if (!(ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName))) { LIVE.rr = Math.floor(now / 60000); renderLive(); } } }
}
function liveAssign(slot, num) {
  const m = MX.matches[LIVE.id]; const L = m.live; const old = L.slots[slot]; const from = L.slots.indexOf(num);
  if (from >= 0) L.slots[from] = old; L.slots[slot] = num;
  if (old != null && from < 0 && L.clock) { L.subs.push({ min: Math.floor(L.clock / 60), out: old, in: num }); L.lastSub[num] = L.clock; }
  LIVE.selS = null; LIVE.selB = null; LIVE.sugKey = null; saveMx('matches', m, true); renderLive();
}
FIELD_H.live = { tap: i => { if (LIVE.selB != null) liveAssign(i, LIVE.selB); else { LIVE.selS = LIVE.selS === i ? null : i; renderLive(); } } };
let BD = null;
document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('[data-bench]'); if (!b || !LIVE) return; BD = { num: Number(b.dataset.bench), sx: e.clientX, sy: e.clientY, moved: false, el: b }; });
document.addEventListener('pointermove', e => {
  if (!BD) return; if (!BD.moved && Math.hypot(e.clientX - BD.sx, e.clientY - BD.sy) < 8) return;
  if (!BD.moved) { BD.moved = true; BD.g = document.createElement('div'); BD.g.className = 'drag-ghost'; BD.g.textContent = BD.num; document.body.appendChild(BD.g); }
  BD.g.style.left = e.clientX + 'px'; BD.g.style.top = e.clientY + 'px'; e.preventDefault();
}, { passive: false });
document.addEventListener('pointerup', e => {
  if (!BD) return; const d = BD; BD = null; if (d.g) d.g.remove();
  if (!d.moved) { if (LIVE.selS != null) liveAssign(LIVE.selS, d.num); else { LIVE.selB = LIVE.selB === d.num ? null : d.num; renderLive(); } return; }
  const el = document.elementFromPoint(e.clientX, e.clientY); const g = el && el.closest && el.closest('[data-slot]'); if (g) liveAssign(Number(g.dataset.slot), d.num);
});
function liveOpen(m) {
  liveInit(m); LIVE = { id: m.id, selS: null, selB: null }; saveMx('matches', m);
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => LIVELOCK = l).catch(() => { }); } catch (e) { }
  if (m.live.running) { LIVE.last = performance.now(); clearInterval(LIVET); LIVET = setInterval(liveTick, 500); }
  renderLive();
}
function liveClose() {
  if (!LIVE) return;
  const m = MX.matches[LIVE.id];
  clearInterval(LIVET);
  if (m?.live) { m.live.running = false; saveMx('matches', m); }
  LIVE = null;
  renderLive();
  if (LIVELOCK) LIVELOCK.release().catch(() => {});
  LIVELOCK = null;
  if (MOPEN) openMatch(MOPEN, true);
  else if (!SOPEN && !DET && !DR && !RUN) document.body.style.overflow = '';
}
async function halfTime(m) {
  const L = m.live; LIVE.half = { busy: true }; renderLive();
  const notes = L.notes.map(n => n.min + "': " + n.txt).join('\n');
  const sample = await useCap('sample'); let pts = null;
  if (sample) { try { const o = await sample.json(HEAD + ideaText() + '\n\nMATCH mot ' + (m.oppName || 'motståndaren') + ', ' + (sfOf(m.sf) || [0, m.sf])[1] + '. Ställning ' + L.score[0] + '–' + L.score[1] + '.' + (m.plan ? '\nMATCHPLAN: ' + JSON.stringify({ slå: m.plan.beat, skydda: m.plan.protect, planB: m.plan.planB }) : '') + '\nANTECKNINGAR FÖRSTA HALVLEK:\n' + (notes || 'inga') + '\n\nUPPDRAG: Sammanfatta och ge 2–3 korta, konkreta punkter till andra halvlek' + (isUnder13(m.sf) ? ' (barnlag: fokus på eget spel och uppmuntran)' : '') + '. Varje punkt ska säga vem som gör vad och var på planen. Högst 16 ord per punkt. Svara endast med JSON: {"points":["...","..."]}', { cache: false }); pts = (Array.isArray(o.points) ? o.points : []).slice(0, 3).map(x => String(x).slice(0, 160)); } catch (e) { toast(aiError(e)); } }
  if (!pts || !pts.length) { const c = {}; L.notes.forEach(n => c[n.txt] = (c[n.txt] || 0) + 1); const top = Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3); pts = top.length ? top.map(([t, k]) => '"' + t + '" ' + k + ' gång' + (k > 1 ? 'er' : '') + (/Tappade|Farlig/.test(t) ? ' – prata om hur vi stoppar det.' : ' – fortsätt så.')) : ['Inga anteckningar än. Lyft en sak som fungerar och en att förbättra.']; }
  LIVE.half = { points: pts }; renderLive();
}

/* ---------- Rendering och navigering ---------- */
NAV_IC.match = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M12 5v14"/><circle cx="12" cy="12" r="2.5"/><path d="M3 9.5h2.5v5H3M21 9.5h-2.5v5H21"/></svg>';
renderNav = function () {
  const n = savedList().length; const np = sessList().length; const nm = matchList().filter(m => m.date >= todayStr()).length;
  $('#nav-root').innerHTML = '<nav class="bnav b6" aria-label="Huvudmeny">' + [['make', 'Start'], ['plan', 'Pass'], ['match', 'Match'], ['bank', 'Bank'], ['draw', 'Rita'], ['saved', 'Sparat']].map(([v, l]) => { const c = v === 'saved' ? n : v === 'plan' ? np : v === 'match' ? nm : 0; return '<button type="button" data-a="view" data-v="' + v + '" class="' + (ST.view === v ? 'on' : '') + '" aria-current="' + (ST.view === v ? 'page' : 'false') + '">' + NAV_IC[v] + '<span>' + l + '</span>' + (c ? '<b class="badge num">' + c + '</b>' : '') + '</button>'; }).join('') + '</nav>';
};
const __render11 = render;
render = function () {
  if (ST.view === 'match') {
    applySun(); const app = $('#app'); app.className = 'wrap v-plan';
    app.innerHTML = '<header class="top"><div class="brand"><span class="mark">' + APP_LOGO_MARK + '</span><span><b>Övningsfabriken</b><span>Träningsverktyg efter spelets skeden</span></span></div>' + SUN_BTN() + '</header>' + matchTabHTML();
    renderNav(); return;
  }
  __render11();
  if (ST.view === 'make') { const hero = $('#app .ai-hero'); const bn = reflBanner(); if (hero && bn) hero.insertAdjacentHTML('beforebegin', bn); const nm = matchList().find(m => m.date >= todayStr() && days(todayStr(), m.date) <= 7); if (hero && nm) hero.insertAdjacentHTML('afterend', '<button type="button" class="promo next-m" data-a="openMatchV" data-id="' + nm.id + '"><span class="promo-ic">' + NAV_IC.match + '</span><span><b>' + (days(todayStr(), nm.date) === 0 ? 'Match idag' : 'Match om ' + days(todayStr(), nm.date) + ' dag' + (days(todayStr(), nm.date) === 1 ? '' : 'ar')) + ': ' + esc(nm.oppName || 'motståndare') + '</b><small>' + (nm.planOk ? 'Matchplanen är godkänd' : 'Gör matchplan och träningsvecka') + '</small></span></button>'); }
};
window.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (RF) { RF = null; renderRefl(); e.stopImmediatePropagation(); } else if (LIVE) { liveClose(); e.stopImmediatePropagation(); } else if (MOPEN && !SOPEN && !DET && !$('#m2-root').innerHTML) { closeMatch(); e.stopImmediatePropagation(); } }, true);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { if (LIVE && navigator.wakeLock && !LIVELOCK) { try { navigator.wakeLock.request('screen').then(l => LIVELOCK = l).catch(() => { }); } catch (e) { } } if (!LIVE && !RF && !SOPEN && !MOPEN && !DET) render(); } });

const __pickEx11 = A.pickEx;
Object.assign(A, {
  /* spelidé */
  addPrinc: () => { const t = $('#pr-text'); const v = (t.value || '').trim(); if (!v) { t.focus(); return; } const st = $('#pr-stage').value; ST.ideaForm = { stage: st }; idea().principles.push({ id: uid(), stage: st, text: v.slice(0, 140) }); saveIdea(); render(); const n = $('#pr-text'); if (n) n.focus(); },
  delPrinc: el => { idea().principles.splice(+el.dataset.i, 1); saveIdea(); render(); },
  addTerm: () => { const t = $('#tm-t'), d = $('#tm-d'); if (!t.value.trim()) { t.focus(); return; } idea().terms.push({ t: t.value.trim().slice(0, 40), d: d.value.trim().slice(0, 160) }); saveIdea(); render(); },
  delTerm: el => { idea().terms.splice(+el.dataset.i, 1); saveIdea(); render(); },
  ideaChk: el => { const ex = findEx(el.dataset.id); if (ex) ideaCheck(ex); },
  aiPatterns: () => aiPatterns(),
  mic: el => startMic(el),
  /* pass */
  sessInt: el => { const s = curSess(); s.int = s.int === el.dataset.v ? '' : el.dataset.v; saveSess(s); openSess(s.id, true); },
  altOpen: el => { PICK = { kind: curSess().blocks[+el.dataset.i].kind, src: 'alt', q: '', replace: +el.dataset.i }; renderPick(); },
  altAi: () => altAi(),
  pickSrc: el => { PICK.src = el.dataset.v; PICK.ai = null; renderPick(); },
  pickEx: el => {
    if (PICK && PICK.replace != null) { const s = curSess(); const ex = findEx(el.dataset.id); if (!s || !ex) return; const b = s.blocks[PICK.replace]; const old = b.ex.name; b.ex = snapEx(ex); b.note = (b.note || '').replace(/^Byt från .*?\. /, ''); saveSess(s); closeM2(); openSess(s.id, true); toast('Bytte ' + old + ' mot ' + ex.name); return; }
    __pickEx11(el);
  },
  reflStart: el => { const s = SESS[el.dataset.id]; if (!s || !s.blocks.length) return; const R = s.refl || {}; RF = { sid: s.id, i: 0, items: clone(R.items || {}), rpe: s.rpe || 0, gen: s.reflNote || '' }; renderRefl(); },
  reflClose: () => { rfCapture(); RF = null; renderRefl(); },
  rfRate: el => { const s = SESS[RF.sid]; const it = RF.items[s.blocks[RF.i].id]; it.r = it.r === el.dataset.v ? '' : el.dataset.v; rfCapture(); renderRefl(); },
  rfTag: el => { rfCapture(); const s = SESS[RF.sid]; const it = RF.items[s.blocks[RF.i].id]; const k = el.dataset.k; it.tags = it.tags.includes(k) ? it.tags.filter(x => x !== k) : it.tags.concat(k); renderRefl(); },
  rfRpe: el => { rfCapture(); RF.rpe = Number(el.dataset.v); renderRefl(); },
  rfPrev: () => { rfCapture(); RF.i = Math.max(0, RF.i - 1); renderRefl(); },
  rfNext: () => {
    rfCapture(); const s = SESS[RF.sid];
    if (RF.i < s.blocks.length) { RF.i++; renderRefl(); return; }
    s.refl = { done: true, at: Date.now(), items: RF.items, props: [], summary: '' }; s.rpe = RF.rpe || s.rpe || 0; s.reflNote = RF.gen;
    s.reflection = s.blocks.map(b => { const it = RF.items[b.id] || {}; return b.ex.name + ': ' + (RATE.find(x => x[0] === it.r) || [0, 0, 'ej bedömd'])[2] + ((it.tags || []).length ? ' (' + it.tags.map(t => RTAGS.find(x => x[0] === t)[1]).join(', ') + ')' : '') + (it.text ? ' – ' + it.text : ''); }).join('. ') + (RF.gen ? '. ' + RF.gen : '');
    saveSess(s); RF = null; renderRefl(); if (SOPEN !== s.id) { if (ST.view !== 'plan') { ST.view = 'plan'; ST.planSub = 'pass'; persist(); render(); } openSess(s.id); } toast(NO_AI ? 'Tack! Reflektionen är sparad' : 'Tack! AI:n gör nya versioner av övningarna'); processRefl(s);
  },
  propOk: el => { const s = curSess(); const p = s.refl.props[+el.dataset.i]; approveProp(s, p); openSess(s.id, true); renderNav(); toast('Sparad under Favoriter och används i passet'); },
  propNo: el => { const s = curSess(); s.refl.props[+el.dataset.i].status = 'no'; saveSess(s); openSess(s.id, true); },
  nextPass: () => {
    const s = curSess(); if (!s) return;
    const R = s.refl || {}; const ctx = 'Förra passet "' + s.name + '" (' + s.date + ', RPE ' + (s.rpe || '?') + '): ' + s.blocks.map(b => { const it = (R.items || {})[b.id] || {}; return kindName(b.kind) + ': ' + b.ex.name + ' – betyg ' + ((RATE.find(x => x[0] === it.r) || [0, 0, 'ej satt'])[2]) + ((it.tags || []).length ? ', ' + it.tags.map(t => RTAGS.find(x => x[0] === t)[1]).join(', ') : '') + (it.text ? ', "' + it.text + '"' : ''); }).join('; ') + '. ' + (R.summary ? 'Slutsats: ' + R.summary : '') + ' Behåll det som fick bra betyg, åtgärda det som fick dåligt.';
    const pt = sessList().filter(x => x.refl && x.refl.done).length >= 4 && ST.patterns ? ' Mönster: ' + ST.patterns.items.join(' ') : '';
    buildSession((R.summary || s.focus || s.name), { context: ctx + pt, name: 'Nästa pass: ' + (s.focus || s.name).slice(0, 50), onBusy: () => openSess(s.id, true) });
  },
  /* match */
  newMatch: () => { const m = newMatch(); m.draft = true; MX_DRAFT[m.id] = m; openMatch(m.id); setTimeout(() => { const i = $('[data-mf="oppName"]'); if (i) i.focus(); }, 50); },
  openMatch: el => openMatch(el.dataset.id),
  openMatchV: el => { ST.view = 'match'; persist(); render(); openMatch(el.dataset.id); },
  closeMatch: () => closeMatch(),
  matchCancel: () => closeMatch(),
  matchSave: () => {
    const m = curM(); if (!m || !m.draft) return;
    const nm = (m.oppName || '').trim();
    if (!nm) { toast('Skriv motståndarens namn först'); const i = $('[data-mf="oppName"]'); if (i) i.focus(); return; }
    if (!m.date) { toast('Välj datum för matchen'); return; }
    delete m.draft; delete MX_DRAFT[m.id]; m.createdAt = Date.now(); saveMx('matches', m); ensureTeam(m); openMatch(m.id, true); toast('Matchen är sparad');
  },
  delMatch: el => { const id = el.dataset.id; if (A.delMatch.armed === id) { const m = MX.matches[id]; m.removed = true; saveMx('matches', m); A.delMatch.armed = null; closeMatch(); toast('Matchen är borttagen'); } else { A.delMatch.armed = id; toast('Tryck på Ta bort igen för att radera matchen'); setTimeout(() => { if (A.delMatch.armed === id) A.delMatch.armed = null; }, 3000); } },
  mSet: el => { const m = curM(); m[el.dataset.k] = el.dataset.v; reM(); },
  mSf: el => { const m = curM(); if (m.sf === el.dataset.k) return; m.sf = el.dataset.k; const f = formsOf(m.sf)[0]; const ex = m.fd && m.fd.example; m.fd = mkFormObj(f, m.sf, 'def'); m.fa = mkFormObj(f, m.sf, 'att'); if (ex) m.fd.example = m.fa.example = true; m.danger.forEach(d => d.dot = null); m.live = null; reM(); },
  mForm: el => { const m = curM(); const w = el.dataset.w; const f = formsOf(m.sf).find(x => x.code === el.dataset.k); m[w] = mkFormObj(f, m.sf, w === 'fd' ? 'def' : 'att'); if (m.same) m.fa = mkFormObj(f, m.sf, 'att'); m.danger.forEach(d => { if (d.w === w) d.dot = null; }); MSUB.pick = null; reM(); },
  mFormMine: el => { const m = curM(); const w = el.dataset.w; const f = MX.forms[el.dataset.k]; m[w] = Object.assign(mkFormObj({ code: f.code, label: f.name + ' (' + f.code + ')', rows: f.rows, pos: f.pos }, m.sf, 'def'), { custom: f.id }); if (m.same) m.fa = clone(m[w]); reM(); },
  mFormReset: el => { const m = curM(); const w = el.dataset.w; const F = m[w]; const c = F.custom && MX.forms[F.custom]; F.pos = c && c.pos ? clone(c.pos) : rowsToPos(F.rows, hasGk(m.sf), w === 'fd' ? 'def' : 'att'); if (m.same && w === 'fd') m.fa.pos = clone(F.pos); reM(); },
  cfOpen: () => { MSUB.cf = { mode: 'text', code: '', name: '' }; openMatch(MOPEN, true); },
  cfClose: () => { MSUB.cf = null; openMatch(MOPEN, true); },
  cfMode: el => { const m = curM(); MSUB.cf.mode = el.dataset.v; if (el.dataset.v === 'draw' && !MSUB.cf.pos) { const n = SFN[m.sf]; const rows = MSUB.cf.rows || formsOf(m.sf)[0].rows; MSUB.cf.pos = rowsToPos(rows, hasGk(m.sf), 'def'); MSUB.cf.rows = MSUB.cf.rows || rows; } openMatch(MOPEN, true); },
  cfCheck: () => { const m = curM(); const r = parseForm(MSUB.cf.code, m.sf); MSUB.cf.err = r.err || ''; MSUB.cf.rows = r.rows || null; MSUB.cf.pos = null; openMatch(MOPEN, true); },
  cfSave: () => {
    const m = curM(); const CF = MSUB.cf; const nm = ($('#cf-name').value || '').trim();
    if (CF.mode === 'text') { const r = parseForm(CF.code, m.sf); if (r.err) { CF.err = r.err; openMatch(MOPEN, true); return; } CF.rows = r.rows; CF.pos = null; }
    if (!nm) { toast('Ge formationen ett namn'); $('#cf-name').focus(); return; }
    const pos = CF.mode === 'draw' ? CF.pos : rowsToPos(CF.rows, hasGk(m.sf), 'def'); const code = CF.mode === 'draw' ? 'ritad' : CF.rows.join('-');
    const f = { id: 'form-' + uid(), name: nm.slice(0, 50), sf: m.sf, code, rows: CF.rows || [], pos };
    saveMx('forms', f); m.fd = Object.assign(mkFormObj({ code, label: f.name, rows: f.rows, pos }, m.sf, 'def'), { custom: f.id }); if (m.same) m.fa = clone(m.fd); MSUB.cf = null; reM(); toast('Sparad i Mina formationer');
  },
  mStyle: el => { const m = curM(); const k = el.dataset.k, v = el.dataset.v; if (k === 'ext') { const a = m.style.ext || []; m.style.ext = a.includes(v) ? a.filter(x => x !== v) : a.concat(v); } else m.style[k] = m.style[k] === v ? '' : v; reM(); },
  mItem: el => { const m = curM(); m.items[el.dataset.k] = Object.assign(m.items[el.dataset.k] || {}, { s: el.dataset.v }); reM(); },
  dgAdd: () => { const m = curM(); m.danger.push({ nr: '', pos: '', note: '', dot: null, w: 'fd' }); reM(); },
  dgDel: el => { const m = curM(); m.danger.splice(+el.dataset.i, 1); reM(); },
  dgMark: el => { const m = curM(); MSUB.mark = { i: +el.dataset.i, w: 'fd' }; openMatch(m.id, true); const f = $('.mdet .ffield'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('Tryck på pricken på planen'); },
  mkPlan: () => { const m = curM(); ensureTeam(m); mkPlan(m); },
  planOk: () => { const m = curM(); m.planOk = !m.planOk; reM(); },
  planCopy: async () => { try { await navigator.clipboard.writeText(planText(curM())); toast('Matchplanen är kopierad'); } catch (e) { toast('Kunde inte kopiera här'); } },
  trainDay: el => { const d = Number(el.dataset.v); const td = ST.trainDays && ST.trainDays.length ? ST.trainDays.slice() : [2, 4]; ST.trainDays = td.includes(d) ? td.filter(x => x !== d) : td.concat(d).sort(); persist(); openMatch(MOPEN, true); },
  mkWeek: () => mkWeek(curM()),
  openSessM: el => openSess(el.dataset.id),
  afRate: el => { const m = curM(); m.after = m.after || {}; m.after.items = m.after.items || {}; const k = el.dataset.k; const it = m.after.items[k] = m.after.items[k] || {}; it.r = it.r === el.dataset.v ? '' : el.dataset.v; reM(); },
  afForm: el => { const m = curM(); m.after = m.after || {}; m.after.formOk = el.dataset.v; reM(); },
  afDone: () => { const m = curM(); ensureTeam(m); m.after = m.after || {}; m.after.done = true; m.after.at = Date.now(); reM(); toast('Sparat på lagprofilen för ' + (m.oppName || 'motståndaren')); },
  /* live */
  liveOpen: () => { const m = curM(); if (m && m.draft) { toast('Spara matchen först'); return; } ensureTeam(m); liveOpen(m); },
  liveClose: () => liveClose(),
  liveToggle: () => { const m = MX.matches[LIVE.id]; const L = m.live; if (L.clock >= L.period * L.perMin * 60) { if (L.period < L.periods) { L.period++; } else { toast('Full tid – avsluta matchen'); return; } } L.running = !L.running; if (L.running) { LIVE.last = performance.now(); clearInterval(LIVET); LIVET = setInterval(liveTick, 500); try { if (!ACTX) ACTX = new (window.AudioContext || window.webkitAudioContext)(); ACTX.resume(); } catch (e) { } } else { clearInterval(LIVET); } saveMx('matches', m); renderLive(); },
  livePeriod: () => { const m = MX.matches[LIVE.id]; const L = m.live; if (L.period >= L.periods) return; L.running = false; clearInterval(LIVET); L.clock = L.period * L.perMin * 60; L.period++; saveMx('matches', m); renderLive(); },
  liveHalf: () => halfTime(MX.matches[LIVE.id]),
  halfClose: () => { LIVE.half = null; renderLive(); },
  liveGoal: el => { const m = MX.matches[LIVE.id]; const L = m.live; L.score[+el.dataset.v]++; L.notes.push({ min: Math.floor(L.clock / 60) + 1, txt: +el.dataset.v ? 'Mål för dem' : 'Mål för oss' }); saveMx('matches', m); renderLive(); },
  liveSwap: el => { const m = MX.matches[LIVE.id]; const L = m.live; const i = L.slots.indexOf(Number(el.dataset.o)); if (i >= 0) liveAssign(i, Number(el.dataset.i)); },
  liveNote: el => { const m = MX.matches[LIVE.id]; const L = m.live; L.notes.push({ min: Math.floor(L.clock / 60) + 1, txt: el.dataset.v }); saveMx('matches', m, true); renderLive(); toast(el.dataset.v + ' – ' + (Math.floor(L.clock / 60) + 1) + "'"); },
  liveNoteTxt: () => { const t = $('#lv-note'); const v = (t.value || '').trim(); if (!v) { t.focus(); return; } const m = MX.matches[LIVE.id]; const L = m.live; L.notes.push({ min: Math.floor(L.clock / 60) + 1, txt: v.slice(0, 200) }); saveMx('matches', m, true); renderLive(); },
  liveSquad: () => { const m = MX.matches[LIVE.id]; const L = m.live; const nums = [...new Set(($('#lv-squad').value || '').split(/[^\d]+/).filter(Boolean).map(Number).filter(n => n > 0 && n < 100))]; if (!nums.length) return; L.squad = nums; L.slots = L.slots.map(x => nums.includes(x) ? x : null); saveMx('matches', m); renderLive(); toast('Truppen: ' + nums.length + ' spelare'); },
  liveForm: el => { const m = MX.matches[LIVE.id]; const L = m.live; const f = formsOf(m.sf).find(x => x.code === el.dataset.k); L.form = { code: f.code, label: f.label, rows: f.rows }; L.pos = rowsToPos(f.rows, hasGk(m.sf), 'def').map(p => ({ x: p.x, y: 105 - p.y })); saveMx('matches', m); renderLive(); },
  liveEvery: el => { const m = MX.matches[LIVE.id]; m.live.subEvery = Number(el.dataset.v); LIVE.sugKey = null; saveMx('matches', m); renderLive(); },
  livePer: () => { const m = MX.matches[LIVE.id]; const L = m.live; L.periods = Math.max(1, Math.min(6, Number($('#lv-per').value) || L.periods)); L.perMin = Math.max(1, Math.min(60, Number($('#lv-min').value) || L.perMin)); saveMx('matches', m); renderLive(); },
  liveEnd: () => { const m = MX.matches[LIVE.id]; m.live.running = false; m.live.ended = true; clearInterval(LIVET); saveMx('matches', m); const id = m.id; liveClose(); if (MOPEN !== id) openMatch(id); setTimeout(() => { const d = $('details[data-sec="after"]'); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth' }); } }, 80); },
});
const __initDb11 = initDb;
initDb = async function () { await __initDb11(); syncMx(); };

