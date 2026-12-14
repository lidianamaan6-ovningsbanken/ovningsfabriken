# Övningsfabrikens egna versioner, omgång 57. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb54 Spel 6 mot 6 – mål efter överlappning räknas dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 80), (70, 80), (50, 68), (26, 54), (72, 56), (50, 38)], [''] * 6)
team(d, 'r', R, [(36, 18), (68, 12), (58, 30), (38, 44), (64, 44), (50, 58)], [''] * 6)
bb = d.newball(rec(d, 'b2', 0))
t = d.pas(bb, 0.4, rec(d, 'b4', 1.1), 0.7); d.mv('b4', t, t + 0.8, (66, 50)); d.carry(bb, 'b4', t, t + 0.8)
d.mv('r4', 1.0, 1.9, (66, 45)); d.mv('b1', 0.8, 1.8, (82, 56)); d.mv('b1', 1.8, 2.8, (82, 34))
t = d.pas(bb, 2.0, rec(d, 'b1', 2.7), 0.7); d.mv('b1', t, t + 0.4, (80, 26)); d.carry(bb, 'b1', t, t + 0.4)
d.mv('b5', 2.0, 3.3, (48, 18)); t = d.pas(bb, t + 0.45, rec(d, 'b5', t + 1.1), 0.65)
d.mv('m2', t - 0.6, t, (54, 7)); tg = shoot(d, bb, t + 0.05, (42, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b1', (70, 80)), ('b4', (72, 56)), ('b5', (50, 38)), ('r4', (64, 44)), ('m2', (50, 6))])
fp = [(0, 'Spel 6 mot 6', 'Skapa överlappningar på kanten.'),
      (1.2, 'Utmana inåt', 'Ytterspelaren överlappar utanför.'),
      (2.6, 'Passa till överlapparen', 'Inlägg i fart.'),
      (tg - 0.2, 'Mål efter överlappning – två mål!', 'Övriga mål räknas enkelt.')]
finish(d, 'svb54', 'spel-6-mot-6-overlappning-dubbelt-of-svb54', ['Spel 6 mot 6', 'Mål efter överlappning räknas dubbelt'], '6 + MV mot 6 + MV · 50 × 60 m', fp, 'SMÅLAGSSPEL',
       plan(), [lab(1.6, 2.8, (90, 66), 'ÖVERLAPP'), lab(tg, tg + 1.4, (24, 12), '2 MÅL')])
tva_mal()

# ============ svb53 Överlappning med kantspelare – inlägg direkt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(20, 60), (76, 50), (40, 72), (60, 70), (44, 46), (58, 34)], [''] * 6)
team(d, 'r', R, [(20, 30), (80, 72), (40, 22), (60, 22), (46, 58), (62, 44)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b3', 1.1), 0.7); d.carry(bb, 'b3', t, t + 0.35)
t1 = d.pas(bb, t + 0.35, rec(d, 'b1', t + 1.05), 0.7)
d.mv('b3', 1.4, 2.0, (70, 58)); d.mv('b3', 2.0, 2.8, (82, 42)); d.mv('b3', 2.8, 3.4, (82, 28))
d.mv('b1', t1, t1 + 0.75, (70, 42)); d.carry(bb, 'b1', t1, t1 + 0.75); d.mv('r5', 1.6, t1 + 0.8, (64, 40))
t = d.pas(bb, t1 + 0.8, rec(d, 'b3', t1 + 1.35), 0.55)
d.mv('b5', 2.6, 4.1, (52, 16)); t = d.pas(bb, t + 0.05, rec(d, 'b5', t + 0.75), 0.7)
d.mv('m2', t - 0.6, t, (55, 7)); tg = shoot(d, bb, t + 0.05, (42, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b1', (76, 50)), ('b3', (60, 70)), ('b5', (58, 34)), ('r5', (62, 44)), ('m2', (50, 6))])
fp = [(0, 'Spel 4 mot 4 + kantspelare', 'Bollen ska ut till kanten.'),
      (t1 - 0.3, 'Ut till kantspelaren', 'En spelare överlappar.'),
      (t1 + 0.8, 'Inlägg direkt', 'Fyll straffområdet.'),
      (tg - 0.2, 'Mål på inlägg – två mål!', 'Spela ut till kanten igen.')]
finish(d, 'svb53', 'overlappning-kantspelare-inlagg-of-svb53', ['Överlappning med kantspelare', 'Inlägg direkt'], '4 + 2 + MV mot 4 + 2 + MV · 45 × 60 m', fp, 'INLÄGG',
       [('box', *BXF), ('line', [(16, 50), (84, 50)]), ('line', [(28, 4), (28, 96)]), ('line', [(72, 4), (72, 96)])],
       [lab(2.0, 3.0, (90, 66), 'ÖVERLAPP'), lab(tg, tg + 1.4, (24, 12), '2 MÅL')])
tva_mal()

# ============ svb51 Överlappning – avslut på konmål ============
d = Drill()
team(d, 'b', B, [(40, 86), (40, 64), (30, 96), (50, 96), (60, 96)], ['1', '2', '3', '', ''])
team(d, 'r', R, [(44, 40), (88, 50)], ['1', ''])
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7); d.mv('b1', t, t + 1.0, (46, 48)); d.carry(bb, 'b1', t, t + 1.0)
d.mv('r0', 0.8, 2.0, (46, 42)); d.mv('b0', 0.8, 2.0, (28, 60)); d.mv('b0', 2.0, 2.8, (26, 36))
t = d.pas(bb, 2.15, rec(d, 'b0', 2.8), 0.65); d.mv('b0', t, t + 0.8, (30, 20)); d.carry(bb, 'b0', t, t + 0.8)
tk = d.pas(bb, t + 0.85, (31, 2), 0.6); hide(d, bb, tk + 0.3)
b2 = ny_boll(d, tk + 0.4, rec(d, 'b2', tk + 0.4)); d.mv('b2', tk + 0.5, tk + 2.4, (36, 86)); d.carry(b2, 'b2', tk + 0.4, tk + 2.4)
tillbaka(d, tk, tk + 2.2, [('b0', (54, 96)), ('b1', (40, 64)), ('r0', (44, 40))])
fp = [(0, 'X2 utmanar O1', 'X1 överlappar.'),
      (2.0, 'Passa när försvararen kliver', 'Överlappa i fart.'),
      (t, 'Avsluta genom konmålet', 'Passa med kvalitet.'),
      (tk + 0.3, 'X1 ställer sig bakom X3', 'Byt försvarare efter en stund.')]
finish(d, 'svb51', 'overlappning-avslut-konmal-of-svb51', ['Överlappning', 'Avslut på konmål'], '2 mot 1 · 45 × 30 m', fp, 'AVSLUT',
       [('box', *BXF), ('cone', 26, 7), ('cone', 36, 7), ('cone', 64, 7), ('cone', 74, 7)], [lab(1.8, 3.0, (12, 50), 'ÖVERLAPP'), lab(tk, tk + 1.2, (46, 12), 'KONMÅL!')])

# ============ svb50 Väggspel ger poäng – med joker ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('j', 'J', JK, (54, 50))
team(d, 'b', B, [(28, 80), (72, 80), (40, 66), (24, 50), (76, 52), (62, 34)], [''] * 6)
team(d, 'r', R, [(36, 18), (64, 18), (52, 26), (34, 44), (66, 46), (58, 64)], [''] * 6)
bb = d.newball(rec(d, 'b2', 0))
d.mv('b2', 0.3, 1.0, (42, 58)); d.carry(bb, 'b2', 0.3, 1.0)
tj = d.pas(bb, 1.0, rec(d, 'j', 1.5), 0.5); d.carry(bb, 'j', tj, tj + 0.15)
d.mv('b2', 1.0, 2.2, (44, 34)); d.mv('r3', 1.2, 2.2, (32, 34))
t = d.pas(bb, tj + 0.15, rec(d, 'b2', 2.3), 2.3 - tj - 0.15); d.mv('b2', t, t + 0.6, (46, 24)); d.carry(bb, 'b2', t, t + 0.6)
d.mv('r2', t - 0.4, t + 0.6, (52, 20)); d.mv('m2', t, t + 0.6, (46, 7)); tg = shoot(d, bb, t + 0.65, (57, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b2', (40, 66)), ('r2', (52, 26)), ('r3', (34, 44)), ('m2', (50, 6))])
fp = [(0, 'Spel 6 mot 6 + joker', 'Jokern spelar med bollhållande lag.'),
      (tj - 0.2, 'Vägg via jokern', 'Jokern spelar direkt.'),
      (t - 0.2, 'Avsluta direkt efter väggen', 'Löp efter passningen.'),
      (tg - 0.2, 'Mål efter vägg – tre poäng!', 'Väggspel 1 p, mål 1 p.')]
finish(d, 'svb50', 'vaggspel-poang-med-joker-of-svb50', ['Väggspel ger poäng', 'Med joker'], '6 + MV mot 6 + MV + J · 50 × 40 m', fp, 'SMÅLAGSSPEL',
       plan(), [lab(2.3, 3.2, (24, 26), 'VÄGG +1'), lab(tg, tg + 1.4, (72, 12), '+3')])
tva_mal()

# ============ svb49 Väggspel i mittzonen – avslut inom fem sekunder ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('j0', 'J', JK, (20, 50)); d.p('j1', 'J', JK, (80, 48))
team(d, 'b', B, [(30, 64), (70, 64), (44, 56), (64, 44), (40, 34)], [''] * 5)
team(d, 'r', R, [(36, 48), (60, 56), (56, 36), (28, 34), (72, 30)], [''] * 5)
bb = d.newball(rec(d, 'b2', 0))
tj = d.pas(bb, 0.5, rec(d, 'j0', 1.1), 0.6); d.carry(bb, 'j0', tj, tj + 0.15)
d.mv('b2', 0.6, 1.7, (36, 40))
tv = d.pas(bb, tj + 0.15, rec(d, 'b2', 1.9), 1.9 - tj - 0.15); d.carry(bb, 'b2', tv, tv + 0.4)
d.mv('b4', 1.8, 3.0, (48, 14)); d.mv('r2', 2.0, 3.0, (56, 22))
t = d.pas(bb, tv + 0.4, rec(d, 'b4', tv + 1.1), 0.7); d.mv('m2', t - 0.6, t, (46, 7))
tg = shoot(d, bb, t + 0.05, (57, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b2', (44, 56)), ('b4', (40, 34)), ('r2', (56, 36)), ('m2', (50, 6))])
fp = [(0, 'Spel 5 mot 5 + två jokrar', 'Ingen i egen försvarszon.'),
      (tj - 0.2, 'Vägg i mittzonen', '+1 poäng.'),
      (tv, 'Fem sekunder till avslut', 'Spela framåt direkt.'),
      (tg - 0.2, 'Mål i tid!', 'Löp in i anfallszonen.')]
finish(d, 'svb49', 'vaggspel-mittzon-fem-sekunder-of-svb49', ['Väggspel i mittzonen', 'Avslut inom fem sekunder'], '5 + MV mot 5 + MV + 2 J · 80 × 40 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF), ('line', [(16, 27), (84, 27)]), ('line', [(16, 73), (84, 73)])],
       nedrakning(tv, tv + 2, 5, (90, 70)) + [lab(tv, tv + 1.0, (22, 36), '+1'), lab(tg, tg + 1.4, (72, 12), 'MÅL!')])
tva_mal()

# ============ svb47 Spelbredd och speldjup – tre konmål att välja på ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 80), (70, 80), (50, 64), (26, 50), (74, 52), (50, 42)], [''] * 6)
team(d, 'r', R, [(36, 16), (64, 16), (44, 26), (56, 26), (34, 40), (62, 60)], [''] * 6)
bb = d.newball(rec(d, 'b2', 0))
t = d.pas(bb, 0.4, rec(d, 'b5', 1.0), 0.6); d.carry(bb, 'b5', t, t + 0.35)
d.mv('r2', 0.6, 1.4, (46, 32)); d.mv('r3', 0.6, 1.4, (54, 32))
t = d.pas(bb, t + 0.35, rec(d, 'b4', t + 1.05), 0.7); d.mv('b4', t, t + 1.1, (76, 22)); d.carry(bb, 'b4', t, t + 1.1)
d.mv('r1', t, t + 1.0, (68, 18)); d.mv('m2', t + 0.5, t + 1.1, (54, 7))
tg = shoot(d, bb, t + 1.15, (44, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b4', (74, 52)), ('r1', (64, 16)), ('r2', (44, 26)), ('r3', (56, 26)), ('m2', (50, 6))])
G = [('cone', x, y) for x in (20, 28, 46, 54, 72, 80) for y in (30, 70)]
fp = [(0, 'Tre konmål per planhalva', 'Igenom ett konmål innan avslut.'),
      (1.0, 'Mitten är stängd', 'Byt sida.'),
      (t, 'Driv genom kantkonmålet', 'Nu får laget avsluta.'),
      (tg - 0.2, 'Mål!', 'Variant: extra poäng för konmålet.')]
finish(d, 'svb47', 'spelbredd-speldjup-tre-konmal-of-svb47', ['Spelbredd och speldjup', 'Tre konmål att välja på'], '6 + MV mot 6 + MV · 50 × 60 m', fp, 'SPELUPPBYGGNAD',
       plan() + G, [lab(1.0, 2.0, (50, 38), 'STÄNGT'), lab(t + 0.4, t + 1.4, (90, 36), 'KONMÅL'), lab(tg, tg + 1.2, (24, 12), 'MÅL!')])
tva_mal()

# ============ svb46 Väggspel – X2 väljer vägg eller vändning ============
d = Drill()
team(d, 'b', B, [(50, 88), (28, 56), (50, 10), (74, 48), (50, 96)], ['1', '2', '3', '4', '5'])
team(d, 'r', R, [(50, 48)], ['1'])
bb = d.newball(rec(d, 'b0', 0))
d.mv('b0', 0.3, 1.3, (50, 64)); d.carry(bb, 'b0', 0.3, 1.3); d.mv('r0', 0.6, 1.3, (50, 56))
t = d.pas(bb, 1.35, rec(d, 'b1', 1.9), 0.55)
d.mv('b0', 1.4, 2.4, (60, 40)); d.mv('r0', 1.6, 2.4, (54, 42))
d.mv('b1', t, t + 0.7, (32, 46)); d.carry(bb, 'b1', t, t + 0.7)
t3 = d.pas(bb, t + 0.75, rec(d, 'b2', t + 1.55), 0.8); d.carry(bb, 'b2', t3, t3 + 0.4)
d.mv('b0', 2.4, 4.4, (60, 4)); d.mv('b1', t3, t3 + 2.4, (40, 94))
d.mv('b2', t3 + 0.4, t3 + 1.6, (50, 30)); d.carry(bb, 'b2', t3 + 0.4, t3 + 1.6); d.mv('r0', t3, t3 + 1.4, (50, 46))
d.mv('b3', t3 + 0.4, t3 + 1.4, (70, 38)); d.carry(bb, 'b2', t3 + 1.6, t3 + 2.4)
fp = [(0, 'X1 utmanar O1', 'X2 gör sig spelbar.'),
      (1.3, 'Vägg med X2', 'Läs försvararen.'),
      (2.2, 'O1 följer X1 – X2 vänder', 'Passa X3 själv.'),
      (t3 + 0.4, 'X3 åt andra hållet', 'X4 gör sig spelbar.')]
finish(d, 'svb46', 'vaggspel-vagg-eller-vandning-of-svb46', ['Väggspel', 'X2 väljer vägg eller vändning'], '1 mot 1 + vägg · 25 × 15 m', fp, 'PASSNING',
       [('box', *BXF)], [lab(1.8, 2.8, (70, 52), 'FÖLJER'), lab(2.2, 3.2, (16, 40), 'VÄND')])

if __name__ == "__main__": render(C, sys.argv)
