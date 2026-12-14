# Övningsfabrikens egna versioner, omgång 59. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def driv(d, pid, b, t0, pts, seg):
    t = t0
    for q in pts: d.mv(pid, t, t + seg, q); d.carry(b, pid, t, t + seg); t += seg
    return t

# ============ svb23484 Barnen väljer lek – tre stationer ============
d = Drill()
d.p('t', 'T', T_COL, (50, 52))
team(d, 'b', B, [(38, 44), (50, 38), (62, 44), (62, 58), (50, 64), (38, 58)], [''] * 6)
bs = [d.newball(rec(d, f'b{i}', 0)) for i in range(6)]
P1 = [(26, 18), (38, 26), (64, 18), (74, 26), (42, 80), (58, 82)]
P2 = [(32, 24), (30, 14), (70, 24), (66, 14), (50, 76), (44, 86)]
P3 = [(64, 20), (72, 12), (44, 78), (56, 86), (28, 16), (36, 28)]
P4 = [(70, 26), (62, 14), (50, 84), (60, 78), (34, 20), (26, 26)]
for i in range(6): driv(d, f'b{i}', bs[i], 0.3, [P1[i], P2[i]], 1.8)
for i in range(6): driv(d, f'b{i}', bs[i], 4.5, [P3[i], P4[i]], 1.6)
Z = [('zone', 18, 6, 46, 34, (255, 220, 80), 'KULL'), ('zone', 54, 6, 82, 34, (255, 220, 80), 'STAFETT'), ('zone', 30, 66, 70, 94, (255, 220, 80), 'SKJUT')]
fp = [(0, 'Tre lekar att välja på', 'Tränaren visar stationerna.'),
      (0.6, 'Välj själv', 'Driv bollen till din station.'),
      (2.4, 'Lek på stationen', 'Ha roligt!'),
      (4.4, 'Byt station', 'Alla får prova allt.')]
finish(d, 'svb23484', 'barnen-valjer-lek-tre-stationer-of-svb23484', ['Barnen väljer lek', 'Tre stationer'], 'Lekstationer', fp, 'LEK',
       [('box', *BXF)] + Z, [lab(4.3, 5.3, (50, 44), 'BYT!')])

# ============ svb8153 Driva boll – jägaren har också boll ============
d = Drill()
team(d, 'b', B, [(30, 20), (70, 20), (50, 50), (30, 76), (70, 76)], [''] * 5)
team(d, 'o', ORA, [(22, 88)], [''])
bs = [d.newball(rec(d, f'b{i}', 0)) for i in range(5)]; bo = d.newball(rec(d, 'o0', 0))
RT = [[(56, 28), (72, 52), (50, 84), (30, 56), (44, 22)],
     [(44, 36), (26, 52), (40, 82), (74, 70), (70, 30)],
     [(64, 66), (76, 84), (78, 60), (60, 36), (36, 40)],
     [(24, 52), (40, 30), (62, 22), (54, 54), (26, 80)],
     [(62, 56), (50, 70), (24, 64), (24, 32), (58, 10)]]
for i in range(5): driv(d, f"b{i}", bs[i], 0.3, RT[i], 1.4)
driv(d, 'o0', bo, 0.3, [(46, 76), (68, 80), (74, 66), (64, 56), (44, 64)], 1.4)
fp = [(0, 'Driv mellan sidorna', 'Titta upp.'),
      (1.4, 'Jägaren driver också boll', 'Kulla de andra.'),
      (3.6, 'Kullad – ny jägare!', 'Byt roll direkt.'),
      (5.0, 'Byt riktning snabbt', 'Boll nära foten.')]
finish(d, 'svb8153', 'driva-boll-jagaren-har-boll-of-svb8153', ['Driva boll', 'Jägaren har också boll'], '6 barn · 15 × 15 m', fp, 'LEK',
       [('box', *BXF)], [lab(3.4, 4.6, (88, 90), 'KULL!')])

# ============ svb8157 Bollstafett – sista barnet driver fram ============
d = Drill()
team(d, 'a', B, [(36, 20), (36, 34), (36, 48), (36, 62), (36, 76)], [''] * 5)
team(d, 'c', ORA, [(64, 20), (64, 34), (64, 48), (64, 62), (64, 76)], [''] * 5)
ba = d.newball(rec(d, 'a0', 0)); bc = d.newball(rec(d, 'c0', 0))
for pre, b, x, t0 in (('a', ba, 36, 0.3), ('c', bc, 64, 0.5)):
    arr = kedja(d, b, t0, [(f'{pre}{i}', None) for i in range(1, 5)], fly=0.4, hold=0.3)
    s = 1 if x < 50 else -1; t = arr[-1] + 0.3
    t = driv(d, f'{pre}4', b, t, [(x - s * 10, 70)], 0.6); t = driv(d, f'{pre}4', b, t, [(x - s * 10, 14)], 2.0); t = driv(d, f'{pre}4', b, t, [(x, 20)], 0.6)
    for i in range(4): d.mv(f'{pre}{i}', arr[-1] + 0.6, arr[-1] + 1.6, (x, 34 + 14 * i))
    d.carry(b, f'{pre}4', t, t + 0.6)
fp = [(0, 'Bollstafett', 'Lag om fyra till sex.'),
      (0.4, 'Över huvudet, under benen', 'Varannan gång.'),
      (2.8, 'Sista barnet driver fram', 'Runt konen och först i ledet.'),
      (6.0, 'Klart när alla är tillbaka', 'Heja på laget!')]
finish(d, 'svb8157', 'bollstafett-sista-driver-fram-of-svb8157', ['Bollstafett', 'Sista barnet driver fram'], 'Lag om 4–6', fp, 'LEK',
       [('box', *BXF), ('cone', 36, 10), ('cone', 64, 10), ('cone', 36, 86), ('cone', 64, 86)], [lab(0.4, 1.0, (20, 26), 'ÖVER'), lab(1.0, 1.7, (20, 40), 'UNDER')])

# ============ svb8163 Skjuta – slalom innan avslutet ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 86), (24, 92), (18, 92)], ['A', '', ''])
team(d, 'o', ORA, [(70, 14), (76, 8), (82, 8)], ['B', '', ''])
ba = d.newball(rec(d, 'b0', 0)); bo = d.newball(rec(d, 'o0', 0))
t = driv(d, 'b0', ba, 0.3, [(40, 72), (24, 60), (36, 48)], 0.7)
d.mv('b0', t, t + 0.5, (44, 38)); t1 = d.pas(ba, t, rec(d, 'b0', t + 0.5), 0.5); d.carry(ba, 'b0', t1, t1 + 0.2)
d.mv('m2', t1 - 0.3, t1 + 0.3, (46, 7)); tg1 = shoot(d, ba, t1 + 0.25, (56, -1)); hide(d, ba, tg1 + 0.3)
t = driv(d, 'o0', bo, 0.7, [(60, 28), (76, 40), (64, 52)], 0.7)
d.mv('o0', t, t + 0.5, (56, 62)); t2 = d.pas(bo, t, rec(d, 'o0', t + 0.5), 0.5); d.carry(bo, 'o0', t2, t2 + 0.2)
d.mv('m1', t2 - 0.3, t2 + 0.3, (54, 93)); tg2 = shoot(d, bo, t2 + 0.25, (42, 101)); hide(d, bo, tg2 + 0.3)
n1 = ny_boll(d, tg1 + 0.5, rec(d, 'm2', tg1 + 0.5)); d.carry(n1, 'm2', tg1 + 0.5, tg2 + 2.4)
n2 = ny_boll(d, tg2 + 0.5, rec(d, 'm1', tg2 + 0.5)); d.carry(n2, 'm1', tg2 + 0.5, tg2 + 2.4)
d.mv('b0', tg1 + 0.3, tg1 + 2.4, (88, 8)); d.mv('o0', tg2 + 0.2, tg2 + 2.2, (12, 92))
fp = [(0, 'Slalom runt konerna', 'Små tillslag.'),
      (2.2, 'Spela snett framåt', 'Titta på målet.'),
      (tg1 - 0.2, 'Avslut!', 'Sedan B åt andra hållet.'),
      (tg2 + 0.3, 'Sist i motsatt led', 'Byt målvakt efter några minuter.')]
finish(d, 'svb8163', 'skjuta-slalom-avslut-of-svb8163', ['Skjuta', 'Slalom innan avslutet'], '8 barn + 2 MV · 20 m', fp, 'AVSLUT',
       [('box', *BXF), ('cone', 34, 66), ('cone', 28, 54), ('cone', 66, 34), ('cone', 72, 46)], [lab(tg1, tg1 + 1.0, (72, 12), 'MÅL!'), lab(tg2, tg2 + 1.0, (28, 88), 'MÅL!')])
tva_mal()

# ============ svb11257 Driva boll – byt rektangel genom porten ============
d = Drill()
TOP = [(24, 14), (50, 12), (76, 16), (30, 34), (56, 30), (74, 38)]
BOT = [(26, 62), (48, 70), (74, 64), (30, 88), (54, 86), (76, 84)]
team(d, 'b', B, TOP, [''] * 6); team(d, 'o', ORA, BOT, [''] * 6)
bb = [d.newball(rec(d, f'b{i}', 0)) for i in range(6)]; bo = [d.newball(rec(d, f'o{i}', 0)) for i in range(6)]
J = [(10, 6), (-8, 8), (-10, -6), (8, -6), (-8, 8), (6, -10)]
for i in range(6):
    (x, y), (dx, dy) = TOP[i], J[i]; driv(d, f'b{i}', bb[i], 0.3, [(x + dx, y + dy), (x, y)], 1.3)
    (x, y), (dx, dy) = BOT[i], J[5 - i]; driv(d, f'o{i}', bo[i], 0.3, [(x + dx, y - dy), (x, y)], 1.3)
for i in range(6):
    t = 2.9 + 0.45 * i
    d.mv(f'b{i}', t, t + 1.0, (34, 46)); d.carry(bb[i], f'b{i}', t, t + 1.0)
    d.mv(f'b{i}', t + 1.0, t + 1.4, (34, 54)); d.carry(bb[i], f'b{i}', t + 1.0, t + 1.4)
    q = BOT[(i + 2) % 6]; d.mv(f'b{i}', t + 1.4, t + 2.6, (q[0] - 4, q[1] + 2)); d.carry(bb[i], f'b{i}', t + 1.4, t + 2.6)
    d.mv(f'o{i}', t, t + 1.0, (66, 54)); d.carry(bo[i], f'o{i}', t, t + 1.0)
    d.mv(f'o{i}', t + 1.0, t + 1.4, (66, 46)); d.carry(bo[i], f'o{i}', t + 1.0, t + 1.4)
    q = TOP[(i + 3) % 6]; d.mv(f'o{i}', t + 1.4, t + 2.6, (q[0] + 4, q[1] - 2)); d.carry(bo[i], f'o{i}', t + 1.4, t + 2.6)
fp = [(0, 'Driv i din rektangel', 'Titta upp.'),
      (1.2, 'Boll nära foten', 'Små tillslag.'),
      (2.8, 'Signal – byt rektangel!', 'Genom en konport.'),
      (5.0, 'Fart när du byter', 'Stegring: fyra kvadrater.')]
finish(d, 'svb11257', 'driva-boll-byt-rektangel-port-of-svb11257', ['Driva boll', 'Byt rektangel genom porten'], '12 barn · 20 × 20 m', fp, 'LEK',
       [('box', *BXF), ('line', [(16, 50), (84, 50)]), ('cone', 29, 50), ('cone', 39, 50), ('cone', 61, 50), ('cone', 71, 50)], [lab(2.7, 3.7, (50, 44), 'BYT!')])

# ============ svb11340 Rädda distansskott – poäng för räddning ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(34, 72), (66, 74), (50, 34)], ['A', 'B', 'C'])
team(d, 'r', R, [(50, 62), (36, 28), (64, 24)], ['D', 'E', 'F'])
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.1), 0.7); d.mv('b0', t, t + 0.7, (38, 58)); d.carry(bb, 'b0', t, t + 0.7)
d.mv('r0', 0.8, t + 0.7, (46, 56)); t = t + 0.75
d.mv('m2', t, t + 0.8, (46, 8)); ts = d.pas(bb, t, rec(d, 'm2', t + 1.1), 1.1); tc = catch(d, bb, ts, 'm2', 0.6)
d.mv('b2', t, t + 1.0, (46, 22))
t = d.pas(bb, tc, rec(d, 'r1', tc + 0.8), 0.8); d.mv('r1', t, t + 0.7, (40, 42)); d.carry(bb, 'r1', t, t + 0.7); t += 0.75
d.mv('m1', t, t + 0.8, (54, 92)); ts2 = d.pas(bb, t, rec(d, 'm1', t + 1.1), 1.1); tc2 = catch(d, bb, ts2, 'm1', 0.6); d.carry(bb, 'm1', tc2, tc2 + 1.6)
tillbaka(d, tc2, tc2 + 1.6, [('b0', (34, 72)), ('r0', (50, 62)), ('r1', (36, 28)), ('b2', (50, 34)), ('m2', (50, 6))])
fp = [(0, 'Målvakten spelar ut till A', 'Skott bakom mittlinjen.'),
      (ts - 1.0, 'Distansskott', 'Målvakt: grundposition.'),
      (ts - 0.2, 'Räddning – en poäng!', 'Fånga bollen.'),
      (ts2 - 1.0, 'E skjuter mot målvakt 1', 'C tar returer på andra halvan.')]
finish(d, 'svb11340', 'radda-distansskott-poang-of-svb11340', ['Rädda distansskott', 'Poäng för räddning'], '2 mot 1 + MV · 25 × 20 m', fp, 'MÅLVAKT',
       plan(), [lab(ts, ts + 1.2, (70, 12), '+1'), lab(ts2, ts2 + 1.2, (30, 88), '+1')])
tva_mal()

# ============ svb11505 Ta bollen 1 mot 1 – målvakten är med ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(44, 74)], ['A']); team(d, 'r', R, [(50, 44)], ['B'])
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.1), 0.7); d.carry(bb, 'b0', t, t + 0.4); d.mv('r0', 0.6, 1.5, (46, 62))
t = d.pas(bb, t + 0.4, rec(d, 'm1', t + 1.0), 0.6); tb = t; tc = catch(d, bb, t, 'm1', 0.5)
d.mv('b0', tb - 0.3, tc + 0.5, (64, 68)); d.mv('r0', tb, tc + 0.6, (54, 60))
t = d.pas(bb, tc, rec(d, 'b0', tc + 0.8), 0.8); d.mv('b0', t, t + 1.2, (58, 26)); d.carry(bb, 'b0', t, t + 1.2)
d.mv('r0', t, t + 1.2, (50, 36)); d.mv('m2', t + 0.6, t + 1.2, (54, 7))
tg = shoot(d, bb, t + 1.25, (42, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b0', (44, 74)), ('r0', (50, 44)), ('m2', (50, 6))])
fp = [(0, 'Målvakten rullar ut', 'Sedan 1 mot 1.'),
      (tb - 0.4, 'Tillbaka till målvakten', 'Använd målvakten.'),
      (tc, 'Ny chans', 'Våga utmana.'),
      (tg - 0.2, 'Mål!', 'Byt efter mål eller viss tid.')]
finish(d, 'svb11505', 'ta-bollen-1-mot-1-malvakten-of-svb11505', ['Ta bollen 1 mot 1', 'Målvakten är med'], '1 + MV mot 1 + MV · 20 × 15 m', fp, 'LEK',
       [('box', *BXF)], [lab(tb, tb + 1.0, (70, 88), 'TILLBAKA'), lab(tg, tg + 1.2, (72, 12), 'MÅL!')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
