#!/usr/bin/env python3
"""Bygger appens kod från källfilerna i src/app/.

Appen är en enda JavaScript-fil i webbläsaren (app/assets/app-17bb85c3132c2bc2.js), men den skrivs och
underhålls som flera filer i src/app/, en per del av appen (övningsbanken, animationer, pass, match, PDF …).
Filerna sätts ihop i nummerordning. De delar samma globala namnrymd, precis som tidigare.

  python3 verktyg/bygg_app.py             bygg, kontrollera syntaxen, uppdatera versionen i app.html och lagringslistan
  python3 verktyg/bygg_app.py --kontroll  kontrollera bara att den byggda filen stämmer med src/app (används i GitHub)

Ändra alltid i src/app/ – aldrig direkt i den byggda filen.
"""
import glob, hashlib, os, re, subprocess, sys
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
HTML = os.path.join(R, 'app', 'app.html')
html = open(HTML, encoding='utf-8').read()
m = re.search(r'name="of-app" content="([^"?]+)\?v=([^"]+)"', html)
UT = os.path.join(R, 'app', 'assets', m.group(1))
delar = sorted(glob.glob(os.path.join(R, 'src', 'app', '*.js')))
kod = b''.join(open(f, 'rb').read() for f in delar)

if '--kontroll' in sys.argv:
    if open(UT, 'rb').read() != kod:
        sys.exit('Den byggda appfilen stämmer inte med src/app/. Kör: python3 verktyg/bygg_app.py')
    v = hashlib.sha1(kod).hexdigest()[:10]
    if m.group(2) != v: sys.exit(f'Versionen i app.html ({m.group(2)}) stämmer inte med koden ({v}). Kör: python3 verktyg/bygg_app.py')
    print(f'OK: {len(delar)} källfiler, version {v}'); sys.exit()

open(UT, 'wb').write(kod)
r = subprocess.run(['node', '-e', "new Function(require('fs').readFileSync(process.argv[1],'utf8'))", UT], capture_output=True, text=True)
if r.returncode: sys.exit('Syntaxfel i appen:\n' + r.stderr[-1500:])
v = hashlib.sha1(kod).hexdigest()[:10]
open(HTML, 'w', encoding='utf-8').write(html.replace(m.group(0), f'name="of-app" content="{m.group(1)}?v={v}"'))
subprocess.run([sys.executable, os.path.join(R, 'verktyg', 'skydd', 'bygg_lista.py')], check=True)
print(f'Byggt: {len(delar)} källfiler → {os.path.relpath(UT, R)} ({len(kod) // 1024} kB), version {v}')
