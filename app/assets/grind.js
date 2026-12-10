/* Övningsfabriken – inloggningsgrind
 * Appen visas bara för inloggade tränare med aktiv klubblicens (eller admin).
 * Nya tränare kommer in via en inbjudningslänk: app.html?inbjudan=<kod>
 * Obs: grinden döljer appen i webbläsaren. Övningarna ligger ännu i appens JS-fil
 * och flyttas bakom databasens säkerhetsregler i nästa steg.
 */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const M = () => window.OF_MOLN;
  const CACHE = 'of-tillgang';
  const DAYS7 = 7 * 864e5;
  const q = new URLSearchParams(location.search);
  // Inbjudan sparas på enheten så att den följer med även om man loggar in via en länk på mejlen
  let invite = q.get('inbjudan') || (() => { try { const v = JSON.parse(localStorage.getItem('of-inbjudan') || 'null'); return v && Date.now() - v.at < 864e5 ? v.t : null; } catch (e) { return null; } })();
  if (q.get('inbjudan')) { try { localStorage.setItem('of-inbjudan', JSON.stringify({ t: invite, at: Date.now() })); } catch (e) { } }
  const devOn = () => { try { return location.hostname === 'localhost' || !!window.OF_ACCESS?.admin; } catch (e) { return false; } };   // bara admin

  const st = { phase: 'start', access: null, msg: '', mode: invite ? 'signup' : 'login', busy: false, inviteClub: '', teamMode: 'first', picked: [] };
  const g = n => { try { return (0, eval)(n); } catch (e) { return undefined; } };

  /* ---------- Klubbens profil: märke och färg (sparas på enheten för startbilden) ---------- */
  const JFA_CREST = 'assets/club-crests/jfa-stor.png';
  const crestFor = c => c?.crest || (c?.catalog === 'Järfälla FA' ? JFA_CREST : (c?.catalog && window.OF_SIGN_IN?.crests?.[c.catalog])) || '';
  const DEF_COLOR = '#16392b';
  const colorFor = c => (c?.color && c.color.toLowerCase() !== DEF_COLOR ? c.color : (c?.catalog && window.OF_CLUB_COLORS?.[c.catalog])) || c?.color || DEF_COLOR;
  let brandInfo = (() => { try { return JSON.parse(localStorage.getItem('of-klubb') || 'null'); } catch (e) { return null; } })();
  function setBrand(c, save) {
    if (!c) return;
    brandInfo = c.kind === 'solo' ? { name: (c.home_club || '').trim() || 'Egen licens', crest: '', color: DEF_COLOR, solo: true } : { name: c.name, crest: crestFor(c), color: colorFor(c) };
    if (save) { try { localStorage.setItem('of-klubb', JSON.stringify(brandInfo)); } catch (e) { } }
    applyTheme();
  }
  function applyTheme() {
    if (!brandInfo) return;
    document.documentElement.style.setProperty('--klubb', brandInfo.color);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', brandInfo.color);
  }
  applyTheme();
  function hideSplash() {
    const sp = document.getElementById('of-splash'); if (!sp || sp.dataset.ut) return; sp.dataset.ut = '1';
    const wait = Math.max(0, 450 - (Date.now() - (window.OF_SPLASH_AT || 0)));
    setTimeout(() => { sp.style.opacity = '0'; setTimeout(() => sp.remove(), 450); }, wait);
  }
  const primary = () => (st.access?.clubs || []).find(c => c.active) || (st.access?.clubs || [])[0] || null;
  const clubTeams = c => (window.OF_SIGN_IN?.teams || []).filter(t => c?.catalog && t.club === c.catalog);

  /* ---------- Egen licens (solo-klubb): en tränare utan klubblicens ----------
   * Solo-klubben får ett eget, unikt katalognamn så att den aldrig matchar en riktig klubb
   * (inga andra lag, inget märke, inget JFA-material – även om tränaren skriver t.ex. "Järfälla").
   * Tränarens eget lag läggs in i appens lagslista vid start. */
  const isSolo = c => c?.kind === 'solo';
  const SOLO_TAG = 'Egen licens ';
  function prepAccess(a) {
    (a?.clubs || []).forEach(c => { if (isSolo(c)) { c.catalog = SOLO_TAG + c.id; c.crest = null; c.color = null; c.slug = null; } });
    return a;
  }
  const soloTitle = c => (c?.home_club || '').trim() || 'Egen licens';
  const sfForAge = u => u <= 7 ? '3v3' : u <= 9 ? '5v5' : u <= 12 ? '7v7' : u <= 14 ? '9v9' : '11v11';
  function ownTeamObj(c, t) {
    const y = Number(t.y) || null; const u = y ? Math.max(6, new Date().getFullYear() - y) : 20;
    return { id: t.id, name: t.name, g: t.g || 'Mixat', y, u, sf: sfForAge(u), club: c.catalog, url: '#egen-lag',
      group: [t.g, y ? 'födda ' + y : 'senior'].filter(Boolean).join(' ') };
  }
  function injectOwnTeams() {
    const list = g('CLUB_TEAMS'); if (!Array.isArray(list)) return;
    for (let i = list.length - 1; i >= 0; i--) if (list[i]?.own) list.splice(i, 1);
    (st.access?.clubs || window.OF_ACCESS?.clubs || []).filter(isSolo).forEach(c => (c.own_teams || []).forEach(t => list.push({ ...ownTeamObj(c, t), own: true })));
  }
  (() => { const s = document.createElement('style'); s.textContent = 'a[href="#egen-lag"]{display:none!important}'; document.head.appendChild(s); })();
  const skipKey = (uid, cid) => 'of-lag-hoppat.' + uid + '.' + cid;
  const readCache = () => { try { return JSON.parse(localStorage.getItem(CACHE) || 'null'); } catch (e) { return null; } };
  const writeCache = (v) => { try { v ? localStorage.setItem(CACHE, JSON.stringify(v)) : localStorage.removeItem(CACHE); } catch (e) { } };

  /* Snabbstart: senast kända tillgång på enheten släpper in direkt, sedan kontrolleras den på nytt */
  const cached = readCache();
  let open = !!(cached && cached.ok && Date.now() - cached.at < DAYS7 && !invite);
  if (open && cached.access) { st.access = prepAccess(cached.access); window.OF_ACCESS = st.access; }

  function allowed(view) { return open || (view === 'dev' && devOn()); }


  /* ---------- Välkomsten: klubbens märke och färg, tränarens namn och dagens tanke ---------- */
  const THOUGHTS = [
    'Någon i ditt lag kommer att minnas dagens träning i många år. Kanske inte övningen, men känslan du gav.',
    'Tänk på varför du blev tränare. Det är samma anledning som får dig att stå på planen i regn och mörker.',
    'Du tränar inte bara fotbollsspelare. Du formar människor som tar med sig det här hela livet.',
    'Varför vill du fortfarande utvecklas? För att dina spelare förtjänar en tränare som också lär sig nytt.',
    'Ett leende på planen är också ett resultat.',
    'Små framsteg varje vecka blir stora skillnader över en säsong.',
    'Säg spelarnas namn i dag och beröm något konkret. Det tar fem sekunder och betyder mer än du tror.',
    'Du ger din tid till andras barn. Det är en av de finaste sakerna man kan göra.',
    'Den bästa övningen är den där alla får många bollkontakter och ingen står i kö.',
    'Våga låta spelarna misslyckas. Det är där de lär sig.',
    'Fråga en spelare i dag: ”Vad tyckte du var roligast?” Svaret säger mycket.',
    'Bra tränare har svar. Riktigt bra tränare ställer frågor.',
    'Tänk på den tränare som betydde mest för dig. I dag kan du vara den för någon annan.',
    'Glädje först, utveckling sen. Ofta kommer de samtidigt.',
    'Du behöver inte vara perfekt. Du behöver vara där, förberedd och engagerad. Det är du.',
    'Varje spelare har en egen resa. Din uppgift är att göra den lite roligare och lite längre.',
    'En bra säsong mäts inte i vinster, utan i hur många som vill fortsätta spela.',
    'En välplanerad träning är en gåva till spelarna, och till dig själv.',
    'Tålamod är också en tränarfärdighet.',
    'Tänk på den tystaste spelaren i laget. Vad kan du göra för att hen ska våga ta plats i dag?',
    'Utveckling syns inte alltid direkt. Lita på processen och på det du gör.',
    'Fotboll är ett lagspel, även för tränare. Dela en övning med en kollega i dag.',
    'För många i ditt lag är träningsdagarna veckans bästa dagar. Det är tack vare dig.',
    'Ge beröm för ansträngning, inte bara för talang.',
    'Det finns spelare som kommer till träningen just för att du är där.',
    'Planera som ett proffs, led som en förebild, skratta som ett barn.',
    'Det du gör är viktigt. Tack för att du fortfarande står där.',
    'Varför är du fortfarande tränare? Håll fast vid svaret, det är din bästa motor.'
  ];
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const hello = () => { const h = new Date().getHours(); return h >= 5 && h < 10 ? 'God morgon' : h >= 17 && h < 23 ? 'God kväll' : 'Hej'; };
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  let wEl = null, wTimer = 0;
  /* Inbjudan: klubbens logga och välkomst i helskärm innan kontot skapas – ligger kvar tills man trycker */
  let introShown = false;
  function inviteIntro(r) {
    if (introShown || document.getElementById('of-inbjudan')) return; introShown = true;
    if (isSolo(r)) {
      const el = document.createElement('div'); el.id = 'of-inbjudan'; el.className = 'of-valk is-first of-invite-intro';
      el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Välkommen till Övningsfabriken');
      el.style.setProperty('--valk', DEF_COLOR);
      el.innerHTML = '<div class="of-valk-inner"><img class="of-valk-of" src="assets/ovningsfabriken-logo-light.svg" alt="Övningsfabriken">'
        + '<span class="of-valk-eyebrow">Egen licens · Övningsfabriken</span><h1>Välkommen till<br>Övningsfabriken</h1>'
        + '<p class="of-valk-lead">Din egen tränarlicens är klar. Här planerar du träningarna, hittar övningar som passar ditt lag och följer spelarnas utveckling.</p>'
        + '<p class="of-valk-lead">Nästa steg: skapa ditt konto. Det tar en minut.</p>'
        + '<button type="button" class="of-valk-btn" data-intro>Kom igång</button></div>';
      document.body.appendChild(el); document.getElementById('of-splash')?.remove();
      requestAnimationFrame(() => el.classList.add('is-in'));
      const close = () => { el.classList.remove('is-in'); el.classList.add('is-out'); setTimeout(() => { el.remove(); document.getElementById('g-first')?.focus(); }, 500); };
      el.querySelector('[data-intro]').addEventListener('click', close); el.querySelector('[data-intro]').focus({ preventScroll: true });
      return;
    }
    const club = r.name || brandInfo?.name || 'klubben'; const crest = crestFor(r) || brandInfo?.crest || '';
    const role = r.role === 'owner' ? 'ansvarig' : 'tränare';
    const el = document.createElement('div'); el.id = 'of-inbjudan'; el.className = 'of-valk is-first of-invite-intro';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Välkommen till ' + club);
    el.style.setProperty('--valk', colorFor(r) || brandInfo?.color || DEF_COLOR);
    el.innerHTML = '<div class="of-valk-inner">' + (crest ? '<div class="of-valk-crest is-large"><img src="' + esc(crest) + '" alt="' + esc(club) + '"></div>' : '<img class="of-valk-of" src="assets/ovningsfabriken-logo-light.svg" alt="Övningsfabriken">')
      + '<span class="of-valk-eyebrow">Inbjudan · Övningsfabriken</span><h1>Välkommen till<br>' + esc(club) + '</h1>'
      + '<p class="of-valk-lead">Du har blivit inbjuden som <b>' + role + '</b> i ' + esc(club) + '. Här planerar ni träningarna, hittar övningar som passar era lag och följer spelarnas utveckling – tillsammans.</p>'
      + '<p class="of-valk-lead">Nästa steg: skapa ditt konto. Det tar en minut.</p>'
      + '<button type="button" class="of-valk-btn" data-intro>Kom igång</button></div>';
    document.body.appendChild(el); document.getElementById('of-splash')?.remove();
    requestAnimationFrame(() => el.classList.add('is-in'));
    const close = () => { el.classList.remove('is-in'); el.classList.add('is-out'); setTimeout(() => { el.remove(); document.getElementById('g-first')?.focus(); }, 500); };
    el.querySelector('[data-intro]').addEventListener('click', close); el.querySelector('[data-intro]').focus({ preventScroll: true });
  }
  // Tid på dygnet styr fotot i välkomsten och på Idag: dag 05–16, kväll 16–20, natt 20–05.
  function ljus() { const h = new Date().getHours(); return h >= 5 && h < 16 ? 'dag' : h >= 16 && h < 20 ? 'kvall' : 'natt'; }
  function satsLjus() { document.documentElement.dataset.ljus = ljus(); }
  satsLjus(); setInterval(satsLjus, 10 * 60 * 1000);
  function welcome(force) {
    const user = M()?.state.user; if (!user || wEl) return;
    if (!force && (g('ST') || {}).view === 'dev') return;
    const firstKey = 'of-valkommen.' + user.id, dayK = 'of-hej.' + user.id;
    const first = !lsGet(firstKey);
    if (!force && !first && lsGet(dayK) === dayKey()) return;
    lsSet(dayK, dayKey());
    const c = primary() || (st.access?.clubs || [])[0];
    const b = brandInfo || (c ? { name: c.name, crest: crestFor(c), color: colorFor(c) } : null);
    const club = b?.name || 'Övningsfabriken';
    const name = (user.user_metadata?.name || '').trim();
    const solo = isSolo(c);
    const team = solo ? ((c.own_teams || [])[0]?.name || '') : (() => { const t = [...(window.OF_SIGN_IN?.teams || []), ...(g('CLUB_TEAMS') || [])].find(x => x.id === ((g('JFA_ALIAS') || {})[(c?.teams || [])[0]] || (c?.teams || [])[0])); return t ? t.name : ''; })();
    const date = new Date().toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'long' });
    const thought = THOUGHTS[((dayNo() % THOUGHTS.length) + THOUGHTS.length) % THOUGHTS.length];
    const crest = b?.crest ? '<div class="of-valk-crest"><img src="' + esc(b.crest) + '" alt="' + esc(club) + '"></div>' : '<img class="of-valk-of" src="assets/ovningsfabriken-logo-light.svg" alt="Övningsfabriken">';
    const html = first
      ? '<span class="of-valk-eyebrow">' + esc(club) + ' · Övningsfabriken</span>'
        + '<h1>' + (name ? 'Hej ' + esc(name) + ',<br>tack för att du valde oss.' : 'Välkommen,<br>tack för att du valde oss.') + '</h1>'
        + (solo
          ? '<p class="of-valk-lead">Din egen tränarlicens är aktiv' + (team ? ', och appen är anpassad för <b>' + esc(team) + '</b>' : '') + '. Här planerar du träningar, hittar övningar som passar ditt lag och följer spelarnas utveckling.</p>'
          : '<p class="of-valk-lead">Nu är du en del av tränarlaget i ' + esc(club) + (team ? ', som tränare för <b>' + esc(team) + '</b>' : '') + '. Här planerar du träningar, hittar övningar som passar ditt lag och följer spelarnas utveckling.</p>')
        + '<blockquote>Innan du går vidare: tänk på varför du är tränare. Kanske för glädjen i spelarnas ögon, för gemenskapen eller för att du själv en gång hade en tränare som trodde på dig. Det svaret är det viktigaste du tar med dig ut på planen.</blockquote>'
        + '<button type="button" class="of-valk-btn" data-valk>Kom igång</button>'
      : '<span class="of-valk-eyebrow">' + esc(date.charAt(0).toUpperCase() + date.slice(1)) + ' · ' + esc(club) + '</span>'
        + '<h1>' + hello() + (name ? ', ' + esc(name) : '') + '!</h1>'
        + '<blockquote>' + esc(thought) + '</blockquote>'
        + '<button type="button" class="of-valk-btn" data-valk>Till träningen</button>'
        + '<span class="of-valk-bar" aria-hidden="true"><i></i></span>';
    wEl = document.createElement('div'); wEl.id = 'of-valkomst'; wEl.className = 'of-valk' + (first ? ' is-first' : '');
    wEl.setAttribute('role', 'dialog'); wEl.setAttribute('aria-modal', 'true'); wEl.setAttribute('aria-label', 'Välkommen');
    wEl.style.setProperty('--valk', b?.color || DEF_COLOR); wEl.dataset.ljus = ljus();
    wEl.innerHTML = '<div class="of-valk-inner">' + crest + html + '</div>';
    const img = wEl.querySelector('.of-valk-crest img');
    if (img) img.addEventListener('load', () => { if (img.naturalWidth >= 240) img.parentNode.classList.add('is-large'); });
    document.body.appendChild(wEl);
    document.getElementById('of-splash')?.remove();
    requestAnimationFrame(() => wEl && wEl.classList.add('is-in'));
    const close = () => {
      if (!wEl) return; const el = wEl; wEl = null; clearTimeout(wTimer);
      if (first) lsSet(firstKey, '1');
      el.classList.remove('is-in'); el.classList.add('is-out'); setTimeout(() => el.remove(), 500);
    };
    wEl.addEventListener('click', e => { if (!first || e.target.closest('[data-valk]')) close(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape' || e.key === 'Enter') { document.removeEventListener('keydown', k); close(); } });
    wEl.querySelector('[data-valk]').focus({ preventScroll: true });
    if (!first) wTimer = setTimeout(close, 15000);
  }

  /* ---------- Rendering ---------- */
  let root = null;
  function ensureRoot() {
    if (root) return root;
    root = document.createElement('div'); root.id = 'of-grind'; root.className = 'of-grind';
    document.body.appendChild(root);
    root.addEventListener('submit', onSubmit);
    root.addEventListener('click', onClick);
    return root;
  }
  const ofLogo = '<img class="of-grind-logo" src="assets/ovningsfabriken-logo-light.svg" alt="Övningsfabriken" width="280" height="92">';
  const brandHTML = () => brandInfo?.crest
    ? '<div class="of-grind-club"><img src="' + esc(brandInfo.crest) + '" alt=""><div><b>' + esc(brandInfo.name) + '</b><small>Övningsfabriken</small></div></div>'
    : ofLogo;
  function view() {
    const user = M()?.state.user;
    const msg = st.msg ? '<p class="of-grind-msg" role="alert">' + st.msg + '</p>' : '';
    const dev = devOn() ? '<button type="button" class="of-grind-dev" data-g="dev">Utvecklarfliken →</button>' : '';
    let body = '';
    if (st.phase === 'start' || st.phase === 'checking') {
      body = '<div class="of-grind-wait"><span class="of-grind-spin" aria-hidden="true"></span><p>Kontrollerar inloggningen …</p></div>';
    } else if (st.phase === 'request') {
      body = requestHTML(user, msg);
    } else if (!user) {
      const signup = st.mode === 'signup';
      body = (invite ? '<span class="of-eyebrow">Inbjudan' + (st.inviteClub ? ' · ' + esc(st.inviteClub) : '') + '</span><h1>' + (signup ? 'Skapa ditt konto' : 'Logga in för att gå med') + '</h1><p class="of-grind-lead">Du har blivit inbjuden till ' + (st.inviteClub ? '<b>' + esc(st.inviteClub) + '</b> på ' : '') + 'Övningsfabriken. ' + (signup ? 'Välj e-post och lösenord så kopplas du till klubben.' : 'Logga in så kopplas kontot till klubben.') + '</p>'
        : '<span class="of-eyebrow">' + (brandInfo?.name ? esc(brandInfo.name) : 'Välkommen') + '</span><h1>Logga in</h1><p class="of-grind-lead">' + (brandInfo?.solo ? 'Välkommen tillbaka till din träningsplanering.' : brandInfo?.name ? 'Välkommen tillbaka till klubbens träningsplanering.' : 'Övningsfabriken är till för tränare med egen licens eller klubblicens.') + '</p>')
        + '<form class="of-grind-form" data-g="auth">' + (signup ? '<label for="g-first">Ditt förnamn</label><input id="g-first" name="first" autocomplete="given-name" maxlength="40" required placeholder="Så hälsar appen på dig">' : '') + '<label for="g-mail">E-post</label><input id="g-mail" name="email" type="email" autocomplete="email" inputmode="email" required>'
        + '<label for="g-pass">Lösenord</label><input id="g-pass" name="password" type="password" autocomplete="' + (signup ? 'new-password' : 'current-password') + '" minlength="8" required>'
        + (signup ? '<small class="of-grind-hint">Minst 8 tecken.</small>' : '')
        + '<button class="of-grind-btn" type="submit"' + (st.busy ? ' disabled' : '') + '>' + (st.busy ? 'Vänta …' : signup ? 'Skapa konto och gå med' : 'Logga in') + '</button></form>' + msg
        + (!invite ? '<details class="of-grind-invited"><summary>Har du blivit inbjuden? Så kommer du in</summary><ol class="of-grind-steps2">'
          + '<li><b>Kolla din e-post eller dina meddelanden.</b> Klubbens ansvariga skickar en inbjudningslänk – den kan komma som mejl, sms eller i en chatt.</li>'
          + '<li><b>Öppna länken.</b> Då kommer du till Övningsfabriken, väljer ett lösenord och kopplas direkt till klubben.</li>'
          + '<li><b>Ingen länk?</b> Be klubbens ansvariga bjuda in dig under Konto → Bjud in en kollega. Har klubben ingen licens än: tryck på Begär tillgång nedan.</li></ol></details>' : '')
        + (invite ? '<p class="of-grind-alt">' + (signup ? 'Har du redan ett konto? <button type="button" data-g="mode" data-v="login">Logga in</button>' : 'Inget konto än? <button type="button" data-g="mode" data-v="signup">Skapa konto</button>') + '</p>'
          : '<p class="of-grind-alt">Ny tränare? Be klubbens ansvariga om en inbjudningslänk.<br>Har klubben ingen licens än? <button type="button" data-g="req">Begär tillgång</button></p>')
        + '<details class="of-grind-more"' + (st.mode === 'login' && invite ? ' open' : '') + '><summary>Glömt lösenordet?</summary><p>Kontakta klubbens ansvariga eller Övningsfabriken, så hjälper vi dig. Du kan också få en inloggningslänk på mejlen:</p>'
        + '<form data-g="link" class="of-grind-inline"><input name="email" type="email" required placeholder="din@epost.se" aria-label="E-post för inloggningslänk"><button type="submit">Skicka länk</button></form></details>';
    } else if (st.phase === 'ownteam') {
      const c = st.teamClub || {}; const t = (c.own_teams || [])[0] || {};
      const name = M()?.state.user?.user_metadata?.name || '';
      const yNow = new Date().getFullYear();
      const opt = (v, cur) => '<option' + (v === cur ? ' selected' : '') + '>' + v + '</option>';
      body = '<span class="of-eyebrow">Egen licens</span><h1>' + (st.teamMode === 'change' ? 'Ditt lag' : 'Berätta om ditt lag') + '</h1>'
        + '<p class="of-grind-lead">Då anpassas pass, övningar och läroplan efter spelarnas ålder och spelform. Du kan ändra det när som helst.</p>'
        + '<form class="of-grind-form" data-g="ownteam">'
        + '<label for="g-name">Ditt förnamn</label><input id="g-name" name="name" autocomplete="given-name" maxlength="40" value="' + esc(name) + '" placeholder="Så hälsar appen på dig">'
        + '<label for="g-home">Klubb du tränar i <span class="of-grind-hint">(valfritt)</span></label><input id="g-home" name="home" maxlength="120" autocomplete="organization" value="' + esc(c.home_club || '') + '" placeholder="t.ex. IFK Lilla Byn">'
        + '<label for="g-tname">Lagets namn</label><input id="g-tname" name="tname" required maxlength="60" value="' + esc(t.name || '') + '" placeholder="t.ex. P2015 eller Flickor 12">'
        + '<label for="g-tg">Lag</label><select id="g-tg" name="tg" class="of-grind-select">' + ['Pojkar', 'Flickor', 'Mixat', 'Herr', 'Dam'].map(v => opt(v, t.g || 'Pojkar')).join('') + '</select>'
        + '<label for="g-ty">Spelarna är födda</label><select id="g-ty" name="ty" class="of-grind-select"><option value="">Seniorer / vuxna</option>'
        + Array.from({ length: 16 }, (_, i) => yNow - 5 - i).map(y => '<option value="' + y + '"' + (Number(t.y) === y ? ' selected' : '') + '>' + y + ' (' + (yNow - y) + ' år i år)</option>').join('') + '</select>'
        + '<small class="of-grind-hint">Spelformen väljs efter åldern (3 mot 3 upp till 11 mot 11).</small>'
        + '<button class="of-grind-btn" type="submit"' + (st.busy ? ' disabled' : '') + '>' + (st.busy ? 'Sparar …' : st.teamMode === 'change' ? 'Spara' : 'Spara och fortsätt') + '</button></form>' + msg
        + '<div class="of-grind-row">' + (st.teamMode === 'change' ? '<button type="button" class="of-grind-link" data-g="teamcancel">Avbryt</button>' : '<button type="button" class="of-grind-link" data-g="teamskip">Jag tränar inget lag just nu</button>') + '</div>';
    } else if (st.phase === 'team') {
      const c = st.teamClub; const teams = clubTeams(c); const groups = {};
      teams.forEach(t => { (groups[t.g || 'Lag'] = groups[t.g || 'Lag'] || []).push(t); });
      const name = M()?.state.user?.user_metadata?.name || '';
      body = '<span class="of-eyebrow">' + esc(c?.name || 'Klubben') + '</span><h1>' + (st.teamMode === 'change' ? 'Dina lag' : 'Vilket lag tränar du?') + '</h1>'
        + '<p class="of-grind-lead">' + (st.teamMode === 'change' ? 'Välj de lag du tränar. Det första blir ditt aktiva lag.' : 'Välj ditt lag så anpassas pass, övningar och läroplan efter åldern. Du kan välja flera.') + '</p>'
        + '<form class="of-grind-form" data-g="team"><label for="g-name">Ditt förnamn</label><input id="g-name" name="name" autocomplete="given-name" maxlength="40" value="' + esc(name) + '" placeholder="Så hälsar appen på dig">'
        + (st.teamMode === 'change' && st.picked.length > 1 ? '<label for="g-active">Aktivt lag i appen</label><select id="g-active" name="active" class="of-grind-select">' + teams.filter(t => st.picked.includes(t.id)).map(t => '<option value="' + esc(t.id) + '"' + (t.id === st.picked[0] ? ' selected' : '') + '>' + esc(t.name) + '</option>').join('') + '</select><small class="of-grind-hint">Lagen du kryssar i nedan sparas. Det aktiva laget måste vara ikryssat.</small>' : '')
        + Object.entries(groups).map(([grp, list]) => '<fieldset class="of-grind-teams"><legend>' + esc(grp) + '</legend>' + list.map(t =>
          '<label class="of-grind-team"><input type="checkbox" name="team" value="' + esc(t.id) + '"' + (st.picked.includes(t.id) ? ' checked' : '') + '><span>' + esc(t.name) + '</span></label>').join('') + '</fieldset>').join('')
        + '<button class="of-grind-btn" type="submit"' + (st.busy ? ' disabled' : '') + '>' + (st.busy ? 'Sparar …' : st.teamMode === 'change' ? 'Spara' : 'Spara och fortsätt') + '</button></form>' + msg
        + '<div class="of-grind-row">' + (st.teamMode === 'change' ? '<button type="button" class="of-grind-link" data-g="teamcancel">Avbryt</button>' : '<button type="button" class="of-grind-link" data-g="teamskip">Jag tränar inget lag just nu</button>') + '</div>';
    } else if (st.phase === 'devices') {
      const fmt = t => { try { return new Date(t).toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' }); } catch (e) { return ''; } };
      body = '<span class="of-eyebrow">Enhetsgräns</span><h1>Kontot används redan</h1>'
        + '<p class="of-grind-lead">Ditt konto är aktivt på ' + st.devices.length + ' enheter, och licensen tillåter ' + st.limit + ' per tränare. Logga ut en av dem för att använda den här.</p>'
        + '<ul class="of-grind-devices">' + st.devices.map(d => '<li><span><b>' + esc(d.label || 'Okänd enhet') + '</b><small>Senast använd ' + esc(fmt(d.last_seen)) + '</small></span>'
          + '<button type="button" class="of-grind-btn is-ghost" data-g="replace" data-id="' + esc(d.id) + '"' + (st.busy ? ' disabled' : '') + '>Logga ut den</button></li>').join('') + '</ul>'
        + msg + '<p class="of-grind-alt">Kontot är personligt. Kollegor behöver en egen inbjudan från klubbens ansvariga.</p>'
        + '<div class="of-grind-row"><button type="button" class="of-grind-link" data-g="out">Logga ut här i stället</button></div>';
    } else {
      const clubs = st.access?.clubs || [];
      const expired = clubs.filter(c => !c.active);
      body = '<span class="of-eyebrow">Ingen aktiv licens</span><h1>Nästan där</h1>'
        + '<p class="of-grind-lead">Du är inloggad som <b>' + esc(user.email) + '</b>, men kontot är inte kopplat till någon klubb med aktiv licens.</p>'
        + (expired.length ? '<p class="of-grind-msg">' + expired.map(c => isSolo(c) ? 'Din egen licens gick ut ' + esc(c.valid_until) + '. Förnya den på ovningsfabriken.se eller kontakta Övningsfabriken.' : esc(c.name) + 's licens gick ut ' + esc(c.valid_until) + '. Kontakta klubbens ansvariga.').join('<br>') + '</p>' : '')
        + msg
        + '<ul class="of-grind-steps"><li>Har du fått en <b>inbjudningslänk</b>? Öppna den igen, så kopplas du till klubben.</li><li>Ansvarig för klubben, eller saknas klubben? <button type="button" class="of-grind-inlink" data-g="req">Begär tillgång</button> så hör vi av oss.</li></ul>'
        + '<div class="of-grind-row"><button type="button" class="of-grind-btn is-ghost" data-g="retry">Försök igen</button><button type="button" class="of-grind-link" data-g="out">Logga ut</button></div>';
    }
    const club = brandInfo?.crest ? ' has-club' : '';
    return '<div class="of-grind-card' + club + '" role="dialog" aria-modal="true" aria-labelledby="g-title"><div class="of-grind-side" aria-hidden="true"><div>' + brandHTML() + '<p>Planera träningen.<br>Utveckla spelarna.</p></div></div>'
      + '<div class="of-grind-main"><button type="button" class="of-grind-lang" data-sprak-open aria-label="Språk / Language"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg><span translate="no">' + (window.OF_SPRAK?.label() || 'Svenska') + '</span></button><div class="of-grind-mobile-logo">' + brandHTML() + '</div>' + body.replace('<h1>', '<h1 id="g-title">') + dev + '</div></div>';
  }
  /* ---------- G6: Begär tillgång – sparas i tabellen leads ---------- */
  const knownClubs = () => [...new Set((window.OF_SIGN_IN?.teams || []).map(t => t.club))].sort((a, b) => a.localeCompare(b, 'sv'));
  function requestHTML(user, msg) {
    if (st.reqDone) return '<span class="of-eyebrow">Tack!</span><h1>Förfrågan är skickad</h1><p class="of-grind-lead">Vi hör av oss till <b>' + esc(st.reqDone) + '</b> så snart vi kan, oftast inom ett par dagar.</p>'
      + '<div class="of-grind-row"><button type="button" class="of-grind-btn is-ghost" data-g="reqback">Tillbaka</button></div>';
    const meta = user?.user_metadata || {};
    return '<span class="of-eyebrow">Begär tillgång</span><h1>Vilken klubb gäller det?</h1>'
      + '<p class="of-grind-lead">Övningsfabriken används av klubbar med licens. Fyll i uppgifterna så kontaktar vi dig eller klubbens ansvariga.</p>'
      + '<form class="of-grind-form" data-g="req">'
      + '<label for="g-req-club">Klubb</label><input id="g-req-club" name="club" list="g-req-clubs" required maxlength="160" autocomplete="organization" placeholder="Sök eller skriv klubbens namn">'
      + '<datalist id="g-req-clubs">' + knownClubs().map(c => '<option value="' + esc(c) + '">').join('') + '</datalist>'
      + '<label for="g-req-name">Ditt namn</label><input id="g-req-name" name="name" required maxlength="120" autocomplete="name" value="' + esc(meta.name || '') + '">'
      + '<label for="g-req-mail">E-post</label><input id="g-req-mail" name="email" type="email" required autocomplete="email" value="' + esc(user?.email || '') + '">'
      + '<label for="g-req-role">Din roll</label><select id="g-req-role" name="role" class="of-grind-select"><option value="coach">Tränare – vill gå med i klubbens licens</option><option value="owner">Ansvarig – vill ha licens för klubben</option></select>'
      + '<label for="g-req-n">Ungefär hur många tränare? (valfritt)</label><input id="g-req-n" name="n" type="number" inputmode="numeric" min="1" max="500">'
      + '<label for="g-req-msg">Meddelande (valfritt)</label><textarea id="g-req-msg" name="message" rows="3" maxlength="1500" class="of-grind-text"></textarea>'
      + '<label class="of-grind-check"><input type="checkbox" name="consent" required> Jag godkänner att Övningsfabriken sparar uppgifterna för att kontakta mig.</label>'
      + '<button class="of-grind-btn" type="submit"' + (st.busy ? ' disabled' : '') + '>' + (st.busy ? 'Skickar …' : 'Skicka förfrågan') + '</button></form>' + msg
      + '<div class="of-grind-row"><button type="button" class="of-grind-link" data-g="reqback">Tillbaka</button></div>';
  }
  async function sendRequest(f) {
    const v = n => (f.elements[n]?.value || '').trim();
    const owner = v('role') === 'owner'; const n = parseInt(v('n'), 10);
    const row = { name: v('name').slice(0, 120), club: v('club').slice(0, 160), email: v('email').slice(0, 254), coaches_count: n >= 1 && n <= 500 ? n : null,
      interest: owner ? 'Licens för hela klubben' : 'Tränarlicens', message: ('[Från appen – ' + (owner ? 'ansvarig' : 'tränare') + '] ' + v('message')).slice(0, 2000), consent: true };
    st.busy = true; st.msg = ''; show();
    try { const { error } = await M().sb.from('leads').insert(row); if (error) throw error; st.reqDone = row.email; }
    catch (err) { st.msg = 'Förfrågan kunde inte skickas just nu. Kontrollera uppkopplingen och försök igen.'; }
    st.busy = false; show();
  }
  function show() {
    hideSplash();
    const r = ensureRoot(); r.hidden = false; document.documentElement.classList.add('of-grind-on');
    const focus = document.activeElement?.id; const vals = {};
    r.querySelectorAll('input').forEach(i => { vals[i.id || i.name] = i.value; });
    r.innerHTML = view();
    r.querySelectorAll('input').forEach(i => { if (vals[i.id || i.name]) i.value = vals[i.id || i.name]; });
    (focus && document.getElementById(focus) || r.querySelector('input'))?.focus({ preventScroll: true });
  }
  function hide() { if (root) { root.hidden = true; root.innerHTML = ''; } document.documentElement.classList.remove('of-grind-on'); }

  const appLoaded = () => { try { return typeof (0, eval)('render') === 'function'; } catch (e) { return false; } };
  function refreshApp() {
    const ST = (() => { try { return (0, eval)('ST'); } catch (e) { return null; } })();
    if (open) { hide(); if (!appLoaded()) window.OF_SKYDD?.loadApp(); else { applyAccount(); hideSplash(); } }
    else if (ST && ST.view === 'dev' && devOn()) hide(); else show();
    try { if (appLoaded()) (0, eval)('render')(); } catch (e) { }
  }
  function devStandalone() {
    hide();
    const app = document.getElementById('app');
    if (app && window.OF_DEV) {
      app.className = 'wrap of-workspace';
      app.innerHTML = '<p class="of-muted-note" style="margin:0 0 8px">Utvecklarläge utan inloggning. <button type="button" class="of-text-action" data-g-login>Logga in</button></p>' + OF_DEV.html();
      if (!app.dataset.gLogin) { app.dataset.gLogin = '1'; app.addEventListener('click', e => { if (e.target.closest('[data-g-login]')) { st.phase = M()?.state.user ? st.phase : 'login'; show(); } }); }
      OF_DEV.mount();
    }
  }

  /* ---------- Logik ---------- */
  // GR-021: en ogiltig inbjudan ska inte se ut som en giltig
  function dropInvite() { invite = null; try { localStorage.removeItem('of-inbjudan'); } catch (e) { } try { const u = new URL(location.href); u.searchParams.delete('inbjudan'); history.replaceState(null, '', u); } catch (e) { } }
  const friendly = (e) => {
    const m = e?.message || String(e);
    if (/Invalid login credentials/i.test(m)) return 'Fel e-post eller lösenord.';
    if (/already registered|already exists/i.test(m)) { st.mode = 'login'; return 'Det finns redan ett konto med den e-posten. Logga in med ditt lösenord, eller tryck Glömt lösenordet? nedan så får du en inloggningslänk på mejlen.'; }
    if (/Password should be at least/i.test(m)) return 'Lösenordet måste vara minst 8 tecken.';
    if (/Email not confirmed/i.test(m)) return 'E-postadressen är inte bekräftad än.';
    if (/rate|seconds/i.test(m)) return 'För många försök. Vänta en stund och försök igen.';
    if (/Failed to fetch|NetworkError|Load failed|network/i.test(m)) return 'Ingen kontakt med Övningsfabriken. Kontrollera nätet och försök igen.';
    return esc(m);
  };

  async function check() {
    lastCheck = Date.now();
    const user = M()?.state.user;
    if (!user) { open = false; writeCache(null); st.phase = 'login'; refreshApp(); return; }
    if (!readCache() || !open) { st.phase = 'checking'; if (!open) show(); }
    try {
      if (invite) {
        try {
          const r = await M().rpc('accept_invite', { invite_token: invite });
          st.msg = ''; st.inviteClub = r?.club || '';
          (window.toast || (() => { }))(r?.already ? 'Du är redan med i ' + r.club : 'Välkommen till ' + r.club + '!');
        } catch (e) { st.msg = 'Inbjudan kunde inte användas: ' + friendly(e); }
        invite = null; try { localStorage.removeItem('of-inbjudan'); } catch (e) { }
        const u = new URL(location.href); u.searchParams.delete('inbjudan');
        if (!u.searchParams.get('team') && u.searchParams.get('utan-lag') !== '1' && /app\.html$/.test(u.pathname)) u.searchParams.set('utan-lag', '1');
        history.replaceState(null, '', u.toString());
      }
      const reg = await M().rpc('register_device', { dev: M().deviceId(), dev_label: M().deviceLabel() });
      if (reg && reg.ok === false) {
        open = false; writeCache(null); st.phase = 'devices'; st.devices = reg.devices || []; st.limit = reg.limit; refreshApp(); return;
      }
      const a = prepAccess(await M().rpc('my_access'));
      st.access = a;
      const ok = !!(a?.admin || (a?.clubs || []).some(c => c.active));
      open = ok; writeCache(ok ? { ok, at: Date.now(), uid: user.id, access: a } : null);
      window.OF_ACCESS = a;
      st.phase = ok ? 'open' : 'nolicense';
      const pc = primary();
      if (pc) setBrand(pc, true);
      let skipped = false; try { skipped = localStorage.getItem(skipKey(user.id, pc?.id)) === '1'; } catch (e) { }
      if (ok && pc && isSolo(pc) && pc.active && !(pc.own_teams || []).length && !skipped) {
        open = false; st.phase = 'ownteam'; st.teamMode = 'first'; st.teamClub = pc;
      } else if (ok && pc && !(pc.teams || []).length && clubTeams(pc).length && !skipped) {
        open = false; st.phase = 'team'; st.teamMode = 'first'; st.teamClub = pc; st.picked = [];
      } else if (ok) welcome();
    } catch (e) {
      const c = readCache();
      if (c?.ok && c.uid === user.id && Date.now() - c.at < DAYS7) { open = true; st.phase = 'open'; window.OF_ACCESS = c.access; st.access = c.access; }
      else { open = false; st.phase = 'nolicense'; st.msg = 'Kunde inte kontrollera licensen: ' + friendly(e); }
    }
    refreshApp();
  }

  async function onSubmit(e) {
    const f = e.target; const kind = f.dataset.g; if (!kind) return;
    e.preventDefault();
    if (kind === 'req') { sendRequest(f); return; }
    if (kind === 'auth') {
      const email = f.elements.email.value.trim(), password = f.elements.password.value;
      st.busy = true; st.msg = ''; show();
      try {
        if (st.mode === 'signup') {
          const d = await M().signUp(email, password, (f.elements.first?.value || '').trim());
          if (!d.session) { st.msg = 'Kontot är skapat men behöver bekräftas. Kontakta Övningsfabriken.'; }
        } else await M().signInPassword(email, password);
      } catch (err) { st.msg = friendly(err); }
      st.busy = false; if (!M().state.user) show();
    }
    if (kind === 'ownteam') {
      const v = n => (f.elements[n]?.value || '').trim();
      const name = v('name'); const y = parseInt(v('ty'), 10) || null;
      if (!v('tname')) { st.msg = 'Skriv lagets namn, eller tryck "Jag tränar inget lag just nu".'; show(); return; }
      st.busy = true; st.msg = ''; show();
      try {
        const c = st.teamClub;
        const t = await M().rpc('set_my_own_team', { cid: c.id, team_name: v('tname'), team_group: v('tg'), birth_year: y, coach_club: v('home') });
        if (name !== (M().state.user?.user_metadata?.name || '')) await M().sb.auth.updateUser({ data: { name } });
        (st.access?.clubs || []).forEach(x => { if (x.id === c.id) { x.own_teams = [t]; x.teams = [t.id]; x.home_club = v('home') || null; } });
        c.own_teams = [t]; c.teams = [t.id]; c.home_club = v('home') || null; setBrand(c, true);
        writeCache({ ok: true, at: Date.now(), uid: M().state.user.id, access: st.access }); window.OF_ACCESS = st.access;
        st.busy = false; open = true; st.phase = 'open'; forceTeam = t.id;
        refreshApp(); if (st.teamMode === 'first') welcome();
      } catch (err) { st.busy = false; st.msg = friendly(err); show(); }
      return;
    }
    if (kind === 'team') {
      const ids = [...f.querySelectorAll('input[name=team]:checked')].map(i => i.value);
      const name = f.elements.name.value.trim();
      if (!ids.length) { st.msg = 'Välj minst ett lag, eller tryck "Jag tränar inget lag just nu".'; show(); return; }
      st.busy = true; st.msg = ''; show();
      try {
        const c = st.teamClub;
        // aktivt lag först: behåll nuvarande om det fortfarande är valt
        const act = f.elements.active?.value;
        const cur = act && ids.includes(act) ? act : (st.teamMode === 'change' && st.picked[0] && ids.includes(st.picked[0]) ? st.picked[0] : null);
        const ordered = cur ? [cur, ...ids.filter(i => i !== cur)] : ids;
        await M().rpc('set_my_teams', { cid: c.id, team_ids: ordered });
        if (name !== (M().state.user?.user_metadata?.name || '')) await M().sb.auth.updateUser({ data: { name } });
        c.teams = ordered; (st.access?.clubs || []).forEach(x => { if (x.id === c.id) x.teams = ordered; });
        writeCache({ ok: true, at: Date.now(), uid: M().state.user.id, access: st.access }); window.OF_ACCESS = st.access;
        st.busy = false; open = true; st.phase = 'open'; forceTeam = ordered[0];
        refreshApp(); if (st.teamMode === 'first') welcome();
      } catch (err) { st.busy = false; st.msg = friendly(err); show(); }
      return;
    }
    if (kind === 'link') {
      const btn = f.querySelector('button'); btn.disabled = true;
      try { await M().signIn(f.elements.email.value.trim()); st.msg = 'Klart! Öppna mejlet och tryck på länken' + (invite ? ' – inbjudan följer med automatiskt.' : '.') + ' Kolla skräpposten om det dröjer.'; }
      catch (err) { st.msg = friendly(err); }
      show();
    }
  }
  async function onClick(e) {
    const b = e.target.closest('[data-g]'); if (!b || b.tagName === 'FORM') return;
    const a = b.dataset.g;
    if (a === 'mode') { st.mode = b.dataset.v; st.msg = ''; show(); }
    if (a === 'req') { st.reqFrom = st.phase; st.phase = 'request'; st.reqDone = ''; st.msg = ''; show(); }
    if (a === 'reqback') { st.phase = st.reqFrom || 'login'; st.reqDone = ''; st.msg = ''; show(); }
    if (a === 'out') { try { await M().signOut(); } catch (err) { if (err.code !== 'osynkat' || !confirm(err.message + '\n\nLogga ut ändå?')) { st.msg = err.code === 'osynkat' ? 'Du är kvar inloggad. Anslut till nätet så sparas ändringarna, logga sedan ut.' : friendly(err); show(); return; } await M().signOut({ force: true }); } open = false; writeCache(null); st.msg = ''; show(); }
    if (a === 'retry') { st.msg = ''; check(); }
    if (a === 'teamskip') { try { localStorage.setItem(skipKey(M().state.user.id, st.teamClub?.id), '1'); } catch (err) { } open = true; st.phase = 'open'; refreshApp(); welcome(); }
    if (a === 'teamcancel') { open = true; st.phase = 'open'; hide(); }
    if (a === 'replace') {
      st.busy = true; st.msg = ''; show();
      try { const r = await M().rpc('replace_device', { dev: M().deviceId(), dev_label: M().deviceLabel(), remove_dev: b.dataset.id }); if (r?.ok === false) { st.devices = r.devices || []; } else { st.busy = false; return check(); } }
      catch (err) { st.msg = friendly(err); }
      st.busy = false; show();
    }
    if (a === 'dev') {
      if (appLoaded()) { try { (0, eval)('ST').view = 'dev'; } catch (err) { } hide(); try { (0, eval)('render')(); } catch (err) { } }
      else devStandalone();
    }
  }

  let lastUid;
  function boot() {
    if (!M()) { setTimeout(boot, 50); return; }
    if (open) window.OF_SKYDD?.loadApp();
    if (!M().sb) { open = false; st.phase = 'nolicense'; st.msg = 'Kunde inte ansluta till Övningsfabriken. Kontrollera nätet och ladda om sidan.'; show(); return; }
    if (invite && M().sb) M().rpc('invite_info', { invite_token: invite }).then(r => { if (r?.ok) { st.inviteClub = r.name; st.inviteRole = r.role; setBrand(r, false); if (!open) show(); if (!M().state.user) inviteIntro(r); } else if (r && r.ok === false) { dropInvite(); st.mode = 'login'; st.msg = 'Inbjudningslänken gäller inte längre. Den kan vara använd, borttagen eller för gammal. Be klubbens ansvariga om en ny länk. Har du redan ett konto kan du logga in här.'; if (!open) show(); } }).catch(() => { });
    else if (q.get('klubb') && M().sb) M().rpc('club_brand', { club_slug: q.get('klubb') }).then(r => { if (r?.name) { setBrand(r, true); if (!open) show(); } }).catch(() => { });
    M().ready.then(() => { lastUid = M().state.user?.id; if (open && lastUid) welcome(); check(); });
    M().on(s => { const uid = s.user?.id; if (uid !== lastUid) { lastUid = uid; open = false; check(); } });
  }
  if (!open) document.documentElement.classList.add('of-grind-on');
  /* Kontrollera igen när appen öppnas på nytt (högst var tionde minut), så att en utloggad enhet låses */
  let lastCheck = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && M()?.state.user && Date.now() - lastCheck > 6e5) { lastCheck = Date.now(); check(); }
  });
  /* Ställ in tränarens lag och namn i appen när den har laddats */
  let forceTeam = null;
  function applyAccount() {
    const ST = g('ST'); if (!ST || !appLoaded()) return;
    injectOwnTeams();
    const c = primary() || (window.OF_ACCESS?.clubs || [])[0]; const user = M()?.state.user;
    window.OF_PROFILE = { name: user?.user_metadata?.name || '', club: c || null, crest: crestFor(c) };
    const AL = g('JFA_ALIAS') || {}; const teams = (c?.teams || []).map(id => AL[id] || id);   // lag som bytt id i klubbens laglista
    const want = forceTeam || (teams.length && !teams.includes(ST.team) ? teams[0] : null); forceTeam = null;
    if (want) {
      const t = (g('CLUB_TEAMS') || []).find(x => x.id === want);
      if (t) { g('applyTeam')(t); ST.workspaceTeamChoice = true; ST.bankJ = { t: t.id, sf: '' }; try { g('persist')(); } catch (e) { } }
    }
    try { g('render')(); } catch (e) { }
  }
  function pickTeam() {
    const c = primary(); if (c && isSolo(c)) { st.teamClub = c; st.teamMode = 'change'; st.msg = ''; st.phase = 'ownteam'; open = true; show(); return true; }
    if (!c || !clubTeams(c).length) return false;
    st.teamClub = c; st.teamMode = 'change'; st.picked = (c.teams || []).slice(); st.msg = ''; st.phase = 'team'; open = true;
    show(); return true;
  }
  function appReady() { applyAccount(); hideSplash(); }
  setTimeout(hideSplash, 4000);
  window.OF_GRIND = { allowed, show, check, isOpen: () => open, pickTeam, appReady, applyAccount, welcome: () => welcome(true) };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
