# Övningsfabrikens egna versioner, omgång 53. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb412 Press och täckning 2 mot 2 – med joker på sidan ============
d = Drill()
d.p('j', 'J', JK, (91, 52)); d.p('t', 'T', T_COL, (8, 50))
team(d, 'b', B, [(40, 84), (62, 74), (24, 98), (32, 98)], [''] * 4)
team(d, 'r', R, [(44, 40), (58, 28), (68, 2), (76, 2)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7)
d.mv('b1', t, t + 1.0, (64, 58)); d.carry(bb, 'b1', t, t + 1.0)
d.mv('r0', 0.6, t + 1.0, (62, 48)); d.mv('r1', 0.6, t + 1.0, (52, 36))
tp = t + 1.1; tj = d.pas(bb, tp, rec(d, 'j', tp + 0.7), 0.7); d.carry(bb, 'j', tj, tj + 0.15)
d.mv('b0', tp - 0.6, tj + 0.6, (42, 52))
t = d.pas(bb, tj + 0.15, rec(d, 'b0', tj + 0.85), 0.7)
d.mv('r1', tj, t + 0.2, (44, 42)); d.mv('r0', tj, t + 0.4, (54, 34))
d.mv('b0', t, t + 0.6, (44, 47)); d.carry(bb, 'b0', t, t + 0.6); tw = t + 0.6
d.mv('r1', t + 0.2, tw, (46, 43))
t2 = d.pas(bb, tw, rec(d, 'r1', tw + 0.25), 0.25)
d.mv('r1', t2, t2 + 1.4, (50, 30)); d.carry(bb, 'r1', t2, t2 + 1.4)
tillbaka(d, t2 + 0.6, t2 + 2.0, [('b0', (40, 84)), ('b1', (62, 74)), ('r0', (44, 40))])
d.mv('r1', t2 + 1.4, t2 + 2.2, (44, 38)); d.carry(bb, 'r1', t2 + 1.4, t2 + 2.2)
fp = [(0, 'Två mot två – joker på sidan', 'Driv bollen över mållinjen.'),
      (tp - 0.3, 'Spela via jokern', 'Jokern spelar direkt tillbaka.'),
      (tj + 0.3, 'Flytta med', 'Närmaste pressar, den andra täcker.'),
      (tw, 'Bollvinst – övningen bryts', 'Nästa par anfaller.')]
finish(d, 'svb412', 'press-tackning-2-mot-2-joker-of-svb412', ['Press och täckning 2 mot 2', 'Med joker på sidan'], '2 + J mot 2 · 30 × 20 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF)], [lab(tp, tp + 1.2, (84, 64), 'JOKER'), lab(t + 0.2, tw, (30, 42), 'PRESS'), lab(tw, tw + 1.4, (62, 30), 'BOLLVINST')])

# ============ svb414 Press och styrning – sex sekunder på sig ============
d = Drill()
team(d, 'b', B, [(30, 80), (50, 88), (70, 80), (50, 6)], [''] * 4)
team(d, 'r', R, [(36, 58), (52, 50), (66, 60), (92, 90)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.5, [('b1', (50, 86)), ('b2', (70, 78)), ('b0', (32, 76))], fly=0.7, hold=0.35)
d.mv('r1', arr[0] - 0.6, arr[0] + 0.3, (52, 72)); d.mv('r0', arr[0] - 0.6, arr[0] + 0.3, (42, 62))
d.mv('r2', arr[1] - 0.6, arr[1] + 0.3, (66, 68)); d.mv('r1', arr[1] - 0.4, arr[1] + 0.3, (56, 60))
d.mv('r0', arr[2] - 0.6, arr[2] + 0.3, (40, 68)); d.mv('r1', arr[2] - 0.4, arr[2] + 0.4, (52, 56)); d.mv('r2', arr[2] - 0.4, arr[2] + 0.4, (62, 58))
tp = arr[2] + 0.35; t = d.pas(bb, tp, rec(d, 'b3', tp + 1.1), 1.1)
d.mv('b3', t, t + 1.6, (50, 12)); d.carry(bb, 'b3', t, t + 1.6)
tillbaka(d, t + 0.4, t + 1.8, [('r0', (36, 58)), ('r1', (52, 50)), ('r2', (66, 60)), ('b0', (30, 80))])
fp = [(0, 'Sex sekunder på sig', 'Nå X4 med en passning längs marken.'),
      (arr[0], 'Närmaste pressar och styr', 'De andra täcker bakom.'),
      (arr[2] - 0.2, 'Hitta luckan', 'Spela förbi försvararna.'),
      (t - 0.2, 'X4 nådd i tid!', 'Byt försvarare efter några försök.')]
finish(d, 'svb414', 'press-styrning-sex-sekunder-of-svb414', ['Press och styrning', 'Sex sekunder på sig'], '4 mot 3 · 25 × 15 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 14), (84, 14)])], nedrakning(0.5, 4.5, 6, (88, 40)) + [lab(t, t + 1.2, (66, 14), 'NÅDD!')])

# ============ svb415 Spel 4 mot 4 – dubbla mål efter hög bollvinst ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'r', R, [(34, 20), (66, 20), (24, 42), (62, 40)], [''] * 4)
team(d, 'b', B, [(38, 52), (64, 54), (44, 66), (58, 76)], [''] * 4)
bb = d.newball(rec(d, 'm2', 0))
t = d.pas(bb, 0.4, rec(d, 'r0', 1.1), 0.7); d.carry(bb, 'r0', t, t + 0.4)
d.mv('b0', 0.5, t + 0.5, (38, 28)); d.mv('b2', 0.6, t + 1.0, (30, 31))
tw = d.pas(bb, t + 0.4, rec(d, 'b2', t + 1.0), 0.6)
d.mv('b2', tw, tw + 0.9, (40, 20)); d.carry(bb, 'b2', tw, tw + 0.9)
d.mv('r0', tw, tw + 0.9, (40, 26)); d.mv('m2', tw + 0.3, tw + 1.0, (46, 7))
tg = shoot(d, bb, tw + 0.95, (56, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b0', (38, 52)), ('b2', (44, 66)), ('r0', (34, 20))])
fp = [(0, 'Fritt spel 4 mot 4', 'Start från målvakten.'),
      (t - 0.2, 'Pressa högt', 'Närmaste pressar, de andra täcker.'),
      (tw - 0.1, 'Bollvinst på deras halva', 'Avsluta snabbt.'),
      (tg - 0.2, 'Mål – räknas dubbelt!', 'Ny start från målvakten.')]
finish(d, 'svb415', 'spel-4-mot-4-dubbla-mal-hog-bollvinst-of-svb415', ['Spel 4 mot 4', 'Dubbla mål efter hög bollvinst'], '4 + MV mot 4 + MV · 35 × 40 m', fp, 'ÅTERERÖVRING',
       plan(), [lab(tw, tw + 1.0, (20, 30), 'BOLLVINST'), lab(tg, tg + 1.4, (70, 12), '2 MÅL')])
tva_mal()

# ============ svb1546 Långa passningen via joker i mittzonen ============
d = Drill()
d.p('j', 'J', JK, (78, 52))
team(d, 'b', B, [(28, 88), (72, 88), (30, 72), (70, 74)], [''] * 4)
team(d, 'r', R, [(44, 80), (58, 78), (34, 50), (54, 44)], [''] * 4)
team(d, 'o', ORA, [(28, 12), (72, 12), (30, 28), (70, 28)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.5, [('b1', None), ('b3', (72, 72)), ('b2', (30, 70))], fly=0.7, hold=0.35)
d.mv('r1', arr[0] - 0.6, arr[0] + 0.3, (62, 84)); d.mv('r0', arr[0] - 0.6, arr[0] + 0.3, (50, 80))
d.mv('r1', arr[1] - 0.6, arr[1] + 0.3, (66, 76)); d.mv('r0', arr[2] - 0.7, arr[2] + 0.3, (38, 74))
tp = arr[2] + 0.35; tj = d.pas(bb, tp, rec(d, 'j', tp + 0.9), 0.9); d.carry(bb, 'j', tj, tj + 0.15)
d.mv('r3', tp, tj + 0.3, (64, 46)); d.mv('r2', tp, tj + 0.3, (44, 48))
t = d.pas(bb, tj + 0.15, rec(d, 'o1', tj + 1.0), 0.85); d.mv('o1', t, t + 1.4, (66, 18)); d.carry(bb, 'o1', t, t + 1.4)
tillbaka(d, t + 0.3, t + 1.8, [('r0', (44, 80)), ('r1', (58, 78)), ('r2', (34, 50)), ('r3', (54, 44)), ('b2', (30, 72)), ('b3', (70, 74))])
fp = [(0, 'Minst tre passningar', 'Lag X spelar 4 mot 2.'),
      (arr[2] - 0.2, 'Lång passning via jokern', 'Jokern spelar direkt.'),
      (tj + 0.1, 'Till andra ytterzonen', 'Mittlaget försöker bryta.'),
      (t, 'Övningen vänder', 'Byt mittlag efter en stund.')]
finish(d, 'svb1546', 'langa-passningen-via-joker-of-svb1546', ['Långa passningen', 'Via joker i mittzonen'], '4 mot 2 + joker · 40 × 20 m', fp, 'PASSNING',
       [('box', *BXF), ('line', [(16, 36), (84, 36)]), ('line', [(16, 64), (84, 64)])],
       [lab(arr[0], arr[0] + 0.8, (90, 88), '1'), lab(arr[1], arr[1] + 0.8, (90, 88), '2'), lab(arr[2], arr[2] + 0.8, (90, 88), '3'), lab(tj, tj + 1.0, (88, 40), 'DIREKT')])

# ============ svb413 Spel 2 mot 2 – sex sekunder till avslut ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(36, 76), (64, 70), (8, 92), (8, 86)], [''] * 4)
team(d, 'r', R, [(42, 42), (58, 32), (92, 8), (92, 14)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
t0 = d.pas(bb, 0.4, rec(d, 'b0', 1.2), 0.8)
d.mv('b0', t0, t0 + 1.0, (38, 58)); d.carry(bb, 'b0', t0, t0 + 1.0)
d.mv('r0', t0, t0 + 1.0, (40, 50)); d.mv('b1', t0, t0 + 1.0, (66, 46)); d.mv('r1', t0, t0 + 1.0, (52, 38))
t = d.pas(bb, t0 + 1.05, rec(d, 'b1', t0 + 1.7), 0.65)
d.mv('b1', t, t + 0.8, (62, 28)); d.carry(bb, 'b1', t, t + 0.8); d.mv('r1', t, t + 0.8, (58, 34))
d.mv('m2', t, t + 0.8, (54, 7)); tg = shoot(d, bb, t + 0.85, (42, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b0', (36, 76)), ('b1', (64, 70)), ('r0', (42, 42)), ('r1', (58, 32))])
fp = [(0, 'Utkast till anfallarna', 'Två mot två med målvakter.'),
      (t0, 'Sex sekunder startar nu', 'Anfall snabbt.'),
      (t - 0.3, 'Utnyttja två mot ett', 'Passa förbi försvararen.'),
      (tg - 0.2, 'Mål i tid!', 'Nästa par från andra hållet.')]
finish(d, 'svb413', 'spel-2-mot-2-sex-sekunder-of-svb413', ['Spel 2 mot 2', 'Sex sekunder till avslut'], '2 + MV mot 2 + MV · 35 × 20 m', fp, 'AVSLUT',
       plan(), nedrakning(t0, t0 + 3, 6, (88, 50)) + [lab(tg, tg + 1.2, (66, 12), 'MÅL!')])
tva_mal()

# ============ svb1548 Spel 6 mot 6 – via målvakten innan mittlinjen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 82), (70, 82), (50, 70), (26, 60), (74, 60), (50, 36)], [''] * 6)
team(d, 'r', R, [(36, 18), (64, 18), (42, 26), (38, 60), (62, 64), (50, 50)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', None), ('b2', (48, 72)), ('m1', None), ('b1', (72, 84)), ('b4', (74, 56))], fly=0.7, hold=0.35)
d.mv('r3', arr[0] - 0.4, arr[1] + 0.2, (42, 66)); d.mv('r4', arr[2] - 0.3, arr[3] + 0.3, (64, 74))
d.mv('b5', arr[3], arr[4] + 0.6, (56, 32)); tp = arr[4] + 0.35
t = d.pas(bb, tp, rec(d, 'b5', tp + 0.8), 0.8)
d.mv('b5', t, t + 0.8, (54, 20)); d.carry(bb, 'b5', t, t + 0.8); d.mv('r1', t, t + 0.8, (60, 16))
d.mv('m2', t, t + 0.8, (46, 7)); tg = shoot(d, bb, t + 0.85, (58, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b5', (50, 36)), ('b4', (74, 60)), ('b1', (70, 82)), ('b2', (50, 70)), ('r3', (38, 60)), ('r4', (62, 64)), ('r1', (64, 18))])
fp = [(0, 'Start från målvakten', 'Spela på egen halva.'),
      (arr[1], 'Tillbaka till målvakten', 'Minst en gång innan mittlinjen.'),
      (arr[3], 'Byt sida', 'Spelbar framåt.'),
      (t - 0.3, 'Nu får bollen gå över', 'Forwards stannar på motståndarnas halva.')]
finish(d, 'svb1548', 'spel-6-mot-6-via-malvakten-of-svb1548', ['Spel 6 mot 6', 'Via målvakten innan mittlinjen'], '6 + MV mot 6 + MV · 50 × 40 m', fp, 'SPELUPPBYGGNAD',
       plan(), [lab(arr[2], arr[2] + 1.0, (66, 92), 'VIA MV'), lab(t, t + 1.0, (74, 40), 'ÖVER'), lab(tg, tg + 1.2, (30, 12), 'MÅL!')])
tva_mal()

# ============ svb1549 Tre zoner 70 × 40 – genom mitten med direktspel ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
d.p('j0', 'J', JK, (20, 40)); d.p('j1', 'J', JK, (80, 50))
team(d, 'b', B, [(34, 84), (66, 84), (30, 60), (50, 44), (70, 60), (38, 18), (66, 16)], [''] * 7)
team(d, 'r', R, [(42, 76), (60, 76), (36, 54), (58, 56), (64, 40), (32, 12), (56, 26)], [''] * 7)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.1), 0.7); d.carry(bb, 'b0', t, t + 0.35); t += 0.35
d.mv('r0', 0.6, t + 0.3, (40, 80))
tj = d.pas(bb, t, rec(d, 'j0', t + 0.9), 0.9); d.carry(bb, 'j0', tj, tj + 0.15)
t3 = d.pas(bb, tj + 0.15, rec(d, 'b3', tj + 0.85), 0.7); d.carry(bb, 'b3', t3, t3 + 0.35)
d.mv('r2', tj, t3 + 0.3, (42, 50))
t6 = d.pas(bb, t3 + 0.35, rec(d, 'b6', t3 + 1.15), 0.8); d.carry(bb, 'b6', t6, t6 + 0.4)
d.mv('b3', t3 + 0.4, t6 + 0.4, (44, 24)); d.mv('r6', t3 + 0.5, t6 + 0.4, (58, 22))
t = d.pas(bb, t6 + 0.4, rec(d, 'b3', t6 + 1.0), 0.6)
d.mv('m2', t - 0.4, t + 0.3, (46, 7)); tg = shoot(d, bb, t + 0.3, (40, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b3', (50, 44)), ('r6', (56, 26)), ('r2', (36, 54)), ('r0', (42, 76)), ('m2', (50, 6))])
fp = [(0, 'Zon 1: målvakt och 2 mot 2', 'Bygg upp från målvakten.'),
      (tj - 0.2, 'Via mittzonen', 'Jokern spelar direkt.'),
      (t6 - 0.3, 'In i zon 3', 'En spelare följer med: 3 mot 2.'),
      (tg - 0.2, 'Mål!', 'Ingen lång boll direkt till zon 3.')]
finish(d, 'svb1549', 'tre-zoner-genom-mitten-direktspel-of-svb1549', ['Tre zoner', 'Genom mitten med direktspel'], '7 + MV mot 7 + MV + 2 J · 70 × 40 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 32), (84, 32)]), ('line', [(16, 68), (84, 68)])],
       [lab(tj, tj + 1.0, (10, 32), 'DIREKT'), lab(t6, t6 + 1.2, (28, 30), 'FÖLJ MED'), lab(tg, tg + 1.2, (70, 12), 'MÅL!')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
