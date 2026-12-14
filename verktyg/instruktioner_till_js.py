#!/usr/bin/env python3
"""Skriver src/app/64-instruktioner.js från verktyg/instruktioner/*.json (en fil per omgång).
Varje post: id -> {"rules": "Så går det till, en mening per steg", "org": valfri ny organisationstext}.
Övningsfabrikens egna texter för övningar som saknade en tydlig beskrivning av hur övningen går till."""
import json, os, glob, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FORBJUDNA = re.compile(r'11 ?mot ?11|11v11|9 ?mot ?9|9v9|ytterback|backfyra|fyrbackslinje|mittback', re.I)
ut = {}
for f in sorted(glob.glob(f'{R}/verktyg/instruktioner/*.json')):
    for i, e in json.load(open(f, encoding='utf-8')).items():
        assert e.get('rules') and len(e['rules']) >= 90, f'{i}: för kort'
        for k, v in e.items():
            assert k in ('rules', 'org'), f'{i}: okänt fält {k}'
            assert not FORBJUDNA.search(v), f'{i}: förbjudet ord i {k}'
        ut[i] = e
js = ('/* Så går det till – Övningsfabrikens egna steg-för-steg-texter (genereras av verktyg/instruktioner_till_js.py – ändra i verktyg/instruktioner/). */\n'
      'const OF_INSTR = ' + json.dumps(ut, ensure_ascii=False, separators=(',', ':')) + ';\n'
      'BANK.forEach(b => { const e = OF_INSTR[b.id]; if (e) Object.assign(b, e); });\n')
open(f'{R}/src/app/64-instruktioner.js', 'w', encoding='utf-8').write(js)
print('instruktioner:', len(ut))
