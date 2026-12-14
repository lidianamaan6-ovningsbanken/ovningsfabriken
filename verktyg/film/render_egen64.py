# Övningsfabrikens egna versioner, omgång 64. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def driv(d, pid, b, t0, pts, seg):
    t = t0
    for q in pts: d.mv(pid, t, t + seg, q); d.carry(b, pid, t, t + seg); t += seg
    return t

# ============ svb65532 Målvakter: inlägg före konlinjen ============
d = Drill()
d.p('a', 'A', MVC, (22, 70)); d.p('mb', 'B', MVC, (50, 6)); d.p('mc', 'C', MVC, (56, 26)); d.p('md', 'D', MVC, (78, 70))
bb = d.newball(rec(d, 'a', 0))
t = driv(d, 'a', bb, 0.4, [(22, 50), (22, 32)], 1.1)
d.mv('mb', 0.8, 2.6, (44, 8)); d.mv('mc', 1.6, t + 0.4, (52, 16))
tc = d.pas(bb, t, rec(d, 'mb', t + 0.8), 0.8); d.mv('mb', t + 0.2, t + 0.8, (49, 12)); tc2 = catch(d, bb, tc, 'mb', 0.8)
t2 = d.pas(bb, tc2, rec(d, 'md', tc2 + 1.4), 1.4); d.carry(bb, 'md', t2, t2 + 1.6)
tillbaka(d, tc2, tc2 + 1.6, [('a', (22, 70)), ('mb', (50, 6)), ('mc', (56, 26))])
fp = [(0, 'MvA driver i korridoren', 'Inlägg före konlinjen.'),
      (1.2, 'MvB flyttar med bollen', 'MvC är motståndare.'),
      (t - 0.1, 'Inlägg!', 'Ta bollen högst upp.'),
      (tc2, 'Ny boll från MvD', 'Byt uppgifter efter fyra till sex inlägg.')]
finish(d, 'svb65532', 'malvakter-inlagg-fore-konlinjen-of-svb65532', ['Målvakter: inlägg och duell', 'Inlägg före konlinjen'], '4 målvakter · 30 × 65 m', fp, 'MÅLVAKT',
       [('box', *BXF), ('line', [(30, 4), (30, 96)]), ('line', [(70, 4), (70, 96)]), ('cone', 18, 24), ('cone', 28, 24), ('cone', 72, 24), ('cone', 82, 24)],
       [lab(tc - 0.2, tc + 1.0, (70, 12), 'MIN!')])
tva_mal()

# ============ svb65530 Speldjup bakåt och inspark – Y har två touch ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(26, 84), (74, 84), (36, 24), (64, 28)], ['X1', 'X2', 'X3', 'X4'])
team(d, 'r', R, [(40, 76), (60, 76), (40, 18), (60, 18)], ['O1', 'O2', 'O3', 'O4'])
d.p('y', 'Y', JK, (50, 50))
bb = d.newball(rec(d, 'm1', 0))
d.mv('b0', 0.2, 1.0, (24, 78)); t = d.pas(bb, 0.4, rec(d, 'b0', 1.2), 0.8); d.carry(bb, 'b0', t, t + 0.4)
d.mv('r0', 0.6, 1.8, (30, 72)); d.mv('y', 1.0, t + 0.4, (42, 56))
t = d.pas(bb, t + 0.4, rec(d, 'y', t + 1.2), 0.8); d.carry(bb, 'y', t, t + 0.3)
t = driv(d, 'y', bb, t + 0.3, [(46, 40)], 0.9)
d.mv('b2', 1.6, t + 0.5, (34, 22)); d.mv('r2', 1.6, t + 0.5, (40, 24))
tp = d.pas(bb, t, rec(d, 'b2', t + 0.7), 0.7); d.carry(bb, 'b2', tp, tp + 0.3)
d.mv('m2', tp - 0.4, tp + 0.4, (44, 8)); tg = d.pas(bb, tp + 0.35, rec(d, 'm2', tp + 1.0), 0.5); tg2 = catch(d, bb, tg, 'm2', 0.6)
t3 = d.pas(bb, tg2, rec(d, 'r3', tg2 + 0.8), 0.8); d.mv('r3', tg2, tg2 + 0.8, (64, 22)); d.carry(bb, 'r3', t3, t3 + 1.2)
d.mv('y', tg2, tg2 + 1.6, (50, 50))
fp = [(0, 'MvA gör inspark', '3 mot 2 i straffområdet.'),
      (1.6, 'Hitta Y i mittzonen', 'Y har två touch.'),
      (t - 0.3, '3 mot 3 i anfallszonen', 'Snabbt mot mål.'),
      (tg2, 'Bollvinst – spelet vänder', 'Speldjup bakåt till målvakten.')]
finish(d, 'svb65530', 'speldjup-inspark-y-tva-touch-of-svb65530', ['Speldjup bakåt och inspark', 'Y har två touch'], 'MV + 4 mot 4 + Y + MV · 50 × 25 m', fp, 'MÅLVAKT',
       tredjedelar(), [lab(t - 1.0, t, (62, 54), '2 TOUCH'), lab(tg, tg + 1.0, (70, 12), 'RÄDDNING')])
tva_mal()

# ============ svb65529 Målvakter: speldjup bakåt – passa och flytta ============
d = Drill()
d.p('a', 'A', MVC, (50, 92)); d.p('mb', 'B', MVC, (34, 62)); d.p('mc', 'C', MVC, (64, 40)); d.p('md', 'D', MVC, (50, 8))
bb = d.newball(rec(d, 'a', 0))
d.mv('mb', 0.3, 1.2, (32, 72)); t = d.pas(bb, 0.5, rec(d, 'mb', 1.4), 0.9); d.carry(bb, 'mb', t, t + 0.4)
t = d.pas(bb, t + 0.4, rec(d, 'mc', t + 1.3), 0.9); d.carry(bb, 'mc', t, t + 0.4)
d.mv('mb', t - 0.6, t + 0.8, (30, 40))
t2 = d.pas(bb, t + 0.4, rec(d, 'md', t + 1.3), 0.9); d.carry(bb, 'md', t2, t2 + 0.4); d.mv('mc', t + 0.5, t + 1.9, (70, 62))
t3 = d.pas(bb, t2 + 0.4, rec(d, 'mb', t2 + 1.3), 0.9); d.carry(bb, 'mb', t3, t3 + 0.4); d.mv('md', t2 + 0.5, t2 + 1.2, (50, 8))
t4 = d.pas(bb, t3 + 0.4, rec(d, 'mc', t3 + 1.3), 0.9); d.carry(bb, 'mc', t4, t4 + 1.2); d.mv('mb', t3 + 0.5, t3 + 1.9, (36, 60))
fp = [(0, 'MvA passar till MvB', 'Möt bollen eller skapa avstånd.'),
      (t - 0.6, 'Passa och flytta', 'Till en ny yta.'),
      (t2, 'Passning till en målvakt', 'Eller till en utespelare.'),
      (t3, 'Alla i rörelse', 'Skapa bra vinklar.')]
finish(d, 'svb65529', 'malvakter-speldjup-passa-flytta-of-svb65529', ['Målvakter: speldjup bakåt', 'Passa och flytta'], '4 målvakter · 40 × 40 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(t, t + 1.0, (22, 34), 'FLYTTA')])
tva_mal()

# ============ svb65527 Djupledsspel och frilägen – högst fyra passningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 6)); d.p('m2', 'MV', MVC, (50, 96))
team(d, 'b', B, [(36, 72), (64, 68)], ['X', 'X']); team(d, 'r', R, [(40, 54), (60, 54)], ['', ''])
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.2), 0.8); d.carry(bb, 'b1', t, t + 0.4)
t = d.pas(bb, t + 0.4, rec(d, 'b0', t + 1.2), 0.8); d.carry(bb, 'b0', t, t + 0.3)
d.mv('b1', t - 0.4, t + 1.3, (60, 34)); tp = d.pas(bb, t + 0.3, (58, 32), 1.0); d.carry(bb, 'b1', tp, tp + 0.1)
d.mv('r1', tp - 0.6, tp + 1.2, (56, 26)); d.mv('r0', tp, tp + 1.2, (46, 30)); d.mv('b0', tp, tp + 1.4, (42, 36))
t = driv(d, 'b1', bb, tp + 0.1, [(56, 20)], 0.9)
d.mv('m1', tp, t, (54, 14)); tg = d.pas(bb, t + 0.05, rec(d, 'm1', t + 0.5), 0.45); tg2 = catch(d, bb, tg, 'm1', 0.7)
t3 = d.pas(bb, tg2, rec(d, 'm2', tg2 + 1.6), 1.6); d.carry(bb, 'm2', t3, t3 + 1.2)
tillbaka(d, tg2, tg2 + 1.8, [('b0', (36, 72)), ('b1', (64, 68)), ('r0', (40, 54)), ('r1', (60, 54)), ('m1', (50, 6))])
fp = [(0, 'Kombinera bakom linjen', 'Högst fyra passningar.'),
      (tp - 1.0, 'Djupledspassning', 'Försvararna följer när bollen passerat.'),
      (t - 0.5, 'Friläge', 'MvA gör sig stor.'),
      (tg2, 'Fångad – till MvB', 'Byt målvakt efter fyra anfall.')]
finish(d, 'svb65527', 'djupled-frilagen-fyra-passningar-of-svb65527', ['Djupledsspel och frilägen', 'Högst fyra passningar'], 'MV + 2 mot 2 + MV · 40 × 25 m', fp, 'MÅLVAKT',
       [('box', *BXF), ('line', [(16, 46), (84, 46)])], [lab(0.4, 2.0, (78, 76), '2'), lab(tp - 0.6, tp + 0.6, (78, 40), 'DJUPLED')])
ett_mal(0)

# ============ svb65525 Målvakter: skydda konerna – högst tre passningar ============
d = Drill()
d.p('a', 'A', MVC, (26, 30)); d.p('mb', 'B', MVC, (50, 86)); d.p('mc', 'C', MVC, (74, 30)); d.p('md', 'D', MVC, (50, 66))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.4, rec(d, 'mb', 1.3), 0.9); d.carry(bb, 'mb', t, t + 0.35); d.mv('md', 0.6, t, (40, 62))
t = d.pas(bb, t + 0.35, rec(d, 'mc', t + 1.3), 0.95); d.carry(bb, 'mc', t, t + 0.35); d.mv('md', t - 0.9, t, (62, 54))
t = d.pas(bb, t + 0.35, rec(d, 'a', t + 1.3), 0.95); d.carry(bb, 'a', t, t + 0.35); d.mv('md', t - 0.9, t + 0.2, (38, 44))
ts = d.pas(bb, t + 0.35, rec(d, 'md', t + 0.8), 0.45); tb = catch(d, bb, ts, 'md', 0.6)
t2 = d.pas(bb, tb, rec(d, 'mb', tb + 1.0), 1.0); d.carry(bb, 'mb', t2, t2 + 1.4); d.mv('md', tb, tb + 1.2, (50, 60))
fp = [(0, 'A, B och C passar', 'Hög fart utanför triangeln.'),
      (1.4, 'D flyttar med bollen', 'Längs triangelns sidor.'),
      (t, 'Tredje passningen – skjut!', 'Sikta på en kon.'),
      (ts, 'D blockerar', 'Byt målvakt efter tre avslut.')]
finish(d, 'svb65525', 'malvakter-skydda-konerna-tre-passningar-of-svb65525', ['Målvakter: skydda konerna', 'Högst tre passningar'], '4 målvakter · 16 × 20 m', fp, 'MÅLVAKT',
       [('box', *BXF), ('cone', 50, 40), ('cone', 40, 56), ('cone', 60, 56), ('line', [(50, 40), (40, 56)]), ('line', [(40, 56), (60, 56)]), ('line', [(60, 56), (50, 40)])],
       [lab(t - 0.6, t + 0.3, (14, 22), '3'), lab(ts, ts + 1.0, (22, 50), 'BLOCK!')])

# ============ svb65521 Skott i smålagsspel – X4 skjuter direkt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 6)); d.p('m2', 'MV', MVC, (50, 96))
team(d, 'b', B, [(30, 40), (50, 34), (70, 40), (50, 62)], ['X1', 'X2', 'X3', 'X4'])
team(d, 'r', R, [(38, 28), (60, 26), (50, 46)], [''] * 3)
bb = d.newball(rec(d, 'b3', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.2), 0.8); d.carry(bb, 'b0', t, t + 0.4); d.mv('r0', 0.6, t + 0.4, (34, 34))
t = d.pas(bb, t + 0.4, rec(d, 'b3', t + 1.2), 0.8); d.mv('r2', t - 0.6, t + 0.2, (48, 52)); d.mv('m1', t - 0.5, t + 0.2, (50, 10))
tg = d.pas(bb, t + 0.05, rec(d, 'm1', t + 0.6), 0.55); tg2 = catch(d, bb, tg, 'm1', 0.7)
t2 = d.pas(bb, tg2, rec(d, 'm2', tg2 + 1.6), 1.6); d.carry(bb, 'm2', t2, t2 + 1.4)
tillbaka(d, tg2, tg2 + 1.6, [('r0', (38, 28)), ('r2', (50, 46)), ('m1', (50, 6))])
fp = [(0, 'Spel 4 mot 3', 'X4 utanför straffområdet.'),
      (1.2, 'Tillbaka till X4', 'Grundposition före skottet.'),
      (t - 0.2, 'X4 skjuter direkt', 'Ett tillslag.'),
      (tg2, 'Räddning – till MvB', 'Byt målvakt efter varje match.')]
finish(d, 'svb65521', 'skott-smalagsspel-x4-direkt-of-svb65521', ['Skott i smålagsspel', 'X4 skjuter direkt'], 'MV + 4 mot 3 + MV · 30 × 40 m', fp, 'MÅLVAKT',
       [('box', *BXF)] + straff(30, 70, 4, 24) + [('zone', 38, 4, 62, 16, (255, 220, 80), 'GOLD ZONE')],
       [lab(t - 0.6, t + 0.4, (66, 66), 'DIREKT'), lab(tg, tg + 1.0, (70, 12), 'RÄDDNING')])
ett_mal(0)

# ============ svb65520 Målvakter: skott – MvB har tre touch ============
d = Drill()
d.p('a', 'A', MVC, (30, 46)); d.p('mb', 'B', MVC, (50, 80)); d.p('mc', 'C', MVC, (70, 46)); d.p('md', 'D', MVC, (50, 6))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.4, rec(d, 'mb', 1.4), 1.0); d.carry(bb, 'mb', t, t + 0.3)
t = driv(d, 'mb', bb, t + 0.3, [(50, 64), (50, 50)], 0.8)
d.mv('md', t - 0.4, t + 0.6, (56, 8)); d.mv('mc', t - 1.0, t + 0.6, (66, 30))
tp = d.pas(bb, t, rec(d, 'mc', t + 0.8), 0.8); d.mv('md', tp - 0.4, tp + 0.1, (58, 10))
tg = d.pas(bb, tp + 0.05, rec(d, 'md', tp + 0.6), 0.55); tg2 = catch(d, bb, tg, 'md', 0.8)
d.mv('a', tp, tp + 0.8, (40, 22)); tillbaka(d, tg2, tg2 + 1.6, [('a', (30, 46)), ('mc', (70, 46)), ('md', (50, 6)), ('mb', (50, 80))])
t2 = d.pas(bb, tg2 + 0.6, rec(d, 'mb', tg2 + 2.0), 1.4); d.carry(bb, 'mb', t2, t2 + 1.4)
fp = [(0, 'MvA passar till MvB', 'MvB driver mot mål.'),
      (1.6, 'Högst tre touch', 'Passa till MvA eller MvC.'),
      (tp, 'MvC skjuter direkt', 'MvD flyttar med passningen.'),
      (tg - 0.1, 'Räddning', 'Var redo för returen.')]
finish(d, 'svb65520', 'malvakter-skott-tre-touch-of-svb65520', ['Målvakter: skott', 'MvB har tre touch'], '4 målvakter · 35 × 40 m', fp, 'MÅLVAKT',
       [('box', *BXF)] + straff(30, 70, 4, 24), [lab(1.6, t, (64, 66), '3 TOUCH'), lab(tg, tg + 1.0, (74, 12), 'RÄDDNING')])
ett_mal(0)

if __name__ == "__main__": render(C, sys.argv)
