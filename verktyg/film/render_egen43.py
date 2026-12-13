# Övningsfabrikens egna versioner, omgång 43. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb38383 Tre zoners spel – joker i mitten ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 84), (70, 84), (36, 74), (64, 74), (30, 16), (70, 16), (36, 26), (64, 26)], [''] * 8)
team(d, 'r', R, [(44, 60), (56, 60), (40, 44), (60, 44)], [''] * 4)
d.p('j', 'J', JK, (50, 52))
bb = d.newball(rec(d, 'm1', 0))
d.mv('r0', 0.3, 1.4, (40, 70)); d.mv('r1', 0.3, 1.4, (60, 70))
arr = kedja(d, bb, 0.4, [('b0', (26, 82)), ('b2', (30, 70)), ('j', (46, 54)), ('b7', (66, 30)), ('b5', (72, 20))], fly=0.7, hold=0.3)
d.mv('r3', arr[2], arr[3] + 0.3, (56, 48)); d.mv('r2', arr[2], arr[3] + 0.3, (44, 48))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.6), 0.6); catch(d, bb, tm, 'm2', 0.5); hide(d, bb, tm + 0.55)
tillbaka(d, tm + 0.4, tm + 1.8, [('b0', (30, 84)), ('b2', (36, 74)), ('j', (50, 52)), ('b7', (64, 26)), ('b5', (70, 16)),
                                 ('r0', (44, 60)), ('r1', (56, 60)), ('r2', (40, 44)), ('r3', (60, 44))])
fp = [(0, '8 + joker mot 4', 'Två pressar när målvakten startar.'),
      (arr[1], 'Spela via jokern', 'Jokern spelar med anfallarna.'),
      (arr[2], 'Genom mitten till sista tredjedelen', 'Passa förbi försvararna.'),
      (tm - 0.1, 'Fram till målvakten: poäng', 'Bollvinst: försvararna når en målvakt.')]
finish(d, 'svb38383', 'tre-zoner-joker-i-mitten-of-svb38383', ['Tre zoners spel', 'Joker i mittredjedelen'], '8 + joker mot 4 + 2 MV · 25 × 15 m', fp, 'SPELUPPBYGGNAD',
       tredjedelar(), [lab(arr[2], arr[2] + 1.0, (66, 56), 'JOKER')])
tva_mal()

# ============ svb38382 Spel 7 mot 7 – uppbyggnad längs marken ger dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 82), (50, 84), (70, 82), (34, 62), (66, 62), (50, 46)], [''] * 6)
team(d, 'r', R, [(46, 66), (62, 54), (52, 30), (32, 24), (72, 20), (50, 16)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (28, 80)), ('b3', (32, 60)), ('b5', (46, 42)), ('b4', (70, 38))], fly=0.7, hold=0.3)
d.mv('r0', arr[0], arr[1] + 0.3, (38, 70)); d.mv('r1', arr[2] - 0.4, arr[3], (64, 46))
t = arr[-1]; d.mv('b4', t, t + 0.8, (64, 28)); d.carry(bb, 'b4', t, t + 0.8); t += 0.8
d.mv('r4', t - 0.8, t, (70, 24))
d.mv('m2', t - 0.1, t + 0.4, (46, 6)); tg = shoot(d, bb, t + 0.05, (56, -1)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.3, tg + 2.0, [('b0', (30, 82)), ('b3', (34, 62)), ('b5', (50, 46)), ('b4', (66, 62)), ('r0', (46, 66)), ('r1', (62, 54)), ('r4', (72, 20)), ('m2', (50, 5))])
fp = [(0, 'Målvakten startar längs marken', 'Gör planen stor.'),
      (arr[1], 'Genom alla lagdelar', 'Spelbar mellan motståndarna.'),
      (arr[3], 'Spela framåt när det går', 'Mot mål.'),
      (tg - 0.2, 'Mål efter uppbyggnad: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb38382', 'spel-7-mot-7-uppbyggnad-dubbelt-of-svb38382', ['Spel 7 mot 7', 'Uppbyggnad längs marken ger dubbelt'], 'Lag mot lag · 2 MV · 55 × 35 m', fp, 'SPELUPPBYGGNAD',
       plan(), [lab(tg, tg + 1.2, (30, 12), '+2 POÄNG')])
tva_mal()

# ============ svb38380 Pendelspel i överläge – högst två tillslag ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(32, 80), (68, 80), (28, 52), (72, 52), (34, 20), (66, 20)], [''] * 6)
team(d, 'r', R, [(42, 60), (58, 60), (44, 40), (56, 40)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
d.mv('r0', 0.3, 1.4, (40, 72)); d.mv('r1', 0.3, 1.4, (60, 72))
arr = kedja(d, bb, 0.4, [('b1', (70, 78)), ('b3', (74, 50)), ('b2', (32, 46)), ('b4', (30, 24)), ('b5', (64, 18))], fly=0.7, hold=0.45)
d.mv('r3', arr[1] - 0.3, arr[2], (62, 46)); d.mv('r2', arr[2] - 0.3, arr[3], (40, 40))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.6), 0.6); catch(d, bb, tm, 'm2', 0.5); hide(d, bb, tm + 0.55)
tillbaka(d, tm + 0.4, tm + 1.8, [('b1', (68, 80)), ('b3', (72, 52)), ('b2', (28, 52)), ('b4', (34, 20)), ('b5', (66, 20)),
                                 ('r0', (42, 60)), ('r1', (58, 60)), ('r2', (44, 40)), ('r3', (56, 40))])
fp = [(0, '6 mot 4 – från målvakt till målvakt', 'Två pressar när målvakten startar.'),
      (arr[1], 'Högst två tillslag', 'Tänk före – spelbar i tid.'),
      (arr[2], 'Flytta bollen snabbt', 'Spela förbi pressen.'),
      (tm - 0.1, 'Fram utan att försvararna rört bollen', 'Poäng!')]
finish(d, 'svb38380', 'pendelspel-overlage-tva-tillslag-of-svb38380', ['Pendelspel i överläge', 'Högst två tillslag'], '6 mot 4 + 2 MV · 55 × 35 m', fp, 'SPELUPPBYGGNAD',
       tredjedelar(), [lab(arr[1], arr[3], (88, 50), '2 TILLSLAG'), lab(tm, tm + 1.0, (70, 10), '+1')])
tva_mal()

# ============ svb38351 Pendelspel – alla ska ha rört bollen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 78), (66, 62), (34, 40), (68, 24)], [''] * 4)
team(d, 'r', R, [(48, 74), (46, 54), (56, 38), (40, 22)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (28, 76)), ('b1', (70, 60)), ('b2', (30, 42)), ('b3', (70, 26))], fly=0.75, hold=0.4)
d.mv('r0', arr[0], arr[1], (36, 70)); d.mv('r1', arr[1], arr[2], (58, 56)); d.mv('r2', arr[2], arr[3], (42, 42))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.6), 0.6); catch(d, bb, tm, 'm2', 0.5); hide(d, bb, tm + 0.55)
tillbaka(d, tm + 0.4, tm + 1.8, [('b0', (30, 78)), ('b1', (66, 62)), ('b2', (34, 40)), ('b3', (68, 24)), ('r0', (48, 74)), ('r1', (46, 54)), ('r2', (56, 38))])
fp = [(0, 'Från målvakt till målvakt', 'Kontroll i varje tredjedel.'),
      (arr[1], 'Hitta den som inte rört bollen', 'Prata med varandra.'),
      (arr[3], 'Alla fyra har rört bollen', 'Spela till målvakten.'),
      (tm - 0.1, 'Fram: 1 poäng + 1 extra', 'Alla rörde bollen.')]
finish(d, 'svb38351', 'pendelspel-alla-rort-bollen-of-svb38351', ['Pendelspel', 'Alla ska ha rört bollen'], 'Lag mot lag + 2 neutrala MV · 25 × 15 m', fp, 'PASSNING',
       tredjedelar(), counter(arr, (90, 50), '') + [lab(tm, tm + 1.0, (70, 10), '+2')])
tva_mal()

# ============ svb67657 Målvakt – distansskott, först till fem räddningar ============
d = Drill()
d.p('m1', 'A', MVC, (50, 92)); d.p('m2', 'C', MVC, (50, 8))
d.p('s0', 'B', B, (50, 70)); d.p('s1', 'D', R, (50, 30))
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.5, rec(d, 's0', 1.3), 0.8); d.mv('s0', t, t + 0.4, (52, 68)); d.carry(bb, 's0', t, t + 0.4); t += 0.4
d.mv('m2', t - 0.1, t + 0.5, (52, 8)); ts = d.pas(bb, t, rec(d, 'm2', t + 1.1), 1.1); catch(d, bb, ts, 'm2', 0.7); t1 = ts
t = d.pas(bb, ts + 0.7, rec(d, 's1', ts + 1.5), 0.8); d.mv('s1', t, t + 0.4, (48, 32)); d.carry(bb, 's1', t, t + 0.4); t += 0.4
d.mv('m1', t - 0.1, t + 0.5, (47, 92)); ts2 = d.pas(bb, t, rec(d, 'm1', t + 1.1), 1.1); catch(d, bb, ts2, 'm1', 0.7); hide(d, bb, ts2 + 0.75)
tillbaka(d, ts2 + 0.6, ts2 + 1.6, [('s0', (50, 70)), ('s1', (50, 30)), ('m1', (50, 92)), ('m2', (50, 8))])
fp = [(0, 'A rullar ut till B', 'Lätt och rakt.'),
      (t1 - 1.2, 'Vänd och skjut – två tillslag', 'Grundposition före skottet.'),
      (t1, 'Räddning: 1 poäng', 'C rullar ut till D.'),
      (ts2 - 0.1, 'Först till fem räddningar', 'Byt efter tio skott.')]
finish(d, 'svb67657', 'malvakt-distansskott-fem-raddningar-of-svb67657', ['Målvakt – distansskott', 'Först till fem räddningar'], '2 MV + 2 skyttar · mål 20–25 m isär', fp, 'MÅLVAKT',
       [('cone', 30, 50), ('cone', 70, 50)], [lab(t1, t1 + 1.0, (74, 12), 'C: 1'), lab(ts2, ts2 + 1.2, (74, 88), 'A: 1')])
tva_mal()

# ============ svb167 Målvakt – närskott, rulla eller kasta ut ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(32, 80), (66, 80), (34, 30), (64, 30)], [''] * 4)
team(d, 'r', R, [(42, 66), (60, 64), (40, 20), (60, 18)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.5, rec(d, 'b0', 1.2), 0.7); d.carry(bb, 'b0', t, t + 0.4); t += 0.4
d.mv('b2', t - 0.4, t + 0.4, (32, 38)); t = d.pas(bb, t, rec(d, 'b2', t + 0.8), 0.8); tin = t
d.mv('b0', tin - 0.6, tin + 1.6, (44, 40)); d.carry(bb, 'b2', t, t + 0.5); t += 0.5
d.mv('r2', tin, t + 0.6, (38, 26)); d.mv('r3', tin, t + 0.9, (56, 24))
t = d.pas(bb, t + 0.6, rec(d, 'b0', t + 1.2), 0.6); d.mv('b0', t, t + 0.4, (46, 22)); d.carry(bb, 'b0', t, t + 0.4); t += 0.4
d.mv('m2', t - 0.2, t + 0.3, (47, 7)); ts = d.pas(bb, t, rec(d, 'm2', t + 0.4), 0.4); catch(d, bb, ts, 'm2', 0.8)
d.mv('r2', ts, ts + 0.8, (30, 18)); t = d.pas(bb, ts + 0.8, rec(d, 'r2', ts + 1.5), 0.7); d.carry(bb, 'r2', t, t + 0.4); hide(d, bb, t + 0.45)
tillbaka(d, t + 0.4, t + 1.8, [('b0', (32, 80)), ('b2', (34, 30)), ('r2', (40, 20)), ('r3', (60, 18)), ('m2', (50, 5))])
fp = [(0, '2 mot 2 i varje zon', 'Målvakten startar till försvarszonen.'),
      (tin - 0.3, 'Följ med in: 3 mot 2', 'Hitta den fria medspelaren.'),
      (ts - 0.4, 'Närskott – gör dig stor', 'Var stilla när skottet går.'),
      (ts + 0.4, 'Rulla eller kasta ut', 'Ingen utspark.')]
finish(d, 'svb167', 'malvakt-narskott-rulla-kasta-of-svb167', ['Målvakt – närskott', 'Rulla eller kasta ut'], '2 mot 2 i zoner + 2 MV · 35 × 25 m', fp, 'MÅLVAKT',
       plan(), [lab(ts + 0.6, ts + 1.6, (72, 12), 'KASTA UT')])
tva_mal()

# ============ svb1986 Bollstafett för målvakter – W-grepp ============
d = Drill()
def lag(pre, col, cx):
    d.p(pre + 'a', 'A', col, (cx, 34))
    for i, dx in enumerate((-9, -3, 3, 9)): d.p(pre + str(i), '', col, (cx + dx, 64))
lag('b', B, 30); lag('r', R, 70)
def stafett(pre, cx, t0):
    bb = d.newball(rec(d, pre + 'a', t0)); t = t0 + 0.3
    for i in range(4):
        t = d.pas(bb, t, rec(d, pre + str(i), t + 0.6), 0.6); d.carry(bb, pre + str(i), t, t + 0.35); t += 0.35
        if i < 3: t = d.pas(bb, t, rec(d, pre + 'a', t + 0.6), 0.6); d.carry(bb, pre + 'a', t, t + 0.35); t += 0.35
    d.mv(pre + '3', t, t + 1.6, (cx, 34)); d.carry(bb, pre + '3', t, t + 1.6)
    d.mv(pre + 'a', t, t + 1.6, (cx - 9, 64))
    for i, dx in enumerate((-3, 3, 9)): d.mv(pre + str(i), t + 0.2, t + 1.4, (cx + dx, 64))
    return t + 1.6, bb
t1, b1 = stafett('b', 30, 0.3); t2, b2 = stafett('r', 70, 0.5)
fp = [(0, 'Bollstafett', 'A kastar till var och en i tur och ordning.'),
      (1.5, 'Kasta från bröstet', 'Fånga i W-grepp framför ansiktet.'),
      (t1 - 1.6, 'Sista spelaren springer fram', 'Alla flyttar ett steg.'),
      (t2, 'Klart när alla är tillbaka', 'Variant: volley eller längs marken.')]
finish(d, 'svb1986', 'bollstafett-w-grepp-of-svb1986', ['Bollstafett för målvakter', 'Fånga i W-grepp'], 'Lek · lag om 4–6', fp, 'MÅLVAKT',
       [('line', [(50, 20), (50, 80)])], [lab(1.2, 3.0, (50, 90), 'W-GREPP')])

if __name__ == "__main__": render(C, sys.argv)
