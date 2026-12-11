# Övningsfabrikens egna versioner, omgång 16. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb100866 7 mot 7 + joker – speluppbyggnad från målvakten ============
d = Drill()
d.p('t', 'T', T_COL, (8, 76)); d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('j', 'J', JK, (50, 62))
team(d, 'x', B, [(30, 82), (70, 82), (26, 50), (74, 50), (52, 24)], [''] * 5)
team(d, 'o', R, [(36, 62), (64, 62), (50, 46), (38, 26), (64, 28)], [''] * 5)
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.4, rec(d, 'x0', 1.3), 0.9); d.mv('o0', 0.6, 1.8, (34, 76))                                             # tränaren startar, rött pressar
t = d.pas(b, t + 0.3, rec(d, 'm1', t + 1.0)); d.mv('o1', t - 0.4, t + 0.6, (60, 76)); d.mv('x1', t - 0.6, t + 0.4, (76, 80))
t = d.pas(b, t + 0.3, rec(d, 'x1', t + 1.1)); t1 = t
d.mv('j', t - 0.6, t + 0.4, (62, 54)); d.mv('o2', t - 0.2, t + 0.8, (52, 52)); t = d.pas(b, t + 0.3, rec(d, 'j', t + 1.1)); tj = t   # jokern i mitten
d.mv('x4', t - 0.6, t + 0.3, (46, 22)); t = d.pas(b, t + 0.3, rec(d, 'x4', t + 1.2)); tp = t                           # tre tredjedelar längs marken
d.mv('m2', t, t + 0.5, (46, 6)); tg = shoot(d, b, t + 0.3, (58, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Tränaren startar – rött pressar', 'Rött går fram från retreatlinjen.'),
      (t1 - 1.6, 'Använd målvakten', 'Undvik att spela ut bollen till inkast.'),
      (tj - 1.0, 'Jokern spelar med bollhållande lag', '7 + 1 mot 7 i uppspelet.'),
      (tp - 0.3, 'Alla tre tredjedelar längs marken', 'Det ger 1 poäng.')]
finish(d, 'svb100866', 'sju-mot-sju-joker-speluppbyggnad-of-svb100866', ['7 mot 7 + joker', 'Speluppbyggnad från målvakten'], '2 MV · 6 + 6 + joker · 45 × 28 m · Tredjedelar', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], [lab(tj, tj + 1.0, (82, 60), 'JOKER'), lab(tp, tp + 1.2, (24, 18), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb100860 2 mot 1 på varje planhalva + joker på mittlinjen ============
d = Drill()
d.p('t', 'T', T_COL, (8, 84)); d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('j', 'J', JK, (80, 50))
d.p('x1', 'X1', B, (30, 80)); d.p('x2', 'X2', B, (70, 78)); d.p('x3', 'X3', B, (34, 26)); d.p('x4', 'X4', B, (66, 24))
d.p('o1', 'O1', R, (50, 54)); d.p('o2', 'O2', R, (50, 32))
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.4, rec(d, 'x1', 1.3), 0.9); d.mv('o1', 0.6, 1.8, (36, 72))
t = d.pas(b, t + 0.3, rec(d, 'm1', t + 1.0)); tm = t
d.mv('x2', t - 0.6, t + 0.4, (74, 72)); d.mv('o1', t, t + 1.0, (58, 70)); t = d.pas(b, t + 0.3, rec(d, 'x2', t + 1.1))
d.mv('j', t - 0.8, t + 0.4, (66, 50)); t = d.pas(b, t + 0.3, rec(d, 'j', t + 1.0)); tj = t                              # via jokern på mittlinjen
d.mv('x3', t - 0.8, t + 0.3, (30, 32)); d.mv('o2', t - 0.4, t + 0.5, (58, 34)); t = d.pas(b, t + 0.3, rec(d, 'x3', t + 1.2)); tx = t
d.mv('m2', t, t + 0.5, (44, 6)); tg = shoot(d, b, t + 0.3, (38, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Tränaren spelar X1 – O1 pressar', 'X1 måste passa målvakten.'),
      (tm - 0.2, 'Bygg upp via målvakten', 'Speldjup bakåt.'),
      (tj - 0.8, 'Jokern på mittlinjen hjälper', 'Hen får röra sig längs linjen.'),
      (tx - 0.3, 'X3 och X4 ska göra mål', 'Rör er isär för spelbredd.')]
finish(d, 'svb100860', 'tva-mot-en-halvor-joker-mittlinje-of-svb100860', ['2 mot 1 på varje planhalva', 'Joker på mittlinjen'], '2 MV · 4 + joker mot 2 · 30 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tj, tj + 1.0, (84, 42), 'JOKER'), lab(tg, tg + 1.2, (50, 14), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb140449 Futsal: 3 mot 3 med fredad målvakt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 92)); d.p('m2', 'MV', MVC, (50, 8))
team(d, 'x', B, [(30, 66), (70, 64), (50, 42)], [''] * 3); team(d, 'o', R, [(42, 54), (62, 50), (52, 28)], [''] * 3)
b = d.newball(rec(d, 'm1', 0)); cnt = []
d.mv('x0', 0.2, 1.0, (26, 70)); t = d.pas(b, 0.4, rec(d, 'x0', 1.2)); ts = t
d.mv('x1', t - 0.6, t + 0.4, (74, 62)); t = d.pas(b, t + 0.3, rec(d, 'x1', t + 1.2)); cnt.append(t)
d.mv('x2', t - 0.6, t + 0.3, (58, 38)); d.mv('o1', t - 0.2, t + 0.6, (66, 54)); t = d.pas(b, t + 0.3, rec(d, 'x2', t + 1.0)); cnt.append(t)
d.mv('x0', t - 1.4, t + 0.5, (30, 32)); d.mv('o2', t - 0.2, t + 0.8, (48, 32)); t = d.pas(b, t + 0.3, rec(d, 'x0', t + 1.1)); cnt.append(t)
d.mv('m2', t, t + 0.5, (44, 9)); tg = shoot(d, b, t + 0.3, (40, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Målvakten sätter igång – får inte pressas', 'Bara målvakten i zonen.'),
      (cnt[0] - 0.3, 'Möt bollen halvt rättvänd', 'Sulmottagning på liten yta.'),
      (cnt[1] - 0.2, 'Snabbt framåt', 'Högst tre passningar.'),
      (tg - 0.2, 'Mål inom tre passningar: 2 poäng', 'Övriga mål ger 1 poäng.')]
finish(d, 'svb140449', 'futsal-tre-mot-tre-fredad-mv-of-svb140449', ['Futsal: 3 mot 3 med fredad målvakt', 'Snabbt anfall ger dubbelt'], '2 MV · 3 mot 3 · 20 × 12 m · Målvaktszon 4 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('zone', 16, 4, 84, 20, (242, 207, 69), 'MV-ZON'), ('zone', 16, 80, 84, 96, (242, 207, 69), 'MV-ZON')],
       counter(cnt, (90, 50), '') + [lab(tg, tg + 1.2, (50, 26), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb140072 Futsal: distansskott i 2 mot 1 ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
d.p('a0', '', B, (30, 74)); d.p('a1', '', B, (70, 72)); d.p('a2', '', B, (50, 30)); d.p('f', '', R, (50, 64))
d.p('r0', '', R, (30, 28)); d.p('r1', '', R, (70, 30)); d.p('f2', '', B, (50, 38))
b = d.newball(rec(d, 'm1', 0))
d.mv('a0', 0.2, 1.0, (26, 76)); t = d.pas(b, 0.4, rec(d, 'a0', 1.2)); d.mv('f', 0.8, 1.8, (38, 68))                  # utrullning
d.mv('a1', t - 0.4, t + 0.6, (70, 64)); t = d.pas(b, t + 0.3, rec(d, 'a1', t + 1.2)); d.mv('f', t - 0.6, t + 0.6, (54, 64))
d.mv('a1', t + 0.2, t + 1.0, (70, 56)); d.carry(b, 'a1', t + 0.2, t + 1.0); ts = t + 1.0                               # ta med bollen framåt
d.mv('a2', ts, ts + 1.0, (58, 14)); d.mv('m2', ts, ts + 0.5, (56, 7)); tg = shoot(d, b, ts + 0.1, (60, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Målvakten rullar ut – 2 mot 1', 'Målvakten ger speldjup bakåt.'),
      (ts - 1.6, 'Sulmottagning – ta bollen framåt', 'Sök skottläget.'),
      (ts - 0.2, 'Skott från egen planhalva: 2 poäng', 'Anfallaren följer upp returen.'),
      (tg + 0.2, 'Mål på retur: 1 poäng', 'Målvakten startar nytt anfall.')]
finish(d, 'svb140072', 'futsal-distansskott-tva-mot-en-of-svb140072', ['Futsal: distansskott i 2 mot 1', 'Skott från egen halva ger 2'], '2 MV · 3 mot 3 · 20 × 12 m · Två halvor', fp, 'AVSLUT',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(ts, ts + 1.0, (84, 58), 'SKOTT'), lab(tg, tg + 1.2, (50, 20), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb140062 Futsal: spelbarhet med två bollar och joker ============
d = Drill(); BX = (14, 20, 86, 80)
team(d, 'a', B, [(20, 28), (50, 22), (80, 28), (80, 72), (50, 78), (20, 72)], [''] * 6)
d.p('j', 'J', JK, (50, 50)); d.p('f0', '', R, (36, 42)); d.p('f1', '', R, (64, 58))
b1 = d.newball(rec(d, 'a0', 0)); b2 = d.newball(rec(d, 'a5', 0))
t = d.pas(b1, 0.4, rec(d, 'a1', 1.2)); d.mv('f0', 0.6, 1.4, (42, 32))
d.mv('j', t - 0.6, t + 0.2, (54, 46)); t = d.pas(b1, t + 0.3, rec(d, 'j', t + 1.0)); tj1 = t
t = d.pas(b1, t + 0.3, rec(d, 'a2', t + 1.1))
u = d.pas(b2, 0.6, rec(d, 'a4', 1.4)); u = d.pas(b2, u + 0.3, rec(d, 'a3', u + 1.1)); d.mv('f1', u - 0.6, u + 0.4, (70, 64))
d.mv('j', u - 0.2, u + 0.6, (46, 52)); u = d.pas(b2, u + 0.6, rec(d, 'j', u + 1.5)); tj2 = u
u = d.pas(b2, u + 0.3, rec(d, 'a5', u + 1.1))
fp = [(0, 'Två bollar i omlopp', 'Försvararna täcker spelare utan boll.'),
      (tj1 - 0.6, 'Var tredje passning via jokern', 'Jokern rör sig hela tiden.'),
      (tj2 - 0.8, 'Sök lediga ytor', 'Ta emot med sulan bort från försvararen.'),
      (tj2 + 0.3, 'Kommunicera', 'Vem har nästa boll?')]
finish(d, 'svb140062', 'futsal-spelbarhet-tva-bollar-joker-of-svb140062', ['Futsal: spelbarhet', 'Två bollar och en joker'], '6 + joker mot 2 passiva · 15 × 12 m', fp, 'PASSNING',
       [('box', *BX)], [lab(tj1, tj1 + 0.9, (50, 62), 'VIA JOKERN'), lab(tj2, tj2 + 0.9, (50, 38), 'VIA JOKERN')])

# ============ svb140440 Futsal: spel mot fyra konmål ============
d = Drill(); BX = (14, 20, 86, 80)
team(d, 'b', B, [(50, 56), (80, 46), (22, 50)], [''] * 3); team(d, 'r', R, [(54, 44), (38, 62), (66, 50)], [''] * 3)
b = d.newball(rec(d, 'b0', 0))
d.mv('b0', 0.4, 1.4, (66, 58)); d.carry(b, 'b0', 0.4, 1.4); d.mv('r2', 0.6, 1.6, (60, 54))
d.mv('b0', 1.4, 2.4, (70, 74)); d.carry(b, 'b0', 1.4, 2.4); tg = 2.0                                                  # genom konmålet
d.mv('b2', 1.0, 2.6, (40, 74)); d.mv('r1', 1.4, 2.6, (40, 64)); t = d.pas(b, 2.5, rec(d, 'b2', 3.4)); tp = t            # passa direkt
d.mv('r2', 2.4, 3.6, (58, 66)); d.mv('b2', t, t + 1.0, (30, 60)); d.carry(b, 'b2', t, t + 1.0)
d.mv('b1', t - 0.4, t + 0.8, (74, 40)); t = d.pas(b, t + 1.1, rec(d, 'b1', t + 2.0), 0.9)
fp = [(0, 'Driv mot ett tomt konmål', 'Finta och ändra riktning.'),
      (tg - 0.3, 'Igenom: 1 poäng', 'Titta upp direkt.'),
      (tp - 0.5, 'Passa direkt efter: 2 poäng', 'Medspelaren gör sig spelbar.'),
      (tp + 0.6, 'Nytt konmål nästa gång', 'Samma mål två gånger räknas inte.')]
finish(d, 'svb140440', 'futsal-fyra-konmal-driv-passa-of-svb140440', ['Futsal: spel mot fyra konmål', 'Driv igenom och passa'], '3 mot 3 · 15 × 12 m · Fyra konmål', fp, 'SMÅLAGSSPEL',
       [('box', *BX), ('cone', 24, 34), ('cone', 32, 34), ('cone', 68, 32), ('cone', 76, 32), ('cone', 22, 66), ('cone', 30, 66), ('cone', 66, 66), ('cone', 74, 66)],
       [lab(tg, tg + 0.9, (84, 66), '+1'), lab(tp, tp + 1.2, (40, 84), '+2 POÄNG')])

# ============ svb140439 Futsal: pendelspel genom tre zoner ============
d = Drill()
d.p('w1', 'MV', JK, (50, 97)); d.p('w2', 'MV', JK, (50, 3))
team(d, 'x', B, [(34, 80), (38, 50), (34, 20)], [''] * 3); team(d, 'o', R, [(66, 80), (64, 50), (66, 20)], [''] * 3)
b = d.newball(rec(d, 'w1', 0)); cnt = []; t = 0.4
for pid, pos in [('x0', (38, 78)), ('x1', (42, 54)), ('x2', (40, 22)), ('w2', None), ('x2', (34, 18)), ('x1', (36, 46)), ('x0', (32, 82)), ('w1', None)]:
    if pos: d.mv(pid, t - 0.4, t + 0.5, pos)
    t = d.pas(b, t, rec(d, pid, t + 0.8)); cnt.append(t); t += 0.3
d.mv('o1', 1.0, 3.0, (60, 52)); d.mv('o0', 5.0, 7.0, (62, 78))
fp = [(0, 'Från MV till MV via zonerna', 'En spelare per lag i varje zon.'),
      (cnt[2] - 0.2, 'Möt bollen halvt rättvänd', 'Orientera dig åt alla håll.'),
      (cnt[3] + 0.1, 'Och tillbaka igen', 'Ta med bollen i rätt riktning.'),
      (cnt[-1] - 0.2, 'Helt varv: 1 poäng', 'Progression: en boll – lagen mot varandra.')]
finish(d, 'svb140439', 'futsal-pendelspel-tre-zoner-varv-of-svb140439', ['Futsal: pendelspel genom tre zoner', 'Fram och tillbaka'], '3 + 3 + 2 väggar · 20 × 12 m · Tre zoner', fp, 'PASSNING',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], counter(cnt, (90, 50), '') + [lab(cnt[-1], cnt[-1] + 1.2, (50, 88), '+1 POÄNG')])

if __name__ == "__main__": render(C, sys.argv)
