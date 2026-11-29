/* ======================================================================
   KODKARTA – läs detta först
   Appen är byggd i lager (v1 → v27). Varje lager ligger i en egen sektion
   längre ner och märks med en rubrik som "---------- vNN: ... ----------".
   Mönster: ett senare lager ändrar en tidigare funktion genom att spara den
   gamla ("const __render24 = render;") och lägga en ny ovanpå
   ("render = function () { ... __render24() ... }"). Den SISTA definitionen
   av en funktion är alltid den som gäller. Äldre versioner som helt ersatts
   är borttagna och ersatta med "var namn;" så att inget annat påverkas.
   Viktiga delar:
   - Tillstånd och lokal lagring: ST, SAVED (ovningsfabriken.v1), SESS (.sess), MX (.match)
   - Molnsynk: initDb → syncSess → syncMx. All databaskod går via wrapDb (v27),
     som visar synkstatus, fångar fel och lägger andra tränares data under
     data/users/<id>/c/... Ägaren sparar i saved, sessions, plans och mx*.
   - Lagbanken (v27): samlingen team/, läsbar för alla med länken.
   - Utveckling (v28): matchbetyg per skede (m.own) → utvecklingspass (s.devFrom/devStage)
     → Pass › Utveckling visar minuter per skede, luckor och om passen gav effekt.
   - Match för ungdom (v32): youthMatch(m) ger Före · Matchdag · Efter. m.live.pp = minuter per position,
     m.live.start = startelva, ST.roster = lagets trupp. seasonPlay() summerar säsongen.
   - Animationskontroll (v29): animCheck(b) jämför varje animation med texten; animReport()
     ger siffrorna. Mallarna lek och ssg (TPL) läser spelarantal och regler ur texten.
   - Passbyggaren (v30): passOk(b) = hela texten (ej SvFF-länk), rätt ålder och spelform.
     readIntent(q) tolkar tränarens ord till skede/stämning. localBuild skrivs om här.
   - AI: allt går via useCap('sample'); passbyggaren använder reflPromptText()
     så att lagets betyg från reflektionerna styr nästa förslag.
   - Övningsdata: BANK (egna och inspirerade), SVB_ROWS (SvFF Övningsbanken,
     bara fakta och länk), LP (läroplan), _X/_AN (animationer).
   ====================================================================== */
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const clone = o => JSON.parse(JSON.stringify(o));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Spelets indelning (SvFF:s spelmodell) ---------- */
const PHASES = {
  att: { label: 'Anfall', cls: 'att', stages: ['Speluppbyggnad', 'Kontring', 'Komma till avslut och göra mål'] },
  def: { label: 'Försvar', cls: 'def', stages: ['Återerövring', 'Förhindra speluppbyggnad', 'Förhindra och rädda avslut'] },
  tra: { label: 'Omställning', cls: 'tra', stages: ['Omställning till anfall', 'Omställning till försvar'] },
  mix: { label: 'Blanda', cls: 'mix', stages: [] },
};
const TYPES = ['Rondo', 'Positionsspel', 'Spelövning med riktning', 'Smålagsspel', 'Överlägsenhet (t.ex. 3 mot 2)', 'Duell (1 mot 1, 2 mot 2)', 'Avslutsövning', 'Matchlikt spel'];
const AGES = ['6–9 år', '10–12 år', '13–15 år', '16–19 år', 'Senior'];
const LEVELS = [['UEFA C', 'Grund: en tydlig princip och enkel organisation'], ['UEFA B', 'Fördjupning: roller, grupper och skeden'], ['UEFA A', 'Avancerad: lagprinciper, spelytor, korridorer och typ av fördel']];
const AREAS = ['Liten yta', 'Kvarts plan', 'Halv plan', 'Hel plan'];
const phaseKey = name => { for (const k of ['att', 'def', 'tra']) if (PHASES[k].label === name) return k; return 'att'; };
const allStages = () => ['att', 'def', 'tra'].flatMap(k => PHASES[k].stages.map(s => ({ phase: PHASES[k].label, stage: s })));
/* ---------- Övningsbank: beprövade format från UEFA-, FA- och FIFA-material, egna formuleringar ---------- */
const SOURCES = {
  fa_press: { org: 'The FA · England Football Learning', title: 'Pressing and covering session', url: 'https://learn.englandfootball.com/sessions/resources/2026/Pressing-and-covering-session-read-and-react' },
  fa_tackle: { org: 'The FA · England Football Learning', title: 'Pressing and tackling session', url: 'https://learn.englandfootball.com/sessions/resources/2025/Pressing-and-tackling-session-challenge-read-and-react' },
  fa_playout: { org: 'The FA · England Football Learning', title: 'Playing out to attack', url: 'https://learn.englandfootball.com/sessions/resources/2025/Attacking-session-playing-out-to-attack' },
  fa_counter: { org: 'The FA · Boot Room', title: 'Attacking and counter-attacking', url: 'https://www.thefa.com/bootroom/resources/coaching/attacking-and-counter-attacking' },
  fa_2v2: { org: 'The FA · Boot Room', title: '2v2 attack vs defence', url: 'https://www.thefa.com/bootroom/resources/coaching/2v2-attack-vs-defence' },
  fa_bcourse: { org: 'The FA · UEFA B-kurs, dag 3', title: 'Pressing, sliding and screening, transition', url: 'https://www.thefa.com/news/2014/mar/21/jamie-bradbury-uefa-b-coaching-day-three' },
  fifa_low: { org: 'FIFA Training Centre', title: 'Session plan: från 1 mot 3 till 11 mot 11 mot lågt försvar', url: 'https://fifatrainingcentre.com/media/native/test/FIFA_Session_Plan_Boothroyd.pdf' },
  faw_b16: { org: 'FAW UEFA B-licens (sessionsplan)', title: 'Session plan 16 – switching play', url: 'https://www.sportsessionplanner.com/s/jyYLi/FAW-UEFA-B-LICENSE-Task-2---Session-Plan-16-Specific-Practice-into-SSG.html' },
  ub_drib: { org: 'UEFA B-licens (sessionsplan)', title: 'Moving with the ball', url: 'https://www.sportsessionplanner.com/s/i27cb/UEFA-B-Licence---Moving-with-the-ball.html' },
  ub_press: { org: 'UEFA B-licens (sessionsplan)', title: 'Pressing', url: 'https://www.sportsessionplanner.com/s/y3fsb/UEFA-B---Pressing.html' },
  ub_counter: { org: 'UEFA/FAW B-licens (sessionsplan)', title: 'Counter/reactive pressure', url: 'https://www.sportsessionplanner.com/s/tDlQh/Callum-Lavin--UEFA-FAW-B-Licence--Counter-Reactive-Pressure.html' },
  ua_press: { org: 'UEFA A-licens (sessionsplan)', title: 'High press 4-2-3-1 vs 3-4-3', url: 'https://www.sportsessionplanner.com/s/0Gvxi/A-Licence-High-Press-4-2-3-1-vs-3-4-3.html' },
  crosses: { org: 'Akademisession (sessionsplan)', title: 'Defending crosses', url: 'https://sportsessionplanner.com/s/vPwQh/Defending-Crosses.html' },
  pdp: { org: 'Player Development Project', title: 'Rondos och positionsspel 4 mot 4 + 3', url: 'https://playerdevelopmentproject.com/tag/rondo' },
  svff: { org: 'SvFF · Blågula tråden', title: 'Spelets skeden, roller och principer', url: 'https://www.varmlandsff.se/4a3911/globalassets/distrikt/varmland/dokument/utbildning/spelarutbildning/spelet-blagula-traden-2026---arbetssatt-vff.pdf' },
};
const BANK = [
  // ---- Anfall: Speluppbyggnad ----
  { id: 'b01', name: 'Rondo 5 mot 2 med poäng', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo', min: 5, max: 28, ages: '10+', level: 'C', orig: '5 mot 2 i en ruta på ca 8 x 8 m', org: 'Fem spelare runt en ruta och två försvarare inne. Laget med boll håller den med få touch. Fler spelare: parallella rutor med 5–7 spelare i varje.', rules: 'Fem passningar i rad ger 1 poäng till laget med boll. Bollvinst ger 1 poäng till försvararna, och den som tappade går in.', points: ['Öppen kropp mot nästa passning', 'Passa till den fot som gör nästa aktion lätt', 'Rör dig så att du alltid är spelbar för bollhållaren'], src: 'ub_counter' },
  { id: 'b02', name: 'Positionsspel 4 mot 4 + 3 jokrar', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Positionsspel', min: 9, max: 22, ages: '12+', level: 'B', orig: '4 mot 4 med tre neutrala jokrar, ca 30 x 25 m', org: 'Två lag om fyra spelar om bollen, tre jokrar (en i varje ände och en i mitten) spelar alltid med laget som har bollen. Ger 7 mot 4 i bollinnehav.', rules: 'Poäng när bollen går från ena kortsidesjokern till den andra. Jokrarna har två touch.', points: ['Ta yta så att du kan spela framåt tidigt', 'Scanna innan du får bollen', 'Skapa trianglar runt bollhållaren'], src: 'pdp' },
  { id: 'b03', name: 'Uppspel med säker zon för målvakten', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Spelövning med riktning', min: 12, max: 20, ages: '11+', level: 'B', orig: '16 spelare på ca 50 x 40 m, ett stort mål i varje ände och två småmål, en säker zon på ca 9 x 18 m runt målvakten', org: 'Anfallande lag startar med målvakten i den säkra zonen där ingen får pressa. Varje lag har en spelare på varje kant utanför planen.', rules: 'Anfallarna kombinerar för att göra mål i det stora målet. Vinner försvararna bollen gör de mål i ett småmål eller spelar till sin målvakt.', points: ['Positionera dig så att bollhållaren alltid har ett tydligt passningsalternativ', 'Använd kombinationer med två och tre spelare för att öppna försvaret', 'Bred och djup när målvakten har bollen'], easier: 'Underläge för försvararna', harder: 'Ta bort den säkra zonen eller kräv att alla passningar går framåt', src: 'fa_playout' },
  { id: 'b04', name: 'Spelvändning för poäng', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Spelövning med riktning', min: 14, max: 22, ages: '12+', level: 'B', orig: '9 mot 9 på halvplan plus ca 10 m, stort mål och två småmål', org: 'Anfallande lag bygger från mittbackarna. Försvarande lag pressar för att stänga ena sidan. Försvarets två anfallare är låsta i mittzonen.', rules: 'Anfallarna får 1 poäng för en spelvändning mellan korridorerna och 3 poäng för mål efter en vändning på sista tredjedelen. Försvararna får 1 poäng för bollvinst och 3 för mål i ett småmål.', points: ['Stödvinklar och rörlighet runt bollen', 'Locka över försvaret till ena sidan och vänd', 'Passningens fart och riktning avgör om vändningen lyckas'], src: 'faw_b16' },
  { id: 'b05', name: 'Driv förbi mittlinjen, 4 mot 2 i varje halva', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Spelövning med riktning', min: 14, max: 20, ages: '11+', level: 'B', orig: '7 mot 7 eller 8 mot 8 plus målvakter med 4 mot 2 i varje planhalva', org: 'Planen delas på mitten. Laget med boll har överlägsenhet i egen halva och ska ta sig in i motståndarens halva.', rules: 'Bara genom att driva bollen över mittlinjen får man komma in i motståndarhalvan. Två spelare får följa med, så det blir 4 mot 4 framåt. Försvarare får bara försvara i sin halva. Målvakten spelar alltid ut.', points: ['Bygg tålmodigt och dra isär motståndarna', 'Driv in i ytan när den öppnar sig', 'Den som driver ska ha stöd i rätt vinkel direkt'], harder: 'Tillåt både driv och passning över linjen', src: 'ub_drib' },
  // ---- Anfall: Kontring ----
  { id: 'b06', name: 'Anfall och kontring i fyra zoner', phase: 'Anfall', stage: 'Kontring', type: 'Överlägsenhet (t.ex. 3 mot 2)', min: 11, max: 18, ages: '11+', level: 'B', orig: '15 spelare på ca 60 x 18 m indelat i fyra zoner (10, 20, 5 och 30 m) med mål i båda ändar', org: 'Anfallarna startar hos målvakten, går 3 mot 1 i första zonen och sedan mot två kontringsspelare. Väntande lag står bakom målet.', rules: 'Bara anfallarna får gå in i den smala säkra zonen. Tappar de bollen kliver en väntande kontringsspelare in och kontringslaget anfaller direkt mot andra målet.', points: ['Skapa yta och kommunicera för att slå motståndarna', 'Passa med rätt tyngd och precision', 'Kontra snabbt in i ytan bakom motståndarna'], harder: 'Ta bort den säkra zonen eller lägg till en tidsgräns', src: 'fa_counter' },
  { id: 'b07', name: 'Vinn i motståndarens halva och avsluta', phase: 'Anfall', stage: 'Kontring', type: 'Smålagsspel', min: 8, max: 20, ages: '8+', level: 'C', orig: 'Smålagsspel på planer med mittlinje', org: 'Vanligt smålagsspel med mittlinje, gärna flera parallella planer.', rules: 'Mål räknas som tre om bollen vunnits i motståndarens halva och laget gör mål innan den hamnar i egen halva.', points: ['Första passningen eller drivningen framåt', 'Löp förbi bollhållaren in i djupet', 'Avsluta tidigt innan försvaret hinner tillbaka'], src: 'fa_tackle' },
  // ---- Anfall: Komma till avslut och göra mål ----
  { id: 'b08', name: '1 mot 3 med stödspelare och avslut', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', min: 10, max: 14, ages: '10+', level: 'B', orig: '12 spelare i tre grupper om fyra på 30 x 40 m med stort mål och målvakt', org: 'Fyra aktionsspelare inne i ytan, två kantspelare på varje sida och fyra centrala spelare framför ytan. Byt roller ofta.', rules: 'De centrala spelarna spelar in bollen. Mottagaren blir anfallare mot de tre andra. Anfallaren får kombinera med kant- och mittspelarna. Den som vinner bollen blir anfallare.', points: ['Våga utmana och dribbla utan rädsla för misstag', 'Ställ om direkt till anfall när du vinner bollen', 'Använd stödspelarna för väggspel in i boxen'], harder: 'Stödspelarna har ett touch', src: 'fifa_low' },
  { id: 'b09', name: '3 mot 2 med flytande spelare', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Överlägsenhet (t.ex. 3 mot 2)', min: 10, max: 14, ages: '11+', level: 'B', orig: '12 spelare på 30 x 40 m: fyra kantspelare, tre centrala stödspelare och 2 mot 2 + 1 flytande i boxen', org: 'Bollen spelas in från de centrala spelarna och skapar 3 mot 2 i ytan med den flytande spelaren.', rules: 'Anfallarna får använda alla stödspelare. Vinner försvararna bollen anfaller de målet och de andra måste vinna tillbaka den.', points: ['Tänk på rörelse både med och utan boll', 'Skapa läge för avslut på ett touch', 'Följ passningen och hitta ny yta'], harder: 'Bara mål på direktskott, eller låt stödspelarna följa med in', src: 'fifa_low' },
  { id: 'b10', name: '4 mot 4 i boxen: bara mål på inlägg', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', min: 11, max: 16, ages: '13+', level: 'B', orig: '13 spelare på 30 x 40 m: fem stödspelare utanför (två per kant och en central) och 4 mot 4 inne', org: 'Mittspelaren spelar in till ett anfallande lag, som spelar ut till en kantspelare. Kantspelaren slår inlägg tidigt eller driver till kortlinjen och slår en cutback.', rules: 'Bara mål direkt på inlägg räknas. Vinner försvararna bollen spelar de till en stödspelare och anfaller själva.', points: ['Kantspelaren väljer mottagare, inte bara område', 'Tajma löpningen mot främre och bortre stolpen', 'Välj typ av inlägg efter ytan du har'], harder: 'Bara inlägg på första touch, eller överlapp innan inlägget', src: 'fifa_low' },
  { id: 'b11', name: 'Bryta ner ett lågt försvar', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Matchlikt spel', min: 18, max: 24, ages: '15+', level: 'A', orig: '11 mot 11 på halvplan, 4-3-3 anfaller mot 4-4-2 i lågt block', org: 'Anfallande lag startar med målvakten och försöker göra mål. Försvarande lag försvarar bara. Omstart hos målvakten efter mål, avbrott eller bollförlust.', rules: 'Försvarande lag får kontra mot två småmål som progression.', points: ['Bredd och djup drar isär försvaret', 'Hitta fickorna mellan försvarets linjer', 'Väggspel centralt och samordnade löpningar till främre och bortre stolpen'], harder: 'Försvaret får göra mål efter bollvinst', src: 'fifa_low' },
  { id: 'b12', name: 'Mottag, driv och avsluta i tre stationer', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Avslutsövning', min: 4, max: 15, ages: '9+', level: 'C', orig: 'Stort mål, tre stationer med koner eller dockor', org: 'Spelarna fördelas på tre stationer med varsin boll. Mottagaren bryter linjen och avslutar.', rules: 'Steg 1: ta emot med ryggen mot mål, vänd och skjut. Steg 2: väggspel och avslut. Steg 3: passiv försvarare 1 mot 1.', points: ['Matchtempo i varje repetition', 'Första touchen framåt mot mål', 'Välj avslut efter var målvakten står'], src: 'ub_drib' },
  { id: 'b13', name: '2 mot 2 åt båda hållen', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Duell (1 mot 1, 2 mot 2)', min: 6, max: 14, ages: '6+', level: 'C', orig: 'Tre par och två målvakter på en plan med mittlinje', org: 'Ett par anfaller mot ett par i ena halvan. När anfallet tar slut blir försvararna anfallare mot det tredje paret i andra halvan.', rules: 'Vinner försvararna bollen får de kontra direkt. Fler spelare: fler planer.', points: ['När ska jag gå själv och när kombinerar vi?', 'Försvara högt så att de inte kommer till skott', 'Reagera direkt när bollen byter lag'], easier: 'Större yta ger anfallarna mer tid', harder: 'Mindre yta eller fler spelare', src: 'fa_2v2' },
  // ---- Försvar: Återerövring ----
  { id: 'b14', name: 'Kontrapress efter bollförlust', phase: 'Försvar', stage: 'Återerövring', type: 'Rondo', min: 7, max: 21, ages: '12+', level: 'B', orig: '5 mot 2 i 8 x 8 m inne i en större ruta på ca 16 x 16 m med småmål i hörnen', org: 'Rondo 5 mot 2. När försvararna vinner bollen får de anfalla småmålen i den stora rutan.', rules: 'Försvararna får 2 poäng för bollvinst och mål. Laget som tappade får 3 poäng om de vinner tillbaka bollen och kommer upp i fem passningar igen.', points: ['Pressa direkt när bollen tappas', 'Närmaste spelare går, nästa stänger passningsvägen', 'Känn igen när ni ska pressa och när ni ska falla'], src: 'ub_counter' },
  { id: 'b15', name: 'Press för poäng i tredjedelar', phase: 'Försvar', stage: 'Återerövring', type: 'Matchlikt spel', min: 8, max: 22, ages: '10+', level: 'C', orig: 'Vanlig match på en plan delad i tre lika stora delar', org: 'Planen delas i tre zoner. Matchen spelas som vanligt.', rules: 'Mål ger poäng efter var bollen vanns: 3 poäng i anfallszonen, 2 i mittzonen och 1 i försvarszonen.', points: ['Pressignaler: tung touch, tvekan, motståndare med ryggen mot spelet eller en långsam passning', 'Bromsa in när du närmar dig och ställ dig sidställd', 'Nyp bollen så att ni kan kontra direkt'], src: 'fa_tackle' },
  { id: 'b16', name: '4 mot 4 – en passning innan mål', phase: 'Försvar', stage: 'Återerövring', type: 'Smålagsspel', min: 8, max: 16, ages: '10+', level: 'B', orig: '4 mot 4 på ca 32 x 18 m utan målvakter, matcher om 2 minuter', org: 'Tränaren spelar in en boll. Lagen försvarar var sin kortsida. Byt lag efter varje match.', rules: 'Laget med boll måste slå minst en passning innan de får göra mål.', points: ['Pressa aggressivt och stäng snabbt', 'Följ med löpare', 'Läs medspelarens kroppsställning för att veta när du ska gå'], src: 'ub_press' },
  { id: 'b17', name: 'Snabbt mål efter bollvinst', phase: 'Försvar', stage: 'Återerövring', type: 'Smålagsspel', min: 8, max: 20, ages: '8+', level: 'C', orig: 'Smålagsspel på flera parallella planer', org: 'Fritt spel som utmaning: efter bollvinst har laget tre sekunder på sig att göra mål.', rules: 'Mål inom tre sekunder efter bollvinst räknas dubbelt.', points: ['Närmaste spelare pressar direkt', 'Vinkla pressen så att bollhållaren styrs', 'Kom nära, inom en armlängd'], easier: 'Mindre yta', harder: 'Större yta', src: 'fa_tackle' },
  { id: 'b18', name: 'Grindrace 1 mot 1', phase: 'Försvar', stage: 'Återerövring', type: 'Duell (1 mot 1, 2 mot 2)', min: 4, max: 20, ages: '6+', level: 'C', orig: 'Par eller tremannagrupper med en grind och en kon', org: 'En spelare passar genom grinden till sin partner, som driver mot en kon. Passaren försöker komma dit först.', rules: 'Byt roller efter fem försök.', points: ['Reagera direkt efter passningen', 'Spring den kortaste vägen mot målet du försvarar', 'Bromsa in innan du når bollhållaren'], easier: 'Rulla bollen i stället för att passa', src: 'fa_tackle' },
  // ---- Försvar: Förhindra speluppbyggnad ----
  { id: 'b19', name: 'Pressvåg mot uppbyggnad', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Spelövning med riktning', min: 14, max: 22, ages: '15+', level: 'A', orig: 'Pressande lag mot uppbyggande lag på ca 44 x 50 m med zoner 20 / 6 / 20 m', org: 'Tränaren spelar in bollen och styr tempot. En spelare per lag är låst i mittzonen.', rules: 'Uppbyggande lag måste slå tre passningar för att få vända spelet. Vinner pressande lag bollen får de avsluta. Arbete 90 sekunder per lag, sex repetitioner.', points: ['Närmaste spelare pressar och styr åt ena hållet', 'Avstånd så att passningar skärmas och spelare täcks', 'Balans och återhämtningslöpningar när någon blir passerad'], src: 'ua_press' },
  { id: 'b20', name: '8 mot 6 pressfas på halvplan', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Matchlikt spel', min: 14, max: 18, ages: '15+', level: 'A', orig: '8 mot 6 på halvplan, ca 50 m bred, med småmål bakom en linje', org: 'Olika omstarter: från mittback, ytterback, mittfältare eller målvakt. Faser om 6 minuter, två gånger, byt lag.', rules: 'Uppbyggande lag måste ta sig förbi linjen innan de får göra mål i småmålen. Blir en pressande spelare passerad faller alla ner ett steg.', points: ['Närmaste spelare pressar och tvingar åt ena hållet', 'Rätt markeringsavstånd', 'Balans från kantspelaren på bortre sidan'], src: 'ua_press' },
  { id: 'b21', name: 'Tre lag: press mot spelvändning', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Positionsspel', min: 12, max: 18, ages: '13+', level: 'B', orig: 'Tre lag om fem på ca 36 x 27 m med en mittzon', org: 'Två lag har bollen i var sin halva, ett lag pressar och skapar 5 mot 3 i bollens halva. De övriga försvararna står i mittzonen och skärmar vändningen.', rules: 'Laget med boll ska slå ett antal passningar och sedan vända spelet till andra halvan. Då flyttar de närmaste försvararna över och pressar där.', points: ['Närmaste pressar, de bakom stöttar och styr', 'Vinkla löpningen så att motståndaren styrs dit ni vill', 'Skärma passningen genom mitten'], src: 'ub_counter' },
  { id: 'b22', name: '7 mot 7: spela in i målvaktens händer', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Matchlikt spel', min: 14, max: 18, ages: '12+', level: 'B', orig: '7 mot 7 plus målvakter mellan straffområdena, ca 55 m bred plan', org: 'Målvakterna får bara röra sig i straffområdet. Lagen pressar som en enhet.', rules: 'Mål görs genom att spela bollen så att målvakten kan fånga den, från var som helst på planen.', points: ['Aggressiv press på bollen', 'Förneka yta att spela framåt i', 'Flytta och pressa som en enhet'], src: 'ub_press' },
  { id: 'b23', name: 'Glida och skärma i 8 mot 8', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Matchlikt spel', min: 16, max: 18, ages: '14+', level: 'B', orig: '8 mot 8 där försvarande lag flyttar efter bollens position', org: 'Spel med fokus på det försvarande laget. Tränaren kan frysa spelet för att visa startpositioner när bollen är i olika zoner.', rules: 'Försvaret får poäng när de styr spelet ut till yttre korridor och vinner bollen där.', points: ['Rätt startposition för var bollen är', 'Skärma passningar genom laget', 'Avstånd mellan försvarare så att spelet blir förutsägbart'], src: 'fa_bcourse' },
  // ---- Försvar: Förhindra och rädda avslut ----
  { id: 'b24', name: 'Backlinjens djup under press', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Matchlikt spel', min: 14, max: 18, ages: '14+', level: 'B', orig: '8 mot 8 med en målyta i varje ände', org: 'Realistiskt spel där det försvarande laget jobbar med spelaren, bollen, ytan och målet.', rules: 'Mål görs genom att ta emot bollen kontrollerat i målytan.', points: ['Lite tryck på bollen: försvaret står djupare och täcker ytan bakom', 'Mer tryck: försvaret kan flytta upp', 'Kommunicera när ni ska falla och när ni ska kliva'], src: 'fa_bcourse' },
  { id: 'b25', name: 'Försvara inlägg: återhämtning och rensning', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Avslutsövning', min: 4, max: 10, ages: '12+', level: 'B', orig: 'En mittback i taget, tre par pinnar med 4 m mellanrum i kanten av straffområdet', org: 'Mittbacken springer genom pinnarna, nickar eller volleyar en kastad boll tillbaka och återhämtar sig in i boxen där ett inlägg slås.', rules: 'Två block om 3 minuter med 2 minuters vila.', points: ['Sätt fötterna och kroppen rätt innan bollen kommer', 'Rensa högt och brett ut ur boxen', 'Anpassa rensningen efter typ av inlägg'], harder: 'Inlägg från båda sidor, höga och låga, eller två försvarare samtidigt', src: 'crosses' },
  { id: 'b26', name: 'Försvara inlägg mot löpande anfallare', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Avslutsövning', min: 6, max: 12, ages: '13+', level: 'B', orig: 'Mittbackar mot två anfallare, kantspelare slår inlägg', org: 'Anfallarna får bollen, spelar ut till kanten och löper in i boxen. Mittbackarna faller in och följer löpningarna.', rules: 'Försvararna får poäng för varje rensning ut ur boxen, anfallarna för mål.', points: ['Följ anfallarens löpning och håll goalside-position', 'Rensa högt och brett', 'Kommunicera vem som tar vem'], src: 'crosses' },
  { id: 'b27', name: '1 mot 1 i tre kanaler', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Duell (1 mot 1, 2 mot 2)', min: 4, max: 16, ages: '8+', level: 'C', orig: 'Tre ytor: en smal, en kort och bred, en lång och bred', org: 'Försvararen passar till anfallaren, som försöker ta sig förbi till kortlinjen. Köer bakom båda. Alla roterar mellan ytorna.', rules: 'Vinner försvararen bollen passar hen till nästa anfallare och ställer sig i den kön.', points: ['Stäng snabbt, bromsa in och stå sidställd', 'Styr anfallaren mot sidan, bort från mål', 'Ha tålamod och gå in när bollen är långt från foten'], harder: 'Lägg till en andra anfallare (2 mot 1): pressa eller täcka?', src: 'fa_press' },
  // ---- Omställning ----
  { id: 'b28', name: 'Snabba omställningar med neutrala', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Smålagsspel', min: 12, max: 20, ages: '9+', level: 'C', orig: '5 mot 5 plus fyra neutrala runt planen, ca 40 x 27 m, mål i båda ändar', org: 'De neutrala spelar med laget som har bollen. Rotera så att alla får spela i mitten.', rules: 'Mål ger 1 poäng. Mål inom fem sekunder efter bollvinst ger 2 poäng.', points: ['Första blicken framåt när ni vinner bollen', 'Löp förbi bollen in i djupet', 'Ta bollen till mål innan försvaret hinner organisera sig'], easier: 'Färre neutrala', harder: 'Fler neutrala, eller låt dem röra sig fritt', src: 'fa_press' },
  { id: 'b29', name: 'Kontrapress och omställning till småmål', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Rondo', min: 7, max: 21, ages: '12+', level: 'B', orig: 'Rondo 5 mot 2 med småmål i hörnen av en större ruta', org: 'Som en rondo, men laget som tappar bollen måste ställa om direkt och stoppa kontringen mot småmålen.', rules: 'Kontringen ska avslutas inom sex sekunder. Laget som tappade får poäng för återerövring inom samma tid.', points: ['Närmaste spelare pressar bollen direkt', 'Övriga stänger vägen till närmaste mål', 'Sex sekunder: vinn bollen eller fall och organisera'], src: 'ub_counter' },
  { id: 'b30', name: 'Närmaste spelarens beslut vid bollförlust', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Matchlikt spel', min: 14, max: 18, ages: '12+', level: 'B', orig: '8 mot 8 där ett lag startar med bollen', org: 'Spel med fokus på omställning från anfall till försvar. Tränaren fryser spelet vid bollförluster.', rules: 'Försvarande lag får poäng när de vinner bollen eller tvingar motståndaren att spela bakåt inom fem sekunder efter bollförlust.', points: ['Närmaste spelare: vinn bollen eller tvinga den bakåt', 'Små segrar över hela planen sätter laget i rörelse', 'Snabbt kompakt bakom bollen'], src: 'fa_bcourse' },
  { id: 'b31', name: 'Kontring i överlägsenhet mot återhämtande', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Överlägsenhet (t.ex. 3 mot 2)', min: 8, max: 16, ages: '11+', level: 'B', orig: 'Två mål, anfallande överlägsenhet med en återhämtande försvarare som startar bakom', org: 'Laget som vinner bollen kontrar direkt med överlägsenhet. En försvarare startar bakom och får springa tillbaka.', rules: 'Kontringen ska avslutas inom tio sekunder.', points: ['Första passningen framåt om det går', 'Bredda och djupa löpningar runt bollhållaren', 'Avsluta innan den återhämtande försvararen hinner tillbaka'], src: 'fa_counter' },
];
const bankById = id => BANK.find(b => b.id === id);
/* ---------- Spelstilar och övningar från Spanien, Tyskland och Italien ---------- */
Object.assign(SOURCES, {
  fcb: { org: 'FC Barcelona', title: 'Los fundamentos del fútbol Barça', url: 'https://www.fcbarcelona.es/es/noticias/1475196/los-fundamentos-del-futbol-barca' },
  efd: { org: 'EFDeportes (Spanien)', title: 'El juego del rondo y fútbol de alto rendimiento', url: 'https://efdeportes.com/efd147/el-juego-del-rondo-y-futbol-de-alto-rendimiento.htm' },
  dfb_gp: { org: 'DFB · Mein Fußball', title: 'Passspiel und schnelles Gegenpressing', url: 'https://dfb.de/fileadmin/_dfbdam/67288-365-b-te.pdf' },
  dfb_b: { org: 'DFB · Mein Fußball', title: 'B-Junioren: Passtraining unter Gegnerdruck', url: 'https://dfb.de/fileadmin/_dfbdam/246947-498-b-te.pdf' },
  dfb_kids: { org: 'DFB · FVN', title: 'Neue Spielformen im Kinderfußball', url: 'https://kreis1.fvn.de/media/neue_spielformen_im_kinderfussball.pdf' },
  dfb_phil: { org: 'DFB-Akademie', title: 'Trainingsphilosophie Deutschland', url: 'https://www.dfb.de/mehr-fussball/dfb-akademie/trainingsphilosophie-deutschland' },
  figc_es: { org: 'FIGC', title: 'Eserciziario per l’attività di base', url: 'https://figc.it/media/125464/eserciziario-per-lattività-di-base.pdf' },
  figc_pro: { org: 'FIGC · Coverciano, UEFA Pro', title: 'L’allenamento per principi del 14231', url: 'https://figc.it/FigcLegacyAssets/SettoreTecnico/allegati/21112017163836.pdf' },
});
const STYLES = {
  sv: { label: 'Svensk (SvFF)', short: 'SvFF', text: '' },
  es: { label: 'Spansk', short: 'Spansk skola', text: 'SPELSTIL – spansk skola (juego de posición): bollinnehav är första målet. Passningen ska vara hård och gå till den fot som gör mottagningen lätt, och första touchen är riktad. Positioneringen är ett anfallsvapen: ytorna fylls förnuftigt med bredd och djup, och alla vet vad de andra positionerna ska göra. Relationerna mellan närliggande spelare är centrala. Spelarna lär sig genom spelet snarare än genom isolerade moment – konceptet spelas, det lärs inte ut. Typiska format: rondos med spelarna i sina positioner, possessionsspel utan mål, positionsspel och situationsspel med verkliga mått (till exempel 8 mot 6).' },
  de: { label: 'Tysk', short: 'Tysk skola', text: 'SPELSTIL – tysk skola (DFB): glädje, intensitet och upprepning i varje övning. Små spelformer på flera planer samtidigt, hög nettospeltid och inga stillastående köer. Snabbt omställningsspel: efter bollförlust sätter laget direkt efter bollen (Gegenpressing), efter bollvinst spelar laget snabbt och vertikalt mot mål. Korta, intensiva perioder på cirka 3 minuter med vila. För barn: 3 mot 3 till två småmål per lag, rotation vid varje mål eller senast efter 2 minuter, insparkar ersätts av att man driver eller passar in, och tränaren låter barnen lösa uppgiften själva under spelet.' },
  it: { label: 'Italiensk', short: 'Italiensk skola', text: 'SPELSTIL – italiensk skola (FIGC/Coverciano): träning efter principer. Försvaret är kort och smalt med zonförsvar, täckningar och inövade signaler för när laget kliver ut i press, och laget reagerar direkt på bollförlust. I anfall används positionsspel med jokrar för att träna pendelrörelse mellan mittfältarna, bredd, penetration och passningen in mellan eller bakom linjerna. Arbete i kedjor på kanterna och i lagdelar (försvar mot anfall). För barn: leken som lärare, från övning till spel, dueller och samarbete, varianter och självdömning.' },
  mix: { label: 'Blanda', short: 'Blandat', text: 'SPELSTIL: blanda gärna inslag från spansk, tysk och italiensk skola när det passar övningen.' },
};
BANK.push(
  // ---- Spanien ----
  { id: 'e01', style: 'es', name: 'Rondo med positioner (4 mot 1 → 5 mot 2)', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo', min: 5, max: 28, ages: '9+', level: 'C', orig: '4 mot 1 upp till 5 mot 2 med fasta platser runt ytan', org: 'Spelarna med boll står på bestämda platser som motsvarar sina positioner, inte slumpvis. Försvararna i mitten försöker vinna bollen. Fler spelare: flera rondos parallellt.', rules: 'Den som tappar bollen byter roll med försvararen som vann den. Jokrar och tekniska krav som två touch kan läggas till.', points: ['Ställ dig så att bollhållaren har två passningsvägar', 'Riktad första touch bort från pressen', 'Passa hårt till rätt fot'], harder: 'Mindre yta eller färre touch', src: 'efd' },
  { id: 'e02', style: 'es', name: 'Progression genom tre zoner, 4 mot 2', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Positionsspel', min: 6, max: 24, ages: '11+', level: 'B', orig: 'Fyra med boll mot två på 30 x 15 m, indelat i zoner på 15, 10 och 5 m', org: 'Laget med boll ska ta sig zon för zon framåt. Zonerna blir mindre ju längre fram man kommer. I sista zonen får två från varje lag inte följa med, så det blir 3 mot 1.', rules: 'Laget får spela bakåt för att hitta en bättre väg. Poäng när bollen kontrolleras i sista zonen.', points: ['Spela bakåt för att kunna spela framåt', 'Ta yta i nästa zon innan bollen kommer', 'Fyll ytan med bredd och djup'], src: 'efd' },
  { id: 'e03', style: 'es', name: '4 mot 2 genom mittkorridoren', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Positionsspel', min: 8, max: 24, ages: '11+', level: 'B', orig: 'Grupper om fyra på 25 x 10 m: två rutor på 10 x 10 m och en mittkorridor på 5 m', org: 'Fyra håller bollen i ena rutan mot två försvarare från andra laget, medan deras två lagkamrater står i mittkorridoren och stänger passningsvägar.', rules: 'Laget med boll ska passa över till sina lagkamrater i andra rutan utan att passningen bryts. När bollen byter ruta byter lagen roller.', points: ['Locka pressen innan du spelar igenom', 'Spela passningen mellan de två i korridoren', 'Mottagaren står redo i rätt vinkel'], src: 'efd' },
  { id: 'e04', style: 'es', name: '2 mot 2 + 2 jokrar mot fyra mål', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Överlägsenhet (t.ex. 3 mot 2)', min: 6, max: 18, ages: '9+', level: 'C', orig: '2 mot 2 plus två jokrar som alltid anfaller, ruta på 20 x 20 m med ett mål på varje sida', org: 'Laget med boll håller den med hjälp av jokrarna. På signal från tränaren anfaller de det mål tränaren pekar ut. Fler spelare: flera rutor.', rules: 'Mål ger 1 poäng. Försvarande lag skyddar målet som pekats ut och anfaller ett valfritt mål om de vinner bollen.', points: ['Hitta yta och riktning direkt på signalen', 'Använd jokrarna för att skapa 4 mot 2', 'Avsluta tidigt när ytan finns'], src: 'efd' },
  { id: 'e05', style: 'es', name: 'Situationsspel 8 mot 6 på verkliga mått', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Matchlikt spel', min: 14, max: 20, ages: '13+', level: 'A', orig: '8 anfallare mot 6 försvarare med planens verkliga mått', org: 'Anfallarna står i sina riktiga positioner och bygger upp från egen målvakt på riktig planyta. Försvararna står i sina positioner i motståndarlaget.', rules: 'Anfallarna gör poäng genom att ta bollen över mittlinjen kontrollerat eller göra mål. Försvararna kontrar mot småmål vid bollvinst.', points: ['Positionering är ett anfallsvapen: fyll ytan med bredd och djup', 'Känn till medspelarens starka fot och kroppsställning', 'Hitta den fria spelaren innan pressen hinner fram'], src: 'fcb' },
  // ---- Tyskland ----
  { id: 'g01', style: 'de', name: '4 mot 2 med målspelare', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo', min: 10, max: 20, ages: '11+', level: 'B', orig: 'Två rutor bredvid varandra med en mittzon: 4 mot 2 i varje ruta och två neutrala målspelare i mittzonen', org: 'Fyra håller bollen mot två i varje ruta. Alla spelar inne i rutan, inte på linjerna. Byt försvarare och målspelare varannan minut.', rules: 'Efter åtta passningar i rad får laget passa till en målspelare, vilket ger 1 poäng. Max tre touch som variant.', points: ['Spela inne i ytan, inte på linjen', 'Förflytta dig efter varje passning', 'Hitta målspelaren direkt när passningsserien är klar'], harder: 'Pass-duell: bara laget som först når målspelaren får poäng', src: 'dfb_gp' },
  { id: 'g02', style: 'de', name: 'Gegenpressing 7 mot 6 till tomt mål', phase: 'Omställning', stage: 'Omställning till försvar', type: 'Spelövning med riktning', min: 14, max: 16, ages: '13+', level: 'B', orig: '7 anfallare mot 6 försvarare, stort mål med målvakt i ena änden och ett tomt mål utanför planen i andra', org: 'Varje anfall startar från anfallarnas egen kortlinje. Spelperioder på 3 minuter.', rules: 'Vinner försvararna bollen ska de passa i det tomma målet. Anfallarna måste därför sätta efter direkt vid bollförlust.', points: ['Spela ut överläget med kloka passningar', 'Vid bollförlust: ställ om och sätt efter direkt', 'Närmaste spelare pressar, nästa stänger vägen mot det tomma målet'], harder: 'Försvararna måste träffa det tomma målet med en lyftad passning, anfallarna max tre touch', src: 'dfb_gp' },
  { id: 'g03', style: 'de', name: 'Gegenpressing 6 mot 6 + 1 till vält mål', phase: 'Försvar', stage: 'Återerövring', type: 'Matchlikt spel', min: 13, max: 15, ages: '13+', level: 'B', orig: '6 mot 6 plus en neutral spelare, mål med målvakt i ena änden och ett vält mål i andra', org: 'Anfallande lag startar varje anfall från sin kortlinje. Inga hörnor, inspark eller inkast. Spelperioder på 3 minuter.', rules: 'Den som vinner bollen gör mål genom att passa i det välta målet. Båda lagen får använda den neutrala spelaren.', points: ['Sätt efter direkt efter bollförlust', 'Hög intensitet kräver korta perioder', 'Pressa i grupp, inte en och en'], harder: 'Den neutrala får bara spela direkt och inte göra mål', src: 'dfb_gp' },
  { id: 'g04', style: 'de', name: '4 mot 4 + 2 anspelare, direktspel', phase: 'Anfall', stage: 'Kontring', type: 'Smålagsspel', min: 12, max: 16, ages: '13+', level: 'B', orig: '4 mot 4 med målvakt och två anspelare per lag i zoner bredvid motståndarens mål', org: 'Varje anfall startar från målvakten. Lagets egna anspelare står bredvid motståndarens mål och får användas när som helst. Perioder på 3 minuter.', rules: 'Anfallarna spelar bara direkt. Mål direkt efter en passning från en anspelare räknas dubbelt.', points: ['Spela djupt till anspelaren och följ med', 'Vid bollförlust: sätt efter direkt', 'Snabbt och vertikalt mot mål'], harder: 'För 6 mot 6: anspelarna går in i planen', src: 'dfb_gp' },
  { id: 'g05', style: 'de', name: '4 mot 2 – först till mål vinner', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Överlägsenhet (t.ex. 3 mot 2)', min: 12, max: 16, ages: '14+', level: 'B', orig: 'Två grupper med fyra anfallare och tre utsedda försvarare (två aktiva, en växlar), två mål med målvakter diagonalt mot varandra', org: 'På tränarens signal anfaller fyra mot två så snabbt som möjligt. Efter varje anfall byts den lediga försvararen in. Nya försvarare efter 4 minuter.', rules: 'Gruppen som först gör mål vinner duellen.', points: ['Spelarna hittar egna lösningar', 'Snabbt till avslut innan försvaret organiserar sig', 'Utnyttja överläget med passning förbi första försvararen'], harder: 'Andra försvararen står i planen, eller max fem passningar', src: 'dfb_b' },
  { id: 'g06', style: 'de', name: '4 mot 3 med kontring över konlinje', phase: 'Försvar', stage: 'Förhindra och rädda avslut', type: 'Överlägsenhet (t.ex. 3 mot 2)', min: 12, max: 16, ages: '14+', level: 'B', orig: 'Två lag med fyra anfallare och tre försvarare per plan, en konlinje per plan', org: 'Varje anfall startar på kortlinjen. Perioder på 3 minuter, sedan byts försvararna.', rules: 'Anfallarna försöker göra så många mål som möjligt. Vinner försvararna bollen kontrar de över konlinjen. Direktmål och kontringsmål räknas dubbelt.', points: ['Försvararna: kompakt, stäng mitten och styr anfallet', 'Vinn bollen och spela direkt mot konlinjen', 'Anfallarna: sök avslut med beslutsamhet'], harder: 'Anfallet avslutas efter max tio passningar', src: 'dfb_b' },
  { id: 'g07', style: 'de', name: '3 mot 3 till fyra småmål', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Smålagsspel', min: 6, max: 24, ages: '6+', level: 'C', orig: '3 mot 3 på 25 x 20 m med två småmål (max 2 x 1,2 m) per lag', org: 'Flera planer bredvid varandra så att alla spelar. Inspark, hörna och utspark ersätts av att man driver eller passar in, med minst 4 m till motståndaren.', rules: 'Rotation vid varje mål eller senast efter 2 minuter. För de yngsta finns ingen skottzon, för lite äldre gäller mål först från motståndarens planhalva eller sista tredjedel.', points: ['Välj det mål som är öppet', 'Våga dribbla förbi motståndaren', 'Tränaren låter barnen lösa spelet själva'], src: 'dfb_kids' },
  // ---- Italien ----
  { id: 'i01', style: 'it', name: 'Lejonburen', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Rondo', min: 8, max: 20, ages: '6+', level: 'C', orig: '10 spelare på 12 x 12 m: fem med boll inne, två försvarare inne och tre utanför', org: 'Fem spelare driver med boll i rutan, två med västar försöker vinna bollar. Tre spelare står utanför och kan ta emot passningar.', rules: 'Den som vinner en boll byter roll med den som tappade. En passning till en spelare utanför betyder att de två byter plats.', points: ['Skydda bollen med kroppen', 'Titta upp och hitta kompisen utanför', 'Byt riktning när försvararen kommer'], src: 'figc_es' },
  { id: 'i02', style: 'it', name: 'Valfria anfall i överlägsenhet', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Överlägsenhet (t.ex. 3 mot 2)', min: 10, max: 14, ages: '10+', level: 'C', orig: '12 spelare i två lag om sex på 30 x 50 m med en 2 m bred mittkorridor', org: 'Anfallarna väljer själva hur många som går in, från 1 mot 3 upp till 5 mot 3, och anfaller ett vanligt mål. Turer om 3 minuter, sedan byter lagen roller.', rules: 'Anfallarna gör mål i det stora målet. Försvararna gör poäng genom att ta bollen till mittkorridoren.', points: ['Utnyttja bredden', 'Välj mellan att gå själv och att samarbeta', 'Ta beslut efter hur många försvarare som står emot'], src: 'figc_es' },
  { id: 'i03', style: 'it', name: 'Underlättad uppbyggnad i sidozoner', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Positionsspel', min: 9, max: 15, ages: '10+', level: 'C', orig: '12 spelare på 16 x 32 m: två sidozoner med 3 mot 2 och mål, plus en mittzon med två hjälpare', org: 'Laget bygger upp i en av sidozonerna i överläge och kan använda hjälparna i mitten för att byta sida.', rules: 'En passning till en hjälpare ger 1 poäng. Mål betyder att rollerna byts. Kan anpassas för 9 eller 15 spelare.', points: ['Välj den sida där ni har fördel', 'Utnyttja bredden', 'Spela passningen in mellan försvararna när den finns'], src: 'figc_es' },
  { id: 'i04', style: 'it', name: '10 mot 8: kort och smalt i pressen', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', type: 'Matchlikt spel', min: 18, max: 20, ages: '16+', level: 'A', orig: '10 försvarare mot 8 plus målvakt i motståndarens planhalva', org: 'De åtta håller bollen med målvakten. De tio startar sin press efter tränarens passning och jobbar med inövade signaler för när de kliver ut.', rules: 'Tio passningar i rad ger 1 poäng till de åtta. Varianter: ta bollen över mittlinjen eller göra mål i småmål vid mittlinjen.', points: ['Laget ska vara kort och smalt', 'Kliv ut i press på samma signal', 'Reagera direkt på bollförlust'], harder: 'Spela 10 mot 9', src: 'figc_pro' },
  { id: 'i05', style: 'it', name: 'Positionsspel 5 mot 5 + 5 jokrar', phase: 'Anfall', stage: 'Speluppbyggnad', type: 'Positionsspel', min: 12, max: 18, ages: '14+', level: 'B', orig: '5 mot 5 med fem jokrar runt ytan, 30 x 20 eller 35 x 25 m', org: 'Jokrarna på kanterna spelar med laget som har bollen. Rollerna har olika antal touch.', rules: 'Tio passningar i rad ger 1 poäng. Mittbackar har tre touch, jokrar ett touch och innermittfältare två touch.', points: ['Pendla mellan mittfältarna för att skapa en fri spelare', 'Rotera för att hitta passningen mellan linjerna', 'Spela och rör dig direkt'], src: 'figc_pro' },
  { id: 'i06', style: 'it', name: '6 mot 8 i egen halva, sedan kontring 4 mot 2', phase: 'Omställning', stage: 'Omställning till anfall', type: 'Spelövning med riktning', min: 14, max: 20, ages: '15+', level: 'A', orig: '6 plus målvakt mot 8 i egen planhalva, och fyra lagkamrater i andra halvan', org: 'De sex försvarar mot åtta i sin halva. Fyra lagkamrater väntar bortom mittlinjen.', rules: 'Vinner de sex bollen passar de till de fyra, som avslutar 4 mot 2 plus målvakt i andra halvan.', points: ['Vinn bollen och spela framåt direkt', 'De fyra står redo i rätt ytor', 'Avsluta innan försvaret hinner tillbaka'], harder: 'Spela 6 mot 10', src: 'figc_pro' },
  { id: 'i07', style: 'it', name: '4 mot 4 + 2 jokrar med avslut', phase: 'Anfall', stage: 'Komma till avslut och göra mål', type: 'Positionsspel', min: 10, max: 14, ages: '14+', level: 'B', orig: 'Försvarare mot anfallare 4 mot 4 med två jokrar på halvplan', org: 'Lagdelar mot varandra: backlinjen mot anfallarna, med två jokrar som spelar med laget som har bollen.', rules: 'Anfallarna avslutar på mål. Vid bollförlust ska de reagera direkt. Varianter: antal touch, obligatorisk passning via jokrarna.', points: ['Hitta passningen in bakom eller mellan linjerna', 'Jokrarna skapar överläge i rätt yta', 'Reagera direkt på bollförlust'], src: 'figc_pro' },
);
function styleText() { const st = STYLES[ST.style]; return st && st.text ? '\n\n' + st.text : ''; }
function styleBonus(b) { if (!ST.style || ST.style === 'mix') return 0; if (ST.style === 'sv') return b.style ? -0.5 : 0.5; return b.style === ST.style ? 5 : 0; }
const STYLE_HINT = { sv: 'Övningar från UEFA-, FA- och FIFA-material, sorterade efter SvFF:s skeden.', es: 'Rondos, positionsspel och situationsspel. Bollinnehav och positionering först.', de: 'Små spelformer, hög intensitet och direkt motpress efter bollförlust.', it: 'Kort och smalt lag, zonförsvar, positionsspel med jokrar och träning efter principer.', mix: 'Blandar övningar och idéer från alla skolor.' };
function bankFit(b, n, age) {
  const ageNum = parseInt(age) || (age === 'Senior' ? 20 : 12); const minAge = parseInt(b.ages) || 6;
  let score = 0; if (n >= b.min && n <= b.max) score += 3; else score -= Math.min(4, Math.abs(n < b.min ? b.min - n : n - b.max) / 2);
  if (ageNum + 2 >= minAge) score += 1; else score -= 3;
  return score;
}

/* ---------- Tillstånd ---------- */
const IS_OPEN = document.querySelector('meta[name="of-open"]')?.content === '1';
/* G2/G3: på den öppna sidan finns ingen AI – knappar och texter som kräver den visas inte */
const NO_AI = IS_OPEN;
if (NO_AI) document.documentElement.classList.add('no-ai');
const SIGNED_IN_TEAM = document.querySelector('meta[name="of-team"]')?.content || '';
const HAS_CLUB_LICENSE = document.querySelector('meta[name="of-club-license"]')?.content === '1';
const IS_APP_ADMIN = document.querySelector('meta[name="of-app-admin"]')?.content === '1';
const PERSONAL_COACH = document.querySelector('meta[name="of-personal"]')?.content || '';
const workspaceStorageKey = key => IS_OPEN ? (SIGNED_IN_TEAM ? key + '.demo.' + SIGNED_IN_TEAM : key + '.open') : SIGNED_IN_TEAM
  ? key + '.' + SIGNED_IN_TEAM + (PERSONAL_COACH ? '.coach.' + PERSONAL_COACH : '') : key;
const LS = workspaceStorageKey('ovningsfabriken.v1');
let ST = { n: 12, gk: 1, phase: 'att', stage: '', type: '', mode: 'single', age: '13–15 år', level: 'UEFA B', minutes: 15, area: 'Halv plan', extra: '', view: 'make', results: [], editOpen: true, rot: 0, savedFilter: 'all', usedT: [], bankFilter: 'all', style: 'sv', bankStyle: 'all', bankAnims: {}, bankAnimBusy: '' };
let SAVED = {};
let batchCtl = null, progBusy = false, errMsg = '';
const OPEN = new Set();
const isBusy = () => progBusy || ST.results.some(r => r.pending);
/* Prestanda: sparandet skjuts upp en kort stund så att klick och sidbyten ritas direkt.
   Allt sparas ändå direkt om fliken stängs eller appen läggs i bakgrunden. */
let PERSIST_T = null;
function persistNow() {
  clearTimeout(PERSIST_T); PERSIST_T = null;
  try { const keep = ST.results.filter(r => !r.pending && !r.failed).slice(-50); localStorage.setItem(LS, JSON.stringify({ ST: Object.assign({}, ST, { results: keep }), SAVED })); } catch (e) { }
  window.OF_MOLN?.changedLocally();
}
function persist() { if (!PERSIST_T) PERSIST_T = setTimeout(persistNow, 120); }
addEventListener('pagehide', () => { if (PERSIST_T) persistNow(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && PERSIST_T) persistNow(); });
function restore() { try { const o = JSON.parse(localStorage.getItem(LS) || 'null'); if (o) { ST = Object.assign(ST, o.ST || {}); SAVED = o.SAVED || {}; } } catch (e) { } ST.results = (ST.results || []).filter(r => r && !r.pending && !r.failed); ST.results.forEach(r => { if (r.animStatus === 'pending') delete r.animStatus; }); ST.bankAnimBusy = ''; ST.bankAnims = ST.bankAnims || {}; if (ST.results.length) ST.editOpen = false; }
const caps = {};
function useCap(n) {
  const c = window.claude;
  if (IS_OPEN || !c || !c.use) return Promise.resolve(null);
  if (!caps[n]) {
    caps[n] = Promise.resolve().then(() => c.use(n)).then(value => {
      if (!value) delete caps[n];
      return value;
    }).catch(() => {
      delete caps[n];
      return null;
    });
  }
  return caps[n];
}

/* Sparade övningar: lokalt först, synkas till ditt konto */
let db = null;
async function initDb() {
  const raw = await useCap('db'); if (!raw) { SYNC = { state: 'local', msg: '' }; paintSync(); return; }
  await whoAmI(); db = wrapDb(raw); initTeam();
  try {
    const snap = await db.collection('saved').get(); const remote = {};
    snap.docs.forEach(d => { const x = d.data(); if (x) remote[d.id] = x; });
    let changed = false;
    for (const id in remote) { const r = remote[id], l = SAVED[id]; if (!l || (r.savedAt || 0) > (l.savedAt || 0)) { SAVED[id] = r; changed = true; } }
    for (const id in SAVED) if (!remote[id]) db.doc('saved/' + id).set(clone(SAVED[id])).catch(() => { });
    if (changed) { persist(); render(); }
  } catch (e) { }
}
function saveFav(ex) { const x = clone(ex); delete x.adapting; x.savedAt = Date.now(); x.removed = false; SAVED[x.id] = x; persist(); if (db) db.doc('saved/' + x.id).set(x).catch(() => { }); }
function unsaveFav(id) { if (!SAVED[id]) return; SAVED[id] = { id, removed: true, savedAt: Date.now() }; persist(); if (db) db.doc('saved/' + id).set(SAVED[id]).catch(() => { }); }
const savedList = () => Object.values(SAVED).filter(x => x && !x.removed && !x.own).sort((a, b) => b.savedAt - a.savedAt);

/* ---------- Skiss ---------- */
const BW = 100, BH = 64;
function cleanSketch(arr) {
  if (!Array.isArray(arr)) return [];
  const ok = ['a', 'b', 'gk', 'joker', 'cone', 'ball', 'goal', 'pass', 'run', 'drib'];
  const cl = (v, m) => Math.max(1, Math.min(m - 1, Math.round(Number(v) * 10) / 10));
  return arr.filter(e => e && ok.includes(e.t) && isFinite(+e.x) && isFinite(+e.y)).slice(0, 34).map(e => {
    const o = { t: e.t, x: cl(e.x, BW), y: cl(e.y, BH) };
    if (['pass', 'run', 'drib'].includes(e.t)) { if (!isFinite(+e.x2) || !isFinite(+e.y2)) return null; o.x2 = cl(e.x2, BW); o.y2 = cl(e.y2, BH); }
    return o;
  }).filter(Boolean);
}
function sketchSVG(els, id) {
  let s = '<svg class="pitch" id="' + id + '" viewBox="0 0 ' + BW + ' ' + BH + '" role="img" aria-label="Skiss av övningen">';
  s += '<defs><marker id="ah-' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="rgba(255,255,255,.85)"/></marker></defs>';
  s += '<rect width="' + BW + '" height="' + BH + '" fill="var(--pitch)"/>';
  for (let i = 0; i < 5; i++) s += '<rect x="' + (i * 20) + '" width="10" height="' + BH + '" fill="var(--pitch-2)"/>';
  s += '<rect x="2" y="2" width="' + (BW - 4) + '" height="' + (BH - 4) + '" fill="none" stroke="rgba(255,255,255,.6)" stroke-width=".4" stroke-dasharray="1.5 1.5"/>';
  els.forEach(e => {
    if (e.t === 'pass' || e.t === 'run' || e.t === 'drib') s += '<line x1="' + e.x + '" y1="' + e.y + '" x2="' + e.x2 + '" y2="' + e.y2 + '" stroke="rgba(255,255,255,.85)" stroke-width=".7"' + (e.t === 'run' ? ' stroke-dasharray="1.6 1.2"' : e.t === 'drib' ? ' stroke-dasharray=".5 .9" stroke-linecap="round" stroke-width="1"' : '') + ' marker-end="url(#ah-' + id + ')"/>';
  });
  els.forEach(e => {
    const x = e.x, y = e.y;
    if (e.t === 'a' || e.t === 'b') s += '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="var(--bib-' + e.t + ')" stroke="#fff" stroke-width=".5"/>';
    else if (e.t === 'gk') s += '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="var(--cone)" stroke="#fff" stroke-width=".5"/>';
    else if (e.t === 'joker') s += '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#fff" stroke="#13201A" stroke-width=".6"/><text x="' + x + '" y="' + (y + 1.1) + '" text-anchor="middle" font-size="3" font-weight="700" fill="#13201A">J</text>';
    else if (e.t === 'cone') s += '<path d="M' + x + ' ' + (y - 1.9) + 'L' + (x + 1.7) + ' ' + (y + 1.3) + 'L' + (x - 1.7) + ' ' + (y + 1.3) + 'z" fill="var(--cone)"/>';
    else if (e.t === 'ball') s += '<circle cx="' + x + '" cy="' + y + '" r="1.3" fill="#fff" stroke="rgba(0,0,0,.45)" stroke-width=".3"/>';
    else if (e.t === 'goal') s += '<rect x="' + (x - 4.5) + '" y="' + (y - 1) + '" width="9" height="2" fill="none" stroke="#fff" stroke-width=".8"/>';
  });
  return s + '</svg>';
}
function animateSvg(svgId, ex, btn) {
  const svg = document.getElementById(svgId); if (!svg || !ex) return;
  const moves = (ex.sketch || []).filter(e => ['pass', 'run', 'drib'].includes(e.t)); if (!moves.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { toast('Animationer är avstängda på din enhet'); return; }
  if (btn) btn.disabled = true; let k = 0;
  const step = () => {
    if (k >= moves.length) { if (btn) btn.disabled = false; return; }
    const m = moves[k++]; const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('r', m.t === 'pass' ? '1.4' : '2.6'); c.setAttribute('fill', m.t === 'pass' ? '#fff' : 'var(--bib-a)'); c.setAttribute('stroke', m.t === 'pass' ? 'rgba(0,0,0,.5)' : '#fff'); c.setAttribute('stroke-width', '.4'); svg.appendChild(c);
    const t0 = performance.now(), dur = m.t === 'pass' ? 650 : 1000;
    const tick = now => { const p = Math.min(1, (now - t0) / dur); const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; c.setAttribute('cx', m.x + (m.x2 - m.x) * e); c.setAttribute('cy', m.y + (m.y2 - m.y) * e); if (p < 1) requestAnimationFrame(tick); else setTimeout(() => { c.remove(); step(); }, 180); };
    requestAnimationFrame(tick);
  };
  step();
}

/* ---------- Kunskapsbas och promptar ---------- */
const MODEL_REF = `REFERENS – spelets indelning enligt SvFF:s spelmodell:
Anfallsspel, skeden: Speluppbyggnad · Kontring · Komma till avslut och göra mål.
Försvarsspel, skeden: Återerövring · Förhindra speluppbyggnad · Förhindra och rädda avslut.
Omställningar: Omställning till anfall (när vi vinner bollen) och Omställning till försvar (när vi tappar bollen).
Spelytor i djupled: Utgångsyta, Spelyta 1, Spelyta 2, Spelyta 3. I bredd: yttre, inre och central korridor.
Roller i anfall: 1:a anfallare = bollhållaren (spela till fördel: öppen eller stängd yta, pressad eller opressad, passa eller driva). 2:a anfallare = närmaste medspelare (spelbarhet, scanning, position – "diamanten"). 3:e anfallare = längre bort (speldjup, spelbredd, uppflyttning, kontringsskydd).
Roller i försvar: 1:a försvarare = närmast bollhållaren (1 mot 1, pressa eller täcka). 2:a och 3:e försvarare (kompakt lag, markera eller täcka, stänga insidan, kollektiva förflyttningar; 3:e försvarare har även kontringsskydd).
Lagprinciper: I anfall – spela där bäst fördel finns. I försvar – snabbt kompakt, stäng insidan, förhindra spel genom och bakom laget, pressa bollhållaren mot yttre korridor.
Fördel kan vara numerär (vi är fler), positionell (bättre placerade), relationell (bättre samverkan) eller kvalitativ (bättre i situationen).

METODIK som i UEFA C-, B- och A-utbildningarna:
- Spelnära övningar med riktning, motstånd och beslut. Mycket bollkontakt och inga köer.
- Arrangera yta, regler och poäng så att det valda skedet uppstår ofta och belönas.
- Coacha både med instruktion och med frågor som får spelarna att upptäcka lösningen själva.
- Anpassa efter ålder: 6–9 år lek och smålagsspel med få regler; 10–12 år enkla spelövningar med fokus på 1:a anfallare och 1:a försvarare; 13–15 år grupper och 2:a/3:e anfallare och försvarare; 16 år och äldre lagprinciper, spelytor och korridorer.
- Nivå UEFA C: enkel organisation och en tydlig princip. UEFA B: gruppsamverkan, roller och skeden. UEFA A: lagnivå, spelytor, korridorer, typ av fördel och tydlig belastning (arbete och vila).`;
const SKETCH_RULES = 'Skiss: koordinater på en yta som är 100 bred och 64 hög (x 0–100, y 0–64). Elementtyper: "a" (lag A), "b" (lag B), "gk" (målvakt), "joker" (neutral spelare), "cone" (kon), "ball" (boll), "goal" (mål), "pass" (passning), "run" (löpning utan boll), "drib" (dribbling). pass, run och drib kräver x2 och y2. Rita alla spelare som är med samtidigt, högst 34 element, och 2–4 pilar som visar en typisk aktion i rätt ordning.';
const EX_SHAPE = '{"name":"kort namn","phase":"Anfall|Försvar|Omställning","stage":"skedets namn exakt enligt referensen","type":"övningstyp","minutes":15,"area":"30 x 20 m","division":"4 (lag A) + 4 (lag B) + 2 jokrar + 2 målvakter = 12","zone":"t.ex. Spelyta 1–2, central korridor","advantage":"Numerär|Positionell|Relationell|Kvalitativ","intensity":"Låg|Medel|Hög","work":"t.ex. 4 × 3 min, 1 min vila","purpose":"en mening","explanation":"2–4 meningar om varför övningen tränar skedet och hur yta, regler och poäng framkallar det","criteria":["1:a anfallare: spela till fördel","Lagprincip: ..."],"organisation":"hur övningen fungerar","setup":"uppställning steg för steg med mått i meter","equipment":"material med antal, t.ex. 12 koner, 6 orange + 6 blå västar, 2 småmål, 10 bollar","rules":"regler och poäng","coachingPoints":["...","...","..."],"questions":["coachingfråga till spelarna","..."],"lookFor":"tecken på att övningen fungerar","commonErrors":"vanliga fel och hur du rättar dem","easier":"så gör du den lättare","harder":"så gör du den svårare","changes":"vad du har ändrat från grundövningen och varför","sketch":[{"t":"a","x":20,"y":30}]}';
const COACH_RULES = 'Högst tre korta coachpunkter knutna till rollerna (1:a, 2:a, 3:e anfallare eller försvarare) eller lagprinciperna, och två korta coachingfrågor. Fältet "division" ska vara en summa där varje term börjar med ett antal, till exempel "4 (lag A) + 4 (lag B) + 2 jokrar + 2 målvakter = 12" eller "3 grupper × 4 = 12".';
const REALISM = `REALISM:
- Bygg på den beprövade grundövningen. Behåll kärnan (idé, organisation och poängsystem) och ändra bara det som krävs för antalet spelare, åldern och nivån. Beskriv kort i "changes" vad du ändrat.
- Använd verkliga mått i meter. En 11-mannaplan är ungefär 105 x 68 m och straffområdet ungefär 40 x 16,5 m. Rondos är små och täta. I bollinnehavsspel räcker ungefär 60–100 m² per spelare och i spel mot mål ungefär 80–150 m² per spelare. Mindre yta ger mer press, större yta ger mer tid.
- Ange material med antal och en uppställning som går att göra på under fem minuter med en tränare.
- Ange realistiska serier med arbete och vila för åldern. Ingen kö längre än tre spelare.`;
function tplText(b) {
  if (!b) return '';
  const src = SOURCES[b.src] || {};
  return '\nBEPRÖVAD GRUNDÖVNING (' + (src.org || '') + ': ' + (src.title || '') + '):\nNamn: ' + b.name + '\nOriginalformat: ' + b.orig + '\nOrganisation: ' + b.org + '\nRegler: ' + b.rules + '\nCoachpunkter: ' + b.points.join('; ') + (b.easier ? '\nLättare: ' + b.easier : '') + (b.harder ? '\nSvårare: ' + b.harder : '') + '\n';
}
function playersText(n, gk) {
  let t = 'Antal spelare: ' + n + ', varav ' + gk + ' målvakt' + (gk === 1 ? '' : 'er') + ' och ' + (n - gk) + ' utespelare. Exakt alla ' + n + ' ska vara med. Om alla inte kan vara aktiva samtidigt ska de rotera utan att någon väntar mer än 30 sekunder. Summan i "division" ska bli exakt ' + n + '.';
  if (!gk) t += ' Det finns ingen målvakt: använd småmål, konmål, linjer eller zoner.';
  return t;
}
function contextText() { return 'Ålder: ' + ST.age + '. Nivå: ' + ST.level + '. Tid per övning: cirka ' + ST.minutes + ' minuter. Tillgänglig yta: ' + ST.area + '.' + (ST.extra.trim() ? '\nTränarens önskemål: ' + ST.extra.trim().slice(0, 300) : ''); }
const HEAD = 'Du är en svensk fotbollstränare och tränarutbildare med UEFA A-licens. Svara på svenska.\n\n';
function singlePrompt(spec, avoid) {
  return HEAD + MODEL_REF + styleText() + '\n\n' + REALISM + '\n' + tplText(bankById(spec.tpl)) + '\nUPPDRAG: Skapa EN träningsövning' + (spec.tpl ? ' som bygger på grundövningen ovan' : '') + '.\n' + playersText(ST.n, ST.gk) + '\nSkede: ' + spec.phase + ' – ' + spec.stage + '. Övningen ska träna just detta skede.\nÖvningstyp: ' + spec.type + '. Anpassa typen så att den passar skedet, åldern och antalet spelare.\n' + contextText() + '\n' + (spec.like ? 'Gör en variant av övningen "' + spec.like + '" med samma skede men annan organisation, yta eller poängsystem.\n' : '') + (avoid.length ? 'Övningen får inte likna någon av dessa: ' + avoid.slice(-40).join('; ') + '.\n' : '') + COACH_RULES + '\n' + SKETCH_RULES + '\n\nSvara endast med ett JSON-objekt i exakt denna form:\n' + EX_SHAPE;
}
function progPrompt(spec, avoid) {
  const refs = (spec.tpls || []).map(id => tplText(bankById(id))).join('');
  return HEAD + MODEL_REF + styleText() + '\n\n' + REALISM + '\n' + (refs ? '\nBygg stegen på dessa beprövade grundövningar i den ordning som passar:' + refs : '') + '\nUPPDRAG: Skapa en PROGRESSION i tre steg som bygger på varandra och tränar samma skede: steg 1 färdighet med motstånd, steg 2 spelövning, steg 3 spel. Samma spelare och gärna samma yta som byggs ut.\n' + playersText(ST.n, ST.gk) + '\nSkede: ' + spec.phase + ' – ' + spec.stage + '.\n' + contextText() + '\n' + (avoid.length ? 'Undvik dessa övningar: ' + avoid.slice(-30).join('; ') + '.\n' : '') + COACH_RULES + '\n' + SKETCH_RULES + '\n\nFORMAT: Svara med exakt fyra rader och ingen annan text, inga markdown-tecken. Varje rad är ett komplett JSON-objekt på en enda rad.\nRad 1: {"title":"progressionens namn","idea":"2 meningar om hur stegen hänger ihop"}\nRad 2–4: en övning per rad i denna form, med extra fälten "step" (1, 2 eller 3) och "stepLabel" (Färdighet, Spelövning eller Spel):\n' + EX_SHAPE;
}
function adaptPrompt(ex, n, gk) {
  const src = Object.assign({}, ex); ['id', 'created', 'adapting', 'group', 'savedAt', 'removed', 'basedOn'].forEach(k => delete src[k]);
  return HEAD + MODEL_REF + '\n\nUPPDRAG: Anpassa övningen nedan till ett nytt antal spelare. Behåll namn, skede, syfte och idé, men ändra uppdelning, yta, organisation, regler, coachning och skiss så att den fungerar.\n' + playersText(n, gk) + '\n' + COACH_RULES + '\n' + SKETCH_RULES + '\n\nÖVNING:\n' + JSON.stringify(src) + '\n\nSvara endast med ett JSON-objekt i samma form som övningen.';
}
function cleanEx(x, n, gk) {
  if (!x || typeof x !== 'object' || !x.name) return null;
  const s = (v, m) => String(v ?? '').slice(0, m); const arr = (v, k, m) => (Array.isArray(v) ? v : []).map(c => s(c, m)).filter(Boolean).slice(0, k);
  return {
    id: uid(), name: s(x.name, 80), phase: ['Anfall', 'Försvar', 'Omställning'].includes(x.phase) ? x.phase : 'Anfall', stage: s(x.stage, 60), type: s(x.type, 50),
    minutes: Math.max(4, Math.min(45, Math.round(Number(x.minutes) || ST.minutes))), area: s(x.area, 40), division: s(x.division, 140), zone: s(x.zone, 60), advantage: s(x.advantage, 30),
    intensity: ['Låg', 'Medel', 'Hög'].includes(x.intensity) ? x.intensity : '', work: s(x.work, 60), purpose: s(x.purpose, 300), explanation: s(x.explanation, 900),
    criteria: arr(x.criteria, 5, 120), organisation: s(x.organisation, 1200), setup: s(x.setup, 900), equipment: s(x.equipment, 300), changes: s(x.changes, 500), rules: s(x.rules, 800), coachingPoints: arr(x.coachingPoints, 3, 160), questions: arr(x.questions, 2, 160),
    lookFor: s(x.lookFor, 400), commonErrors: s(x.commonErrors, 400), easier: s(x.easier, 300), harder: s(x.harder, 300), sketch: cleanSketch(x.sketch),
    step: Number(x.step) || 0, stepLabel: s(x.stepLabel, 30), players: n, gk, age: ST.age, level: ST.level, created: Date.now()
  };
}
function extractObjects(text) {
  const out = []; let depth = 0, start = -1, inStr = false, escp = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inStr) { if (escp) escp = false; else if (c === '\\') escp = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true; else if (c === '{') { if (depth === 0) start = i; depth++; } else if (c === '}') { depth--; if (depth === 0 && start >= 0) { try { out.push(JSON.parse(text.slice(start, i + 1))); } catch (e) { } start = -1; } }
  }
  return out;
}
function divisionSum(d) {
  const left = String(d || '').split('=')[0]; let sum = 0, any = false;
  left.split('+').forEach(term => { const mul = term.match(/(\d+)\s*(?:grupper|lag|par|st)?\s*[×x*]\s*(\d+)/i); if (mul) { sum += Number(mul[1]) * Number(mul[2]); any = true; return; } const n = term.match(/\d+/); if (n) { sum += Number(n[0]); any = true; } });
  return any ? sum : null;
}
function aiError(e) {
  if (!navigator.onLine) return 'Du är offline. Övningarna du redan skapat finns kvar här, men nya kräver nät.';
  return ({ not_granted: 'Appen har inte fått lov att använda AI-funktionen. Tillåt det när frågan dyker upp, eller ladda om sidan och försök igen.', sampling_disabled: 'AI är inte tillgängligt för ditt konto.', rate_limited: 'För många förfrågningar just nu. Vänta en stund och försök igen.', session_expired: 'Du behöver logga in igen.', refused: 'AI:n kunde inte skapa övningen. Ändra önskemålet och försök igen.', invalid_json: 'Svaret gick inte att läsa. Försök igen.', empty_completion: 'Inget svar kom. Försök igen.', prompt_too_large: 'Önskemålet är för långt. Korta ner det.' })[e && e.code] || 'Något gick fel. Försök igen.';
}

/* ---------- Generering ---------- */
const LEVEL_RANK = { C: 1, B: 2, A: 3 };
function pickTemplate(stage, type, exclude) {
  const lr = LEVEL_RANK[(ST.level || 'UEFA B').slice(-1)] || 2;
  let cands = BANK.filter(b => b.stage === stage && (!type || b.type === type));
  if (!cands.length) cands = BANK.filter(b => b.stage === stage);
  if (!cands.length) return null;
  const scored = cands.map(b => { let sc = bankFit(b, ST.n, ST.age) + Math.random() * 1.5; const r = LEVEL_RANK[b.level] || 2; if (r <= lr) sc += 1; else sc -= 2 * (r - lr); sc += styleBonus(b); if (ST.usedT.includes(b.id)) sc -= 2.5; if (exclude.includes(b.id)) sc -= 10; return { b, sc }; }).sort((x, y) => y.sc - x.sc);
  return scored[0].b;
}
function markUsed(id) { if (!id) return; ST.usedT = [id, ...(ST.usedT || []).filter(x => x !== id)].slice(0, 18); }
function nextSpecs(k, like) {
  if (like) return Array.from({ length: k }, (_, i) => { const t = pickTemplate(like.stage, '', [like.basedOn || '']); return { phase: like.phase, stage: like.stage, type: t ? t.type : like.type, like: like.name, tpl: i === 0 && like.basedOn ? like.basedOn : (t ? t.id : '') }; });
  let pool;
  if (ST.phase === 'mix') pool = allStages();
  else pool = (ST.stage ? [ST.stage] : PHASES[ST.phase].stages).map(s => ({ phase: PHASES[ST.phase].label, stage: s }));
  const types = ST.type ? Array(k).fill(ST.type) : shuffle(TYPES);
  const specs = [];
  const taken = [];
  for (let i = 0; i < k; i++) {
    const st = pool[(ST.rot + i) % pool.length]; const t = pickTemplate(st.stage, ST.type, taken);
    if (t) { taken.push(t.id); markUsed(t.id); }
    specs.push({ phase: st.phase, stage: st.stage, type: t ? t.type : types[i % types.length], tpl: t ? t.id : '' });
  }
  ST.rot += k; return specs;
}
async function runJob(job, sample) {
  const avoid = ST.results.filter(r => r.name).map(r => r.name);
  try {
    const out = await sample.json(singlePrompt(job.spec, avoid), { signal: batchCtl.signal, cache: false });
    const ex = cleanEx(Array.isArray(out) ? out[0] : out, ST.n, ST.gk); if (!ex) throw { code: 'invalid_json' };
    ex.basedOn = job.spec.tpl || ''; ex.animStatus = 'pending'; replaceItem(job.id, ex); requestAnim(ex, true);
  } catch (e) {
    if (e && e.code === 'cancelled') removeItem(job.id); else replaceItem(job.id, { id: job.id, failed: true, spec: job.spec, err: aiError(e) });
  }
}
async function generate(k, like, given) {
  const sample = await useCap('sample');
  if (!sample) { errMsg = 'AI-funktionen är inte tillgänglig här just nu.'; render(); return; }
  errMsg = ''; if (!batchCtl || batchCtl.signal.aborted) batchCtl = new AbortController();
  const specs = given || nextSpecs(k, like);
  const jobs = specs.map(spec => ({ id: 'job-' + uid(), pending: true, spec }));
  let at = like ? ST.results.findIndex(r => r.id === like.id) + 1 : ST.results.length;
  if (at <= 0) at = ST.results.length;
  ST.results.splice(at, 0, ...jobs); ST.editOpen = false; render();
  await Promise.allSettled(jobs.map(j => runJob(j, sample)));
  persist(); render();
}
async function generateProg() {
  const sample = await useCap('sample');
  if (!sample) { errMsg = 'AI-funktionen är inte tillgänglig här just nu.'; render(); return; }
  if (!batchCtl || batchCtl.signal.aborted) batchCtl = new AbortController();
  const spec = nextSpecs(1)[0]; const gid = 'g-' + uid();
  const order = ['Duell (1 mot 1, 2 mot 2)', 'Rondo', 'Avslutsövning', 'Överlägsenhet (t.ex. 3 mot 2)', 'Positionsspel', 'Spelövning med riktning', 'Smålagsspel', 'Matchlikt spel'];
  spec.tpls = BANK.filter(b => b.stage === spec.stage).sort((a, b) => (bankFit(b, ST.n, ST.age) + styleBonus(b)) - (bankFit(a, ST.n, ST.age) + styleBonus(a))).slice(0, 3).sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type)).map(b => b.id); const group = { id: gid, title: 'Progression: ' + spec.stage, idea: '' };
  const ph = { id: 'job-' + uid(), pending: true, spec: Object.assign({ prog: true }, spec), group };
  progBusy = true; errMsg = ''; ST.results.push(ph); ST.editOpen = false; render();
  let pending = '', got = 0;
  const handle = o => {
    if (o && o.title && !o.name) { group.title = String(o.title).slice(0, 80); group.idea = String(o.idea || '').slice(0, 400); renderResults(); return; }
    const ex = cleanEx(o, ST.n, ST.gk); if (!ex) return; ex.group = group; ex.basedOn = (spec.tpls || [])[got] || ''; ex.animStatus = 'pending'; got++; setTimeout(() => requestAnim(ex, true), 0);
    const idx = ST.results.findIndex(r => r.id === ph.id); ST.results.splice(idx, 0, ex); renderResults();
  };
  const eat = line => { line = line.trim().replace(/^```(json)?/, '').replace(/```$/, '').replace(/,$/, '').trim(); if (!line.startsWith('{')) return; try { handle(JSON.parse(line)); } catch (e) { } };
  let full = '';
  try {
    await sample(progPrompt(spec, ST.results.filter(r => r.name).map(r => r.name)), { signal: batchCtl.signal, cache: false, onText: ({ delta, text }) => { full = text; const lines = (pending + delta).split('\n'); pending = lines.pop(); lines.forEach(eat); } });
    if (pending.trim()) eat(pending);
    if (!got) extractObjects(full).forEach(handle);
    if (!got) errMsg = 'Svaret gick inte att läsa. Försök igen.';
  } catch (e) { if (pending.trim()) eat(pending); if (!e || e.code !== 'cancelled') errMsg = aiError(e); }
  removeItem(ph.id); progBusy = false; persist(); render();
}
async function adaptExercise(id, n, gk) {
  const sample = await useCap('sample'); const i = ST.results.findIndex(r => r.id === id); const ex = i >= 0 ? ST.results[i] : findEx(id);
  if (!sample || !ex) { toast('AI är inte tillgängligt här'); return; }
  ex.adapting = true; render();
  try {
    const out = await sample.json(adaptPrompt(ex, n, gk), { cache: false });
    const nx = cleanEx(out, n, gk); if (!nx) throw { code: 'invalid_json' };
    nx.group = ex.group; nx.step = ex.step; nx.stepLabel = ex.stepLabel; nx.basedOn = ex.basedOn || ''; delete ex.adapting;
    if (i >= 0) ST.results.splice(i, 1, nx); else { ST.results.push(nx); ST.view = 'make'; }
    OPEN.add(nx.id); toast('Anpassad för ' + n + ' spelare'); persist(); setTimeout(() => requestAnim(nx), 0);
  } catch (e) { ex.adapting = false; toast(aiError(e)); }
  render();
}
function replaceItem(id, item) { const i = ST.results.findIndex(r => r.id === id); if (i >= 0) ST.results.splice(i, 1, item); else ST.results.push(item); persist(); renderResults(); }
function removeItem(id) { const i = ST.results.findIndex(r => r.id === id); if (i >= 0) ST.results.splice(i, 1); renderResults(); }

/* ---------- Rendering ---------- */
function toast(msg) { const r = $('#toast-root'); r.innerHTML = '<div class="toast">' + esc(msg) + '</div>'; clearTimeout(toast.t); toast.t = setTimeout(() => r.innerHTML = '', 2600); }
const IC_SPARK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3l1.9 5.3L18 10l-5.1 1.7L11 17l-1.9-5.3L4 10l5.1-1.7z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>';
const BALL = '<svg class="ball-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/><path d="M12 7V3M16 10l4-1.5M14.5 14.5l2.5 3.5M9.5 14.5L7 18M8 10L4 8.5"/></svg>';
const LINES = '<svg class="lines" viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-width="3"><circle cx="100" cy="100" r="40"/><path d="M0 100h200"/><rect x="50" y="160" width="100" height="60"/><circle cx="100" cy="100" r="3" fill="#fff"/></svg>';
const APP_LOGO_MARK = '<img class="of-logo-mark" src="./assets/ovningsfabriken-symbol.png?v=19" alt="" width="40" height="40">';
function bankToEx(b) { return { id: 'bank-' + b.id, name: b.name, phase: b.phase, stage: b.stage, type: b.type, minutes: 15, area: '', division: b.orig, organisation: b.org, setup: '', equipment: '', rules: b.rules, coachingPoints: b.points.slice(), questions: [], criteria: [], easier: b.easier || '', harder: b.harder || '', sketch: [], anim: ANIMS[b.id] || (ST.bankAnims || {})[b.id], basedOn: b.id, players: null, created: 0, fromBank: true }; }
function findEx(id) { if (id === '__draw') return drawEx(); const r = ST.results.find(r => r.id === id && r.name) || (SAVED[id] && !SAVED[id].removed ? SAVED[id] : null); if (r) return r; if (String(id).startsWith('bank-')) { const b = bankById(String(id).slice(5)); return b ? bankToEx(b) : null; } return null; }
function favBtn(id) { const on = !!(SAVED[id] && !SAVED[id].removed); return '<button type="button" class="fav-plus' + (on ? ' on' : '') + '" data-a="fav" data-id="' + id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Ta bort från favoriter' : 'Lägg till som favorit') + '">' + (on ? '✓' : '+') + '</button>'; }
var bankCard; /* äldre version borttagen, den aktuella definieras längre ner */

function exCard(ex, num, inSaved) {
  if (ex.pending) return '<div class="card phcard">' + BALL + '<div class="grow"><b>' + (ex.spec.prog ? 'Progression skapas' : 'Övning skapas') + ' …</b><br><span class="small muted">' + esc(ex.spec.phase + ' · ' + ex.spec.stage + (ex.spec.prog ? '' : ' · ' + ex.spec.type)) + '</span></div></div>';
  if (ex.failed) return '<div class="card phcard err-card"><div class="grow"><b>Övningen kunde inte skapas</b><br><span class="small">' + esc(ex.err) + '</span></div><button type="button" class="btn sm" data-a="retry" data-id="' + ex.id + '">Försök igen</button><button type="button" class="btn sm ghost" data-a="dismiss" data-id="' + ex.id + '">Ta bort</button></div>';
  const k = phaseKey(ex.phase); const sid = 'sk-' + ex.id + (inSaved ? '-s' : ''); const saved = SAVED[ex.id] && !SAVED[ex.id].removed;
  const hasMoves = (ex.sketch || []).some(e => ['pass', 'run', 'drib'].includes(e.t)); const open = OPEN.has(ex.id);
  const sum = divisionSum(ex.division); const bad = sum != null && ex.players && sum !== ex.players;
  const tags = [ex.type, ex.zone, ex.advantage ? 'Fördel: ' + ex.advantage.toLowerCase() : '', ex.intensity ? 'Intensitet: ' + ex.intensity.toLowerCase() : ''].filter(Boolean);
  let h = '<article class="card ex" id="ex-' + ex.id + '">';
  h += '<div class="ex-head">' + (num != null ? '<span class="n num">' + num + '.</span>' : '') + '<div class="grow stack" style="gap:6px"><div class="row" style="gap:6px">' + (ex.stepLabel ? '<span class="pill step">Steg ' + (ex.step || '') + ' · ' + esc(ex.stepLabel) + '</span>' : '') + '<span class="pill ' + PHASES[k].cls + '">' + esc(ex.phase) + (ex.stage ? ' · ' + esc(ex.stage) : '') + '</span><span class="pill num">' + ex.minutes + ' min</span></div><h3>' + esc(ex.name) + '</h3>' + (ex.purpose ? '<p class="muted">' + esc(ex.purpose) + '</p>' : '') + '</div></div>';
  if (tags.length) h += '<div class="tags">' + tags.map(t => '<span>' + esc(t) + '</span>').join('') + '</div>';
  if (ex.division) h += '<div class="division num">' + esc(ex.division) + (ex.area ? ' <span class="muted small" style="font-family:var(--f-body);font-weight:500">· ' + esc(ex.area) + '</span>' : '') + '</div>';
  if (bad) h += '<div class="warnrow"><span>Uppdelningen blir ' + sum + ', inte ' + ex.players + '.</span><button type="button" class="btn sm" data-a="adaptOpen" data-id="' + ex.id + '">Rätta</button></div>';
  if (ex.players && ex.players !== ST.n && !inSaved) h += '<p class="small muted">Gjord för ' + ex.players + ' spelare.</p>';
  h += animBlock(ex, (inSaved ? 's-' : 'r-') + ex.id);
  h += kitRow(ex);
  const bt = ex.basedOn && bankById(ex.basedOn); const bs = bt && SOURCES[bt.src];
  if (bt) h += '<div class="based"><span class="label">Bygger på</span><span><b>' + esc(bt.name) + '</b>' + (bt.style ? ' · ' + esc(STYLES[bt.style].short) : '') + (bs ? ' · <a href="' + esc(bs.url) + '" target="_blank" rel="noopener">' + esc(bs.org) + ' ↗</a>' : '') + '</span></div>';
  if (ex.explanation) h += '<div class="explain"><div class="label">Förklaring</div><p>' + esc(ex.explanation) + '</p></div>';
  if (ex.criteria && ex.criteria.length) h += '<div class="stack" style="gap:6px"><div class="label">Spelkriterier</div><div class="crit">' + ex.criteria.map(c => '<span>' + esc(c) + '</span>').join('') + '</div></div>';
  if (ex.organisation) h += '<div><div class="label">Organisation</div><p>' + esc(ex.organisation) + '</p></div>';
  if (ex.setup || ex.equipment) h += '<div class="ladder">' + (ex.setup ? '<div><div class="label">Uppställning</div>' + esc(ex.setup) + '</div>' : '') + (ex.equipment ? '<div><div class="label">Material</div>' + esc(ex.equipment) + '</div>' : '') + '</div>';
  if (ex.rules) h += '<div><div class="label">Regler och poäng</div><p>' + esc(ex.rules) + '</p></div>';
  const hasCoach = (ex.coachingPoints || []).length || (ex.questions || []).length || ex.lookFor || ex.commonErrors || ex.easier || ex.harder || ex.work || ex.changes;
  if (hasCoach) {
    h += '<button type="button" class="toggle" data-a="toggle" data-id="' + ex.id + '" aria-expanded="' + open + '">' + (open ? '▾' : '▸') + ' Coachning, frågor och variationer</button>';
    if (open) {
      if (ex.work) h += '<div><div class="label">Arbete och vila</div><p>' + esc(ex.work) + (ex.intensity ? ' · ' + esc(ex.intensity.toLowerCase()) + ' intensitet' : '') + '</p></div>';
      if ((ex.coachingPoints || []).length) h += '<div><div class="label">Coachpunkter</div><ul class="cp">' + ex.coachingPoints.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul></div>';
      if ((ex.questions || []).length) h += '<div><div class="label">Fråga spelarna</div><ul class="cp">' + ex.questions.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul></div>';
      if (ex.lookFor || ex.commonErrors) h += '<div class="ladder">' + (ex.lookFor ? '<div><div class="label">Det fungerar när</div>' + esc(ex.lookFor) + '</div>' : '') + (ex.commonErrors ? '<div><div class="label">Vanliga fel</div>' + esc(ex.commonErrors) + '</div>' : '') + '</div>';
      if (ex.changes) h += '<div><div class="label">Anpassat från grundövningen</div><p>' + esc(ex.changes) + '</p></div>';
      if (ex.easier || ex.harder) h += '<div class="ladder">' + (ex.easier ? '<div><div class="label">Lättare</div>' + esc(ex.easier) + '</div>' : '') + (ex.harder ? '<div><div class="label">Svårare</div>' + esc(ex.harder) + '</div>' : '') + '</div>';
    }
  }
  if (ex.own) return h + '<div class="ex-actions"><button type="button" class="btn sm primary" data-a="drEdit" data-id="' + ex.id + '">Redigera ritningen</button><button type="button" class="btn sm" data-a="show" data-id="' + ex.id + '">Visa för spelarna</button><button type="button" class="btn sm ghost" data-a="copy" data-id="' + ex.id + '">Kopiera</button><button type="button" class="btn sm ghost danger" data-a="ownDel" data-id="' + ex.id + '">Ta bort</button></div></article>';
  h += '<div class="ex-actions">' + (ex.adapting ? '<span class="row small muted">' + BALL + ' Anpassar …</span>' :
    favBtn(ex.id) +
    '<button type="button" class="btn sm" data-a="open" data-id="' + ex.id + '">Öppna stort</button>' +
    '<button type="button" class="btn sm" data-a="show" data-id="' + ex.id + '">Visa för spelarna</button>' +
    '<button type="button" class="btn sm" data-a="adaptOpen" data-id="' + ex.id + '">Ändra antal</button>' +
    '<button type="button" class="btn sm" data-a="drEdit" data-id="' + ex.id + '">Rita egen version</button>' +
    (!inSaved ? '<button type="button" class="btn sm" data-a="like" data-id="' + ex.id + '">Fler som denna</button>' : '') +
    '<button type="button" class="btn sm ghost" data-a="copy" data-id="' + ex.id + '">Kopiera</button>') + '</div>';
  return h + '</article>';
}
function resultsHTML() {
  let h = ''; const list = ST.results;
  if (list.length) h += '<div class="spread"><h2>Dina övningar</h2><button type="button" class="btn ghost sm" data-a="clear"' + (isBusy() ? ' disabled' : '') + '>Rensa</button></div>';
  let num = 0, lastG = null;
  list.forEach(ex => {
    const g = ex.group && ex.name ? ex.group : (ex.pending && ex.group ? ex.group : null);
    if (g && (!lastG || lastG.id !== g.id)) { h += '<div class="prog-head"><span class="label">Progression i tre steg</span><h3>' + esc(g.title) + '</h3>' + (g.idea ? '<p class="muted small">' + esc(g.idea) + '</p>' : '') + '</div>'; }
    lastG = g;
    if (ex.name) num++;
    h += '<div class="' + (g ? 'in-prog' : '') + '">' + exCard(ex, ex.name ? num : null) + '</div>';
  });
  if (errMsg) h += '<div class="err">' + esc(errMsg) + '</div>';
  if (isBusy()) h += '<div class="row" style="justify-content:center"><button type="button" class="btn sm" data-a="stop">Avbryt</button></div>';
  else if (list.length) h += '<div class="sticky-more"><div class="more-row"><button type="button" class="btn primary big" data-a="more">' + IC_SPARK + (ST.mode === 'prog' ? 'Ny progression' : 'Skapa 3 till') + '</button></div></div>';
  return h;
}
function renderResults() { const box = $('#results'); if (box) box.innerHTML = resultsHTML(); else render(); if (ACT) setTimeout(animDraw, 0); }
function settingsLine() {
  const P = PHASES[ST.phase];
  return ST.n + ' spelare' + (ST.gk ? ' (' + ST.gk + ' mv)' : '') + ' · ' + (ST.phase === 'mix' ? 'Alla faser' : P.label + (ST.stage ? ': ' + ST.stage : '')) + (ST.type ? ' · ' + ST.type : '') + (ST.style && ST.style !== 'sv' ? ' · ' + STYLES[ST.style].short : '') + ' · ' + ST.level + ' · ' + ST.age;
}
function render() {
  const app = $('#app'); const sv = savedList();
  let h = '<header class="top"><div class="brand"><span class="mark">' + APP_LOGO_MARK + '</span><span><b>Övningsfabriken</b><span>Övningar efter spelets skeden</span></span></div></header>';
  h += '<div class="seg tabs4" role="tablist">' + [['make', 'Skapa'], ['bank', 'Bank'], ['draw', 'Rita'], ['saved', 'Favoriter (' + sv.length + ')']].map(([v, l]) => '<button type="button" role="tab" data-a="view" data-v="' + v + '" class="' + (ST.view === v ? 'on' : '') + '" aria-selected="' + (ST.view === v) + '">' + l + '</button>').join('') + '</div>';
  if (ST.view === 'bank') { app.innerHTML = h + bankHTML(); if (ACT) setTimeout(animDraw, 0); return; }
  if (ST.view === 'draw') { app.innerHTML = h + drawTabHTML(); if (ACT) setTimeout(animDraw, 0); return; }
  if (ST.view === 'saved' && typeof savedSplitHTML === 'function' && ST.savedSub && ST.savedSub !== 'fav') { app.innerHTML = h + savedSplitHTML(); if (ACT) setTimeout(animDraw, 0); return; }
  if (ST.view === 'saved') {
    const f = ST.savedFilter; const list = sv.filter(x => f === 'all' || phaseKey(x.phase) === f);
    if (typeof savedSegHTML === 'function') h += savedSegHTML();
    h += packHTML();
    h += sv.length ? '<div class="chips">' + [['all', 'Alla'], ['att', 'Anfall'], ['def', 'Försvar'], ['tra', 'Omställning']].map(([k, l]) => '<button type="button" class="chip' + (f === k ? ' on' : '') + '" data-a="savedFilter" data-k="' + k + '">' + l + ' <span class="muted num">' + sv.filter(x => k === 'all' || phaseKey(x.phase) === k).length + '</span></button>').join('') + '</div>' : '';
    h += list.length ? '<div class="tiles">' + list.map(ex => exTile(ex)).join('') + '</div>' : '<div class="card empty"><h3 style="color:var(--ink)">' + (sv.length ? 'Inga favoriter i den här fasen' : 'Inga favoriter än') + '</h3><p>Tryck på ☆ på en övning i övningsbanken så hamnar den här, även på dina andra enheter.</p><button type="button" class="btn primary" data-a="view" data-v="bank">Gå till övningsbanken</button></div>';
    app.innerHTML = h; if (ACT) setTimeout(animDraw, 0); return;
  }
  if (!ST.editOpen && ST.results.length) {
    h += '<button type="button" class="setbar" data-a="edit" aria-label="Ändra val"><span class="grow"><span class="label" style="color:rgba(255,255,255,.75)">Dina val</span><b>' + esc(settingsLine()) + '</b></span><span class="setbar-btn">Ändra</span></button>';
    h += '<section class="stack" id="results">' + resultsHTML() + '</section>';
    app.innerHTML = h; return;
  }
  const P = PHASES[ST.phase];
  h += '<section class="hero">' + LINES + '<div class="stack" style="gap:4px;position:relative"><span class="label" style="color:rgba(255,255,255,.8)">Steg 1</span><h1>Hur många spelare har du?</h1></div>' +
    '<div class="count"><button type="button" data-a="n" data-d="-1" aria-label="En spelare färre">−</button><output class="num" aria-live="polite">' + ST.n + '</output><button type="button" data-a="n" data-d="1" aria-label="En spelare till">+</button></div>' +
    '<div class="quickn">' + [6, 8, 10, 12, 14, 16, 18, 20, 22].map(v => '<button type="button" data-a="setn" data-v="' + v + '" class="' + (ST.n === v ? 'on' : '') + '">' + v + '</button>').join('') + '</div>' +
    '<div class="gk"><span>Varav målvakter</span><button type="button" data-a="gk" data-d="-1" aria-label="Färre målvakter">−</button><output class="num">' + ST.gk + '</output><button type="button" data-a="gk" data-d="1" aria-label="Fler målvakter">+</button></div></section>';
  h += '<section class="stack"><div><span class="label">Steg 2</span><h2>Vilket skede vill du träna?</h2></div>' +
    '<div class="phase-row">' + Object.entries(PHASES).map(([k, v]) => '<button type="button" class="phase-btn ' + v.cls + (ST.phase === k ? ' on' : '') + '" data-a="phase" data-k="' + k + '" aria-pressed="' + (ST.phase === k) + '">' + v.label + '<small>' + (k === 'mix' ? 'alla faser' : v.stages.length + ' skeden') + '</small></button>').join('') + '</div>' +
    (P.stages.length ? '<div class="chips"><button type="button" class="chip' + (!ST.stage ? ' on' : '') + '" data-a="stage" data-v="">Alla skeden</button>' + P.stages.map(s => '<button type="button" class="chip' + (ST.stage === s ? ' on' : '') + '" data-a="stage" data-v="' + esc(s) + '"><span class="dot" style="background:var(--' + P.cls + ')"></span>' + esc(s) + '</button>').join('') + '</div>' : '<p class="small muted">Övningarna växlar mellan anfall, försvar och omställningar.</p>') + '</section>';
  h += '<section class="stack"><div><span class="label">Inspiration från</span></div><div class="chips">' + Object.entries(STYLES).filter(([k]) => k !== 'of').map(([k, v]) => '<button type="button" class="chip' + (ST.style === k ? ' on' : '') + '" data-a="style" data-k="' + k + '" aria-pressed="' + (ST.style === k) + '">' + esc(v.label) + '</button>').join('') + '</div><p class="small muted">' + esc(STYLE_HINT[ST.style] || '') + '</p></section>';
  h += '<section class="stack"><div><span class="label">Steg 3</span><h2>Hur vill du ha dem?</h2></div><div class="seg"><button type="button" data-a="mode" data-v="single" class="' + (ST.mode === 'single' ? 'on' : '') + '">Fristående övningar</button><button type="button" data-a="mode" data-v="prog" class="' + (ST.mode === 'prog' ? 'on' : '') + '">Progression i 3 steg</button></div><p class="small muted">' + (ST.mode === 'prog' ? 'Tre övningar som bygger på varandra: färdighet med motstånd, spelövning och spel.' : 'Tre olika övningar åt gången, och så många fler du vill.') + '</p></section>';
  h += '<details class="more"' + (ST.moreOpen ? ' open' : '') + '><summary>Typ, ålder, nivå och tid<span>' + esc([ST.type || 'Alla typer', ST.age, ST.level, ST.minutes + ' min', ST.area].join(' · ')) + '</span></summary><div class="in">' +
    (ST.mode === 'single' ? '<div class="stack" style="gap:8px"><span class="label">Övningstyp</span><div class="chips"><button type="button" class="chip' + (!ST.type ? ' on' : '') + '" data-a="set" data-k="type" data-v="">Blanda typer</button>' + TYPES.map(t => '<button type="button" class="chip' + (ST.type === t ? ' on' : '') + '" data-a="set" data-k="type" data-v="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</div></div>' : '') +
    '<div class="stack" style="gap:8px"><span class="label">Ålder</span><div class="chips">' + AGES.map(a => '<button type="button" class="chip' + (ST.age === a ? ' on' : '') + '" data-a="set" data-k="age" data-v="' + a + '">' + a + '</button>').join('') + '</div></div>' +
    '<div class="stack" style="gap:8px"><span class="label">Nivå</span><div class="chips">' + LEVELS.map(([l]) => '<button type="button" class="chip' + (ST.level === l ? ' on' : '') + '" data-a="set" data-k="level" data-v="' + l + '">' + l + '</button>').join('') + '</div><p class="small muted">' + esc((LEVELS.find(x => x[0] === ST.level) || LEVELS[1])[1]) + '</p></div>' +
    '<div class="stack" style="gap:8px"><span class="label">Tid per övning</span><div class="chips">' + [10, 15, 20, 25].map(m => '<button type="button" class="chip num' + (ST.minutes === m ? ' on' : '') + '" data-a="set" data-k="minutes" data-v="' + m + '">' + m + ' min</button>').join('') + '</div></div>' +
    '<div class="stack" style="gap:8px"><span class="label">Yta</span><div class="chips">' + AREAS.map(a => '<button type="button" class="chip' + (ST.area === a ? ' on' : '') + '" data-a="set" data-k="area" data-v="' + a + '">' + a + '</button>').join('') + '</div></div>' +
    '<label class="stack" style="gap:8px"><span class="label">Eget önskemål (valfritt)</span><input type="text" id="extra" maxlength="300" placeholder="t.ex. mycket avslut, bara koner, uppvärmning med boll" value="' + esc(ST.extra) + '"></label>' +
    '</div></details>';
  h += '<button type="button" class="btn primary big" data-a="go"' + (isBusy() ? ' disabled' : '') + '>' + IC_SPARK + (ST.mode === 'prog' ? 'Skapa progression för ' + ST.n + ' spelare' : 'Skapa övningar för ' + ST.n + ' spelare') + '</button>';
  if (ST.results.length) h += '<button type="button" class="btn ghost" data-a="closeEdit">Tillbaka till övningarna (' + ST.results.filter(r => r.name).length + ')</button>';
  else h += '<div class="card model"><b>Så fungerar det</b><p>Varje övning byggs efter SvFF:s indelning av spelet i faser och skeden, med roller (1:a, 2:a och 3:e anfallare och försvarare), lagprinciper, spelytor och typ av fördel. Svårighetsgraden följer nivåerna i UEFA C, B och A.</p><p>Varje övning visas som en animation där alla spelare och bollen rör sig genom hela aktionen, från start till slut, med bildtexter. Tryck på en spelare för att följa hens löpväg. Den bygger på en beprövad övning från UEFA B- och A-licenserna, engelska FA, FIFA Training Centre eller spanska, tyska och italienska förbund och klubbar, och anpassas till exakt ditt antal spelare med verkliga mått, material och uppställning. Du ser alltid vilken övning den bygger på.</p></div>';
  if (errMsg && !ST.results.length) h += '<div class="err">' + esc(errMsg) + '</div>';
  app.innerHTML = h;
  if (ACT) setTimeout(animDraw, 0);
}
var bankHTML; /* äldre version borttagen, den aktuella definieras längre ner */
