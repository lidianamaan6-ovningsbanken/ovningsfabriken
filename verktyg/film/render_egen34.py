# Övningsfabrikens egna versioner, omgång 34. Varje film visar VÅRT upplägg (se data/omgjorda.json).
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

# ============ svb60647 Kontring från mittredjedelen ============
d = Drill()
d.p('m', 'MV', MVC, (50, 5))
team(d, 'r', R, [(34, 22), (50, 20), (66, 22), (36, 48), (54, 56), (68, 44)], [''] * 6)
team(d, 'b', B, [(26, 42), (46, 40), (62, 62), (76, 54), (40, 80), (62, 80), (42, 28), (62, 30)], [''] * 8)
bb = d.newball(rec(d, 'm', 0))
d.mv('r3', 0.3, 1.2, (34, 52)); t = d.pas(bb, 0.5, rec(d, 'r3', 1.4), 0.9); d.carry(bb, 'r3', t, t + 0.4); t += 0.4
d.mv('b0', t - 0.6, t + 0.4, (28, 48))
t = d.pas(bb, t, rec(d, 'r4', t + 0.7), 0.7); d.carry(bb, 'r4', t, t + 0.2)
tw = win(d, bb, 'b2', 'r4', t + 0.2, lead=0.8)
d.mv('b2', tw, tw + 0.45, (58, 50)); d.carry(bb, 'b2', tw, tw + 0.45); t = tw + 0.45
d.mv('b7', t - 0.5, t + 0.9, (60, 18)); t = d.pas(bb, t, rec(d, 'b7', t + 0.9), 0.9)
d.mv('r2', t - 1.0, t + 0.4, (64, 16))
d.mv('b7', t, t + 0.6, (58, 12)); d.carry(bb, 'b7', t, t + 0.6); t += 0.6
d.mv('b6', t - 1.2, t + 0.7, (42, 12)); t = d.pas(bb, t, rec(d, 'b6', t + 0.7), 0.6)
d.mv('m', t - 0.4, t + 0.3, (46, 6)); tg = shoot(d, bb, t + 0.05, (40, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Målvakten spelar ut till mittfältet', 'Lag 2 håller bollen i mitten.'),
      (tw - 0.7, 'Pressa tillsammans – vinn bollen', 'Lag 1 är fler.'),
      (tw + 0.3, 'Kontra! Första passningen framåt', 'Avslut inom åtta sekunder.'),
      (tg - 0.2, 'Mål inom tiden: 2 poäng', 'Lag 2 vinner bollen: spela upp i mitten.')]
finish(d, 'svb60647', 'kontring-mittredjedel-atta-sek-of-svb60647', ['Kontring från mittredjedelen', 'Avslut inom åtta sekunder'], 'Lag 1 mot lag 2 + MV · 65 × 65 m · tre tredjedelar', fp, 'KONTRING',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], nedrakning(tw, tg, 8, (88, 50)) + [lab(tg, tg + 1.2, (22, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb60651 Matchspel stor plan – snabb kontring ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'r', R, [(28, 34), (44, 32), (58, 32), (72, 34), (36, 56), (54, 58), (68, 60), (30, 70), (52, 76), (74, 70)], [''] * 10)
team(d, 'b', B, [(26, 84), (42, 86), (58, 86), (74, 84), (34, 66), (48, 68), (64, 70), (36, 48), (56, 46), (78, 46)], [''] * 10)
bb = d.newball(rec(d, 'r4', 0))
d.mv('r5', 0.2, 1.0, (54, 60)); t = d.pas(bb, 0.5, rec(d, 'r5', 1.1), 0.6); d.carry(bb, 'r5', t, t + 0.35); t += 0.35
d.mv('b5', t - 0.2, t + 0.5, (50, 72)); tw = d.pas(bb, t, rec(d, 'b5', t + 0.55), 0.55)                   # brytning på egen halva
d.carry(bb, 'b5', tw, tw + 0.3); t = tw + 0.3
d.mv('b7', t - 0.4, t + 0.8, (38, 40)); t = d.pas(bb, t, rec(d, 'b7', t + 0.9), 0.9); d.carry(bb, 'b7', t, t + 0.3); t += 0.3
d.mv('b9', t - 1.4, t + 1.0, (64, 20)); d.mv('r3', t - 0.8, t + 0.9, (68, 26)); t = d.pas(bb, t, rec(d, 'b9', t + 1.0), 0.95)
d.mv('m2', t - 0.3, t + 0.3, (54, 7)); tg = shoot(d, bb, t + 0.05, (42, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Matchspel på stor plan', 'Vanliga matchregler.'),
      (tw - 0.3, 'Bollvinst på egen planhalva', 'Första passningen framåt.'),
      (tw + 0.9, 'Spring i djupled direkt', 'Mål inom tio sekunder.'),
      (tg - 0.2, 'Snabb kontring: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb60651', 'matchspel-stor-plan-snabb-kontring-of-svb60651', ['Matchspel på stor plan', 'Snabb kontring ger dubbelt'], 'Lag mot lag · fullstor plan', fp, 'KONTRING',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], nedrakning(tw, tg, 10, (90, 50)) + [lab(tw, tw + 0.9, (36, 76), 'BRUTEN'), lab(tg, tg + 1.2, (24, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb69165 MV djupledspassning ============
d = Drill()
d.p('m', 'MV', MVC, (50, 7)); d.p('t', 'T', T_COL, (50, 64)); d.p('a0', '', B, (32, 46)); d.p('a1', '', B, (68, 46))
b1 = d.newball(rec(d, 't', 0))
d.mv('m', 0.5, 1.5, (40, 23)); d.mv('a0', 0.6, 1.7, (35, 31))
tc = d.pas(b1, 0.5, rec(d, 'm', 1.5), 1.0); tc2 = catch(d, b1, tc, 'm', 0.6); hide(d, b1, tc2 + 0.05)
d.mv('m', tc2, tc2 + 1.2, (50, 7))
b2 = d.newball(rec(d, 't', 0)); t2 = tc2 + 0.9
d.mv('a1', t2 - 0.2, t2 + 0.9, (62, 30)); d.mv('a0', t2 + 0.3, t2 + 1.6, (44, 22)); d.mv('m', t2 + 0.3, t2 + 1.1, (56, 11))
t = d.pas(b2, t2, rec(d, 'a1', t2 + 0.9), 0.9)
d.mv('a1', t, t + 0.35, (60, 25)); d.carry(b2, 'a1', t, t + 0.35)
tg = shoot(d, b2, t + 0.4, (40, -1)); hide(d, b2, tg + 0.3)
for pid, q in [('a1', (68, 46)), ('a0', (32, 46)), ('m', (50, 7))]: d.mv(pid, tg + 0.3, tg + 1.6, q)
fp = [(0, 'Passning in i djupled', 'Målvakten läser farten.'),
      (tc - 0.3, 'Kom ut och bryt', 'Bruten passning: poäng till målvakten.'),
      (t2 + 0.2, 'Hårdare passning – friläge', 'Den andra löper in för retur.'),
      (tg - 0.2, 'Mål: poäng till anfallarna', 'Först till fem.')]
finish(d, 'svb69165', 'mv-djupledspassning-forst-fem-of-svb69165', ['Målvaktsträning', 'Djupledspassning – först till fem'], 'MV + 2 anfallare + tränare · 35 × 24 m', fp, 'MÅLVAKT',
       [('box', 20, 4, 80, 70), ('line', [(20, 40), (80, 40)])], [lab(tc, tc + 1.0, (24, 18), '+1 MV'), lab(tg, tg + 1.2, (76, 14), '+1')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb69457 MV igångsättning med markering ============
d = Drill()
d.p('m', 'MV', MVC, (50, 7)); d.p('t', 'T', T_COL, (82, 28)); d.p('b0', '', B, (30, 50)); d.p('b1', '', B, (70, 50)); d.p('r0', '', R, (56, 66))
bb = d.newball(rec(d, 't', 0))
d.mv('m', 0.4, 1.3, (56, 10)); tc = d.pas(bb, 0.5, rec(d, 'm', 1.3), 0.8); catch(d, bb, tc, 'm', 1.5)
d.mv('b0', 0.8, 1.8, (30, 45)); d.mv('b1', 0.8, 1.8, (70, 45)); d.mv('r0', tc - 0.4, tc + 0.9, (66, 52))
d.mv('m', tc + 0.6, tc + 1.4, (50, 12))
d.mv('b0', tc + 1.1, tc + 2.3, (32, 40)); tt = d.pas(bb, tc + 1.5, rec(d, 'b0', tc + 2.3), 0.8)
d.carry(bb, 'b0', tt, tt + 0.5); hide(d, bb, tt + 0.55)
d.mv('m', tt, tt + 1.0, (50, 7)); d.mv('r0', tt + 0.2, tt + 1.4, (58, 62))
fp = [(0, 'Inlägg – målvakten fångar', 'Medspelarna gör sig spelbara.'),
      (tc + 0.1, 'En markerare går mot en av dem', 'Titta upp direkt.'),
      (tc + 1.0, 'Hitta den fria inom tre sekunder', 'Kasta eller rulla.'),
      (tt, 'Rätt val!', 'Byt uppgifter efter fyra.')]
finish(d, 'svb69457', 'mv-igangsattning-markering-of-svb69457', ['Målvaktsträning', 'Igångsättning med markering'], 'MV + 2 medspelare + markerare · planhalva', fp, 'MÅLVAKT',
       [('box', *BXF), ('line', [(30, 4), (30, 24)]), ('line', [(30, 24), (70, 24)]), ('line', [(70, 4), (70, 24)]),
        ('cone', 25, 46), ('cone', 35, 46), ('cone', 65, 46), ('cone', 75, 46)],
       [lab(tc, tc + 1.0, (50, 28), '3'), lab(tc + 1.0, tc + 1.6, (50, 28), '2'), lab(tt, tt + 1.0, (18, 36), 'FRI!')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb69462 MV avslut efter förflyttning + retur ============
d = Drill()
d.p('m', 'MV', MVC, (50, 7)); d.p('t', 'T', T_COL, (50, 44)); d.p('a0', '', B, (38, 28)); d.p('a1', '', B, (62, 28))
bb = d.newball(rec(d, 't', 0))
d.mv('a0', 0.3, 1.2, (35, 21)); d.mv('m', 0.6, 1.3, (45, 7)); ta = d.pas(bb, 0.5, rec(d, 'a0', 1.2), 0.7)
ts = d.pas(bb, ta + 0.05, rec(d, 'm', ta + 0.45), 0.4)                                                    # avslut på ett tillslag – räddning
d.mv('a1', ta, ta + 1.0, (60, 17)); tr = d.pas(bb, ts, rec(d, 'a1', ta + 1.0), ta + 1.0 - ts)            # retur
d.mv('m', ts + 0.1, tr + 0.2, (54, 8))
t3 = d.pas(bb, tr + 0.05, rec(d, 'm', tr + 0.45), 0.4); catch(d, bb, t3, 'm', 0.6); hide(d, bb, t3 + 0.65)
for pid, q in [('a0', (38, 28)), ('a1', (62, 28)), ('m', (50, 7))]: d.mv(pid, t3 + 0.6, t3 + 1.8, q)
fp = [(0, 'Passning snett framåt', 'Målvakten flyttar med bollen.'),
      (ta - 0.2, 'Avslut på ett tillslag', 'Var stilla när skottet går.'),
      (ts + 0.1, 'Den andra följer upp', 'Retur!'),
      (t3 - 0.1, 'Rädda returen också', 'Snabbt upp igen.')]
finish(d, 'svb69462', 'mv-forflyttning-retur-of-svb69462', ['Målvaktsträning', 'Avslut efter förflyttning och retur'], 'MV + 2 anfallare + tränare · 18 × 24 m', fp, 'MÅLVAKT',
       [('box', 24, 4, 76, 52)], [lab(ts, ts + 0.9, (30, 10), 'RÄDDNING'), lab(t3, t3 + 1.0, (72, 10), 'RETUR')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb69473 MV inlägg mot två anfallare ============
d = Drill()
d.p('m', 'MV', MVC, (50, 7))
team(d, 'b', B, [(44, 62), (80, 54), (44, 32), (58, 36)], ['', '', '', ''])
bb = d.newball(rec(d, 'b0', 0))
d.mv('b1', 0.3, 1.1, (80, 50)); t = d.pas(bb, 0.4, rec(d, 'b1', 1.2), 0.8)
d.mv('b1', t, t + 1.6, (82, 22)); d.carry(bb, 'b1', t, t + 1.6)
d.mv('b2', t + 0.4, t + 1.9, (44, 16)); d.mv('b3', t + 0.4, t + 1.9, (60, 18)); d.mv('m', t + 1.0, t + 1.6, (56, 7))
d.mv('m', t + 1.75, t + 2.45, (52, 11)); tc = d.pas(bb, t + 1.7, rec(d, 'm', t + 2.45), 0.75); catch(d, bb, tc, 'm', 0.6); hide(d, bb, tc + 0.65)
for pid, q in [('b1', (80, 54)), ('b2', (44, 32)), ('b3', (58, 36)), ('m', (50, 7))]: d.mv(pid, tc + 0.6, tc + 2.0, q)
fp = [(0, 'Passning ut till kanten', 'Kantspelaren driver.'),
      (t + 0.4, 'Två anfallare möter inlägget', 'Positionera efter inläggsläget.'),
      (tc - 0.6, 'Bestäm dig tidigt', 'Fånga, boxa eller stanna.'),
      (tc, 'Fånga högt!', 'Byt uppgifter efter fyra inlägg.')]
finish(d, 'svb69473', 'mv-inlagg-tva-anfallare-of-svb69473', ['Målvaktsträning', 'Inlägg mot två anfallare'], 'MV + 4 spelare · planhalva', fp, 'MÅLVAKT',
       [('box', *BXF), ('line', [(30, 4), (30, 24)]), ('line', [(30, 24), (70, 24)]), ('line', [(70, 4), (70, 24)])], [lab(tc, tc + 1.0, (30, 12), 'FÅNGA')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb69594 Spel 5 mot 5 – dribbling ger dubbelt ============
d = Drill(); BX = (30, 4, 70, 96)
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(38, 76), (62, 74), (40, 54), (60, 40)], [''] * 4); team(d, 'r', R, [(50, 66), (46, 44), (40, 24), (60, 24)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
d.mv('r0', 0.4, 1.4, (56, 70)); t = d.pas(bb, 0.5, rec(d, 'b1', 1.2), 0.7); d.carry(bb, 'b1', t, t + 0.35); t += 0.35
d.mv('b2', t - 0.4, t + 0.6, (40, 52)); t = d.pas(bb, t, rec(d, 'b2', t + 0.75), 0.75)
d.mv('b2', t, t + 0.6, (36, 47)); d.carry(bb, 'b2', t, t + 0.6); d.mv('r1', t + 0.15, t + 0.75, (40, 45))            # finta
d.mv('b2', t + 0.6, t + 1.5, (50, 36)); d.carry(bb, 'b2', t + 0.6, t + 1.5); tf = t + 1.2
d.mv('r1', t + 1.2, t + 2.2, (44, 32)); d.mv('r2', t + 0.8, t + 1.8, (44, 22))
d.mv('b2', t + 1.5, t + 2.0, (52, 28)); d.carry(bb, 'b2', t + 1.5, t + 2.0)
d.mv('m2', t + 1.6, t + 2.1, (48, 6)); tg = shoot(d, bb, t + 2.05, (57, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Spel 5 mot 5', 'Vanliga regler.'),
      (t - 0.3, 'Yta framför dig – utmana', 'Finta: ändra fart och riktning.'),
      (tf, 'Förbi motståndaren!', 'Avsluta.'),
      (tg - 0.2, 'Mål efter dribbling: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb69594', 'spel-5-mot-5-dribbling-dubbelt-of-svb69594', ['Spel 5 mot 5', 'Dribbling ger dubbelt'], '5 mot 5 med MV · 30 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BX), ('line', [(30, 50), (70, 50)])], [lab(tf, tf + 0.9, (22, 40), 'FÖRBI!'), lab(tg, tg + 1.2, (22, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
