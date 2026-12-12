# Övningsfabrikens egna versioner, omgång 28. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb279 Smålagsspel 4 mot 4 – ta bollen, driv över mitten ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(36, 34), (64, 30), (42, 18), (60, 50)], [''] * 4); team(d, 'r', R, [(40, 26), (58, 24), (48, 12), (54, 42)], [''] * 4)
bb = d.newball(rec(d, 'b3', 0))
d.mv('b0', 0.2, 1.0, (34, 30)); t = d.pas(bb, 0.4, rec(d, 'b0', 1.2), 0.8)
d.mv('r0', t - 0.5, t + 0.4, (36, 28)); d.carry(bb, 'b0', t, t + 0.3); t = d.pas(bb, t + 0.35, rec(d, 'r0', t + 0.7), 0.35); tw = t   # bollvinst
d.mv('r0', tw + 0.05, tw + 1.6, (44, 58)); d.carry(bb, 'r0', tw + 0.05, tw + 1.6); tm = tw + 1.3
d.mv('b0', tw, tw + 1.4, (40, 48)); d.mv('r1', tw, tw + 1.4, (58, 46))
t = d.pas(bb, tw + 1.65, rec(d, 'r1', tw + 2.3), 0.65); t = catch(d, bb, t, 'r1', 0.5)
fp = [(0, '4 mot 4 med målvakter', 'Hindra avslut.'),
      (tw - 0.8, 'Pressa – stäng skottet', 'Täck bakom pressen.'),
      (tw + 0.2, 'Bollvinst – titta framåt', 'Driv direkt mot mitten.'),
      (tm, 'Över mittlinjen: 1 poäng', 'Mål: 2 poäng.')]
finish(d, 'svb279', 'smalag-4mot4-ta-bollen-mitten-of-svb279', ['Smålagsspel 4 mot 4', 'Ta bollen – driv över mitten'], '2 MV · 4 mot 4 · 25 × 20 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tw, tw + 0.9, (22, 26), 'BOLLVINST'), lab(tm, tm + 1.2, (74, 56), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb278 Ta bollen – löpduell från sidan ============
d = Drill(); BX = (30, 14, 70, 86)
d.p('A', 'A', R, (50, 92)); d.p('Cc', 'C', B, (50, 66)); d.p('Bb', 'B', R, (76, 46)); d.p('Dd', 'D', R, (50, 8))
bb = d.newball(rec(d, 'A', 0))
t = d.pas(bb, 0.4, rec(d, 'Cc', 1.1), 0.7)
d.mv('Cc', t + 0.05, t + 1.4, (50, 42)); d.carry(bb, 'Cc', t + 0.05, t + 1.2); d.mv('Bb', t, t + 1.3, (54, 40))
t = d.pas(bb, t + 1.25, rec(d, 'Bb', t + 1.6), 0.35); tw = t
d.carry(bb, 'Bb', tw, tw + 0.3); t = d.pas(bb, tw + 0.35, rec(d, 'Dd', tw + 1.2), 0.85); tp = t
d.mv('Cc', tw, tw + 1.2, (46, 50)); d.mv('A', tw + 0.2, tw + 1.6, (50, 86)); t = catch(d, bb, tp, 'Dd', 0.6)
fp = [(0, 'A passar till C', 'B startar från sidan.'),
      (1.4, 'Löpduell – kom in snett', 'Mellan bollen och linjen.'),
      (tw - 0.3, 'Bromsa – sedan tackla', 'Bollhållaren skyddar.'),
      (tw + 0.3, 'Bollvinst: passa till D', 'Nu ska A erövra.')]
finish(d, 'svb278', 'ta-bollen-lopduell-sidan-of-svb278', ['Ta bollen', 'Löpduell från sidan'], 'Fyra barn · 20 × 10 m', fp, 'ÅTERERÖVRING',
       [('box', *BX), ('cone', 74, 48)], [lab(tw, tw + 1.0, (22, 40), 'BOLLVINST')])

# ============ svb277 Smålagsspel 1 mot 1 – snabb bollvinst ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('A', '', B, (42, 74)); d.p('Bb', '', R, (52, 56))
team(d, 'qa', B, [(8, 70), (8, 78)], [''] * 2); team(d, 'qb', R, [(92, 30), (92, 22)], [''] * 2)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.3, rec(d, 'A', 1.1), 0.8)
d.mv('A', t + 0.05, t + 1.0, (48, 60)); d.carry(bb, 'A', t + 0.05, t + 0.9); d.mv('Bb', t, t + 0.9, (50, 58))
t = d.pas(bb, t + 0.95, rec(d, 'Bb', t + 1.25), 0.3); tw = t
d.mv('Bb', tw + 0.05, tw + 1.1, (54, 76)); d.carry(bb, 'Bb', tw + 0.05, tw + 1.1); d.mv('A', tw, tw + 1.1, (46, 70))
d.mv('m1', tw + 0.6, tw + 1.1, (54, 92)); tg = shoot(d, bb, tw + 1.15, (44, 101)); hide(d, bb, tg + 0.3)
fp = [(0, 'Målvakten rullar ut', 'Sedan 1 mot 1.'),
      (tw - 0.6, 'Rätt avstånd – sedan in', 'Vinn bollen framåt.'),
      (tw + 0.1, 'Bollvinst – avsluta snabbt', 'Bara på motståndarnas halva.'),
      (tg - 0.2, 'Mål efter bollvinst: 2 poäng', 'Byt efter mål.')]
finish(d, 'svb277', 'smalag-1mot1-snabb-bollvinst-of-svb277', ['Smålagsspel 1 mot 1', 'Snabb bollvinst ger dubbelt'], '2 MV · 1 mot 1 · 20 × 15 m', fp, 'ÅTERERÖVRING',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tg, tg + 1.2, (72, 88), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb276 Ta bollen – tre bollar till fyra ============
d = Drill(); BX = (20, 20, 80, 80)
team(d, 'a', B, [(30, 30), (66, 32), (34, 66), (70, 70)], [''] * 4); team(d, 'b', R, [(46, 42), (56, 56), (40, 54), (60, 40)], [''] * 4)
bl = [d.newball(rec(d, 'a%d' % k, 0)) for k in range(3)]
for k, (x, y) in enumerate([(40, 26), (72, 46), (28, 56)]):
    d.mv('a%d' % k, 0.4, 1.8, (x, y)); d.carry(bl[k], 'a%d' % k, 0.4, 1.8)
d.mv('b3', 0.8, 1.9, (68, 44)); t = d.pas(bl[1], 1.85, rec(d, 'b3', 2.15), 0.3); tw = t                           # erövring
d.mv('b3', tw + 0.05, tw + 1.2, (62, 62)); d.carry(bl[1], 'b3', tw + 0.05, tw + 1.0)
d.mv('a3', tw - 0.2, tw + 0.9, (62, 64)); t = d.pas(bl[1], tw + 1.0, rec(d, 'a3', tw + 1.3), 0.3); tr = t            # återerövring
d.mv('a3', tr + 0.05, tr + 1.1, (74, 52)); d.carry(bl[1], 'a3', tr + 0.05, tr + 1.1)
d.carry(bl[0], 'a0', 1.8, tr + 1.1); d.carry(bl[2], 'a2', 1.8, tr + 1.1); d.mv('a1', tw, tw + 1.0, (60, 30))
fp = [(0, 'Lag A: tre bollar till fyra', 'Lag B ska erövra.'),
      (tw - 0.6, 'Rätt avstånd innan du går in', 'Erövra – titta efter fri yta.'),
      (tr - 0.4, 'Spelaren utan boll återerövrar', 'Direkt!'),
      (tr + 0.4, 'Räkna bollarna efter en minut', 'Byt uppgifter.')]
finish(d, 'svb276', 'ta-bollen-tre-bollar-till-fyra-of-svb276', ['Ta bollen', 'Tre bollar till fyra'], 'Två lag om fyra · 15 × 15 m', fp, 'ÅTERERÖVRING',
       [('box', *BX)], [lab(tw, tw + 0.9, (84, 40), 'ERÖVRAD'), lab(tr, tr + 0.9, (50, 86), 'ÅTERERÖVRAD')])

# ============ svb266 Ta emot 3 mot 3 + 2 – jokrarna ett tillslag ============
d = Drill(); BX = (20, 14, 80, 86)
d.p('j1', 'J', JK, (15, 40)); d.p('j2', 'J', JK, (85, 60))
team(d, 'b', B, [(34, 70), (64, 72), (48, 30)], [''] * 3); team(d, 'r', R, [(44, 60), (60, 44), (36, 40)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0)); cnt = []; t = 0.4
for pid, mvp, hold in [('j1', (15, 46), 0.05), ('b2', (46, 26), 0.45), ('b1', (68, 66), 0.45), ('j2', (85, 54), 0.05), ('b0', (30, 66), 0.45)]:
    d.mv(pid, t - 0.3, t + 0.5, mvp); t = d.pas(bb, t, rec(d, pid, t + 0.75), 0.75); cnt.append(t)
    d.carry(bb, pid, t, t + hold); t += hold
d.mv('r2', 0.6, 2.0, (30, 36)); d.mv('r1', 2.2, 3.6, (64, 56)); d.mv('r0', 3.6, 5.0, (38, 62))
fp = [(0, '3 mot 3 + 2 jokrar', 'Laget: minst två tillslag.'),
      (cnt[0] - 0.2, 'Jokern: ett tillslag', 'Tänk före.'),
      (cnt[1] + 0.1, 'Ta emot ut från kroppen', 'Första touchen mot fri yta.'),
      (cnt[4] - 0.3, 'Gör dig spelbar igen', 'Byt uppgifter efter en stund.')]
finish(d, 'svb266', 'ta-emot-3mot3-jokrar-ett-tillslag-of-svb266', ['Ta emot 3 mot 3 + 2', 'Jokrarna ett tillslag'], '3 mot 3 + 2 J · 25 × 20 m', fp, 'PASSNING',
       [('box', *BX)], [lab(cnt[0], cnt[0] + 0.8, (15, 30), '1 TILLSLAG'), lab(cnt[3], cnt[3] + 0.8, (85, 44), '1 TILLSLAG')])

# ============ svb265 Ta emot genom konporten ============
d = Drill(); LX = [30, 50, 70]
for k, x in enumerate(LX): d.p('a%d' % k, 'A', B, (x, 82)); d.p('b%d' % k, 'B', R, (x, 26))
bl = [d.newball(rec(d, 'a%d' % k, 0)) for k in range(3)]
for k, x in enumerate(LX):
    t = 0.4 + 0.2 * k
    for rep in range(1):
        d.mv('b%d' % k, t + 0.2, t + 0.8, (x, 42)); t = d.pas(bl[k], t, rec(d, 'b%d' % k, t + 0.9), 0.9); ta = t
        d.mv('b%d' % k, t + 0.02, t + 0.6, (x, 30)); d.carry(bl[k], 'b%d' % k, t + 0.02, t + 0.6)
        t = d.pas(bl[k], t + 0.65, rec(d, 'a%d' % k, t + 1.4), 0.85); d.mv('b%d' % k, t - 0.3, t + 0.3, (x, 26)); t = t + 0.35
        if k == 0 and rep == 0: tg = ta
CG = []
for x in LX: CG += [(x - 3, 36), (x + 3, 36)]
fp = [(0, 'A passar till B', 'Tre par samtidigt.'),
      (tg - 0.4, 'Möt bollen', 'Till konporten.'),
      (tg, 'Första touchen genom porten', 'Mjukt med insidan.'),
      (tg + 0.8, 'Passa tillbaka', 'Byt efter sex upprepningar.')]
finish(d, 'svb265', 'ta-emot-genom-konporten-of-svb265', ['Ta emot', 'Genom konporten'], 'Par · 10 × 6 m · konport 1 m', fp, 'PASSNING',
       [('cone', x, y) for x, y in CG], [lab(tg, tg + 0.9, (14, 34), 'PORTEN')])

# ============ svb262 Smålagsspel 3 mot 3 – poäng för skott på mål ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(38, 60), (64, 52), (46, 36)], [''] * 3); team(d, 'r', R, [(46, 50), (58, 40), (40, 24)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b1', 0.2, 1.0, (66, 42)); t = d.pas(bb, 0.4, rec(d, 'b1', 1.2), 0.8)
d.mv('b1', t + 0.05, t + 0.8, (62, 32)); d.carry(bb, 'b1', t + 0.05, t + 0.8); d.mv('r1', t, t + 0.8, (58, 30))
d.mv('m2', t + 0.5, t + 1.0, (54, 7)); t = d.pas(bb, t + 0.85, rec(d, 'm2', t + 1.35), 0.5); ts = t        # skott – räddning
t = catch(d, bb, ts, 'm2', 0.6); d.mv('b2', ts - 0.6, ts + 0.4, (44, 22))
d.mv('r2', t - 0.2, t + 0.6, (30, 24)); t = d.pas(bb, t + 0.1, rec(d, 'r2', t + 0.9), 0.8); t = catch(d, bb, t, 'r2', 0.5)
fp = [(0, '3 mot 3 – skjut ofta', 'Ser du målet? Skjut!'),
      (ts - 1.0, 'Stödfoten bredvid bollen', 'Låga skott.'),
      (ts - 0.1, 'Skott på mål: 1 poäng', 'Även när målvakten räddar.'),
      (ts + 0.6, 'Mål: 3 poäng', 'Följ upp returen.')]
finish(d, 'svb262', 'smalag-3mot3-poang-skott-pa-mal-of-svb262', ['Smålagsspel 3 mot 3', 'Poäng för skott på mål'], '2 MV · 3 mot 3 · 25 × 20 m', fp, 'AVSLUT',
       [('box', *BXF)], [lab(ts, ts + 1.2, (72, 12), '+1 SKOTT')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
