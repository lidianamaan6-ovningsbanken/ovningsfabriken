# Övningsfabrikens egna versioner, omgång 56. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb48 Väggspel och avslut – försvararen jagar ============
d = Drill()
d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(40, 84), (70, 44), (34, 94), (46, 94)], ['1', '2', '', ''])
team(d, 'r', R, [(44, 44)], ['1'])
bb = d.newball(rec(d, 'b0', 0))
d.mv('b0', 0.3, 1.6, (44, 58)); d.carry(bb, 'b0', 0.3, 1.6); d.mv('r0', 0.6, 1.6, (46, 48))
t = d.pas(bb, 1.65, rec(d, 'b1', 2.2), 0.55); d.carry(bb, 'b1', t, t + 0.2)
d.mv('b0', 1.65, 2.9, (52, 26)); d.mv('r0', 2.0, 3.4, (52, 34))
t = d.pas(bb, t + 0.2, rec(d, 'b0', 2.9), 2.9 - t - 0.2); d.mv('b0', t, t + 0.5, (50, 20)); d.carry(bb, 'b0', t, t + 0.5)
d.mv('m2', t, t + 0.5, (46, 7)); tg = shoot(d, bb, t + 0.55, (58, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.4, tg + 2.2, [('b0', (34, 94)), ('r0', (44, 44)), ('m2', (50, 6))])
fp = [(0, 'X1 utmanar O1', 'Utmana i fart.'),
      (1.5, 'Vägg med X2', 'Passa när försvararen kliver.'),
      (2.4, 'Försvararen jagar', 'Ta emot i löpriktningen.'),
      (tg - 0.2, 'Mål!', 'Gå till motsatt led.')]
finish(d, 'svb48', 'vaggspel-avslut-forsvararen-jagar-of-svb48', ['Väggspel och avslut', 'Försvararen jagar'], '1 mot 1 + vägg + MV · 40 × 25 m', fp, 'AVSLUT',
       [('box', *BXF)], [lab(1.7, 2.7, (82, 52), 'VÄGG'), lab(2.4, 3.4, (68, 36), 'JAGA'), lab(tg, tg + 1.2, (72, 12), 'MÅL!')])
ett_mal(0)

# ============ svb42 Spelbredd och speldjup – djupledspassning genom port ============
d = Drill()
team(d, 'b', B, [(24, 74), (40, 86), (46, 56), (60, 10), (36, 94), (44, 94)], ['1', '2', '3', '4', '', ''])
bb = d.newball(rec(d, 'b1', 0))
d.mv('b0', 0.2, 1.0, (18, 66))
t = d.pas(bb, 0.6, rec(d, 'b0', 1.3), 0.7); d.carry(bb, 'b0', t, t + 0.3)
t = d.pas(bb, t + 0.3, rec(d, 'b1', t + 0.9), 0.6); d.carry(bb, 'b1', t, t + 0.35); tp = t + 0.35
d.mv('b2', tp - 0.7, tp + 1.0, (64, 30))
t = d.pas(bb, tp, rec(d, 'b2', tp + 1.0), 1.0); d.carry(bb, 'b2', t, t + 0.35); t3 = t
t = d.pas(bb, t + 0.35, rec(d, 'b3', t + 1.05), 0.7); d.carry(bb, 'b3', t, t + 1.4)
tillbaka(d, t3, t3 + 1.6, [('b1', (24, 74)), ('b0', (46, 56)), ('b4', (40, 86))])
d.mv('b2', t, t + 1.4, (70, 12))
fp = [(0, 'X1 erbjuder spelbredd', 'Gör planen bred.'),
      (1.3, 'Tillbaka till X2', 'Tillbakaspel med kvalitet.'),
      (tp - 0.2, 'Djupledspassning genom porten', 'X3 löper i tid.'),
      (t3, 'X3 till X4', 'Rotera: X2 till X1, X1 till X3.')]
finish(d, 'svb42', 'spelbredd-speldjup-genom-port-of-svb42', ['Spelbredd och speldjup', 'Djupledspassning genom port'], '12 spelare · 45 × 30 m', fp, 'PASSNING',
       [('box', *BXF), ('cone', 52, 46), ('cone', 62, 46)], [lab(0.4, 1.6, (8, 58), 'BREDD'), lab(tp, tp + 1.2, (76, 46), 'PORT')])

# ============ svb39 Spel 6 mot 6 – fem passningar ger dubbla mål ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 80), (70, 80), (50, 66), (24, 52), (76, 50), (50, 36)], [''] * 6)
team(d, 'r', R, [(36, 18), (64, 18), (50, 26), (38, 42), (62, 40), (50, 54)], [''] * 6)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b2', (48, 70)), ('b1', None), ('b4', (76, 46)), ('b3', (22, 40)), ('b5', (46, 30))], fly=0.75, hold=0.35)
d.mv('r5', arr[0] - 0.5, arr[1], (58, 62)); d.mv('r4', arr[2] - 0.6, arr[2] + 0.3, (68, 40)); d.mv('r3', arr[3] - 0.6, arr[3] + 0.3, (30, 40))
d.mv('r2', arr[4] - 0.6, arr[4] + 0.2, (56, 28))
t = arr[-1]; d.mv('b5', t, t + 0.6, (44, 20)); d.carry(bb, 'b5', t, t + 0.6); d.mv('m2', t, t + 0.6, (46, 7))
tg = shoot(d, bb, t + 0.65, (58, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b5', (50, 36)), ('b3', (24, 52)), ('b4', (76, 50)), ('b2', (50, 66)), ('r2', (50, 26)), ('r3', (38, 42)), ('r4', (62, 40)), ('r5', (50, 54)), ('m2', (50, 6))])
fp = [(0, 'Spel 6 mot 6', 'Räkna passningarna högt.'),
      (arr[1], 'Spelbar för bollhållaren', 'Lagom spelavstånd.'),
      (arr[4] - 0.2, 'Fem passningar!', 'Nu räknas målet dubbelt.'),
      (tg - 0.2, 'Mål – två mål!', 'Ta chansen när den kommer.')]
finish(d, 'svb39', 'spel-6-mot-6-fem-passningar-of-svb39', ['Spel 6 mot 6', 'Fem passningar ger dubbla mål'], '6 + MV mot 6 + MV · 50 × 40 m', fp, 'SMÅLAGSSPEL',
       plan(), [lab(a, a + 0.8, (90, 70), str(i + 1)) for i, a in enumerate(arr)] + [lab(tg, tg + 1.4, (72, 12), '2 MÅL')])
tva_mal()

# ============ svb36 Spel 4 mot 2 i nio rutor – byt ruta efter passningen ============
X1, X2 = 16 + 68 / 3, 16 + 136 / 3; Y1, Y2 = 4 + 92 / 3, 4 + 184 / 3
GR = [('box', *BXF), ('line', [(X1, 4), (X1, 96)]), ('line', [(X2, 4), (X2, 96)]), ('line', [(16, Y1), (84, Y1)]), ('line', [(16, Y2), (84, Y2)])]
d = Drill()
team(d, 'b', B, [(27, 81), (73, 81), (73, 19), (27, 50)], [''] * 4)
team(d, 'r', R, [(50, 62), (50, 40)], [''] * 2)
bb = d.newball(rec(d, 'b0', 0))
t1 = d.pas(bb, 0.4, rec(d, 'b1', 1.2), 0.8); d.carry(bb, 'b1', t1, t1 + 0.35); d.mv('b0', 1.0, 2.0, (50, 81))
d.mv('r0', 0.6, 1.5, (62, 72)); d.mv('r1', 1.2, 2.4, (64, 30))
t2 = d.pas(bb, t1 + 0.35, rec(d, 'b2', t1 + 1.15), 0.8); d.carry(bb, 'b2', t2, t2 + 0.35); d.mv('b1', t2 - 0.3, t2 + 0.7, (73, 50))
d.mv('r0', 2.0, 3.0, (56, 60))
t3 = d.pas(bb, t2 + 0.35, rec(d, 'b3', t2 + 1.25), 0.9); d.carry(bb, 'b3', t3, t3 + 0.35); d.mv('b2', t3 - 0.3, t3 + 0.7, (50, 19))
d.mv('r1', t3 - 0.4, t3 + 0.6, (40, 40))
t4 = d.pas(bb, t3 + 0.35, rec(d, 'b1', t3 + 1.25), 0.9); d.carry(bb, 'b1', t4, t4 + 1.6); d.mv('b3', t4 - 0.3, t4 + 0.7, (27, 19))
d.mv('r0', t4 - 0.4, t4 + 0.6, (62, 58))
fp = [(0, 'Spel 4 mot 2 i nio rutor', 'En anfallare per ruta.'),
      (1.0, 'Passa och flytta', 'Till en tom ruta.'),
      (t2 + 0.2, 'Spelbar i vinkel', 'Titta före du tar emot.'),
      (t4 - 0.2, 'Byt uppgift efter brytning', 'Eller efter bestämd tid.')]
finish(d, 'svb36', 'spel-4-mot-2-nio-rutor-byt-ruta-of-svb36', ['Spel 4 mot 2 i nio rutor', 'Byt ruta efter passningen'], '4 mot 2 · 12 × 9 m', fp, 'PASSNING',
       GR, [lab(1.1, 2.1, (50, 92), 'BYT RUTA'), lab(t3, t3 + 1.0, (50, 8), 'BYT RUTA')])

# ============ svb1925 Kontring via mittzonen – snabbt mål räknas dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(34, 30), (62, 24), (50, 40), (28, 62), (72, 62), (34, 78)], [''] * 6)
team(d, 'r', R, [(36, 16), (62, 14), (48, 26), (72, 34), (28, 40), (54, 66)], [''] * 6)
bb = d.newball(rec(d, 'b2', 0))
d.mv('r2', 0.3, 1.0, (42, 34)); tw = d.pas(bb, 0.5, rec(d, 'r2', 1.0), 0.5); d.carry(bb, 'r2', tw, tw + 0.3)
d.mv('r4', 1.0, 1.8, (38, 50)); t = d.pas(bb, tw + 0.3, rec(d, 'r4', tw + 0.9), 0.6)
d.mv('r4', t, t + 0.8, (44, 64)); d.carry(bb, 'r4', t, t + 0.8); d.mv('b3', t, t + 0.8, (38, 66))
d.mv('r5', t, t + 1.4, (58, 82)); t = d.pas(bb, t + 0.8, rec(d, 'r5', t + 1.4), 0.6)
d.mv('m1', t - 0.5, t, (54, 93)); tg = shoot(d, bb, t + 0.05, (42, 101)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm1', tg + 0.6)); d.carry(b2, 'm1', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('r2', (48, 26)), ('r4', (28, 40)), ('r5', (54, 66)), ('b3', (28, 62)), ('m1', (50, 94))])
fp = [(0, 'Lag X anfaller', 'Mot lag O:s mål.'),
      (tw - 0.2, 'Brytning – ställ om!', 'Åtta sekunder för dubbla mål.'),
      (tw + 0.8, 'In i mittzonen', 'Första passningen framåt.'),
      (tg - 0.2, 'Snabbt mål – räknas dubbelt!', 'Gör laget mål fortsätter det mot andra målet.')]
finish(d, 'svb1925', 'kontring-mittzonen-snabbt-mal-of-svb1925', ['Kontring via mittzonen', 'Snabbt mål räknas dubbelt'], '6 + MV mot 6 + MV · 70 × 30 m', fp, 'KONTRING',
       [('box', *BXF), ('line', [(16, 43), (84, 43)]), ('line', [(16, 57), (84, 57)])],
       nedrakning(tw, tw + 3, 8, (90, 50)) + [lab(tw, tw + 1.0, (22, 28), 'BRYTNING'), lab(tg, tg + 1.4, (74, 88), '2 MÅL')])
tva_mal()

# ============ svb206 Djupledsspel 4 mot 4 – tre passningar först ============
d = Drill()
team(d, 'b', B, [(28, 68), (72, 66), (50, 56), (60, 40)], [''] * 4)
team(d, 'r', R, [(34, 50), (66, 50), (48, 38), (44, 66)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b2', (52, 60)), ('b1', (74, 68)), ('b2', (48, 58))], fly=0.7, hold=0.35)
d.mv('r3', arr[0] - 0.5, arr[0] + 0.4, (46, 70)); d.mv('r1', arr[1] - 0.6, arr[1] + 0.3, (70, 58)); d.mv('r0', arr[2] - 0.6, arr[2] + 0.3, (40, 52))
tp = arr[-1] + 0.35; d.mv('b3', tp - 0.7, tp + 1.0, (64, 14)); d.mv('r2', tp - 0.4, tp + 1.0, (58, 26))
t = d.pas(bb, tp, rec(d, 'b3', tp + 1.0), 1.0); d.carry(bb, 'b3', t, t + 1.6)
tillbaka(d, t + 0.4, t + 1.8, [('b2', (50, 56)), ('b1', (72, 66)), ('r0', (34, 50)), ('r1', (66, 50)), ('r3', (44, 66))])
fp = [(0, 'Spel 4 mot 4', 'Inga försvarare i egen zon.'),
      (arr[0], 'Tre passningar först', 'Tålamod i uppbyggnaden.'),
      (tp - 0.3, 'Nu får löparen gå', 'Passa framför löparen.'),
      (t - 0.2, 'Mottagen i zonen – poäng!', 'Försvarare: följ löparen.')]
finish(d, 'svb206', 'djupledsspel-4-mot-4-tre-passningar-of-svb206', ['Djupledsspel 4 mot 4', 'Tre passningar först'], '4 mot 4 · 50 × 30 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 22), (84, 22)]), ('line', [(16, 78), (84, 78)])],
       [lab(a, a + 0.8, (90, 60), str(i + 1)) for i, a in enumerate(arr)] + [lab(t, t + 1.4, (80, 10), '+1')])

# ============ svb205 Djupledsspel – ta emot i zonen ============
d = Drill()
team(d, 'b', B, [(36, 84), (40, 56), (30, 8), (30, 94), (64, 84), (60, 56), (70, 8), (70, 94)], ['1', '2', '3', '', '1', '2', '3', ''])
bb = d.newball(rec(d, 'b0', 0)); b2 = d.newball(rec(d, 'b4', 0))
d.mv('b1', 0.2, 0.9, (38, 66)); t = d.pas(bb, 0.6, rec(d, 'b1', 1.2), 0.6); d.carry(bb, 'b1', t, t + 0.25)
t = d.pas(bb, t + 0.25, rec(d, 'b0', t + 0.8), 0.55); d.carry(bb, 'b0', t, t + 0.35); tp = t + 0.35
d.mv('b1', t - 0.2, tp + 1.0, (28, 30)); t = d.pas(bb, tp, rec(d, 'b1', tp + 1.0), 1.0); d.carry(bb, 'b1', t, t + 0.35); tz = t
t = d.pas(bb, t + 0.35, rec(d, 'b2', t + 1.0), 0.65); d.carry(bb, 'b2', t, t + 1.5)
d.mv('b0', tz, tz + 1.4, (40, 56)); d.mv('b1', tz + 0.4, tz + 1.8, (20, 6))
d.mv('b5', 1.2, 1.9, (62, 66)); t = d.pas(b2, 1.6, rec(d, 'b5', 2.2), 0.6); d.carry(b2, 'b5', t, t + 0.25)
t = d.pas(b2, t + 0.25, rec(d, 'b4', t + 0.8), 0.55); d.carry(b2, 'b4', t, t + 0.35); tq = t + 0.35
d.mv('b5', t - 0.2, tq + 1.0, (72, 30)); t = d.pas(b2, tq, rec(d, 'b5', tq + 1.0), 1.0); d.carry(b2, 'b5', t, t + 0.35)
t = d.pas(b2, t + 0.35, rec(d, 'b6', t + 1.0), 0.65); d.carry(b2, 'b6', t, t + 1.0)
fp = [(0, 'X2 möter och spelar tillbaka', 'Möt bollen.'),
      (tp - 0.2, 'Passa in i zonen', 'Framför löparen.'),
      (tz - 0.2, 'Ta emot i zonen', 'I fart – sedan till X3.'),
      (tz + 0.8, 'Rotera', 'X1 tar X2:s plats, X2 bakom X3.')]
finish(d, 'svb205', 'djupledsspel-ta-emot-i-zonen-of-svb205', ['Djupledsspel', 'Ta emot i zonen'], '4 + 4 spelare · 30 × 25 m', fp, 'PASSNING',
       [('box', *BXF), ('zone', 20, 24, 36, 36, (255, 220, 80), 'ZON'), ('zone', 64, 24, 80, 36, (255, 220, 80), 'ZON')], [])

if __name__ == "__main__": render(C, sys.argv)
