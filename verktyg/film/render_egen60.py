# Övningsfabrikens egna versioner, omgång 60. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def driv(d, pid, b, t0, pts, seg):
    t = t0
    for q in pts: d.mv(pid, t, t + seg, q); d.carry(b, pid, t, t + seg); t += seg
    return t

# ============ svb22966 Pendelspel – högst tre passningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 70), (40, 42), (70, 54)], [''] * 3)
team(d, 'o', ORA, [(66, 28), (60, 62), (28, 46)], [''] * 3)
bb = d.newball(rec(d, 'm1', 0)); bo = d.newball(rec(d, 'm2', 0))
arr = kedja(d, bb, 0.4, [('b0', None), ('b1', (36, 40)), ('m2', None)], fly=0.7, hold=0.35)
d.carry(bb, 'm2', arr[-1] + 0.35, arr[-1] + 0.5); t = d.pas(bb, arr[-1] + 0.5, rec(d, 'b2', arr[-1] + 1.3), 0.8); d.carry(bb, 'b2', t, t + 1.6)
arr2 = kedja(d, bo, 0.8, [('o0', None), ('o1', (62, 66)), ('m1', None)], fly=0.7, hold=0.35)
d.carry(bo, 'm1', arr2[-1] + 0.35, arr2[-1] + 0.5); t2 = d.pas(bo, arr2[-1] + 0.5, rec(d, 'o2', arr2[-1] + 1.3), 0.8); d.carry(bo, 'o2', t2, t + 1.6)
fp = [(0, 'Två lag, två bollar', 'Målvakterna spelar med båda.'),
      (1.2, 'Från kortsida till kortsida', 'Spela framåt.'),
      (arr[-1] - 0.2, 'Fram på tre passningar – poäng!', 'Räkna passningarna.'),
      (arr[-1] + 0.6, 'Tillbaka till samma färg', 'Spelbar för målvakten.')]
finish(d, 'svb22966', 'pendelspel-tre-passningar-of-svb22966', ['Pendelspel', 'Högst tre passningar'], 'Två lag + 2 MV · 15 × 12 m', fp, 'LEK',
       [('box', *BXF)], [lab(arr[-1], arr[-1] + 1.0, (70, 12), '+1'), lab(arr2[-1], arr2[-1] + 1.0, (30, 88), '+1')])

# ============ svb22973 Passningsspel – high five med andra laget ============
d = Drill()
team(d, 'b', B, [(28, 24), (72, 30), (66, 76), (30, 72)], [''] * 4)
team(d, 'o', ORA, [(50, 14), (84, 54), (50, 88), (18, 48)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0)); bo = d.newball(rec(d, 'o0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7); d.carry(bb, 'b1', t, t + 0.4)
d.mv('b0', 0.6, 1.8, (22, 44)); d.mv('b0', 2.2, 3.2, (32, 30))
t = d.pas(bb, t + 0.4, rec(d, 'b2', t + 1.2), 0.8); d.carry(bb, 'b2', t, t + 0.4); tb = t
d.mv('b1', tb - 0.6, tb + 0.6, (78, 50)); d.mv('b1', tb + 1.0, tb + 2.0, (68, 36))
t = d.pas(bb, t + 0.4, rec(d, 'b3', t + 1.1), 0.7); d.carry(bb, 'b3', t, t + 2.0)
d.mv('b2', t - 0.6, t + 0.6, (54, 84)); d.mv('b2', t + 1.0, t + 2.0, (64, 72))
t2 = d.pas(bo, 0.8, rec(d, 'o1', 1.8), 1.0); d.carry(bo, 'o1', t2, t2 + 0.4); d.mv('o0', 1.0, 2.2, (32, 20)); d.mv('o0', 2.6, 3.6, (50, 18))
t2 = d.pas(bo, t2 + 0.4, rec(d, 'o2', t2 + 1.4), 1.0); d.carry(bo, 'o2', t2, t2 + 2.6)
d.mv('o1', t2 - 0.6, t2 + 0.6, (76, 34)); d.mv('o1', t2 + 1.0, t2 + 2.0, (82, 56))
fp = [(0, 'Passa inom laget', 'En boll per lag.'),
      (1.2, 'High five med andra laget', 'Efter varje passning.'),
      (3.0, 'Spelbar igen', 'Titta upp.'),
      (5.0, 'Stegring: kullerbytta', 'I stället för high five.')]
finish(d, 'svb22973', 'passningsspel-high-five-andra-laget-of-svb22973', ['Passningsspel', 'High five med andra laget'], 'Två lag · 15 × 12 m', fp, 'LEK',
       [('box', *BXF)], [lab(1.6, 2.4, (10, 36), 'HIGH FIVE!'), lab(tb + 0.4, tb + 1.2, (88, 42), 'HIGH FIVE!')])

# ============ svb22981 Nummerboll – passaren pressar direkt ============
d = Drill()
P = [(30, 26), (72, 22), (66, 72), (28, 74), (50, 50)]
team(d, 'b', B, P, ['1', '2', '3', '4', '5'])
bb = d.newball(rec(d, 'b0', 0))
t = 0.4; order = [1, 2, 3, 4, 0]; prev = 0
for n in order:
    a = d.pas(bb, t, rec(d, f'b{n}', t + 0.8), 0.8)
    (x0, y0), (x1, y1) = P[prev], P[n]; mid = (x0 + (x1 - x0) * 0.6, y0 + (y1 - y0) * 0.6)
    d.mv(f'b{prev}', t + 0.1, a + 0.4, mid); d.mv(f'b{prev}', a + 0.7, a + 1.6, P[prev])
    d.carry(bb, f'b{n}', a, a + 0.4); t = a + 0.4; prev = n
d.carry(bb, 'b0', t, t + 1.2)
fp = [(0, 'Passa i nummerordning', '1 till 2 till 3 ...'),
      (1.0, 'Pressa direkt', 'Passaren jagar bollen.'),
      (3.0, 'Två tillslag', 'Titta före du tar emot.'),
      (5.0, 'Vet vem du ska passa', 'Byt ordning efter en stund.')]
finish(d, 'svb22981', 'nummerboll-passaren-pressar-of-svb22981', ['Nummerboll', 'Passaren pressar direkt'], '5 spelare · 15 × 12 m', fp, 'LEK',
       [('box', *BXF)], [lab(1.0, 2.0, (50, 12), 'PRESS!')])

# ============ svb22984 Fyra sidor – två sidor i rad ============
d = Drill()
S0 = [(36, 40), (50, 36), (64, 40), (36, 60), (50, 64), (64, 60)]
team(d, 'b', B, S0, [''] * 6)
bs = [d.newball(rec(d, f'b{i}', 0)) for i in range(6)]
for i, (x, y) in enumerate(S0):
    driv(d, f'b{i}', bs[i], 0.6 + 0.05 * i, [(x, 12 + (i // 3) * 8)], 1.4)
    driv(d, f'b{i}', bs[i], 2.2 + 0.05 * i, [(x, 44 + (i // 3) * 12)], 1.2)
    driv(d, f'b{i}', bs[i], 3.5 + 0.05 * i, [(x, 80 + (i // 3) * 8)], 1.2)
    driv(d, f'b{i}', bs[i], 5.0 + 0.05 * i, [(22 + (i % 3) * 4, 30 + i * 8)], 1.8)
fp = [(0, 'Fyra sidor med namn', 'Ledaren ropar.'),
      (0.5, '"Ett och tre!"', 'Nudda första sidan.'),
      (2.2, 'Direkt vidare', 'Till den andra sidan.'),
      (4.9, '"Fyra!"', 'Vänd snabbt.')]
finish(d, 'svb22984', 'fyra-sidor-tva-i-rad-of-svb22984', ['Fyra sidor', 'Två sidor i rad'], 'Alla med boll · 15 × 12 m', fp, 'LEK',
       [('box', *BXF)], [lab(0, 8, (50, 2), '1'), lab(0, 8, (90, 50), '2'), lab(0, 8, (50, 98), '3'), lab(0, 8, (10, 50), '4')])

# ============ svb23196 Spel 3 mot 3 – driv genom konmålen ============
d = Drill()
team(d, 'b', B, [(34, 70), (66, 72), (50, 56)], [''] * 3)
team(d, 'r', R, [(36, 34), (64, 30), (50, 44)], [''] * 3)
bb = d.newball(rec(d, 'b2', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7); d.mv('r1', 0.6, 1.6, (70, 40))
d.mv('b1', t, t + 0.6, (72, 56)); d.carry(bb, 'b1', t, t + 0.6)
t = d.pas(bb, t + 0.65, rec(d, 'b0', t + 1.35), 0.7)
d.mv('b0', t, t + 1.6, (30, 10)); d.carry(bb, 'b0', t, t + 1.6); d.mv('r0', t, t + 1.4, (38, 22))
tm = t + 1.6; d.mv('b0', tm, tm + 0.6, (30, 2)); d.carry(bb, 'b0', tm, tm + 0.6); d.carry(bb, 'b0', tm + 0.6, tm + 2.0)
tillbaka(d, tm + 0.6, tm + 2.0, [('b1', (66, 72)), ('r0', (36, 34)), ('r1', (64, 30))])
G = [('cone', x, y) for x in (24, 36, 64, 76) for y in (5, 95)]
fp = [(0, 'Spel 3 mot 3', 'Två konmål per lag.'),
      (1.2, 'Titta efter det öppna målet', 'Byt sida.'),
      (t - 0.2, 'Våga driva', 'Mål bara när bollen drivs igenom.'),
      (tm, 'Mål!', 'Hjälp till i försvaret.')]
finish(d, 'svb23196', 'spel-3-mot-3-driv-konmalen-of-svb23196', ['Spel 3 mot 3', 'Driv genom konmålen'], '3 mot 3', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)] + G, [lab(tm, tm + 1.2, (50, 12), 'MÅL!')])

# ============ svb23200 Spel 5 mot 5 – skjut ner bollarna ============
d = Drill()
team(d, 'b', B, [(30, 78), (70, 78), (50, 66), (32, 50), (68, 48)], [''] * 5)
team(d, 'r', R, [(34, 22), (66, 22), (50, 34), (36, 56), (64, 60)], [''] * 5)
tb = [d.newball((x + 1.2, 4.6)) for x in (30, 50, 70)]
bb = d.newball(rec(d, 'b2', 0))
t = d.pas(bb, 0.4, rec(d, 'b4', 1.1), 0.7); d.mv('b4', t, t + 1.0, (70, 30)); d.carry(bb, 'b4', t, t + 1.0)
d.mv('r1', 0.8, t + 1.0, (60, 20))
ts = d.pas(bb, t + 1.05, (70.6, 4.8), 0.6); d.pas(tb[2], ts, (74, -3), 0.4); hide(d, bb, ts + 0.3)
b2 = ny_boll(d, ts + 0.5, rec(d, 'r1', ts + 0.5)); d.carry(b2, 'r1', ts + 0.5, ts + 2.6); d.mv('r1', ts + 0.6, ts + 2.4, (60, 30))
tillbaka(d, ts + 0.4, ts + 2.2, [('b4', (68, 48))])
fp = [(0, 'Spel 5 mot 5', 'Tre bollar på koner per lag.'),
      (1.0, 'Spela fram till ett bra läge', 'Byt sida.'),
      (ts - 0.4, 'Skjut ner bollen!', 'En poäng.'),
      (ts + 0.4, 'Försvara konerna', 'Alla tre ner först vinner.')]
finish(d, 'svb23200', 'spel-5-mot-5-skjut-ner-bollarna-of-svb23200', ['Spel 5 mot 5', 'Skjut ner bollarna'], '5 mot 5', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)] + [('cone', x, y) for x in (30, 50, 70) for y in (5, 95)], [lab(ts, ts + 1.2, (84, 12), '+1')])

# ============ svb23201 Spel 7 mot 7 – mål efter inlägg räknas dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 80), (70, 80), (50, 66), (24, 48), (76, 52), (50, 36)], [''] * 6)
team(d, 'r', R, [(36, 18), (64, 16), (50, 26), (38, 44), (62, 42), (50, 58)], [''] * 6)
bb = d.newball(rec(d, 'b2', 0))
t = d.pas(bb, 0.4, rec(d, 'b4', 1.2), 0.8); d.mv('b4', t, t + 1.2, (80, 22)); d.carry(bb, 'b4', t, t + 1.2)
d.mv('r4', t, t + 1.2, (70, 30)); d.mv('b5', t, t + 1.4, (52, 16)); d.mv('r2', t, t + 1.4, (44, 20))
t = d.pas(bb, t + 1.25, rec(d, 'b5', t + 1.95), 0.7); d.mv('m2', t - 0.6, t, (54, 7))
tg = shoot(d, bb, t + 0.05, (42, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b4', (76, 52)), ('b5', (50, 36)), ('r4', (62, 42)), ('r2', (50, 26)), ('m2', (50, 6))])
fp = [(0, 'Spel 7 mot 7', 'Med målvakter.'),
      (1.2, 'Spela ut till kanten', 'Driv i fart.'),
      (t - 0.7, 'Inlägg!', 'Fyll straffområdet.'),
      (tg - 0.2, 'Mål efter inlägg – två mål!', 'Avsluta direkt.')]
finish(d, 'svb23201', 'spel-7-mot-7-inlagg-dubbelt-of-svb23201', ['Spel 7 mot 7', 'Mål efter inlägg räknas dubbelt'], '7 mot 7', fp, 'SMÅLAGSSPEL',
       plan(), [lab(t - 0.7, t + 0.2, (90, 30), 'INLÄGG'), lab(tg, tg + 1.4, (24, 12), '2 MÅL')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
