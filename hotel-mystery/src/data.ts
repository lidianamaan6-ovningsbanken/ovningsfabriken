// Innehållet för "Den försvunna nyckeln" på fiktiva Herrgård Lindely.
// Allt är fiktivt. Bilderna är AI-illustrationer av ett påhittat hotell.

export type Puzzle =
  | { kind: 'choice'; question: string; options: string[]; correct: number }
  | { kind: 'text'; question: string; answer: string };

export interface Station {
  place: string;
  symbol: string;
  locate: string;
  story: string;
  puzzle: Puzzle;
  clue: string;
  /** Siffra som ingår i kistans kod, om stationen ger en. */
  codeDigit?: string;
  hint: string;
}

export const TITLE = 'Den försvunna nyckeln';
export const HOTEL = 'Herrgård Lindely';
export const INTRO =
  'En gammal nyckel har försvunnit från herrgårdens hemliga arkiv. För att hitta den måste du följa tio spår genom huset och trädgården. Varje svar tar dig närmare sanningen.';
export const REWARD =
  'Du har öppnat herrgårdens kista och blivit mästerdetektiv. Visa diplomet för ditt sällskap!';

export const STATIONS: Station[] = [
  {
    place: 'Receptionen',
    symbol: '✦',
    locate: 'Leta efter en dörr med ett djurhuvud i mässing.',
    story:
      'En okänd avsändare har lämnat ett brev i receptionen. Sigillet föreställer ett djur som sägs vakta herrgårdens hemlighet. Följ dess spår.',
    puzzle: {
      kind: 'choice',
      question: 'Vilket djur ser du på sigillets bildledtråd?',
      options: ['Häst', 'Lejon', 'Uggla', 'Räv'],
      correct: 1,
    },
    clue: 'SIGILLET',
    hint: 'Titta på manen och nosen.',
  },
  {
    place: 'Den gamla trappan',
    symbol: '◇',
    locate: 'Hitta en gammal klocka.',
    story:
      'Du finner klockan. I brevets marginal står det: IX. Det är den första siffran i kistans kod.',
    puzzle: {
      kind: 'choice',
      question: 'Vilken siffra betyder IX?',
      options: ['4', '6', '9', '11'],
      correct: 2,
    },
    clue: '9',
    codeDigit: '9',
    hint: 'X är tio. I före X betyder minus ett.',
  },
  {
    place: 'Porträttgalleriet',
    symbol: '♔',
    locate: 'Hitta porträttet där en person håller en nyckel.',
    story:
      'I galleriet håller en avbildad person något som antyder vad som är gömt. Undersök vad personen håller i.',
    puzzle: {
      kind: 'choice',
      question: 'Vilket föremål håller personen i porträttet?',
      options: ['Ett brev', 'En nyckel', 'En klocka', 'En blomma'],
      correct: 1,
    },
    clue: 'NYCKEL',
    hint: 'Titta på händerna på porträttet.',
  },
  {
    place: 'Biblioteket',
    symbol: '▤',
    locate: 'Leta efter ett brev eller ett skrivbord.',
    story:
      'Brevet säger: Hemligheten är delad i två lika delar. Fyra sigill har lämnats, men bara hälften är äkta.',
    puzzle: {
      kind: 'choice',
      question: 'Hur många äkta sigill återstår?',
      options: ['1', '2', '3', '4'],
      correct: 1,
    },
    clue: '2',
    codeDigit: '2',
    hint: 'Dela fyra i två lika grupper.',
  },
  {
    place: 'Salongen',
    symbol: '☕',
    locate: 'Hitta platsen där gäster sitter och samtalar.',
    story:
      'Ett meddelande består av fem bokstäver som ligger utspridda på bordet: L, Å, S, E och T. Läs dem tillsammans för att finna nästa spår.',
    puzzle: {
      kind: 'text',
      question: 'Vilket ord bildar bokstäverna? Skriv det.',
      answer: 'LÅSET',
    },
    clue: 'LÅSET',
    hint: 'Ordet handlar om något som hör till en dörr.',
  },
  {
    place: 'Restaurangen',
    symbol: '✧',
    locate: 'Leta upp restaurangens välkomstområde.',
    story:
      'Vid restaurangen finns en gåta från herrgårdens kock. Tre rätter ska serveras i en viss ordning.',
    puzzle: {
      kind: 'choice',
      question: 'Vilken rätt serveras först i en trerättersmeny?',
      options: ['Förrätt', 'Huvudrätt', 'Dessert', 'Frukost'],
      correct: 0,
    },
    clue: 'MENYN',
    hint: 'Det som inleder måltiden.',
  },
  {
    place: 'Spaentrén',
    symbol: '≈',
    locate: 'Hitta mosaiken nära spaentrén, utan att gå in i våtzoner.',
    story:
      'Det blå mosaikmotivet gömmer en räknegåta. Åtta droppar är ritade i berättelsen. En har försvunnit.',
    puzzle: {
      kind: 'choice',
      question: 'Hur många droppar återstår?',
      options: ['5', '6', '7', '8'],
      correct: 2,
    },
    clue: '7',
    codeDigit: '7',
    hint: 'Åtta minus ett.',
  },
  {
    place: 'Vinterträdgården',
    symbol: '❋',
    locate: 'Hitta en plats med växter eller en trädgård.',
    story:
      'I trädgården finns ett ord som saknar sina bokstäver: V _ X T. Det är något som växer.',
    puzzle: {
      kind: 'text',
      question: 'Fyll i hela ordet.',
      answer: 'VÄXT',
    },
    clue: 'VÄXT',
    hint: 'Bokstaven som fattas är Ä.',
  },
  {
    place: 'Terrassen',
    symbol: '☾',
    locate: 'Leta efter det föreslagna tidsmotivet vid terrassen.',
    story:
      'Det sista brevet beskriver ett år med vår, sommar, höst och vinter. Varje årstid bär en del av hemligheten.',
    puzzle: {
      kind: 'choice',
      question: 'Hur många årstider nämns i brevet?',
      options: ['2', '3', '4', '5'],
      correct: 2,
    },
    clue: '4',
    codeDigit: '4',
    hint: 'Räkna vår, sommar, höst och vinter.',
  },
  {
    place: 'Den hemliga dörren',
    symbol: '⚿',
    locate: 'Följ det sista spåret till den godkända finalstationen.',
    story:
      'Du har följt nio spår. Brevet, nyckeln och siffrorna visar vägen till kistan. Den sista dörren är låst.',
    puzzle: {
      kind: 'choice',
      question: 'Vad behöver du för att öppna kistans kodlås?',
      options: ['Alla färger', 'De siffror du samlat', 'Alla platsnamn', 'Alla väderstreck'],
      correct: 1,
    },
    clue: 'KISTAN',
    hint: 'Titta i din ledtrådsbok.',
  },
];

/** Kistans kod: de siffror som stationerna ger, i stationsordning. */
export const CODE = STATIONS.filter((s) => s.codeDigit).map((s) => s.codeDigit).join('');

/** Jämför text utan skiftlägen, mellanslag och accenter. */
export const norm = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '').toUpperCase();
