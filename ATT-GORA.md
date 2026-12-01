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

### Förslag på vad vi bygger härnäst
- [ ] Dagens pass på Idag (från säsongen: öppna, skriv ut, visa för spelarna)
- [ ] Närvaro på träningen – passet anpassas efter hur många som kommer
- [ ] Skicka veckan på WhatsApp (delningsmeny med PDF på mobilen, färdig text på datorn)
- [ ] Inställda pass – upptrappningen flyttas till nästa pass
- [ ] Klubbens gemensamma årsplan (sportansvarig sätter teman per månad för alla lag)
- [ ] Förval för de yngsta 7 mot 7-lagen (P2017–P2019): kortare pass, färre spelare, mer lek, rätt text i lagkortet
- [ ] Byta övning i hela veckan på en gång
- [ ] Välja och flytta temanas ordning i säsongen själv
- [ ] Översätta säsongen, utskrifterna, de 93 nya övningarna och nya övningsnamn till alla språk
- [ ] Lägga in de 6 övningarna från Drive som har riktigt innehåll men inte kom med (bl.a. ”Alla bär alla”, ”Utmana, numerärt överläge”)
- [ ] Sam: ladda upp de 87 bilderna via Utvecklare, ta sedan bort sam-ovning-*.jpg från app/assets
- [ ] Sam: kontrollera inloggningsadresserna i Supabase för ovningsfabriken.se
- [ ] Sam: skicka adresserna till de nya JFA-lagens lagsidor
