// Innehållet för "Den försvunna nyckeln" på fiktiva Herrgård Lindely.
// Allt är fiktivt. Bilderna är AI-illustrationer av ett påhittat hotell.

export type Puzzle =
  | { kind: 'choice'; question: string; options: string[]; correct: number }
  | { kind: 'text'; question: string; answer: string };

export interface Station {
  place: string;
  image: string;
  locate: string;
  story: string;
  puzzle: Puzzle;
  /** Det som hamnar i ledtrådsboken när stationen är löst. */
  clue: string;
  /** Siffra som ingår i kistans kod, om stationen ger en. */
  codeDigit?: string;
  hint: string;
}

export const TITLE = 'Den försvunna nyckeln';
export const HOTEL = 'Herrgård Lindely';
export const INTRO =
  'En gammal nyckel har försvunnit från herrgårdens hemliga arkiv. Den som hittar den vinner kistans innehåll. Följ tio spår genom huset och trädgården, och var uppmärksam: det finns fler villospår än du tror.';
export const REWARD =
  'Du har öppnat herrgårdens kista och blivit mästerdetektiv. Visa diplomet för ditt sällskap!';

export const STATIONS: Station[] = [
  {
    place: 'Receptionen',
    image: 'img/scene-0.jpg',
    locate: 'Ett brev med ett lejon i vaxet',
    story:
      'Värden har lämnat ett brev vid receptionen. Vaxet bär ett lejonhuvud, men texten är kodad: M F K P O. Varje bokstav har flyttats ett steg framåt i alfabetet.',
    puzzle: {
      kind: 'text',
      question: 'Flytta varje bokstav ett steg bakåt. Vad står det?',
      answer: 'LEJON',
    },
    clue: 'LEJON',
    hint: 'M blir L. Gör likadant med resten.',
  },
  {
    place: 'Den gamla trappan',
    image: 'img/scene-1.jpg',
    locate: 'En klocka som står stilla',
    story:
      'Klockan på trappavsatsen har stannat. I brevets marginal står en räkneuppgift skriven i romerska siffror: IX minus IV plus III. Svaret är kistans första siffra.',
    puzzle: {
      kind: 'choice',
      question: 'Vad är IX − IV + III?',
      options: ['6', '7', '8', '9'],
      correct: 2,
    },
    clue: 'ÅTTA',
    codeDigit: '8',
    hint: 'IX är 9 och IV är 4. Räkna i ordning.',
  },
  {
    place: 'Porträttgalleriet',
    image: 'img/scene-2.jpg',
    locate: 'Damen i den gröna klänningen',
    story:
      'Damen på porträttet håller något upp mot ljuset. Galleriets gäster brukar missa det, eftersom det är lätt att titta på ansiktet i stället.',
    puzzle: {
      kind: 'choice',
      question: 'Vad håller damen upp, och vilken färg har hennes klänning?',
      options: ['Nyckel och grön', 'Brev och röd', 'Nyckel och svart', 'Blomma och vit'],
      correct: 0,
    },
    clue: 'NYCKEL',
    hint: 'Börja med klänningen och följ sedan armen.',
  },
  {
    place: 'Biblioteket',
    image: 'img/scene-3.jpg',
    locate: 'Ett förseglat brev på skrivbordet',
    story:
      'Brevet är förseglat med fleur-de-lis-sigill. Texten säger: hemligheten är delad i två lika delar. Fyra sigill har lämnats, men bara hälften är äkta.',
    puzzle: {
      kind: 'choice',
      question: 'Hur många äkta sigill återstår?',
      options: ['1', '2', '3', '4'],
      correct: 1,
    },
    clue: 'TVÅ',
    codeDigit: '2',
    hint: 'Dela fyra i två lika grupper.',
  },
  {
    place: 'Salongen',
    image: 'img/scene-6.jpg',
    locate: 'Ett bord med små bokstavsbrickor',
    story:
      'På salongsbordet ligger fem bokstavsbrickor: T, E, S, Å och L. Någon har lagt dem i oordning, och brickorna måste läsas i rätt ordning för att ge ett ord.',
    puzzle: {
      kind: 'text',
      question: 'Lägg bokstäverna i rätt ordning. Vilket ord bildar de?',
      answer: 'LÅSET',
    },
    clue: 'LÅSET',
    hint: 'Ordet handlar om något som hör till en dörr.',
  },
  {
    place: 'Restaurangen',
    image: 'img/scene-7.jpg',
    locate: 'Dukade tallrikar för tre rätter',
    story:
      'Kocken har dukat för en trerättersmeny. Gästen som ska hitta nästa spår måste veta vilken rätt som alltid kommer först.',
    puzzle: {
      kind: 'choice',
      question: 'Vilken rätt serveras först i en trerättersmeny?',
      options: ['Förrätt', 'Huvudrätt', 'Dessert', 'Mellanmål'],
      correct: 0,
    },
    clue: 'FÖRRÄTT',
    hint: 'Det som kommer före huvudrätten.',
  },
  {
    place: 'Spaentrén',
    image: 'img/scene-4.jpg',
    locate: 'Fontänen med blå mosaik',
    story:
      'Mosaiken runt fontänen har åtta blå droppar i berättelsen. En av dem har försvunnit i vattnet. Räkna det som finns kvar.',
    puzzle: {
      kind: 'choice',
      question: 'Hur många droppar återstår?',
      options: ['5', '6', '7', '8'],
      correct: 2,
    },
    clue: 'SJU',
    codeDigit: '7',
    hint: 'Åtta minus en.',
  },
  {
    place: 'Vinterträdgården',
    image: 'img/scene-8.jpg',
    locate: 'En skylt bland växterna',
    story:
      'Bland växterna hänger en skylt där bokstäver saknas: V _ X T. Ordet beskriver något som växer ur jorden.',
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
    image: 'img/scene-9.jpg',
    locate: 'Solnedgången över sjön',
    story:
      'Brevet som hittades på terrassen nämner ett år med vår, sommar, höst och vinter. Varje årstid bär en del av hemligheten.',
    puzzle: {
      kind: 'choice',
      question: 'Hur många årstider nämns i brevet?',
      options: ['2', '3', '4', '5'],
      correct: 2,
    },
    clue: 'FYRA',
    codeDigit: '4',
    hint: 'Räkna vår, sommar, höst och vinter.',
  },
  {
    place: 'Den hemliga dörren',
    image: 'img/scene-5.jpg',
    locate: 'Kistan med kodlåset',
    story:
      'Alla spår har lett hit. Kistans lås visar fyra siffror, men de är ett villospår. Den riktiga koden måste du bygga själv av de siffror du samlat.',
    puzzle: {
      kind: 'choice',
      question: 'Vad ska du använda för att öppna kistan?',
      options: [
        'Siffrorna från stationerna med kodsymbol',
        'Siffrorna som syns på kistans lås',
        'Alla platsnamn i huset',
        'Väderstrecken på kartan',
      ],
      correct: 0,
    },
    clue: 'KISTAN',
    hint: 'Titta i din ledtrådsbok.',
  },
];

/** Kistans kod: de siffror som stationerna ger, i stationsordning. */
export const CODE = STATIONS.filter((s) => s.codeDigit)
  .map((s) => s.codeDigit)
  .join('');

/** Jämför text utan skiftlägen, mellanslag och accenter. */
export const norm = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '').toUpperCase();
