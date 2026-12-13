# Övningsfabrikens egna versioner, omgång 45. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *
BX = (20, 20, 80, 80)

# ============ svb387 Speldjup bakåt – linjespelare med ett tillslag ============
d = Drill()
d.p('m1', 'A', MVC, (50, 94)); d.p('m2', 'B', MVC, (50, 6)); d.p('c', 'C', MVC, (40, 58)); d.p('dd', 'D', B, (60, 42))
for i, q in enumerate([(13, 36), (13, 64), (87, 36), (87, 64)]): d.p('x' + str(i), 'X', JK, q)
team(d, 'r', R, [(36, 40), (56, 62), (68, 26), (46, 78)], ['O'] * 4)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('x1', (13, 66)), ('c', (38, 56)), ('x2', (87, 38)), ('dd', (58, 34))], fly=0.75, hold=0.3)
d.mv('r3', 0.4, arr[0], (36, 74)); d.mv('r0', arr[0], arr[1], (34, 46)); d.mv('r1', arr[1] - 0.3, arr[2], (52, 54)); d.mv('r2', arr[2] - 0.3, arr[3], (68, 32))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.7), 0.7); catch(d, bb, tm, 'm2', 0.5); hide(d, bb, tm + 0.55)
tillbaka(d, tm + 0.4, tm + 1.8, [('x1', (13, 64)), ('c', (40, 58)), ('x2', (87, 36)), ('dd', (60, 42)), ('r0', (36, 40)), ('r1', (56, 62)), ('r2', (68, 26)), ('r3', (46, 78))])
fp = [(0, 'Lag X på linjerna', 'Spelar med A, B, C och D.'),
      (arr[0], 'Linjespelare: ett tillslag', 'Tänk före.'),
      (arr[2], 'Fem passningar i rad', 'Gör planen stor.'),
      (tm - 0.1, 'Fem i rad: 1 poäng', 'Bollvinst för O: 4 mot 2 mot C och D.')]
finish(d, 'svb387', 'speldjup-bakat-linjespelare-of-svb387', ['Speldjup bakåt', 'Linjespelare med ett tillslag'], 'Possession + 3 MV · 30 × 20 m', fp, 'MÅLVAKT',
       plan(), counter(arr + [tm], (93, 50), '') + [lab(arr[0], arr[0] + 1.0, (24, 74), '1 TILLSLAG'), lab(tm, tm + 1.0, (70, 10), '+1')])
tva_mal()

# ============ svb388 Speldjup bakåt – första tillslaget åt sidan ============
d = Drill()
d.p('a', 'A', MVC, (50, 80)); d.p('b', 'B', B, (28, 54)); d.p('c', 'C', B, (72, 54)); d.p('dd', 'D', B, (50, 28))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.4, rec(d, 'b', 1.1), 0.7); d.mv('b', t, t + 0.4, (24, 50)); d.carry(bb, 'b', t, t + 0.4); ts1 = t; t += 0.4
t = d.pas(bb, t, rec(d, 'a', t + 0.7), 0.7); d.carry(bb, 'a', t, t + 0.3); t += 0.3
d.mv('b', t, t + 0.6, (28, 54))
t = d.pas(bb, t, rec(d, 'c', t + 0.7), 0.7); d.mv('c', t, t + 0.4, (76, 50)); d.carry(bb, 'c', t, t + 0.4); ts2 = t; t += 0.4
t = d.pas(bb, t, rec(d, 'a', t + 0.7), 0.7); d.carry(bb, 'a', t, t + 0.3); t += 0.3
d.mv('c', t, t + 0.6, (72, 54))
t = d.pas(bb, t, rec(d, 'dd', t + 0.8), 0.8); td = t
d.mv('dd', t, t + 1.6, (50, 80)); d.carry(bb, 'dd', t, t + 1.6)
d.mv('a', t - 0.5, t + 0.9, (28, 54)); d.mv('c', t + 0.3, t + 1.5, (50, 28)); d.mv('b', t + 1.4, t + 2.6, (72, 54)); te = t + 2.6
fp = [(0, 'A passar till B', 'Första tillslaget åt sidan.'),
      (ts1 + 0.6, 'Tillbaka till A', 'Sedan samma sak med C.'),
      (td - 0.6, 'D driver till A:s plats', 'Alla flyttar ett steg.'),
      (te - 0.8, 'D fortsätter', 'Passningar till A, B och C.')]
finish(d, 'svb388', 'speldjup-bakat-forsta-tillslaget-of-svb388', ['Speldjup bakåt', 'Första tillslaget åt sidan'], 'Grupper om 4 · 3 MV', fp, 'MÅLVAKT',
       [('cone', 50, 84), ('cone', 24, 54), ('cone', 76, 54), ('cone', 50, 24)],
       [lab(ts1, ts1 + 0.9, (16, 44), 'ÅT SIDAN'), lab(ts2, ts2 + 0.9, (84, 44), 'ÅT SIDAN')])

# ============ svb381 Inlägg – fånga i luften ger poäng ============
d = Drill()
d.p('m2', 'MV', MVC, (50, 6)); d.p('m3', 'MV', MVC, (50, 94)); d.p('m1', 'MV', MVC, (93, 50))
team(d, 'b', B, [(36, 50), (60, 48), (48, 36), (20, 46), (80, 38)], [''] * 5)
team(d, 'r', R, [(36, 74), (62, 70), (50, 60), (20, 70), (80, 24)], [''] * 5)
bb = d.newball(rec(d, 'm1', 0))
d.mv('m2', 0.6, 1.5, (54, 8)); t = d.pas(bb, 0.4, rec(d, 'm2', 1.7), 1.3); catch(d, bb, t, 'm2', 0.6); tc = t; t += 0.6
d.mv('b4', t - 0.4, t + 0.3, (80, 40)); t = d.pas(bb, t, rec(d, 'b4', t + 0.9), 0.9)
d.mv('b4', t, t + 1.6, (80, 78)); d.carry(bb, 'b4', t, t + 1.6)
d.mv('b0', t, t + 2.0, (44, 82)); d.mv('r0', t + 0.2, t + 2.0, (38, 86)); d.mv('b1', t, t + 2.0, (58, 70)); d.mv('r1', t + 0.2, t + 2.0, (64, 76))
d.mv('b2', t, t + 2.0, (48, 56)); t += 1.6
ti = t; t = d.pas(bb, t + 0.1, rec(d, 'b0', t + 1.0), 0.9)
d.mv('m3', t - 0.2, t + 0.3, (46, 94)); tg = shoot(d, bb, t + 0.02, (55, 101)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.3, tg + 2.2, [('b0', (36, 50)), ('b1', (60, 48)), ('b2', (48, 36)), ('b4', (80, 38)), ('r0', (36, 74)), ('r1', (62, 70)), ('m2', (50, 6)), ('m3', (50, 94))])
fp = [(0, 'Inlägg mot målvakten', 'Ta bollen i högsta punkten.'),
      (tc - 0.1, 'Fångad i luften: 1 poäng', 'Utkast till kantspelaren.'),
      (ti - 0.4, 'Inlägg – bollen i spel', 'Bakom backlinjen.'),
      (tg - 0.2, 'Direktavslut på inlägg: 2 poäng', 'Variant: 5 mot 5.')]
finish(d, 'svb381', 'inlagg-fanga-i-luften-of-svb381', ['Inlägg', 'Fånga i luften ger poäng'], '3 mot 3 + kantspelare + 3 MV · 30 × 60 m', fp, 'INLÄGG',
       [('box', *BXF), ('line', [(28, 4), (28, 96)]), ('line', [(72, 4), (72, 96)])],
       [lab(tc, tc + 1.0, (30, 10), '+1'), lab(tg, tg + 1.2, (24, 90), '+2')])
tva_mal()

# ============ svb383 Speldjup bakåt – passa genom porten ============
d = Drill()
d.p('a', 'A', MVC, (50, 92)); d.p('b', 'B', MVC, (54, 66)); d.p('c', 'C', MVC, (50, 8))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.4, rec(d, 'b', 1.1), 0.7); d.carry(bb, 'b', t, t + 0.35); t += 0.35
tp = t; t = d.pas(bb, t, rec(d, 'c', t + 1.0), 1.0); d.carry(bb, 'c', t, t + 0.4)
d.mv('a', t - 0.3, t + 1.0, (46, 66)); d.mv('b', t - 0.3, t + 1.0, (54, 92)); t += 1.0
t = d.pas(bb, t, rec(d, 'a', t + 1.0), 1.0); d.carry(bb, 'a', t, t + 0.35); t += 0.35
t = d.pas(bb, t, rec(d, 'c', t + 1.0), 1.0); d.carry(bb, 'c', t, t + 0.35); t += 0.35
t = d.pas(bb, t, rec(d, 'b', t + 1.1), 1.1); d.carry(bb, 'b', t, t + 0.35); hide(d, bb, t + 0.4)
fp = [(0, 'A passar till B', 'Ta emot med fotens insida.'),
      (tp - 0.2, 'Genom porten till C', 'Utanför porten: gör om.'),
      (tp + 1.2, 'A och B byter plats', 'C spelar vidare.'),
      (t - 1.6, 'Genom porten igen', 'Variant: ett tillslag.')]
finish(d, 'svb383', 'speldjup-bakat-genom-porten-of-svb383', ['Speldjup bakåt', 'Passa genom porten'], '3 MV · mål 20–25 m isär', fp, 'MÅLVAKT',
       [('cone', 46, 40), ('cone', 56, 40)], [lab(tp + 0.3, tp + 1.2, (70, 40), 'PORTEN')])
tva_mal()

# ============ svb1983 Bilda ringar – bollen runt ringen ============
d = Drill()
start = [(26, 26), (50, 30), (74, 28), (34, 50), (62, 46), (76, 66), (28, 74), (50, 68), (66, 76)]
mitt = [(40, 34), (58, 38), (64, 30), (44, 56), (58, 58), (70, 56), (36, 64), (52, 62), (62, 70)]
team(d, 'b', B, start, [''] * 9); d.p('t', 'T', T_COL, (50, 88))
grp = [((34, 36), [3, 0, 1]), ((66, 38), [2, 4, 5]), ((50, 64), [6, 7, 8])]
for i, q in enumerate(mitt): d.mv('b' + str(i), 0.2, 2.2, q)
tr = 2.4; balls = []
for c, ids in grp:
    for k, (dx, dy) in zip(ids, [(0, -4), (-4, 3), (4, 3)]): d.mv('b' + str(k), tr, tr + 1.2, (c[0] + dx, c[1] + dy))
    bb = d.newball(rec(d, 'b' + str(ids[0]), 0)); d.carry(bb, 'b' + str(ids[0]), 0, tr + 1.3); balls.append((bb, ids))
for bb, ids in balls:
    t = tr + 1.4
    for k in ids[1:] + ids[:1]: t = d.pas(bb, t, rec(d, 'b' + str(k), t + 0.4), 0.4); d.carry(bb, 'b' + str(k), t, t + 0.3); t += 0.3
te = t
for i, q in enumerate(start): d.mv('b' + str(i), te + 0.8, te + 2.4, q)
fp = [(0, 'Spring fritt i ytan', 'Lyssna på tränaren.'),
      (tr - 0.2, 'Tränaren ropar en siffra', 'Bilda ringar – tre i varje.'),
      (tr + 1.3, 'Bollen ett varv runt ringen', 'Från hand till hand.'),
      (te - 0.2, 'Sätt er – först klar vinner', 'Variant: tränaren visar fingrar.')]
finish(d, 'svb1983', 'bilda-ringar-boll-runt-of-svb1983', ['Bilda ringar', 'Bollen runt ringen'], 'Lek · 20 × 20 m', fp, 'LEK',
       [('box', *BX)], [lab(tr - 0.1, tr + 1.2, (66, 90), '"TRE!"'), lab(te, te + 0.8, (30, 88), 'SITT!')])

# ============ svb1984 Stopp – med boll i händerna ============
d = Drill()
P0 = [(28, 28), (50, 26), (72, 30), (30, 50), (66, 52), (28, 72), (50, 74), (72, 72)]
P1 = [(40, 34), (62, 32), (74, 46), (36, 60), (54, 48), (40, 74), (60, 66), (74, 64)]
P2 = [(30, 40), (46, 36), (62, 26), (26, 62), (52, 58), (34, 70), (64, 74), (72, 54)]
team(d, 'b', B, P0, [''] * 8); d.p('t', 'T', T_COL, (50, 88))
for i in range(8):
    p = 'b' + str(i); d.mv(p, 0.3, 2.2, P1[i]); d.mv(p, 3.8, 5.8, P2[i]); d.mv(p, 7.6, 9.4, P0[i])
    bb = d.newball(rec(d, p, 0)); d.carry(bb, p, 0, 9.6)
fp = [(0, 'Spring med bollen', 'Lyssna på siffran.'),
      (2.2, '1 – på ett ben', 'Bollen över huvudet.'),
      (3.8, '2 – spring vidare', 'Håll bollen med båda händer.'),
      (5.8, '4 – på rygg', 'Bollen på magen.')]
finish(d, 'svb1984', 'stopp-boll-i-handerna-of-svb1984', ['Stopp', 'Med boll i händerna'], 'Lek · 20 × 20 m', fp, 'LEK',
       [('box', *BX)], [lab(2.2, 3.7, (66, 90), '"ETT!"'), lab(3.8, 4.6, (66, 90), '"TVÅ!"'), lab(6.0, 7.4, (66, 90), '"FYRA!"')])

# ============ svb1985 Färgkull – kulla med bollen ============
d = Drill()
team(d, 'r', R, [(30, 30), (66, 40), (40, 66)], [''] * 3)
team(d, 'b', B, [(54, 28), (74, 66), (28, 48)], [''] * 3)
team(d, 'w', JK, [(48, 50), (60, 72), (72, 28)], [''] * 3)
d.p('t', 'T', T_COL, (50, 88))
bb = d.newball(rec(d, 'r0', 0))
d.mv('r1', 0.4, 1.6, (50, 34)); d.mv('b0', 0.6, 1.8, (56, 28))
t = d.pas(bb, 1.0, rec(d, 'r1', 1.7), 0.7); d.carry(bb, 'r1', t, t + 0.6); tk1 = t + 0.3
d.mv('r2', 1.4, 3.0, (44, 52)); d.mv('w0', 1.8, 3.2, (48, 58))
t = d.pas(bb, t + 0.6, rec(d, 'r2', t + 1.4), 0.8); d.carry(bb, 'r2', t, t + 0.6); tk2 = t + 0.3
d.mv('w2', 3.0, 4.2, (68, 34)); t = d.pas(bb, t + 0.8, rec(d, 'w2', t + 1.6), 0.8); d.carry(bb, 'w2', t, t + 0.6); tv = t
d.mv('r0', tv, tv + 1.4, (24, 24)); d.mv('r1', tv, tv + 1.4, (56, 22))
tillbaka(d, tv + 1.6, tv + 3.0, [('r0', (30, 30)), ('r1', (66, 40)), ('r2', (40, 66)), ('b0', (54, 28)), ('w0', (48, 50)), ('w2', (72, 28))])
fp = [(0, 'Tränaren ropar "Röd!"', 'Röda jagar med bollen.'),
      (tk1 - 0.3, 'Nudda med bollen: kullad', 'Med boll får du inte springa.'),
      (tk2 - 0.3, 'Kasta till den som är nära', 'Kullad: sätt dig.'),
      (tv - 0.4, 'Ny färg: "Vit!"', 'Vita jagar – alla är med igen.')]
finish(d, 'svb1985', 'fargkull-kulla-med-bollen-of-svb1985', ['Färgkull', 'Kulla med bollen'], 'Lek · tre färger · 20 × 20 m', fp, 'LEK',
       [('box', *BX)], [lab(0.1, 1.2, (66, 90), '"RÖD!"'), lab(tk1, tk1 + 1.2, (62, 24), 'SITT'), lab(tk2, tk2 + 1.2, (36, 58), 'SITT'),
                        lab(tv - 0.4, tv + 1.0, (66, 90), '"VIT!"')])

if __name__ == "__main__": render(C, sys.argv)
