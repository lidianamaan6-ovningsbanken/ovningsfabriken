# Övningsfabrikens egna versioner, omgång 18. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)
BXQ = (14, 14, 86, 86)

# ============ svb140292 Futsal: possession 4 mot 4 + 2 jokrar ============
d = Drill()
team(d, 'x', B, [(26, 70), (44, 58), (30, 40), (52, 76)], [''] * 4); team(d, 'o', R, [(38, 66), (40, 46), (58, 64), (64, 44)], [''] * 4)
d.p('j1', 'J', JK, (80, 24)); d.p('j2', 'J', JK, (20, 20))
b = d.newball(rec(d, 'x0', 0)); cnt = []
d.mv('x1', 0.2, 1.0, (46, 62)); t = d.pas(b, 0.4, rec(d, 'x1', 1.1)); cnt.append(t); d.mv('o0', t - 0.5, t + 0.4, (40, 70))
d.mv('x3', t - 0.4, t + 0.4, (54, 80)); t = d.pas(b, t + 0.3, rec(d, 'x3', t + 1.0)); cnt.append(t); d.mv('o2', t - 0.5, t + 0.4, (56, 70))
d.mv('x2', t - 0.6, t + 0.4, (32, 54)); t = d.pas(b, t + 0.3, rec(d, 'x2', t + 1.2)); cnt.append(t); d.mv('o1', t - 0.5, t + 0.4, (40, 50))
d.mv('j1', t - 0.6, t + 0.6, (76, 22)); d.mv('o3', t, t + 1.0, (68, 34)); t = d.pas(b, t + 0.35, rec(d, 'j1', t + 1.6), 1.3); tl = t   # lång längs marken
fp = [(0, 'Blått + två jokrar håller bollen', 'Spelbredd, speldjup, olika avstånd.'),
      (cnt[0] - 0.2, 'Korta passningar drar pressen', 'Byt position – öppna yta.'),
      (cnt[2] + 0.1, 'Sedan lång förbi pressen', 'Helst längs marken.'),
      (tl - 0.2, 'Lång till joker efter tre korta: 1 poäng', 'Bollvinst: jokrarna byter lag.')]
finish(d, 'svb140292', 'futsal-possession-jokrar-lang-pass-of-svb140292', ['Futsal: possession 4 mot 4 + 2', 'Lång passning ger poäng'], '4 + 2 jokrar mot 4 · 20 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXQ)], counter(cnt, (92, 50), '') + [lab(tl, tl + 1.2, (70, 10), '+1 POÄNG')])

# ============ svb140323 Futsal: två lag mot ett ============
d = Drill()
team(d, 'x', B, [(22, 70), (66, 26), (78, 74)], [''] * 3); team(d, 'y', MVC, [(30, 26), (78, 48), (50, 80)], [''] * 3)
team(d, 'o', R, [(38, 52), (56, 44), (54, 64)], [''] * 3)
b = d.newball(rec(d, 'x0', 0)); cnt = []; t = 0.4
for pid, opid, opos in [('y2', 'o2', (48, 72)), ('x2', 'o1', (64, 58)), ('y1', 'o2', (62, 66)), ('x1', 'o0', (54, 40)), ('y0', 'o1', (46, 34)), ('x0', 'o0', (38, 52))]:
    d.mv(opid, t, t + 0.8, opos); t = d.pas(b, t, rec(d, pid, t + 0.9)); cnt.append(t); t += 0.35
fp = [(0, 'Blått och gult mot rött', 'Två lag håller bollen.'),
      (cnt[1] - 0.3, 'Bara passning mellan lagen räknas', 'Blått till gult – gult till blått.'),
      (cnt[3] - 0.3, 'Gör dig spelbar för andra laget', 'Sulmottagning till fri yta.'),
      (cnt[5] - 0.2, 'Sex i rad: 1 poäng', 'Byt jagande lag efter en tid.')]
finish(d, 'svb140323', 'futsal-tva-lag-mot-ett-mellan-lagen-of-svb140323', ['Futsal: två lag mot ett', 'Passning mellan lagen räknas'], '3 + 3 mot 3 · 20–30 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXQ)], counter(cnt, (92, 50), '') + [lab(cnt[5], cnt[5] + 1.2, (22, 86), '+1 POÄNG')])

# ============ svb122852 Spel 8 mot 8 – överläge på kanten ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(22, 80), (40, 84), (60, 84), (78, 80), (40, 64), (60, 64), (50, 42)], [''] * 7)
team(d, 'r', R, [(50, 72), (26, 52), (42, 54), (58, 54), (74, 52), (40, 24), (60, 24)], [''] * 7)
b = d.newball(rec(d, 'm1', 0))
d.mv('b1', 0.2, 1.0, (38, 88)); t = d.pas(b, 0.4, rec(d, 'b1', 1.2)); d.mv('r0', 0.8, 1.8, (44, 80))
d.mv('b0', t - 0.4, t + 0.6, (20, 74)); t = d.pas(b, t + 0.3, rec(d, 'b0', t + 1.2)); d.mv('r1', t - 0.6, t + 0.6, (24, 64))
d.mv('b4', t - 0.6, t + 0.4, (32, 60)); t = d.pas(b, t + 0.3, rec(d, 'b4', t + 0.9)); t2 = t                            # 2 mot 1 på kanten
d.mv('b0', t - 0.4, t + 1.2, (18, 42)); d.mv('r1', t, t + 1.0, (28, 56)); t = d.pas(b, t + 0.5, rec(d, 'b0', t + 1.4), 0.9)
d.mv('b0', t + 0.1, t + 1.0, (20, 30)); d.carry(b, 'b0', t + 0.1, t + 1.0); tz = t + 0.8; d.mv('r5', t, t + 1.0, (30, 28))
d.mv('b6', t, t + 1.4, (50, 22)); t = d.pas(b, t + 1.1, rec(d, 'b6', t + 2.0)); d.mv('m2', t, t + 0.4, (52, 6)); tg = shoot(d, b, t + 0.2, (58, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Uppbyggnad i 4-2-1', 'Målvakten ger speldjup bakåt.'),
      (t2 - 1.2, 'Skapa 2 mot 1 på kanten', 'Mittfältaren kommer ut.'),
      (tz - 0.6, 'In i sista tredjedelen: 1 poäng', 'Ta bollen framåt när det går.'),
      (tg - 0.2, 'Mål: 1 poäng', 'Försvar: kompakt 2-4-1, flytta över.')]
finish(d, 'svb122852', 'spel-8-mot-8-overlage-kant-of-svb122852', ['Spel 8 mot 8', 'Överläge på kanten ger poäng'], '7 + MV mot 7 + MV · 70 × 40 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 34), (84, 34)])], [lab(t2, t2 + 1.0, (10, 58), '2 MOT 1'), lab(tz, tz + 1.2, (10, 26), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb122831 Rondo 7 mot 4 – spelvändning ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('j', 'J', JK, (50, 50))
team(d, 'x', B, [(22, 70), (78, 70), (22, 30), (78, 30)], [''] * 4); team(d, 'o', R, [(40, 66), (60, 66), (40, 36), (60, 36)], [''] * 4)
b = d.newball(rec(d, 'm1', 0)); cnt = []
d.mv('x0', 0.2, 1.0, (20, 74)); t = d.pas(b, 0.4, rec(d, 'x0', 1.2)); cnt.append(t); d.mv('o0', t - 0.4, t + 0.6, (30, 68))
d.mv('j', t - 0.4, t + 0.4, (46, 54)); t = d.pas(b, t + 0.3, rec(d, 'j', t + 1.0)); cnt.append(t); d.mv('o2', t - 0.4, t + 0.6, (42, 44))
d.mv('x3', t - 0.6, t + 0.3, (76, 36)); t = d.pas(b, t + 0.2, rec(d, 'x3', t + 1.1)); cnt.append(t); tv = t; d.mv('o3', t - 0.4, t + 0.6, (66, 34))
t = d.pas(b, t + 0.3, rec(d, 'm2', t + 1.2)); cnt.append(t); tp = t
fp = [(0, '4 + joker + 2 MV mot 4', 'Från målvakt till målvakt.'),
      (cnt[0] - 0.2, 'Skapa överläge på kanten', 'Jokern spelar med bollhållarna.'),
      (tv - 0.4, 'Spelvändning till andra kanten', 'Ta bollen framåt när det går.'),
      (tp - 0.2, 'Till målvakten med vändning: 2 poäng', 'Utan vändning: 1 poäng.')]
finish(d, 'svb122831', 'rondo-7-mot-4-spelvandning-of-svb122831', ['Rondo 7 mot 4', 'Spelvändning ger dubbelt'], '4 + joker + 2 MV mot 4 · 25 × 15 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], counter(cnt, (92, 50), '') + [lab(tv, tv + 0.9, (88, 30), 'VÄND'), lab(tp, tp + 1.2, (50, 14), '+2 POÄNG')])

# ============ svb122846 Anfall mot försvar + joker ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('j', 'J', JK, (50, 60))
team(d, 'b', B, [(24, 80), (50, 82), (76, 80), (30, 54), (70, 52), (54, 34)], [''] * 6)
team(d, 'r', R, [(40, 68), (60, 66), (34, 42), (66, 40), (50, 26)], [''] * 5)
b = d.newball(rec(d, 'm1', 0))
d.mv('b0', 0.2, 1.0, (22, 76)); t = d.pas(b, 0.4, rec(d, 'b0', 1.2)); d.mv('r0', t - 0.4, t + 0.6, (30, 72))
d.mv('j', t - 0.6, t + 0.4, (42, 58)); t = d.pas(b, t + 0.3, rec(d, 'j', t + 1.1)); tj = t; d.mv('r2', t - 0.6, t + 0.4, (38, 50))
d.mv('b4', t - 0.4, t + 0.4, (72, 48)); t = d.pas(b, t + 0.3, rec(d, 'b4', t + 1.2)); d.mv('r3', t - 0.6, t + 0.4, (68, 42))
d.mv('b5', t - 0.4, t + 1.0, (60, 8)); t = d.pas(b, t + 0.4, rec(d, 'b5', t + 1.4), 1.0); tp = t; d.mv('r4', tp - 1.2, tp, (56, 20))   # djupledslöpning
fp = [(0, 'Start hos målvakten', '6 + joker mot 5.'),
      (tj - 0.8, 'Jokern skapar överläge', 'Ta bollen framåt när det går.'),
      (tp - 1.0, 'Djupledslöpning bakom mittlinjen', 'Mittlinjen är offsidelinje.'),
      (tp - 0.1, 'Mottagning bakom linjen: 2 poäng', 'Driva över: 1 poäng.')]
finish(d, 'svb122846', 'anfall-mot-forsvar-joker-djupled-of-svb122846', ['Anfall mot försvar + joker', 'Djupledspassning ger dubbelt'], 'MV + 6 + joker mot 5 · Planhalva', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 14), (84, 14)])], [lab(tj, tj + 0.9, (30, 62), 'JOKER'), lab(tp, tp + 1.2, (80, 8), '+2 POÄNG')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb122286 Spel med olika försvarsspel – hög bollvinst ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(26, 80), (74, 78), (40, 60), (64, 56), (50, 36)], [''] * 5)
team(d, 'r', R, [(32, 74), (70, 72), (44, 54), (58, 44), (50, 24)], [''] * 5)
b = d.newball(rec(d, 'm1', 0))
d.mv('b0', 0.2, 1.0, (22, 82)); t = d.pas(b, 0.4, rec(d, 'b0', 1.2)); d.mv('r0', t - 0.4, t + 0.5, (26, 78))              # närmaste pressar
d.mv('b2', t - 0.4, t + 0.4, (38, 64)); d.mv('r2', t - 0.4, t + 0.5, (40, 66)); tb = t + 0.9
t = d.pas(b, t + 0.3, rec(d, 'r2', tb), 0.6); d.carry(b, 'r2', t, t + 0.3); d.mv('r2', t + 0.1, t + 0.8, (44, 76)); d.carry(b, 'r2', t + 0.3, t + 0.8)
d.mv('m1', t + 0.3, t + 0.8, (46, 94)); tg = shoot(d, b, t + 0.8, (42, 101)); hide(d, b, tg + 0.3)
fp = [(0, 'Rött markerar på offensiv halva', 'Sidoställd och nära.'),
      (t - 1.4, 'Närmaste spelare pressar', 'Passningen blir förutsägbar.'),
      (t - 0.2, 'Bollvinst högt – direkt mot mål', 'Mål ger 2 poäng.'),
      (tg + 0.2, 'Egen halva: täck ytor', 'Sidoställd bakom den som pressar.')]
finish(d, 'svb122286', 'olika-forsvarsspel-hog-bollvinst-of-svb122286', ['Spel med olika försvarsspel', 'Hög bollvinst ger dubbelt'], '2 MV · 5 mot 5 · Dubbla straffområden', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tb - 0.2, tb + 0.8, (60, 70), 'BOLLVINST'), lab(tg, tg + 1.2, (70, 88), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb122278 Spel med understöd 2 mot 2 ============
d = Drill(); BX = (28, 8, 72, 92)
d.p('j', 'J', JK, (50, 97)); d.p('a0', '', B, (36, 70)); d.p('a1', '', B, (64, 66)); d.p('d0', '', R, (40, 46)); d.p('d1', '', R, (60, 40))
b = d.newball(rec(d, 'j', 0)); cnt = []
d.mv('a0', 0.2, 1.0, (34, 76)); t = d.pas(b, 0.4, rec(d, 'a0', 1.2)); cnt.append(t)
d.mv('d0', t - 0.6, t + 0.6, (36, 64)); d.mv('d1', t - 0.4, t + 0.8, (46, 56))                                           # pressa + täck
d.mv('a0', t + 0.1, t + 0.8, (38, 68)); d.carry(b, 'a0', t + 0.1, t + 0.8); tc = t + 0.8
t = d.pas(b, tc, rec(d, 'd1', tc + 0.6), 0.6); tb = t; d.carry(b, 'd1', t, t + 0.3); d.mv('a1', tc - 0.2, tc + 0.8, (60, 58))
d.mv('j', t, t + 0.6, (54, 97)); t = d.pas(b, t + 0.4, rec(d, 'j', t + 1.3)); tj = t
fp = [(0, 'Jokern startar – anfallarna ska över linjen', 'Jokern: högst tre tillslag.'),
      (cnt[0] - 0.2, 'Närmaste pressar – den andra täcker', 'Sidoställd bakom den som pressar.'),
      (tb - 0.3, 'Ingen passning mellan er', 'Bryt!'),
      (tj - 0.3, 'Passa jokern inom tre passningar: 2 poäng', 'Annars 1 poäng.')]
finish(d, 'svb122278', 'understod-2-mot-2-snabb-bollvinst-of-svb122278', ['Spel med understöd 2 mot 2', 'Snabb bollvinst ger dubbelt'], '2 mot 2 + joker · 20 × 40 m', fp, 'FÖRSVARSSPEL',
       [('box', *BX)], [lab(tb, tb + 0.9, (62, 52), 'BRYT'), lab(tj, tj + 1.2, (74, 86), '+2 POÄNG')])

if __name__ == "__main__": render(C, sys.argv)
