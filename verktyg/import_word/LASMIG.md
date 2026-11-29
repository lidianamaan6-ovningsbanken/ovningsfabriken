# Import av övningar från Word-dokument (träningspass)

Används för Sams träningspass i Google Drive (november 2026). Dokumenten har en tabell per pass där varje rad är en övning:
Tid, Vad, Varför, Öva – organisation, Öva – anvisningar, Progression, Hur (coachpunkter) och en ritad bild.

1. Ladda ner dokumenten till en mapp `filer/` (t.ex. med gdown från en delad Drive-mapp)
2. `python3 las.py` → ovningar_raa.json (alla rader)
3. `python3 tolka.py` → ovningar_unika.json (dubbletter sammanslagna)
4. Skriv namn, skede och kategori per övning i `kurering.py` (index → namn, fas, skede, kategori, typ)
5. `python3 bygg_data.py` → sam_ovningar.json och bilder/sam-ovning-NN.jpg
6. Lägg in datan i `src/app/28-sams-ovningar.js`, bilderna i `app/assets/`, kör `python3 verktyg/bygg_app.py`
7. Ladda upp bilderna under Utvecklare → Skyddad lagring, och ta sedan bort dem från `app/assets/`
