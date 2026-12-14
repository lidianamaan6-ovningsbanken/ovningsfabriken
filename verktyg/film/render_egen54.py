# Övningsfabrikens egna versioner, omgång 54. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb1551 Spelbarhet – försvararen får vinna bollen ============
d = Drill()
team(d, 'b', B, [(24, 84), (30, 56), (76, 84), (70, 58), (24, 12), (34, 34), (76, 12), (66, 32)], [''] * 8)
team(d, 'r', R, [(34, 62), (64, 50), (40, 28), (60, 26)], [''] * 4)
ba = d.newball(rec(d, 'b0', 0)); bbb = d.newball(rec(d, 'b2', 0)); bc = d.newball(rec(d, 'b4', 0)); bd = d.newball(rec(d, 'b6', 0))
d.mv('b1', 0.3, 1.2, (22, 46)); d.mv('b1', 1.2, 1.9, (36, 60)); d.mv('r0', 0.3, 1.4, (28, 52)); d.mv('r0', 1.4, 2.2, (32, 54))
d.carry(ba, 'b0', 0, 1.9); t = d.pas(ba, 1.9, rec(d, 'b1', 2.6), 0.7); d.carry(ba, 'b1', t, t + 0.6)
t = d.pas(ba, t + 0.6, rec(d, 'b0', t + 1.3), 0.7); d.carry(ba, 'b0', t, 7.2)
d.carry(bbb, 'b2', 0, 3.0); d.mv('b3', 1.0, 2.6, (74, 52)); d.mv('r1', 2.2, 3.4, (72, 64))
tw = d.pas(bbb, 3.0, rec(d, 'r1', 3.5), 0.5); d.mv('r1', tw, tw + 1.2, (68, 72)); d.carry(bbb, 'r1', tw, tw + 1.2); d.carry(bbb, 'r1', tw + 1.2, 7.2)
d.mv('b3', tw, tw + 1.2, (62, 52))
d.carry(bc, 'b4', 0, 4.2); d.mv('b5', 2.4, 3.4, (26, 38)); d.mv('b5', 3.4, 4.0, (40, 36)); d.mv('r2', 2.6, 4.2, (34, 30))
t = d.pas(bc, 4.2, rec(d, 'b5', 4.9), 0.7); d.carry(bc, 'b5', t, 7.2)
d.mv('b7', 4.0, 5.0, (72, 36)); d.carry(bd, 'b6', 0, 7.2)
fp = [(0, 'Gör dig spelbar', 'Försvararen täcker.'),
      (1.7, 'Fri – passa nu', 'Passa i rätt ögonblick.'),
      (tw - 0.2, 'Bruten passning', 'Försvararen och anfallaren byter roll.'),
      (4.6, 'Nästa par', 'Byt uppgifter efter en stund.')]
finish(d, 'svb1551', 'spelbarhet-forsvararen-vinner-bollen-of-svb1551', ['Spelbarhet', 'Försvararen får vinna bollen'], '4 + 4 mot 4 · 30 × 25 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], [lab(1.8, 2.8, (42, 66), 'FRI'), lab(tw, tw + 1.4, (84, 70), 'BYT')])

# ============ svb1552 Spel 4 mot 3 – poäng efter sex passningar ============
d = Drill()
team(d, 'b', B, [(24, 80), (76, 78), (74, 22), (26, 24)], [''] * 4)
team(d, 'r', R, [(46, 62), (58, 44), (40, 38), (92, 50)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', None), ('b2', None), ('b3', None), ('b0', None), ('b1', None), ('b2', None)], fly=0.8, hold=0.35)
mov = [('r0', (60, 66)), ('r1', (64, 40)), ('r2', (44, 30)), ('r0', (40, 60)), ('r1', (62, 56)), ('r2', (56, 32))]
for a, (p, q) in zip(arr, mov): d.mv(p, a - 0.5, a + 0.4, q)
d.carry(bb, 'b2', arr[-1], arr[-1] + 1.6)
tillbaka(d, arr[-1] + 0.3, arr[-1] + 1.6, [('r0', (46, 62)), ('r1', (58, 44)), ('r2', (40, 38))])
fp = [(0, 'Spel 4 mot 3', 'Försvararna har nummer 1 som avbytare.'),
      (arr[1], 'Gör ytan stor', 'Spelavstånd och vinkel.'),
      (arr[3], 'Räkna högt', 'Sex i rad ger poäng.'),
      (arr[-1] - 0.2, 'Sex passningar – poäng!', 'Bollvinst: nummer 1 byts.')]
finish(d, 'svb1552', 'spel-4-mot-3-sex-passningar-of-svb1552', ['Spel 4 mot 3', 'Poäng efter sex passningar'], '4 mot 3 · 25 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], [lab(a, a + 0.8, (50, 92), str(i + 1)) for i, a in enumerate(arr[:-1])] + [lab(arr[-1], arr[-1] + 1.4, (50, 92), '+1 POÄNG')])

# ============ svb1553 Speldjup – med passiv försvarare i mitten ============
d = Drill()
team(d, 'b', B, [(44, 50), (58, 42), (36, 90), (64, 90), (36, 10), (64, 10)], ['1', '2', '3', '4', '5', '6'])
team(d, 'o', ORA, [(50, 34)], [''])
bb = d.newball(rec(d, 'b2', 0))
d.mv('b0', 0.3, 1.1, (40, 70)); d.mv('b0', 1.1, 2.3, (44, 56)); d.mv('o0', 0.8, 2.4, (50, 48))
d.mv('b1', 0.4, 1.3, (56, 62)); t = d.pas(bb, 1.2, rec(d, 'b1', 1.9), 0.7); d.carry(bb, 'b1', t, t + 0.3); t += 0.3
t = d.pas(bb, t, rec(d, 'b0', t + 0.6), 0.6); d.carry(bb, 'b0', t, t + 0.35); t1 = t + 0.35
d.mv('b3', t1 - 0.6, t1 + 0.8, (66, 64)); t = d.pas(bb, t1, rec(d, 'b3', t1 + 0.8), 0.8); d.carry(bb, 'b3', t, t + 0.35); t4 = t + 0.35
t = d.pas(bb, t4, rec(d, 'b4', t4 + 1.1), 1.1); d.mv('b4', t, t + 1.4, (38, 18)); d.carry(bb, 'b4', t, t + 1.4); d.carry(bb, 'b4', t + 1.4, t + 2.0)
d.mv('b3', t4, t4 + 2.8, (78, 22)); d.mv('b2', t4, t4 + 1.6, (64, 90))
fp = [(0, 'X1 möter men får ingen boll', 'Passiv försvarare i mitten.'),
      (1.2, 'Via X2 tillbaka till X1', 'Kolla över axeln.'),
      (t1 - 0.2, 'Spela framför X4', 'X4 spelar vidare till X5.'),
      (t - 0.4, 'Ny start från X5 och X6', 'Byt spelare i mitten.')]
finish(d, 'svb1553', 'speldjup-passiv-forsvarare-of-svb1553', ['Speldjup', 'Med passiv försvarare i mitten'], '6 + 1 passiv · 35 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], [lab(0.6, 1.8, (22, 70), 'MÖT'), lab(1.6, 3.0, (64, 36), 'PASSIV'), lab(t1, t1 + 1.0, (80, 70), 'DJUP')])

# ============ svb1555 Uppflyttning 6 mot 6 – ta emot bakom linjen ============
d = Drill()
team(d, 'b', B, [(30, 76), (70, 76), (50, 66), (28, 56), (72, 54), (50, 40)], [''] * 6)
team(d, 'r', R, [(36, 24), (64, 24), (50, 32), (34, 44), (66, 40), (50, 56)], [''] * 6)
bb = d.newball(rec(d, 'b2', 0))
t = d.pas(bb, 0.5, rec(d, 'b4', 1.2), 0.7); d.mv('b4', t, t + 0.8, (74, 44)); d.carry(bb, 'b4', t, t + 0.8); t += 0.8
tillbaka(d, 0.5, 2.6, [('b0', (30, 46)), ('b1', (64, 48)), ('b2', (50, 50)), ('b3', (28, 36)), ('b5', (46, 26))])
d.mv('r4', 1.0, 2.0, (68, 50)); d.mv('r5', 0.6, 2.4, (54, 62))
t = d.pas(bb, t, rec(d, 'b5', t + 0.7), 0.7); d.carry(bb, 'b5', t, t + 0.3); t += 0.3
d.mv('b3', 2.6, 3.9, (30, 8)); d.mv('r0', 2.8, 3.9, (34, 14))
tz = d.pas(bb, t, rec(d, 'b3', t + 0.9), 0.9); d.carry(bb, 'b3', tz, tz + 2.0)
tillbaka(d, tz + 0.6, tz + 2.0, [('b5', (46, 30)), ('r0', (36, 24))])
fp = [(0, 'Spel 6 mot 6', 'Zon bakom varje mållinje.'),
      (1.2, 'Flytta upp tillsammans', 'Hela laget förbi mittlinjen.'),
      (t - 0.3, 'Spelbar på djupet', 'Löp in i zonen.'),
      (tz - 0.2, 'Mottagen bakom linjen – poäng!', 'Bara om alla har flyttat upp.')]
finish(d, 'svb1555', 'uppflyttning-ta-emot-bakom-linjen-of-svb1555', ['Uppflyttning 6 mot 6', 'Ta emot bakom linjen'], '6 mot 6 · 50 × 40 m', fp, 'SPELUPPBYGGNAD',
       plan() + [('line', [(16, 12), (84, 12)]), ('line', [(16, 88), (84, 88)])], [lab(2.0, 3.2, (88, 54), 'ALLA UPP'), lab(tz, tz + 1.4, (18, 6), 'POÄNG')])

# ============ svb1556 Uppflyttning – mittmålet ger två poäng ============
d = Drill()
team(d, 'b', B, [(30, 70), (70, 72), (50, 64), (28, 58), (72, 58), (50, 44)], [''] * 6)
team(d, 'r', R, [(28, 16), (72, 14), (40, 22), (62, 30), (40, 56), (64, 48)], [''] * 6)
bb = d.newball(rec(d, 'b2', 0))
tillbaka(d, 0.5, 2.5, [('b0', (30, 44)), ('b1', (70, 46)), ('b3', (26, 36)), ('b4', (74, 34)), ('b5', (50, 30))])
d.mv('b2', 0.4, 1.4, (50, 52)); d.carry(bb, 'b2', 0.4, 1.4)
t = d.pas(bb, 1.6, rec(d, 'b3', 2.3), 0.7); d.carry(bb, 'b3', t, t + 0.35); t += 0.35
d.mv('r2', 1.6, 3.0, (42, 20))
t = d.pas(bb, t, rec(d, 'b5', t + 0.7), 0.7); d.mv('b5', t, t + 0.6, (50, 20)); d.carry(bb, 'b5', t, t + 0.6)
d.mv('r2', t, t + 0.6, (44, 16)); tg = shoot(d, bb, t + 0.65, (50, 3)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.5, rec(d, 'r2', tg + 0.5)); d.carry(b2, 'r2', tg + 0.5, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b5', (50, 44)), ('b3', (28, 58)), ('b0', (30, 70)), ('b1', (70, 72)), ('b4', (72, 58))])
G = [('cone', x, y) for x in (22, 30, 46, 54, 70, 78) for y in (5, 95)]
fp = [(0, 'Tre små mål per lag', 'Mittmålet ger två poäng.'),
      (0.8, 'Flytta upp tillsammans', 'Hela laget på offensiv halva.'),
      (t - 0.4, 'Hitta mittmålet', 'Byt sida om mitten är stängd.'),
      (tg - 0.2, 'Mål i mitten – två poäng!', 'Försvara mitten först.')]
finish(d, 'svb1556', 'uppflyttning-mittmalet-tva-poang-of-svb1556', ['Uppflyttning', 'Mittmålet ger två poäng'], '6 mot 6 · 50 × 40 m', fp, 'SPELUPPBYGGNAD',
       plan() + G, [lab(2.0, 3.2, (88, 50), 'ALLA UPP'), lab(tg, tg + 1.4, (66, 10), '+2')])

# ============ svb1557 Spelvändning – driv genom konporten ============
d = Drill()
team(d, 'b', B, [(30, 88), (46, 72), (22, 58), (80, 62), (80, 20), (22, 16)], ['1', '2', '3', '4', '5', '6'])
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', None), ('b0', None)], fly=0.6, hold=0.35)
d.mv('b1', arr[1], arr[1] + 1.0, (34, 68))
arr2 = kedja(d, bb, arr[1] + 0.35, [('b2', None), ('b1', None)], fly=0.7, hold=0.35)
t = arr2[-1] + 0.35; t = d.pas(bb, t, rec(d, 'b3', t + 1.1), 1.1)
d.mv('b3', t, t + 1.0, (80, 38)); d.carry(bb, 'b3', t, t + 1.0); tp = t + 1.0
t = d.pas(bb, tp, rec(d, 'b4', tp + 0.6), 0.6); d.carry(bb, 'b4', t, t + 0.35); t += 0.35
t = d.pas(bb, t, rec(d, 'b5', t + 1.2), 1.2); d.carry(bb, 'b5', t, t + 1.6)
tillbaka(d, tp, tp + 1.6, [('b3', (80, 62)), ('b1', (46, 72))])
fp = [(0, 'Vägg mellan X1 och X2', 'Sedan till X3.'),
      (arr2[0], 'X2 ger understöd', 'Snett bakom.'),
      (arr2[1], 'Vänd spelet till X4', 'Öppna kroppen.'),
      (tp - 0.8, 'Driv genom konporten', 'Första touch framåt – sedan X5 till X6.')]
finish(d, 'svb1557', 'spelvandning-driv-konporten-of-svb1557', ['Spelvändning', 'Driv genom konporten'], '6 spelare · 50 × 40 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('cone', 72, 46), ('cone', 88, 46)], [lab(arr2[1], arr2[1] + 1.2, (50, 54), 'VÄND'), lab(tp - 0.8, tp + 0.4, (66, 30), 'KONPORT')])

# ============ svb1558 Spelvändning 6 mot 6 – dubbla mål via båda korridorerna ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(20, 60), (80, 50), (40, 74), (60, 76), (44, 46), (56, 30)], [''] * 6)
team(d, 'r', R, [(20, 30), (80, 72), (40, 20), (64, 12), (46, 58), (62, 40)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b2', None), ('b0', None), ('b4', None)], fly=0.7, hold=0.35)
d.mv('r4', arr[0], arr[2], (40, 54)); t = arr[-1] + 0.35
t = d.pas(bb, t, rec(d, 'b1', t + 1.0), 1.0); d.mv('b1', t, t + 0.9, (80, 30)); d.carry(bb, 'b1', t, t + 0.9); t1 = t
d.mv('b5', t, t + 0.9, (54, 18)); d.mv('r5', t1 - 0.6, t + 0.9, (68, 34))
t = d.pas(bb, t + 0.9, rec(d, 'b5', t + 1.6), 0.7); d.mv('m2', t - 0.5, t + 0.2, (46, 7))
tg = shoot(d, bb, t + 0.1, (40, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b1', (80, 50)), ('b5', (56, 30)), ('r5', (62, 40)), ('r4', (46, 58)), ('m2', (50, 6))])
fp = [(0, 'Två fasta korridorspelare', 'De får inte pressas.'),
      (arr[1] - 0.2, 'Första korridoren', 'Spelbar inne i planen.'),
      (t1 - 0.3, 'Byt sida till andra korridoren', 'Båda har haft bollen.'),
      (tg - 0.2, 'Mål – räknas dubbelt!', 'Övriga mål räknas enkelt.')]
finish(d, 'svb1558', 'spelvandning-6-mot-6-dubbla-mal-of-svb1558', ['Spelvändning 6 mot 6', 'Dubbla mål via båda korridorerna'], '6 + MV mot 6 + MV · 50 × 60 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)]), ('line', [(28, 4), (28, 96)]), ('line', [(72, 4), (72, 96)])],
       [lab(arr[1], arr[1] + 1.0, (8, 70), '1'), lab(t1, t1 + 1.0, (92, 40), '2'), lab(tg, tg + 1.4, (70, 12), '2 MÅL')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
