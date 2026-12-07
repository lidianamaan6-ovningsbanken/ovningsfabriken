"""Byter en befintlig övningsfilm mot en ny version (nytt filnamn, så att den skyddade lagringen laddar upp den).
Användning: OF_FILM_SRC=<mapp> python3 verktyg/film/byt_film.py id=nyslug [id=nyslug ...]
Filmen ska ligga i $OF_FILM_SRC/<nyslug>.mp4. Den gamla filmen och stillbilden tas bort ur app/assets,
och alla hänvisningar i src/app byts mot det nya namnet. Bygger appen till sist."""
import sys, os, re, shutil, subprocess
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FD = f'{R}/src/app/00-filmdata.js'; DV = f'{R}/src/app/05-struktur-och-detaljvy.js'
fd = open(FD, encoding='utf-8').read(); dv = open(DV, encoding='utf-8').read()
SRC = os.environ.get('OF_FILM_SRC', f'{R}/nya-filmer')
M = dict(a.split('=', 1) for a in sys.argv[1:])
n = 0
for i, ny in M.items():
    m = re.search(r"if \(b\?\.id === '" + re.escape(i) + r"'\) h \+= '<video[^\n]*?data-skydd-poster=\"([^\"]+)\.jpg\"", dv)
    if not m: sys.exit(f'{i}: hittar ingen film i detaljvyn')
    gam = m.group(1)
    if gam == ny: sys.exit(f'{i}: nya namnet måste skilja sig från {gam}')
    shutil.copy(f'{SRC}/{ny}.mp4', f'{R}/app/assets/{ny}.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '6', '-i', f'{R}/app/assets/{ny}.mp4', '-frames:v', '1', '-vf', 'scale=720:720', '-q:v', '4', f'{R}/app/assets/{ny}.jpg'], check=True)
    fd = fd.replace(f'assets/{gam}.jpg', f'assets/{ny}.jpg')
    dv = dv.replace(f'"{gam}.jpg"', f'"{ny}.jpg"').replace(f'"{gam}.mp4"', f'"{ny}.mp4"')
    for ext in ('mp4', 'jpg'):
        p = f'{R}/app/assets/{gam}.{ext}'
        if os.path.exists(p): os.remove(p)
    n += 1
open(FD, 'w', encoding='utf-8').write(fd); open(DV, 'w', encoding='utf-8').write(dv)
print('bytta filmer:', n)
subprocess.run(['python3', f'{R}/verktyg/bygg_app.py'], check=True)
