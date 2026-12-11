#!/usr/bin/env python3
"""Skriver src/app/63-egna-versioner.js från verktyg/film/data/omgjorda.json.
Varje post är Övningsfabrikens egen version av en tidigare SvFF-övning: egen text, ändrat upplägg
(t.ex. en joker eller annan poängregel) och en egen film som visar just det upplägget.
Fält: name, fmt (kort uppställning, t.ex. '6 mot 6 + 2 jokrar'), kit (a, b, j, gk, goals, cones, balls, players), org, rules, points (lista), min, max, andring (vad som skiljer sig, för granskning)."""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(f'{R}/verktyg/film/data/omgjorda.json', encoding='utf-8'))
ut = {}
for i, e in sorted(d.items()):
    for k in ('name', 'org', 'rules', 'points', 'min', 'max'):
        assert e.get(k) not in (None, '', []), f'{i}: saknar {k}'
    assert len(e['points']) >= 3 and e['min'] <= e['max'], i
    assert e.get('fmt') and e.get('kit'), f'{i}: saknar fmt/kit'
    ut[i] = {k: e[k] for k in ('name', 'org', 'rules', 'points', 'min', 'max', 'fmt', 'kit')}
js = ('/* Övningsfabrikens egna versioner av tidigare SvFF-övningar (genereras av verktyg/omgjorda_till_js.py – ändra i omgjorda.json).\n'
      ' * Egen text, ändrat upplägg och egen film. Visas som Övningsfabrikens övningar. */\n'
      'const OF_EGNA = ' + json.dumps(ut, ensure_ascii=False, separators=(',', ':')) + ';\n'
      "BANK.forEach(b => { const e = OF_EGNA[b.id]; if (!e) return; Object.assign(b, e, { orig: e.fmt, style: 'of', src: 'of', url: '', egen: true }); delete ANIMS[b.id]; });\n"
      '/* Uppställningen räknas från den egna versionen, inte från den gamla animationen.\n * Gäller alla bankövningar med ett eget kit-fält (egna versioner och nya egna övningar). */\n'
      "{ const f0 = kitOf; kitOf = function (ex) { const b = ex && ex.fromBank && bankById(ex.basedOn); return b && b.kit ? Object.assign({}, b.kit) : f0(ex); }; }\n")
open(f'{R}/src/app/63-egna-versioner.js', 'w', encoding='utf-8').write(js)
print('egna versioner:', len(ut))
