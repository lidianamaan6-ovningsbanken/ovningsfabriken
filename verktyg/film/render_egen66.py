# Övningsfabrikens egna versioner, omgång 66. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def driv(d, pid, b, t0, pts, seg):
    t = t0
    for q in pts: d.mv(pid, t, t + seg, q); d.carry(b, pid, t, t + seg); t += seg
    return t

# ============ svb103 Speldjup bakåt – skruvad passning ============
d = Drill()
d.p('m1', '1', MVC, (50, 92)); d.p('m2', '2', MVC, (50, 8)); d.p('m3', '3', MVC, (80, 50))
team(d, 'b', B, [(30, 70), (70, 74), (30, 30), (26, 50)], ['X1', 'X2', 'X3', 'X4'])
bb = d.newball(rec(d, 'm1', 0))
d.mv('b0', 0.3, 1.5, (34, 56)); t = d.pas(bb, 0.4, rec(d, 'b0', 1.5), 1.1); d.carry(bb, 'b0', t, t + 0.3)
t = d.pas(bb, t + 0.3, rec(d, 'm2', t + 1.4), 1.1); d.carry(bb, 'm2', t, t + 0.4)
d.mv('b1', t - 0.6, t + 1.6, (64, 42)); t = d.pas(bb, t + 0.4, rec(d, 'b1', t + 1.6), 1.2); d.carry(bb, 'b1', t, t + 0.3)
tc = t; t = d.pas(bb, t + 0.3, rec(d, 'm1', t + 1.4), 1.1); d.carry(bb, 'm1', t, t + 0.4)
d.mv('b1', tc + 0.4, t + 1.5, (66, 60)); t = d.pas(bb, t + 0.4, rec(d, 'b1', t + 1.5), 1.1); d.carry(bb, 'b1', t, t + 1.2)
d.mv('b0', 3.0, 5.0, (30, 70))
fp = [(0, 'Mv1 spelar framför X1', 'Ta emot i fart.'),
      (1.6, 'X1 till Mv2', 'Mv2 skruvar bollen.'),
      (tc - 1.2, 'Framför löparen', 'Inte på fötterna.'),
      (tc + 0.4, 'Tillbaka via Mv1', 'Sedan samma mönster via Mv3.')]
finish(d, 'svb103', 'speldjup-skruvad-passning-of-svb103', ['Speldjup bakåt', 'Skruvad passning framför löparen'], '3 MV + 4 utespelare · 70–80 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(tc - 1.2, tc, (80, 34), 'SKRUV')])
tva_mal()

# ============ svb102 Speldjup bakåt under press – två touch ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'r', R, [(38, 50)], ['A']); team(d, 'b', B, [(62, 50)], ['B'])
bb = d.newball(rec(d, 'm1', 0))
d.mv('m2', 0.4, 1.4, (46, 14)); t = d.pas(bb, 0.4, rec(d, 'm2', 1.6), 1.2); d.carry(bb, 'm2', t, t + 0.4)
d.mv('r0', 0.6, t + 0.3, (42, 24)); d.mv('b0', 0.6, t + 0.3, (64, 32))
t = d.pas(bb, t + 0.4, rec(d, 'b0', t + 1.0), 0.6); d.carry(bb, 'b0', t, t + 0.3)
t = driv(d, 'b0', bb, t + 0.3, [(58, 52)], 0.8)
d.mv('m1', t - 0.6, t + 0.2, (54, 88)); tg = d.pas(bb, t + 0.05, rec(d, 'm1', t + 0.6), 0.55); tg2 = catch(d, bb, tg, 'm1', 1.6)
tillbaka(d, tg, tg + 1.6, [('r0', (38, 50)), ('b0', (62, 50)), ('m2', (50, 6)), ('m1', (50, 94))])
fp = [(0, 'Mv1 passar till Mv2', 'Längs marken.'),
      (0.8, 'A pressar', 'Titta före bollen kommer.'),
      (1.7, 'Två touch', 'Mottagning och uppspel till B.'),
      (t - 0.3, 'B avslutar', 'Sedan åt andra hållet.')]
finish(d, 'svb102', 'speldjup-press-tva-touch-of-svb102', ['Speldjup bakåt under press', 'Två touch'], 'MV + 1 mot 1 + MV · 30 × 30 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(1.6, 2.8, (24, 14), '2 TOUCH'), lab(tg, tg + 1.0, (74, 88), 'RÄDDNING')])
tva_mal()

# ============ svb101 Målvakter: passa och följ ============
d = Drill()
d.p('a', '1', MVC, (30, 80)); d.p('mb', '2', MVC, (70, 60)); d.p('mc', '3', MVC, (40, 24))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.4, rec(d, 'mb', 1.4), 1.0); d.carry(bb, 'mb', t, t + 0.4); d.mv('a', t - 0.6, t + 1.2, (62, 64))
t = d.pas(bb, t + 0.4, rec(d, 'mc', t + 1.5), 1.1); d.carry(bb, 'mc', t, t + 0.3); d.mv('mb', t - 0.6, t + 1.2, (44, 30))
t = driv(d, 'mc', bb, t + 0.3, [(34, 52), (30, 74)], 1.1)
t = d.pas(bb, t, rec(d, 'a', t + 1.1), 1.0); d.carry(bb, 'a', t, t + 0.4)
t = d.pas(bb, t + 0.4, rec(d, 'mb', t + 1.4), 1.0); d.carry(bb, 'mb', t, t + 1.2)
fp = [(0, 'Mv1 till Mv2', 'Längs marken.'),
      (1.2, 'Följ din passning', 'Mv2 vidare till Mv3.'),
      (3.2, 'Mv3 driver', 'Till Mv1:s startplats.'),
      (t - 1.4, 'Nytt varv', 'Byt riktning efter en stund.')]
finish(d, 'svb101', 'malvakter-passa-folj-marken-of-svb101', ['Målvakter: passa och följ', 'Längs marken'], '3 målvakter · 40 × 40 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(1.0, 2.4, (40, 90), 'FÖLJ')])
tva_mal()

# ============ svb100 Igångsättning med utkast – fem sekunder ============
d = Drill()
d.p('m1', '1', MVC, (88, 50)); d.p('m2', '2', MVC, (50, 94)); d.p('m3', '3', MVC, (50, 6))
team(d, 'b', B, [(30, 70), (50, 74), (70, 70), (30, 30), (50, 26), (70, 30)], ['X1', 'X2', 'X3', 'X4', 'X5', 'X6'])
team(d, 'r', R, [(50, 40), (50, 60)], ['O1', 'O2'])
for i in range(6): d.p(f'w{i}', '', B if i < 3 else R, (8, 34 + i * 6))
bb = d.newball(rec(d, 'm1', 0))
d.mv('m2', 0.6, 1.6, (54, 90)); tc = d.pas(bb, 0.4, rec(d, 'm2', 1.8), 1.4); tc2 = catch(d, bb, tc, 'm2', 0.4)
for p, q in (('b0', (32, 40)), ('b1', (50, 46)), ('b2', (68, 40))): d.mv(p, 1.2, tc2 + 1.4, q)
tu = d.pas(bb, tc2, rec(d, 'b1', tc2 + 1.4), 1.4); d.carry(bb, 'b1', tu, tu + 0.3)
d.mv('r0', tu - 0.8, tu + 0.6, (48, 30))
t = driv(d, 'b1', bb, tu + 0.3, [(56, 32)], 0.8); tp = d.pas(bb, t, rec(d, 'b2', t + 0.6), 0.6); d.mv('b2', t - 0.6, t + 0.6, (66, 24)); d.carry(bb, 'b2', tp, tp + 0.2)
d.mv('m3', tp - 0.6, tp + 0.2, (56, 8)); tg = shoot(d, bb, tp + 0.2, (44, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.5, rec(d, 'm3', tg + 0.5)); d.carry(b2, 'm3', tg + 0.5, tg + 2.0)
tillbaka(d, tg, tg + 1.8, [('b0', (30, 70)), ('b1', (50, 74)), ('b2', (70, 70)), ('r0', (50, 40)), ('m2', (50, 94))])
fp = [(0, 'Mv1 slår ett inlägg', 'Mv2 fångar.'),
      (1.4, 'X1–X3 löper i djupled', 'Utkast framför löparen.'),
      (tu, 'Fem sekunder', 'Mot Mv3 och O1.'),
      (tg - 0.2, 'Mål!', 'Sedan åt andra hållet.')]
finish(d, 'svb100', 'igangsattning-utkast-fem-sekunder-of-svb100', ['Igångsättning med utkast', 'Avslut inom fem sekunder'], '3 MV + 14 utespelare · 70 × 40 m', fp, 'MÅLVAKT',
       plan(), nedrakning(tc2, tc2 + 4, 5, (84, 76)) + [lab(tg, tg + 1.0, (28, 10), 'MÅL!')])
tva_mal()

# ============ svb99 Kontring från inlägg – åtta sekunder ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('m3', '3', MVC, (88, 80))
team(d, 'b', B, [(30, 70), (44, 76), (58, 76), (70, 70), (36, 30), (64, 30)], ['X1', 'X2', 'X3', 'X4', 'X5', 'X6'])
team(d, 'r', R, [(40, 24), (60, 24), (30, 54), (44, 56), (58, 56), (70, 54)], ['O1', 'O2', 'O3', 'O4', 'O5', 'O6'])
bb = d.newball(rec(d, 'm3', 0))
d.mv('m1', 0.6, 1.5, (56, 88)); tc = d.pas(bb, 0.4, rec(d, 'm1', 1.7), 1.3); tc2 = catch(d, bb, tc, 'm1', 0.4)
for p, q in (('b0', (30, 40)), ('b1', (44, 36)), ('b2', (58, 34)), ('b3', (70, 40))): d.mv(p, tc2 - 0.2, tc2 + 1.8, q)
tv = d.pas(bb, tc2, rec(d, 'b2', tc2 + 1.6), 1.6); d.carry(bb, 'b2', tv, tv + 0.3)
d.mv('r1', tv - 1.0, tv + 0.4, (58, 26))
tp = d.pas(bb, tv + 0.3, rec(d, 'b1', tv + 0.9), 0.6); d.carry(bb, 'b1', tp, tp + 0.2); d.mv('b1', tv - 0.4, tp, (42, 28))
d.mv('m2', tp - 0.6, tp + 0.2, (46, 8)); tg = shoot(d, bb, tp + 0.2, (56, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.5, rec(d, 'm2', tg + 0.5)); d.carry(b2, 'm2', tg + 0.5, tg + 2.0)
tillbaka(d, tg, tg + 1.8, [('b0', (30, 70)), ('b1', (44, 76)), ('b2', (58, 76)), ('b3', (70, 70)), ('r1', (60, 24)), ('m1', (50, 94))])
fp = [(0, 'Mv3 slår inlägg mot Mv1', 'Ta bollen högt.'),
      (tc2, 'Volley in i kontringszonen', 'X1–X4 löper direkt.'),
      (tv, 'Avsluta inom åtta sekunder', 'Mot O1, O2 och Mv2.'),
      (tg - 0.2, 'Mål!', 'Sedan åt andra hållet.')]
finish(d, 'svb99', 'kontring-inlagg-atta-sekunder-of-svb99', ['Kontring från inlägg', 'Avslut inom åtta sekunder'], '3 MV + 4 mot 2 + MV · 100 × 40 m', fp, 'MÅLVAKT',
       plan() + [('zone', 18, 6, 82, 34, (255, 220, 80), 'KONTRINGSZON')], [lab(tc2, tg, (84, 44), '8 S'), lab(tg, tg + 1.0, (72, 10), 'MÅL!')])
tva_mal()

# ============ svb98 Utkast till ytterzonen – två touch ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(14, 78), (86, 74), (36, 56), (60, 58), (40, 34), (62, 30)], [''] * 6)
team(d, 'r', R, [(30, 64), (68, 66), (44, 46), (58, 44), (40, 22), (60, 18)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.4), 1.0); d.carry(bb, 'b0', t, t + 0.3)
d.mv('b2', t - 0.4, t + 0.5, (32, 54)); t = d.pas(bb, t + 0.3, rec(d, 'b2', t + 1.1), 0.8); d.carry(bb, 'b2', t, t + 0.3)
d.mv('r2', t - 0.6, t + 0.4, (40, 50)); d.mv('b4', t - 0.6, t + 0.6, (36, 30))
t = d.pas(bb, t + 0.3, rec(d, 'b4', t + 1.1), 0.8); d.carry(bb, 'b4', t, t + 0.3)
t = driv(d, 'b4', bb, t + 0.3, [(42, 20)], 0.8); d.mv('r4', t - 1.0, t, (46, 18))
d.mv('m2', t - 0.6, t + 0.2, (46, 8)); tg = shoot(d, bb, t + 0.05, (56, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.5, rec(d, 'm2', tg + 0.5)); d.carry(b2, 'm2', tg + 0.5, tg + 2.0)
tillbaka(d, tg, tg + 1.8, [('b2', (36, 56)), ('b4', (40, 34)), ('r2', (44, 46)), ('r4', (40, 22)), ('m2', (50, 6)), ('b0', (14, 78))])
fp = [(0, 'Utkast längs marken', 'Till ytterzonen närmast eget mål.'),
      (1.4, 'Två touch', 'Ingen försvarar i ytterzonen.'),
      (2.6, 'Fritt spel', 'Spela framåt direkt.'),
      (tg - 0.2, 'Mål!', 'Ny start med utkast.')]
finish(d, 'svb98', 'utkast-ytterzon-tva-touch-of-svb98', ['Utkast till ytterzonen', 'Två touch efter utkastet'], 'MV + 6 mot 6 + MV · 50 × 60 m', fp, 'MÅLVAKT',
       [('box', *BXF), ('line', [(24, 4), (24, 96)]), ('line', [(76, 4), (76, 96)])], [lab(1.4, 2.4, (14, 66), '2 TOUCH'), lab(tg, tg + 1.0, (72, 10), 'MÅL!')])
tva_mal()

# ============ svb97 Målvakter: djupledspass och utspark – utan studs ============
d = Drill()
d.p('a', '1', MVC, (50, 84)); d.p('mb', '2', MVC, (38, 56)); d.p('mc', '3', MVC, (70, 10))
bb = d.newball(rec(d, 'a', 0))
d.mv('mb', 0.3, 1.5, (46, 44)); t = d.pas(bb, 0.4, rec(d, 'mb', 1.6), 1.2); d.carry(bb, 'mb', t, t + 0.3)
tg = d.pas(bb, t + 0.3, (50, -1), 1.3); hide(d, bb, tg + 0.3)
d.mv('a', t, tg + 0.6, (56, 50)); d.mv('mb', tg, tg + 1.4, (30, 60))
b2 = ny_boll(d, tg + 0.5, rec(d, 'mc', tg + 0.5)); d.carry(b2, 'mc', tg + 0.5, tg + 0.8)
d.mv('a', tg + 0.6, tg + 2.0, (52, 40)); t2 = d.pas(b2, tg + 0.8, rec(d, 'a', tg + 2.0), 1.2); d.carry(b2, 'a', t2, t2 + 0.3)
tg2 = d.pas(b2, t2 + 0.3, (50, 101), 1.4); hide(d, b2, tg2 + 0.3)
b3 = ny_boll(d, tg2 + 0.5, rec(d, 'mc', tg2 + 0.5)); d.carry(b3, 'mc', tg2 + 0.5, tg2 + 1.8)
fp = [(0, 'Djupledspass till Mv2', 'Ta emot i fart.'),
      (t, 'Utspark mot tomma målet', 'Utan studs.'),
      (tg + 0.4, 'Mv3 till Mv1', 'Ny djupledspassning.'),
      (t2, 'Mv1 sparkar ut', 'Mot det andra målet. Byt riktning.')]
finish(d, 'svb97', 'malvakter-djupled-utspark-utan-studs-of-svb97', ['Målvakter: djupledspass och utspark', 'Utan studs'], '3 målvakter · 40–60 m', fp, 'MÅLVAKT',
       [], [lab(t + 0.3, tg + 0.4, (70, 30), 'UTAN STUDS'), lab(t2 + 0.3, tg2 + 0.4, (70, 70), 'UTAN STUDS')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
