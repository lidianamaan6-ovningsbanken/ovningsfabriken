# Hotel Mystery – Den försvunna nyckeln

Mysteriespel för gäster på Herrgård Lindely (fiktivt). React, TypeScript, Vite, Tailwind och Zustand.
Framsteg sparas lokalt i webbläsaren. Ingen server eller databas behövs.

## Köra lokalt

    npm install
    npm run dev

## Bygga för publicering

    npm run build      # typkontroll + produktionsbygge till dist/
    npm run preview    # förhandsgranska dist/ lokalt

Bygget är statiskt och använder relativa sökvägar, så det går att lägga i valfri rotmapp.

## QR-skyltar

- Startskylt: spelets adress utan hash.
- Stationsskylt: `<adress>#station=N`, där N är 1–10. Stationen öppnas direkt om den är nästa i ordningen.
- Utskriftssida: `<adress>#skyltar`. Skriv ut från webbläsaren.

## Innehåll

Intro, scener, gåtor, ledtrådar och finalens kod ligger i `src/data.ts`. Berättelsen följer manuset
"Hotel Mystery – Filmmanus, karaktärsbibel och storyboard, version 1.0". Arkivdörrens kod är `FINAL_CODE` (2117).
Bilderna ligger i `public/img/`.
