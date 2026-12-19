# Game Design Document – Den försvunna nyckeln

Version 1.0 · Hotel Mystery · Fiktiva Herrgård Lindely

Det här dokumentet beskriver spelet så som det är byggt i koden. Där något fortfarande är ett beslut står det under "Öppna beslut".

## 1. Sammanfattning

Ett mobilanpassat mysteriespel för hotellgäster. Gästen blir utredare och ska ta reda på vem som tog arkivnyckeln och varför. Spelet tar 35–45 minuter. Gästen startar spelet med en QR-kod och behöver varken konto eller app.

Huvudfråga: **Vem tog arkivnyckeln, och varför?**

## 2. Målgrupp och miljö

- **Målgrupp:** familjer och vänner, och par. Målgruppen väljs av hotellet.
- **Spelmiljö:** mobilens webbläsare. Spelet fungerar även på dator.
- **Antal spelare:** 1–6 per lag.
- **Språk:** svenska.

## 3. Spelflöde

1. **Start.** Gästen skannar QR-koden eller öppnar spelets adress. Startsidan visar titel, intro och knappen Starta mysteriet.
2. **Introduktion.** Introduktionen visas som text med stillbild: regn, receptionen och den tomma asken.
3. **Lag.** Gästen anger ett namn för laget.
4. **Karta.** Tio stationer visas. Den första är öppen, de övriga låses upp i ordning. Kartan visar också ledtrådsboken och de misstänkta.
5. **Station.** Gästen läser scenen, undersöker föremålen och löser gåtan.
6. **Arkivdörren.** När alla tio stationer är lösta öppnas den sista låsta dörren med koden.
7. **Avslöjande och diplom.** Avslöjandet visas som text, följt av diplom och poäng.

## 4. Stationer

Varje station har en scen, ett eller flera föremål som måste undersökas, en gåta, en ledtråd och en ledtråd i boken.

| # | Plats | Föremål | Gåtans typ | Ledtråd i boken |
|---|---|---|---|---|
| 1 | Receptionen | Sammetsasken, märkningen | Flervalsfråga | STJÄRNA |
| 2 | Den gamla trappan | – | Textsvar (HH.MM) | 21.17 |
| 3 | Porträttgalleriet | Fotografiet, den tomma ramen | Flervalsfråga | VÄXT |
| 4 | Biblioteket | Dagboken, bokryggarna | Textsvar (mening) | VATTEN |
| 5 | Salongen | Avtalet 1931, brevet 1924 | Flervalsfråga | 1924 |
| 6 | Restaurangen | Kvittot, arbetsordern | Flervalsfråga | SKRINET |
| 7 | Spaentrén | Ritningen | Sekvens (tryck i ordning) | SYMBOLORDNING |
| 8 | Vinterträdgården | Astrids inspelning | Textsvar (tre symboler) | SOLNEDGÅNGEN |
| 9 | Terrassen | – | Flervalsfråga | VÄSTER |
| 10 | Den hemliga dörren | – | Flervalsfråga (symbolordning) | ARKIVET |

Varje gåta har en ledtråd som kan visas. Visad ledtråd ger ingen poäng.

## 5. Finalen

Arkivdörren har en kod på fyra siffror, **2117**. Koden bygger på klockslaget 21.17 från station 2. Felaktig kod ger en tydlig men icke straffande markering.

Avslöjandet visar Märta Lind och avtalet från 1924, och Astrids avslutande ord.

## 6. Karaktärer

| Namn | Roll | Låses upp efter | Misstanke | Sanning (visas ett spår senare) |
|---|---|---|---|---|
| Elias Berg | Herrgårdens värd | 2 lösta spår | Vill inte prata om arkivet | Herrgården riskerar att säljas. Han har inte tagit nyckeln, men undanhåller information. |
| Clara Lind | Historiker | 4 lösta spår | Kände till Märta Lind, rörde lådorna | Släkt med Märta Lind. Har inte stulit nyckeln. |
| Viktor Holm | Vaktmästare | 6 lösta spår | Hade tillgång till servicegångarna | Flyttade skrinet på Astrids instruktioner utan att veta vad det innehöll. Nyckeln följde med. |

## 7. Poäng och belöning

- Ett poäng per station som löses på första försöket utan ledtråd. Högst 10 poäng.
- Diplomet visar poäng, stjärnor (1–5) och en rubrik som beror på resultatet.
- Framsteg sparas i webbläsarens lokala lagring. Gästen kan börja om via knappen Börja om.

## 8. Tekniska krav

- React, TypeScript, Vite, Tailwind och Zustand. Ingen server eller databas.
- Statisk publicering. Bygget körs med `npm run build` och ligger i `dist/`.
- QR-koder: startkod utan hash, stationskod `#station-N`, utskriftssida `#skyltar`.
- Ljud och uppläsning via webbläsarens inbyggda funktioner. Spelet fungerar utan ljud.
- Bilder ligger i `public/img/`. Alla bilder är AI-illustrationer av ett fiktivt hotell.

## 9. Kända begränsningar

- **Kodlåset syns i källkoden.** Det går inte att skydda utan en server.
- **Inga filmer.** Scenerna är text med stillbilder.
- **Diplomet går inte att skriva ut** i artefaktmiljön.
- **Ingen spelarstatistik.** Det finns inget sätt att se hur många som spelat eller var de fastnade.
- **Ingen redigerare.** Hotellet kan inte skapa egna mysterier. Det kräver en egen fas.
- **Texterna är inte korrekturlästa** av någon med språkkunskap i svenska.
- **Testad bara automatiskt**, i Chromium på mobilstorlek. Inte på riktiga telefoner.

## 10. Öppna beslut

1. **Hotellnamn.** Herrgård Lindely är fiktivt. Ska hotellet få sitt eget namn?
2. **Film.** Ska manusets scener filmas, eller räcker stillbilder och text?
3. **Kodlås på varje station.** Ska någon station ha ett eget kodlås utöver de befintliga gåtorna?
4. **Hosting.** Artefakt, Vercel eller egen domän? Vercel-planen för kommersiellt bruk behöver kontrolleras.
5. **Server.** Ska kodlåset flyttas till en server, och ska spelarstatistik samlas in? Det kräver integritetsbedömning.
6. **Affärsmodell.** Pris, licens och vad hotellet får leverera.

## 11. Testplan

- Spela igenom med 3–5 testspelare, en gång var, helst en familj och ett par.
- Notera var spelarna fastnar, hur lång tid varje station tar och vad som är roligt respektive trist.
- Kontrollera att alla föremål går att undersöka, och att alla gåtor kan lösas utan att läsa källkoden.
- Testa på minst en iPhone och en Android-telefon. Kontrollera att uppläsningen fungerar.
- Korrekturläs alla texter.

## 12. Källor

- Manuset "Hotel Mystery – Filmmanus, karaktärsbibel och storyboard, version 1.0".
- Konkurrentanalysen, som använts som inspiration. Den innehåller inga verifierade påståenden om konkurrenterna.
