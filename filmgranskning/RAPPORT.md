# Filmgranskningen – slutrapport (december 2026)

Alla övningsfilmer i Övningsfabriken är granskade mot sina instruktioner. Ändringarna ligger på grenen `filmgranskning` och är **inte publicerade** i den skarpa appen.

## Siffror

| | Antal |
|---|---|
| Övningar totalt | 1 552 |
| Övningar med film | 674 |
| Filmer granskade (hela filmen, inga stickprov) | 674 |
| Ritade animationer granskade (övningar utan film) | 25 |
| Filmer som var rätt (OK) | 611 |
| **Filmer ersatta** | **57** |
| Animationer ersatta med handritade | 5 |
| Mallanimationer borttagna (instruktion saknar upplägg) | 17 |
| **Filmer som saknas eller är trasiga** | **0** |
| Övningar som saknar film helt (inget fel, se listan) | 853 |
| **BESLUT** – Sam avgör | **23** (6 filmer + 17 animationer) |

## Så granskades varje film

- Hela filmen spelades av: textrutorna lästes ut över hela förloppet (OCR, 3 bilder/s) och 8 bilder från start till slut lades i ett kontaktark.
- Allt jämfördes med instruktionen: upplägg, yta och utrustning, förlopp, regler och syfte.
- Filmer som återanvänds mellan övningar letades upp med bildavtryck. Tre par visar samma förlopp med avsikt eftersom övningstexten är densamma: svb45133 = svb140451, svb68193 = svb124187 och svb22907 = svb69603.

## De 57 ersatta filmerna

| Grupp | Antal | Fel | Åtgärd |
|---|---|---|---|
| Zonlinjer saknades | 28 | Den publicerade filmen gjordes från en äldre ritning utan zon-, mitt- eller korridorlinjerna som övningen bygger på. | Renderade om från nuvarande ritning. Kontrollerat att linjerna syns i alla 28. |
| Fel namn eller text i filmen | 15 | Klubbnamn i rubriken (t.ex. Everton, Ajax, Dortmund), ”SvFF D –” i rubriken eller ett verkligt personnamn i en textruta. | Neutral rubrik enligt övningens namn och en textruta med instruktionens egen ordalydelse. |
| Ny koreografi | 13 | b08, b09, b10, b11, b13, b19, e04, g05, g07, i02, i07, w24 och fu2. Filmen visade inte regeln eller upplägget och stod ofta still i slutet. | Nya filmer i `verktyg/film/render_filmgranskning.py`, steg för steg efter instruktionen (se nedan). |
| Fel antal spelare | 1 | b24 sa 8 mot 8 men visade 6 mot 6. | Renderade om med 8 mot 8. |

De nya koreografierna visar det som saknades:

- **b08:** den som vinner bollen blir anfallare.
- **b09:** försvararna anfaller målet efter bollvinst, och de andra vinner tillbaka bollen.
- **b10:** bara mål direkt på inlägg. Efter bollvinst spelar försvararna till en stödspelare och anfaller.
- **b11:** omstart hos målvakten efter mål.
- **b13:** det andra anfallet avslutas, och därefter anfaller det tredje paret.
- **b19:** tränaren spelar in, tre passningar räknas, pressande laget vinner bollen och avslutar.
- **e04:** fyra mål och tränarens signal. Efter bollvinst anfaller laget ett valfritt mål.
- **g05:** först till mål vinner, och den lediga försvararen byts in.
- **g07:** fyra småmål, rotation vid mål, och laget driver in bollen i stället för att sparka in.
- **i02:** valfritt antal anfallare. Försvararnas poäng i mittkorridoren.
- **i07:** avslut, bollförlust och direkt återerövring.
- **w24:** försvararen står i anfallarens rygg på målsidan. Anfallaren vänder och avslutar. Försvararen spelar tillbaka till passaren för en poäng.
- **fu2:** tränaren är mottagare och mållinjen syns. +1 för att driva över linjen, +1 för bollvinst och +2 för en passning direkt till tränaren.

**Regler för ersättningarna:**

- Ingen instruktion har ändrats för att passa en film.
- Alla nya filmer har **nya filnamn**. Ingen gammal eller delad fil är överskriven, och de gamla filerna ligger kvar i lagringen för återställning. Granskningsloggen visar gammal och ny fil för varje övning.
- Samma stil och vattenstämpel som tidigare.

**Verifiering av varje ny film:**

- Hela filmen granskad: textrutor och 8 bilder.
- Inga klubb- eller personnamn.
- Filmen står inte still i slutet (högst 1,2 s).
- Kortet visar den nya filmen och affischen. Det kontrolleras på mobil och dator av det nya testet `tester/fall/31_filmgranskning.js`.

## BESLUT – Sam avgör (se BESLUT.md)

- **e03, 4 mot 2 genom mittkorridoren:** det framgår inte vilka spelare som står i den andra rutan.
- **svb35731, svb34243, svb164617, svb122212, svb1992:** instruktionen saknar upplägg och regler, så filmen kan inte kontrolleras mot texten. Filmerna står dessutom still efter 6–8 s.
- **17 SvFF-övningar med mallanimation** (bland annat svb38380–svb38980, svb23407–svb23480, svb4417): instruktionen har bara rubrik eller fokusord. Mallanimationen är borttagen, och kortet visar ”Textinstruktion · Ingen animation ännu” tills upplägget är skrivet.

## Små noteringar (godkända, ingen regelavvikelse)

- pl16: textrutan säger ”ytan han lämnade”. ”Ytan försvararen lämnade” vore könsneutralt.
- svb140083: strike visas inte (spärr och tre nere visas).
- svb140359: tappad boll visas bara som text.

## Tester

`node tester/kor.js`: 639 godkända och 4 underkända. Alla fyra underkända finns i `26_den_har_veckan` (veckoplaneringen) och fallerar likadant utan filmgranskningens ändringar. Testet beror på veckodagen (körningen gjordes en söndag) och har inget med filmerna att göra. Det nya testet `31_filmgranskning` är godkänt på mobil och dator.

## Filer

- `granskningslogg.csv` och `granskningslogg.json`: en rad per övning med ID, namn, nuvarande film, status, fel, åtgärd, verifiering och ny film. Loggen kan återupptas.
- `SAKNADE-OCH-TRASIGA.md`: trasiga och saknade filmer (0) samt de 853 övningarna utan film.
- `BESLUT.md`: alla 23 beslutspunkter med vad som är oklart.

## Inför publicering

När Sam ger klartecken och grenen publiceras laddar Utvecklarfliken upp de nya filerna (57 mp4 och 57 jpg i `app/assets/`) till den låsta lagringen enligt `skydd-lista.json`. Ingen databasändring behövs.
