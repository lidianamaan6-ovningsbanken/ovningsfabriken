/* ===== Egna övningar med film, tredje partiet =====
 * ny21–ny27: sju övningar i Övningsfabrikens egen stil. Namn, upplägg och coachpunkter
 * följer texterna i filmerna. Taxonomifälten (ålder, nivå, antal spelare) är uppskattningar. */
const NYA_ORIG3 = [
  {
    id: 'ny21', name: 'Presspel 5 mot 5 mot 5', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', cat: 'press', type: 'Presspel',
    ages: '12+', level: 'B', min: 10, max: 16, minutes: 20,
    orig: 'Tre lag om fem spelare på en yta med två mål. Ett lag har bollen, de andra två pressar.',
    org: 'Byt zon! Orange spelar över till vitt, blått flyttar med.',
    rules: 'Lagen byter zon när bollen går över mittlinjen. Bollvinst ger ett poäng.',
    points: ['Pressa samlat', 'Byt zon med bollen'],
  },
  {
    id: 'ny22', name: 'Positionsspel och omställning', phase: 'Omställning', stage: 'Omställning till försvar', cat: 'spel', type: 'Positionsspel',
    ages: '12+', level: 'B', min: 10, max: 16, minutes: 20,
    orig: 'Positionsspel med omställning efter bollförlust. Målzon vid kortsidan.',
    org: 'Spela in till 10:an. Då startar anfallet mot mål.',
    rules: 'Efter bollförlust ställer laget om till försvar direkt. Mål ger ett poäng.',
    points: ['Ställ om direkt', 'Stäng passningsvägen'],
  },
  {
    id: 'ny23', name: 'Positionsspel 8 mot 8 plus 2', phase: 'Anfall', stage: 'Speluppbyggnad', cat: 'spel', type: 'Positionsspel',
    ages: '13+', level: 'B', min: 16, max: 20, minutes: 25,
    orig: 'Åtta mot åtta med två jokrar. Tre zoner på bredden, avslut i småmålen.',
    org: 'Hitta anfallarna. Orange avslutar i ett av småmålen.',
    rules: 'Jokrarna spelar för laget med bollen. Mål i småmål ger ett poäng.',
    points: ['Hitta anfallaren i rätt zon', 'Jokrarna är alltid öppna'],
  },
  {
    id: 'ny24', name: 'Bollinnehav 8 mot 8 plus 3', phase: 'Anfall', stage: 'Speluppbyggnad', cat: 'poss', type: 'Bollinnehav',
    ages: '12+', level: 'B', min: 16, max: 20, minutes: 20,
    orig: 'Åtta mot åtta med tre jokrar i mitten. Två fyrkanter med ytor på sidorna.',
    org: 'Spela via mitten. Jokrarna hjälper till att byta ruta.',
    rules: 'Fem passningar i rad ger ett poäng. Jokrarna spelar alltid för laget med bollen.',
    points: ['Spela via jokrarna', 'Byt ruta när du är pressad'],
  },
  {
    id: 'ny25', name: 'Smålagsspel efter spelsystem', phase: 'Anfall', stage: '', cat: 'spel', type: 'Smålagsspel',
    ages: '12+', level: 'B', min: 12, max: 18, minutes: 25,
    orig: 'Smålagsspel uppdelat efter spelsystem, med en kantzon vid varje sida och ett kantlinjespel.',
    org: 'Kantzon 3 mot 2. Ta bollen framåt och hitta anfallarna.',
    rules: 'Ett poäng för varje avslut från kantzonen. Ytterligare poäng för att hitta den fria anfallaren.',
    points: ['Ta bollen framåt', 'Hitta anfallarna i kanten'],
  },
  {
    id: 'ny26', name: 'Progressionsspel 7 mot 7 plus 3', phase: 'Anfall', stage: 'Speluppbyggnad', cat: 'spel', type: 'Progressionsspel',
    ages: '12+', level: 'B', min: 14, max: 20, minutes: 25,
    orig: 'Sju mot sju med tre jokrar i en åttakantig yta. Två småmål i varje ände.',
    org: 'Bygg upp från jokern bak. Använd jokern i mitten för att ta er framåt.',
    rules: 'Avslut i slutzonen ger ett poäng. Jokrarna spelar för laget med bollen.',
    points: ['Bygg upp från jokern bak', 'Gå in i slutzonen i rätt läge'],
  },
  {
    id: 'ny27', name: 'Bollinnehav och omställning', phase: 'Anfall', stage: 'Speluppbyggnad', cat: 'poss', type: 'Bollinnehav',
    ages: '12+', level: 'B', min: 10, max: 16, minutes: 20,
    orig: 'Bollinnehav med omställning. Anfallare på ena sidan, tre pressande i zonen.',
    org: 'Spela ut till anfallarna. Orange anfaller 2 mot 2 uppåt.',
    rules: 'Laget som tappar bollen ställer om direkt. Bollvinst ger ett poäng.',
    points: ['Spela ut till anfallarna', 'Ställ om direkt efter bollförlust'],
  },
];
NYA_ORIG3.forEach(e => { if (!BANK.some(b => b.id === e.id)) BANK.push(e); });
