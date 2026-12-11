# Övningsfabrikens egna versioner, omgång 21. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
import math
JK = WHITE
BXF = (16, 4, 84, 96)
BXQ = (14, 14, 86, 86)

def polyline(W):
    seg = []; s = 0
    for a, b in zip(W, W[1:]):
        L = math.dist(a, b); seg.append((s, L, a, b)); s += L
    def pos(x):
        x = x % s
        for s0, L, a, b in seg:
            if x <= s0 + L: k = (x - s0) / L; return (a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k)
        return W[-1]
    return pos, s

# ============ svb348 Lek: stafettormen – slalom runt tre koner ============
d = Drill()
W = [(40, 88), (40, 56), (54, 46), (28, 36), (54, 24), (40, 12), (24, 18), (18, 56), (24, 88), (40, 96), (40, 88)]
pos, S = polyline(W); v = 15.0; T0 = 0.5; TT = S / v
team(d, 's', B, [pos(8 * (3 - k)) for k in range(4)], [''] * 4)
for k in range(4):
    s0 = 8 * (3 - k); n = 24
    for i in range(n): d.mv('s%d' % k, T0 + TT * i / n, T0 + TT * (i + 1) / n, pos(s0 + S * (i + 1) / n))
bl = [d.newball(rec(d, 's%d' % (k + 1), 0)) for k in range(3)]
for k in range(3): d.carry(bl[k], 's%d' % (k + 1), T0, T0 + TT)
fp = [(0, 'Tre bollar mellan fyra barn', 'Mage mot rygg – inga händer.'),
      (T0 + TT * 0.18, 'Slalom runt tre koner', 'Gå i samma takt.'),
      (T0 + TT * 0.5, 'Prata med varandra', 'Korta steg i svängarna.'),
      (T0 + TT * 0.8, 'Tappad boll: stanna och sätt fast', 'Börja om från senaste konen.')]
finish(d, 'svb348', 'lek-stafettormen-slalom-of-svb348', ['Lek: stafettormen', 'Slalom runt tre koner'], 'Lag om fyra · tre bollar · tre koner', fp, 'LEK',
       [('cone', 40, 46), ('cone', 40, 36), ('cone', 40, 24)], [lab(T0 + TT * 0.2, T0 + TT * 0.2 + 1.4, (70, 40), 'SLALOM')])

# ============ svb351 Lek: röd och blå – dribbla hem ============
d = Drill()
d.p('t', 'T', T_COL, (92, 50))
team(d, 'b', B, [(26, 44), (42, 44), (58, 44), (74, 44)], [''] * 4); team(d, 'r', R, [(26, 56), (42, 56), (58, 56), (74, 56)], [''] * 4)
bl = [d.newball(rec(d, 'b%d' % k, 0)) for k in range(4)]
TR = 1.0
for k, (x, y) in enumerate([(22, 14), (40, 30), (60, 12), (78, 14)]):
    dt = 2.0 if k != 1 else 1.4
    d.mv('b%d' % k, TR + 0.2, TR + 0.2 + dt, (x, y)); d.carry(bl[k], 'b%d' % k, TR + 0.2, TR + 0.2 + dt)
for k, (x, y) in enumerate([(24, 26), (42, 36), (58, 24), (74, 28)]):
    d.mv('r%d' % k, TR + 0.4, TR + 2.2, (x, y))
T1 = TR + 1.6
fp = [(0, 'Två linjer mot varandra', 'Blått har en boll var.'),
      (TR - 0.1, 'Tränaren ropar: RÖD!', 'Blått dribblar hem – rött jagar.'),
      (T1 - 0.1, 'Kullad eller tappad boll: 1 poäng', 'Till rött.'),
      (T1 + 1.0, 'Ny uppställning – nytt rop', 'Lika många löpningar för båda.')]
finish(d, 'svb351', 'lek-rod-och-bla-dribbla-hem-of-svb351', ['Lek: röd och blå', 'Dribbla hem'], 'Två lag om fyra · bo bakom varje lag', fp, 'LEK',
       [('zone', 16, 4, 84, 18, (90, 140, 230), 'BLÅTT BO'), ('zone', 16, 82, 84, 96, (230, 110, 100), 'RÖTT BO')],
       [lab(TR - 0.2, TR + 1.0, (84, 40), 'RÖD!'), lab(T1, T1 + 1.2, (50, 30), '+1')])

# ============ svb352 Lek: alla bär alla – bollen på magen ============
d = Drill()
OFF = [(-7, -6), (7, -6), (-7, 6), (7, 6)]
st = (50, 80); d.p('c', '', B, st)
for k, (ox, oy) in enumerate(OFF): d.p('h%d' % k, '', B, (st[0] + ox, st[1] + oy))
b = d.newball(rec(d, 'c', 0)); t = 0.5
for (x, y), dt in [((38, 66), 1.0), ((38, 14), 3.0), ((62, 14), 1.4), ((62, 66), 3.0), ((50, 80), 1.0)]:
    d.mv('c', t, t + dt, (x, y)); d.carry(b, 'c', t, t + dt)
    for k, (ox, oy) in enumerate(OFF): d.mv('h%d' % k, t, t + dt, (x + ox, y + oy))
    t += dt
fp = [(0, 'Fyra bär den femte', 'Lyft tillsammans – räkna till tre.'),
      (1.6, 'Bollen på magen', 'Den som bärs: spänd kropp.'),
      (4.6, 'Runt konen', 'Gå i samma takt.'),
      (t - 2.0, 'Tappad boll: stanna och lägg tillbaka', 'Säkerhet före fart.')]
finish(d, 'svb352', 'lek-alla-bar-alla-boll-magen-of-svb352', ['Lek: alla bär alla', 'Med bollen på magen'], 'Lag om minst fem · en kon', fp, 'LEK',
       [('cone', 50, 26)], [lab(1.6, 3.0, (24, 50), 'BOLL PÅ MAGEN')])

# ============ svb353 Lek: jägarboll på två fält – längs marken ============
d = Drill()
team(d, 'b', B, [(28, 64), (50, 70), (72, 62), (38, 80), (62, 82)], [''] * 5); team(d, 'r', R, [(30, 36), (50, 30), (70, 38), (40, 20), (60, 18)], [''] * 5)
b = d.newball(rec(d, 'b1', 0))
t = d.pas(b, 0.6, rec(d, 'r0', 1.5), 0.9); th = t                                                                         # träff på fötterna
t = d.pas(b, t + 0.05, rec(d, 'r3', t + 0.8), 0.75)
d.mv('r0', th + 0.2, th + 1.6, (10, 50)); d.mv('r0', th + 1.6, th + 3.2, (40, 93))                                          # till fängelset
t = d.pas(b, t + 0.6, rec(d, 'b4', t + 1.8), 1.2); d.mv('b3', t - 0.8, t - 0.2, (30, 76))
d.mv('r0', th + 3.2, th + 3.8, (46, 93)); t2 = d.pas(b, t + 0.4, rec(d, 'r0', t + 1.0), 0.6)
fp = [(0, 'Passa längs marken – sikta på fötterna', 'Insidan.'),
      (th - 0.2, 'Träff! Till fängelset', 'Bakom motståndarnas fält.'),
      (th + 1.8, 'Hoppa undan i tid', 'Titta upp.'),
      (t2 - 0.4, 'Från fängelset får man passa', 'Alla i fängelset: laget har vunnit.')]
finish(d, 'svb353', 'lek-jagarboll-tva-falt-marken-of-svb353', ['Lek: jägarboll på två fält', 'Passa längs marken'], 'Två lag · mittlinje · fängelse bakom varje fält', fp, 'LEK',
       [('box', *BXF), ('line', [(16, 50), (84, 50)]), ('zone', 16, 88, 84, 96, (230, 110, 100), 'FÄNGELSE'), ('zone', 16, 4, 84, 12, (90, 140, 230), 'FÄNGELSE')],
       [lab(th, th + 1.0, (20, 30), 'TRÄFF')])

# ============ svb322 Målvaktsmatch: friläge – gå ut och möt ============
d = Drill()
d.p('A', 'A', MVC, (50, 94)); d.p('B', 'B', B, (40, 86)); d.p('C', 'C', MVC, (50, 6)); d.p('D', 'D', R, (60, 14))
b = d.newball(rec(d, 'A', 0))
d.mv('B', 0.5, 2.0, (50, 56)); t = d.pas(b, 0.6, rec(d, 'B', 2.0), 1.4)                                                    # A spelar fram, B följer
d.mv('B', t + 0.1, t + 0.6, (50, 52)); d.carry(b, 'B', t + 0.1, t + 0.6); d.mv('C', t - 0.4, t + 0.8, (50, 22)); tm = t
t = d.pas(b, t + 0.7, rec(d, 'C', t + 1.3), 0.6); tr = t; d.mv('B', tr, tr + 1.4, (40, 80))                                # räddning utanför målområdet
d.mv('C', t + 0.2, t + 1.0, (50, 8)); d.carry(b, 'C', t + 0.2, t + 1.0)
fp = [(0, 'A spelar fram – B följer bollen', 'Avsluta före mittlinjen.'),
      (tm - 0.4, 'C går ut och möter', 'Gör dig stor – stå på tå.'),
      (tr - 0.1, 'Räddning utanför målområdet: 1 poäng', 'Till målvakten.'),
      (tr + 1.0, 'Sedan D mot A – C avslutar', 'Variant: dribbla av målvakten.')]
finish(d, 'svb322', 'mv-match-frilage-ga-ut-of-svb322', ['Målvaktsmatch: friläge', 'Gå ut och möt'], 'Fyra barn · två mål 15–20 m', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tm, tm + 1.0, (68, 22), 'GÅ UT'), lab(tr, tr + 1.2, (32, 22), '+1 MV')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb334 Parfotboll – båda i paret rör bollen ============
d = Drill()
P = {'b': [(28, 72), (56, 64), (42, 42)], 'r': [(40, 56), (62, 46), (28, 30)]}
for pre, col in (('b', B), ('r', R)):
    for k, (x, y) in enumerate(P[pre]): d.p('%s%da' % (pre, k), '', col, (x, y)); d.p('%s%db' % (pre, k), '', col, (x + 7, y))
def pmv(pp, t0, t1, p): d.mv(pp + 'a', t0, t1, p); d.mv(pp + 'b', t0, t1, (p[0] + 7, p[1]))
b = d.newball(rec(d, 'b0b', 0))
pmv('b1', 0.2, 1.2, (58, 58)); t = d.pas(b, 0.5, rec(d, 'b1a', 1.4)); pmv('r0', 0.6, 1.6, (46, 60))
t = d.pas(b, t + 0.3, rec(d, 'b1b', t + 0.7), 0.4); tb = t                                                                 # till partnern
pmv('b1', t + 0.1, t + 1.3, (54, 32)); d.carry(b, 'b1b', t + 0.1, t + 1.3); pmv('r1', t, t + 1.2, (66, 38))
tg = shoot(d, b, t + 1.3, (50, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Tre par mot tre par', 'Håll varandra i händerna.'),
      (tb - 0.8, 'Passa till partnern', 'Båda i paret rör bollen.'),
      (tg - 0.2, 'Mål efter att båda rört bollen: 2 poäng', 'Övriga mål: 1 poäng.'),
      (tg + 0.4, 'Släpper ni händerna: bollen byter lag', 'Prata med din partner.')]
finish(d, 'svb334', 'parfotboll-bada-ror-bollen-of-svb334', ['Parfotboll', 'Båda i paret rör bollen'], '3 par mot 3 par · 25 × 20 m · Små mål', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)], [lab(tb, tb + 0.9, (80, 58), 'PARTNERN'), lab(tg, tg + 1.2, (70, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb231 Lek: sidleds hoppande apa – boll mellan fötterna ============
d = Drill()
YS = [30, 44, 58, 72]
team(d, 'a', B, [(30, y) for y in YS], [''] * 4)
bl = [d.newball(rec(d, 'a%d' % k, 0)) for k in range(4)]
for k, y in enumerate(YS):
    t = 0.4 + 0.25 * k; x = 30
    for step in [8, 8, 8, 8, -8, -8, -8, -8]:
        x += step; d.mv('a%d' % k, t, t + 0.35, (x, y)); d.carry(bl[k], 'a%d' % k, t, t + 0.35); t += 0.75
fp = [(0, 'Händerna i marken – bollen mellan fötterna', 'Sitt på huk.'),
      (1.2, 'Hoppa i sidled', 'Små hopp – kontroll före fart.'),
      (3.4, 'Fyra hopp – och tillbaka', 'Kläm bollen med fötterna.'),
      (5.6, 'Tappad boll: börja om från konen', 'Andas och ta det lugnt.')]
finish(d, 'svb231', 'lek-hoppande-apa-boll-fotter-of-svb231', ['Lek: sidleds hoppande apa', 'Boll mellan fötterna'], 'Alla barn · en boll var · två koner per rad', fp, 'LEK',
       [('cone', 22, y) for y in YS] + [('cone', 70, y) for y in YS], [lab(1.0, 2.2, (50, 18), 'HOPP')])

if __name__ == "__main__": render(C, sys.argv)
