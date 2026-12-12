# Övningsfabrikens egna versioner, omgång 31. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb228 Lek: kullek med boll – befria med passning ============
d = Drill(); BX = (18, 18, 82, 82)
d.p('j', '', R, (50, 30))
team(d, 'p', B, [(34, 50), (60, 64), (70, 34), (28, 72), (46, 76)], [''] * 5)
bl = [d.newball(rec(d, 'p%d' % k, 0)) for k in range(5)]
d.mv('p0', 0.4, 1.6, (40, 42)); d.carry(bl[0], 'p0', 0.4, 1.6); d.mv('j', 0.4, 1.7, (42, 38)); TK = 1.7     # kullad
d.carry(bl[0], 'p0', 1.6, 6.0); d.mv('j', TK + 0.2, TK + 2.0, (66, 30))
for k, q in [(2, (74, 46)), (3, (36, 64)), (4, (56, 76))]:
    d.mv('p%d' % k, 0.6, 2.4, q); d.carry(bl[k], 'p%d' % k, 0.6, 2.4); d.carry(bl[k], 'p%d' % k, 2.4, 6.0)
d.mv('p1', 0.6, 2.2, (48, 54)); d.carry(bl[1], 'p1', 0.6, 2.2)
t = d.pas(bl[1], 2.3, (34, 33), 0.8); tf = t; d.mv('p1', 2.4, t + 0.3, (33, 35)); d.carry(bl[1], 'p1', t + 0.3, t + 1.0)
d.mv('p0', tf + 0.4, tf + 1.4, (32, 54)); d.carry(bl[0], 'p0', tf + 0.4, tf + 1.4)
fp = [(0, 'Jägaren kullar', 'Alla andra driver boll.'),
      (TK - 0.1, 'Kullad: stå bredbent', 'Sulan på bollen.'),
      (tf - 0.6, 'Befria: passa mellan benen', 'Hämta din boll igen.'),
      (tf + 0.4, 'Befriad – driv vidare', 'Byt jägare efter en stund.')]
finish(d, 'svb228', 'lek-kullek-befria-passning-of-svb228', ['Lek: kullek med boll', 'Befria med en passning'], 'Alla med boll · en jägare', fp, 'LEK',
       [('cone', 18, 18), ('cone', 82, 18), ('cone', 18, 82), ('cone', 82, 82)], [lab(TK, TK + 1.0, (24, 34), 'KULLAD'), lab(tf - 0.2, tf + 0.9, (24, 46), 'BEFRIAD')])

# ============ svb227 Smålagsspel 3 mot 3 – driv in i målet ============
d = Drill()
team(d, 'b', B, [(36, 66), (62, 60), (44, 42)], [''] * 3); team(d, 'r', R, [(44, 54), (58, 44), (66, 26)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (40, 38)); t = d.pas(bb, 0.4, rec(d, 'b2', 1.2), 0.8)
d.mv('b2', t + 0.05, t + 1.0, (34, 20)); d.carry(bb, 'b2', t + 0.05, t + 1.0); d.mv('r2', t, t + 1.0, (44, 22))
d.mv('b2', t + 1.0, t + 1.7, (30, 3)); d.carry(bb, 'b2', t + 1.0, t + 1.7); tg = t + 1.6
d.mv('b1', t, t + 1.4, (60, 34))
fp = [(0, '3 mot 3 – fyra små mål', 'Två mål var.'),
      (t, 'Driv in i fri yta', 'Långa touch när det är fritt.'),
      (tg - 0.5, 'Driv in genom målet', 'Skott räknas inte.'),
      (tg, 'Mål!', 'Byt mål om det är stängt.')]
finish(d, 'svb227', 'smalag-3mot3-driv-in-malet-of-svb227', ['Smålagsspel 3 mot 3', 'Driv in i målet'], '3 mot 3 · fyra små mål · 25 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)], [lab(tg, tg + 1.2, (52, 12), 'MÅL')])
C[-1]['goals'] = [(30, 0), (70, 0), (30, 100), (70, 100)]; C[-1]['keep_goals'] = True

# ============ svb225 Driva och byta ruta genom porten ============
d = Drill(); BX = (16, 22, 84, 78)
L0 = [(26, 32), (36, 52), (28, 68)]; R0 = [(74, 34), (64, 50), (72, 68)]
team(d, 'l', B, L0, [''] * 3); team(d, 'r', R, R0, [''] * 3)
bl = [d.newball(rec(d, 'l%d' % k, 0)) for k in range(3)]; br = [d.newball(rec(d, 'r%d' % k, 0)) for k in range(3)]
LW = [(36, 36), (26, 50), (38, 66)]; RW = [(64, 36), (74, 52), (62, 66)]
for k in range(3):
    d.mv('l%d' % k, 0.4, 1.8, LW[k]); d.carry(bl[k], 'l%d' % k, 0.4, 1.8); d.mv('r%d' % k, 0.4, 1.8, RW[k]); d.carry(br[k], 'r%d' % k, 0.4, 1.8)
TS = 2.0
for k in range(3):
    t = TS + 0.55 * k; yl = 47 + 3 * k; yr = 53 - 3 * k
    d.mv('l%d' % k, t, t + 1.0, (46, yl)); d.carry(bl[k], 'l%d' % k, t, t + 1.0)
    d.mv('l%d' % k, t + 1.0, t + 2.0, (66, 30 + 18 * k)); d.carry(bl[k], 'l%d' % k, t + 1.0, t + 2.0)
    d.mv('r%d' % k, t + 0.25, t + 1.25, (54, yr)); d.carry(br[k], 'r%d' % k, t + 0.25, t + 1.25)
    d.mv('r%d' % k, t + 1.25, t + 2.25, (34, 30 + 18 * k)); d.carry(br[k], 'r%d' % k, t + 1.25, t + 2.25)
fp = [(0, 'Driv i din rektangel', 'Titta upp.'),
      (TS - 0.1, 'Signal: byt rektangel', 'Genom porten i mitten.'),
      (TS + 1.0, 'Små touch i trängseln', 'Vänta in din tur.'),
      (TS + 2.2, 'Fart ut ur porten', 'Stegring: fyra kvadrater.')]
finish(d, 'svb225', 'driva-byta-ruta-porten-of-svb225', ['Driva och byta ruta', 'Genom porten'], '12 barn · 20 × 20 m · två rektanglar', fp, 'PASSNING',
       [('box', *BX), ('line', [(50, 22), (50, 42)]), ('line', [(50, 58), (50, 78)]), ('cone', 50, 42), ('cone', 50, 58)], [lab(TS - 0.1, TS + 1.0, (50, 14), 'BYT!')])

# ============ svb224 Smålagsspel 3 mot 3 – driv över linjen efter passning ============
d = Drill(); BX = (22, 14, 78, 86)
team(d, 'b', B, [(36, 70), (62, 66), (50, 50)], [''] * 3); team(d, 'r', R, [(44, 58), (60, 46), (40, 34)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b1', 0.2, 1.0, (66, 56)); t = d.pas(bb, 0.4, rec(d, 'b1', 1.2), 0.8); tp = t
d.mv('b1', t + 0.05, t + 1.2, (68, 32)); d.carry(bb, 'b1', t + 0.05, t + 1.2); d.mv('r1', t, t + 1.2, (62, 30))
d.mv('b1', t + 1.2, t + 2.0, (72, 11)); d.carry(bb, 'b1', t + 1.2, t + 2.0); tg = t + 1.85
d.mv('b2', t, t + 1.6, (54, 30))
fp = [(0, '3 mot 3 – driv över linjen', 'Var sin mållinje.'),
      (tp - 0.5, 'Passa när det stängs', 'Sedan driv.'),
      (tp + 0.8, 'Driv med fart', 'In i fri yta.'),
      (tg - 0.2, 'Över linjen efter passning: 2 poäng', 'Utan passning: 1 poäng.')]
finish(d, 'svb224', 'smalag-3mot3-driv-linjen-passning-of-svb224', ['Smålagsspel 3 mot 3', 'Driv över linjen efter passning'], '3 mot 3 · 20 × 15 m', fp, 'SMÅLAGSSPEL',
       [('box', *BX)], [lab(tg, tg + 1.2, (50, 8), '+2 POÄNG')])

# ============ svb69778 Målvaktsträning: inlägg med två anfallare ============
d = Drill()
d.p('m', 'MV', MVC, (50, 8)); d.p('t', 'T', T_COL, (50, 66)); d.p('w', '', B, (78, 54)); d.p('a1', '', B, (44, 34)); d.p('a2', '', B, (62, 38))
bb = d.newball(rec(d, 't', 0))
t = d.pas(bb, 0.4, rec(d, 'w', 1.2), 0.8)
d.mv('w', t + 0.05, t + 1.6, (84, 22)); d.carry(bb, 'w', t + 0.05, t + 1.6); t += 1.6
d.mv('a1', t - 0.6, t + 0.6, (44, 18)); d.mv('a2', t - 0.6, t + 0.6, (60, 22))
d.mv('m', t + 0.2, t + 0.9, (56, 14)); t = d.pas(bb, t + 0.05, rec(d, 'm', t + 0.95), 0.9); tc = t
t = catch(d, bb, tc, 'm', 0.6); d.mv('m', t, t + 0.5, (52, 14)); d.carry(bb, 'm', t, t + 0.5); t += 0.5
t = d.pas(bb, t + 0.05, rec(d, 't', t + 1.0), 0.95); t = catch(d, bb, t, 't', 0.5)
fp = [(0, 'Tränaren passar till yttern', 'Två anfallare inne.'),
      (2.2, 'Läs inläggets bana', 'Främre eller bortre stolpen?'),
      (tc - 0.4, 'Ta bollen på högsta punkt', 'Ropa \"Målvakt!\"'),
      (tc + 0.7, 'Snabb igångsättning', 'Utkast eller sidvolley.')]
finish(d, 'svb69778', 'mv-inlagg-tva-anfallare-of-svb69778', ['Målvaktsträning: inlägg', 'Två anfallare'], 'MV · tränare · ytter · 2 anfallare', fp, 'MÅLVAKT',
       [('box', 16, 4, 84, 96), ('line', [(28, 4), (28, 28)]), ('line', [(72, 4), (72, 28)]), ('line', [(28, 28), (72, 28)])], [lab(tc, tc + 1.0, (30, 12), 'FÅNGAD')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb69779 Målvaktsträning: djupledsboll ============
d = Drill()
d.p('m', 'MV', MVC, (50, 5)); d.p('t', 'T', T_COL, (50, 74)); d.p('p1', '', B, (38, 46)); d.p('p2', '', B, (64, 46))
bb = d.newball(rec(d, 't', 0))
t = d.pas(bb, 0.5, (44, 20), 1.3); d.mv('p1', 0.6, 2.0, (42, 26)); d.mv('m', 0.8, t, (44, 18)); tm = t
d.carry(bb, 'm', tm, tm + 0.8); d.mv('p2', 0.8, 2.2, (58, 26))
d.mv('m', tm + 0.8, tm + 1.6, (50, 8)); d.carry(bb, 'm', tm + 0.8, tm + 1.6)
t = d.pas(bb, tm + 1.65, rec(d, 't', tm + 2.6), 0.95); t = catch(d, bb, t, 't', 0.5)
fp = [(0, 'Målvakten startar på linjen', 'Anfallarna längre bort.'),
      (0.6, 'Bestäm dig tidigt', 'Gå hela vägen – eller stanna.'),
      (tm - 0.2, 'Först till bollen', 'Ta den med händerna.'),
      (tm + 1.0, 'Hann du inte? Låg position', 'Nära anfallaren – rädda.')]
finish(d, 'svb69779', 'mv-djupled-fran-linjen-of-svb69779', ['Målvaktsträning: djupled', 'Målvakten från linjen'], 'MV · tränare · 2 anfallare · 40 × 30 m', fp, 'MÅLVAKT',
       [('box', 16, 4, 84, 96), ('line', [(28, 4), (28, 30)]), ('line', [(72, 4), (72, 30)]), ('line', [(28, 30), (72, 30)])], [lab(tm, tm + 1.0, (28, 14), 'FÖRST')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb69807 Målvaktsträning: igångsättning till den fria ============
d = Drill()
d.p('m', 'MV', MVC, (50, 8)); d.p('t', 'T', T_COL, (76, 28)); d.p('s1', '', B, (30, 40)); d.p('s2', '', B, (70, 46)); d.p('x', '', R, (34, 44))
bb = d.newball(rec(d, 't', 0))
d.mv('m', 0.6, 1.2, (54, 12)); t = d.pas(bb, 0.4, rec(d, 'm', 1.3), 0.9); tc = t
d.mv('s1', tc - 0.4, tc + 0.8, (22, 50)); d.mv('x', tc - 0.3, tc + 0.8, (26, 50)); d.mv('s2', tc - 0.4, tc + 0.8, (78, 56))
t = catch(d, bb, tc, 'm', 0.9); tt = t
t = d.pas(bb, t, rec(d, 's2', t + 1.1), 1.0); t = catch(d, bb, t, 's2', 0.4)
d.mv('s2', t, t + 0.9, (74, 66)); d.carry(bb, 's2', t, t + 0.9)
fp = [(0, 'Inlägg mot målvakten', 'Fånga.'),
      (tc, 'Medspelarna gör sig spelbara', 'En är markerad.'),
      (tt - 0.5, 'Titta upp – välj den fria', 'Utkast kort, sidvolley långt.'),
      (tt + 0.4, 'Rätt avleverering', 'Byt efter fyra avlevereringar.')]
finish(d, 'svb69807', 'mv-igangsattning-den-fria-of-svb69807', ['Målvaktsträning: igångsättning', 'Till den fria'], 'MV · tränare · 2 medspelare · 1 motståndare', fp, 'MÅLVAKT',
       [('box', 16, 4, 84, 96), ('line', [(28, 4), (28, 28)]), ('line', [(72, 4), (72, 28)]), ('line', [(28, 28), (72, 28)])], [lab(tt - 0.3, tt + 0.8, (78, 40), 'FRI'), lab(tt - 0.3, tt + 0.8, (16, 58), 'MARKERAD')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
