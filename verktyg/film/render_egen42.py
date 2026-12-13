# Övningsfabrikens egna versioner, omgång 42. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb40608 Spelövning kontring – tio sekunder ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'r', R, [(28, 30), (44, 26), (62, 30), (76, 22), (52, 14)], [''] * 5)
team(d, 'b', B, [(36, 18), (60, 18), (38, 38), (68, 26), (52, 32), (50, 58)], ['', '', '', '', '', 'FW'])
bb = d.newball(rec(d, 'r1', 0))
d.mv('r0', 0.3, 1.0, (28, 28)); t = d.pas(bb, 0.4, rec(d, 'r0', 1.1), 0.7); d.carry(bb, 'r0', t, t + 0.3); t += 0.3
d.mv('b2', t - 0.4, t + 0.3, (36, 32)); tw = d.pas(bb, t, rec(d, 'b2', t + 0.4), 0.4); d.carry(bb, 'b2', tw, tw + 0.3); t = tw + 0.3
d.mv('b5', t - 0.4, t + 0.5, (46, 56)); t = d.pas(bb, t, rec(d, 'b5', t + 0.8), 0.8); d.carry(bb, 'b5', t, t + 0.35); tf = t; t += 0.35
for pid, q in [('b0', (36, 44)), ('b1', (60, 42)), ('b2', (34, 54)), ('b4', (52, 46)), ('b3', (70, 66))]: d.mv(pid, tw + 0.2, tw + 2.2, q)
t = d.pas(bb, t, rec(d, 'b3', t + 0.8), 0.8); d.mv('b3', t, t + 0.6, (64, 78)); d.carry(bb, 'b3', t, t + 0.6); t += 0.6
d.mv('m1', t, t + 0.4, (54, 94)); tg = shoot(d, bb, t + 0.05, (44, 101)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.3, tg + 2.0, [('b0', (36, 18)), ('b1', (60, 18)), ('b2', (38, 38)), ('b4', (52, 32)), ('b3', (68, 26)), ('b5', (50, 58))])
fp = [(0, 'Anfallande laget håller bollen', 'Avslut efter sju passningar.'),
      (tw - 0.3, 'Bryt – till forwarden', 'Tio sekunder börjar.'),
      (tf, 'Fyll på – hela laget flyttar upp', 'Till mittredjedelen.'),
      (tg - 0.2, 'Avslut inom tio sekunder: dubbelt', 'Mittlinjen är offsidelinje.')]
finish(d, 'svb40608', 'spelovning-kontring-tio-sek-of-svb40608', ['Spelövning kontring', 'Avslut inom tio sekunder'], 'Lag mot lag + 2 MV · 70 × 55 m', fp, 'KONTRING',
       tredjedelar(), nedrakning(tw, tg, 10, (90, 50)) + [lab(tg, tg + 1.2, (24, 88), '+2 POÄNG')])
tva_mal()

# ============ svb38510 Spel 7 mot 7 – blockar och räddningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 82), (50, 84), (70, 82), (34, 64), (66, 64), (50, 42)], [''] * 6)
team(d, 'r', R, [(32, 26), (50, 22), (68, 26), (40, 58), (60, 56), (52, 72)], [''] * 6)
bb = d.newball(rec(d, 'r4', 0))
d.mv('r5', 0.3, 1.0, (54, 70)); t = d.pas(bb, 0.4, rec(d, 'r5', 1.1), 0.7); d.carry(bb, 'r5', t, t + 0.3); t += 0.3
d.mv('b1', t - 0.6, t + 0.3, (53, 77)); tb = d.pas(bb, t, rec(d, 'b1', t + 0.3), 0.3)
d.mv('r3', tb - 0.4, tb + 0.4, (42, 76)); t = d.pas(bb, tb, rec(d, 'r3', tb + 0.55), 0.55)
d.mv('m1', t - 0.1, t + 0.3, (46, 94)); ts = d.pas(bb, t + 0.05, rec(d, 'm1', t + 0.45), 0.4); catch(d, bb, ts, 'm1', 0.6); hide(d, bb, ts + 0.65)
tillbaka(d, ts + 0.6, ts + 1.6, [('b1', (50, 84)), ('r3', (40, 58)), ('r5', (52, 72)), ('m1', (50, 95))])
fp = [(0, 'Spel 7 mot 7', 'Vanliga regler.'),
      (tb - 0.4, 'Gå på skytten – täck skottet', 'Blockerat skott: 1 poäng.'),
      (tb + 0.2, 'Retur!', 'Målvakt: rätt position.'),
      (ts - 0.1, 'Räddning: 1 poäng', 'Mål: 1 poäng till anfallarna.')]
finish(d, 'svb38510', 'spel-7-mot-7-block-raddning-of-svb38510', ['Spel 7 mot 7', 'Blockar och räddningar ger poäng'], 'Lag mot lag · 2 MV · 55 × 35 m', fp, 'FÖRSVARSSPEL',
       plan(), [lab(tb, tb + 0.9, (72, 82), 'BLOCK +1'), lab(ts, ts + 1.0, (30, 90), 'RÄDDNING +1')])
tva_mal()

# ============ svb38504 Tre zoners spel – på försvarssida inom fem sekunder ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 76), (50, 80), (70, 76), (36, 58), (64, 58), (30, 42), (72, 42)], [''] * 7)
team(d, 'r', R, [(40, 22), (60, 22), (44, 48), (58, 50)], [''] * 4)
bb = d.newball(rec(d, 'b1', 0))
arr = kedja(d, bb, 0.4, [('b4', (66, 56)), ('b6', (74, 38))], fly=0.7)
t = arr[-1]; d.mv('b6', t, t + 0.8, (74, 28)); d.carry(bb, 'b6', t, t + 0.8); ti = t + 0.5; t += 0.8
d.mv('r2', ti - 0.2, ti + 1.6, (46, 24)); d.mv('r3', ti - 0.2, ti + 1.6, (58, 30)); d.mv('r1', ti, ti + 1.0, (66, 24))
d.mv('b5', ti - 0.4, ti + 1.2, (36, 22)); t = d.pas(bb, t + 0.3, rec(d, 'b5', t + 1.2), 0.9)
d.mv('m2', t - 0.2, t + 0.3, (46, 6)); ts = d.pas(bb, t + 0.05, rec(d, 'm2', t + 0.45), 0.4); catch(d, bb, ts, 'm2', 0.6); hide(d, bb, ts + 0.65)
tillbaka(d, ts + 0.6, ts + 2.0, [('r2', (44, 48)), ('r3', (58, 50)), ('r1', (60, 22)), ('b5', (30, 42)), ('b6', (72, 42)), ('b4', (64, 58))])
fp = [(0, '7 mot 5', 'Två försvarare i mitten, två bak.'),
      (ti - 0.3, 'In i sista tredjedelen', 'Fem sekunder börjar.'),
      (ti + 0.6, 'Spring hem – kortaste vägen', 'Mellan bollen och målet.'),
      (ts - 0.1, 'På försvarssida i tid', 'För sent: målet räknas dubbelt.')]
finish(d, 'svb38504', 'tre-zoner-forsvarssida-fem-sek-of-svb38504', ['Tre zoners spel', 'På försvarssida inom fem sekunder'], '7 mot 5 + 2 MV · 55 × 35 m', fp, 'FÖRSVARSSPEL',
       tredjedelar(), nedrakning(ti, ts, 5, (90, 50)))
tva_mal()

# ============ svb38501 Komma på försvarssida om passerad ============
d = Drill(); BX = (36, 14, 64, 86)
team(d, 'a', B, [(57, 72), (44, 48), (56, 24)], [''] * 3); d.p('s0', '', B, (44, 92)); d.p('s1', '', B, (56, 92))
team(d, 'r', R, [(48, 76), (52, 50), (48, 26)], [''] * 3)
bb = d.newball(rec(d, 's0', 0))
d.mv('s0', 0.3, 1.0, (44, 82)); d.carry(bb, 's0', 0.3, 1.0)
d.mv('a0', 0.6, 1.4, (58, 72)); t = d.pas(bb, 1.05, rec(d, 'a0', 1.6), 0.55); d.carry(bb, 'a0', t, t + 0.3)
d.mv('r0', 1.2, 2.0, (54, 74)); d.mv('s1', 0.8, 2.4, (60, 64))
t = d.pas(bb, t + 0.3, rec(d, 's1', t + 0.9), 0.6); tp = t                                                     # r0 passerad
d.mv('s1', t, t + 0.9, (58, 56)); d.carry(bb, 's1', t, t + 0.9); t += 0.9
d.mv('r0', tp + 0.1, t + 0.5, (51, 53)); d.mv('r1', tp, t, (46, 46))
tw = d.pas(bb, t, rec(d, 'r0', t + 0.5), 0.5); d.carry(bb, 'r0', tw, tw + 0.3)
tu = d.pas(bb, tw + 0.3, (50, 97), 1.1); hide(d, bb, tu + 0.1)
tillbaka(d, tu, tu + 1.8, [('r0', (48, 76)), ('r1', (52, 50)), ('a0', (57, 72)), ('s0', (44, 92)), ('s1', (56, 92))])
fp = [(0, 'In i första zonen', '3 mot 1.'),
      (tp - 0.2, 'Passerad – spring hem direkt', 'Kortaste vägen.'),
      (tp + 0.8, 'På försvarssida i nästa zon', 'Jämna ut underläget.'),
      (tw - 0.1, 'Passerad och bryter: 2 poäng', 'Spela upp bollen bakåt.')]
finish(d, 'svb38501', 'forsvarssida-passerad-tva-poang-of-svb38501', ['Komma på försvarssida', 'Två poäng för brytning'], 'Anfall genom zoner · 21 × 12 m', fp, 'FÖRSVARSSPEL',
       [('box', *BX), ('line', [(36, 38), (64, 38)]), ('line', [(36, 62), (64, 62)])], [lab(tw, tw + 1.0, (74, 50), '+2')])

# ============ svb38500 Spel 7 mot 7 – direktavslut ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 76), (50, 80), (70, 76), (36, 56), (66, 52), (52, 34)], [''] * 6)
team(d, 'r', R, [(32, 20), (50, 18), (68, 20), (40, 40), (60, 40), (50, 62)], [''] * 6)
bb = d.newball(rec(d, 'b3', 0))
arr = kedja(d, bb, 0.4, [('b4', (70, 46))], fly=0.75)
t = arr[0]; d.mv('b4', t, t + 0.9, (76, 30)); d.carry(bb, 'b4', t, t + 0.9); t += 0.9
d.mv('b5', t - 0.8, t + 0.6, (54, 22)); d.mv('r1', t - 0.6, t + 0.4, (48, 14)); t = d.pas(bb, t, rec(d, 'b5', t + 0.7), 0.7)
d.mv('m2', t - 0.1, t + 0.3, (55, 6)); tg = d.pas(bb, t + 0.02, (43, -1), 0.4); hide(d, bb, tg + 0.3)
fp = [(0, 'Spel 7 mot 7', 'Rör dig in i skottläge.'),
      (arr[0], 'Bredd – driv framåt', 'Skytten kommer i fart.'),
      (t - 0.4, 'Direktavslut!', 'Första tillslaget.'),
      (tg - 0.2, 'Mål på direktavslut: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb38500', 'spel-7-mot-7-direktavslut-of-svb38500', ['Spel 7 mot 7', 'Direktavslut ger dubbelt'], 'Lag mot lag · 2 MV · 55 × 35 m', fp, 'AVSLUT',
       plan(), [lab(tg, tg + 1.2, (24, 12), '+2 POÄNG')])
tva_mal()

# ============ svb38387 Spel 7 mot 7 – bollvinst högt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'r', R, [(28, 18), (50, 16), (72, 18), (34, 36), (66, 36), (50, 46)], [''] * 6)
team(d, 'b', B, [(32, 74), (50, 78), (68, 74), (40, 54), (60, 54), (52, 28)], [''] * 6)
bb = d.newball(rec(d, 'm2', 0))
d.mv('r0', 0.3, 1.1, (26, 16)); t = d.pas(bb, 0.4, rec(d, 'r0', 1.2), 0.8); d.carry(bb, 'r0', t, t + 0.35); t += 0.35
d.mv('b5', 0.6, t, (40, 22)); d.mv('b3', 0.8, t + 0.5, (28, 40))
d.mv('r3', t - 0.5, t + 0.3, (24, 32)); t = d.pas(bb, t, rec(d, 'r3', t + 0.6), 0.6); d.carry(bb, 'r3', t, t + 0.2)
tw = win(d, bb, 'b3', 'r3', t + 0.2, lead=0.7)
d.mv('b3', tw, tw + 0.4, (30, 30)); d.carry(bb, 'b3', tw, tw + 0.4); d.mv('r3', tw, tw + 0.6, (20, 38)); t = tw + 0.4
d.mv('b5', t - 0.6, t + 0.5, (46, 16)); t = d.pas(bb, t, rec(d, 'b5', t + 0.6), 0.6)
d.mv('m2', t - 0.2, t + 0.3, (47, 6)); tg = shoot(d, bb, t + 0.05, (57, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Motståndarna bygger upp', 'Pressa tillsammans.'),
      (1.0, 'Styr mot kanten', 'Stäng passningen till mitten.'),
      (tw - 0.2, 'Bollvinst på deras planhalva: 1 poäng', 'Direkt – även utan mål.'),
      (tg - 0.2, 'Avsluta snabbt', 'Mål: 1 poäng till.')]
finish(d, 'svb38387', 'spel-7-mot-7-bollvinst-hogt-of-svb38387', ['Spel 7 mot 7', 'Bollvinst högt ger poäng'], 'Lag mot lag · 2 MV · 55 × 35 m', fp, 'FÖRSVARSSPEL',
       plan(), [lab(tw, tw + 1.0, (12, 30), '+1'), lab(tg, tg + 1.0, (76, 12), '+1')])
tva_mal()

# ============ svb38386 Spel målvakt till målvakt – sex passningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 80), (70, 80), (40, 62), (64, 58), (30, 38), (66, 30)], [''] * 6)
team(d, 'r', R, [(36, 22), (60, 20), (44, 44), (58, 48), (28, 54), (74, 44)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (28, 82)), ('b2', (40, 66)), ('b3', (66, 60)), ('b5', (70, 32)), ('b4', (32, 24))], fly=0.7, hold=0.3)
d.mv('r3', arr[1], arr[2] + 0.3, (60, 52)); d.mv('r5', arr[2], arr[3] + 0.3, (74, 38)); d.mv('r0', arr[3], arr[4] + 0.2, (38, 20))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.6), 0.6); catch(d, bb, tm, 'm2', 0.5); hide(d, bb, tm + 0.55)
tillbaka(d, tm + 0.4, tm + 1.8, [('b0', (30, 80)), ('b2', (40, 62)), ('b3', (64, 58)), ('b5', (66, 30)), ('b4', (30, 38)), ('r3', (58, 48)), ('r5', (74, 44)), ('r0', (36, 22))])
fp = [(0, 'Från målvakt till målvakt', 'Passera alla tredjedelar.'),
      (arr[1], 'Press först i mitten', 'Spelbar mellan motståndarna.'),
      (arr[3], 'Spela framåt när det går', 'Högst sex passningar.'),
      (tm - 0.1, 'Framme på sex passningar: 2 poäng', 'Bollvinst: försvararna anfaller.')]
finish(d, 'svb38386', 'malvakt-till-malvakt-sex-passningar-of-svb38386', ['Spel målvakt till målvakt', 'Sex passningar ger dubbelt'], '6 mot 6 + 2 MV · 55 × 35 m', fp, 'SPELUPPBYGGNAD',
       tredjedelar(), counter(arr + [tm], (90, 50), '') + [lab(tm, tm + 1.0, (70, 10), '+2')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
