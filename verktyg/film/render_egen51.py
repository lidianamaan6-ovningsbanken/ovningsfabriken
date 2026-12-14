# Övningsfabrikens egna versioner, omgång 51. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *
ZON3 = [('box', *BXF), ('line', [(16, 45), (84, 45)]), ('line', [(16, 55), (84, 55)])]

# ============ svb53157 Tre zoner – via jokern ger dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 84), (70, 84), (36, 66), (64, 66)], [''] * 4)
team(d, 'r', R, [(30, 16), (70, 16), (36, 34), (64, 34)], [''] * 4)
team(d, 'o', ORA, [(30, 50), (70, 50), (42, 50)], [''] * 3); d.p('j', 'J', JK, (58, 50))
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (28, 82)), ('b3', (64, 68)), ('j', (56, 50)), ('r2', (36, 36))], fly=0.75, hold=0.35)
d.mv('o0', arr[0], arr[1], (34, 72)); d.mv('o1', arr[0] + 0.2, arr[1] + 0.2, (70, 62))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.8), 0.8); catch(d, bb, tm, 'm2', 0.6); hide(d, bb, tm + 0.65)
tillbaka(d, tm + 0.4, tm + 2.0, [('b0', (30, 84)), ('b3', (64, 66)), ('j', (58, 50)), ('r2', (36, 34)), ('o0', (30, 50)), ('o1', (70, 50))])
fp = [(0, 'Ett lag i varje zon', 'Målvakten med i uppbyggnaden.'),
      (arr[0], 'Mittlaget går in med två', 'Flytta bollen snabbt.'),
      (arr[2] - 0.2, 'Via jokern: två poäng', 'Jokern stannar i mittzonen.'),
      (arr[3], 'Andra laget spelar vidare', 'Till målvakten.')]
finish(d, 'svb53157', 'tre-zoner-via-jokern-of-svb53157', ['Tre zoner', 'Via jokern ger dubbelt'], '4 + 4 mot 3 + joker + 2 MV · 45 × 15 m', fp, 'SPELUPPBYGGNAD',
       ZON3, [lab(arr[3], arr[3] + 1.0, (76, 30), '+2')])

# ============ svb48353 Två lag mot ett – högst två tillslag ============
d = Drill(); BY = (22, 8, 78, 92)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(30, 30), (70, 40), (34, 72), (66, 64)], [''] * 4)
team(d, 'r', R, [(50, 18), (28, 52), (72, 78), (54, 84)], [''] * 4)
team(d, 'o', ORA, [(46, 40), (58, 50), (44, 62), (60, 28)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('r3', (52, 82)), ('b3', (66, 66)), ('r1', (28, 54)), ('b0', (30, 32))], fly=0.7, hold=0.4)
d.mv('o2', arr[0], arr[1], (52, 70)); d.mv('o1', arr[1], arr[2], (46, 56)); d.mv('o0', arr[2], arr[3], (38, 40))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.8), 0.8); catch(d, bb, tm, 'm2', 0.6); hide(d, bb, tm + 0.65)
tillbaka(d, tm + 0.4, tm + 2.0, [('r3', (54, 84)), ('b3', (66, 64)), ('r1', (28, 52)), ('b0', (30, 30)), ('o0', (46, 40)), ('o1', (58, 50)), ('o2', (44, 62))])
fp = [(0, 'Två lag mot ett', 'Målvakterna spelar med bollhållarna.'),
      (arr[0], 'Högst två tillslag', 'Tänk före.'),
      (arr[2], 'Spelbar för bollhållaren', 'Använd hela ytan.'),
      (tm - 0.2, 'Till målvakten', 'Tappar ni bollen: ni försvarar.')]
finish(d, 'svb48353', 'tva-lag-mot-ett-tva-tillslag-of-svb48353', ['Två lag mot ett', 'Högst två tillslag'], '4 + 4 mot 4 + 2 MV · 27 × 17 m', fp, 'PASSNING',
       [('box', *BY)], counter(arr + [tm], (88, 50), '') + [lab(arr[0], arr[2], (12, 50), '2 TILLSLAG')])

# ============ svb48371 Tre zoner – passningen längs marken ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(28, 82), (72, 82), (40, 64), (62, 70)], [''] * 4)
team(d, 'r', R, [(28, 18), (72, 18), (40, 36), (62, 32)], [''] * 4)
team(d, 'o', ORA, [(30, 50), (50, 50), (70, 50)], [''] * 3)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b1', (72, 80)), ('b3', (62, 68))], fly=0.7, hold=0.35)
d.mv('o2', arr[0], arr[1] + 0.3, (68, 62))
t = arr[-1]; d.mv('b2', t - 0.6, t + 0.2, (40, 62)); t = d.pas(bb, t, rec(d, 'b2', t + 0.6), 0.6); d.carry(bb, 'b2', t, t + 0.35); t += 0.35
tg = t; t = d.pas(bb, t, rec(d, 'r2', t + 0.9), 0.9); d.carry(bb, 'r2', t, t + 0.35); t += 0.35
d.mv('o0', tg, t, (36, 44)); d.mv('o1', tg, t, (46, 46))
tm = d.pas(bb, t, rec(d, 'm2', t + 0.8), 0.8); catch(d, bb, tm, 'm2', 0.6); hide(d, bb, tm + 0.65)
tillbaka(d, tm + 0.4, tm + 2.0, [('b1', (72, 82)), ('b3', (62, 70)), ('b2', (40, 64)), ('o0', (30, 50)), ('o1', (50, 50)), ('o2', (70, 50))])
fp = [(0, 'Ytterlagen spelar till varandra', 'Målvakten med i uppbyggnaden.'),
      (arr[0], 'En försvarare går in', 'Flytta bollen bort från pressen.'),
      (tg - 0.2, 'Över mittzonen längs marken', 'Hitta luckan.'),
      (tm - 0.3, 'Lyft boll: till försvararna', 'Byt lag i mitten efter en stund.')]
finish(d, 'svb48371', 'tre-zoner-langs-marken-of-svb48371', ['Tre zoner', 'Passningen längs marken'], '4 + 4 mot 3 + 2 MV · 35 × 12 m', fp, 'SPELUPPBYGGNAD',
       ZON3, [lab(tg, tg + 1.0, (60, 50), 'LÄNGS MARKEN')])

# ============ svb48372 Speluppbyggnad 7 mot 7 – via målvakten ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(34, 80), (66, 80), (50, 70), (24, 30), (50, 24), (76, 30)], [''] * 6)
team(d, 'r', R, [(36, 40), (64, 40), (28, 52), (54, 54), (72, 52), (58, 62)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (32, 80)), ('m1', None), ('b1', (68, 80)), ('b2', (44, 66))], fly=0.7, hold=0.35)
d.mv('r5', arr[0], arr[2], (62, 64)); d.mv('r2', arr[2], arr[3], (32, 56))
t = arr[-1]; d.mv('b4', t - 0.6, t + 0.4, (50, 24)); t = d.pas(bb, t, rec(d, 'b4', t + 1.0), 1.0); d.carry(bb, 'b4', t, t + 0.5); ts = t
d.mv('r3', ts - 0.6, ts + 0.3, (52, 46))
tillbaka(d, ts + 0.6, ts + 2.2, [('b0', (34, 80)), ('b1', (66, 80)), ('b2', (50, 70)), ('r5', (58, 62)), ('r2', (28, 52)), ('r3', (54, 54))])
fp = [(0, 'Start: passning till målvakten', 'Uppbyggnad 2-1-3.'),
      (arr[1] - 0.2, 'Tillbaka till målvakten', 'Minst en gång – sedan framåt.'),
      (arr[3] - 0.2, 'Spelbar mellan motståndarna', 'Försvararna bara i mitten.'),
      (ts - 0.4, 'In i sista tredjedelen', 'Nu fritt spel.')]
finish(d, 'svb48372', 'speluppbyggnad-7-mot-7-via-mv-of-svb48372', ['Speluppbyggnad 7 mot 7', 'Via målvakten'], '7 mot 7 · 50–55 × 30–35 m', fp, 'SPELUPPBYGGNAD',
       tredjedelar(), [lab(arr[1] - 0.1, arr[1] + 0.9, (30, 90), 'VIA MV'), lab(ts, ts + 1.0, (72, 18), 'IN!')])
tva_mal()

# ============ svb48377 Speluppbyggnad 1-3 – fyra passningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(50, 74), (26, 44), (50, 50), (74, 44)], [''] * 4)
team(d, 'r', R, [(30, 24), (50, 20), (70, 24), (50, 40)], [''] * 4)
team(d, 'w', JK, [(8, 32), (8, 44), (8, 56), (8, 68)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (50, 72)), ('b1', (24, 46)), ('b2', (48, 30))], fly=0.7, hold=0.35)
d.mv('r3', arr[0], arr[1] + 0.3, (36, 44)); d.mv('r1', arr[1], arr[2] + 0.2, (50, 24))
t = arr[-1]; d.carry(bb, 'b2', t, t + 1.0); ts = t
tillbaka(d, t + 0.8, t + 2.2, [('b0', (50, 74)), ('b1', (26, 44)), ('b2', (50, 50)), ('r3', (50, 40)), ('r1', (50, 20))])
fp = [(0, 'Start: passning till målvakten', 'Uppbyggnad 1-3 mot 3-1.'),
      (arr[0], 'Fritt spel över hela planen', 'Spela framåt när det går.'),
      (arr[1], 'Hitta den främsta', 'Högst fyra passningar.'),
      (ts - 0.2, 'Framme på tre: 1 poäng', 'Vilande laget coachar.')]
finish(d, 'svb48377', 'speluppbyggnad-1-3-fyra-passningar-of-svb48377', ['Speluppbyggnad 1-3', 'Fyra passningar'], '4 mot 4 + 2 MV · 27,5 × 17,5 m', fp, 'SPELUPPBYGGNAD',
       plan(), counter([0.4] + arr[:-1] + [ts], (90, 50), '') + [lab(ts, ts + 1.0, (66, 22), '+1'), lab(0.3, 3.0, (8, 22), 'COACHAR')])
tva_mal()

# ============ svb48378 Speluppbyggnad 7 mot 7 – snabb kontring dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(34, 80), (66, 80), (50, 66), (26, 46), (50, 40), (74, 46)], [''] * 6)
team(d, 'r', R, [(58, 72), (36, 58), (52, 56), (68, 58), (40, 42), (60, 40)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.1), 0.7); d.carry(bb, 'b0', t, t + 0.4); t += 0.4
d.mv('r2', t - 0.4, t + 0.6, (44, 70)); tw = d.pas(bb, t, rec(d, 'r2', t + 0.6), 0.6); d.carry(bb, 'r2', tw, tw + 0.35); t = tw + 0.35
d.mv('r0', tw - 0.2, t + 0.5, (60, 80)); t = d.pas(bb, t, rec(d, 'r0', t + 0.6), 0.6); d.carry(bb, 'r0', t, t + 0.4); t += 0.4
d.mv('m1', t - 0.2, t + 0.4, (54, 94)); tg = shoot(d, bb, t + 0.05, (44, 101)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.3, tg + 2.2, [('r2', (52, 56)), ('r0', (58, 72)), ('m1', (50, 94))])
fp = [(0, 'Uppbyggnad 2-1-3', 'En försvarare får pressa högt.'),
      (tw - 0.4, 'Bollvinst i mitten', 'Tio sekunder börjar.'),
      (tw + 0.4, 'Spela framåt direkt', 'Avsluta snabbt.'),
      (tg - 0.2, 'Mål inom tio sekunder: 2 poäng', 'Anfallare: säkra uppbyggnaden.')]
finish(d, 'svb48378', 'speluppbyggnad-7-mot-7-kontring-of-svb48378', ['Speluppbyggnad 7 mot 7', 'Snabb kontring dubbelt'], '7 mot 7 · 50–55 × 30–35 m', fp, 'SPELUPPBYGGNAD',
       tredjedelar(), nedrakning(tw, tg, 10, (90, 50)) + [lab(tg, tg + 1.0, (26, 88), '+2')])
tva_mal()

# ============ svb55327 Speluppbyggnad mot högt försvar – via kanten ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(36, 84), (64, 84), (50, 70), (21, 62), (79, 64)], [''] * 5)
team(d, 'r', R, [(40, 72), (60, 74), (50, 56), (34, 52), (66, 52)], [''] * 5)
bb = d.newball(rec(d, 'm1', 0))
d.mv('r1', 0.6, 1.6, (62, 80)); t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7); d.carry(bb, 'b1', t, t + 0.35); t += 0.35
d.mv('b4', t - 0.4, t + 0.4, (80, 66)); t = d.pas(bb, t, rec(d, 'b4', t + 0.7), 0.7)
d.mv('b4', t, t + 1.4, (80, 44)); d.carry(bb, 'b4', t, t + 1.4); d.mv('r4', t, t + 1.4, (72, 48)); tk = t + 1.0; t += 1.4
d.mv('b2', t - 1.0, t + 0.2, (58, 42)); t = d.pas(bb, t, rec(d, 'b2', t + 0.7), 0.7); d.carry(bb, 'b2', t, t + 0.6)
tillbaka(d, t + 0.6, t + 2.2, [('b1', (64, 84)), ('b4', (79, 64)), ('b2', (50, 70)), ('r1', (60, 74)), ('r4', (66, 52))])
fp = [(0, 'Målvakten startar', 'Försvararna pressar högt.'),
      (1.4, 'Ut till kanten', 'Gör planen stor.'),
      (tk - 0.3, 'Via kanten till offensiv halva', '1 poäng.'),
      (tk + 0.6, 'Spela vidare', 'Progression: pressen startar i mitten.')]
finish(d, 'svb55327', 'speluppbyggnad-hogt-via-kanten-of-svb55327', ['Speluppbyggnad mot högt försvar', 'Via kanten'], 'Lag mot lag + 2 MV · 27 × 17 m', fp, 'SPELUPPBYGGNAD',
       plan() + [('line', [(26, 4), (26, 96)]), ('line', [(74, 4), (74, 96)])], [lab(tk, tk + 1.0, (90, 40), '+1')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
