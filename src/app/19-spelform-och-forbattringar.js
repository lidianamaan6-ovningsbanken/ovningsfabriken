/* ---------- v34: aldrig fler spelare än spelformen tillåter ---------- */
/* 7, 8, 9 och 11 mot lika många räknar med målvakten. Handritade animationer med en spelare för mycket per lag trimmas. */
function sidesOf(an) { const ids = Object.keys(an.labels); const g = ids.filter(k => k[0] === 'g'); return { a: ids.filter(k => k[0] === 'a'), b: ids.filter(k => k[0] === 'b'), g }; }
function trimAnim(an, team, k) {
  const S = sidesOf(an); const list = S[team].slice().sort((x, y) => Number(y.slice(1)) - Number(x.slice(1)));
  const holds = new Set(an.frames.map(f => f.b).filter(x => typeof x === 'string'));
  const drop = list.filter(x => !holds.has(x)).slice(0, k);
  drop.forEach(x => { delete an.labels[x]; an.frames.forEach(f => { if (f.p) delete f.p[x]; }); });
  return drop.length;
}
(function () {
  let fixed = 0;
  BANK.forEach(b => {
    const an = ANIMS[b.id]; if (!an) return;
    const t = ssgCount(b.name) || ssgCount(b.orig || ''); if (!t || !t.fmt) return;
    if (ssgCount((b.orig || '') + ' ' + (b.org || '') + ' ' + (b.rules || '')) && !ssgCount((b.orig || '') + ' ' + (b.org || '') + ' ' + (b.rules || '')).fmt) return;
    const S = sidesOf(an); const ga = S.g.length >= 1 ? 1 : 0, gb = S.g.length >= 2 ? 1 : 0;
    const ea = S.a.length + ga - t.a, eb = S.b.length + gb - t.b;
    if (ea > 0) fixed += trimAnim(an, 'a', ea); if (eb > 0) fixed += trimAnim(an, 'b', eb);
  });
  if (fixed) { Object.keys(AQ).forEach(k => delete AQ[k]); __animSig = null; }
})();
/* Kontrollen säger också till när det är fler spelare än spelformen tillåter */
const __animCheck34 = animCheck;
animCheck = function (b) {
  const q = __animCheck34.apply(this, arguments); if (!q || !b) return q;
  const an = ANIMS[b.id]; if (!an || q.__fmt) return q; q.__fmt = true;
  const setup = ((b.orig || '') + '. ' + (b.org || '') + '. ' + (b.rules || '')).split(/(?<=[.!?])\s+/).filter(x => !/variant|större|mindre|progression|nivå|svårare|lättare/i.test(x)).join(' ');
  const t = ssgCount(setup) || ssgCount(b.name); const S = sidesOf(an);
  const pa = S.a.length + (S.g.length >= 1 ? 1 : 0), pb = S.b.length + (S.g.length >= 2 ? 1 : 0);
  if ((t && t.fmt && (pa > t.a || pb > t.b)) || (/Matchlikt|Smålagsspel/.test(b.type || '') && (pa > 11 || pb > 11))) { q.issues.push('För många spelare: animationen har ' + pa + ' mot ' + pb + ' inklusive målvakter.'); q.level = 'mismatch'; }
  return q;
};

/* Tränarens startsida och huvudnavigation */
const WORKSPACE_PAGES = [
  ['today', 'Idag', 'M3 10 12 3l9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 21v-7h6v7'],
  ['plan', 'Planering', 'M6 3v4m12-4v4M3 10h18 M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M7 14h4m2 3h4'],
  ['bank', 'Övningsbank', 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2z M4 16h16M8 8h8m-8 4h5'],
  ['match', 'Match', 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M12 5v4m0 6v4 M3 9h3v6H3m18-6h-3v6h3 M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0'],
  ['tools', 'Verktyg', 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z'],
];
/* Utvecklare syns bara för inloggad admin (och lokalt vid utveckling) – räknas om vid varje visning */
const devOk = () => { try { return location.hostname === 'localhost' || !!window.OF_ACCESS?.admin; } catch (e) { return false; } };
const DEV_PAGE = ['dev', 'Utvecklare', 'M8 8l-5 4 5 4m8-8 5 4-5 4M14 4l-4 16'];
const syncDevPage = () => { const i = WORKSPACE_PAGES.findIndex(x => x[0] === 'dev'); if (devOk() && i < 0) WORKSPACE_PAGES.push(DEV_PAGE); if (!devOk() && i >= 0) WORKSPACE_PAGES.splice(i, 1); };
syncDevPage();
const workspaceIcon = i => '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + WORKSPACE_PAGES[i][2] + '"/></svg>';
const WS_DATEFMT = new Map();   /* Intl-formaterare är dyra att skapa – återanvänd dem */
const workspaceDate = (date, options) => { const k = JSON.stringify(options || {}); let f = WS_DATEFMT.get(k); if (!f) { f = new Intl.DateTimeFormat('sv-SE', options); WS_DATEFMT.set(k, f); } return f.format(new Date(date + 'T12:00')); };
const workspaceBrand = () => '<img class="of-brand-lockup" src="assets/ovningsfabriken-logo.svg" alt="Övningsfabriken" width="405" height="132">';

renderNav = function () {
  const active = ['make', 'draw', 'saved'].includes(ST.view) ? 'tools' : ST.view;
  $('#nav-root').innerHTML = '<nav class="of-nav" aria-label="Huvudmeny">'
    + '<button class="of-brand" type="button" data-a="view" data-v="today">' + workspaceBrand() + '</button>'
    + '<div class="of-links">' + WORKSPACE_PAGES.map(([view, label], i) =>
      '<button type="button" data-a="view" data-v="' + view + '"' + (active === view ? ' aria-current="page"' : '') + '>' + workspaceIcon(i) + '<span>' + label + '</span></button>').join('')
    + '<button type="button" class="of-more" data-a="navMore"' + (['tools', 'dev', 'draw', 'saved', 'make'].includes(active) ? ' aria-current="page"' : '') + ' aria-label="Mer: verktyg och konto"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span>Mer</span></button></div>'
    + workspaceNavTeam() + workspaceNavLang() + '<button type="button" class="of-nav-acc" data-a="ofAccount" data-moln-nav>' + (window.OF_KONTO ? OF_KONTO.navHTML() : 'Logga in') + '</button>'
    + workspaceClubBadge('of-nav-club', 'Tränarverktyg') + '</nav>';
};

/* Språkval: knappen öppnar väljaren i sprak.js. Språknamnet visas alltid på sitt eget språk. */
const LANG_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
const langName = () => '<span translate="no">' + esc(window.OF_SPRAK?.label() || 'Svenska') + '</span>';
function workspaceNavLang() { return '<button type="button" class="of-nav-lang" data-sprak-open aria-label="Språk">' + LANG_ICON + langName() + '</button>'; }
function workspaceNavTeam() {
  const team = clubTeam();
  const crest = window.OF_PROFILE?.crest;
  return '<button type="button" class="of-nav-team" data-a="workspaceTeamToggle">' + (crest ? '<img class="of-nav-team-crest" src="' + esc(crest) + '" alt="">' : '<span class="of-nav-team-dot" aria-hidden="true">' + (team ? esc(team.name.slice(0, 1)) : '+') + '</span>')
    + '<span><strong>' + esc(team?.name || 'Inget lag valt') + '</strong><small>' + esc(window.OF_PROFILE?.club?.name || (team ? 'Byt lag' : 'Välj lag')) + '</small></span></button>';
}

function workspaceTop(title, caption) {
  return '<header class="of-top"><div><button type="button" class="of-mobile-title" data-a="view" data-v="today" aria-label="Till Idag">' + workspaceBrand() + '</button><div class="of-kicker">' + esc(caption) + '</div><h1>' + esc(title) + '</h1></div>'
    + workspaceClubBadge('of-club') + '</header>';
}

function workspaceClubBadge(className, subtitle = '') {
  const club = clubTeam()?.club;
  if (!club) return '';
  const crest = club === JFA_NAME ? CLUB_LOGO : globalThis.OF_SIGN_IN?.crests?.[club];
  const mark = crest ? '<img src="' + esc(crest) + '" alt="">' : '';
  return '<div class="' + className + '">' + mark + '<span><strong>' + esc(club) + '</strong>'
    + (subtitle ? '<small>' + esc(subtitle) + '</small>' : '') + '</span></div>';
}

function workspaceTeamOptions(club, selected) {
  const groups = new Map();
  CLUB_TEAMS.filter(t => t.club === club).forEach(t => {
    const group = t.group || '';
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push('<option value="' + esc(t.id) + '"' + (t.id === selected ? ' selected' : '') + '>'
      + esc([t.name, t.series, t.status].filter(Boolean).join(' · ')) + '</option>');
  });
  return '<option value="">' + (club ? 'Välj lag' : 'Välj klubb först') + '</option>'
    + [...groups].map(([group, options]) => group
      ? '<optgroup label="' + esc(group) + '">' + options.join('') + '</optgroup>' : options.join('')).join('');

}

function workspaceTeamChoice(team, firstVisit) {
  /* G7: inloggad tränare byter bara bland klubbens egna lag (via inloggningens lagval) */
  const pc = window.OF_PROFILE?.club;
  if (pc) return '<div class="of-home-team-form"><p class="small">Du tränar i <b>' + esc(pc.name || '') + '</b>. Du ser bara klubbens egna lag och material.</p>'
    + '<div class="of-home-actions"><button type="button" class="btn primary" data-a="workspaceTeamToggle">' + (team ? 'Byt lag' : 'Välj lag') + '</button></div></div>';
  const club = team?.club || '';
  return '<form class="of-home-team-form" id="of-home-team-form">'
    + '<label for="of-home-club">Klubb</label><input id="of-home-club" name="club" list="of-home-clubs" required autocomplete="off" placeholder="Sök klubb …" value="' + esc(club) + '">'
    + '<datalist id="of-home-clubs">' + CLUB_NAMES.map(name => '<option value="' + esc(name) + '">').join('') + '</datalist>'
    + '<p class="small muted">Saknas klubben? Be klubbens ansvariga kontakta Övningsfabriken.</p>'
    + '<label for="of-home-team">Lag</label><select id="of-home-team" name="team" required' + (club ? '' : ' disabled') + '>'
    + workspaceTeamOptions(club, team?.id) + '</select>'
    + '<div class="of-home-actions"><button class="btn primary" type="submit"' + (club ? '' : ' disabled') + '>' + (firstVisit ? 'Fortsätt' : 'Spara lag') + '</button>'
    + (!IS_OPEN || team ? '<button type="button" class="of-text-action" data-a="workspaceSkipTeam">' + (firstVisit ? 'Fortsätt utan lag' : 'Ta bort lagval') + '</button>' : '')
    + '</div></form>';
}

function workspaceClubSwitch(team) {
  const groups = new Map();
  workspaceVisibleTeams().forEach(t => {
    if (!groups.has(t.group)) groups.set(t.group, []);
    groups.get(t.group).push('<option value="' + esc(t.id) + '"' + (t.id === team.id ? ' selected' : '') + '>' + esc(t.name) + '</option>');
  });
  const options = [...groups].map(([label, entries]) => label
    ? '<optgroup label="' + esc(label) + '">' + entries.join('') + '</optgroup>' : entries.join('')).join('');
  return '<form class="of-home-team-form" method="post" action="/club-team">'
    + '<label for="of-club-team">Byt till ett lag i klubben</label><select id="of-club-team" name="team" required>' + options + '</select>'
    + '<div class="of-home-actions"><button type="submit" class="btn primary">Öppna laget</button></div></form>';
}

function workspaceToday() {
  const team = clubTeam();
  const today = todayStr();
  const passes = sessList();
  const matches = matchList();
  const upcomingPasses = passes.filter(s => s.date && s.date >= today && !s.completedAt && !s.installt
    && (!team || !s.teamId || s.teamId === team.id) && s.blocks.length)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time || '99:99').localeCompare(b.time || '99:99'));
  const todaysPasses = upcomingPasses.filter(s => s.date === today);
  const nextPass = upcomingPasses.find(s => s.date > today);
  const todayMatch = matches.find(m => m.date === today && !m.live?.ended);
  const nextMatch = matches.find(m => m.date > today && !m.live?.ended);
  const finishedPass = passes.find(s => s.date === today && s.completedAt && s.blocks.length
    && (!team || !s.teamId || s.teamId === team.id));
  const showComposer = !todaysPasses.length && !todayMatch && !finishedPass;
  const dateLabel = workspaceDate(today, { weekday: 'long', day: 'numeric', month: 'long' });
  const firstVisit = !team && !ST.workspaceTeamChoice && !passes.length && !matches.length;

  const weekDays = workspaceWeek(today);
  const weekPasses = passes.filter(s => s.date && s.date >= weekDays[0] && s.date <= weekDays[6] && s.blocks.length && (!team || !s.teamId || s.teamId === team.id));
  const status = todayMatch ? 'Matchdag' + (todayMatch.oppName ? ' mot ' + todayMatch.oppName : '') + (todayMatch.time ? ' kl ' + todayMatch.time : '') + '.'
    : todaysPasses.length ? 'Dagens träning' + (todaysPasses[0].time ? ' kl ' + todaysPasses[0].time : '') + ': ' + todaysPasses[0].name + '.'
    : finishedPass ? 'Dagens träning är genomförd. Bra jobbat!'
    : 'Inget planerat idag. Bygg ett pass på några minuter.';
  const stat = (label, value, sub) => '<div class="of-hero-stat"><span>' + label + '</span><strong>' + esc(String(value)) + '</strong>' + (sub ? '<small class="of-hero-sub">' + esc(sub) + '</small>' : '') + '</div>';
  const fresh = !weekPasses.length && !nextPass && !todaysPasses.length;
  const crest = team?.club ? (team.club === JFA_NAME ? (window.OF_PROFILE?.crest || CLUB_LOGO) : globalThis.OF_SIGN_IN?.crests?.[team.club]) : '';
  const teamChip = '<button type="button" class="of-hero-team" data-a="workspaceTeamToggle" aria-label="' + (team ? 'Byt lag, nu ' + esc(team.name) : 'Välj lag') + '">'
    + (crest ? '<img src="' + esc(crest) + '" alt="">' : '<span class="of-hero-team-dot" aria-hidden="true">' + (team ? esc(team.name.slice(0, 1)) : '+') + '</span>')
    + '<span><strong>' + esc(team?.name || 'Inget lag valt') + '</strong><small>' + (team ? esc(sfOf(team.sf)?.[1] || 'Byt lag') : 'Välj lag') + '</small></span></button>';
  const header = '<header class="of-home-head of-home-photo of-hero2"><div class="of-home-wordmark">' + workspaceBrand() + '</div>'
    + teamChip
    + '<div class="of-home-headline"><div class="of-eyebrow">' + esc(dateLabel) + ' <i aria-hidden="true">·</i> Vecka ' + workspaceWeekNo(today) + '</div><h1>' + workspaceGreeting() + (window.OF_PROFILE?.name ? ', ' + esc(OF_PROFILE.name) : '') + '</h1>'
    + '<p class="of-hero-status">' + esc(status) + '</p></div>'
    + (fresh
      ? '<div class="of-hero-cta"><button type="button" class="of-hero-btn is-main" data-a="workspaceOpenComposer">Bygg dagens pass <span aria-hidden="true">→</span></button>'
        + '<button type="button" class="of-hero-btn" data-a="view" data-v="plan">Planera veckan <span aria-hidden="true">→</span></button></div>'
      : '<div class="of-hero-stats">' + stat('Pass i veckan', weekPasses.length)
        + stat('Nästa pass', nextPass ? workspaceDate(nextPass.date, { weekday: 'short', day: 'numeric' }).replace('.', '') : '–')
        + stat('Övningar', BANK.length.toLocaleString('sv-SE'), OF_EXERCISE_FILM_IDS.size.toLocaleString('sv-SE') + ' med film') + '</div>')
    + '</header>';
  if (firstVisit && !IS_OPEN) {
    return '<div class="of-home">' + header
      + '<section class="of-home-panel of-home-welcome"><h2>Kom igång med Övningsfabriken</h2>'
      + '<p>Välj lag för att anpassa passen efter ålder och spelform.</p>'
      + workspaceTeamChoice(team, true) + '</section></div>';
  }

  const teamRow = IS_OPEN
    ? '<details class="of-home-team of-team-drawer"><summary><span>' + esc(team?.name || 'Inget lag valt') + '</span>'
      + (team ? '<small>' + esc(sfOf(team.sf)?.[1] || '') + '</small>' : '')
      + '<span class="of-home-team-action">' + (team ? 'Byt lag' : 'Välj lag') + '</span></summary>'
      + workspaceTeamChoice(team, false) + '</details>'
    : '<details class="of-home-team of-team-drawer"><summary><span>' + esc(team?.name || 'Inget lag valt') + '</span>'
    + (team ? '<small>' + esc([team.series, sfOf(team.sf)?.[1]].filter(Boolean).join(' · ')) + '</small>' : '')
    + '<span class="of-home-team-action">' + (HAS_CLUB_LICENSE ? 'Byt lag' : SIGNED_IN_TEAM ? 'Lagkonto' : team ? 'Byt lag' : 'Välj lag') + '</span></summary>'
    + (SIGNED_IN_TEAM ? (PERSONAL_COACH
      ? (IS_APP_ADMIN ? '<div class="of-home-account"><a href="/admin">Appadministration</a><form method="post" action="/admin/logout"><button class="of-text-action" type="submit">Logga ut</button></form></div>'
        : '<div class="of-home-account"><a href="/coach?lag">Mina lag</a><form method="post" action="/coach/logout"><button class="of-text-action" type="submit">Logga ut</button></form></div>')
      : (HAS_CLUB_LICENSE ? workspaceClubSwitch(team) : '') + '<div class="of-home-account"><a href="index.html">Logga in på ett annat lag</a>'
      + '<form method="post" action="/logout"><button class="of-text-action" type="submit">Logga ut</button></form></div>')
      : workspaceTeamChoice(team, false)) + '</details>';
  const training = todaysPasses.length ? workspaceTodayPasses(todaysPasses) : '';
  const match = todayMatch ? '<section class="of-home-panel of-home-match"><h2>Match idag</h2>'
    + '<h3>' + esc(todayMatch.oppName ? 'Mot ' + todayMatch.oppName : 'Planerad match') + '</h3>'
    + '<p>' + [todayMatch.time, todayMatch.home].filter(Boolean).map(esc).join(' · ') + '</p>'
    + '<button type="button" class="btn primary" data-a="workspaceMatchDay" data-id="' + esc(todayMatch.id) + '">Öppna Matchdagen</button></section>' : '';
  const finished = finishedPass ? '<section class="of-home-panel of-home-finished"><h2>Träningen är genomförd</h2>'
    + '<p>' + esc(finishedPass.name) + '</p><button type="button" class="of-text-action" data-a="'
    + (finishedPass.refl?.done ? 'openSess' : 'reflStart') + '" data-id="' + esc(finishedPass.id) + '">'
    + (finishedPass.refl?.done ? 'Öppna passet' : 'Reflektera över passet') + '</button></section>' : '';
  const empty = showComposer ? '<section class="of-home-panel of-home-empty"><div class="of-panel-head"><div><span class="of-eyebrow">Skapa ett pass</span><h2>Välj hur du vill börja</h2></div></div>'
    + '<div class="of-quick">'
    + '<button type="button" class="of-quick-item of-quick-main" data-a="workspaceOpenComposer"><span class="of-quick-ic">' + workspaceIcon(1) + '</span><span><b>Snabbt pass</b><small>Skriv fokus – appen väljer övningar ur banken</small></span></button>'
    + '<button type="button" class="of-quick-item" data-a="newPass"><span class="of-quick-ic">+</span><span><b>Tomt pass</b><small>Bygg själv, block för block</small></span></button>'
    + '<button type="button" class="of-quick-item" data-a="view" data-v="bank"><span class="of-quick-ic">' + workspaceIcon(2) + '</span><span><b>Från övningsbanken</b><small>' + BANK.length.toLocaleString('sv-SE') + ' övningar att välja bland</small></span></button>'
    + '</div>' + workspaceComposer(false) + '</section>' : '';
  const matchFirst = todayMatch?.time && todaysPasses[0] && todayMatch.time < (todaysPasses[0].time || '99:99');
  const later = [
    ...upcomingPasses.filter(s => s.date > today).slice(0, 3).map(s => ['Träning', s.name, s.date, s.time, 'openSess', s.id]),
    ...matches.filter(m => m.date > today && !m.live?.ended).slice(0, 2).map(m => ['Match', m.oppName ? 'Mot ' + m.oppName : 'Planerad match', m.date, m.time, 'openMatch', m.id]),
  ].sort((x, y) => x[2].localeCompare(y[2]) || (x[3] || '').localeCompare(y[3] || '')).slice(0, 4);
  const upcoming = '<section class="of-home-panel of-home-upcoming2"><div class="of-panel-head"><div><span class="of-eyebrow">Planerat</span><h2>Kommande</h2></div>'
    + '<button type="button" class="of-text-action" data-a="view" data-v="plan">Planering</button></div>'
    + (later.length ? '<ul class="of-up-list">' + later.map(([kind, name, date, time, action, id]) =>
      '<li><button type="button" data-a="' + action + '" data-id="' + esc(id) + '"><span class="of-up-date"><b>' + esc(workspaceDate(date, { day: 'numeric' })) + '</b>'
      + esc(workspaceDate(date, { month: 'short' }).replace('.', '')) + '</span><span class="of-up-text"><small class="of-up-kind' + (kind === 'Match' ? ' is-match' : '') + '">' + kind
      + (time ? ' · ' + esc(time) : '') + ' · ' + esc(workspaceDate(date, { weekday: 'long' })) + '</small><strong>' + esc(name) + '</strong></span></button></li>').join('') + '</ul>'
      : '<p class="of-muted-note">Inga kommande träningar eller matcher. Planera veckan så ser du dem här.</p>')
    + '</section>';
  const week = '<section class="of-home-panel of-week" aria-label="Veckan"><div class="of-panel-head"><div><span class="of-eyebrow">Vecka ' + workspaceWeekNo(today) + '</span><h2>Veckan</h2></div><span>' + esc(workspaceDate(weekDays[0], { day: 'numeric', month: 'short' }) + ' – ' + workspaceDate(weekDays[6], { day: 'numeric', month: 'short' })) + '</span></div><div class="of-week-days">'
    + weekDays.map(d => {
      const ps = passes.filter(s => s.date === d && s.blocks.length && (!team || !s.teamId || s.teamId === team.id));
      const ms = matches.filter(m => m.date === d);
      const label = workspaceDate(d, { weekday: 'long', day: 'numeric', month: 'long' }) + (ps.length ? ', ' + ps.length + ' pass' : '') + (ms.length ? ', match' : '');
      return '<button type="button" class="of-day' + (d === today ? ' is-today' : '') + (d < today ? ' is-past' : '') + '" data-a="workspaceDay" data-d="' + d + '" aria-label="' + esc(label) + '">'
        + '<small>' + esc(workspaceDate(d, { weekday: 'short' }).replace('.', '')) + '</small><b>' + esc(workspaceDate(d, { day: 'numeric' })) + '</b>'
        + '<span class="of-day-marks">' + ps.map(s => '<i class="' + (s.completedAt ? 'done' : 'pass') + '"></i>').join('') + ms.map(() => '<i class="match"></i>').join('') + '</span></button>';
    }).join('') + '</div><p class="of-week-legend"><span><i class="pass"></i>Träning</span><span><i class="done"></i>Genomförd</span><span><i class="match"></i>Match</span></p></section>';

  return '<div class="of-home of-home2">' + header + teamRow + '<div class="of-home-grid"><div class="of-home-main">'
    + (matchFirst ? match + training : training + match) + finished + empty + week
    + (!showComposer ? workspaceComposer(false) : '') + '</div><aside class="of-home-side">' + upcoming + workspaceTip() + '</aside></div></div>';
}

function workspaceWeek(today) {
  const d = new Date(today + 'T12:00'); const shift = (d.getDay() + 6) % 7; d.setDate(d.getDate() - shift);
  return Array.from({ length: 7 }, (_, i) => { const x = new Date(d); x.setDate(d.getDate() + i);
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); });
}
function workspaceWeekNo(date) {
  const d = new Date(date + 'T12:00'); d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7);
  const w1 = new Date(d.getFullYear(), 0, 4);
  return 1 + Math.round(((d - w1) / 864e5 - 3 + (w1.getDay() + 6) % 7) / 7);
}
function workspaceGreeting() {
  const h = new Date().getHours();
  return h < 5 ? 'God natt' : h < 10 ? 'God morgon' : h < 12 ? 'God förmiddag' : h < 18 ? 'God eftermiddag' : 'God kväll';
}
let workspaceTipShift = 0;
function workspaceTip() {
  const team = clubTeam();
  const n = ST.n || 12;
  const all = BANK.filter(b => OF_FILM_POSTERS[b.id]);
  if (!all.length) return '';
  const fit = all.filter(b => FITS(b, n));
  let pool = fit.length >= 10 ? fit : all;
  const tp = teamProfile();
  if (tp) {
    /* Bara övningar som passar lagets ålder och spelform – annars står det inte "passar" */
    const ok = all.filter(b => profOk(b, tp) && aldersOk(b, tp.team)).sort((a, b) => profScore(b, tp) - profScore(a, tp) || a.id.localeCompare(b.id));
    if (ok.length) pool = ok.slice(0, Math.max(Math.min(6, ok.length), Math.ceil(ok.length * 0.5)));
  }
  const day = Math.floor(new Date(todayStr() + 'T12:00').getTime() / 864e5);
  const b = pool[((day * 37 + workspaceTipShift) % pool.length + pool.length) % pool.length];
  const ex = bankToEx(b); const id = esc(ex.id);
  const range = b.min === b.max ? b.min : b.min + '–' + b.max;
  return '<section class="of-home-panel of-tip"><div class="of-panel-head"><div><span class="of-eyebrow">Tips</span><h2>Dagens övning</h2></div>'
    + '<button type="button" class="of-text-action" data-a="workspaceTipNext">Visa en annan</button></div>'
    + '<button type="button" class="of-tip-media" data-a="open" data-id="' + id + '" aria-label="Visa övningen ' + esc(b.name) + '">'
    + '<span class="of-crop"><img data-skydd-src="' + esc(skyddName(OF_FILM_POSTERS[b.id])) + '" alt="" width="720" height="720"></span><span class="of-tip-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button>'
    + '<div class="of-tip-body"><span class="of-exercise-stage">' + esc(b.stage || catName(catOf(b))) + '</span>'
    + '<h3>' + esc(b.name) + '</h3><p>' + range + ' spelare' + (b.ages ? ' · ' + esc(b.ages) : '') + (tp && profOk(b, tp) && aldersOk(b, tp.team) ? ' · passar ' + esc(tp.team.name.replace(/^U\d+ – /, '')) : '') + '</p>'
    + '<div class="of-tip-actions"><button type="button" class="btn primary" data-a="open" data-id="' + id + '">Se filmen</button>'
    + '<button type="button" class="btn" data-a="addTo" data-id="' + id + '">Lägg i pass</button></div></div></section>';
}

function workspaceComposer(primary) {
  const busy = Boolean(BUILD?.busy);
  return '<details class="of-home-composer' + (primary ? ' of-home-composer-primary' : '') + '"' + (busy || BUILD?.err ? ' open' : '') + '>'
    + '<summary>' + (busy ? 'Bygger passet …' : 'Skapa träningspass') + '</summary>'
    + '<form class="of-form" id="of-pass-form">'
    + '<label>Träningsfokus<textarea id="of-focus" name="focus" rows="2" maxlength="300" minlength="3" required placeholder="Till exempel: spela ut från målvakten.">' + esc(ST.pq || '') + '</textarea></label>'
    + '<div class="of-examples" aria-label="Förslag på träningsfokus">' + EXAMPLES.slice(0, 3).map(x =>
      '<button type="button" data-a="workspaceExample" data-v="' + esc(x) + '">' + esc(x) + '</button>').join('') + '</div>'
    + (() => { const t = clubTeam(); return '<p class="small muted of-defaults">' + (t ? (() => { const d = supOf(t) || {}; const same = d.n === ST.n && (d.durDef || 75) === (ST.passDur || 75); return 'Förval från <b>' + esc(t.name) + '</b>: ' + (d.n || ST.n) + ' spelare, ' + (d.durDef || 75) + ' min. ' + (same ? 'Ändra nedan om det är annorlunda i dag.' : 'Du har ändrat till ' + ST.n + ' spelare och ' + (ST.passDur || 75) + ' min. <button type="button" class="of-text-action" data-a="workspaceTeamDefaults">Återställ lagets förval</button>'); })() : 'Inget lag valt. Välj lag så fylls lagets antal spelare och passlängd i automatiskt.') + '</p>'; })()
    + '<div class="of-inputs"><label>Spelare totalt<input name="players" type="number" inputmode="numeric" min="2" max="40" required value="' + ST.n + '"></label>'
    + '<label>Målvakter<input name="keepers" type="number" inputmode="numeric" min="0" max="' + Math.max(0, ST.n - 2) + '" required value="' + ST.gk + '"></label>'
    + '<label>Längd<select name="duration">' + [...new Set([60, 75, 90, ST.passDur || 75])].sort((a, b) => a - b).map(minutes =>
      '<option value="' + minutes + '"' + (minutes === (ST.passDur || 75) ? ' selected' : '') + '>' + minutes + ' min</option>').join('') + '</select></label></div>'
    + '<div class="of-submit"><button class="btn primary" type="submit"' + (busy ? ' disabled' : '') + '>' + (busy ? 'Bygger passet …' : 'Bygg passet') + '</button>'
    + '<button class="of-text-action" type="submit" name="mode" value="empty" formnovalidate>Börja med ett tomt pass</button></div>'

    + (BUILD?.err ? '<p role="alert" class="of-error">' + esc(BUILD.err) + '</p>' : '') + '</form></details>';
}

const skyddName = p => String(p || '').replace(/^assets\//, '').replace(/\?.*$/, '');
function workspaceBlockThumb(ex) {
  const id = ex?.basedOn || (String(ex?.id || '').startsWith('bank-') ? String(ex.id).slice(5) : '');
  if (id && OF_FILM_POSTERS[id]) return '<span class="of-crop"><img data-skydd-src="' + esc(skyddName(OF_FILM_POSTERS[id])) + '" alt="" width="720" height="720"></span>';
  try { return '<span class="of-crop of-crop-svg">' + thumbSVG(ex) + '</span>'; } catch (e) { return '<span class="of-crop of-crop-svg"></span>'; }
}
function workspaceTodayPasses(passes) {
  const kindName = k => (KINDS.find(x => x[0] === k) || KINDS[1])[1];
  const passCard = (s, lead) => {
    const meta = sessTotal(s) + ' min · ' + (s.players || ST.n) + ' spelare · ' + sessionGoalkeepers(s, s.players || ST.n) + ' MV';
    return '<article class="of-pass-hero' + (lead ? '' : ' is-small') + '"><div class="of-pass-top"><div><span class="of-eyebrow">Dagens träning' + (s.time ? ' <i aria-hidden="true">·</i> ' + esc(s.time) : '') + '</span>'
      + '<h2>' + esc(s.name) + '</h2><p>' + meta + '</p></div>'
      + '<div class="of-pass-actions"><button type="button" class="of-pass-run" data-a="workspaceRun" data-id="' + esc(s.id) + '" aria-label="Kör passet: ' + esc(s.name) + '"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>Kör passet</button>'
      + '<button type="button" class="of-pass-link" data-a="openSess" data-id="' + esc(s.id) + '">Öppna</button>'
      + '<button type="button" class="of-pass-link" data-a="workspaceAttendance" data-id="' + esc(s.id) + '">Spelarantal</button></div></div>'
      + (lead && s.blocks.length ? '<ol class="of-pass-blocks">' + s.blocks.map((bl, i) => '<li><button type="button" data-a="openSess" data-id="' + esc(s.id) + '" aria-label="' + esc((bl.ex?.name || '') + ', ' + bl.min + ' minuter') + '">'
        + workspaceBlockThumb(bl.ex) + '<span class="of-pass-bl"><small>' + String(i + 1).padStart(2, '0') + ' · ' + esc(kindName(bl.kind)) + ' · ' + bl.min + ' min</small><strong>' + esc(bl.ex?.name || 'Övning') + '</strong></span></button></li>').join('') + '</ol>' : '')
      + '</article>';
  };
  return '<section class="of-home-passlist2">' + passCard(passes[0], true)
    + (passes.length > 1 ? '<details class="of-home-more"><summary>Fler pass idag (' + (passes.length - 1) + ')</summary>'
      + '<div>' + passes.slice(1).map(p => passCard(p, false)).join('') + '</div></details>' : '') + '</section>';
}

function workspaceTools() {
  const tools = [
    ['draw', 'Rita egen övning', 'Placera spelare, mål och koner. Visa hur övningen går till.', NAV_IC.draw],
    ['saved', 'Sparade övningar', 'Hitta dina favoriter och dina egna övningar.', NAV_IC.saved],
    ...(NO_AI ? [] : [['make', 'Övningar och progressioner', 'Ta fram övningar i flera steg utifrån spelskede och ålder.', NAV_IC.make]]),
    ['plan', ofIsJfa() ? 'Läroplan och säsong' : 'Säsongsplan', ofIsJfa() ? 'Se ålderskort och planera träningsperioder.' : 'Planera träningsperioder vecka för vecka.', workspaceIcon(1)],
  ];
  return workspaceTop('Verktyg', 'Övningsfabriken') + '<div class="of-tools-grid">'
    + tools.map(([view, label, text, icon]) => '<button type="button" class="of-card of-tool" data-a="' + (view === 'plan' ? 'workspaceCurriculum' : 'view')
      + '" data-v="' + view + '"><span class="of-card-icon" aria-hidden="true">' + icon + '</span><strong>' + label + '</strong><span>' + text + '</span></button>').join('')
    + '</div>'
    + '<button type="button" class="of-card of-tool of-tool-acc" data-a="ofAccount"><span class="of-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg></span><strong>Konto och klubb</strong>'
    + '<span data-moln-line-tools>' + (window.OF_ACCESS?.clubs?.some(c => c.role === 'owner') ? 'Klubbadministration: bjud in och ta bort tränare, se platser och enheter.' : window.OF_MOLN?.state.user ? 'Inloggad som ' + esc(OF_MOLN.state.user.email) : 'Logga in så sparas dina pass på alla enheter.') + '</span></button>'
    + '<button type="button" class="of-card of-tool" data-a="dataInfo"><span class="of-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg></span><strong>Så sparas dina data</strong><span>Vad som finns på ditt konto, vad som bara finns på enheten och vem som ser vad.</span></button>';
}

const renderWorkspacePage = render;
render = function () {
  const app = $('#app');
  if (ST.view === 'dev' && !devOk()) ST.view = 'today';
  if (window.OF_GRIND && !OF_GRIND.allowed(ST.view)) { app.innerHTML = ''; OF_GRIND.show(); return; }
  if (ST.view === 'today' || ST.view === 'tools' || ST.view === 'dev') {
    app.className = 'wrap of-workspace';
    app.innerHTML = ST.view === 'today' ? workspaceToday() : ST.view === 'dev' ? (window.OF_DEV ? OF_DEV.html() : '<p>Laddar …</p>') : workspaceTools();
    renderNav();
    if (ST.view === 'dev') window.OF_DEV?.mount();
    return;
  }
  renderWorkspacePage();
};

Object.assign(A, {
  workspaceSkipTeam: () => {
    if (IS_OPEN && SIGNED_IN_TEAM) { location.assign('app.html?utan-lag=1'); return; }
    if (SIGNED_IN_TEAM) return;
    ST.team = '';
    ST.bankJ = { t: '', sf: '' };
    ST.workspaceTeamChoice = true;
    persist();
    render();
    $('.of-home-composer summary')?.focus();
  },
  workspaceCompose: () => {
    ST.workspaceTeamChoice = true;
    A.view({ dataset: { v: 'today' } });
    const composer = $('.of-home-composer');
    if (composer) { composer.open = true; $('#of-focus')?.focus(); }
  },
  workspaceAttendance: el => {
    const pass = SESS[el.dataset.id];
    if (!pass || pass.removed) return;
    const keepExpanded = Boolean(el.closest('.of-home-more')?.open);
    openAttendance(pass, () => {
      if (ST.view !== 'today') return;
      render();
      const more = $('.of-home-more');
      if (more && keepExpanded) more.open = true;
      Array.from(document.querySelectorAll('[data-a="workspaceAttendance"]'))
        .find(button => button.dataset.id === pass.id)?.focus();
    });
  },
  workspaceMatchDay: el => {
    const match = MX.matches[el.dataset.id];
    if (!match || match.removed) return;
    A.openMatch(el);
    if (MOPEN === match.id) A.liveOpen();
  },
  workspaceRun: el => {
    const pass = SESS[el.dataset.id];
    if (!pass || pass.removed || !pass.blocks.length) return;
    openSess(pass.id);
    runStart(pass.id);
  },
  workspaceFinish: () => {
    if (!RUN?.done) return;
    const pass = SESS[RUN.sid];
    if (!pass || RUN.i !== pass.blocks.length - 1) return;
    pass.completedAt = Date.now();
    saveSess(pass);
    runClose();
    render();
    toast('Passet är markerat som genomfört.');
  },
  workspaceOpenComposer: () => {
    const d = $('.of-home-composer'); if (!d) return;
    d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => $('#of-focus')?.focus({ preventScroll: true }), 250);
  },
  ofAccount: () => window.OF_KONTO?.open(),
  workspaceAllAges: el => { ST.workspaceBankAllAges = el.dataset.v === '1'; workspaceBankLimit = BANK_PAGE_SIZE; persist(); render(); },
  workspaceTeamToggle: () => {
    if (window.OF_GRIND?.pickTeam && OF_GRIND.pickTeam()) return;
    const go = () => { const d = $('.of-team-drawer'); if (!d) return; d.open = !d.open; if (d.open) { d.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => d.querySelector('select,a,button:not(summary)')?.focus({ preventScroll: true }), 250); } };
    if (ST.view !== 'today') { A.view({ dataset: { v: 'today' } }); setTimeout(go, 50); } else go();
  },
  workspaceTipNext: () => { workspaceTipShift++; render(); $('.of-tip [data-a="workspaceTipNext"]')?.focus(); },
  workspaceDay: el => {
    const d = el.dataset.d;
    const p = sessList().find(s => s.date === d && s.blocks.length);
    if (p) { A.openSess({ dataset: { id: p.id } }); return; }
    const m = matchList().find(x => x.date === d);
    if (m) { A.openMatch({ dataset: { id: m.id } }); return; }
    A.view({ dataset: { v: 'plan' } });
  },
  workspaceExample: el => {
    const field = $('#of-focus');
    if (field) { field.value = el.dataset.v; field.focus(); }
  },
  workspaceCurriculum: () => {
    ST.planSub = ofIsJfa() ? 'lp' : 'season';
    A.view({ dataset: { v: 'plan' } });
  },
});
document.addEventListener('input', e => {
  const form = e.target.form;
  if (form?.id !== 'of-pass-form' || e.target.name !== 'players') return;
  const keepers = form.elements.keepers;
  keepers.max = Math.max(0, form.elements.players.valueAsNumber - 2) || 0;
  if (+keepers.value > +keepers.max) keepers.value = keepers.max;
});
['change', 'input'].forEach(ev => document.addEventListener(ev, e => {
  const form = e.target.form;
  if (form?.id !== 'of-home-team-form' || e.target.name !== 'club') return;
  const hasClub = CLUB_NAMES.includes(e.target.value);
  if (form.dataset.club === (hasClub ? e.target.value : '')) return; form.dataset.club = hasClub ? e.target.value : '';
  const team = form.elements.team;
  team.innerHTML = workspaceTeamOptions(hasClub ? e.target.value : '');
  team.disabled = !hasClub;
  form.querySelector('[type="submit"]').disabled = !hasClub;
}));
document.addEventListener('submit', e => {
  const form = e.target;
  if (form.id === 'of-home-team-form') {
    e.preventDefault();
    if (SIGNED_IN_TEAM && !IS_OPEN) return;
    const team = CLUB_TEAMS.find(t => t.club === form.elements.club.value && t.id === form.elements.team.value);
    if (!team) return;
    if (IS_OPEN) { location.assign('app.html?team=' + encodeURIComponent(team.id)); return; }
    if (ST.team !== team.id) {
      applyTeam(team);
      ST.lpAge = Math.max(8, Math.min(17, team.u));
      ST.bankJ = { t: team.id, sf: '' };
    }
    ST.workspaceTeamChoice = true;
    persist();
    render();
    ($('.of-home-team summary') || $('.of-home-composer summary'))?.focus();
    return;
  }
  if (form.id !== 'of-pass-form') return;
  e.preventDefault();
  if (BUILD?.busy) return;
  const empty = e.submitter?.value === 'empty';
  const q = form.elements.focus.value.trim();
  if (!empty && q.length < 3) { toast('Beskriv kort vad ni behöver träna.'); form.elements.focus.focus(); return; }
  const n = form.elements.players.valueAsNumber, gk = form.elements.keepers.valueAsNumber;
  if (!Number.isInteger(n) || n < 2 || n > 40 || !Number.isInteger(gk) || gk < 0 || gk > n - 2) {
    toast('Ange 2–40 spelare och minst två utespelare.');
    return;
  }
  ST.n = n;
  ST.gk = gk;
  ST.pq = q;
  ST.passDur = Number(form.elements.duration.value);
  persist();
  if (empty) { A.newPass(); return; }
  buildSession(q).catch(error => {
    console.error('Kunde inte bygga passet', error);
    BUILD = { err: 'Passet kunde inte byggas. Försök igen.' };
    render();
  });
});

/* Övningsbanken: sök, filtrera och lägg till direkt från resultatet. */
const BANK_PAGE_SIZE = 24;
let workspaceBankLimit = BANK_PAGE_SIZE;
const workspaceBankOptions = (items, selected) => items.map(([key, label]) =>
  '<option value="' + esc(key) + '"' + (key === selected ? ' selected' : '') + '>' + esc(label) + '</option>').join('');

const WS_BANK_MEMO = { key: '', list: null };
function workspaceBankCards() {
  const q = (ST.bankQ || '').trim();
  const profile = ST.workspaceBankAllAges ? null : (teamProfile() || bankProf());
  const category = ST.bankCat || 'all';
  const stage = ST.workspaceBankStage || '';
  /* Prestanda: filtrering och sortering av hela banken sparas tills något filter ändras */
  const memoKey = [q, category, stage, ST.workspaceBankFit ? ST.n : '', ST.n, ST.bankLand || '', ST.lpF || '', profile ? [profile.u, profile.sf, profile.label] : '-', BANK.length].join('|');
  let matches = WS_BANK_MEMO.key === memoKey ? WS_BANK_MEMO.list : null;
  if (!matches) {
    const pool = BANK.filter(b => (category === 'all' || catOf(b) === category)
      && (!stage || b.stage === stage)
      && (!profile || q || profOk(b, profile))
      && (!ST.workspaceBankFit || FITS(b, ST.n))
      && (!ST.bankLand || ST.bankLand === 'all' || landOf(b) === ST.bankLand)
      && (!ST.lpF || [...lpTags(b).fard, ...lpTags(b).spel].includes(ST.lpF)));
    if (q) matches = searchBank(q, pool, pool.length);
    else {
      const sc = new Map(pool.map(b => [b, [Number(FITS(b, ST.n)), profile ? profScore(b, profile) : 0, Number(b.src === 'svb')]]));
      matches = pool.sort((a, b) => { const A = sc.get(a), B = sc.get(b); return B[0] - A[0] || B[1] - A[1] || A[2] - B[2]; });
    }
    WS_BANK_MEMO.key = memoKey; WS_BANK_MEMO.list = matches;
  }
  const tpAll = teamProfile();
  const ageNote = tpAll ? '<div class="of-bank-age">' + (profile
      ? '<span><b>Anpassat för ' + esc(tpAll.label) + '</b> · ' + esc(sfOf(tpAll.sf)?.[1] || '') + ' · bäst lämpade först</span><button type="button" class="of-text-action" data-a="workspaceAllAges" data-v="1">Visa alla åldrar</button>'
      : '<span>Visar övningar för alla åldrar</span><button type="button" class="of-text-action" data-a="workspaceAllAges" data-v="0">Anpassa efter ' + esc(tpAll.label) + '</button>') + '</div>' : '';
  const cards = matches.slice(0, workspaceBankLimit).map(b => {
    const exercise = bankToEx(b);
    const id = esc(exercise.id);
    const range = b.min === b.max ? b.min : b.min + '–' + b.max;
    const starred = Boolean(SAVED[exercise.id] && !SAVED[exercise.id].removed);
    const label = esc(exercise.name);
    const state = exerciseAnimationState(exercise).level;
    const media = OF_EXERCISE_FILM_IDS.has(b.id) ? 'Övningsfilm' : state === 'bild' ? (typeof SAM_ANIM !== 'undefined' && SAM_ANIM.has(b.id) ? 'Ritad övning + animation' : 'Ritad övning') : state === 'reviewed' ? 'Genomgången animation'
      : state === 'schematic' ? 'Schematisk animation' : state === 'text' ? 'Textinstruktion' : 'Visas i animation';
    const hasDiagram = state !== 'text';
    return '<article class="of-exercise"><div class="of-exercise-visual' + (hasDiagram ? '' : ' of-exercise-cover') + '">'
      + '<button type="button" class="of-exercise-preview" data-a="open" data-id="' + id + '" aria-label="Öppna ' + label + '">'
      + (hasDiagram ? thumbSVG(exercise) : '<span class="of-cover-icon" aria-hidden="true">' + workspaceIcon(2) + '</span>') + '</button>'
      + '<button type="button" class="of-exercise-save" data-a="workspaceBankFavorite" data-id="' + id + '" aria-pressed="' + starred + '" aria-label="Favorit: ' + label + '">' + (starred ? '★' : '☆') + '</button></div>'
      + '<div class="of-exercise-body"><span class="of-exercise-stage">' + esc(b.stage || catName(catOf(b))) + '</span>'
      + '<h2><button type="button" data-a="open" data-id="' + id + '">' + label + '</button></h2>'
      + '<p>' + range + ' spelare · ' + esc(b.ages || 'Alla åldrar') + '</p>'
      + '<p class="of-exercise-source' + (state === 'reviewed' ? ' of-exercise-reviewed' : '') + '">' + media + '</p>'
      + '<button type="button" class="btn of-exercise-add" data-a="addTo" data-id="' + id + '" aria-label="Lägg till ' + label + ' i pass">Lägg i pass</button></div></article>';
  });
  return ageNote + '<p class="of-bank-count" role="status">' + matches.length + (matches.length === 1 ? ' övning' : ' övningar') + (q ? ' för ”' + esc(q) + '” <button type="button" class="of-text-action" data-a="workspaceBankClearQ">Rensa sökningen</button>' : profile ? ' av ' + BANK.length.toLocaleString('sv-SE') : '') + '</p>'
    + (matches.length ? '<div class="of-bank-grid">' + cards.join('') + '</div>'
      : '<div class="of-card"><h2>Inga övningar matchar</h2><p>Prova ett annat sökord eller välj färre filter.</p>'
        + '<button type="button" class="of-text-action" data-a="workspaceBankReset">Rensa sökning och filter</button></div>')
    + (matches.length > workspaceBankLimit ? '<button class="btn of-bank-more" type="button" data-a="workspaceBankMore">Visa fler övningar</button>' : '');
}

bankHTML = function () {
  const selection = bankSel();
  const card = lpCard(lpAge());
  const curriculum = [...new Set([...Object.keys(card.prioritet_fardighet), ...Object.keys(card.prioritet_spelkoncept)])];
  const stages = [...new Set(Object.values(PHASES).flatMap(phase => phase.stages || []))];
  const hasFilters = selection.t || selection.sf || ST.lpF || ST.workspaceBankStage || ST.workspaceBankFit
    || (ST.bankCat && ST.bankCat !== 'all') || (ST.bankLand && ST.bankLand !== 'all');
  return '<section class="of-bank"><div class="of-page-heading"><div><h1>Övningsbank</h1><p>Hitta en övning och lägg den direkt i ett pass.</p></div></div>'
    + '<div class="of-bank-toolbar"><div class="of-bank-search"><label for="of-bank-query">Sök övning</label>'
    + '<input type="search" id="of-bank-query" value="' + esc(ST.bankQ || '') + '" maxlength="200" autocomplete="off" placeholder="Till exempel: speluppbyggnad, rondo eller avslut"></div>'
    + '<details class="of-bank-filters"' + (ST.workspaceFiltersOpen ? ' open' : '') + '><summary>Fler filter' + (hasFilters ? ' · Aktiva' : '') + '</summary>'
    + '<div class="of-bank-fields"><label>Skede<select data-bank-field="stage">' + workspaceBankOptions([['', 'Alla skeden'], ...stages.map(stage => [stage, stage])], ST.workspaceBankStage || '') + '</select></label>'
    + '<label>Kategori<select data-bank-field="category">' + workspaceBankOptions([['all', 'Alla kategorier'], ...CATS.map(([k, l]) => [k, l])], ST.bankCat || 'all') + '</select></label>'
    + '<label>Lag eller spelform<select data-bank-field="profile">' + workspaceBankOptions([['', 'Alla lag och spelformer']], '') + (workspaceVisibleTeams().length ? '<optgroup label="' + esc((window.OF_PROFILE?.club?.name || 'Klubbens') + ' – lag') + '">' + workspaceBankOptions(workspaceVisibleTeams().map(t => ['team:' + t.id, t.name]), selection.t ? 'team:' + selection.t : '') + '</optgroup>' : '') + '<optgroup label="Spelform">' + workspaceBankOptions(SPELFORMER.map(([id, label]) => ['form:' + id, label]), selection.sf && !selection.t ? 'form:' + selection.sf : '') + '</optgroup>' + '</select></label>'
    + '<label>Läroplan<select data-bank-field="curriculum">' + workspaceBankOptions([['', 'Alla lärandemål'], ...curriculum.map(k => [k, lpName(k)])], ST.lpF || '') + '</select></label>'
    + '<label class="of-bank-fit"><input type="checkbox" data-bank-field="fit"' + (ST.workspaceBankFit ? ' checked' : '') + '>Passar ' + ST.n + ' spelare</label></div>'
    + '<p class="small muted of-bank-hint">Filtren gäller samtidigt: en övning visas bara om den passar alla val. Sökordet söker inom de valda filtren.</p>'
    + '<button class="of-text-action" type="button" data-a="workspaceBankReset">Rensa sökning och filter</button></details></div>'
    + '<div id="of-bank-results">' + workspaceBankCards() + '</div></section>';
};

function refreshWorkspaceBank() {
  const results = $('#of-bank-results');
  if (results) results.innerHTML = workspaceBankCards();
}

let workspaceBankDelay;
document.addEventListener('input', event => {
  if (event.target.id !== 'of-bank-query') return;
  ST.bankQ = event.target.value;
  workspaceBankLimit = BANK_PAGE_SIZE;
  clearTimeout(workspaceBankDelay);
  workspaceBankDelay = setTimeout(() => { persist(); refreshWorkspaceBank(); }, 140);
});
document.addEventListener('change', event => {
  const field = event.target.dataset?.bankField;
  if (!field) return;
  const value = event.target.value;
  if (field === 'stage') ST.workspaceBankStage = value;
  if (field === 'category') ST.bankCat = value;
  if (field === 'profile') {
    const [type, id] = value.split(':');
    ST.bankJ = { t: type === 'team' ? id : '', sf: type === 'form' ? id : '' };
  }
  if (field === 'curriculum') ST.lpF = value;
  if (field === 'country') ST.bankLand = value;
  if (field === 'fit') ST.workspaceBankFit = event.target.checked;
  if (field === 'insp') ST.bankInsp = event.target.checked;
  ST.workspaceFiltersOpen = true;
  workspaceBankLimit = BANK_PAGE_SIZE;
  persist();
  render();
  $('[data-bank-field="' + field + '"]')?.focus();
});
document.addEventListener('toggle', event => {
  if (!event.target.classList?.contains('of-bank-filters') || !event.target.isConnected) return;
  ST.workspaceFiltersOpen = event.target.open;
  persist();
}, true);
Object.assign(A, {
  workspaceBankReset: () => {
    ST.bankQ = ST.lpF = ST.workspaceBankStage = '';
    ST.bankCat = ST.bankLand = 'all';
    ST.bankJ = { t: '', sf: '' };
    ST.workspaceBankFit = false;
    workspaceBankLimit = BANK_PAGE_SIZE;
    persist();
    render();
    $('#of-bank-query')?.focus();
  },
  workspaceBankMore: () => {
    const firstNew = workspaceBankLimit;
    workspaceBankLimit += BANK_PAGE_SIZE;
    refreshWorkspaceBank();
    document.querySelectorAll('.of-exercise-preview')[firstNew]?.focus();
  },
  workspaceBankFavorite: el => {
    const id = el.dataset.id;
    A.fav(el);
    const replacement = Array.from(document.querySelectorAll('[data-a="workspaceBankFavorite"]')).find(button => button.dataset.id === id);
    replacement?.focus();
  },
});

const coachSync = PERSONAL_COACH ? {
  sessions: { version: 0 },
  matches: { version: 0 },
} : null;
function coachSyncURL(kind = '') {
  return '/coach/api/plans?team=' + encodeURIComponent(SIGNED_IN_TEAM) + '&kind=' + kind;
}
function coachSyncNotice() {
  const status = document.getElementById('coach-sync');
  if (!status) return;
  const states = Object.values(coachSync);
  const conflict = states.some(state => state.error === 'conflict');
  const error = states.some(state => state.error === 'error');
  status.textContent = conflict ? 'En annan tränare har sparat. Dina senaste ändringar finns i ett lokalt utkast.'
    : error ? 'Ändringarna ligger i ett lokalt utkast. Synkningen försöker igen.'
    : states.some(state => state.pending) ? 'Sparar för laget …' : 'Planeringen är sparad för laget.';
  if (conflict) {
    const download = document.createElement('button');
    download.type = 'button';
    download.className = 'of-text-action';
    download.textContent = 'Hämta utkast';
    download.onclick = () => {
      const data = Object.fromEntries(Object.entries(coachSync).filter(([, state]) => state.pending).map(([kind, state]) => [kind, JSON.parse(state.pending)]));
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      const link = document.createElement('a'); link.href = url; link.download = 'ovningsfabriken-utkast.json'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    const latest = document.createElement('button');
    latest.type = 'button';
    latest.className = 'of-text-action';
    latest.textContent = 'Öppna lagets senaste version';
    latest.onclick = () => {
      for (const [kind, state] of Object.entries(coachSync)) if (state.error === 'conflict') {
        localStorage.removeItem(workspaceStorageKey('of-coach-pending-' + kind));
      }
      location.reload();
    };
    status.append(' ', download, ' ', latest);
  }
}

function queueCoachSync(kind, data) {
  if (!coachSync) return;
  const state = coachSync[kind];
  state.pending = JSON.stringify(data);
  try { localStorage.setItem(workspaceStorageKey('of-coach-pending-' + kind), JSON.stringify({ version: state.version, pending: state.pending })); } catch {}
  clearTimeout(state.timer);
  state.timer = setTimeout(() => flushCoachSync(kind), 450);
  coachSyncNotice();
}

async function flushCoachSync(kind) {
  const state = coachSync[kind];
  if (state.busy || state.error === 'conflict' || !state.pending) return;
  const pending = state.pending;
  state.busy = true;
  try {
    const response = await fetch(coachSyncURL(kind), {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ version: state.version, data: JSON.parse(pending) }),
    });
    if (response.status === 409 || response.status === 403) { state.error = 'conflict'; return; }
    if (!response.ok) throw new Error('Sync failed');
    state.version = (await response.json()).version;
    state.error = '';
    const key = workspaceStorageKey('of-coach-pending-' + kind);
    if (state.pending === pending) { state.pending = ''; localStorage.removeItem(key); }
    else localStorage.setItem(key, JSON.stringify({ version: state.version, pending: state.pending }));
  } catch {
    state.error = 'error';
  } finally {
    state.busy = false;
    coachSyncNotice();
    if (state.pending && state.error !== 'conflict') state.timer = setTimeout(() => flushCoachSync(kind), state.error ? 5000 : 100);
  }
}

async function loadCoachPlans() {
  const response = await fetch(coachSyncURL());
  if (!response.ok) throw new Error('Planeringen kunde inte hämtas');
  const rows = await response.json();
  for (const [kind, state] of Object.entries(coachSync)) {
    const row = rows[kind];
    let local;
    try { local = JSON.parse(localStorage.getItem(workspaceStorageKey('of-coach-pending-' + kind)) || 'null'); } catch {}
    state.version = row?.version || 0;
    if (local?.pending) {
      state.pending = local.pending;
      if (local.version !== state.version) state.error = 'conflict';
      else state.timer = setTimeout(() => flushCoachSync(kind), 200);
    }
    const data = state.pending && !state.error ? JSON.parse(state.pending) : row?.data;
    if (kind === 'sessions') SESS = data || {};
    else MX = data || { teams: {}, matches: {}, forms: {} };
  }
  window.addEventListener('online', () => Object.keys(coachSync).forEach(flushCoachSync));
  window.addEventListener('pagehide', () => {
    // Pending changes are already saved locally, and resume the next time this team is opened.
    Object.keys(coachSync).forEach(flushCoachSync);
  });
}
