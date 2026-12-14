# Övningsfabrikens egna versioner, omgång 63. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def driv(d, pid, b, t0, pts, seg):
    t = t0
    for q in pts: d.mv(pid, t, t + seg, q); d.carry(b, pid, t, t + seg); t += seg
    return t

# ============ svb22908 Rädd om fötterna – rädda med en passning ============
d = Drill()
team(d, 'b', B, [(26, 76), (48, 82), (70, 74), (36, 62)], [''] * 4)
team(d, 'o', ORA, [(30, 24), (52, 20), (72, 28), (60, 40)], [''] * 4)
bb = [d.newball(rec(d, f'b{i}', 0)) for i in range(4)]; bo = [d.newball(rec(d, f'o{i}', 0)) for i in range(4)]
t = d.pas(bb[3], 0.6, (60.5, 42), 0.7); d.pas(bb[3], t, (66, 2), 0.6); hide(d, bb[3], t + 0.7)
d.mv('b3', 1.4, 2.6, (40, 56))
d.mv('o0', 1.4, 2.4, (40, 30)); d.carry(bo[0], 'o0', 1.4, 2.4)
t2 = d.pas(bo[0], 2.6, (60.5, 41.5), 0.6); d.pas(bo[0], t2, (64, 52), 0.4)
d.mv('o3', t2 + 0.3, t2 + 0.9, (64, 48)); d.carry(bo[0], 'o3', t2 + 0.9, t2 + 2.6)
driv(d, 'b0', bb[0], 0.3, [(34, 70), (26, 76)], 1.8); driv(d, 'b1', bb[1], 0.3, [(44, 76), (50, 82)], 1.8); driv(d, 'b2', bb[2], 0.3, [(64, 70), (70, 76)], 1.8)
driv(d, 'o1', bo[1], 0.3, [(46, 24), (52, 20)], 1.8); driv(d, 'o2', bo[2], 0.3, [(76, 22), (72, 30)], 1.8)
for p, b in (('b0', bb[0]), ('b1', bb[1]), ('b2', bb[2]), ('o1', bo[1]), ('o2', bo[2])): d.carry(b, p, 3.9, t2 + 2.6)
fp = [(0, 'Pricka från knät och ner', 'Två lag, var sin boll.'),
      (1.3, 'Träff – ställ dig bredbent', 'Vänta på räddning.'),
      (2.5, 'Passa mellan benen', 'Rädda din kompis.'),
      (t2 + 0.3, 'Räddad!', 'Alla tagna samtidigt vinner.')]
finish(d, 'svb22908', 'radd-om-fotterna-passning-of-svb22908', ['Rädd om fötterna', 'Rädda med en passning'], 'Två lag · 15 × 12 m', fp, 'LEK',
       [('box', *BXF)], [lab(1.3, 2.4, (76, 40), 'TRÄFF!'), lab(t2, t2 + 1.2, (76, 52), 'RÄDDAD!')])

# ============ svb22904 Knock out – poäng med egen boll kvar ============
d = Drill()
KO = [(28, 22), (52, 18), (74, 28), (30, 50), (70, 52), (28, 78), (50, 70), (72, 80)]
team(d, 'b', B, KO, [''] * 8)
bs = [d.newball(rec(d, f'b{i}', 0)) for i in range(8)]
J = [(8, 6), (-8, 8), (-8, -6), (8, -8), (-6, 8), (8, -6), (-8, -8), (-8, 6)]
for i, (x, y) in enumerate(KO):
    if i in (3, 6): continue
    dx, dy = J[i]; driv(d, f'b{i}', bs[i], 0.3, [(x + dx, y + dy), (x, y), (x - dx, y + dy), (x, y)], 1.5)
driv(d, 'b6', bs[6], 0.3, [(44, 60), (40, 54)], 0.9); driv(d, 'b3', bs[3], 0.3, [(34, 54)], 1.4)
d.mv('b6', 2.1, 2.5, (37, 54)); d.carry(bs[6], 'b6', 2.1, 2.5)
to = d.pas(bs[3], 2.4, (8, 46), 0.6); d.mv('b3', 2.6, 3.8, (12, 46)); d.carry(bs[3], 'b3', 3.8, 4.0)
t = driv(d, 'b3', bs[3], 4.0, [(28, 50)], 1.6); d.carry(bs[3], 'b3', t, 6.3)
d.mv('b6', 2.6, 4.0, (48, 66)); d.carry(bs[6], 'b6', 2.6, 6.3)
fp = [(0, 'Alla med boll', 'Skydda din boll.'),
      (2.0, 'Sparka ut en boll', 'Med din egen kvar – poäng!'),
      (2.8, 'Hoppa på ett ben', 'Hämta bollen.'),
      (4.2, 'Byt ben på vägen tillbaka', 'Sedan med igen.')]
finish(d, 'svb22904', 'knock-out-egen-boll-kvar-of-svb22904', ['Knock out', 'Poäng med egen boll kvar'], 'Alla med boll · 15 × 12 m', fp, 'LEK',
       [('box', *BXF)], [lab(2.4, 3.6, (50, 50), '+1'), lab(2.8, 4.2, (10, 36), 'HOPPA')])

# ============ svb10615 Parfotboll – båda i paret ska röra bollen ============
d = Drill()
team(d, 'b', B, [(36, 70), (42, 72), (60, 64), (66, 66), (46, 84), (52, 86)], [''] * 6)
team(d, 'o', ORA, [(34, 40), (40, 38), (58, 32), (64, 30), (48, 18), (54, 16)], [''] * 6)
bb = d.newball(rec(d, 'b0', 0))
for p, q in (('b0', (38, 54)), ('b1', (44, 56))): d.mv(p, 0.4, 1.6, q)
d.carry(bb, 'b0', 0.4, 1.6); t = d.pas(bb, 1.6, rec(d, 'b1', 2.0), 0.4); d.carry(bb, 'b1', t, t + 0.3)
for p, q in (('b0', (40, 30)), ('b1', (46, 32))): d.mv(p, t, t + 1.2, q)
d.carry(bb, 'b1', t + 0.3, t + 1.2)
for p, q in (('o0', (36, 34)), ('o1', (42, 30))): d.mv(p, 1.4, t + 1.0, q)
tg = shoot(d, bb, t + 1.25, (50, 3)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.5, rec(d, 'o4', tg + 0.5)); d.carry(b2, 'o4', tg + 0.5, tg + 2.6)
tillbaka(d, tg + 0.4, tg + 2.2, [('b0', (36, 70)), ('b1', (42, 72)), ('o0', (34, 40)), ('o1', (40, 38))])
fp = [(0, 'Tre par mot tre par', 'Håll varandra i händerna.'),
      (1.4, 'Passa till din kompis', 'Båda ska röra bollen.'),
      (t + 0.2, 'Skjut tillsammans', 'Prata med varandra.'),
      (tg - 0.2, 'Mål!', 'Släpper paret – bollen till motståndarna.')]
finish(d, 'svb10615', 'parfotboll-bada-ror-bollen-of-svb10615', ['Parfotboll', 'Båda i paret ska röra bollen'], '3 par mot 3 par · 25 × 20 m', fp, 'LEK',
       [('box', *BXF), ('cone', 44, 5), ('cone', 56, 5), ('cone', 44, 95), ('cone', 56, 95)], [lab(1.9, 2.8, (62, 54), 'BÅDA'), lab(tg, tg + 1.2, (70, 12), 'MÅL!')])

# ============ svb10590 Spelbarhet – passa och byt plats ============
d = Drill()
P6 = [(26, 22), (70, 18), (80, 52), (66, 84), (28, 80), (20, 50)]
team(d, 'b', B, P6, [''] * 6); team(d, 'r', R, [(44, 40), (56, 62)], [''] * 2)
b1 = d.newball(rec(d, 'b0', 0)); b2 = d.newball(rec(d, 'b2', 0)); b3 = d.newball(rec(d, 'b4', 0))
t = d.pas(b1, 0.4, rec(d, 'b1', 1.2), 0.8); d.carry(b1, 'b1', t, t + 0.5); d.mv('b0', 0.6, 2.0, (40, 18))
t = d.pas(b1, t + 0.5, rec(d, 'b0', t + 1.4), 0.9); d.carry(b1, 'b0', t, 6.8)
t = d.pas(b2, 1.0, rec(d, 'b3', 1.9), 0.9); d.carry(b2, 'b3', t, t + 0.5); d.mv('b2', 1.2, 2.6, (72, 40))
t = d.pas(b2, t + 0.5, rec(d, 'b2', t + 1.4), 0.9); d.carry(b2, 'b2', t, 6.8)
t = d.pas(b3, 1.8, rec(d, 'b5', 2.6), 0.8); d.carry(b3, 'b5', t, t + 0.5); d.mv('b4', 2.0, 3.4, (40, 86))
t = d.pas(b3, t + 0.5, rec(d, 'b4', t + 1.3), 0.8); d.carry(b3, 'b4', t, 6.8)
d.mv('r0', 1.0, 2.4, (36, 28)); d.mv('r1', 2.0, 3.4, (60, 76)); d.mv('r0', 3.6, 5.0, (50, 44))
fp = [(0, 'Tre bollar, sex spelare', 'Passa till varandra.'),
      (0.8, 'Passa och spring', 'Till en ny plats.'),
      (2.6, 'Hitta en fri yta', 'Försvararna är passiva.'),
      (4.6, 'Visa dig', 'Byt försvarare efter en stund.')]
finish(d, 'svb10590', 'spelbarhet-passa-byt-plats-of-svb10590', ['Spelbarhet', 'Passa och byt plats'], '6 + 2 passiva · 20 × 15 m', fp, 'PASSNING',
       [('box', *BXF)], [lab(0.8, 1.8, (40, 10), 'SPRING')])

# ============ svb10583 Markera – tre sekunder på sig ============
d = Drill()
team(d, 'b', B, [(50, 90), (50, 62)], ['A', 'B']); team(d, 'o', ORA, [(50, 52), (50, 10)], ['C', 'D'])
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7); d.carry(bb, 'b1', t, t + 0.3)
d.mv('b1', t + 0.3, t + 1.3, (62, 56)); d.carry(bb, 'b1', t + 0.3, t + 1.3); d.mv('o0', t + 0.2, t + 1.3, (56, 50))
tp = t + 1.35; t2 = d.pas(bb, tp, rec(d, 'o1', tp + 1.0), 1.0); d.carry(bb, 'o1', t2, t2 + 0.4)
d.mv('o0', t2, t2 + 1.0, (50, 40)); d.mv('b1', t2, t2 + 1.0, (50, 30))
t3 = d.pas(bb, t2 + 0.4, rec(d, 'o0', t2 + 1.2), 0.8); d.carry(bb, 'o0', t3, t3 + 1.6)
fp = [(0, 'A passar till B', 'C markerar.'),
      (t, 'Tre sekunder!', 'Vänd snabbt.'),
      (tp, 'Till D i tid', 'Skydda bollen.'),
      (t2 + 0.3, 'Omvänt: D till C', 'Nu markerar B.')]
finish(d, 'svb10583', 'markera-tre-sekunder-of-svb10583', ['Markera', 'Tre sekunder på sig'], '2 mot 1 + 1 · 15 × 10 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF)], nedrakning(t, t + 1, 3, (86, 60)) + [lab(t2, t2 + 1.0, (70, 12), 'I TID!')])

# ============ svb65534 Inlägg på mellanstor plan – målvakten ropar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(50, 76), (50, 56), (20, 46), (80, 44), (42, 30), (58, 34)], [''] * 6)
team(d, 'r', R, [(40, 20), (60, 22), (50, 40)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.0), 0.6); d.carry(bb, 'b1', t, t + 0.35)
t = d.pas(bb, t + 0.35, rec(d, 'b3', t + 1.15), 0.8); d.mv('b3', t, t + 1.1, (80, 22)); d.carry(bb, 'b3', t, t + 1.1)
d.mv('b4', t, t + 1.3, (44, 16)); d.mv('b5', t, t + 1.3, (60, 18)); d.mv('r0', t, t + 1.2, (44, 12)); d.mv('r1', t, t + 1.2, (60, 12))
d.mv('m2', t + 0.8, t + 1.6, (54, 12)); ti = t + 1.15; tc = d.pas(bb, ti, rec(d, 'm2', ti + 0.7), 0.7); tc2 = catch(d, bb, tc, 'm2', 0.6)
t = d.pas(bb, tc2, rec(d, 'r2', tc2 + 0.8), 0.8); d.mv('r2', t, t + 1.4, (42, 58)); d.carry(bb, 'r2', t, t + 1.4)
tillbaka(d, t, t + 1.6, [('b3', (80, 44)), ('b4', (42, 30)), ('b5', (58, 34)), ('r0', (40, 20)), ('r1', (60, 22)), ('m2', (50, 6))])
fp = [(0, 'X1 till X2, ut till kanten', 'Kantspelaren väljer inlägg.'),
      (ti - 0.6, 'Tidigt inlägg', 'Målvakten läser bollen.'),
      (tc - 0.1, '"Min!"', 'Ropa tidigt och tydligt.'),
      (tc2, 'Starta spelet snabbt', 'Lag O mot konmålen.')]
finish(d, 'svb65534', 'inlagg-mellanstor-malvakten-ropar-of-svb65534', ['Inlägg på mellanstor plan', 'Målvakten ropar'], 'MV + 5 mot 3 + MV · 30 × 65 m', fp, 'MÅLVAKT',
       [('box', *BXF), ('line', [(28, 4), (28, 96)]), ('line', [(72, 4), (72, 96)]), ('cone', 30, 92), ('cone', 38, 92), ('cone', 62, 92), ('cone', 70, 92)],
       [lab(tc - 0.2, tc + 1.0, (72, 10), 'MIN!')])
ett_mal(0)

# ============ svb65533 Inlägg i smålagsspel – snabb igångsättning ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(20, 60), (80, 70), (44, 34), (58, 30)], [''] * 4)
team(d, 'r', R, [(42, 18), (60, 20), (50, 50)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
t = driv(d, 'b0', bb, 0.3, [(20, 40), (22, 22)], 0.9)
d.mv('b2', 1.0, 2.2, (40, 22)); d.mv('r0', 1.0, 2.2, (36, 14)); d.mv('m2', 1.6, 2.2, (44, 8))
tc = d.pas(bb, t, rec(d, 'm2', t + 0.6), 0.6); tc2 = catch(d, bb, tc, 'm2', 0.4)
d.mv('r2', tc - 0.6, tc2 + 0.4, (52, 40)); t2 = d.pas(bb, tc2, rec(d, 'r2', tc2 + 0.9), 0.9)
d.mv('r2', t2, t2 + 1.4, (52, 62)); d.carry(bb, 'r2', t2, t2 + 1.4)
tillbaka(d, t2, t2 + 1.6, [('b0', (20, 60)), ('b2', (44, 34)), ('r0', (42, 18)), ('m2', (50, 6))])
fp = [(0, 'X1 driver i yttre korridoren', 'Tre val för inlägget.'),
      (t - 0.4, 'Sent inlägg längs marken', 'Positionera dig efter bollen.'),
      (tc, 'Målvakten tar bollen', '+1 poäng.'),
      (tc2, 'Igång inom tre sekunder', 'Extra poäng.')]
finish(d, 'svb65533', 'inlagg-smalagsspel-snabb-igangsattning-of-svb65533', ['Inlägg i smålagsspel', 'Snabb igångsättning'], 'MV + 4 mot 3 + MV · 40 × 65 m', fp, 'MÅLVAKT',
       [('box', *BXF), ('line', [(28, 4), (28, 96)]), ('line', [(72, 4), (72, 96)])],
       [lab(tc, tc + 1.0, (70, 10), '+1')] + nedrakning(tc2 - 0.4, tc2 + 0.6, 3, (86, 30)) + [lab(t2, t2 + 1.0, (70, 40), '+1')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
