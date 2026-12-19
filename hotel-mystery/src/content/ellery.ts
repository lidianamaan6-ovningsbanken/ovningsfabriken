// Innehållet för "Den försvunna nyckeln" på fiktiva Ellery Beach House-versionen.
// Miljöer och personer är påhittade. Hotellets namn och läge kommer från länken.
// Gåtornas svar är samma som i Herrgård-versionen, så spelmekaniken och finalkoden är oförändrade.

import type { Station, Line, Suspect } from '../types';

export const TITLE = 'Nyckeln vid bryggan';
export const TAGLINE = 'Vem tog sjöbodsnyckeln, och varför?';
export const INTRO =
  'En gammal nyckel till sjöboden vid bryggan har försvunnit. Följ tio spår genom huset, bryggan och udden, och ta reda på vem som tog den och varför.';
export const REWARD = 'Du har löst mysteriet och återfunnit nyckeln. Visa diplomet för ditt sällskap!';

/** Introt, återgivet som text med stillbilder. */
export const INTRO_LINES: Line[] = [
  { text: 'Vinden drar in från sjön. Någonstans under däcket knarrar en brygga.' },
  { text: 'En nyckel till den gamla sjöboden har alltid hängt i receptionen.' },
  { text: 'Nyckelkroken är tom.' },
  { speaker: 'Elias', text: 'Den var här i morse. Nu är den borta.' },
];

/** Finalen. Visas efter att skrinet öppnats. */
export const REVEAL_LINES: Line[] = [
  { text: 'Sjöbodens dörr öppnas. Inuti ligger ett blått avtal från 1924, hopvikt i en mapp.' },
  { speaker: 'Clara', text: 'Märta Lind höll udden levande. Hon lånade ut sina besparingar när huset var nära konkurs, utan att kräva något tillbaka.' },
  { speaker: 'Elias', text: 'Men varför försvann hennes namn?' },
  { speaker: 'Clara', text: 'För att ingen i familjen någonsin erkände hennes insats.' },
  { speaker: 'Elias', text: 'Då är det dags att vi gör det.' },
  { speaker: 'Astrid', text: 'Ett hus blir inte värt något av sina fasader. Det blir värt något av människorna som bygger dess historia. Nu vet ni sanningen.' },
];

/** Koden till sjöbodens dörr. Den bygger på klockslaget 21.17 från station 2. */
export const FINAL_CODE = '2117';

export const STATIONS: Station[] = [
  {
    place: 'Receptionen',
    image: 'img/scene-0.jpg',
    locate: 'En tom nyckelkrok',
    scene: [
      { text: 'Kameran rör sig långsamt mot receptionsdisken. Nyckeln hängde här för en timme sedan.' },
      { speaker: 'Elias', text: 'Det är omöjligt. Nyckeln hängde här för en timme sedan.' },
      { speaker: 'Clara', text: 'Vem hade tillgång till receptionen?' },
      { speaker: 'Elias', text: 'Jag, Viktor och några ur personalen.' },
      { speaker: 'Clara', text: 'Vänta. Det finns något under krokens skylt. En symbol, en stjärna. Det här är ingen vanlig märkning.' },
      { text: 'En handskriven lapp hittas bland nycklarna: "Det första ljuset visar vägen."' },
    ],
    items: [
      { id: 'asken', icon: '◻', title: 'Nyckelkroken', text: 'Kroken är tom och märkt med en mässingsplatta. Det ligger en bit sjögräs på disken, men ingen nyckel.' },
      { id: 'symbol', icon: '✦', title: 'Märkningen', text: 'Under skylten är en symbol ristad i trä. Fem uddar, en tydlig form.' },
    ],
    puzzle: {
      kind: 'choice',
      question: 'Vilken symbol är ristad under nyckelskylten?',
      options: ['En krona', 'En stjärna', 'En ros', 'Ett ankare'],
      correct: 1,
    },
    clue: 'STJÄRNA',
    hint: 'Clara beskrev en symbol med fem uddar.',
    after: [{ text: 'Trappan mot bryggan knarrar bakom dig. Ett avlägset steg hörs. Elias: "Var försiktig. Bryggan används sällan efter mörkrets inbrott."' }],
  },
  {
    place: 'Bryggtrappan',
    image: 'img/scene-1.jpg',
    locate: 'Ett väggur som stannat',
    scene: [
      { speaker: 'Viktor', text: 'Klockan i sjöboden stannade i går kväll.' },
      { speaker: 'Spelaren', text: 'När?' },
      { speaker: 'Viktor', text: 'Klockan 21.17.' },
      { text: 'Viktor tittar ut över vattnet. Han hörde någon gå längs bryggan samma kväll.' },
      { speaker: 'Viktor', text: 'Om du vill veta vem som gick här borde du titta på fotografierna i galleriet.' },
      { text: 'Bakom urtavlan ligger en lapp: "Tiden berättar inte vem. Den berättar när."' },
    ],
    puzzle: {
      kind: 'text',
      question: 'Vilken tid stannade klockan? Skriv HH.MM.',
      answer: '21.17',
    },
    clue: '21.17',
    hint: 'Lappen bakom urtavlan visar tiden.',
    after: [{ speaker: 'Viktor', text: 'Om du vill veta vem som gick här borde du titta på fotografierna i galleriet.' }],
  },
  {
    place: 'Fotogalleriet',
    image: 'img/scene-2.jpg',
    locate: 'En tom ram bland fiskarfamiljerna',
    scene: [
      { speaker: 'Clara', text: 'Märkligt. Alla ägare och anställda från udden finns avbildade här. Men en person har tagits bort.' },
      { speaker: 'Spelaren', text: 'Vad är det?' },
      { speaker: 'Clara', text: 'Märta Lind. Hon arbetade här i fyrtio år.' },
      { text: 'På ett gammalt fotografi syns Astrid Falk, Elias far och Märta Lind. Bakom Märtas bild finns en symbol.' },
    ],
    items: [
      { id: 'foto', icon: '▣', title: 'Fotografiet', text: 'Astrid Falk, Elias far och Märta Lind står på bryggan. Bakom Märtas bild syns ett litet blad, ritat i blyerts.' },
      { id: 'ram', icon: '▭', title: 'Den tomma ramen', text: 'På ramens baksida står en lapp: "Borttagen 1931". Ingen i huset vill säga vem som beslutade det.' },
    ],
    puzzle: {
      kind: 'choice',
      question: 'Vilken symbol finns bakom Märtas fotografi?',
      options: ['Vatten', 'Växt', 'Stjärna', 'Ankare'],
      correct: 1,
    },
    clue: 'VÄXT',
    hint: 'Tänk på något som lever i en trädgård.',
    after: [{ speaker: 'Clara', text: 'Märta skrev dagbok. Om den finns kvar borde den ligga i biblioteket.' }],
  },
  {
    place: 'Biblioteket',
    image: 'img/scene-3.jpg',
    locate: 'Märtas dagbok',
    scene: [
      { speaker: 'Clara', text: 'Här är den. Märta skrev att hon upptäckte något som kunde förändra udden framtid.' },
      { speaker: 'Spelaren', text: 'Vad upptäckte hon?' },
      { speaker: 'Clara', text: 'Den sidan är utriven.' },
      { text: 'På tre bokryggar står orden SANNING, FINNS och UNDER. En fjärde bok har en vågsymbol.' },
    ],
    items: [
      { id: 'dagbok', icon: '▤', title: 'Dagboken', text: 'Märtas handstil: "Det jag hittade gömmer sig där vatten och sten möts." Sidan efter är utriven.' },
      { id: 'bokryggar', icon: '≈', title: 'Bokryggarna', text: 'Tre ryggar har ord i guldtryck. En fjärde bok har en vågsymbol instucken i läderbandet.' },
    ],
    puzzle: {
      kind: 'text',
      question: 'Ordna orden till en mening och skriv den.',
      answer: 'SANNING FINNS UNDER',
    },
    clue: 'VATTEN',
    hint: 'Läs orden från vänster till höger, så som en mening börjar.',
    after: [{ text: 'När meningen är rätt visas en dold anteckning: "Sök där vattnet möter stenen."' }],
  },
  {
    place: 'Salongen',
    image: 'img/scene-6.jpg',
    locate: 'Två dokument med datum',
    scene: [
      { speaker: 'Elias', text: 'Jag antar att Clara har berättat om Märta.' },
      { speaker: 'Spelaren', text: 'Varför saknas hennes namn?' },
      { speaker: 'Elias', text: 'Jag vet inte hela sanningen. Men udden har haft ekonomiska problem i flera år.' },
      { speaker: 'Spelaren', text: 'Vad har det med sjöboden att göra?' },
      { speaker: 'Elias', text: 'Där finns handlingar som kan avgöra vem som egentligen har rätt till marken.' },
      { text: 'På bordet ligger ett försäljningsavtal och ett äldre brev. Båda har datum.' },
    ],
    items: [
      { id: 'avtal', icon: '✎', title: 'Försäljningsavtalet', text: 'Daterat 1931. Udden ska säljas till ett bolag i Stockholm, om avtalet godkänns.' },
      { id: 'brev', icon: '✉', title: 'Det äldre brevet', text: 'Daterat 1924. Märta Lind skriver: "Jag lånar ut mina besparingar. Inga krav, inga namn."' },
    ],
    puzzle: {
      kind: 'choice',
      question: 'Vilket dokument är äldst?',
      options: ['Försäljningsavtal, 1931', 'Brev, 1924', 'Arbetsorder, 1952', 'Kvitto, 1968'],
      correct: 1,
    },
    clue: '1924',
    hint: 'Läs årtalen noga, ett i taget.',
    after: [{ speaker: 'Elias', text: 'Om du hittar dokumentet måste du lova att läsa det innan du dömer någon.' }],
  },
  {
    place: 'Matsalen',
    image: 'img/scene-7.jpg',
    locate: 'Ett kvitto och en arbetsorder',
    scene: [
      { speaker: 'Spelaren', text: 'Var var du klockan 21.17?' },
      { speaker: 'Viktor', text: 'Jag förberedde matsalen för frukost.' },
      { speaker: 'Spelaren', text: 'Hela kvällen?' },
      { speaker: 'Viktor', text: 'Nästan.' },
      { text: 'Ett kvitto visar 21.05. En arbetsorder står: "21.20: Flytta skrin från sjöboden."' },
    ],
    items: [
      { id: 'kvitto', icon: '▯', title: 'Kvittot', text: 'Matsalen. Tidsstämpel 21.05. Två kaffe och en kanelbulle.' },
      { id: 'order', icon: '▥', title: 'Arbetsordern', text: '21.20: Flytta skrin från sjöboden. Signerad V. Holm.' },
    ],
    puzzle: {
      kind: 'choice',
      question: 'Vilken händelse inträffade sist?',
      options: ['Restaurangkvittot, 21.05', 'Klockan stannade, 21.17', 'Skrinet flyttades, 21.20', 'Lappen hittades, 21.00'],
      correct: 2,
    },
    clue: 'SKRINET',
    hint: 'Titta på klockslagen, inte på den ordning du hittade lapparna i.',
    after: [{ speaker: 'Viktor', text: 'Jag flyttade det. Men jag öppnade det aldrig.' }],
  },
  {
    place: 'Spaentrén',
    image: 'img/scene-4.jpg',
    locate: 'En ritning av udden',
    scene: [
      { speaker: 'Clara', text: 'Området såg annorlunda ut förr.' },
      { speaker: 'Spelaren', text: 'Vad fanns här?' },
      { speaker: 'Clara', text: 'En gammal stentrappa som ledde ner mot vattnet.' },
      { text: 'Ritningen har tre markerade symboler: en stjärna, en växt och vatten. Pilar går mellan dem.' },
    ],
    items: [
      { id: 'ritning', icon: '⌘', title: 'Ritningen', text: 'Tre symboler med pilar emellan. Pilen från stjärnan pekar mot växten, och pilen från växten pekar mot vattnet.' },
    ],
    puzzle: {
      kind: 'sequence',
      question: 'Tryck på symbolerna i den ordning pilarna visar.',
      options: ['Vatten', 'Växt', 'Stjärna'],
      order: [2, 1, 0],
    },
    clue: 'SYMBOLORDNING',
    hint: 'Följ pilarna från den första symbolen.',
    after: [{ speaker: 'Clara', text: 'Det är inte en karta. Det är instruktioner för att öppna något.' }],
  },
  {
    place: 'Vinterträdgården',
    image: 'img/scene-8.jpg',
    locate: 'Astrids inspelning',
    scene: [
      { text: 'En gammal bandspelare står på bordet. Clara trycker på uppspelning.' },
      { speaker: 'Astrid, inspelning', text: 'Om någon finner detta har tiden äntligen kommit. Märta Lind var mer än en anställd.' },
      { speaker: 'Astrid, inspelning', text: 'Hon höll udden levande när ingen annan kunde. Men hennes namn försvann ur historien.' },
      { speaker: 'Clara', text: 'Hon visste.' },
      { speaker: 'Astrid, inspelning', text: 'Tre symboler skyddar sanningen. Följ dem i rätt ordning.' },
    ],
    puzzle: {
      kind: 'text',
      question: 'Skriv de tre symbolerna i rätt ordning, till exempel: ROS SOL MÅNE.',
      answer: 'STJÄRNA VÄXT VATTEN',
    },
    clue: 'SOLNEDGÅNGEN',
    hint: 'Samma ordning som på ritningen i Spaentrén.',
    after: [{ text: 'Ett träskrin öppnas. Inuti finns en lapp: "Nyckeln väntar där dagen tar slut."' }],
  },
  {
    place: 'Terrassen',
    image: 'img/scene-9.jpg',
    locate: 'Solnedgången över sjön',
    scene: [
      { speaker: 'Viktor', text: 'Jag borde ha berättat tidigare.' },
      { speaker: 'Clara', text: 'Berättat vad?' },
      { speaker: 'Viktor', text: 'Astrid lämnade instruktioner till mig. Jag skulle flytta skrinet när tiden var inne.' },
      { speaker: 'Spelaren', text: 'Varför?' },
      { speaker: 'Viktor', text: 'För att någon skulle hitta sanningen.' },
      { text: 'En gammal kompass ligger på bordet. Solen har börjat gå ner över sjön.' },
    ],
    puzzle: {
      kind: 'choice',
      question: 'I vilket väderstreck går solen normalt ner?',
      options: ['Norr', 'Söder', 'Öster', 'Väster'],
      correct: 3,
    },
    clue: 'VÄSTER',
    hint: 'Solen går ner där den inte går upp.',
    after: [{ speaker: 'Viktor', text: 'Sjöbodens dörr ligger längst ut på bryggan, i västra änden.' }],
  },
  {
    place: 'Sjöbodens dörr',
    image: 'img/scene-5.jpg',
    locate: 'Ett skrin med tre symbolfält',
    scene: [
      { text: 'En gammal dörr står framför dig. Symbolerna från huset finns på ett mekaniskt lås.' },
      { speaker: 'Elias', text: 'Så det var hit alla spår ledde.' },
      { speaker: 'Clara', text: 'Inte bara hit. Till sanningen.' },
      { speaker: 'Viktor', text: 'Astrid sa att någon skulle komma en dag.' },
    ],
    puzzle: {
      kind: 'choice',
      question: 'Vilken symbolordning öppnar det mekaniska låset?',
      options: ['Vatten, växt, stjärna', 'Stjärna, växt, vatten', 'Växt, stjärna, vatten', 'Stjärna, vatten, växt'],
      correct: 1,
    },
    clue: 'ARKIVET',
    hint: 'Använd symbolordningen från Spaentrén och Vinterträdgården.',
    after: [{ text: 'Låset klickar. Dörren går att öppna med koden du har samlat.' }],
  },
];

export const SUSPECTS: Suspect[] = [
  {
    name: 'Elias Berg',
    role: 'Hotellchef',
    unlockAfter: 2,
    suspicion: 'Han vill inte prata om udden och verkar ha något att dölja.',
    truth: 'Udden riskerar att säljas. Han har inte tagit nyckeln, men undanhåller information om sjöboden.',
  },
  {
    name: 'Clara Lind',
    role: 'Historiker',
    unlockAfter: 4,
    suspicion: 'Hon kände till Märta Lind innan hon kom hit, och hon har rört vid lådorna i biblioteket.',
    truth: 'Hon är släkt med Märta Lind och vill återupprätta familjens historia. Hon har inte stulit nyckeln.',
  },
  {
    name: 'Viktor Holm',
    role: 'Bryggvakt',
    unlockAfter: 6,
    suspicion: 'Han har tillgång till bryggan och var i biblioteket samma kväll.',
    truth: 'Han flyttade ett skrin på Astrids instruktioner utan att veta vad det innehöll. Nyckeln följde med.',
  },
];
