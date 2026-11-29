# Tester

Kör alla:  `node tester/kor.js`   ·   bara några:  `node tester/kor.js navigering pdf`

Kräver Playwright (`npm install --no-save playwright` och `npx playwright install chromium`).
Testerna startar en egen webbserver och ersätter Supabase med ett låtsas-API, så de rör aldrig den riktiga databasen.
Varje fil i `fall/` är ett testfall som körs både som mobil (iPhone 13) och dator.
I GitHub körs de automatiskt vid varje push (`.github/workflows/tester.yml`).

Nytt testfall: kopiera ett i `fall/`, ändra `namn` och `kor`. Använd `ok('beskrivning', villkor, info)`.
