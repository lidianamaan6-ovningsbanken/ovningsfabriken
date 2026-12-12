# Övningsfabrikens egna versioner, omgång 30. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
import math
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

def slow(d, pid, t, start, end, n, mv=0.45, gap=0.15):
    """Långsam förflyttning i små steg (krabb- och björngång)."""
    for k in range(1, n + 1):
        f = k / n; d.mv(pid, t, t + mv, (start[0] + (end[0] - start[0]) * f, start[1] + (end[1] - start[1]) * f)); t += mv + gap
    return t

# ============ svb249 Vända vid konerna – passiva försvarare ============
d = Drill(); BX = (18, 18, 82, 82)
CN = [(30, 30), (70, 28), (50, 50), (28, 70), (72, 72)]
team(d, 'p', B, [(40, 24), (60, 40), (40, 60), (64, 62), (24, 46), (76, 50)], [''] * 6); team(d, 'f', R, [(50, 36), (48, 66)], [''] * 2)
bl = [d.newball(rec(d, 'p%d' % k, 0)) for k in range(6)]
RT = [[(32, 28), (44, 40)], [(68, 30), (58, 44)], [(48, 52), (36, 62)], [(70, 70), (58, 60)], [(28, 32), (30, 50)], [(52, 48), (74, 54)]]
for k in range(6):
    t = 0.4 + 0.1 * k
    for j, q in enumerate(RT[k]):
        d.mv('p%d' % k, t, t + 1.4, q); d.carry(bl[k], 'p%d' % k, t, t + 1.4); t += 1.5
    d.carry(bl[k], 'p%d' % k, t, 4.0)
d.mv('f0', 0.6, 2.4, (56, 40)); d.mv('f1', 1.0, 2.8, (40, 60))
fp = [(0, 'Driv mot en kon – vänd', 'Två passiva försvarare.'),
      (1.2, 'Bromsa före vändningen', 'Insida, utsida eller sula.'),
      (2.0, 'Möter du en försvarare – vänd bort', 'Fart ut ur vändningen.'),
      (3.2, 'Titta upp – var är det ledigt?', 'Byt försvarare efter en minut.')]
finish(d, 'svb249', 'vanda-koner-passiva-forsvarare-of-svb249', ['Vända vid konerna', 'Passiva försvarare'], '8 med boll + 2 · 25 × 20 m', fp, 'PASSNING',
       [('box', *BX)] + [('cone', x, y) for x, y in CN], [lab(1.7, 2.6, (50, 12), 'VÄND!')])

# ============ svb246 Smålagsspel 3 mot 3 – poäng för dribbling ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(38, 64), (64, 58), (44, 40)], [''] * 3); team(d, 'r', R, [(46, 50), (60, 40), (40, 26)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (46, 42)); t = d.pas(bb, 0.4, rec(d, 'b2', 1.2), 0.8)
d.mv('b2', t + 0.05, t + 0.7, (42, 32)); d.carry(bb, 'b2', t + 0.05, t + 0.7); d.mv('r2', t, t + 0.7, (42, 26))
d.mv('b2', t + 0.7, t + 1.0, (36, 30)); d.carry(bb, 'b2', t + 0.7, t + 1.0); d.mv('r2', t + 0.75, t + 1.1, (38, 26))   # finta
d.mv('b2', t + 1.0, t + 1.7, (48, 20)); d.carry(bb, 'b2', t + 1.0, t + 1.7); td = t + 1.5                           # förbi
d.mv('m2', td, td + 0.4, (46, 8)); tg = shoot(d, bb, t + 1.75, (56, -1)); hide(d, bb, tg + 0.3)
fp = [(0, '3 mot 3 med målvakter', 'Utmana – fart mot motspelaren.'),
      (t + 0.4, 'Finta – vikten åt fel håll', 'Sedan förbi.'),
      (td - 0.2, 'Förbi: 1 poäng', 'Öka farten.'),
      (tg - 0.2, 'Mål efter dribbling: 3 poäng', 'Avsluta direkt.')]
finish(d, 'svb246', 'smalag-3mot3-poang-dribbling-of-svb246', ['Smålagsspel 3 mot 3', 'Poäng för dribbling'], '2 MV · 3 mot 3 · 25 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)], [lab(t + 0.7, t + 1.3, (24, 30), 'FINTA'), lab(td, td + 0.8, (66, 24), '+1'), lab(tg, tg + 1.2, (72, 12), '+3 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb245 Dribbla och avsluta – hjälp vid bollvinst ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 6)); d.p('m2', 'MV', MVC, (50, 94))
d.p('A', 'A', B, (40, 70)); d.p('Bb', 'B', R, (50, 44)); d.p('Cc', 'C', B, (8, 78)); d.p('Dd', 'D', R, (92, 22))
bb = d.newball(rec(d, 'A', 0))
d.mv('A', 0.4, 1.4, (46, 52)); d.carry(bb, 'A', 0.4, 1.4); d.mv('Bb', 0.8, 1.4, (48, 46))
d.mv('A', 1.4, 1.7, (40, 48)); d.carry(bb, 'A', 1.4, 1.7); d.mv('Bb', 1.5, 1.85, (44, 44))
d.mv('A', 1.7, 2.5, (56, 32)); d.carry(bb, 'A', 1.7, 2.5); tf = 2.3
d.mv('m1', 2.4, 2.8, (46, 8)); tg = shoot(d, bb, 2.55, (55, -1)); hide(d, bb, tg + 0.3)
d.mv('A', tg, tg + 1.6, (40, 70)); d.mv('Bb', tg, tg + 1.6, (50, 44))
fp = [(0, 'A dribblar mot B', 'Fart mot försvararen.'),
      (1.3, 'Finta – sedan förbi', 'Avsluta direkt.'),
      (tg - 0.3, 'Mål mot målvakt 1', 'Byt sida efter anfallet.'),
      (tg + 0.4, 'Vinner B bollen: 2 mot 1', 'Nästa i ledet hjälper B.')]
finish(d, 'svb245', 'dribbla-avsluta-hjalp-bollvinst-of-svb245', ['Dribbla och avsluta', 'Hjälp vid bollvinst'], '2 MV · två led · 20 × 10 m', fp, 'AVSLUT',
       [('box', *BXF)], [lab(1.4, 2.0, (26, 48), 'FINTA'), lab(tg, tg + 1.2, (72, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb244 Smålagsspel 3 mot 3 – dribbla på motståndarnas halva ============
d = Drill()
team(d, 'b', B, [(36, 68), (62, 62), (46, 46)], [''] * 3); team(d, 'r', R, [(44, 58), (60, 46), (64, 32)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (52, 42)); t = d.pas(bb, 0.4, rec(d, 'b2', 1.2), 0.8)
d.mv('b2', t + 0.05, t + 0.8, (60, 36)); d.carry(bb, 'b2', t + 0.05, t + 0.8); d.mv('r2', t, t + 0.8, (64, 30))
d.mv('b2', t + 0.8, t + 1.1, (66, 34)); d.carry(bb, 'b2', t + 0.8, t + 1.1); d.mv('r2', t + 0.85, t + 1.2, (68, 30))
d.mv('b2', t + 1.1, t + 1.8, (60, 20)); d.carry(bb, 'b2', t + 1.1, t + 1.8); td = t + 1.6
tg = d.pas(bb, t + 1.85, (70, 1), 0.5); hide(d, bb, tg + 0.3)
fp = [(0, '3 mot 3 – fyra små mål', 'Två mål var.'),
      (t + 0.5, 'Utmana på deras halva', 'Finta åt ena hållet.'),
      (td - 0.2, 'Förbi – nu får laget göra mål', 'Gå åt andra hållet.'),
      (tg - 0.2, 'Mål!', 'Dribbling på egen halva räknas inte.')]
finish(d, 'svb244', 'smalag-3mot3-dribbla-deras-halva-of-svb244', ['Smålagsspel 3 mot 3', 'Dribbla på deras halva'], '3 mot 3 · fyra små mål · 20 × 25 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(td, td + 0.9, (82, 26), 'FÖRBI'), lab(tg, tg + 1.2, (50, 12), 'MÅL')])
C[-1]['goals'] = [(30, 0), (70, 0), (30, 100), (70, 100)]; C[-1]['keep_goals'] = True

# ============ svb243 Lek: tusenfotingen med boll ============
d = Drill()
W = [(round(50 + 28 * math.cos(2 * math.pi * k / 16), 1), round(52 + 28 * math.sin(2 * math.pi * k / 16), 1)) for k in range(16)]
for k in range(5): d.p('p%d' % k, '', B if k else R, W[(4 - k) % 16])
bl = [d.newball(rec(d, 'p%d' % k, 0)) for k in range(5)]
for k in range(5):
    t = 0.4
    for s in range(1, 9):
        d.mv('p%d' % k, t, t + 0.9, W[(4 - k + s) % 16]); d.carry(bl[k], 'p%d' % k, t, t + 0.9); t += 0.9
fp = [(0, 'Ledaren driver först', 'De andra härmar.'),
      (2.2, 'Lagom avstånd', 'Bollen nära foten.'),
      (4.4, 'Ledaren gör en rörelse', 'Sulan, vändning eller tåtouch.'),
      (6.2, 'Signal: ledaren ställer sig sist', 'Ny ledare – ny rörelse.')]
finish(d, 'svb243', 'lek-tusenfotingen-boll-of-svb243', ['Lek: tusenfotingen', 'Med boll'], 'Grupper om fem · alla med boll', fp, 'LEK',
       [], [lab(0.3, 2.0, (50, 52), 'FÖLJ LEDAREN')])

# ============ svb230 Lek: krabbfotboll ============
d = Drill(); BX = (22, 22, 78, 78)
team(d, 'b', B, [(32, 64), (50, 66), (68, 64)], [''] * 3); team(d, 'r', R, [(34, 38), (50, 36), (66, 38)], [''] * 3)
bb = d.newball(rec(d, 'b1', 0))
slow(d, 'b1', 0.3, (50, 66), (50, 58), 2); t = d.pas(bb, 1.4, rec(d, 'r1', 2.4), 1.0)
slow(d, 'r1', 1.0, (50, 36), (48, 42), 2); slow(d, 'r0', 1.6, (34, 38), (40, 44), 3)
t = d.pas(bb, t + 0.2, rec(d, 'b0', t + 1.3), 1.1); slow(d, 'b0', t - 1.4, (32, 64), (38, 58), 2)
t2 = d.pas(bb, t + 0.2, (62, 20), 1.6); tg = t2; hide(d, bb, tg + 0.3)
slow(d, 'r2', t, (66, 38), (64, 34), 2); slow(d, 'b2', 1.0, (68, 64), (64, 56), 3)
fp = [(0, 'Krabbgång – magen uppåt', 'Raka armar, böjda knän.'),
      (1.4, 'Sparka bollen – inga händer', 'Höger hand, vänster fot.'),
      (t - 0.6, 'Lyft bröstet – blicken uppåt', 'Vila när du behöver.'),
      (tg - 0.5, 'Över linjen: 1 poäng', 'Sedan startar andra laget.')]
finish(d, 'svb230', 'lek-krabbfotboll-of-svb230', ['Lek: krabbfotboll', 'Krabbgång med boll'], 'Två lag · en boll · 15 × 15 m', fp, 'LEK',
       [('box', *BX)], [lab(tg - 0.2, tg + 1.0, (76, 14), '+1 POÄNG')])

# ============ svb229 Lek: björnstafett med boll ============
d = Drill(); LX = [34, 66]
for k, x in enumerate(LX):
    team(d, 'p%d' % k, B if k == 0 else R, [(x, 80), (x, 87), (x, 94)], [''] * 3)
    d.p('t%d' % k, 'T', T_COL, (x + 10, 46))
bl = [d.newball(rec(d, 't%d' % k, 0)) for k in range(2)]
for k, x in enumerate(LX):
    r = 'p%d0' % k; b = bl[k]
    t = slow(d, r, 0.4 + 0.15 * k, (x, 80), (x, 52), 5); tb0 = t
    t = d.pas(b, t - 0.1, rec(d, r, t + 0.5), 0.6)
    d.mv(r, t + 0.05, t + 1.4, (x - 6, 78)); d.carry(b, r, t + 0.05, t + 1.4); t += 1.4
    t = d.pas(b, t + 0.05, rec(d, 'p%d1' % k, t + 0.5), 0.45); tp = t
    t = catch(d, b, tp, 'p%d1' % k, 0.6)
    if k == 0: TB, TP = tb0, tp
fp = [(0, 'Björngång till konen', 'Raka armar – rumpan upp.'),
      (1.4, 'Höger hand och vänster fot', 'Lugnt och stadigt.'),
      (TB - 0.3, 'Bollen från tränaren', 'Driv tillbaka.'),
      (TP - 0.3, 'Passa till nästa', 'Laget klart när alla gått.')]
finish(d, 'svb229', 'lek-bjornstafett-boll-of-svb229', ['Lek: björnstafett', 'Med boll tillbaka'], 'Lag om tre · en kon och en boll per lag', fp, 'LEK',
       [('cone', 34, 50), ('cone', 66, 50)], [lab(0.5, 2.0, (50, 64), 'BJÖRNGÅNG')])

if __name__ == "__main__": render(C, sys.argv)
