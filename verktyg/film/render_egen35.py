# Övningsfabrikens egna versioner, omgång 35. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

def kedja(d, b, t, steps, fly=0.75, hold=0.35):
    arr = []
    for pid, mvp in steps:
        if mvp: d.mv(pid, t - 0.3, t + 0.5, mvp)
        t = d.pas(b, t, rec(d, pid, t + fly), fly); arr.append(t)
        d.carry(b, pid, t, t + hold); t += hold
    return arr

def nedrakning(t0, t1, n, pos): return [lab(t0 + i, min(t0 + i + 1, t1 + 0.6), pos, str(n - i)) for i in range(int(t1 - t0) + 1)]
def straff(x0, x1, y0, y1): return [('line', [(x0, y0), (x0, y1)]), ('line', [(x0, y1), (x1, y1)]), ('line', [(x1, y0), (x1, y1)])]

# ============ svb69623 Spel 5 mot 5 – långskott ger dubbelt ============
d = Drill(); BX = (30, 4, 70, 96)
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(40, 80), (60, 78), (44, 56), (60, 36)], [''] * 4); team(d, 'r', R, [(44, 40), (58, 50), (40, 64), (62, 66)], [''] * 4)
bb = d.newball(rec(d, 'r1', 0))
d.mv('r2', 0.3, 1.1, (40, 66)); t = d.pas(bb, 0.5, rec(d, 'r2', 1.2), 0.7); d.carry(bb, 'r2', t, t + 0.4); t += 0.4
d.mv('m1', t + 0.1, t + 0.55, (45, 93)); ts = d.pas(bb, t, rec(d, 'm1', t + 0.55), 0.55); tc = catch(d, bb, ts, 'm1', 0.5)
d.mv('b1', tc - 0.6, tc + 0.3, (64, 76)); t = d.pas(bb, tc, rec(d, 'b1', tc + 0.6), 0.6); d.carry(bb, 'b1', t, t + 0.3); t += 0.3
d.mv('m1', tc + 0.2, tc + 1.0, (50, 94))
d.mv('b3', t - 0.4, t + 0.9, (56, 30)); t = d.pas(bb, t, rec(d, 'b3', t + 0.9), 0.9)
d.mv('b3', t, t + 0.4, (54, 26)); d.carry(bb, 'b3', t, t + 0.4); d.mv('r0', t - 0.6, t + 0.4, (48, 32))
d.mv('m2', t + 0.4, t + 0.8, (46, 6)); tg = shoot(d, bb, t + 0.45, (43, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Spel 5 mot 5', 'Skjut när du får läge.'),
      (ts - 0.4, 'Kasta dig och fånga', 'Starta snabbt efter räddning.'),
      (tc + 0.3, 'Snabb omställning', 'Spela framåt.'),
      (tg - 0.3, 'Mål utanför straffområdet: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb69623', 'spel-5-mot-5-langskott-dubbelt-of-svb69623', ['Spel 5 mot 5', 'Långskott ger dubbelt'], '5 mot 5 med MV · 30 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BX), ('line', [(30, 50), (70, 50)])] + straff(38, 62, 4, 18) + straff(38, 62, 96, 82), [lab(ts, ts + 0.9, (22, 88), 'FÅNGAD'), lab(tg, tg + 1.2, (22, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb70635 MV skott, försvarare, två anfallare ============
d = Drill()
d.p('m', 'MV', MVC, (50, 7)); d.p('t', 'T', T_COL, (50, 72)); d.p('a0', '', B, (34, 48)); d.p('a1', '', B, (68, 52)); d.p('f', '', R, (54, 32))
bb = d.newball(rec(d, 't', 0))
d.mv('a0', 0.4, 1.4, (41, 31)); d.mv('a1', 0.6, 1.8, (64, 27)); ta = d.pas(bb, 0.5, rec(d, 'a0', 1.4), 0.9)
d.mv('f', 0.9, 1.7, (46, 22)); d.carry(bb, 'a0', ta, ta + 0.3)
d.mv('f', ta + 0.5, ta + 1.2, (54, 19)); d.mv('m', ta + 0.4, ta + 1.1, (55, 7))
t = d.pas(bb, ta + 0.35, rec(d, 'a1', ta + 1.0), 0.65)
ts = d.pas(bb, t + 0.05, rec(d, 'm', t + 0.45), 0.4); catch(d, bb, ts, 'm', 0.6); hide(d, bb, ts + 0.65)
for pid, q in [('a0', (34, 48)), ('a1', (68, 52)), ('f', (54, 32)), ('m', (50, 7))]: d.mv(pid, ts + 0.6, ts + 1.9, q)
fp = [(0, 'Passning in i gyllene zonen', 'Två anfallare mot försvarare och MV.'),
      (ta - 0.3, 'Försvararen blockar en del', 'Målvakten täcker resten.'),
      (ta + 0.4, 'Passning till andra anfallaren', 'Prata – vem täcker vad?'),
      (ts - 0.1, 'Räddning!', 'Var stilla när skottet går.')]
finish(d, 'svb70635', 'mv-skott-forsvarare-tva-anfallare-of-svb70635', ['Målvaktsträning', 'Skott, försvarare och två anfallare'], 'MV + försvarare + 2 anfallare + tränare · 25 × 60 m', fp, 'MÅLVAKT',
       [('box', 24, 4, 76, 80), ('zone', 30, 16, 70, 36, (255, 255, 255), 'GYLLENE ZONEN')], [lab(ta, ta + 1.0, (72, 10), 'PRATA!'), lab(ts, ts + 1.0, (30, 10), 'RÄDDNING')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb70639 MV speldjup bakåt på tre sekunder ============
d = Drill()
d.p('m', 'MV', MVC, (50, 8)); d.p('t', 'T', T_COL, (50, 58)); d.p('r0', '', R, (36, 40)); d.p('r1', '', R, (64, 40))
b1 = d.newball(rec(d, 't', 0))
tm = d.pas(b1, 0.5, rec(d, 'm', 1.4), 0.9); d.mv('r1', 0.8, 2.0, (58, 15))
d.mv('m', tm, tm + 0.5, (47, 9)); d.carry(b1, 'm', tm, tm + 0.5)
tk = d.pas(b1, tm + 0.55, (8, 30), 1.1); hide(d, b1, tk + 0.5)
d.mv('m', tk, tk + 0.8, (50, 8))
b2 = d.newball(rec(d, 't', 0)); t2 = tk + 0.6
tm2 = d.pas(b2, t2, rec(d, 'm', t2 + 0.9), 0.9); d.mv('r0', t2 + 0.2, t2 + 1.4, (43, 16))
d.carry(b2, 'm', tm2, tm2 + 0.5)
tl = d.pas(b2, tm2 + 0.55, (30, 99), 1.6); hide(d, b2, tl + 0.4)
for pid, q in [('r0', (36, 40)), ('r1', (64, 40))]: d.mv(pid, tl - 0.6, tl + 0.8, q)
fp = [(0, 'Passning till målvakten', 'Två anfallare pressar.'),
      (tm, 'Spela bort från pressen', 'Till en fri kona – inom tre sekunder.'),
      (tm2 - 0.4, 'Nu pressar båda', 'Allt nära är stängt.'),
      (tm2 + 0.5, 'Långt i luften mot ett mindre mål', 'För sent: poäng till anfallarna.')]
finish(d, 'svb70639', 'mv-speldjup-bakat-tre-sek-of-svb70639', ['Målvaktsträning', 'Speldjup bakåt på tre sekunder'], 'MV + 2 anfallare + tränare · 60 × 60 m · tre mål', fp, 'MÅLVAKT',
       [('box', *BXF), ('cone', 8, 28), ('cone', 8, 32), ('cone', 92, 28), ('cone', 92, 32)],
       [lab(tm, tm + 0.6, (74, 12), '3'), lab(tm2, tm2 + 0.6, (74, 12), '3'), lab(tk, tk + 0.9, (14, 22), 'FRI KONA'), lab(tl, tl + 1.0, (30, 88), 'MÅL')])
C[-1]['goals'] = [(50, 0), (30, 100), (70, 100)]; C[-1]['keep_goals'] = True

# ============ svb38392 Possession mot en försvarare + 2 MV ============
d = Drill(); BX = (32, 10, 68, 90)
d.p('m1', 'MV', MVC, (50, 6)); d.p('m2', 'MV', MVC, (50, 94))
team(d, 'b', B, [(38, 30), (62, 34), (40, 52), (60, 56), (38, 74), (62, 72)], [''] * 6); d.p('r0', '', R, (50, 46))
bb = d.newball(rec(d, 'b4', 0))
arr = kedja(d, bb, 0.4, [('b2', (36, 54)), ('b3', (62, 52)), ('b1', (60, 28))])
d.mv('r0', arr[0] - 0.4, arr[0] + 0.5, (44, 52)); d.mv('r0', arr[1] - 0.3, arr[1] + 0.6, (56, 46))
d.mv('b0', arr[1] - 0.4, arr[1] + 0.6, (40, 24)); d.mv('b5', arr[0], arr[0] + 1.0, (60, 66))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm1', t + 0.6), 0.6); tc = catch(d, bb, tm, 'm1', 0.5)
d.mv('b0', tc - 0.3, tc + 0.6, (42, 20)); t = d.pas(bb, tc, rec(d, 'b0', tc + 0.6), 0.6); d.carry(bb, 'b0', t, t + 0.4)
fp = [(0, 'Håll bollen mot försvararen', 'Spelbar framåt och bakåt.'),
      (arr[0], 'Vinkla dig bort från försvararen', 'Speldjup – inte i samma linje.'),
      (arr[2] - 0.3, 'Tre passningar – sedan målvakten', 'Passning till MV: 1 poäng.'),
      (tm, '+1 poäng', 'Bryter försvararen: byt.')]
finish(d, 'svb38392', 'possession-spelbarhet-forsvarare-of-svb38392', ['Possessionsspel', 'Spelbarhet mot en försvarare'], '6 mot 1 + 2 MV · 25 × 15 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], counter(arr, (80, 50), '') + [lab(tm, tm + 1.0, (66, 6), '+1')])

# ============ svb38403 Mittredjedelen med joker – kontra i undertal ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(24, 42), (46, 38), (74, 40), (30, 60), (70, 60), (52, 62)], [''] * 6); d.p('j', 'J', JK, (60, 44))
team(d, 'r', R, [(36, 50), (56, 53), (34, 38), (60, 33), (80, 50), (46, 47)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
d.mv('b5', 0.3, 1.2, (50, 68)); t = d.pas(bb, 0.5, rec(d, 'b5', 1.3), 0.8); d.carry(bb, 'b5', t, t + 0.35); t += 0.35
d.mv('j', t - 0.3, t + 0.5, (62, 47)); t = d.pas(bb, t, rec(d, 'j', t + 0.7), 0.7); d.carry(bb, 'j', t, t + 0.35); t += 0.35
d.mv('r1', t - 0.8, t, (60, 54)); t = d.pas(bb, t, rec(d, 'b2', t + 0.65), 0.65); d.carry(bb, 'b2', t, t + 0.2)
tw = win(d, bb, 'r4', 'b2', t + 0.2, lead=0.8)
d.mv('r4', tw, tw + 0.4, (72, 48)); d.carry(bb, 'r4', tw, tw + 0.4); d.mv('b2', tw, tw + 0.6, (76, 36)); t = tw + 0.4
d.mv('r1', t - 0.6, t + 0.9, (58, 76)); d.mv('r0', t - 0.4, t + 1.2, (38, 74)); t = d.pas(bb, t, rec(d, 'r1', t + 0.9), 0.9)
d.mv('r1', t, t + 0.4, (56, 81)); d.carry(bb, 'r1', t, t + 0.4)
d.mv('m1', t, t + 0.4, (54, 94)); tg = shoot(d, bb, t + 0.45, (44, 101)); hide(d, bb, tg + 0.3)
fp = [(0, 'Start från målvakten', 'Jokern spelar med laget med boll.'),
      (tw - 0.8, 'Vinn bollen i undertal', 'Pressa tillsammans.'),
      (tw + 0.3, 'Kontra – spelbar framåt', 'Lämna mittredjedelen.'),
      (tg - 0.2, 'Mål på kontringen', 'Laget med boll: återerövra.')]
finish(d, 'svb38403', 'mittredjedel-joker-kontra-undertal-of-svb38403', ['Spel i mittredjedelen med joker', 'Kontra i undertal'], '6 + joker mot 6 · 2 MV · 55 × 35 m', fp, 'KONTRING',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], [lab(tw, tw + 0.9, (88, 58), 'VUNNEN')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb38406 7 mot 7 – kontring med högst tre passningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'r', R, [(30, 36), (50, 34), (70, 36), (36, 58), (60, 58), (48, 70)], [''] * 6)
team(d, 'b', B, [(30, 82), (50, 84), (70, 82), (32, 68), (64, 70), (52, 48)], [''] * 6)
bb = d.newball(rec(d, 'r4', 0))
d.mv('r3', 0.3, 1.0, (36, 60)); t = d.pas(bb, 0.5, rec(d, 'r3', 1.2), 0.7); d.carry(bb, 'r3', t, t + 0.35); t += 0.35
d.mv('b1', t - 0.3, t + 0.5, (46, 77)); tw = d.pas(bb, t, rec(d, 'b1', t + 0.6), 0.6); d.carry(bb, 'b1', tw, tw + 0.3); t = tw + 0.3
d.mv('b3', t - 0.5, t + 0.6, (28, 58)); p1 = d.pas(bb, t, rec(d, 'b3', t + 0.7), 0.7); d.carry(bb, 'b3', p1, p1 + 0.3); t = p1 + 0.3
d.mv('b5', t - 1.0, t + 0.9, (46, 28)); d.mv('r1', t - 0.4, t + 0.9, (48, 22)); p2 = d.pas(bb, t, rec(d, 'b5', t + 0.9), 0.9)
d.mv('b5', p2, p2 + 0.4, (52, 22)); d.carry(bb, 'b5', p2, p2 + 0.4)
d.mv('m2', p2 + 0.3, p2 + 0.7, (54, 6)); tg = shoot(d, bb, p2 + 0.45, (43, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Spel 7 mot 7', 'Vanliga regler.'),
      (tw - 0.3, 'Bollvinst', 'Första passningen framåt.'),
      (p1 + 0.2, 'Spring i djupled direkt', 'Högst tre passningar.'),
      (tg - 0.2, 'Mål inom tre passningar: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb38406', 'spel-7-mot-7-kontring-tre-passningar-of-svb38406', ['Spel 7 mot 7', 'Kontring med högst tre passningar'], 'Lag mot lag · 2 MV · 55 × 35 m', fp, 'KONTRING',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], counter([p1, p2], (88, 50), '') + [lab(tw, tw + 0.9, (36, 88), 'BRUTEN'), lab(tg, tg + 1.2, (24, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb38475 Trelagsspel – återerövra inom fem sekunder ============
d = Drill(); BX = (28, 16, 72, 84)
team(d, 'b', B, [(33, 22), (67, 40), (40, 79)], [''] * 3); team(d, 'w', JK, [(60, 21), (33, 58), (66, 77)], [''] * 3)
team(d, 'r', R, [(46, 40), (56, 58), (44, 62)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('w0', (62, 22)), ('b1', (67, 42))])
d.mv('r1', arr[1] - 0.2, arr[1] + 0.5, (63, 57)); t = arr[-1]
tw = d.pas(bb, t, rec(d, 'r1', t + 0.5), 0.5); d.carry(bb, 'r1', tw, tw + 0.35); t = tw + 0.35                     # bollvinst
d.mv('r2', t - 0.4, t + 0.4, (42, 68)); t = d.pas(bb, t, rec(d, 'r2', t + 0.7), 0.7); d.carry(bb, 'r2', t, t + 0.3); t += 0.3
d.mv('w2', tw, tw + 1.0, (58, 70)); d.mv('w1', tw + 0.2, tw + 1.3, (36, 62)); d.mv('b0', tw + 0.3, tw + 1.6, (40, 34))
d.mv('r0', t - 0.4, t + 0.4, (42, 44)); t = d.pas(bb, t, rec(d, 'r0', t + 0.7), 0.7); d.carry(bb, 'r0', t, t + 0.2)
tr = win(d, bb, 'b0', 'r0', t + 0.2, lead=0.7)
d.mv('b0', tr, tr + 0.4, (36, 34)); d.carry(bb, 'b0', tr, tr + 0.4); d.mv('r0', tr, tr + 0.6, (48, 44))
fp = [(0, 'Två lag håller bollen mot ett', 'Räkna passningarna.'),
      (tw - 0.2, 'Bollvinst för det undertaliga laget', 'Fem sekunder börjar.'),
      (tw + 0.6, 'Närmaste pressar', 'Stäng passningsvägarna.'),
      (tr - 0.1, 'Tillbaka inom fem sekunder: 1 poäng', 'Annars poäng till det undertaliga laget.')]
finish(d, 'svb38475', 'trelagsspel-ateroverra-fem-sek-of-svb38475', ['Trelagsspel', 'Återerövra inom fem sekunder'], '3 + 3 mot 3 · 14 × 12 m', fp, 'FÖRSVARSSPEL',
       [('box', *BX)], nedrakning(tw, tr, 5, (84, 50)) + [lab(tr, tr + 1.0, (24, 30), '+1')])

if __name__ == "__main__": render(C, sys.argv)
