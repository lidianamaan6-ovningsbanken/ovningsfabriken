#!/usr/bin/env python3
"""Sätter filmtext och skärmläsarnamn för Övningsfabrikens egna versioner (ids i verktyg/film/data/omgjorda.json)
i src/app/05-struktur-och-detaljvy.js: namnet på den egna versionen och texten att filmen visar det ändrade upplägget."""
import json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(f'{R}/verktyg/film/data/omgjorda.json', encoding='utf-8'))
p = f'{R}/src/app/05-struktur-och-detaljvy.js'; L = open(p, encoding='utf-8').read().split('\n'); n = 0
for k, l in enumerate(L):
    m = re.match(r"\s*if \(b\?\.id === '(svb\d+)'\) h \+= '<video", l)
    if not m or m.group(1) not in d: continue
    namn = d[m.group(1)]['name'].replace("'", '’').replace('"', '”')
    ny = re.sub(r'aria-label="[^"]*"', f'aria-label="{namn}"', l, count=1)
    ny = ny.replace('Animation utifrån SvFF:s anvisningar i Övningsbanken.', 'Övningsfabrikens version – filmen visar det ändrade upplägget.')
    if ny != l: L[k] = ny; n += 1
open(p, 'w', encoding='utf-8').write('\n'.join(L)); print('filmtexter uppdaterade:', n)
