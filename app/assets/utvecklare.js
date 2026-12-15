/* Övningsfabriken – Utvecklarfliken
 * Syns bara när den slagits på med ?utvecklare=1 (sparas på enheten) eller på localhost.
 * Kräver ingen inloggning. Den använder bara den publika nyckeln, så den kan inte läsa
 * någon annans data – databasens säkerhetsregler (RLS) gäller som vanligt.
 */
(function () {
  'use strict';
  const ERR = [];
  window.addEventListener('error', e => ERR.unshift(new Date().toLocaleTimeString('sv-SE') + ' ' + (e.message || 'Fel') + (e.filename ? ' (' + e.filename.split('/').pop() + ':' + e.lineno + ')' : '')));
  window.addEventListener('unhandledrejection', e => ERR.unshift(new Date().toLocaleTimeString('sv-SE') + ' Promise: ' + (e.reason?.message || e.reason)));
  const g = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const M = () => window.OF_MOLN;
  const nf = new Intl.NumberFormat('sv-SE');
  const KIND = { sess: 'Pass', match: 'Matcher', mxteam: 'Matchlag', mxform: 'Uppställningar', saved: 'Favoriter', settings: 'Inställningar' };
  let lager = null, lagerErr = '', upp = null;
  let drift = null, driftErr = '', backupBusy = false;
  let users = null, usersErr = '', userQ = '';   // alla konton (admin)
  let fb = null, fbErr = '', fbImg = {}, fbVisa = 'oppna';   // feedback från tränarna (admin)   // felbevakning och säkerhetskopior (admin)
  const ago = t => { if (!t) return 'aldrig'; const m = Math.round((Date.now() - new Date(t)) / 6e4); return m < 60 ? m + ' min sedan' : m < 1440 ? Math.round(m / 60) + ' tim sedan' : Math.round(m / 1440) + ' dagar sedan'; };
  const kb = b => b > 1e6 ? (b / 1e6).toFixed(1).replace('.', ',') + ' MB' : Math.round((b || 0) / 1e3) + ' kB';
  let ping = null, cloud = null, cloudErr = '', searchQ = '', adminClubs = null, adminErr = '', newLink = '', newLinkSolo = false;
  const inviteURL = t => location.origin + location.pathname.replace(/[^/]*$/, '') + 'app.html?inbjudan=' + t;
  const inMonth = () => { const d = new Date(); d.setMonth(d.getMonth() + 1); return d.toISOString().slice(0, 10); };
  const inYear = () => { const d = new Date(); d.setFullYear(d.getFullYear() + 1); return d.toISOString().slice(0, 10); };

  const card = (title, eyebrow, body, wide) => '<section class="of-home-panel of-dev-card' + (wide ? ' is-wide' : '') + '"><div class="of-panel-head"><div><span class="of-eyebrow">' + eyebrow + '</span><h2>' + title + '</h2></div></div>' + body + '</section>';
  const rows = (pairs) => '<dl class="of-dev-dl">' + pairs.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + v + '</dd></div>').join('') + '</dl>';
  const ver = (re) => esc((document.querySelector(re)?.getAttribute('src') || document.querySelector(re)?.getAttribute('href') || '').split('?v=')[1] || '–');
  const lsSize = () => { let n = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); n += k.length + (localStorage.getItem(k) || '').length; } } catch (e) { } return n * 2; };

  /* Granskningen (punkt 9): visa aktiv licens, aktivt lag och antal pass för laget, så att lokala och molnsiffror går att förklara */
  function activeLicense() {
    try {
      const c = (window.OF_ACCESS?.clubs || []).find(x => x.active) || (window.OF_ACCESS?.clubs || [])[0];
      if (!c) return '–';
      return esc(c.kind === 'solo' ? 'Egen licens' : c.name) + ' · gäller till ' + esc(c.valid_until || '–');
    } catch (e) { return '–'; }
  }
  function activeTeam() {
    try { const t = typeof clubTeam === 'function' ? clubTeam() : null; return t ? esc(t.name) + ' (' + esc(t.id) + ')' : 'Inget lag valt'; } catch (e) { return '–'; }
  }
  function activeTeamPasses() {
    try {
      const t = typeof clubTeam === 'function' ? clubTeam() : null;
      const list = typeof sessList === 'function' ? sessList() : [];
      const n = t ? list.filter(s => !s.teamId || s.teamId === t.id).length : list.length;
      return nf.format(n) + (t ? ' · för ' + esc(t.name) : ' · alla pass');
    } catch (e) { return '–'; }
  }
  function html() {
    const BANK = g('BANK') || [], FILMS = g('OF_EXERCISE_FILM_IDS') || new Set(), POST = g('OF_FILM_POSTERS') || {};
    const st = M()?.state || {};
    const cols = M()?.collections() || {};
    const theme = document.documentElement.dataset.theme || 'system';
    const top = (g('workspaceTop') || ((t) => '<h1>' + t + '</h1>'))('Utvecklare', 'Bara för dig · syns inte för tränare');

    const version = rows([
      ['Appens JS', '<code>' + ver('script[src*="assets/app-"]') + '</code>'],
      ['CSS', '<code>' + ver('link[href*="workspace.css"]') + '</code>'],
      ['Övningar i banken', nf.format(BANK.length)],
      ['Med film', nf.format(FILMS.size) + ' (' + Math.round(FILMS.size / Math.max(1, BANK.length) * 100) + ' %)'],
      ['Med förhandsbild', nf.format(Object.keys(POST).length)],
      ['Skärm', innerWidth + ' × ' + innerHeight + ' · ' + devicePixelRatio + 'x'],
      ['Nätverk', navigator.onLine ? 'Online' : 'Offline'],
      ['Installerad app', matchMedia('(display-mode: standalone)').matches ? 'Ja' : 'Nej'],
    ]);

    const countRows = Object.keys(KIND).map(k => '<tr><td>' + KIND[k] + '</td><td>' + nf.format(Object.keys(cols[k] || {}).length) + '</td><td>' + (cloud ? nf.format(cloud[k] || 0) : '–') + '</td></tr>').join('');
    const moln = rows([
      ['Databasen', ping ? (ping.ok ? '<span class="of-acc-dot is-ok"></span> Svarar på ' + ping.ms + ' ms' : '<span class="of-acc-dot is-fel"></span> ' + esc(ping.error)) : 'Kontrollerar …'],
      ['Inloggad', st.user ? esc(st.user.email) : 'Nej (appen fungerar ändå, allt sparas lokalt)'],
      ['Synkstatus', esc(st.status || '–') + (st.pending ? ' · ' + st.pending + ' väntar' : '')],
      ['Senast synkad', st.lastSync ? new Date(st.lastSync).toLocaleTimeString('sv-SE') : '–'],
      ['Senaste lyckade hämtning', st.lastOkPull ? new Date(st.lastOkPull).toLocaleString('sv-SE') : 'Ingen ännu i den här sessionen'],
      ['Senaste lyckade uppladdning', st.lastOkPush ? new Date(st.lastOkPush).toLocaleString('sv-SE') : 'Ingen ännu i den här sessionen'],
      ['Senaste synkfel', st.lastError ? esc(st.lastError) : 'Inga'],
      ['Aktiv licens', activeLicense()],
      ['Aktivt lag', activeTeam()],
      ['Pass för aktivt lag (på enheten)', activeTeamPasses()],
    ]) + '<table class="of-dev-table"><thead><tr><th>Data</th><th>På enheten</th><th>I molnet</th></tr></thead><tbody>' + countRows + '</tbody></table>'
      + (cloudErr ? '<p class="of-konto-msg">' + esc(cloudErr) + '</p>' : '')
      + '<div class="of-dev-actions">' + (st.user
        ? '<button class="btn" data-dev="sync">Synka nu</button><button class="btn" data-dev="resync">Full omsynk</button><button class="of-text-action" data-a="ofAccount">Konto</button>'
        : '<button class="btn primary" data-a="ofAccount">Logga in</button>') + '</div>';

    const lokal = rows([
      ['Pass', nf.format(Object.keys(cols.sess || {}).length)],
      ['Matcher', nf.format(Object.keys(cols.match || {}).length)],
      ['Favoriter', nf.format(Object.keys(cols.saved || {}).length)],
      ['Lagringsutrymme', nf.format(Math.round(lsSize() / 1024)) + ' kB'],
    ]) + '<div class="of-dev-actions"><button class="btn" data-dev="export">Exportera som JSON</button>'
      + '<button class="btn" data-dev="testdata">Skapa testvecka</button><button class="btn" data-dev="cleartest">Ta bort testdata</button>'
      + '<button class="of-text-action of-dev-danger" data-dev="wipe">Rensa all lokal data</button></div>';

    const tema = '<div class="of-dev-seg" role="group" aria-label="Tema">' + [['system', 'System'], ['light', 'Ljust'], ['dark', 'Mörkt']].map(([k, l]) =>
      '<button type="button" data-dev="theme" data-v="' + k + '" aria-pressed="' + (theme === k) + '">' + l + '</button>').join('') + '</div>'
      + '<p class="of-muted-note">Gäller bara den här fliken tills sidan laddas om.</p>'
      + '<div class="of-dev-actions"><button class="btn" data-dev="valkomst">Visa välkomsten</button><button class="btn" data-dev="valkomst-ny">Visa som ny tränare</button></div>';

    const search = '<label class="of-dev-search"><span class="sr-only">Söktest</span><input id="of-dev-q" type="search" placeholder="Testa sökningen, t.ex. 3 mot 3" value="' + esc(searchQ) + '"></label><ol class="of-dev-results" id="of-dev-res"></ol>';

    const byStage = {}; BANK.forEach(b => { const k = b.stage || b.phase || 'Övrigt'; const o = byStage[k] = byStage[k] || { n: 0, f: 0 }; o.n++; if (FILMS.has(b.id)) o.f++; });
    const tack = '<table class="of-dev-table"><thead><tr><th>Spelmoment</th><th>Filmer</th><th>Täckning</th></tr></thead><tbody>'
      + Object.entries(byStage).sort((a, b) => b[1].n - a[1].n).map(([k, o]) => '<tr><td>' + esc(k) + '</td><td>' + o.f + ' / ' + o.n + '</td><td><span class="of-dev-bar"><i style="width:' + Math.round(o.f / o.n * 100) + '%"></i></span></td></tr>').join('') + '</tbody></table>';

    const errs = ERR.length ? '<ul class="of-dev-log">' + ERR.slice(0, 30).map(e => '<li>' + esc(e) + '</li>').join('') + '</ul>' : '<p class="of-muted-note">Inga fel sedan sidan laddades.</p>';
    const mlog = (st.log || []).length ? '<ul class="of-dev-log">' + st.log.slice(0, 30).map(e => '<li>' + esc(e) + '</li>').join('') + '</ul>' : '<p class="of-muted-note">Inget har hänt än.</p>';

    const isAdmin = !!window.OF_ACCESS?.admin;
    const lic = !st.user ? '<p class="of-muted-note">Logga in med ditt admin-konto för att skapa och hantera klubblicenser.</p>'
      : !isAdmin ? '<p class="of-muted-note">Ditt konto är inte admin. Kör raden i README (supabase/README.md) för att bli admin.</p>'
      : '<form class="of-dev-lic" data-devform="club"><label>Klubbens namn<input name="name" required minlength="2" placeholder="t.ex. Järfälla FF"></label>'
        + '<div class="of-dev-two"><label>Platser<input name="seats" type="number" min="1" max="500" value="6" required></label><label>Gäller till<input name="valid" type="date" value="' + inYear() + '" required></label></div>'
        + '<label>Klubb i lagkatalogen (ger lag och märke)<input name="catalog" list="of-dev-katalog" placeholder="t.ex. Järfälla FA"></label>'
        + '<datalist id="of-dev-katalog">' + [...new Set((window.OF_SIGN_IN?.teams || []).map(t => t.club))].sort((a, b) => a.localeCompare(b, 'sv')).map(n => '<option value="' + esc(n) + '">').join('') + '</datalist>'
        + '<div class="of-dev-two"><label>Kortnamn (adress ?klubb=)<input name="slug" pattern="[a-z0-9-]{2,30}" placeholder="t.ex. jfa"></label><label>Klubbfärg<input name="color" type="color" value="#16392b"></label></div>'
        + '<button class="btn primary" type="submit">Skapa klubb och ägarlänk</button></form>'
        + '<form class="of-dev-lic" data-devform="solo"><span class="of-eyebrow">Egen licens för en tränare utan klubblicens</span>'
        + '<label>Tränarens namn eller e-post<input name="label" required maxlength="80" placeholder="t.ex. Anna Svensson"></label>'
        + '<div class="of-dev-two"><label>Klubb hen tränar i (valfritt)<input name="home" maxlength="120" placeholder="t.ex. IFK Lilla Byn"></label><label>Gäller till<input name="valid" type="date" value="' + inMonth() + '" required></label></div>'
        + '<p class="of-muted-note">1 plats. Tränaren ser inga andra klubbars lag eller material och kan inte bjuda in kollegor.</p>'
        + '<button class="btn primary" type="submit">Skapa egen licens och länk</button></form>'
        + (newLink ? '<div class="of-dev-link"><span class="of-eyebrow">' + (newLinkSolo ? 'Skicka till tränaren' : 'Skicka till klubbens ansvariga') + '</span><code>' + esc(newLink) + '</code><button class="btn" data-dev="copy" data-url="' + esc(newLink) + '">Kopiera länk</button></div>' : '')
        + (adminErr ? '<p class="of-konto-msg">' + esc(adminErr) + '</p>' : '')
        + (adminClubs ? (adminClubs.length ? '<table class="of-dev-table"><thead><tr><th>Klubb</th><th>Platser</th><th>Enhetsbyten 30 d</th><th>Till</th></tr></thead><tbody>' + adminClubs.map(c =>
          '<tr><td><b>' + esc(c.kind === 'solo' && c.home_club ? c.name + ' (' + c.home_club + ')' : c.name) + '</b>' + (c.kind === 'solo' ? ' <span class="of-dev-tag">egen licens</span>' : '') + '<br><small class="of-muted-note">' + (c.owners.length ? esc(c.owners.join(', ')) : 'Ingen ansvarig än') + '</small><br>'
          + '<button class="of-text-action" data-dev="ownerlink" data-id="' + c.id + '">Ny ägarlänk</button> · <button class="of-text-action" data-dev="extend" data-id="' + c.id + '" data-seats="' + c.seats + '" data-valid="' + c.valid_until + '">+1 år</button>' + (c.kind === 'solo' ? ' · <button class="of-text-action" data-dev="month" data-id="' + c.id + '" data-seats="1" data-valid="' + c.valid_until + '">+1 månad</button>' : ' · <button class="of-text-action" data-dev="seats" data-id="' + c.id + '" data-seats="' + c.seats + '" data-valid="' + c.valid_until + '">Ändra platser</button>'
          + ' · <button class="of-text-action" data-dev="brand" data-id="' + c.id + '" data-name="' + esc(c.name) + '">Profil</button>')
          + ' · <button class="of-text-action" data-dev="devices" data-id="' + c.id + '" data-n="' + (c.devices || 2) + '">Enheter: ' + (c.devices || 2) + '/tränare</button></td>'
          + '<td>' + c.members + ' / ' + c.seats + '</td><td' + ((c.switches30 || 0) >= 10 ? ' class="of-dev-danger" title="Många byten – kan tyda på delat lösenord"' : '') + '>' + (c.switches30 || 0) + '</td><td' + (c.valid_until < new Date().toISOString().slice(0, 10) ? ' class="of-dev-danger"' : '') + '>' + esc(c.valid_until) + '</td></tr>').join('') + '</tbody></table>'
          : '<p class="of-muted-note">Inga klubbar än.</p>') : '<p class="of-muted-note">Hämtar klubbar …</p>');

    const SK = window.OF_SKYDD;
    const skydd = rows([
      ['Appens kod hämtades från', esc(SK?.stats.appKalla || '–')],
      ['Filmlänkar från lagringen', nf.format(SK?.stats.mediaLagring || 0)],
      ['Filmlänkar från öppen reserv', nf.format(SK?.stats.mediaReserv || 0)],
      ['Reserv på GitHub', (SK?.RESERV_MEDIA ? 'Filmer: på' : 'Filmer och bilder: av (bara låst lagring)') + ' · ' + (SK?.RESERV ? 'appkod: på' : 'appkod: av')],
    ]) + (isAdmin ? (lager ? rows([
        ['Filmer och bilder i lagringen', nf.format(lager.media) + ' av ' + nf.format(lager.mediaTotal) + ' (' + nf.format(Math.round(lager.mb)) + ' MB)'],
        ['Appens kod (v ' + esc(lager.v) + ')', lager.app ? 'Finns' : 'Saknas'],
      ]) + '<div class="of-dev-actions"><button class="btn primary" data-dev="upload"' + (upp ? ' disabled' : '') + '>' + (lager.missing ? 'Ladda upp ' + nf.format(lager.missing) + ' saknade filer' : 'Kontrollera igen') + '</button></div>'
        + '<p class="of-muted-note" id="of-dev-upp">' + esc(upp || '') + '</p>'
      : '<p class="of-muted-note">' + esc(lagerErr || 'Kontrollerar lagringen …') + '</p>')
      : '<p class="of-muted-note">Logga in som admin för att ladda upp filer till den låsta lagringen.</p>');

    const adminOk = isAdmin && st.user;
    const E = Object.assign({ total: 0, users: 0, today: 0, groups: [] }, drift?.errors || {}), B = drift?.backup || {};
    if (!Array.isArray(E.groups)) E.groups = [];
    const felbev = !adminOk ? '<p class="of-muted-note">Logga in som admin för att se tränarnas fel.</p>'
      : !drift ? '<p class="of-muted-note">' + esc(driftErr || 'Hämtar …') + '</p>'
      : '<p class="of-dev-big">' + (E.total ? nf.format(E.total) + ' fel från ' + E.users + ' ' + (E.users === 1 ? 'tränare' : 'tränare') + ' de senaste 7 dagarna' + (E.today ? ' · ' + E.today + ' senaste dygnet' : '') : 'Inga fel hos tränarna de senaste 7 dagarna') + '</p>'
        + (E.groups.length ? '<table class="of-dev-table"><thead><tr><th>Fel</th><th>Antal</th><th>Tränare</th><th>Senast</th><th>Var</th></tr></thead><tbody>'
          + E.groups.map(x => '<tr><td><b>' + esc(String(x.message).slice(0, 140)) + '</b>' + (x.source ? '<br><small>' + esc(String(x.source).slice(0, 90)) + '</small>' : '') + '</td><td>' + x.n + '</td><td>' + x.users + '</td><td>' + esc(ago(x.last)) + '</td><td><small>' + esc([(x.views || []).join(', '), (x.versions || []).slice(-2).join(', ')].filter(Boolean).join(' · ')) + '</small></td></tr>').join('')
          + '</tbody></table>' : '')
        + '<div class="of-dev-actions"><button class="btn" data-dev="drift">Uppdatera</button><button class="of-text-action" data-dev="rensafel">Rensa fel äldre än 90 dagar</button></div>'
        + '<p class="of-muted-note">Felen skickas automatiskt från tränarnas appar (bara felmeddelande, vy och appversion – inga pass eller namn). Fel äldre än 90 dagar rensas varje söndag.</p>';
    const oldDl = !B?.last_download || (Date.now() - new Date(B.last_download)) > 30 * 864e5;
    const backup = !adminOk ? '<p class="of-muted-note">Logga in som admin för att se och ladda ner säkerhetskopior.</p>'
      : !drift ? '<p class="of-muted-note">' + esc(driftErr || 'Hämtar …') + '</p>'
      : rows([
        ['Automatisk kopia varje natt', B.last_night ? ago(B.last_night) + ' · ' + B.nights + ' sparade' + (B.size ? ' · ' + kb(B.size) : '') : 'Ingen än – första tas i natt kl. 03.17'],
        ['Senast nedladdad', B.last_download ? ago(B.last_download) : 'aldrig']
      ]) + (oldDl ? '<p class="of-dev-warn">Ladda ner en kopia och spara den utanför Supabase, till exempel i din molnlagring. Gör det minst en gång i månaden.</p>' : '')
        + '<div class="of-dev-actions"><button class="btn primary" data-dev="backup"' + (backupBusy ? ' disabled' : '') + '>' + (backupBusy ? 'Skapar kopia …' : 'Ladda ner säkerhetskopia') + '</button></div>'
        + '<p class="of-muted-note">Kopian innehåller klubbar, licenser, tränarkonton (e-post), tränarnas pass och matcher, inbjudningar och övningsbanken. Den innehåller personuppgifter – förvara den säkert. De 14 senaste nattkopiorna sparas i databasen och skyddar mot misstag. Gratisplanen i Supabase har inga egna säkerhetskopior.</p>';

    const ROLE = { owner: 'ansvarig', coach: 'tränare' };
    const uq = userQ.trim().toLowerCase();
    const uText = u => [u.email, u.name, ...(u.clubs || []).map(c => c.name)].map(x => String(x || '').toLowerCase()).join(' ');
    const uRows = users || [];
    const konton = !adminOk ? '<p class="of-muted-note">Logga in som admin för att se och ta bort konton.</p>'
      : !users ? '<p class="of-muted-note">' + esc(usersErr || 'Hämtar …') + '</p>'
      : '<p class="of-dev-big">' + nf.format(users.length) + ' ' + (users.length === 1 ? 'konto' : 'konton') + '</p>'
        + '<label class="of-dev-search"><span class="sr-only">Sök konto</span><input id="of-dev-uq" type="search" placeholder="Sök på e-post, namn eller klubb" value="' + esc(userQ) + '"></label>'
        + (uRows.length ? '<table class="of-dev-table of-dev-users"><thead><tr><th>Konto</th><th>Klubb</th><th>Skapat</th><th>Senast inloggad</th><th></th></tr></thead><tbody>' + uRows.map(u =>
          '<tr data-s="' + esc(uText(u)) + '"' + (uq && !uText(u).includes(uq) ? ' hidden' : '') + '><td><b>' + esc(u.email || '–') + '</b>' + (u.name ? '<br><small class="of-muted-note">' + esc(u.name) + '</small>' : '') + (u.admin ? ' <span class="of-dev-tag">admin</span>' : '') + '</td>'
          + '<td>' + ((u.clubs || []).length ? u.clubs.map(c => esc(c.name) + ' <small class="of-muted-note">(' + (c.kind === 'solo' ? 'egen licens' : (ROLE[c.role] || c.role)) + ')</small>').join('<br>') : '<small class="of-muted-note">Ingen klubb</small>') + '</td>'
          + '<td><small>' + esc(String(u.created_at || '').slice(0, 10)) + '</small></td><td><small>' + esc(ago(u.last_sign_in_at)) + '</small></td>'
          + '<td>' + (u.admin || u.id === st.user?.id ? '' : '<button class="of-text-action of-dev-danger" data-dev="deluser" data-id="' + esc(u.id) + '" data-email="' + esc(u.email || '') + '" data-items="' + (u.items || 0) + '">Ta bort</button>') + '</td></tr>').join('') + '</tbody></table>'
          : '<p class="of-muted-note">Inga konton än.</p>')
        + '<div class="of-dev-actions"><button class="btn" data-dev="users">Uppdatera</button></div>'
        + '<p class="of-muted-note">När ett konto tas bort försvinner inloggningen och tränarens pass, matcher och inställningar för gott, och platsen i klubben blir ledig. Admin-konton och ditt eget konto kan inte tas bort här. Ta gärna en säkerhetskopia först.</p>';

    const FBK = { fel: 'Fel', forslag: 'Förslag', annat: 'Annat' }, FBS = { ny: 'Ny', pagar: 'Pågår', klar: 'Klar' };
    const fbRows = (fb?.rows || []).filter(r => fbVisa === 'alla' || r.status !== 'klar');
    const feedback = !adminOk ? '<p class="of-muted-note">Logga in som admin för att läsa tränarnas feedback.</p>'
      : !fb ? '<p class="of-muted-note">' + esc(fbErr || 'Hämtar …') + '</p>'
      : '<p class="of-dev-big">' + (fb.nya ? fb.nya + ' ' + (fb.nya === 1 ? 'nytt meddelande' : 'nya meddelanden') : 'Inga nya meddelanden') + '</p>'
        + '<div class="of-dev-actions"><button class="btn" data-dev="fb">Uppdatera</button><button class="of-text-action" data-dev="fbvisa">' + (fbVisa === 'alla' ? 'Dölj klara' : 'Visa även klara') + '</button></div>'
        + (fbRows.length ? '<ul class="of-fb-list">' + fbRows.map(r => '<li class="of-fb-item is-' + esc(r.status) + '"><div class="of-fb-top"><span class="of-fb-kind k-' + esc(r.kind) + '">' + (FBK[r.kind] || r.kind) + '</span>'
          + '<b>' + esc(r.email || 'Okänd tränare') + '</b><small>' + esc([r.team, ago(r.at)].filter(Boolean).join(' · ')) + '</small><span class="of-fb-stat">' + (FBS[r.status] || r.status) + '</span></div>'
          + '<p class="of-fb-msg">' + esc(r.message || '').replace(/\n/g, '<br>') + '</p>'
          + '<small class="of-fb-meta">Sida: ' + esc(r.view || '–') + ' · Version: ' + esc(r.app_version || '–') + ' · ' + esc(String(r.device || '').slice(-60)) + '</small>'
          + (r.has_image ? (fbImg[r.id] ? (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/]+={0,2}$/.test(fbImg[r.id]) ? '<span class="of-fb-img"><img src="' + fbImg[r.id] + '" alt="Skärmbild från tränaren"></span>' : '<span class="muted">Skärmbilden har ett okänt format och visas inte.</span>') : '<button class="btn sm" data-dev="fbimg" data-id="' + r.id + '">Visa skärmbild</button>') : '')
          + '<div class="of-fb-act">' + (r.status !== 'pagar' ? '<button class="of-text-action" data-dev="fbstat" data-id="' + r.id + '" data-st="pagar">Pågår</button>' : '')
          + (r.status !== 'klar' ? '<button class="of-text-action" data-dev="fbstat" data-id="' + r.id + '" data-st="klar">Markera som klar</button>' : '<button class="of-text-action" data-dev="fbstat" data-id="' + r.id + '" data-st="ny">Öppna igen</button>')
          + (r.email ? '<a class="of-text-action" href="mailto:' + esc(r.email) + '?subject=' + encodeURIComponent('Din feedback om Övningsfabriken') + '">Svara via mejl</a>' : '') + '</div></li>').join('') + '</ul>'
          : '<p class="of-muted-note">Här visas det tränarna skickar via fliken Ge feedback.</p>');
    return top + '<div class="of-home2 of-dev">' + '<div class="of-dev-grid">'
      + card('Feedback', 'Från tränarna', feedback, true)
      + card('Licenser', 'Admin', lic, true)
      + card('Konton', 'Admin', konton, true)
      + card('Felbevakning', 'Alla tränare', felbev, true)
      + card('Säkerhetskopia', 'Databasen', backup)
      + card('Skyddad lagring', 'Övningar och filmer', skydd, true)
      + card('Molnet', 'Supabase', moln) + card('Versioner', 'Bygget', version)
      + card('Lokal data', 'Den här enheten', lokal) + card('Tema', 'Utseende', tema)
      + card('Söktest', 'Övningsbanken', search) + card('Filmtäckning', 'Övningsbanken', tack)
      + card('Felogg', 'Sedan sidan laddades', errs) + card('Synklogg', 'Molnet', mlog)
      + '</div></div>';
  }

  async function checkLager() {
    const lista = await (await fetch('assets/skydd-lista.json?t=' + Date.now())).json();
    const st = M().sb.storage.from('skyddat');
    const have = new Set();
    for (let off = 0; ; off += 1000) {
      const { data, error } = await st.list('media', { limit: 1000, offset: off }); if (error) throw error;
      data.forEach(o => have.add(o.name)); if (data.length < 1000) break;
    }
    const { data: apps } = await st.list('app', { limit: 1000 });
    const need = lista.media.filter(m => !have.has(m.n));
    const hasApp = (apps || []).some(o => o.name === lista.app.v + '.js');
    lager = { lista, need, media: lista.media.length - need.length, mediaTotal: lista.media.length, mb: lista.media.filter(m => have.has(m.n)).reduce((a, m) => a + m.s, 0) / 1e6,
      v: lista.app.v, app: hasApp, missing: need.length + (hasApp ? 0 : 1) };
    lagerErr = '';
  }
  async function upload() {
    if (upp) return; const st = M().sb.storage.from('skyddat'); const L = lager; let done = 0, fel = 0;
    const jobs = L.need.map(m => async () => {
      const r = await fetch('assets/' + m.n); if (!r.ok) throw new Error(m.n + ': HTTP ' + r.status);
      const { error } = await st.upload('media/' + m.n, await r.blob(), { upsert: true, contentType: m.n.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg', cacheControl: '31536000' });
      if (error) throw error;
    });
    if (!L.app) jobs.unshift(async () => {
      const r = await fetch('assets/' + L.lista.app.fil + '?v=' + L.v); if (!r.ok) throw new Error('App: HTTP ' + r.status);
      const { error } = await st.upload('app/' + L.v + '.js', await r.blob(), { upsert: true, contentType: 'text/javascript' }); if (error) throw error;
    });
    const total = jobs.length; upp = 'Laddar upp 0 av ' + total + ' …'; rerender();
    const tick = () => { upp = 'Laddar upp ' + done + ' av ' + total + (fel ? ' · ' + fel + ' fel' : '') + ' …'; const el = document.getElementById('of-dev-upp'); if (el) el.textContent = upp; };
    let i = 0;
    await Promise.all(Array.from({ length: 4 }, async () => { while (i < jobs.length) { const j = jobs[i++]; try { await j(); } catch (e) { fel++; ERR.unshift('Uppladdning: ' + (e.message || e)); } done++; tick(); } }));
    upp = null; try { await checkLager(); } catch (e) { lagerErr = e.message; }
    (g('toast') || alert)('Klart: ' + (total - fel) + ' filer uppladdade' + (fel ? ', ' + fel + ' fel (se Felogg)' : ''));
    rerender();
  }

  function runSearch() {
    const box = document.getElementById('of-dev-res'); if (!box) return;
    const q = searchQ.trim(); if (!q) { box.innerHTML = ''; return; }
    const FILMS = g('OF_EXERCISE_FILM_IDS') || new Set();
    const res = (g('searchBank') || (() => []))(q, g('BANK'), 12);
    box.innerHTML = res.length ? res.map(b => '<li><button type="button" data-a="open" data-id="bank-' + esc(b.id) + '"><code>' + esc(b.id) + '</code> ' + esc(b.name) + (FILMS.has(b.id) ? ' <span class="of-dev-tag">film</span>' : '') + '</button></li>').join('') : '<li class="of-muted-note">Inga träffar</li>';
  }

  async function refreshRemote() {
    if (!M()) return;
    try { ping = await M().ping(); } catch (e) { ping = { ok: false, error: e.message }; }
    try { cloud = await M().cloudCounts(); cloudErr = ''; } catch (e) { cloudErr = e.message; }
    if (M().state.user) {
      try { window.OF_ACCESS = await M().rpc('my_access'); } catch (e) { }
      if (window.OF_ACCESS?.admin) {
        try { adminClubs = await M().rpc('admin_clubs'); adminErr = ''; } catch (e) { adminErr = e.message; }
        try { await checkLager(); } catch (e) { lagerErr = e.message; }
        await loadDrift(); loadFb().then(rerender); loadUsers().then(rerender);
      }
    }
    rerender();
  }
  async function loadDrift() {
    try { const [errors, backup] = await Promise.all([M().rpc('admin_errors', { n_days: 7 }), M().rpc('admin_backup_status')]); drift = { errors, backup }; driftErr = ''; }
    catch (e) { drift = null; driftErr = /admin_errors|admin_backup_status|function/i.test(e.message || '') ? 'Kör databasändringen 0014_drift.sql för att slå på felbevakning och säkerhetskopior.' : (e.message || String(e)); }
  }
  async function loadUsers() {
    try { const r = await M().rpc('admin_users'); users = Array.isArray(r) ? r : []; usersErr = ''; }
    catch (e) { users = null; usersErr = /admin_users|function/i.test(e.message || '') ? 'Kör databasändringen 0017_ta_bort_konto.sql för att se och ta bort konton.' : (e.message || String(e)); }
  }
  async function loadFb() {
    try { fb = await Promise.race([M().rpc('admin_feedback', { n_days: 180 }), new Promise((_, no) => setTimeout(() => no(new Error('Feedbacken svarar inte just nu – tryck Uppdatera')), 10000))]); fbErr = ''; }
    catch (e) { fb = null; fbErr = /admin_feedback|function/i.test(e.message || '') ? 'Kör databasändringen 0015_feedback.sql för att ta emot feedback.' : (e.message || String(e)); }
  }
  async function downloadBackup() {
    backupBusy = true; rerender();
    try {
      const d = await M().rpc('admin_backup');
      const blob = new Blob([JSON.stringify(d)], { type: 'application/json' });
      const fn = 'ovningsfabriken-sakerhetskopia-' + new Date().toISOString().slice(0, 10) + '.json';
      const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
      (g('toast') || alert)('Säkerhetskopian är nedladdad (' + kb(blob.size) + ')');
    } catch (e) { (g('toast') || alert)('Kopian kunde inte skapas: ' + (e.message || e)); }
    backupBusy = false; await loadDrift(); rerender();
  }
  function rerender() {
    if (typeof g('render') !== 'function') {
      const app = document.getElementById('app'); if (!app || !app.querySelector('.of-dev')) return;
      const y = scrollY; const head = app.firstElementChild?.matches('p') ? app.firstElementChild.outerHTML : '';
      app.innerHTML = head + html(); runSearch(); scrollTo(0, y); return;
    }
    if (g('ST')?.view !== 'dev') return;
    const y = scrollY; const focus = document.activeElement?.id;
    g('render')?.();
    scrollTo(0, y); if (focus) document.getElementById(focus)?.focus();
  }

  let bound = false, unsub = null, timer = null;
  function mount() {
    runSearch();
    if (!unsub && M()) unsub = M().on(() => { clearTimeout(timer); timer = setTimeout(() => { if (!document.activeElement || document.activeElement.id !== 'of-dev-q') rerender(); }, 400); });
    if (!ping) refreshRemote();
    if (bound) return; bound = true;
    document.addEventListener('input', e => {
      if (e.target.id === 'of-dev-q') { searchQ = e.target.value; runSearch(); }
      if (e.target.id === 'of-dev-uq') { userQ = e.target.value; const q = userQ.trim().toLowerCase(); document.querySelectorAll('.of-dev-users tbody tr').forEach(tr => { tr.hidden = !!q && !tr.dataset.s.includes(q); }); }
      // välj klubb i katalogen → färg och kortnamn fylls i automatiskt
      if (e.target.name === 'catalog' && e.target.form?.dataset.devform === 'club') {
        const f = e.target.form, v = e.target.value.trim(), col = window.OF_CLUB_COLORS?.[v];
        if (col) f.elements.color.value = col;
        if (v && !f.elements.name.value) f.elements.name.value = v;
        if (v && !f.elements.slug.dataset.touched) f.elements.slug.value = v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
      }
      if (e.target.name === 'slug') e.target.dataset.touched = '1';
    });
    document.addEventListener('submit', async e => {
      const f = e.target;
      if (f.dataset.devform === 'solo') {
        e.preventDefault();
        try {
          const r = await M().rpc('admin_create_solo', { coach_label: f.elements.label.value, coach_club: f.elements.home.value, valid: f.elements.valid.value });
          newLink = inviteURL(r.token); newLinkSolo = true; adminClubs = await M().rpc('admin_clubs'); adminErr = '';
        } catch (err) { adminErr = err.message; }
        rerender(); return;
      }
      if (f.dataset.devform !== 'club') return; e.preventDefault();
      newLinkSolo = false;
      try {
        const r = await M().rpc('admin_create_club', { club_name: f.elements.name.value, seat_count: Number(f.elements.seats.value), valid: f.elements.valid.value });
        if (f.elements.catalog.value || f.elements.slug.value) await M().rpc('admin_set_brand', { cid: r.club_id, club_name: f.elements.name.value, catalog: f.elements.catalog.value, club_slug: f.elements.slug.value, crest: '', club_color: f.elements.color.value });
        newLink = inviteURL(r.token); adminClubs = await M().rpc('admin_clubs'); adminErr = '';
      } catch (err) { adminErr = err.message; }
      rerender();
    });
    document.addEventListener('click', async e => {
      const vb = e.target.closest('[data-dev="valkomst"],[data-dev="valkomst-ny"]');
      if (vb) { const u = window.OF_MOLN?.state.user; if (!u) { alert('Logga in först för att se välkomsten.'); return; } if (vb.dataset.dev === 'valkomst-ny') try { localStorage.removeItem('of-valkommen.' + u.id); } catch (err) { } window.OF_GRIND?.welcome(); return; }
      const b = e.target.closest('[data-dev]'); if (!b) return;
      const a = b.dataset.dev; const T = g('toast') || alert;
      if (a === 'backup') { if (!backupBusy) downloadBackup(); return; }
      if (a === 'users') { await loadUsers(); rerender(); return; }
      if (a === 'deluser') {
        const em = b.dataset.email, n = Number(b.dataset.items || 0);
        const svar = prompt('Ta bort kontot ' + em + '?\n\nInloggningen' + (n ? ' och tränarens ' + n + ' sparade saker (pass, matcher, inställningar)' : '') + ' tas bort för gott och kan inte återställas. Platsen i klubben blir ledig.\n\nSkriv e-postadressen för att bekräfta:');
        if (svar === null) return;
        if (svar.trim().toLowerCase() !== em.toLowerCase()) { T('E-postadressen stämde inte – inget togs bort'); return; }
        try { const r = await M().rpc('admin_delete_user', { uid: b.dataset.id }); T('Kontot ' + (r?.email || em) + ' är borttaget'); }
        catch (err) { T('Kunde inte ta bort kontot: ' + (err.message || err)); }
        await loadUsers(); try { adminClubs = await M().rpc('admin_clubs'); } catch (err) { } rerender(); return;
      }
      if (a === 'fb') { fb = null; rerender(); await loadFb(); rerender(); return; }
      if (a === 'fbvisa') { fbVisa = fbVisa === 'alla' ? 'oppna' : 'alla'; rerender(); return; }
      if (a === 'fbimg') { try { fbImg[b.dataset.id] = await M().rpc('admin_feedback_image', { fid: Number(b.dataset.id) }); } catch (err) { T(err.message); } rerender(); return; }
      if (a === 'fbstat') { try { await M().rpc('admin_feedback_status', { fid: Number(b.dataset.id), st: b.dataset.st }); } catch (err) { T(err.message); } await loadFb(); rerender(); return; }
      if (a === 'drift') { drift = null; rerender(); await loadDrift(); rerender(); return; }
      if (a === 'rensafel') { try { const n = await M().rpc('admin_clean_errors'); T(n + ' gamla fel borttagna'); } catch (err) { T(err.message); } await loadDrift(); rerender(); return; }
      if (a === 'upload') { if (lager && !lager.missing) { await checkLager().catch(e => lagerErr = e.message); rerender(); } else upload(); return; }
      if (a === 'copy') { try { await navigator.clipboard.writeText(b.dataset.url); T('Länken är kopierad'); } catch (err) { prompt('Kopiera länken:', b.dataset.url); } }
      if (a === 'ownerlink') { newLinkSolo = false; try { newLink = inviteURL(await M().rpc('admin_owner_link', { cid: b.dataset.id })); } catch (err) { adminErr = err.message; } rerender(); }
      if (a === 'brand') {
        const catalog = prompt('Klubb i lagkatalogen (exakt namn, t.ex. Järfälla FA):', b.dataset.name); if (catalog === null) return;
        const slug = prompt('Kortnamn för adressen ?klubb= (små bokstäver, t.ex. jfa):', ''); if (slug === null) return;
        const color = prompt('Klubbfärg (t.ex. #007a00):', '#16392b'); if (color === null) return;
        try { await M().rpc('admin_set_brand', { cid: b.dataset.id, club_name: b.dataset.name, catalog, club_slug: slug, crest: '', club_color: color }); adminClubs = await M().rpc('admin_clubs'); } catch (err) { adminErr = err.message; }
        rerender(); return;
      }
      if (a === 'devices') {
        const v = prompt('Antal enheter per tränare (1–10):', b.dataset.n); if (!v) return;
        try { await M().rpc('admin_set_devices', { cid: b.dataset.id, n: Number(v) }); adminClubs = await M().rpc('admin_clubs'); } catch (err) { adminErr = err.message; }
        rerender(); return;
      }
      if (a === 'extend' || a === 'seats' || a === 'month') {
        let seats = Number(b.dataset.seats), valid = b.dataset.valid;
        if (a === 'month') { const d = new Date(Math.max(Date.now(), new Date(valid).getTime())); d.setMonth(d.getMonth() + 1); valid = d.toISOString().slice(0, 10); }
        if (a === 'extend') { const d = new Date(Math.max(Date.now(), new Date(valid).getTime())); d.setFullYear(d.getFullYear() + 1); valid = d.toISOString().slice(0, 10); }
        else { const v = prompt('Antal platser:', seats); if (!v) return; seats = Number(v); }
        try { await M().rpc('admin_set_license', { cid: b.dataset.id, seat_count: seats, valid }); adminClubs = await M().rpc('admin_clubs'); } catch (err) { adminErr = err.message; }
        rerender();
      }
      if (a === 'sync') { await M().pull(false, true); await M().push(); refreshRemote(); T('Synkat'); }
      if (a === 'resync') { await M().resetSync(); refreshRemote(); T('Full omsynk klar'); }
      if (a === 'theme') { const v = b.dataset.v; if (v === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = v; rerender(); }
      if (a === 'export') {
        const data = JSON.stringify({ exporterad: new Date().toISOString(), ...M()?.collections() }, null, 2);
        const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
        const l = document.createElement('a'); l.href = url; l.download = 'ovningsfabriken-data.json'; l.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
      if (a === 'testdata') {
        const W = g('workspaceWeek')(g('todayStr')()); const BANK = g('BANK');
        const pick = n => g('bankToEx')(BANK[(n * 97) % BANK.length]);
        [[0, 'Passningar och mottagning', '17:30', true], [1, 'Speluppbyggnad från målvakten', '17:30'], [3, 'Avslut och kontring', '18:00'], [4, 'Försvarsspel i zon', '17:30']].forEach(([d, name, time, done], i) => {
          const s = g('newSess')('[Test] ' + name); s.date = W[d]; s.time = time; s.test = true;
          s.blocks = [g('mkBlock')(pick(i * 3 + 1), 'warm', 15), g('mkBlock')(pick(i * 3 + 2), 'main', 25), g('mkBlock')(pick(i * 3 + 3), 'game', 20)];
          if (done) s.completedAt = Date.now(); g('saveSess')(s);
        });
        T('Testvecka skapad'); rerender();
      }
      if (a === 'cleartest') {
        const S = g('SESS'); let n = 0; Object.keys(S).forEach(k => { if (S[k]?.test) { delete S[k]; n++; } }); g('persistSess')(); T(n + ' testpass borttagna'); rerender();
      }
      if (a === 'wipe') {
        if (!confirm('Rensa alla pass, matcher och favoriter på den här enheten? Det som finns i molnet ligger kvar.')) return;
        Object.keys(localStorage).filter(k => !k.startsWith('of-moln-auth') && k !== 'of-utvecklare').forEach(k => localStorage.removeItem(k));
        location.reload();
      }
    });
  }

  window.OF_DEV = { html, mount };
})();
