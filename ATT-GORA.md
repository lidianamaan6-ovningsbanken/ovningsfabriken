# Att göra innan lansering

Sparat för senare. Bocka av när det är klart.

## Måste fixas
- [ ] Uppdatera integritetspolicyn: förfrågningar sparas nu i Supabase (Stockholm), inte via mejl
- [ ] Kontaktuppgifter: e-post, telefon, bolagsnamn och org.nr i sidfoten
- [x] Gör `ny-design.html` till den riktiga startsidan (`index.html`)
- [x] Byt länken "Prova appen" från den tillfälliga chatgpt.site-adressen (går nu till app/)

## Gör sidan starkare
- [ ] Mejlnotis när en klubb skickar en förfrågan
- [ ] Foto på Sam till "Om"-delen
- [ ] UEFA C-raden (bekräfta först att det stämmer)
- [ ] Skärmdumpar från appen i en mobilram
- [ ] Flytta in alla 1 200+ övningar i databasen (då visas "Det här finns i banken" automatiskt)
- [ ] Ålder och antal spelare för alla övningar i databasen
- [ ] Kontrollera att alla 1 200 övningar har video, annars justera texten "Animerade videor"
- [ ] Fler övningsvideor

## Appen

Sams riktiga app (v61) ligger i `app/`, utan server: `index.html` = lagval, `app.html` = appen.
27 nya övningsfilmer är inkopplade (88 filmer totalt). Min första egna version ligger i `app-ny/`.

### Backend i riktiga appen (app/)
- [x] Inloggning med e-postlänk (valfri – appen fungerar som förut utan konto)
- [x] Molnsynk av pass, matcher, favoriter och inställningar (tabell `coach_items`, migrering 0005). Fungerar mellan enheter, senast ändrade vinner.
- [x] Utvecklarfliken: slås på med `app.html?utvecklare=1` (av med `?utvecklare=0`). Kräver ingen inloggning.
- [x] Inloggning krävs i appen (lösenord + inbjudningslänk), klubbar med licens och platser (migrering 0006)
- [ ] Sam: stäng av "Confirm email" i Supabase och gör sitt konto till admin (se supabase/README.md)
- [x] Låst lagring i Supabase för appens kod, filmer och bilder (migrering 0008, verktyg/skydd/LAS_MIG.md)
- [ ] Sam: ladda upp filerna till låst lagring (Utvecklare → Skyddad lagring) efter adminraden
- [ ] Gör kodförrådet privat (GitHub Pro eller Cloudflare Pages) och sätt RESERV = false – först då är innehållet låst på riktigt
- [x] Klubbprofil: märke, färg och startbild (JFA), lagval vid första inloggning, hälsning med namn (migrering 0009)
- [ ] Ansvarig kan ändra kollegors lag i Konto
- [ ] Vattenmärke med tränarens namn på filmer och bilder, spärra nedladdning
- [ ] Återställ lösenord via mejl (kräver Resend)
- [ ] Betalning (Stripe) så att klubbar kan köpa licens själva
- [ ] Koppla Resend: Supabase skickar bara 2 inloggningsmejl i timmen utan egen e-posttjänst

### Backend (påbörjad i app-ny/)
- [x] Steg 1: inloggning med e-postlänk, appens skal och övningsbanken (1 450 övningar från databasen)
- [ ] Steg 2: lag, klubbar och licenser. **Innan leverans:** bara tränare med licens ska komma åt övningarna (i dag räcker det att logga in)
- [ ] Steg 3: träningspass (bygga pass, köra med timer, utrustningslista)
- [ ] Steg 4: läroplan, säsong och spelidé
- [ ] Steg 5: match (förberedelse, matchdag, efter matchen)
- [ ] Egen e-posttjänst (t.ex. Resend) så att inloggningsmejlen blir på svenska och inte begränsas till 2 i timmen
- [ ] Bilder på övningarna i banken (som i gamla appen)
- [ ] Byt "Prova appen" på hemsidan till den nya appen när den är redo

## Idéer sparade 1 december 2026

### Startanimation (inspiration: fotbollstaktik.se)
Så gör de: efter ca 2,5 s täcks sidan av en mörkgrön ”gräsmatta” med ränder. Mittlinje och mittcirkel ritas fram som krita,
loggan glider in från vänster, en suddig ljusstrimma sveper snett över skärmen, sedan glider loggan ut åt höger och skärmen
tonas bort. Ren CSS (ritade linjer, glid- och tonövergångar). Appen går att använda först efter ca 6 s, och startsidan
blinkar fram innan animationen täcker den.

Vår egen variant (inte en kopia):
- [ ] Övningsfabrikens logga och färger på en planyta – linjer ritas fram, gärna en boll som rullar in eller spelare som ställer upp sig
- [ ] Högst ca 1,5 s, bara första gången per dag – annars direkt till Idag
- [ ] Täcker sidan från första bildrutan (inget blinkar fram)
- [ ] Hoppas över för den som stängt av rörelser i telefonen (prefers-reduced-motion)
- [ ] Gör 2–3 korta förslag som Sam får se innan något läggs in

### Feedback och videolänkar (2 december 2026)
- [x] Fliken ”Ge feedback” på alla sidor: meddelande, typ, skärmbild (ta bild av appen eller välj egen) och ritning på bilden
- [x] Feedbacken läses under Utvecklare → Feedback (skärmbild, tränare, lag, sida; markera klar; svara via mejl)
- [ ] Sam: kör supabase/migrations/0015_feedback.sql i Supabase (SQL Editor) – tills dess sparas feedbacken på tränarens enhet och skickas automatiskt efteråt
- [x] Matchanalys: klistra in länk – YouTube och Vimeo bäddas in, Veo öppnas bredvid (Veo tillåter inte inbäddning), observationer med matchtid
- [ ] Mejlnotis till Sam när ny feedback kommer (kräver Resend)

### Förslag på vad vi bygger härnäst
- [x] Dagens pass på Idag (från säsongen: dagens steg, öppna, skriv ut, visa för spelarna som bläddrar genom passet)
- [x] Närvaro på träningen – passet anpassas efter hur många som kommer (fanns som ”Spelarantal”, heter nu ”Närvaro idag”)
- [ ] Närvarolista med namn och statistik – vänta tills villkor och biträdesavtal är klara (personuppgifter om barn)
- [x] Skicka veckan på WhatsApp (färdig text som går att ändra, Öppna WhatsApp, Kopiera, PDF via delningsmenyn)
- [ ] Inställda pass – upptrappningen flyttas till nästa pass
- [ ] Klubbens gemensamma årsplan (sportansvarig sätter teman per månad för alla lag)
- [ ] Förval för de yngsta 7 mot 7-lagen (P2017–P2019): kortare pass, färre spelare, mer lek, rätt text i lagkortet
- [ ] Byta övning i hela veckan på en gång
- [ ] Välja och flytta temanas ordning i säsongen själv
- [ ] Översätta säsongen, utskrifterna, de 93 nya övningarna och nya övningsnamn till alla språk
- [x] Lägga in de 6 övningarna från Drive som har riktigt innehåll men inte kom med (sam94–sam99)
- [x] Tre egna övningar som saknades jämfört med Fotbollstaktik (egn01–egn03)
- [ ] Sam: ladda upp de 87 bilderna via Utvecklare, ta sedan bort sam-ovning-*.jpg från app/assets
- [ ] Sam: kontrollera inloggningsadresserna i Supabase för ovningsfabriken.se
- [ ] Sam: skicka adresserna till de nya JFA-lagens lagsidor

### Villkor och personuppgiftsbiträdesavtal (inspiration: fotbollstaktik.se/villkor)
Behövs innan klubbar låter tränare lägga in spelare, särskilt barn.
- [ ] Användarvillkor: parter, tjänsten, konto och säkerhet, användarens ansvar, att tränarens material tillhör tränaren/klubben och att appen, koden, övningsbanken och filmerna tillhör Övningsfabriken, priser, ansvarsbegränsning, ändringar (30 dagars varsel) och uppsägning, svensk lag
- [ ] Personuppgiftsbiträdesavtal: klubben är personuppgiftsansvarig för spelare/ledare/målsmän, Övningsfabriken är biträde; ändamål, kategorier av uppgifter, säkerhetsåtgärder (Supabase i Stockholm, krypterad överföring, behörighet per klubb och lag i databasen), underbiträden (Supabase, GitHub Pages, ev. e-post och betalning), incidenter (besked till klubben så den kan anmäla till IMY inom 72 timmar), bistånd vid rättighetsbegäranden, lagring och radering, granskning
- [ ] Uppdatera integritetssidan så att den hänger ihop med villkoren (står redan på listan ovan)
- [ ] Länk till villkoren i appens meny och sidfoten, och godkännande när en klubb skapar konto
- [ ] Låt en jurist läsa igenom innan lansering

### Prissida med provperiod (inspiration: fotbollstaktik.se/priser)
De har: gratisnivå för alltid (taktiktavla, övningsbank, passbyggare, 10 pass/taktiker per månad), Enskild tränare 29 kr/mån,
Lag Bas 49 kr/mån (4 ledare), Lag Plus 99 kr/mån (8 ledare), föreningspaket per år, 30 dagar för 1 kr, årsbetalning = 2 månader gratis,
Klarna/Swish/kort/faktura, ingenting raderas när licensen går ut (bara skrivskyddat).
- [ ] Bestäm våra nivåer – vi har redan klubblicenser med platser (förslag: enskild tränare, lag, klubb)
- [ ] Prissida på ovningsfabriken.se med jämförelsetabell och vad som ingår (läroplan, spelform, säsong, filmer, språk)
- [ ] Provperiod (t.ex. 30 dagar) som startas utan att prata med Sam
- [ ] Betalning med Stripe (kort, Klarna) och Swish; faktura för klubbar (Stripe står redan på listan ovan)
- [ ] Bestäm vad som händer när licensen går ut – föreslag: inget raderas, pass och säsong blir läsbara men inte redigerbara

#### Fotbollstaktiks priser (avläst 1 december 2026, fotbollstaktik.se/priser)
Taktiktavlan, övningsbanken och passbyggaren är gratis för alltid. Betalning: Klarna, Swish, kort; föreningar kan betala mot faktura
eller delbetala via Klarna. Prova premium i 30 dagar för 1 kr – gäller egen profil eller ett lag, en gång per lag.

**Flik ”Tränare & lag”** (årsbetalning ger 2 månader gratis)

| Nivå | Pris | Innehåll |
|---|---|---|
| Gratis | 0 kr | Taktiktavla, övningsbank och passbyggare · 10 nya pass och 10 nya taktiker per månad · matchaffisch · kalender och delning med spelare |
| Enskild tränare | 29 kr/mån | Obegränsat med pass och taktiker · spelarutveckling (fokusmål, samtalslogg) · sponsrade matchaffischer · kallelser kopplade till kalendern |
| Lag Bas (mest vald) | 49 kr/mån | Allt i Enskild tränare · upp till 4 ledare · gemensam bank för pass, taktiker och kallelser · delad spelarutveckling och gemensam inkorg |
| Lag Plus | 99 kr/mån | Allt i Lag Bas · upp till 8 ledare (tränare, fys, målvakt, lagledare) |

**Flik ”Förening”** – engångskostnad för ett år, ingen automatisk förnyelse

| Paket | Pris | Per lag | Lag | Ingår |
|---|---|---|---|---|
| Förening Start | 1 990 kr/år | ≈ 199 kr per lag och år | Upp till 10 lag | Lag Plus i varje lag – 8 ledare per lag |
| Förening Bas (mest vald) | 2 990 kr/år | ≈ 149 kr per lag och år | Upp till 20 lag | Lag Plus i varje lag – 8 ledare per lag |
| Förening Plus | 4 990 kr/år | ≈ 99 kr per lag och år | Upp till 50 lag | Lag Plus i varje lag – 8 ledare per lag |
| Storförening | 9 990 kr/år | ≈ 49 kr per lag och år | Upp till 200 lag | Lag Plus i varje lag – 8 ledare per lag |

**Jämförelsetabell** (kopierad; ✓ = ingår, – = ingår inte)

| Jämför | Gratis | Enskild tränare | Lag Bas | Lag Plus |
|---|---|---|---|---|
| Taktiktavla, övningsbank och passbyggare | ✓ | ✓ | ✓ | ✓ |
| Nya pass per månad | 10 | Obegränsat | Obegränsat | Obegränsat |
| Nya taktiker per månad | 10 | Obegränsat | Obegränsat | Obegränsat |
| Matchaffisch med laguppställning | ✓ | ✓ | ✓ | ✓ |
| Dela pass med spelare och svara på frågor | ✓ | ✓ | ✓ | ✓ |
| Egna sponsorer och utvald matchsponsor på affischen | – | ✓ | ✓ | ✓ |
| Kallelser kopplade till kalendern | – | ✓ | ✓ | ✓ |
| Spelarutveckling enligt SvFF:s fyra dimensioner | – | ✓ | ✓ | ✓ |
| Ledare med egna behörigheter | 1 tränare | 1 tränare | Upp till 4 | Upp till 8 |
| Gemensam lagbank och inkorg | – | – | ✓ | ✓ |

**Om licensen går ut** (deras regler)
- Ingenting raderas – pass, taktiker, kalender och sponsorer ligger kvar.
- Lagets ägare kan alltid redigera. Övriga ledare får läsbehörighet tills licensen förnyas.
- Går laget ner från Lag Plus till Lag Bas behåller ägaren och de tre först inbjudna ledarna full behörighet.
- Gratiskontot sparar upp till 10 nya pass och 10 nya taktiker per månad. Allt redan sparat går att fortsätta använda.
- Utan konto kan man prova allt, men det sparas bara i webbläsaren.
