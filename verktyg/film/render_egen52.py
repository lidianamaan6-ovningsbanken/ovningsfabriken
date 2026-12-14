# Övningsfabrikens egna versioner, omgång 52. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb48349 Stort mål mot konmål – tränaren väljer konmål ============
d = Drill()
d.p('m2', 'MV', MVC, (50, 6)); d.p('t', 'T', T_COL, (93, 62))
team(d, 'r', R, [(36, 26), (64, 26), (28, 50), (50, 44), (72, 48), (50, 64)], [''] * 6)
team(d, 'b', B, [(40, 38), (60, 36), (34, 62), (66, 62), (50, 78), (24, 80)], [''] * 6)
bb = d.newball(rec(d, 'm2', 0))
arr = kedja(d, bb, 0.6, [('r1', (66, 24)), ('r4', (74, 46))], fly=0.75, hold=0.35)
t = arr[-1]; d.mv('r4', t, t + 2.2, (74, 93)); d.carry(bb, 'r4', t, t + 2.2); tg = t + 2.2
d.mv('b3', t, t + 1.4, (68, 70)); d.mv('b3', t + 1.4, t + 2.2, (66, 84)); d.mv('b1', arr[0], t + 0.6, (66, 40))
tillbaka(d, tg + 0.4, tg + 2.2, [('r4', (72, 48)), ('r1', (64, 26)), ('b3', (66, 62)), ('b1', (60, 36))])
fp = [(0, 'Återstart från målvakten', 'Tränaren ropar ett konmål.'),
      (arr[0], 'Spela mot rätt konmål', 'Lyssna på tränaren.'),
      (t, 'Driv mot högra konmålet', 'Det andra laget försvarar.'),
      (tg - 0.3, 'Mål i konmålet!', 'Nästa gång: ett nytt konmål.')]
gates = [('cone', x, 95) for x in (20, 30, 45, 55, 70, 80)]
finish(d, 'svb48349', 'stort-mal-konmal-tranaren-valjer-of-svb48349', ['Stort mål mot konmål', 'Tränaren väljer konmål'], '6 + MV mot 6 · 35 × 30 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)] + gates, [lab(0.3, 1.6, (82, 70), '"HÖGER!"'), lab(tg, tg + 1.0, (62, 88), 'MÅL!')])
ett_mal(0)

# ============ svb48350 Spel 7 mot 7 – tränaren väljer återstart ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('t', 'T', T_COL, (93, 50))
team(d, 'b', B, [(32, 80), (68, 80), (50, 66), (26, 44), (50, 38), (76, 46)], [''] * 6)
team(d, 'r', R, [(36, 22), (64, 22), (30, 36), (54, 50), (70, 34), (44, 60)], [''] * 6)
bb = d.newball(rec(d, 'b5', 0))
d.mv('b5', 0.3, 1.0, (80, 46)); d.carry(bb, 'b5', 0.3, 1.0); to = d.pas(bb, 1.0, (95, 44), 0.5); hide(d, bb, to + 0.3)
b2 = ny_boll(d, to + 0.6, rec(d, 'b1', to + 0.6)); t = d.pas(b2, to + 1.2, rec(d, 'm1', to + 1.9), 0.7); d.carry(b2, 'm1', t, t + 0.4); t += 0.4
d.mv('b0', t - 0.5, t + 0.3, (28, 78)); t = d.pas(b2, t, rec(d, 'b0', t + 0.7), 0.7); d.carry(b2, 'b0', t, t + 0.4); t += 0.4
to2 = d.pas(b2, t, (5, 70), 0.6); hide(d, b2, to2 + 0.3)
b3 = ny_boll(d, to2 + 0.6, (13, 60)); d.mv('b3', to2, to2 + 0.8, (11, 60)); d.carry(b3, 'b3', to2 + 0.6, to2 + 1.2)
d.mv('b2', to2, to2 + 1.0, (28, 64)); t = d.pas(b3, to2 + 1.2, rec(d, 'b2', to2 + 1.8), 0.6); d.carry(b3, 'b2', t, t + 0.6); ti = to2 + 1.2
tillbaka(d, t + 0.6, t + 2.2, [('b3', (26, 44)), ('b2', (50, 66)), ('b0', (32, 80)), ('b5', (76, 46))])
fp = [(0, 'Fritt spel 7 mot 7', 'Bollen går ut.'),
      (to + 0.2, 'Gul kon: passning till målvakten', 'Snabb återstart.'),
      (to2 + 0.2, 'Röd kon: inkast', 'Spelbar för kastaren.'),
      (ti, 'Inkast – spela vidare', 'Fler repetitioner av båda.')]
finish(d, 'svb48350', 'spel-7-mot-7-tranaren-aterstart-of-svb48350', ['Spel 7 mot 7', 'Tränaren väljer återstart'], '7 mot 7 · 50–55 × 30–35 m', fp, 'SMÅLAGSSPEL',
       plan(), [lab(to + 0.2, to + 1.6, (86, 60), 'GUL'), lab(to2 + 0.2, to2 + 1.6, (86, 60), 'RÖD')])
tva_mal()

# ============ svb55590 Tre zoner – mittlaget räknar bollvinster ============
ZON3 = [('box', *BXF), ('line', [(16, 45), (84, 45)]), ('line', [(16, 55), (84, 55)])]
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 84), (70, 84), (34, 64), (66, 66)], [''] * 4)
team(d, 'r', R, [(30, 16), (70, 16), (36, 34), (64, 34)], [''] * 4)
team(d, 'o', ORA, [(32, 50), (50, 50), (68, 50)], [''] * 3)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b1', (72, 82)), ('b3', (66, 68))], fly=0.7, hold=0.35)
d.mv('o2', arr[0], arr[1] + 0.2, (70, 60)); d.mv('o1', arr[0], arr[1] + 0.2, (58, 62))
t = arr[-1]; tw = d.pas(bb, t + 0.1, rec(d, 'o1', t + 0.5), 0.4); d.carry(bb, 'o1', tw, tw + 0.6)
d.mv('o1', tw, tw + 0.6, (54, 54)); d.mv('o2', tw, tw + 1.2, (68, 50)); d.mv('o1', tw + 0.6, tw + 1.4, (50, 50)); d.carry(bb, 'o1', tw + 0.6, tw + 1.4)
tillbaka(d, tw + 1.6, tw + 2.8, [('b1', (70, 84)), ('b3', (66, 66))])
fp = [(0, 'Ytterlagen spelar till varandra', 'Målvakten med i uppbyggnaden.'),
      (arr[0], 'Mittlaget går in med två', 'I zonen där bollen är.'),
      (tw - 0.2, 'Bollvinst: 1 poäng', 'Stäng passningen genom mitten.'),
      (tw + 1.0, 'Flest bollvinster vinner', 'Byt lag i mitten efter tre minuter.')]
finish(d, 'svb55590', 'tre-zoner-mittlaget-bollvinster-of-svb55590', ['Tre zoner', 'Mittlaget räknar bollvinster'], '4 + 4 mot 3 + 2 MV · 45 × 15 m', fp, 'ÅTERERÖVRING',
       ZON3, [lab(tw, tw + 1.2, (40, 70), '+1')])

# ============ svb55592 Tre zoner – högst tre passningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(28, 82), (72, 82), (40, 64), (62, 70)], [''] * 4)
team(d, 'r', R, [(28, 18), (72, 18), (40, 36), (62, 32)], [''] * 4)
team(d, 'o', ORA, [(30, 50), (50, 50), (70, 50)], [''] * 3)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (28, 80)), ('b2', (40, 66)), ('b3', (62, 68))], fly=0.7, hold=0.35)
d.mv('o0', arr[0], arr[1] + 0.3, (34, 60))
t = arr[-1]; tg = t; t = d.pas(bb, t, rec(d, 'r3', t + 0.9), 0.9); d.carry(bb, 'r3', t, t + 0.35); t += 0.35
tm = d.pas(bb, t, rec(d, 'm2', t + 0.8), 0.8); catch(d, bb, tm, 'm2', 0.6); hide(d, bb, tm + 0.65)
tillbaka(d, tm + 0.4, tm + 2.0, [('b0', (28, 82)), ('b2', (40, 64)), ('b3', (62, 70)), ('o0', (30, 50))])
fp = [(0, 'Högst tre passningar i zonen', 'Sedan till andra ytterzonen.'),
      (arr[0], 'Tänk före', 'En försvarare går in.'),
      (tg - 0.2, 'Tre passningar – nu över', 'Hitta luckan tidigt.'),
      (tm - 0.3, 'Andra laget till målvakten', 'Byt lag i mitten efter en stund.')]
finish(d, 'svb55592', 'tre-zoner-tre-passningar-of-svb55592', ['Tre zoner', 'Högst tre passningar'], '4 + 4 mot 3 + 2 MV · 35 × 12 m', fp, 'SPELUPPBYGGNAD',
       ZON3, counter(arr, (90, 72), ''))

# ============ svb55596 Speluppbyggnad 7 mot 7 – högst åtta passningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(34, 80), (66, 80), (50, 70), (24, 30), (50, 24), (76, 30)], [''] * 6)
team(d, 'r', R, [(36, 40), (64, 40), (28, 52), (54, 54), (72, 52), (58, 62)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (32, 80)), ('b2', (46, 72)), ('b1', (68, 80)), ('b5', (80, 44)), ('b3', (24, 28))], fly=0.7, hold=0.35)
d.mv('r5', arr[0], arr[1], (52, 66)); d.mv('r4', arr[2], arr[3], (74, 48))
t = arr[-1]; d.carry(bb, 'b3', t, t + 0.8); ts = t
tillbaka(d, ts + 0.6, ts + 2.2, [('b0', (34, 80)), ('b2', (50, 70)), ('b1', (66, 80)), ('b5', (76, 30)), ('b3', (24, 30)), ('r5', (58, 62)), ('r4', (72, 52))])
fp = [(0, 'Start: passning till målvakten', 'Räkna passningarna.'),
      (arr[1], 'Spela framåt när det går', 'Försvararna bara i mitten.'),
      (arr[3], 'Förbi försvararna', 'Spelbar mellan motståndarna.'),
      (ts - 0.4, 'In på fem passningar!', 'Högst åtta – sedan fritt spel.')]
finish(d, 'svb55596', 'speluppbyggnad-7-mot-7-atta-pass-of-svb55596', ['Speluppbyggnad 7 mot 7', 'Högst åtta passningar'], '7 mot 7 · 50–55 × 30–35 m', fp, 'SPELUPPBYGGNAD',
       tredjedelar(), counter(arr, (90, 50), ''))
tva_mal()

# ============ svb55597 Speluppbyggnad 1-3 – kort start från målvakten ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(50, 74), (26, 44), (50, 50), (74, 44)], [''] * 4)
team(d, 'r', R, [(30, 24), (50, 20), (70, 24), (50, 40)], [''] * 4)
team(d, 'w', JK, [(8, 32), (8, 44), (8, 56), (8, 68)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
d.mv('b0', 0.3, 1.0, (60, 76)); d.mv('r3', 0.5, 1.6, (54, 62))
t = d.pas(bb, 0.6, rec(d, 'b0', 1.2), 0.6); d.carry(bb, 'b0', t, t + 0.35); tk = 0.6; t += 0.35
arr = kedja(d, bb, t, [('b3', (76, 52)), ('b2', (52, 34))], fly=0.7, hold=0.35)
d.mv('r1', arr[0], arr[1] + 0.3, (52, 26))
t = arr[-1]; d.carry(bb, 'b2', t, t + 0.8)
tillbaka(d, t + 0.6, t + 2.2, [('b0', (50, 74)), ('b3', (74, 44)), ('b2', (50, 50)), ('r3', (50, 40)), ('r1', (50, 20))])
fp = [(0, 'Målvakten startar kort', 'Till en spelare på egen halva.'),
      (tk + 0.6, 'Vänd upp och spela framåt', 'Fritt spel över hela planen.'),
      (arr[0], 'Gör planen stor', 'Uppbyggnad 1-3 mot 3-1.'),
      (arr[1], 'Framme!', 'Vilande laget coachar.')]
finish(d, 'svb55597', 'speluppbyggnad-1-3-kort-start-of-svb55597', ['Speluppbyggnad 1-3', 'Kort start från målvakten'], '4 mot 4 + 2 MV · 27,5 × 17,5 m', fp, 'SPELUPPBYGGNAD',
       plan(), [lab(tk, tk + 1.0, (30, 88), 'KORT'), lab(0.3, 3.0, (8, 22), 'COACHAR')])
tva_mal()

# ============ svb55598 Speluppbyggnad 7 mot 7 – inkast och tillbaka ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(13, 74), (66, 80), (50, 68), (26, 46), (50, 40), (74, 46)], [''] * 6)
team(d, 'r', R, [(34, 76), (36, 56), (52, 54), (68, 56), (40, 40), (60, 40)], [''] * 6)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (26, 70)); t = d.pas(bb, 0.6, rec(d, 'b2', 1.2), 0.6); d.carry(bb, 'b2', t, t + 0.25); ti = 0.6; t += 0.25
d.mv('r0', 0.6, 1.4, (32, 72))
d.mv('b0', t - 0.6, t + 0.3, (18, 78)); t = d.pas(bb, t, rec(d, 'b0', t + 0.5), 0.5); d.carry(bb, 'b0', t, t + 0.35); tb = t; t += 0.35
t = d.pas(bb, t, rec(d, 'm1', t + 0.8), 0.8); d.carry(bb, 'm1', t, t + 0.35); t += 0.35
t = d.pas(bb, t, rec(d, 'b1', t + 0.8), 0.8); d.carry(bb, 'b1', t, t + 0.35); t += 0.35
d.mv('b5', t - 0.6, t + 0.3, (78, 54)); t = d.pas(bb, t, rec(d, 'b5', t + 0.8), 0.8); d.carry(bb, 'b5', t, t + 0.6)
tillbaka(d, t + 0.6, t + 2.2, [('b0', (13, 74)), ('b2', (50, 68)), ('b5', (74, 46)), ('r0', (34, 76))])
fp = [(0, 'Inkast i första tredjedelen', 'Spelbar för kastaren.'),
      (ti + 0.5, 'Direkt tillbaka', 'Till kastaren eller målvakten.'),
      (tb + 0.4, 'Använd målvakten', 'Byt sida.'),
      (t - 0.8, 'Spela framåt när det öppnar sig', 'Uppbyggnad 2-1-3.')]
finish(d, 'svb55598', 'speluppbyggnad-7-mot-7-inkast-of-svb55598', ['Speluppbyggnad 7 mot 7', 'Inkast och tillbaka'], '7 mot 7 · 50–55 × 30–35 m', fp, 'SPELUPPBYGGNAD',
       tredjedelar(), [lab(ti, ti + 1.0, (10, 64), 'INKAST'), lab(tb, tb + 1.0, (30, 84), 'TILLBAKA')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
