# Appens källkod

Appen körs som en enda fil i webbläsaren (`app/assets/app-17bb85c3132c2bc2.js`), men skrivs här som en fil per del.
Filerna sätts ihop i nummerordning av `python3 verktyg/bygg_app.py`, som också kontrollerar syntaxen,
uppdaterar versionen i `app/app.html` och listan för den skyddade lagringen.

**Ändra alltid här – aldrig i den byggda filen.** GitHub kontrollerar vid varje push att den byggda filen stämmer med källfilerna.

Alla filer delar samma globala namnrymd (som en enda fil). Senare filer bygger ofta vidare på tidigare genom
att ersätta en funktion: `const __x = x; x = function () { … __x() … }`. Ordningen spelar därför roll.

| Fil | Rader | Storlek |
|---|---|---|
| `00-filmdata.js` | 3 | 27 kB |
| `01-grund-och-ovningsbank.js` | 561 | 93 kB |
| `02-animationer.js` | 172 | 13 kB |
| `03-animationer-per-ovning.js` | 2813 | 494 kB |
| `04-markera-sok-rita-importera.js` | 473 | 48 kB |
| `05-struktur-och-detaljvy.js` | 1118 | 331 kB |
| `06-traningsverktyg-pass-sasong.js` | 782 | 67 kB |
| `07-match-och-spelide.js` | 893 | 115 kB |
| `08-mobil-och-liknande-ovningar.js` | 116 | 12 kB |
| `09-dela-som-bild-betyg-inspiration.js` | 481 | 43 kB |
| `10-pdf.js` | 107 | 9 kB |
| `11-anteckningsblock-och-mer.js` | 631 | 291 kB |
| `12-egna-ovningar-360.js` | 64 | 39 kB |
| `13-synk-och-lagbank.js` | 125 | 9 kB |
| `14-utveckling.js` | 155 | 15 kB |
| `15-kvalitetskontroll-animationer.js` | 82 | 6 kB |
| `16-passbyggaren.js` | 204 | 15 kB |
| `17-match-ungdom.js` | 199 | 18 kB |
| `18-lansering.js` | 42 | 4 kB |
| `19-spelform-och-forbattringar.js` | 739 | 52 kB |
| `20-matchanalys.js` | 72 | 13 kB |
| `21-ladda-upp-egen-ovning.js` | 156 | 13 kB |
| `22-data-video-navigering-flikar.js` | 199 | 18 kB |
| `23-ritverktyget.js` | 283 | 28 kB |
| `24-pass-kalender-tranarlaget.js` | 112 | 12 kB |
| `25-klubbens-oversikt.js` | 114 | 11 kB |
| `26-sprak-i-pdf-och-filmer.js` | 122 | 8 kB |

Nästa steg om koden ska bli lättare att underhålla: flytta datan (övningsbanken, animationerna, filmlistan)
till JSON-filer som läses in, och ersätt de lagerpå-lager-ändringarna i `05`, `11` och `19` med rena funktioner.
