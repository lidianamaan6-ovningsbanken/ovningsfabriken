# Övningsfabrikens egna versioner, omgång 36. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

def kedja(d, b, t, steps, fly=0.75, hold=0.35):
    arr = []
    for pid, mvp in steps:
        if mvp: d.mv(pid, t - 0.3, t + 0.5, mvp)
        t = d.pas(b, t, rec(d, pid, t + fly), fly); arr.append(t)
        d.carry(b, pid, t, t + hold); t += hold
    return arr

def nedrakning(t0, t1, n, pos): return [lab(t0 + i, min(t0 + i + 1, t1 + 0.6), pos, str(n - i)) for i in range(int(t1 - t0) + 1)]
B9 = [(30, 80), (50, 82), (70, 80), (24, 62), (42, 64), (58, 64), (76, 62), (50, 54)]           # 8 utespelare, eget mål nere
R9 = [(30, 20), (50, 18), (70, 20), (24, 38), (42, 36), (58, 36), (76, 38), (50, 46)]           # 8 utespelare, eget mål uppe

# ============ svb38491 Fylla på framåt ============
d = Drill(); BX = (36, 14, 64, 86)
team(d, 'z', B, [(50, 74), (50, 50), (50, 26)], ['', '', '']); d.p('s0', '', B, (44, 92)); d.p('s1', '', B, (56, 92)); d.p('r0', '', R, (55, 45))
bb = d.newball(rec(d, 's0', 0))
d.mv('s0', 0.3, 0.9, (44, 84)); d.carry(bb, 's0', 0.3, 0.9)
d.mv('z0', 0.6, 1.4, (53, 74)); t1 = d.pas(bb, 0.95, rec(d, 'z0', 1.55), 0.6); d.carry(bb, 'z0', t1, t1 + 0.3)
d.mv('s1', 0.6, 2.3, (59, 66)); t2 = d.pas(bb, t1 + 0.3, rec(d, 's1', t1 + 0.9), 0.6); d.carry(bb, 's1', t2, t2 + 0.35)
d.mv('s0', 1.2, 2.8, (41, 60)); d.mv('s0', 3.0, 4.3, (55, 41))
d.mv('z1', 2.4, 3.2, (42, 52)); d.mv('r0', 2.6, 3.4, (49, 50))
t3 = d.pas(bb, t2 + 0.35, rec(d, 'z1', t2 + 1.05), 0.7); d.carry(bb, 'z1', t3, t3 + 0.35)
d.mv('r0', t3 + 0.1, t3 + 0.8, (50, 46))
t4 = d.pas(bb, t3 + 0.35, rec(d, 's0', t3 + 0.95), 0.6); d.carry(bb, 's0', t4, t4 + 0.3)
d.mv('z2', t4 - 0.4, t4 + 0.3, (47, 27)); t5 = d.pas(bb, t4 + 0.3, rec(d, 'z2', t4 + 0.95), 0.65); d.carry(bb, 'z2', t5, t5 + 0.4); hide(d, bb, t5 + 0.45)
for pid, q, dur in [('s0', (44, 92), 2.4), ('s1', (56, 92), 2.0), ('z0', (50, 74), 1.0), ('z1', (50, 50), 1.0), ('z2', (50, 26), 1.0), ('r0', (55, 45), 1.0)]:
    d.mv(pid, t5 + 0.5, t5 + 0.5 + dur, q)
fp = [(0, 'In i första zonen', 'En anfallare i varje zon.'),
      (t2, 'Spela och följ med', 'Fyll på i nästa zon.'),
      (t3, 'Spelbar bort från försvararen', 'Bryter den: bollen tillbaka till start.'),
      (t5 - 0.2, 'Sista zonen inom tio sekunder: 1 poäng', 'Gå tillbaka – nästa par.')]
finish(d, 'svb38491', 'fylla-pa-framat-tio-sek-of-svb38491', ['Fylla på framåt', 'Genom tre zoner på tio sekunder'], '5 anfallare + 1 försvarare · 21 × 12 m · tre zoner', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('line', [(36, 38), (64, 38)]), ('line', [(36, 62), (64, 62)])], nedrakning(0.95, t5, 10, (80, 50)) + [lab(t5, t5 + 1.0, (72, 22), '+1')])

# ============ svb38480 7 mot 7 – återerövring ger poäng ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 70), (50, 74), (70, 70), (36, 48), (60, 46), (48, 28)], [''] * 6)
team(d, 'r', R, [(30, 20), (50, 16), (70, 20), (40, 34), (64, 32), (54, 58)], [''] * 6)
bb = d.newball(rec(d, 'b1', 0))
d.mv('b4', 0.3, 1.0, (60, 44)); t = d.pas(bb, 0.4, rec(d, 'b4', 1.1), 0.7); d.carry(bb, 'b4', t, t + 0.35); t += 0.35
d.mv('r4', t - 0.3, t + 0.4, (56, 36)); tl = d.pas(bb, t, rec(d, 'r4', t + 0.45), 0.45)                     # bollförlust
d.mv('r4', tl, tl + 0.4, (58, 40)); d.carry(bb, 'r4', tl, tl + 0.4)
d.mv('b4', tl, tl + 0.7, (60, 42)); d.mv('b5', tl + 0.1, tl + 0.9, (52, 34))
d.mv('r5', tl, tl + 0.8, (50, 58)); t = d.pas(bb, tl + 0.45, rec(d, 'r5', tl + 1.1), 0.65); d.carry(bb, 'r5', t, t + 0.2)
d.mv('b1', tl + 0.4, t, (50, 66))
tr = win(d, bb, 'b3', 'r5', t + 0.2, lead=0.8)
d.mv('b3', tr, tr + 0.45, (44, 52)); d.carry(bb, 'b3', tr, tr + 0.45); d.mv('r5', tr, tr + 0.6, (56, 60))
fp = [(0, 'Spel 7 mot 7', 'Vanliga regler.'),
      (tl - 0.2, 'Bollförlust', 'Reagera direkt.'),
      (tl + 0.5, 'Närmaste pressar', 'Stäng passningsvägarna.'),
      (tr - 0.1, 'Tillbaka inom fem sekunder: 1 poäng', 'Mål: 1 poäng.')]
finish(d, 'svb38480', 'spel-7-mot-7-ateroverring-poang-of-svb38480', ['Spel 7 mot 7', 'Återerövring ger poäng'], 'Lag mot lag · 2 MV · 55 × 35 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], nedrakning(tl, tr, 5, (90, 50)) + [lab(tr, tr + 1.0, (26, 52), '+1')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb38498 Tre zoners spel – extra försvarare ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(28, 82), (72, 82), (50, 74), (28, 60), (72, 58), (52, 36)], [''] * 6)
team(d, 'r', R, [(38, 76), (62, 76), (32, 50), (50, 46), (68, 50), (40, 22), (60, 22)], [''] * 7)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (26, 84)), ('b2', (50, 70)), ('b4', (74, 56))], fly=0.7)
d.mv('r4', arr[1], arr[2] + 0.3, (66, 54)); d.mv('r3', arr[1], arr[2] + 0.4, (54, 48))
d.mv('b3', arr[1] - 0.4, arr[2] + 0.6, (40, 42)); t = arr[-1]
t = d.pas(bb, t, rec(d, 'b3', t + 0.8), 0.8); d.carry(bb, 'b3', t, t + 0.35); tf = t; t += 0.35
d.mv('r2', tf - 0.4, tf + 0.3, (34, 46))
d.mv('b5', t - 0.6, t + 0.7, (56, 24)); d.mv('r6', t - 0.2, t + 0.6, (62, 26)); t = d.pas(bb, t, rec(d, 'b5', t + 0.75), 0.75)
d.mv('b5', t, t + 0.35, (54, 20)); d.carry(bb, 'b5', t, t + 0.35)
d.mv('m2', t + 0.2, t + 0.6, (46, 6)); tg = shoot(d, bb, t + 0.4, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Målvakten startar spelet', 'Lag 2 stannar i sin tredjedel.'),
      (arr[1], 'Tre försvarare i mitten', 'Fyll på framåt.'),
      (tf - 0.3, 'Överläge i mittredjedelen', 'Spela mellan försvararna.'),
      (tg - 0.2, 'In i sista tredjedelen – avsluta', 'Lag 2 bryter: kontra mot mål.')]
finish(d, 'svb38498', 'tre-zoner-fyll-pa-extra-forsvarare-of-svb38498', ['Tre zoners spel', 'Fyll på mot en extra försvarare'], '6 + MV mot 7 + MV · 55 × 35 m · tre tredjedelar', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], [lab(tf, tf + 1.0, (22, 36), 'FYLL PÅ')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb38516 Spel genom lagdelar – högst åtta passningar ============
d = Drill(); BX = (30, 4, 70, 96)
d.p('m1', 'MV', MVC, (50, 6)); d.p('m2', 'MV', MVC, (50, 94))
team(d, 'b', B, [(38, 80), (62, 74), (38, 60), (62, 46), (40, 32), (60, 18)], [''] * 6)
CON = [(50, 82), (48, 68), (54, 56), (46, 44), (52, 30), (48, 20)]
bb = d.newball(rec(d, 'm2', 0))
arr = kedja(d, bb, 0.4, [('b0', (36, 80)), ('b1', (64, 72)), ('b2', (36, 58)), ('b3', (64, 46)), ('b4', (38, 32)), ('b5', (62, 18))], fly=0.65, hold=0.3)
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm1', t + 0.6), 0.6); catch(d, bb, tm, 'm1', 0.6); hide(d, bb, tm + 0.65)
for i, (pid, q) in enumerate([('b0', (38, 80)), ('b1', (62, 74)), ('b2', (38, 60)), ('b3', (62, 46)), ('b4', (40, 32)), ('b5', (60, 18))]):
    d.mv(pid, tm + 0.3, tm + 1.3, q)
fp = [(0, 'Från målvakt till målvakt', 'Konerna är motståndare.'),
      (arr[1], 'Spelbar mellan konerna', 'Högst två tillslag.'),
      (arr[4], 'Passera alla spelytor', 'Högst åtta passningar.'),
      (tm - 0.2, 'Framme på sju passningar!', 'Ny boll från samma målvakt.')]
finish(d, 'svb38516', 'spel-genom-lagdelar-atta-passningar-of-svb38516', ['Spel genom lagdelar', 'Högst åtta passningar'], 'Lag + 2 MV · 50 × 24 m · koner som motståndare', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)] + [('cone', *c) for c in CON], counter(arr + [tm], (82, 50), ''))

# ============ svb38520 Matchspel – speluppbyggnad ger poäng ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, B9, [''] * 8); team(d, 'r', R, [(30, 30), (50, 28), (70, 30), (26, 46), (44, 44), (58, 44), (74, 46), (50, 62)], [''] * 8)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (28, 84)), ('b3', (20, 66)), ('b4', (38, 58)), ('b7', (54, 48))], fly=0.7)
d.mv('r7', arr[0], arr[1] + 0.4, (36, 64)); d.mv('r4', arr[2] - 0.4, arr[2] + 0.4, (42, 50))
t = arr[-1]; d.mv('b6', t - 0.6, t + 0.6, (78, 42)); t5 = d.pas(bb, t, rec(d, 'b6', t + 0.75), 0.75); d.carry(bb, 'b6', t5, t5 + 0.4)
fp = [(0, 'Målvakten har bollen', 'Gör planen stor.'),
      (arr[1], 'Spelbar mellan motståndarna', 'Spela framåt när det går.'),
      (arr[3] - 0.2, 'Över mittlinjen', 'Högst fem passningar.'),
      (t5, 'Fem passningar: 1 poäng', 'Mål: 1 poäng.')]
finish(d, 'svb38520', 'matchspel-speluppbyggnad-poang-of-svb38520', ['Matchspel lag mot lag', 'Speluppbyggnad ger poäng'], 'Lag mot lag · 2 MV · 70 × 55 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], counter(arr + [t5], (90, 50), '') + [lab(t5, t5 + 1.0, (72, 34), '+1')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb40563 Anfall mot försvar – tränaren ropar höjden ============
d = Drill()
d.p('m', 'MV', MVC, (50, 95)); d.p('t', 'T', T_COL, (90, 50))
team(d, 'b', B, [(26, 80), (42, 85), (58, 85), (74, 80), (50, 72), (34, 64), (66, 64)], [''] * 7)
team(d, 'r', R, [(30, 54), (46, 56), (62, 54), (76, 56), (40, 42), (60, 42), (50, 30)], [''] * 7)
bb = d.newball(rec(d, 'm', 0))
for pid, q in [('r0', (30, 72)), ('r1', (44, 76)), ('r2', (60, 76)), ('r3', (72, 70)), ('r4', (42, 62)), ('r5', (58, 62)), ('r6', (50, 50))]:
    d.mv(pid, 0.3, 1.6, q)
d.mv('b1', 0.5, 1.2, (40, 86)); t = d.pas(bb, 0.7, rec(d, 'b1', 1.4), 0.7); d.carry(bb, 'b1', t, t + 0.35); t += 0.35
d.mv('b4', t - 0.4, t + 0.3, (48, 70)); t = d.pas(bb, t, rec(d, 'b4', t + 0.6), 0.6); d.carry(bb, 'b4', t, t + 0.2)
tw = win(d, bb, 'r4', 'b4', t + 0.2, lead=0.7)
d.mv('r4', tw, tw + 0.4, (46, 66)); d.carry(bb, 'r4', tw, tw + 0.4); d.mv('b4', tw, tw + 0.6, (52, 64)); t = tw + 0.4
d.mv('r2', t - 0.6, t + 0.7, (58, 82)); t = d.pas(bb, t, rec(d, 'r2', t + 0.65), 0.65)
d.mv('m', t - 0.2, t + 0.3, (53, 94)); tg = shoot(d, bb, t + 0.05, (45, 101)); hide(d, bb, tg + 0.3)
fp = [(0, 'Målvakten har bollen', 'Tränaren ropar höjden.'),
      (0.8, '"Hög!" – samlas högt', 'Kort avstånd mellan lagdelarna.'),
      (tw - 0.5, 'Pressa när läget finns', 'Vinn bollen.'),
      (tg - 0.3, 'Kontra och avsluta', 'Nästa gång: "Mitten!" eller "Låg!"')]
finish(d, 'svb40563', 'anfall-forsvar-ropar-hojden-of-svb40563', ['Anfall mot försvar', 'Tränaren ropar höjden'], 'Lag mot lag + MV · 70 × 55 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], [lab(0.3, 1.6, (82, 40), 'HÖG!'), lab(tw, tw + 0.9, (26, 60), 'VUNNEN')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb40565 Matchspel – bollvinst högt ger poäng ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'r', R, R9, [''] * 8); team(d, 'b', B, [(30, 70), (50, 72), (70, 70), (26, 52), (44, 50), (58, 50), (74, 52), (50, 30)], [''] * 8)
bb = d.newball(rec(d, 'm2', 0))
d.mv('r0', 0.3, 1.1, (28, 16)); t = d.pas(bb, 0.4, rec(d, 'r0', 1.2), 0.8); d.carry(bb, 'r0', t, t + 0.35); t += 0.35
d.mv('b7', 0.6, t, (40, 22)); d.mv('b3', 0.8, t + 0.4, (24, 32))
d.mv('r3', t - 0.5, t + 0.3, (22, 30)); t = d.pas(bb, t, rec(d, 'r3', t + 0.6), 0.6); d.carry(bb, 'r3', t, t + 0.2)
tw = win(d, bb, 'b3', 'r3', t + 0.2, lead=0.7)
d.mv('b3', tw, tw + 0.4, (28, 28)); d.carry(bb, 'b3', tw, tw + 0.4); d.mv('r3', tw, tw + 0.6, (20, 36)); t = tw + 0.4
d.mv('b7', t - 0.6, t + 0.5, (46, 16)); t = d.pas(bb, t, rec(d, 'b7', t + 0.6), 0.6)
d.mv('m2', t - 0.2, t + 0.3, (47, 6)); tg = shoot(d, bb, t + 0.05, (57, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Motståndarna bygger upp', 'Pressa tillsammans.'),
      (1.0, 'Styr mot kanten', 'Stäng passningen till mitten.'),
      (tw - 0.2, 'Bollvinst i försvarstredjedelen: 1 poäng', 'Direkt – även utan mål.'),
      (tg - 0.2, 'Avsluta snabbt', 'Mål: 1 poäng till.')]
finish(d, 'svb40565', 'matchspel-bollvinst-hogt-poang-of-svb40565', ['Matchspel lag mot lag', 'Bollvinst högt ger poäng'], 'Lag mot lag · 2 MV · 70 × 55 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], [lab(tw, tw + 1.0, (12, 22), '+1'), lab(tg, tg + 1.0, (76, 12), '+1')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
