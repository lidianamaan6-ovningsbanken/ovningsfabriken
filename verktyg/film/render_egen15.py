# Övningsfabrikens egna versioner, omgång 15. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb164601 Futsal: rotationer i 4-0 mot två passiva försvarare ============
d = Drill()
d.p('mv', 'MV', MVC, (50, 96))
team(d, 'b', B, [(26, 78), (74, 78), (26, 56), (74, 56)], [''] * 4); team(d, 'r', R, [(40, 46), (60, 46)], [''] * 2)
b = d.newball(rec(d, 'mv', 0))
t = d.pas(b, 0.4, rec(d, 'b0', 1.2)); tr = t
d.mv('b2', t - 0.2, t + 1.0, (30, 76)); d.mv('b0', t + 0.2, t + 1.2, (24, 58)); d.carry(b, 'b0', t + 0.2, t + 1.2)     # rotation två och två
d.mv('r0', t, t + 1.0, (34, 54)); t = t + 1.2
t = d.pas(b, t, rec(d, 'b2', t + 0.7)); d.mv('b3', t - 0.6, t + 0.4, (70, 62)); t = d.pas(b, t + 0.3, rec(d, 'b3', t + 1.2), 0.9)
d.mv('r0', t - 0.8, t + 0.2, (48, 52)); d.mv('r1', t - 0.8, t + 0.2, (64, 50)); tv = t                                 # rotationen vänder tillbaka
d.mv('b0', t - 0.6, t + 0.8, (36, 22)); t = d.pas(b, t + 0.3, rec(d, 'b0', t + 1.3), 1.0); d.carry(b, 'b0', t, t + 0.3)   # in bakom genom porten
fp = [(0, 'Rotation två och två', 'Två passiva försvarare följer bollen.'),
      (tr + 1.2, 'Spelvänd över planen', 'Tajming i rörelse och passning.'),
      (tv - 0.2, 'Rotationen vänder tillbaka', 'Var redo att attackera.'),
      (t - 0.3, 'In bakom genom porten: 1 poäng', 'Spela i ytan som försvararna lämnar.')]
finish(d, 'svb164601', 'futsal-rotation-4-0-passiva-of-svb164601', ['Futsal: rotationer i 4-0', 'Mot två passiva försvarare'], '1 MV · 4 spelare + 2 försvarare · 30 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('cone', 30, 26), ('cone', 44, 26)], [lab(tr, tr + 1.0, (50, 86), 'ROTATION'), lab(t, t + 1.0, (54, 18), '+1 POÄNG')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164600 Futsal: avslut efter rotation i 3-1 – markerad pivot ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
d.p('li', 'L', B, (50, 76)); d.p('v1', '', B, (22, 60)); d.p('v2', '', B, (78, 60)); d.p('pv', 'P', B, (24, 24)); d.p('f', '', R, (30, 30))
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'li', 1.0)); d.mv('v1', t - 0.6, t + 0.3, (30, 66)); t = d.pas(b, t + 0.3, rec(d, 'v1', t + 1.0))   # mötande vinge
d.mv('li', t - 0.4, t + 0.8, (26, 50)); t = d.pas(b, t + 0.02, rec(d, 'li', t + 0.9)); tw = t                                # väggspel
d.mv('pv', t - 0.6, t + 0.3, (34, 22)); d.mv('f', t - 0.4, t + 0.4, (38, 28)); t = d.pas(b, t + 0.2, rec(d, 'pv', t + 0.9))  # uppspel på pivoten
d.mv('v2', t - 1.0, t + 0.3, (58, 22)); t = d.pas(b, t + 0.3, rec(d, 'v2', t + 0.9)); tp = t                                  # pivoten lägger tvärs
d.mv('m2', t - 0.3, t + 0.2, (54, 6)); tg = shoot(d, b, t + 0.02, (42, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Utrullning – mötande vinge', 'Alla mottagningar med sulan.'),
      (tw - 0.5, 'Väggspel med liberon', 'Rätt fot efter position.'),
      (tp - 1.2, 'Upp på pivoten trots markering', 'Pivoten frigör sig.'),
      (tg - 0.2, 'Mål via pivoten: 2 poäng', 'Annat mål ger 1 poäng.')]
finish(d, 'svb164600', 'futsal-avslut-rotation-3-1-pivot-of-svb164600', ['Futsal: avslut efter rotation i 3-1', 'Markerad pivot'], '2 MV · 4 spelare + försvarare · 25 × 20 m', fp, 'AVSLUT',
       [('box', *BXF)], [lab(tw - 0.2, tw + 0.6, (12, 54), 'VÄGG'), lab(tg, tg + 1.2, (50, 14), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164599 Futsal: rotation på tre spelare – attackera ytan ============
d = Drill(); BX = (10, 40, 90, 64)
d.p('v1', 'V1', B, (14, 44)); d.p('li', 'L', B, (50, 60)); d.p('v2', 'V2', B, (86, 44))
b = d.newball(rec(d, 'v1', 0)); n = []
t = d.pas(b, 0.4, rec(d, 'li', 1.2)); d.mv('v1', t - 0.4, t + 0.8, (50, 46)); t = d.pas(b, t + 0.3, rec(d, 'v2', t + 1.3), 1.0); n.append(t)
d.mv('li', t - 0.6, t + 0.6, (16, 58)); d.mv('v1', t - 0.2, t + 0.6, (52, 50))                                         # liberon backar ut
t = d.pas(b, t + 0.3, rec(d, 'v1', t + 0.9)); d.mv('v2', t - 0.2, t + 1.0, (50, 60)); t = d.pas(b, t + 0.3, rec(d, 'li', t + 1.3), 1.0); n.append(t)
d.mv('v1', t - 0.2, t + 0.8, (84, 46)); d.mv('li', t, t + 0.4, (16, 52)); d.carry(b, 'li', t, t + 0.4)
d.mv('li', t + 0.4, t + 1.6, (16, 36)); d.carry(b, 'li', t + 0.4, t + 1.6); ta = t + 0.4; hide(d, b, t + 1.8)              # attackera ytan
fp = [(0, 'Vinge passar liberon', 'Rör dig in mot mitten.'),
      (n[0] - 0.4, 'Liberon passar ut – backar ut', 'Var spelbar för båda.'),
      (n[1] - 0.6, 'Rotationen fortsätter', 'Rätt fot beroende på position.'),
      (ta - 0.2, 'Attackera ytan genom porten', 'Efter tre varv.')]
finish(d, 'svb164599', 'futsal-rotation-tre-attackera-ytan-of-svb164599', ['Futsal: rotation på tre spelare', 'Attackera ytan'], 'Tre och tre · 5 × 20 m per grupp · Konport', fp, 'PASSNING',
       [('box', *BX), ('cone', 10, 34), ('cone', 22, 34), ('cone', 78, 34), ('cone', 90, 34)], [lab(ta, ta + 1.2, (30, 30), 'ATTACKERA')])

# ============ svb164598 Futsal: spelvändning efter försvararens position ============
d = Drill(); BX = (10, 36, 90, 64)
d.p('a1', '', B, (20, 36)); d.p('a2', '', B, (12, 30)); d.p('c', '', B, (80, 64)); d.p('f', '', R, (56, 48))
b = d.newball(rec(d, 'c', 0))
d.mv('a1', 0.3, 1.4, (46, 50)); d.mv('f', 0.8, 1.4, (52, 50)); t = d.pas(b, 0.6, rec(d, 'a1', 1.5), 0.9)            # försvararen nära – kliva över
d.mv('a1', t, t + 0.5, (40, 50)); d.carry(b, 'a1', t, t + 0.5); ts = t; t = d.pas(b, t + 0.5, rec(d, 'a2', t + 1.3), 0.8)   # kliver över och vänder
d.mv('c', t - 1.0, t, (80, 58)); d.mv('a1', t, t + 1.4, (80, 64)); d.mv('f', t, t + 0.8, (56, 48))
d.mv('a2', t, t + 1.2, (46, 50)); d.mv('f', t + 0.6, t + 1.3, (60, 42)); t2 = d.pas(b, t + 0.2, rec(d, 'c', t + 1.2), 1.0)   # försvararen i linjen – luftboll
fp = [(0, 'Spring in i mitten – få passningen', 'En passiv försvarare står där.'),
      (ts - 0.4, 'Försvararen nära: kliv över bollen', 'Vänd spelet åt andra hållet.'),
      (t + 0.2, 'Läs försvararen innan mottagningen', 'Foten längst bort från hen.'),
      (t2 - 0.2, 'Står hen i linjen: spela i luften', 'På avstånd: ta med bollen framåt.')]
finish(d, 'svb164598', 'futsal-spelvandning-forsvarare-of-svb164598', ['Futsal: spelvändning', 'Efter försvararens position'], 'Tre och tre + passiv försvarare · 5 × 20 m', fp, 'PASSNING',
       [('box', *BX)], [lab(ts - 0.2, ts + 0.8, (40, 70), 'KLIV ÖVER'), lab(t2 - 0.6, t2 + 0.4, (60, 30), 'LUFTBOLL')])

# ============ svb164596 Futsal: passa och ta emot – 30-sekundersutmaning ============
d = Drill()
d.p('a', '', B, (30, 66)); d.p('b', '', B, (70, 66)); d.p('c', '', B, (50, 34))
bb = d.newball(rec(d, 'a', 0)); cnt = []; t = 0.4; seq = ['b', 'c', 'a', 'c', 'b', 'a', 'b', 'c', 'a', 'c', 'b', 'a']
for k, pid in enumerate(seq):
    t = d.pas(bb, t, rec(d, pid, t + 0.7)); cnt.append(t); d.carry(bb, pid, t, t + 0.25); t += 0.3
fp = [(0, 'Tränaren ropar varianten', 'Här: två tillslag, sulmottagning.'),
      (cnt[2], '30 sekunder – räkna passningarna', 'Mottagning utan sulan nollar.'),
      (cnt[6], 'Sikta med stödjebenet', 'Passa direkt efter mottagningen.'),
      (cnt[9], 'Nästa variant', 'Ett tillslag, utsida eller skoppass.')]
finish(d, 'svb164596', 'futsal-passa-ta-emot-30-sek-of-svb164596', ['Futsal: passa och ta emot', '30-sekundersutmaning'], 'Tre och tre · 5–6 m mellan spelarna', fp, 'PASSNING',
       [('cone', 30, 72), ('cone', 70, 72), ('cone', 50, 28)], counter(cnt, (50, 86), ''))

# ============ svb100857 Pendelspel genom tredjedelarna – på passningar ============
d = Drill()
d.p('m1', 'MV1', MVC, (50, 96)); d.p('m2', 'MV2', MVC, (50, 4))
team(d, 'x', B, [(30, 76), (66, 52), (36, 26)], [''] * 3); team(d, 'o', R, [(70, 80), (34, 50), (64, 22)], [''] * 3)
b = d.newball(rec(d, 'm1', 0)); cnt = []
d.mv('x0', 0.3, 1.0, (34, 78)); t = d.pas(b, 0.4, rec(d, 'x0', 1.2)); cnt.append(t)
d.mv('x1', t - 0.6, t + 0.3, (60, 54)); t = d.pas(b, t + 0.3, rec(d, 'x1', t + 1.2)); cnt.append(t)
d.mv('x2', t - 0.6, t + 0.3, (42, 24)); t = d.pas(b, t + 0.3, rec(d, 'x2', t + 1.2)); cnt.append(t)
t = d.pas(b, t + 0.3, rec(d, 'm2', t + 1.0)); cnt.append(t); tp = t                                                  # fyra passningar – tre tredjedelar
d.mv('o2', t - 0.4, t + 0.4, (60, 24)); t = d.pas(b, t + 0.4, rec(d, 'o2', t + 1.2))
fp = [(0, 'Mv1 passar närmaste i blått', 'Alla tre ska röra bollen.'),
      (cnt[1] - 0.3, 'Genom alla tre tredjedelar', 'Rör dig till ny tredjedel efter passningen.'),
      (tp - 0.4, 'Till Mv2 på högst sex passningar', 'Det ger 1 poäng.'),
      (tp + 0.4, 'Spelet vänder', 'Mv2 startar för rött.')]
finish(d, 'svb100857', 'pendelspel-tredjedelar-of-svb100857', ['Pendelspel', 'Genom tredjedelarna – på passningar'], '2 MV · 3 + 3 · 30 × 20 m · Tredjedelar', fp, 'PASSNING',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], counter(cnt, (88, 50), '') + [lab(tp, tp + 1.2, (50, 14), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb100858 5 mot 3 med målvakter – passningspoäng och återerövring ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'x', B, [(28, 62), (72, 60), (50, 36)], [''] * 3); team(d, 'o', R, [(40, 50), (60, 48), (50, 62)], [''] * 3)
b = d.newball(rec(d, 'm1', 0)); cnt = []
for pid, pos in [('x0', (24, 66)), ('m1', None), ('x1', (76, 64)), ('x2', (56, 30)), ('m2', None), ('x0', (26, 44))]:
    t0 = cnt[-1] + 0.3 if cnt else 0.4
    if pos: d.mv(pid, t0 - 0.2, t0 + 0.6, pos)
    cnt.append(d.pas(b, t0, rec(d, pid, t0 + 1.0)))
t = cnt[-1]; d.mv('o0', t - 0.4, t + 0.3, (30, 46)); tl = d.pas(b, t + 0.3, rec(d, 'o0', t + 0.7), 0.4)            # bolltapp
d.carry(b, 'o0', tl, tl + 0.4); d.mv('x0', tl, tl + 0.7, (32, 48)); d.mv('x2', tl, tl + 0.8, (36, 40)); tw = tl + 0.8      # återerövring
d.carry(b, 'x0', tw, tw + 0.3); t = d.pas(b, tw + 0.3, rec(d, 'x1', tw + 1.3))
fp = [(0, 'Blått + målvakterna mot rött', '5 mot 3 – håll bollen.'),
      (cnt[2], 'Spelbarhet, speldjup, spelavstånd', 'Åtta passningar ger 1 poäng.'),
      (tl - 0.3, 'Bolltapp – fem sekunder', 'Målvakterna går över till rött.'),
      (tw - 0.2, 'Återerövring inom 5 s: 1 poäng', 'Spela loss bollen.')]
finish(d, 'svb100858', 'fem-mot-tre-mv-aterovring-of-svb100858', ['5 mot 3 med målvakter', 'Passningspoäng och återerövring'], '2 MV · 3 mot 3 · 30 × 20 m · Två mål', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], counter(cnt, (88, 50), '') + countdown(tl, 5, (88, 34), (tw - tl) / 5) + [lab(tw, tw + 1.0, (20, 40), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
