# Övningsfabrikens egna versioner, omgång 32. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

def kedja(d, b, t, steps, fly=0.75, hold=0.35):
    """Passningskedja: steps = [(pid, rörelsemål eller None)]. Returnerar ankomsttider."""
    arr = []
    for pid, mvp in steps:
        if mvp: d.mv(pid, t - 0.3, t + 0.5, mvp)
        t = d.pas(b, t, rec(d, pid, t + fly), fly); arr.append(t)
        d.carry(b, pid, t, t + hold); t += hold
    return arr

# ============ svb38980 Försvar i lagdelar + joker ============
d = Drill(); BX = (24, 10, 76, 90)
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5)); d.p('j', 'J', JK, (60, 52))
team(d, 'b', B, [(32, 76), (68, 70), (32, 30), (66, 26)], [''] * 4); team(d, 'r', R, [(44, 72), (58, 62), (42, 34), (58, 38)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (30, 72)), ('b1', (70, 66)), ('b0', (34, 64)), ('b2', (30, 40))])
d.mv('r0', 1.0, 2.6, (40, 68)); d.mv('j', 2.0, 3.2, (46, 50)); d.mv('r2', arr[2], arr[3] + 0.3, (36, 40))
t = arr[3] + 0.35; d.mv('j', t - 0.6, t + 0.4, (40, 36))
t = d.pas(bb, t, rec(d, 'j', t + 0.5), 0.5); tw = t                                                      # jokern bryter
d.carry(bb, 'j', tw, tw + 0.3); t = d.pas(bb, tw + 0.35, rec(d, 'm2', tw + 1.2), 0.85); t = catch(d, bb, t, 'm2', 0.5)
fp = [(0, 'Målvakten startar', 'Tre passningar i varje yta.'),
      (arr[1], 'Försvara i lagdelar', 'Håll din yta.'),
      (arr[3] - 0.5, 'Jokern dubblar där bollen är', 'Stäng passningen framåt.'),
      (tw, 'Bollvinst – spela till målvakten', 'Byt efter 1,5 minut.')]
finish(d, 'svb38980', 'forsvar-lagdelar-joker-of-svb38980', ['Försvar i lagdelar', 'Joker hos försvararna'], '4 mot 4 + J · 2 MV · 18 × 24 m', fp, 'FÖRSVARSSPEL',
       [('box', *BX), ('line', [(24, 50), (76, 50)])], counter(arr[:3], (86, 76), '') + [lab(tw, tw + 1.0, (22, 30), 'BRUTEN')])

# ============ svb40663 Pendelspel med instick ============
d = Drill(); BX = (26, 8, 74, 92)
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(36, 74), (60, 70), (46, 58)], [''] * 3); team(d, 'r', R, [(38, 30), (62, 26), (54, 42)], [''] * 3)
bb = d.newball(rec(d, 'm1', 0)); br = d.newball(rec(d, 'r1', 0))
arr = kedja(d, bb, 0.4, [('b0', (34, 70)), ('b1', (62, 64))])
t = arr[-1] + 0.35; d.mv('b2', t - 0.6, t + 0.9, (44, 30)); t = d.pas(bb, t, rec(d, 'b2', t + 0.9), 0.9); ti = t
t = d.pas(bb, ti + 0.05, rec(d, 'm2', ti + 0.9), 0.85); tm = t; t = catch(d, bb, tm, 'm2', 0.5)
d.mv('r2', 0.8, 2.2, (58, 46)); d.mv('r0', 1.2, 2.4, (40, 36))
arr2 = kedja(d, br, 0.8, [('r0', None), ('r2', (56, 48))]); d.carry(br, 'r2', arr2[-1] + 0.35, tm + 0.5)
fp = [(0, 'Två lag – var sin boll', 'Spela till andra målvakten.'),
      (arr[1] - 0.3, 'Löp när passaren är rättvänd', 'Vänta bakom pinnlinjen.'),
      (ti - 0.5, 'Instick framför löparen', 'Bakom pinnarna.'),
      (tm - 0.6, 'Ett tillslag till målvakten', 'Sedan vänder övningen.')]
finish(d, 'svb40663', 'pendelspel-instick-ett-tillslag-of-svb40663', ['Pendelspel med instick', 'Ett tillslag för mottagaren'], '2 lag + 2 MV · 50 × 24 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('line', [(26, 50), (74, 50)])] + [('cone', x, 38) for x in (32, 44, 56, 68)] + [('cone', x, 62) for x in (32, 44, 56, 68)],
       [lab(ti - 0.2, ti + 0.8, (22, 30), 'INSTICK'), lab(tm, tm + 0.8, (70, 10), '1 TILLSLAG')])

# ============ svb40666 Anfall mot backlinje ============
d = Drill()
d.p('m', 'MV', MVC, (50, 6)); d.p('t', 'T', T_COL, (50, 96))
team(d, 'r', R, [(32, 32), (46, 33), (60, 33), (72, 32)], [''] * 4)
team(d, 'b', B, [(26, 48), (42, 52), (58, 54), (76, 48), (50, 70)], [''] * 5)
bb = d.newball(rec(d, 'b4', 0))
arr = kedja(d, bb, 0.4, [('b1', (40, 48)), ('b3', (78, 42))])
t = arr[-1] + 0.35; d.mv('b2', t - 0.4, t + 0.9, (62, 18)); d.mv('r2', t + 0.1, t + 1.0, (60, 24))
t = d.pas(bb, t, rec(d, 'b2', t + 0.9), 0.9); ti = t
d.mv('m', ti - 0.2, ti + 0.4, (54, 8)); tg = shoot(d, bb, ti + 0.05, (44, -1)); hide(d, bb, tg + 0.3)
d.mv('r1', ti - 0.5, ti + 0.4, (50, 22))
fp = [(0, 'Anfall i överläge mot backlinjen', 'Försvararna skyddar ytan framför.'),
      (arr[1] - 0.3, 'Bredd – flytta backlinjen', 'Djupledslöpning.'),
      (ti - 0.5, 'Inspel bakom: nu får de falla', 'Rätt ögonblick.'),
      (tg - 0.2, 'Mål efter inspel bakom: 2 poäng', 'Bollvinst: passa till tränaren.')]
finish(d, 'svb40666', 'anfall-backlinje-inspel-bakom-of-svb40666', ['Anfall mot backlinje', 'Två poäng för inspel bakom'], 'MV · 5 mot 4 · planhalva', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 28), (84, 28)])], [lab(ti, ti + 0.8, (78, 14), 'BAKOM'), lab(tg, tg + 1.2, (24, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb40930 Matchspel – fem passningar ger dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 80), (50, 82), (70, 80), (24, 60), (44, 62), (62, 58), (78, 56), (50, 40)], [''] * 8)
team(d, 'r', R, [(34, 68), (52, 70), (68, 66), (30, 46), (48, 50), (66, 44), (40, 24), (60, 22)], [''] * 8)
bb = d.newball(rec(d, 'b1', 0))
arr = kedja(d, bb, 0.4, [('b0', (28, 76)), ('b3', (22, 54)), ('b4', (44, 56)), ('b6', (80, 46)), ('b7', (56, 30))], fly=0.7, hold=0.3)
t = arr[-1] + 0.3; d.mv('m2', t, t + 0.4, (46, 7)); tg = shoot(d, bb, t + 0.05, (56, -1)); hide(d, bb, tg + 0.3)
d.mv('r6', arr[3], arr[4] + 0.3, (50, 26)); d.mv('r4', arr[1], arr[2] + 0.3, (46, 52))
fp = [(0, 'Matchspel 9 mot 9', 'Vanliga regler.'),
      (arr[1], 'Gör planen stor', 'Räkna passningarna.'),
      (arr[3], 'Tålamod – vänta på läget', 'Fem i följd.'),
      (tg - 0.2, 'Mål efter fem passningar: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb40930', 'matchspel-fem-passningar-dubbelt-of-svb40930', ['Matchspel 9 mot 9', 'Fem passningar ger dubbelt'], '9 mot 9 · matchplan', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], counter(arr, (90, 50), '') + [lab(tg, tg + 1.2, (72, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb41004 Skydda bakom – joker i bakre ytan ============
d = Drill(); BX = (24, 10, 76, 90)
team(d, 'b', B, [(32, 80), (50, 84), (68, 80)], [''] * 3); team(d, 'r', R, [(36, 50), (50, 52), (64, 50)], [''] * 3)
d.p('fw', 'FW', B, (40, 20)); d.p('j', 'J', JK, (62, 20))
bb = d.newball(rec(d, 'b1', 0))
arr = kedja(d, bb, 0.4, [('b0', (30, 76)), ('b1', (52, 80))])
d.mv('r0', arr[0] - 0.3, arr[1] + 0.2, (36, 70)); d.mv('r2', arr[1], arr[1] + 0.8, (60, 52))
t = arr[-1] + 0.35; d.mv('b2', t - 0.6, t + 0.4, (70, 78)); t = d.pas(bb, t, rec(d, 'b2', t + 0.7), 0.7); d.carry(bb, 'b2', t, t + 0.4); t += 0.45
d.mv('j', t - 0.3, t + 0.6, (66, 24)); t = d.pas(bb, t, rec(d, 'j', t + 1.0), 1.0); tj = t
t = catch(d, bb, tj, 'j', 0.4); t = d.pas(bb, t, rec(d, 'fw', t + 0.7), 0.7); t = catch(d, bb, t, 'fw', 0.5)
d.mv('r0', tj - 0.4, tj + 0.6, (36, 50))
fp = [(0, 'Spela förbi mittytan', 'FW och joker bakom.'),
      (arr[0], 'En försvarare pressar', 'De andra stänger vägarna.'),
      (tj - 0.8, 'Hitta luckan', 'Flytta bollen snabbt.'),
      (tj, 'Förbi – till jokern', 'Minst två tillslag.')]
finish(d, 'svb41004', 'skydda-bakom-joker-bakre-yta-of-svb41004', ['Skydda bakom', 'Joker i bakre ytan'], '3 mot 3 + FW + J · 30 × 15 m', fp, 'FÖRSVARSSPEL',
       [('box', *BX), ('line', [(24, 36), (76, 36)]), ('line', [(24, 64), (76, 64)])], [lab(tj, tj + 1.0, (82, 24), 'FÖRBI')])

# ============ svb41006 Försvara i straffområdet – fri mittfältare ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(32, 78), (50, 80), (68, 78), (38, 30), (62, 32)], [''] * 5); team(d, 'r', R, [(34, 24), (50, 22), (66, 24), (40, 70), (60, 68)], [''] * 5)
d.p('bm', 'M', B, (46, 58)); d.p('rm', 'M', R, (56, 44))
bb = d.newball(rec(d, 'b1', 0))
arr = kedja(d, bb, 0.4, [('b0', (30, 74)), ('bm', (40, 54))])
t = arr[-1]; d.mv('bm', t + 0.05, t + 1.0, (44, 42)); d.carry(bb, 'bm', t + 0.05, t + 1.0); d.mv('rm', t, t + 1.0, (50, 46)); t += 1.0
d.mv('b4', t - 0.5, t + 0.4, (60, 24)); t = d.pas(bb, t + 0.05, rec(d, 'b4', t + 0.8), 0.75); tf = t
d.mv('r2', tf - 0.6, tf + 0.3, (64, 18)); d.mv('m2', tf, tf + 0.4, (54, 7)); tg = shoot(d, bb, tf + 0.35, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Lagdelar på var sin halva', 'Mittfältaren är fri.'),
      (arr[1] - 0.3, 'Mittfältaren kopplar ihop', 'Över mittlinjen.'),
      (tf - 0.5, 'Forwards: gör er spelbara', 'Backlinjen: markera.'),
      (tg - 0.2, 'Avslut', 'Tre minuter spel – en vila.')]
finish(d, 'svb41006', 'forsvara-straffomradet-fri-mf-of-svb41006', ['Försvara i straffområdet', 'En fri mittfältare'], 'Lag mot lag · 2 MV · planhalva', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(arr[1], arr[1] + 1.0, (22, 54), 'FRI MF')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb41011 Matchspel – kort utspel från målvakten ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(26, 62), (42, 64), (58, 62), (74, 60), (34, 46), (66, 44), (50, 38), (50, 54)], [''] * 8)
team(d, 'r', R, [(30, 56), (46, 58), (62, 56), (76, 52), (38, 40), (60, 40), (44, 48), (56, 48)], [''] * 8)
bb = d.newball(rec(d, 'm1', 0))
d.mv('b1', 0.3, 1.4, (38, 82)); t = d.pas(bb, 1.2, rec(d, 'b1', 1.9), 0.7); tu = t
d.mv('b0', 0.6, 1.8, (20, 74)); d.mv('b2', 0.6, 1.8, (64, 78)); d.mv('r1', 1.2, 2.2, (42, 72))
arr = kedja(d, bb, t + 0.35, [('b0', None), ('b4', (28, 56))])
d.mv('r0', arr[0] - 0.3, arr[1], (26, 62))
fp = [(0, 'Alla utespelare i mitten', 'Bollen hos målvakten.'),
      (0.6, 'Droppa i rätt ögonblick', 'Vinkel till målvakten.'),
      (tu - 0.3, 'Kort utspel', 'Spelbredd direkt.'),
      (arr[1] - 0.2, 'Spela ut ur pressen', 'Motståndarna pressar tillsammans.')]
finish(d, 'svb41011', 'matchspel-kort-utspel-mv-of-svb41011', ['Matchspel 9 mot 9', 'Kort utspel från målvakten'], '9 mot 9 · matchplan i tredjedelar', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], [lab(tu - 0.2, tu + 0.8, (22, 88), 'KORT')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
