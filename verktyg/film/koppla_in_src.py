"""Kopplar in nya övningsfilmer i appens källkod (src/app) och bygger appen.
Användning: python3 verktyg/film/koppla_in_src.py id=slug [id=slug ...]
Filmen ska ligga i $OF_FILM_SRC/<slug>.mp4 (standard: nya-filmer/). Skapar stillbild,
lägger till id i OF_EXERCISE_FILM_IDS och OF_FILM_POSTERS, en videorad i detaljvyn
och stänger av den ritade animationen för övningen."""
import sys, json, html, shutil, subprocess, os, re
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
_namnfil = os.environ.get('OF_BANK_NAMN', f'{R}/verktyg/film/data/bank.json')  # JSON-lista med id och name (t.ex. exporterad från appens källa)
bank = {e['id']: e['name'] for e in json.load(open(_namnfil, encoding='utf-8'))}
M = dict(a.split('=', 1) for a in sys.argv[1:])
FD = f'{R}/src/app/00-filmdata.js'; DV = f'{R}/src/app/05-struktur-och-detaljvy.js'
fd = open(FD, encoding='utf-8').read(); dv = open(DV, encoding='utf-8').read()
ids = set(json.loads('[' + re.search(r'OF_EXERCISE_FILM_IDS = new Set\(\[(.*?)\]\)', fd).group(1) + ']'))
new = {i: sl for i, sl in M.items() if i not in ids}
for i, sl in new.items():
    if i not in bank: sys.exit(f'{i} finns inte i banken')
    if f'"{sl}.jpg"' in dv or f'"{sl}.mp4"' in dv or os.path.exists(f'{R}/app/assets/{sl}.mp4'):
        sys.exit(f'Filnamnet {sl} används redan – välj ett annat namn för {i}.')
SRC = os.environ.get('OF_FILM_SRC', f'{R}/nya-filmer')
NOTE = '<p class="small muted">Animation utifrån SvFF:s anvisningar i Övningsbanken.</p>'
for i, sl in new.items():
    shutil.copy(f'{SRC}/{sl}.mp4', f'{R}/app/assets/{sl}.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '6', '-i', f'{R}/app/assets/{sl}.mp4', '-frames:v', '1', '-vf', 'scale=720:720', '-q:v', '4', f'{R}/app/assets/{sl}.jpg'], check=True)
# filmdata: id-listan och stillbilderna
a = 'const OF_EXERCISE_FILM_IDS = new Set(['
fd = fd.replace(a, a + ''.join(f'"{i}", ' for i in new), 1)
P = json.loads(re.search(r'const OF_FILM_POSTERS = (\{.*?\});', fd).group(1))
for i, sl in new.items(): P[i] = f'assets/{sl}.jpg'
fd = re.sub(r'const OF_FILM_POSTERS = \{.*?\};', lambda m: 'const OF_FILM_POSTERS = ' + json.dumps(P, ensure_ascii=False, separators=(',', ':')) + ';', fd, count=1)
# detaljvyn: videorad + stäng av ritad animation
k = re.search(r"^  if \(!\[(?=[^\n]*'svb48723')", dv, re.M).start()
lines = ''.join(f"""  if (b?.id === '{i}') h += '<video class="of-exercise-film" controls playsinline preload="metadata" data-skydd-poster="{sl}.jpg" aria-label="{html.escape(bank[i]).replace("'", "&#39;")} – övningsfilm"><source data-skydd-src="{sl}.mp4" type="video/mp4">Din webbläsare kan inte spela filmen. <a data-skydd-href="{sl}.mp4" target="_blank" rel="noopener">Öppna filmen</a>.</video>{NOTE if i.startswith('svb') else ''}';\n""" for i, sl in new.items())
dv = dv[:k] + lines + "  if (![" + ''.join(f"'{i}', " for i in new) + dv[k + len("  if (!["):]
open(FD, 'w', encoding='utf-8').write(fd); open(DV, 'w', encoding='utf-8').write(dv)
print('nya:', len(new), 'filmer totalt:', len(ids) + len(new))
subprocess.run(['python3', f'{R}/verktyg/bygg_app.py'], check=True)
