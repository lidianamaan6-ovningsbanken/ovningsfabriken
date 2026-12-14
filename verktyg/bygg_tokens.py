#!/usr/bin/env python3
"""Kopierar designtokens från design/tokens.css till startsidan och appen.

  python3 verktyg/bygg_tokens.py             skriv in tokens i index.html och app/premium.css
  python3 verktyg/bygg_tokens.py --kontroll  kontrollera bara att de stämmer (används i GitHub)

Blocken i målfilerna står mellan /* tokens:start */ och /* tokens:slut */.
"""
import os, re, sys
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
src = open(os.path.join(R, 'design', 'tokens.css'), encoding='utf-8').read()
block = re.search(r':root\{.*?\}', src, re.S).group(0)
MAL = ['index.html', os.path.join('app', 'premium.css')]
fel = []
for rel in MAL:
    p = os.path.join(R, rel); s = open(p, encoding='utf-8').read()
    m = re.search(r'/\* tokens:start \*/.*?/\* tokens:slut \*/', s, re.S)
    if not m: sys.exit(f'{rel}: hittar inte /* tokens:start */ … /* tokens:slut */')
    ny = '/* tokens:start */\n' + block + '\n/* tokens:slut */'
    if m.group(0) == ny: continue
    if '--kontroll' in sys.argv: fel.append(rel); continue
    open(p, 'w', encoding='utf-8').write(s[:m.start()] + ny + s[m.end():]); print('uppdaterad:', rel)
if fel: sys.exit('Designtokens stämmer inte med design/tokens.css i: ' + ', '.join(fel) + '. Kör: python3 verktyg/bygg_tokens.py')
print('OK: designtokens i takt')
