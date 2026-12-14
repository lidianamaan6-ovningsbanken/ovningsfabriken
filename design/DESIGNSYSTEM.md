# Övningsfabrikens designsystem

Startsidan (`index.html`) och appen (`app/`) bygger på samma tokens. Grunden är Planen-loggan: en fotbollsplan uppifrån, ritad med kritvita linjer på gräsgrönt.

**Enda källan:** `design/tokens.css`. Efter en ändring kör du:

```bash
python3 verktyg/bygg_tokens.py
```

Skriptet skriver in tokens mellan `/* tokens:start */` och `/* tokens:slut */` i `index.html` och `app/premium.css`. GitHub stoppar en push där filerna inte stämmer (`bygg_tokens.py --kontroll`).

## Färger

| Token | Värde | Används till |
|---|---|---|
| `--gras` | #14402E | Sidhuvuden (gräsband), valda chips, Snabbt pass |
| `--gras2` | #0E3123 | Sidomenyn, mörka sektioner, sidfot |
| `--gras3` | #1B4D38 | Kort på mörk bakgrund, toningar |
| `--krita` | #F1F3EC | Sidans bakgrund |
| `--krita2` | #E5E9DF | Svag yta, hover på ljus bakgrund |
| `--vit` | #FFFFFF | Kort och fält |
| `--blak` | #13241B | Brödtext och rubriker på ljus bakgrund |
| `--grabla` | #56645B | Dämpad text, etiketter |
| `--linje` | #D3D9CD | Kanter på kort och fält |
| `--dtext` / `--dmuted` | #EEF1E8 / #A9B8AD | Text och dämpad text på grönt |
| `--kritlinje` / `--kritsvag` | vit 82 % / 16 % | Kritlinjer på planen |
| `--orange` | #EE6A24 | **Bara dekor**: ikoner, bockar, markering i menyn, lag orange |
| `--knapp` / `--knapp2` | #C44D16 / #A93F0E | Huvudknappar med vit text (normal / hover) |
| `--orange2` | #B04310 | Orange text på ljus bakgrund |
| `--bla` / `--bla2` | #2F6BDF / #5A8BEA | Lag blått, klubblicenser, försvar |
| `--fel` | #B3261E | Fel och varningar |
| `--gul` / `--neutral` | #E0A100 / #7A8A80 | Blocktyperna Uppvärmning och Avslutning/Övrigt |

**Kontrast (WCAG AA):**

| Kombination | Kontrast | Krav |
|---|---|---|
| Vit på `--knapp` | 4,75:1 | ✅ 4,5:1 |
| `--orange2` på `--krita` | 5,1:1 | ✅ |
| `--blak` på `--krita` | 14,5:1 | ✅ |
| `--grabla` på `--krita` | 5,6:1 | ✅ |
| `--dmuted` på `--gras` | 5,6:1 | ✅ |
| Vit på `--orange` | 3,1:1 | ❌ text, ✅ ikoner |

Vit text på `--orange` underkänns. Därför finns `--knapp`.

## Typsnitt

Ett typsnitt: **Archivo**, variabelt för vikt 100–900 och bredd 62–125 %. Det ligger på egen server (`fonts/archivo.woff2`, `app/fonts/archivo.woff2`), så inget hämtas från Google.

| Roll | Inställning |
|---|---|
| Stor rubrik (h1, sidhuvud) | vikt 800–850, `font-stretch: var(--smal)` (70 %), radavstånd 0,92–0,95 |
| Mellanrubrik (h2, h3, kortnamn) | vikt 800, `var(--smal)` |
| Brödtext | vikt 400, normal bredd, 16–18 px, radavstånd 1,5–1,6 |
| Etikett ovanför rubrik | vikt 650, 13,5 px, `--grabla`, vanlig skiftläge |

**Gör inte så här:**
- Skriv inte etiketter med spärrade versaler ("SKAPA ETT PASS"). Skriv "Skapa ett pass".
- Använd inte serif- eller guldtoner. De hörde till den gamla stilen.
- Färga inte ett enskilt ord i en rubrik.

## Former

| Token | Värde | Används till |
|---|---|---|
| `--r-kort` | 20 px | Sidhuvuden, stora kort och paneler |
| `--r-ruta` | 14 px | Små kort, rutor i kort, fält |
| `--r-knapp` | 999 px | Knappar och chips (helt runda) |

Kort har en tunn kant (`--linje`) i stället för mjuka skuggor. En skugga används bara under orange huvudknappar.

## Komponenter

### Knapp

| Variant | Klass (app / startsida) | Används när |
|---|---|---|
| Huvudknapp | `.btn.primary` / `.btn` | Det man ska göra härnäst: Bygg dagens pass, Skapa pass, Ny match, Logga in. Högst en per vy och område. |
| Vanlig | `.btn` / `.btn.ghost` | Andra val bredvid huvudknappen |
| Blå | – / `.btn.bla` | Klubbspåret på startsidan |
| Tilläggsknapp | `.btn.add-b.k-*` | Lägga till block i passbyggaren. Färgen sitter i pricken (`--kind`). |

| Läge | Utseende |
|---|---|
| Normal | `--knapp`, vit text, 999 px radie |
| Hover | `--knapp2` |
| Fokus | 3 px ram, alltid synlig med tangentbord |
| Avstängd | `--krita2`/yta-2, grå text, ingen skugga. Inte blek orange. |
| Pekskärm | minst 44 × 44 px |

### Sidhuvud (gräsband)

`.wrap > .of-page-heading` och `.of-top` i appen, hjälten och `.band.gron` på startsidan. Gräsgrönt med kritlinjer (mittlinje och mittcirkel), vit rubrik och `--dmuted` underrad. Det är sidans enda djärva element, så det används en gång per vy.

### Kort

Vit yta, `--linje`-kant och `--r-kort` eller `--r-ruta`. Etikett överst (vanlig skiftläge), smal rubrik och därefter innehåll. Ett kort gör en sak.

### Chip och segment

Helt runda. Valt läge är `--gras` eller `--blak` med vit text, ovalt läge är vit eller ljus yta med kant. På pekskärm är de minst 44 px höga.

### Lagfärger

Orange och blått är de två lagen på planen (västar, figurer i passkort och animationer). Gult är jokrar och neutrala. De färgerna används till spelare, inte till knappar.

## Mörkt läge och Solläge

- **Mörkt läge** (`data-theme="dark"`): bakgrund #0C1A13, ytor #14241B och text `--dtext`. Sidhuvuden behåller `--gras`.
- **Solläge** (`data-sun`): svart på vitt med 2 px svarta kanter. Kritlinjerna döljs. Solläget har alltid företräde.

## Filer

| Fil | Innehåll |
|---|---|
| `design/tokens.css` | Tokens, den enda källan |
| `verktyg/bygg_tokens.py` | Kopierar tokens till startsidan och appen |
| `index.html` | Startsidan, all CSS inline |
| `app/premium.css` | Appens formspråk ovanpå `workspace.css` och `grind.css` |
