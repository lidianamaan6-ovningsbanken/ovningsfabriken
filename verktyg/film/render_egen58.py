# Övningsfabrikens egna versioner, omgång 58. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb44 Mellan målvakterna – via korridoren ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(40, 76), (20, 58), (60, 70), (46, 50), (56, 30), (80, 44)], [''] * 6)
team(d, 'r', R, [(34, 66), (64, 58), (52, 42), (40, 24), (66, 34), (48, 84)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.0), 0.6); d.carry(bb, 'b0', t, t + 0.35)
t = d.pas(bb, t + 0.35, rec(d, 'b1', t + 1.0), 0.65); tk = t
d.mv('b1', t, t + 0.9, (20, 40)); d.carry(bb, 'b1', t, t + 0.9); d.mv('r0', t, t + 0.9, (32, 48))
t = d.pas(bb, t + 0.95, rec(d, 'b4', t + 1.75), 0.8); d.carry(bb, 'b4', t, t + 0.3)
tm = d.pas(bb, t + 0.3, rec(d, 'm2', t + 1.0), 0.7); catch(d, bb, tm, 'm2', 0.5); d.carry(bb, 'm2', tm + 0.5, tm + 2.2)
tillbaka(d, tm + 0.3, tm + 2.0, [('b1', (20, 58)), ('r0', (34, 66)), ('b0', (40, 76))])
fp = [(0, 'Målvakterna spelar med', 'Laget med boll.'),
      (tk - 0.3, 'Via korridoren', 'Korridorspelaren får inte pressas.'),
      (tk + 1.0, 'Spela framåt', 'När det öppnar sig.'),
      (tm - 0.2, 'Till andra målvakten – poäng!', 'Variant: minst fyra passningar.')]
finish(d, 'svb44', 'mellan-malvakterna-via-korridoren-of-svb44', ['Mellan målvakterna', 'Via korridoren'], '6 mot 6 + 2 MV · 50 × 60 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(28, 4), (28, 96)]), ('line', [(72, 4), (72, 96)])],
       [lab(tk, tk + 1.2, (8, 50), 'KORRIDOR'), lab(tm, tm + 1.4, (70, 12), '+1')])
tva_mal()

# ============ svb43 Byt yta – fem sekunder till bortre väggen ============
d = Drill()
d.p('w0', 'V', JK, (10, 72)); d.p('w1', 'V', JK, (90, 72)); d.p('w2', 'V', JK, (50, 2))
team(d, 'b', B, [(30, 88), (70, 86), (36, 62), (64, 60)], [''] * 4)
team(d, 'r', R, [(44, 78), (56, 70), (50, 54), (62, 84)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', None), ('w1', None), ('b3', None), ('b2', None)], fly=0.6, hold=0.3)
d.mv('r3', arr[0] - 0.4, arr[1], (72, 80)); d.mv('r1', arr[1] - 0.3, arr[2], (60, 66)); d.mv('r2', arr[2] - 0.3, arr[3], (44, 58))
t = arr[-1] + 0.3; tw = d.pas(bb, t, rec(d, 'w2', t + 1.3), 1.3); d.carry(bb, 'w2', tw, tw + 0.4)
for p, q in [('b0', (30, 36)), ('b1', (70, 34)), ('b3', (62, 14)), ('r0', (44, 30)), ('r1', (56, 22)), ('r2', (48, 12)), ('r3', (64, 34))]: d.mv(p, t + 0.2, t + 2.4, q)
d.mv('b2', t + 0.1, t + 1.9, (38, 14)); d.mv('w0', t + 0.2, t + 2.2, (10, 28)); d.mv('w1', t + 0.2, t + 2.2, (90, 28))
t = d.pas(bb, tw + 0.4, rec(d, 'b2', tw + 1.1), 0.7); d.carry(bb, 'b2', t, t + 1.2)
fp = [(0, 'Spel 4 mot 4 + tre väggar', 'Räkna passningarna.'),
      (arr[2], 'Fyra passningar', 'Fem sekunder till bortre väggen.'),
      (arr[-1] + 0.3, 'Byt yta snabbt', 'Väggarna på långsidorna följer med.'),
      (t - 0.2, 'Spelet fortsätter i nya ytan', 'Försvarare: stäng den långa bollen.')]
finish(d, 'svb43', 'byt-yta-fem-sekunder-bortre-vaggen-of-svb43', ['Byt yta', 'Fem sekunder till bortre väggen'], '4 mot 4 + 3 väggar · 40 × 30 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])],
       [lab(a, a + 0.6, (8, 90), str(i + 1)) for i, a in enumerate(arr)] + nedrakning(arr[-1], arr[-1] + 1, 5, (92, 50)))

# ============ svb38 Nio små mål – två mål i rad ger bonus ============
GT = [('cone', x + dx, y) for x in (30, 50, 70) for y in (24, 50, 76) for dx in (-3.5, 3.5)]
d = Drill()
d.p('j0', 'J', JK, (12, 50)); d.p('j1', 'J', JK, (88, 50))
team(d, 'b', B, [(30, 62), (36, 42), (66, 64), (60, 36), (50, 88)], [''] * 5)
team(d, 'r', R, [(42, 58), (58, 56), (40, 30), (78, 30), (50, 68)], [''] * 5)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b1', 0.2, 1.0, (30, 40)); t = d.pas(bb, 0.6, rec(d, 'b1', 1.3), 0.7); t1 = t
d.mv('b1', t, t + 1.0, (46, 36)); d.carry(bb, 'b1', t, t + 1.0); d.mv('r2', t, t + 1.0, (40, 30))
d.mv('b3', 1.4, 2.4, (68, 38)); t = d.pas(bb, t + 1.05, rec(d, 'b3', t + 1.7), 0.65); d.carry(bb, 'b3', t, t + 0.35)
d.mv('b2', t - 0.4, t + 0.4, (70, 62)); t2 = d.pas(bb, t + 0.35, rec(d, 'b2', t + 1.15), 0.8); d.carry(bb, 'b2', t2, t2 + 1.6)
d.mv('r1', t, t2 + 0.4, (62, 60)); tillbaka(d, t2 + 0.4, t2 + 1.6, [('b1', (36, 42)), ('b3', (60, 36)), ('r2', (40, 30))])
fp = [(0, 'Mål genom ett konmål', 'Till en medspelare som tar emot.'),
      (t1 - 0.2, 'Första målet', 'Byt mål snabbt.'),
      (t1 + 1.0, 'Hitta ett annat mål', 'Samma mål får inte användas igen.'),
      (t2 - 0.2, 'Två mål i rad – bonus!', 'Behåll bollen.')]
finish(d, 'svb38', 'nio-sma-mal-tva-i-rad-bonus-of-svb38', ['Nio små mål', 'Två mål i rad ger bonus'], '5 mot 5 + 2 J · 50 × 40 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)] + GT, [lab(t1, t1 + 1.0, (18, 34), 'MÅL 1'), lab(t2, t2 + 1.4, (84, 66), 'BONUS')])

# ============ svb37 Possession 8 mot 4 – åtta passningar ger poäng ============
d = Drill()
team(d, 'b', B, [(24, 84), (76, 84), (24, 16), (76, 16)], [''] * 4)
team(d, 'o', ORA, [(50, 92), (50, 8), (18, 50), (82, 50)], [''] * 4)
team(d, 'r', R, [(40, 64), (60, 64), (40, 36), (60, 36)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('o0', None), ('b1', None), ('o3', None), ('b3', None), ('o1', None), ('b2', None), ('o2', None), ('b0', None)], fly=0.55, hold=0.3)
mv = [('r0', (48, 76)), ('r1', (66, 74)), ('r1', (70, 56)), ('r3', (66, 28)), ('r2', (50, 26)), ('r2', (34, 28)), ('r0', (32, 50)), ('r0', (34, 70))]
for a, (p, q) in zip(arr, mv): d.mv(p, a - 0.45, a + 0.3, q)
d.carry(bb, 'b0', arr[-1], arr[-1] + 1.4)
tillbaka(d, arr[-1] + 0.3, arr[-1] + 1.4, [('r0', (40, 64)), ('r1', (60, 64)), ('r2', (40, 36)), ('r3', (60, 36))])
fp = [(0, 'Possession 8 mot 4', 'Två lag mot det tredje.'),
      (arr[1], 'Gör ytan stor', 'Spelbar i vinkel.'),
      (arr[4], 'Räkna högt', 'Åtta i rad ger poäng.'),
      (arr[-1] - 0.2, 'Åtta passningar – poäng!', 'Byt uppgift efter brytning.')]
finish(d, 'svb37', 'possession-8-mot-4-atta-passningar-of-svb37', ['Possession 8 mot 4', 'Åtta passningar ger poäng'], '8 mot 4 · 35 × 25 m', fp, 'PASSNING',
       [('box', *BXF)], [lab(a, a + 0.5, (50, 50), str(i + 1)) for i, a in enumerate(arr[:-1])] + [lab(arr[-1], arr[-1] + 1.4, (50, 50), '+1 POÄNG')])

# ============ svb35701 Futsal boxplay – snabbt mål i tomma målet ============
d = Drill()
d.p('m2', 'MV', MVC, (50, 6))
team(d, 'o', ORA, [(50, 74), (24, 56), (76, 56), (28, 30), (72, 30)], [''] * 5)
team(d, 'b', B, [(40, 42), (60, 42), (40, 24), (60, 24)], [''] * 4)
bb = d.newball(rec(d, 'o0', 0))
arr = kedja(d, bb, 0.4, [('o1', None), ('o3', (26, 34))], fly=0.6, hold=0.35)
d.mv('b0', arr[0] - 0.4, arr[0] + 0.4, (34, 46)); d.mv('b2', arr[1] - 0.5, arr[1] + 0.2, (34, 30))
tw = arr[-1] + 0.1; d.carry(bb, 'o3', arr[-1], tw); t = d.pas(bb, tw, rec(d, 'b2', tw + 0.25), 0.25)
d.mv('b2', t, t + 0.6, (38, 40)); d.carry(bb, 'b2', t, t + 0.6)
tg = d.pas(bb, t + 0.65, (50, 101), 1.4); hide(d, bb, tg + 0.3)
d.mv('o3', t, t + 1.4, (40, 54)); d.mv('o0', t, tg, (52, 88))
b2 = ny_boll(d, tg + 0.5, rec(d, 'm2', tg + 0.5)); d.carry(b2, 'm2', tg + 0.5, tg + 2.3)
tillbaka(d, tg + 0.4, tg + 2.2, [('o3', (28, 30)), ('o0', (50, 74)), ('b2', (40, 24)), ('b0', (40, 42))])
fp = [(0, 'Fem anfallare mot fyra', 'Försvarare: håll formen.'),
      (arr[0], 'Stäng mitten', 'Flytta med bollen.'),
      (tw - 0.1, 'Bollvinst!', 'Fem sekunder till tomma målet.'),
      (tg - 0.2, 'Mål – räknas dubbelt!', 'Lagen byter uppgift.')]
finish(d, 'svb35701', 'futsal-boxplay-tomma-malet-of-svb35701', ['Futsal boxplay', 'Snabbt mål i tomma målet'], '5 mot 4 + MV · 20 × 20 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF)], nedrakning(tw, tw + 1.5, 5, (90, 60)) + [lab(tw, tw + 1.0, (16, 24), 'BOLLVINST'), lab(tg, tg + 1.4, (70, 90), '2 MÅL')])
tva_mal()

# ============ svb35768 Futsal tåpaj – vändning runt konen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 6)); d.p('m2', 'MV', MVC, (90, 10))
team(d, 'b', B, [(30, 86), (70, 86), (30, 92), (70, 92), (30, 98), (70, 98)], ['1', '2', '3', '4', '5', '6'])
bb = d.newball(rec(d, 'b0', 0))
d.mv('b0', 0.3, 1.6, (36, 46)); d.carry(bb, 'b0', 0.3, 1.6)
d.mv('b0', 1.6, 2.0, (44, 40)); d.carry(bb, 'b0', 1.6, 2.0); d.mv('b0', 2.0, 2.4, (44, 32)); d.carry(bb, 'b0', 2.0, 2.4)
d.mv('m1', 1.8, 2.5, (46, 7)); tg = shoot(d, bb, 2.45, (56, -1)); hide(d, bb, tg + 0.3)
d.mv('b0', tg, tg + 2.2, (64, 99))
b2 = ny_boll(d, 2.6, rec(d, 'b1', 2.6)); d.mv('b1', 2.8, 4.4, (62, 50)); d.carry(b2, 'b1', 2.6, 4.4); d.carry(b2, 'b1', 4.4, 5.2)
d.mv('b2', tg, tg + 0.8, (30, 86)); d.mv('m1', tg + 0.4, tg + 1.0, (50, 6))
fp = [(0, 'Driv med sulan', 'Fram till konen.'),
      (1.5, 'Vänd runt konen', 'Tätt, med sulan.'),
      (2.3, 'Tåpaj!', 'Avsluta innan målvakten är klar.'),
      (tg + 0.3, 'Nästa från andra ledet', 'Byt målvakt efter tre avslut.')]
finish(d, 'svb35768', 'futsal-tapaj-vandning-konen-of-svb35768', ['Futsal tåpaj', 'Vändning runt konen'], '1 mot MV · 20 × 20 m', fp, 'AVSLUT',
       [('box', *BXF), ('cone', 40, 42), ('cone', 60, 42)], [lab(1.5, 2.5, (22, 38), 'VÄND'), lab(tg, tg + 1.2, (70, 12), 'MÅL!')])
ett_mal(0)

# ============ svb35798 Futsal possession – fem passningar ger poäng ============
d = Drill()
team(d, 'b', B, [(26, 78), (72, 80), (50, 60), (24, 30), (74, 28)], [''] * 5)
team(d, 'r', R, [(40, 70), (60, 72), (36, 44), (62, 46), (50, 24)], [''] * 5)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b2', (46, 58)), ('b1', None), ('b4', (76, 32)), ('b3', None), ('b0', (24, 70))], fly=0.65, hold=0.3)
mv = [('r0', (40, 62)), ('r1', (64, 76)), ('r3', (68, 38)), ('r4', (40, 26)), ('r2', (30, 58))]
for a, (p, q) in zip(arr, mv): d.mv(p, a - 0.5, a + 0.3, q)
t = arr[-1] + 0.3; tw = d.pas(bb, t, rec(d, 'r0', t + 0.5), 0.5)
d.mv('r0', tw - 0.4, tw + 0.1, (42, 60)); d.carry(bb, 'r0', tw, tw + 0.5)
for p, q in [('b0', (34, 62)), ('b2', (46, 50)), ('b3', (36, 46))]: d.mv(p, tw, tw + 0.9, q)
d.mv('r0', tw + 0.5, tw + 1.4, (54, 48)); d.carry(bb, 'r0', tw + 0.5, tw + 1.6)
fp = [(0, 'Futsal 5 mot 5', 'Behåll bollen inom laget.'),
      (arr[1], 'Spelbar i vinkel', 'Räkna högt.'),
      (arr[-1] - 0.2, 'Fem passningar – poäng!', 'Första tillslaget när det går.'),
      (tw - 0.2, 'Bollförlust – press direkt', 'Hela laget jagar.')]
finish(d, 'svb35798', 'futsal-possession-fem-passningar-of-svb35798', ['Futsal possession', 'Fem passningar ger poäng'], '5 mot 5 · 20 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], [lab(a, a + 0.6, (90, 90), str(i + 1)) for i, a in enumerate(arr)] + [lab(arr[-1], arr[-1] + 1.0, (50, 92), '+1'), lab(tw, tw + 1.2, (22, 56), 'PRESS')])

if __name__ == "__main__": render(C, sys.argv)
