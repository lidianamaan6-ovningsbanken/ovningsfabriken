/* ===== Egna övningar med film, fjärde partiet =====
 * ny28–ny33: sex övningar i Övningsfabrikens egen stil. Namn och texter följer filmerna.
 * Taxonomifälten (ålder, nivå, antal spelare) är uppskattningar. */
const NYA_ORIG4 = [
  {
    id: 'ny28', name: 'Spela genom sex zoner', phase: 'Anfall', stage: 'Speluppbyggnad', cat: 'spel', type: 'Positionsspel',
    ages: '12+', level: 'B', min: 12, max: 18, minutes: 20,
    orig: 'Sex zoner på längden. Laget med bollen ska ta sig genom alla zoner.',
    org: 'Spela mellan linjerna. När orange 8 kliver ut öppnas vägen till 9:an.',
    rules: 'Varje zon som passeras med bollen ger ett poäng. Sex zoner i följd ger extra poäng.',
    points: ['Spela mellan linjerna', 'Öppna vägen genom att kliva ut'],
  },
  {
    id: 'ny29', name: 'Zonförsvar – press, täck, balans', phase: 'Försvar', stage: 'Förhindra speluppbyggnad', cat: 'def', type: 'Zonförsvar',
    ages: '13+', level: 'B', min: 10, max: 16, minutes: 20,
    orig: 'Zonförsvar med två lag. Försvarslaget pressar bollhållaren och täcker zonerna bakom.',
    org: 'Bollen byter sida. Hela laget skjuter över.',
    rules: 'Bollvinst ger ett poäng. Anfallslaget får ett poäng om bollen byter sida utan att försvaret vinner den.',
    points: ['Press på bollhållaren', 'Täck zonen bakom', 'Hela laget skjuter över'],
  },
  {
    id: 'ny30', name: 'Inläggsspel 5 mot 5 plus 2', phase: 'Anfall', stage: 'Komma till avslut och göra mål', cat: 'fin', type: 'Inläggsspel',
    ages: '12+', level: 'B', min: 12, max: 14, minutes: 20,
    orig: 'Fem mot fem med två jokrar på kanterna. Kantzoner och ett straffområde.',
    org: 'Mål räknas bara efter inlägg från kanten.',
    rules: 'Mål efter inlägg från kanten ger två poäng. Mål efter annat avslut ger ett poäng.',
    points: ['Inlägg från kanten', 'Jokrarna är alltid öppna'],
  },
  {
    id: 'ny31', name: 'Uppspel 4 mot 3 till anfall 3 mot 2', phase: 'Anfall', stage: 'Speluppbyggnad', cat: 'spel', type: 'Uppspel',
    ages: '12+', level: 'B', min: 7, max: 9, minutes: 15,
    orig: 'Fyra mot tre i en halva, sedan tre mot två mot målet när laget kommer över mittlinjen.',
    org: 'Uppspel till anfall. Gå framåt när bollen är över mittlinjen.',
    rules: 'Mål i anfallsdelen ger ett poäng. Bollvinst i uppspelet ger extra poäng.',
    points: ['Spela upp när ni har övertag', 'Gå framåt när bollen passerar mittlinjen'],
  },
  {
    id: 'ny32', name: 'Rondo 6 mot 2 till kontring 4 mot 3', phase: 'Omställning', stage: 'Kontring', cat: 'pass', type: 'Rondo',
    ages: '12+', level: 'B', min: 8, max: 10, minutes: 15,
    orig: 'Rondo sex mot två i en ruta. Efter bollvinst går laget i kontring fyra mot tre mot mål.',
    org: 'Bollvinst – kontra. Mittfältarna och kantspelarna anfaller direkt.',
    rules: 'Fem passningar i rondot ger ett poäng. Bollvinst och kontring ger två poäng.',
    points: ['Kontra direkt efter bollvinst', 'Kantspelarna går in i rätt läge'],
  },
  {
    id: 'ny33', name: 'Uppspel 7 mot 6', phase: 'Anfall', stage: 'Speluppbyggnad', cat: 'spel', type: 'Uppspel',
    ages: '13+', level: 'B', min: 13, max: 13, minutes: 20,
    orig: 'Sju mot sex på en plan med två småmål. Laget med bollen spelar upp mot det motsatta målet.',
    org: 'Byt sida – fri spelare. Avsluta i ett av småmålen.',
    rules: 'Mål i ett av småmålen ger ett poäng. Byte av sida ger extra poäng om en fri spelare hittas.',
    points: ['Byt sida för att hitta fri spelare', 'Avsluta i småmålen'],
  },
];
NYA_ORIG4.forEach(e => { if (!BANK.some(b => b.id === e.id)) BANK.push(e); });
