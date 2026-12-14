# Övningsfabrikens egna versioner, omgång 65. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def driv(d, pid, b, t0, pts, seg):
    t = t0
    for q in pts: d.mv(pid, t, t + seg, q); d.carry(b, pid, t, t + seg); t += seg
    return t

# ============ svb65518 Målvakter: skott i rotation – tre höjder ============
d = Drill()
d.p('a', 'A', MVC, (30, 70)); d.p('mb', 'B', MVC, (50, 40)); d.p('mc', 'C', MVC, (50, 8)); d.p('md', 'D', MVC, (72, 50))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.4, rec(d, 'mb', 1.3), 0.9); d.carry(bb, 'mb', t, t + 0.4)
d.mv('mc', t - 0.3, t + 0.3, (48, 9)); ts = d.pas(bb, t + 0.4, rec(d, 'mc', t + 1.0), 0.6); tc = catch(d, bb, ts, 'mc', 0.6)
d.mv('mb', ts, ts + 1.2, (40, 54))
t2 = d.pas(bb, tc, rec(d, 'md', tc + 1.2), 1.2); d.carry(bb, 'md', t2, t2 + 0.4)
d.mv('a', t2 - 1.0, t2, (34, 46))
t3 = d.pas(bb, t2 + 0.4, rec(d, 'a', t2 + 1.4), 1.0); d.carry(bb, 'a', t3, t3 + 0.4)
d.mv('mb', ts + 1.3, t3, (50, 8)); d.mv('mc', tc + 0.1, t3, (30, 70))
ts2 = d.pas(bb, t3 + 0.4, rec(d, 'mb', t3 + 1.0), 0.6); tc2 = catch(d, bb, ts2, 'mb', 1.2)
fp = [(0, 'MvA passar till MvB', 'MvB skjuter mot MvC.'),
      (ts - 0.3, 'Skott längs marken', 'Fånga framför kroppen.'),
      (tc, 'Rulla ut till MvD', 'Alla följer bollen.'),
      (t3, 'Nästa skott i midjehöjd', 'Sedan högt.')]
finish(d, 'svb65518', 'malvakter-skott-rotation-tre-hojder-of-svb65518', ['Målvakter: skott i rotation', 'Tre höjder'], '4 målvakter · 20 × 20 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(ts - 0.4, ts + 0.6, (70, 22), 'MARK'), lab(ts2 - 0.4, ts2 + 0.8, (70, 22), 'MIDJA')])
ett_mal(0)

# ============ svb109 Igångsättning – kontra med högst två touch ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(24, 40), (40, 30), (60, 30), (76, 40), (40, 52), (60, 52), (50, 62)], [''] * 7)
team(d, 'r', R, [(30, 24), (44, 18), (56, 18), (70, 24), (40, 36), (60, 38), (50, 52)], [''] * 7)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b4', 1.6), 1.2); d.carry(bb, 'b4', t, t + 0.4)
t = d.pas(bb, t + 0.4, rec(d, 'b1', t + 1.1), 0.7); d.carry(bb, 'b1', t, t + 0.3)
d.mv('m2', t - 0.3, t + 0.5, (46, 6)); tg = d.pas(bb, t + 0.3, rec(d, 'm2', t + 0.9), 0.6); tg2 = catch(d, bb, tg, 'm2', 0.5)
d.mv('r6', tg - 0.5, tg2 + 0.3, (46, 54)); d.mv('r5', tg, tg2 + 1.8, (66, 72))
for p, q in (('b0', (28, 50)), ('b1', (40, 44)), ('b2', (58, 44)), ('b3', (72, 50))): d.mv(p, tg2, tg2 + 2.4, q)
tk = d.pas(bb, tg2, rec(d, 'r6', tg2 + 1.4), 1.4); d.carry(bb, 'r6', tk, tk + 0.3)
tp = d.pas(bb, tk + 0.3, rec(d, 'r5', tk + 1.2), 0.9); d.carry(bb, 'r5', tp, tp + 0.4)
d.mv('m1', tp - 0.3, tp + 0.5, (56, 92)); tf = shoot(d, bb, tp + 0.4, (56, 99)); hide(d, bb, tf + 0.3)
b2 = ny_boll(d, tf + 0.5, rec(d, 'm1', tf + 0.5)); d.carry(b2, 'm1', tf + 0.5, tf + 2.2)
fp = [(0, 'Mv1 spelar ut', '7 mot 6 på andra planhalvan.'),
      (1.6, 'En stannar vid mittlinjen', 'Kontringsspelaren.'),
      (tg2 - 0.2, 'Lång utspark', 'Mv2 startar kontringen.'),
      (tk, 'Högst två touch', 'Passa till djupledslöparen.')]
finish(d, 'svb109', 'igangsattning-kontra-tva-touch-of-svb109', ['Igångsättning', 'Kontra med högst två touch'], 'MV + 7 mot 7 + MV · 75 × 60 m', fp, 'MÅLVAKT',
       plan(), [lab(tk, tp, (32, 58), '2 TOUCH'), lab(tf, tf + 1.0, (72, 88), 'MÅL!')])
tva_mal()

# ============ svb108 Igångsättning – volley till kanten ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(14, 56), (40, 34), (56, 28), (66, 38), (40, 76), (60, 76), (88, 64)], ['X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7'])
team(d, 'r', R, [(44, 22), (58, 18), (12, 40), (34, 58), (50, 58), (66, 58), (86, 30)], ['O1', 'O2', 'O3', 'O4', 'O5', 'O6', 'O7'])
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.8), 1.4); d.carry(bb, 'b0', t, t + 0.3)
t = driv(d, 'b0', bb, t + 0.3, [(22, 44), (30, 36)], 0.8)
t = d.pas(bb, t, rec(d, 'b3', t + 0.8), 0.8); d.carry(bb, 'b3', t, t + 0.3); d.mv('r1', t - 0.8, t + 0.2, (62, 24))
d.mv('m2', t - 0.2, t + 0.5, (54, 6)); tg = d.pas(bb, t + 0.3, rec(d, 'm2', t + 0.9), 0.6); tg2 = catch(d, bb, tg, 'm2', 0.5)
d.mv('r2', tg - 0.6, tg2 + 0.4, (14, 34))
t3 = d.pas(bb, tg2, rec(d, 'r2', tg2 + 1.4), 1.4); d.carry(bb, 'r2', t3, t3 + 0.3)
t4 = driv(d, 'r2', bb, t3 + 0.3, [(22, 54)], 1.0); d.carry(bb, 'r2', t4, t4 + 1.2)
d.mv('b0', tg2, tg2 + 1.6, (14, 56))
fp = [(0, 'Mv1 på volley till X1', 'X1 är fri i kantzonen.'),
      (1.8, 'In i anfallszonen', 'Inom tre sekunder.'),
      (tg - 0.3, 'Avslut – Mv2 fångar', 'Volley till O3.'),
      (t3, 'Lag O anfaller', 'Åt andra hållet.')]
finish(d, 'svb108', 'igangsattning-volley-tre-sekunder-of-svb108', ['Igångsättning', 'Volley till kanten, in inom tre sekunder'], 'MV + 7 mot 7 + MV · 70 × 60 m', fp, 'MÅLVAKT',
       plan() + [('line', [(26, 4), (26, 96)]), ('line', [(74, 4), (74, 96)])], nedrakning(1.8, 3.6, 3, (8, 44)))
tva_mal()

# ============ svb107 Målvakter: igångsättning i triangel ============
d = Drill()
d.p('a', '1', MVC, (40, 70)); d.p('mb', '2', MVC, (50, 6)); d.p('mc', '3', MVC, (70, 40))
bb = d.newball(rec(d, 'a', 0))
reps = []
t = 0.4
for k in range(2):
    d.mv('mb', t, t + 0.6, (47, 7)); ts = d.pas(bb, t, rec(d, 'mb', t + 0.8), 0.8); tc = catch(d, bb, ts, 'mb', 0.6)
    tr = d.pas(bb, tc, rec(d, 'mc', tc + 1.2), 1.2); tc2 = catch(d, bb, tr, 'mc', 0.5)
    tv = d.pas(bb, tc2, rec(d, 'a', tc2 + 1.2), 1.2); d.carry(bb, 'a', tv, tv + 0.4); reps.append((ts, tr, tv))
    d.mv('mb', tc, tc + 0.6, (50, 6)); t = tv + 0.4
d.carry(bb, 'a', t, t + 1.0)
fp = [(0, 'Mv1 skjuter längs marken', 'Mv2 fångar.'),
      (reps[0][0], 'Rulla ut till Mv3', 'Mjukt längs marken.'),
      (reps[0][1], 'Sidvolley till Mv1', 'Utan studs.'),
      (reps[0][2], 'Igen', 'Byt uppgifter efter en stund.')]
finish(d, 'svb107', 'malvakter-triangel-utan-studs-of-svb107', ['Målvakter: igångsättning i triangel', 'Utan studs'], '3 målvakter · 25 × 50 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(reps[0][1] + 0.4, reps[0][2], (60, 62), 'UTAN STUDS')])
ett_mal(0)

# ============ svb106 Målvakter: utspark och mottagning – ett touch ============
d = Drill()
d.p('a', '1', MVC, (36, 50)); d.p('mb', '2', MVC, (50, 6)); d.p('mc', '3', MVC, (66, 80))
bb = d.newball(rec(d, 'a', 0))
d.mv('mb', 0.3, 0.9, (46, 8)); ts = d.pas(bb, 0.4, rec(d, 'mb', 1.2), 0.8); tc = catch(d, bb, ts, 'mb', 0.6)
tu = d.pas(bb, tc, rec(d, 'mc', tc + 1.6), 1.6); d.carry(bb, 'mc', tu, tu + 0.3)
tp = d.pas(bb, tu + 0.3, rec(d, 'a', tu + 1.3), 1.0); d.carry(bb, 'a', tp, tp + 0.4)
d.mv('mc', tp - 0.6, tp + 1.2, (30, 80)); d.mv('mb', tc, tc + 0.6, (50, 6))
ts2 = d.pas(bb, tp + 0.4, rec(d, 'mb', tp + 1.2), 0.8); tc2 = catch(d, bb, ts2, 'mb', 0.6)
tu2 = d.pas(bb, tc2, rec(d, 'mc', tc2 + 1.6), 1.6); d.carry(bb, 'mc', tu2, tu2 + 1.2)
fp = [(0, 'Mv1 skjuter mot Mv2', 'Mv2 fångar.'),
      (tc, 'Utspark till Mv3', 'Sikta på medspelaren.'),
      (tu, 'Ett touch – sedan pass', 'Tillbaka till Mv1.'),
      (tp, 'Mv3 flyttar', 'Till en ny plats.')]
finish(d, 'svb106', 'malvakter-utspark-ett-touch-of-svb106', ['Målvakter: utspark och mottagning', 'Ett touch'], '3 målvakter · 50 × 60 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(tu - 0.2, tp, (80, 72), '1 TOUCH'), lab(tp, tp + 1.2, (22, 72), 'FLYTTA')])
ett_mal(0)

# ============ svb105 Speldjup bakåt – högst tre touch ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(24, 70), (76, 66), (50, 50)], ['X', 'X', 'X'])
team(d, 'r', R, [(36, 60), (64, 56), (40, 36), (60, 34)], [''] * 4)
d.p('y0', 'Y', JK, (20, 40)); d.p('y1', 'Y', JK, (80, 36)); d.p('y2', 'Y', JK, (50, 22))
bb = d.newball(rec(d, 'b0', 0))
d.mv('r0', 0.4, 1.4, (30, 66)); t = d.pas(bb, 0.6, rec(d, 'm1', 1.4), 0.8); d.carry(bb, 'm1', t, t + 0.4)
t = d.pas(bb, t + 0.4, rec(d, 'b1', t + 1.4), 1.0); d.carry(bb, 'b1', t, t + 0.3)
d.mv('r1', t - 0.6, t + 0.4, (70, 60)); t = d.pas(bb, t + 0.3, rec(d, 'y1', t + 1.2), 0.9); d.carry(bb, 'y1', t, t + 0.3)
d.mv('r3', t - 0.8, t + 0.4, (66, 30)); t = d.pas(bb, t + 0.3, rec(d, 'm2', t + 1.1), 0.8); d.carry(bb, 'm2', t, t + 0.4)
t = d.pas(bb, t + 0.4, rec(d, 'y0', t + 1.4), 1.0); d.carry(bb, 'y0', t, t + 1.2)
fp = [(0, 'X, Y och målvakterna', 'Håller bollen mot O.'),
      (1.2, 'Till målvakten – och upp', 'En poäng.'),
      (3.0, 'Högst tre touch', 'Skapa en vinkel.'),
      (t - 1.2, 'Använd båda målvakterna', 'Gör planen stor.')]
finish(d, 'svb105', 'speldjup-bakat-tre-touch-of-svb105', ['Speldjup bakåt', 'Högst tre touch'], 'MV + 3 + 3 mot 4 + MV · 50 × 40 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(2.0, 3.2, (70, 80), '+1')])
tva_mal()

# ============ svb104 Speldjup bakåt under press – tre sekunder ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 52)); d.p('m2', 'MV', MVC, (50, 94)); d.p('m3', 'MV', MVC, (50, 6))
team(d, 'r', R, [(40, 64), (60, 64)], ['A', 'B']); team(d, 'b', B, [(20, 44), (80, 44)], ['C', 'D'])
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'm2', 1.4), 1.0); d.carry(bb, 'm2', t, t + 0.9)
d.mv('r0', 0.6, t + 0.8, (44, 84)); d.mv('r1', 0.6, t + 0.8, (58, 80)); d.mv('b0', 0.6, t + 0.8, (18, 66))
tu = d.pas(bb, t + 0.9, rec(d, 'b0', t + 2.0), 1.1); d.carry(bb, 'b0', tu, tu + 0.3)
tu2 = driv(d, 'b0', bb, tu + 0.3, [(18, 34), (20, 20)], 0.9); d.mv('b1', tu, tu2 + 0.4, (56, 16))
d.mv('m3', tu2 - 0.4, tu2 + 0.5, (52, 8)); ti = d.pas(bb, tu2, rec(d, 'm3', tu2 + 0.8), 0.8); tc = catch(d, bb, ti, 'm3', 1.4)
tillbaka(d, ti, ti + 1.4, [('r0', (40, 64)), ('r1', (60, 64)), ('b1', (80, 44))])
fp = [(0, 'Mv1 passar till Mv2', 'A och B pressar.'),
      (t, 'Tre sekunder', 'Läs pressen.'),
      (tu, 'Uppspel till C', 'Bort från pressen.'),
      (tu2 - 0.3, 'Inlägg mot Mv3', 'D anfaller.')]
finish(d, 'svb104', 'speldjup-press-tre-sekunder-of-svb104', ['Speldjup bakåt under press', 'Tre sekunder'], '3 MV + 2 mot 2 · 60 × 60 m', fp, 'MÅLVAKT',
       plan(), nedrakning(t, t + 0.9, 3, (78, 88)))
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
