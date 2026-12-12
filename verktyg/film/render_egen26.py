# Övningsfabrikens egna versioner, omgång 26. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb305 Spelbarhet 3 mot 1 – fem passningar ============
d = Drill(); BX = (26, 30, 74, 70)
d.p('a', '', B, (32, 64)); d.p('b', '', B, (68, 60)); d.p('c', '', B, (46, 36)); d.p('f', '', R, (50, 54))
bb = d.newball(rec(d, 'a', 0)); cnt = []; t = 0.4
for k, (pid, mvp, fm) in enumerate([('c', (36, 40), (44, 50)), ('b', (66, 46), None), ('a', (40, 64), (52, 50)), ('c', (62, 36), None), ('b', (68, 62), (58, 54))]):
    d.mv(pid, t - 0.3, t + 0.5, mvp)
    if fm: d.mv('f', t, t + 1.2, fm)
    t = d.pas(bb, t, rec(d, pid, t + 0.7), 0.7); cnt.append(t)
    d.carry(bb, pid, t, t + 0.35); t += 0.4
fp = [(0, '3 mot 1 i liten yta', '12 × 8 meter.'),
      (cnt[0] + 0.2, 'Spela i vinkel', 'Inte i linje med försvararen.'),
      (cnt[2] + 0.1, 'Rör dig efter passningen', 'Lagom spelavstånd.'),
      (cnt[4] - 0.2, 'Fem i rad: 1 poäng', 'Tappar du bollen – du försvarar.')]
finish(d, 'svb305', 'spelbarhet-3mot1-fem-i-vinkel-of-svb305', ['Spelbarhet 3 mot 1', 'Fem passningar i vinkel'], 'Fyra barn · 12 × 8 m', fp, 'PASSNING',
       [('box', *BX)], counter(cnt, (84, 30), '') + [lab(cnt[4], cnt[4] + 1.0, (50, 24), '+1 POÄNG')])

# ============ svb304 Spelbarhet 3 mot 3 + 2 – joker till joker ============
d = Drill(); BX = (20, 14, 80, 86)
d.p('jb', 'J', JK, (50, 91)); d.p('jt', 'J', JK, (50, 9))
team(d, 'b', B, [(34, 72), (66, 62), (42, 36)], [''] * 3); team(d, 'r', R, [(46, 64), (58, 46), (36, 28)], [''] * 3)
bb = d.newball(rec(d, 'jb', 0)); cnt = []; t = 0.4
for pid, mvp in [('b0', (30, 70)), ('b1', (68, 52)), ('b2', (44, 30)), ('jt', (46, 9))]:
    d.mv(pid, t - 0.3, t + 0.5, mvp); t = d.pas(bb, t, rec(d, pid, t + 0.8), 0.8); cnt.append(t)
    d.carry(bb, pid, t, t + 0.35); t += 0.4
d.mv('r0', 0.5, 1.6, (36, 62)); d.mv('r1', 1.4, 2.8, (64, 48)); d.mv('r2', 2.4, 3.6, (42, 26))
d.mv('b2', cnt[3] + 0.4, cnt[3] + 1.4, (40, 24)); t = d.pas(bb, cnt[3] + 0.4, rec(d, 'b2', cnt[3] + 1.2), 0.8); t = catch(d, bb, t, 'b2', 0.6)
fp = [(0, '3 mot 3 + jokrar på kortsidorna', 'Starta från ena jokern.'),
      (cnt[0] + 0.1, 'Gör dig spelbar', 'Lagom spelavstånd.'),
      (cnt[2] - 0.3, 'Vänd framåt när det går', 'Sök andra jokern.'),
      (cnt[3] - 0.1, 'Joker till joker: 1 poäng', 'Spela nu mot andra hållet.')]
finish(d, 'svb304', 'spelbarhet-3mot3-joker-till-joker-of-svb304', ['Spelbarhet 3 mot 3 + 2', 'Joker till joker'], '3 mot 3 + 2 J · 25 × 20 m', fp, 'PASSNING',
       [('box', *BX)], [lab(cnt[3], cnt[3] + 1.2, (72, 12), '+1 POÄNG')])

# ============ svb297 Spelbarhet – försvarare som får bryta ============
d = Drill(); BX = (22, 20, 78, 80)
team(d, 'b', B, [(28, 28), (46, 40), (72, 28), (56, 56), (30, 72), (70, 74)], [''] * 6); team(d, 'r', R, [(52, 44), (44, 66)], [''] * 2)
b1 = d.newball(rec(d, 'b0', 0)); b2 = d.newball(rec(d, 'b2', 0)); b3 = d.newball(rec(d, 'b4', 0))
d.mv('b1', 0.2, 0.9, (40, 36)); t = d.pas(b1, 0.4, rec(d, 'b1', 1.1), 0.7)
d.mv('b3', 0.6, 1.4, (64, 50)); t2 = d.pas(b2, 0.9, rec(d, 'b3', 1.6), 0.7)
d.mv('r1', 1.2, 2.1, (50, 72)); t3 = d.pas(b3, 1.5, rec(d, 'r1', 2.2), 0.7); tb = t3                     # bruten
d.mv('b0', t + 0.2, t + 1.0, (34, 46)); t = d.pas(b1, t + 0.3, rec(d, 'b0', t + 1.0), 0.7)
d.mv('b2', t2 + 0.2, t2 + 1.0, (74, 40)); t2 = d.pas(b2, t2 + 0.3, rec(d, 'b2', t2 + 1.0), 0.7)
t3 = catch(d, b3, t3, 'r1', 0.5); d.mv('b4', t3 - 0.5, t3 + 0.4, (36, 70)); t3 = d.pas(b3, t3, rec(d, 'b4', t3 + 0.6), 0.6)
d.mv('r1', t3, t3 + 1.0, (40, 76)); d.mv('b4', t3 + 0.1, t3 + 1.0, (46, 64)); d.carry(b3, 'b4', t3 + 0.1, t3 + 1.0)
d.carry(b1, 'b0', t, t3 + 1.0); d.carry(b2, 'b2', t2, t3 + 1.0)
fp = [(0, 'Sex anfallare – tre bollar', 'Två försvarare.'),
      (0.9, 'Gör dig fri från försvararen', 'Titta upp innan du tar emot.'),
      (tb - 0.4, 'Försvararen får bryta', 'Passa till den som är fri.'),
      (tb + 0.4, 'Bruten: byt uppgift', 'Passaren blir försvarare.')]
finish(d, 'svb297', 'spelbarhet-forsvarare-far-bryta-of-svb297', ['Spelbarhet och spelavstånd', 'Försvararna får bryta'], '6 anfallare · 2 försvarare · 20 × 15 m', fp, 'PASSNING',
       [('box', *BX)], [lab(tb, tb + 1.4, (60, 86), 'BRUTEN – BYT')])

# ============ svb296 Träffa bollen – skottlinje ============
d = Drill(); BX = (20, 14, 80, 86)
team(d, 'b', B, [(32, 82), (44, 82), (56, 82), (68, 82)], [''] * 4); team(d, 'r', R, [(32, 18), (44, 18), (56, 18), (68, 18)], [''] * 4)
od = d.newball((38, 64))
sb = [d.newball(rec(d, 'b%d' % k, 0)) for k in range(4)]; sr = [d.newball(rec(d, 'r%d' % k, 0)) for k in range(4)]
t = d.pas(sb[1], 0.5, (50, 50), 0.6); d.pas(od, 0.0, (50, 50), t); d.pas(sb[1], t, (40, 44), 0.5); hide(d, sb[1], t + 0.5)            # träff
t1 = d.pas(od, t, (51, 36), 1.4)
t = d.pas(sr[2], t1 - 0.55, (51, 36), 0.55); d.pas(sr[2], t, (60, 44), 0.5); hide(d, sr[2], t + 0.5)
t2 = d.pas(od, t, (49, 58), 1.4)
t = d.pas(sb[2], t2 - 0.55, (49, 58), 0.5); d.pas(sb[2], t, (58, 52), 0.5); hide(d, sb[2], t + 0.5); th = t
t3 = d.pas(od, t, (50, 12), 2.0); hide(d, od, t3 + 0.3)
d.mv('b1', 1.4, 3.2, (40, 70)); d.mv('r2', t1 + 0.6, t1 + 2.2, (60, 30))
fp = [(0, 'Träffa den avvikande bollen', 'Skjut bakom skottlinjen.'),
      (1.4, 'Hämta din boll – driv tillbaka', 'Snabbt till linjen.'),
      (th - 0.5, 'Sikta med insidan', 'Stödfoten bredvid bollen.'),
      (t3 - 0.4, 'Över mållinjen: 1 poäng', 'Två poäng: en boll till.')]
finish(d, 'svb296', 'traffa-bollen-skottlinje-of-svb296', ['Träffa bollen', 'Skottlinje och bollhämtning'], 'Två lag · alla med boll · 20 × 20 m', fp, 'PASSNING',
       [('box', *BX), ('line', [(20, 34), (80, 34)]), ('line', [(20, 66), (80, 66)])], [lab(t3 - 0.3, t3 + 1.0, (72, 22), '+1 POÄNG')])

# ============ svb295 Smålagsspel 4 mot 4 – markera ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(36, 70), (64, 66), (30, 44), (62, 38)], [''] * 4); team(d, 'r', R, [(38, 62), (62, 58), (34, 38), (58, 32)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b1', 0.2, 1.0, (66, 60)); d.mv('r1', 0.3, 1.1, (64, 54)); t = d.pas(bb, 0.4, rec(d, 'b1', 1.2), 0.8)
d.mv('b3', t - 0.3, t + 0.6, (62, 44)); d.mv('r3', t - 0.2, t + 0.6, (61, 40)); t = d.pas(bb, t + 0.3, rec(d, 'r3', t + 0.95), 0.65); tw = t   # bollvinst
d.mv('r2', tw, tw + 1.0, (44, 60)); d.mv('r3', tw + 0.05, tw + 0.9, (56, 56)); d.carry(bb, 'r3', tw + 0.05, tw + 0.9)
t = d.pas(bb, tw + 0.95, rec(d, 'r2', tw + 1.6), 0.65); d.mv('m1', t, t + 0.4, (46, 92)); tg = shoot(d, bb, t + 0.05, (55, 101)); hide(d, bb, tg + 0.3)
fp = [(0, 'Var sin motspelare', '4 mot 4 med målvakter.'),
      (tw - 0.7, 'Nära när han eller hon får bollen', 'Mellan motspelaren och målet.'),
      (tw, 'Bollvinst från din spelare: 1 poäng', 'Ställ om direkt.'),
      (tg - 0.2, 'Mål: 2 poäng', 'Snabbt mot mål.')]
finish(d, 'svb295', 'smalag-4mot4-markera-poang-of-svb295', ['Smålagsspel 4 mot 4', 'Markera och vinn poäng'], '2 MV · 4 mot 4 · 30 × 20 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF)], [lab(tw, tw + 1.0, (80, 32), '+1 POÄNG'), lab(tg, tg + 1.2, (72, 88), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb294 Smålagsspel 3 mot 3 + 2 – inspel från kortsidan ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('jt', 'J', JK, (74, 5)); d.p('jb', 'J', JK, (26, 95))
team(d, 'b', B, [(40, 66), (64, 50), (36, 38)], [''] * 3); team(d, 'r', R, [(46, 56), (58, 40), (44, 28)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b1', 0.2, 1.0, (68, 40)); t = d.pas(bb, 0.4, rec(d, 'b1', 1.2), 0.8)
d.carry(bb, 'b1', t, t + 0.3); t = d.pas(bb, t + 0.35, rec(d, 'jt', t + 1.15), 0.8); tj = t
d.mv('b2', tj - 0.8, tj + 0.6, (48, 18)); d.mv('r2', tj - 0.6, tj + 0.6, (44, 22)); t = d.pas(bb, tj + 0.05, rec(d, 'b2', tj + 0.7), 0.65)
d.mv('m2', t, t + 0.4, (52, 7)); tg = shoot(d, bb, t + 0.05, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, '3 mot 3 + jokrar vid kortsidorna', 'Jokern spelar med bollhållarna.'),
      (tj - 0.5, 'Passa till jokern', 'Ett tillslag.'),
      (tj + 0.1, 'Spring in mot mål', 'Mellan försvarare och mål.'),
      (tg - 0.2, 'Mål efter inspel: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb294', 'smalag-3mot3-inspel-kortsida-of-svb294', ['Smålagsspel 3 mot 3 + 2', 'Inspel från kortsidan'], '2 MV · 3 mot 3 + 2 J · 30 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)], [lab(tj, tj + 0.9, (82, 16), 'ETT TILLSLAG'), lab(tg, tg + 1.2, (26, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb293 Markera 2 + 1 mot 2 – uppgivaren går in ============
d = Drill()
d.p('m', 'MV', MVC, (50, 6)); d.p('A', 'A', B, (50, 90)); d.p('Bb', 'B', B, (34, 60)); d.p('Cc', 'C', B, (66, 58))
d.p('Dd', 'D', R, (36, 52)); d.p('E', 'E', R, (64, 50))
bb = d.newball(rec(d, 'A', 0))
d.mv('Bb', 0.2, 1.0, (32, 54)); d.mv('Dd', 0.3, 1.0, (34, 46)); t = d.pas(bb, 0.4, rec(d, 'Bb', 1.2), 0.8); tp = t
d.mv('A', t, t + 1.4, (50, 46)); d.carry(bb, 'Bb', t, t + 0.6); d.mv('E', t + 0.3, t + 1.2, (58, 46))
t = d.pas(bb, t + 0.7, rec(d, 'A', t + 1.5), 0.8); tf = t
d.mv('Cc', t - 0.6, t + 0.4, (66, 30)); d.mv('E', t - 0.2, t + 0.6, (54, 38)); t = d.pas(bb, t + 0.2, rec(d, 'Cc', t + 0.9), 0.7)
d.mv('m', t, t + 0.4, (56, 8)); tg = shoot(d, bb, t + 0.05, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'A passar – och går in', 'Det blir 3 mot 2.'),
      (tp + 0.2, 'Försvarare: vem tar den fria?', 'Prata med varandra.'),
      (tf - 0.6, 'A är fri – passa', 'Se både bollen och spelaren.'),
      (tg - 0.3, 'Mål – byt uppgifter', 'Bollvinst: passa till A.')]
finish(d, 'svb293', 'markera-2plus1-uppgivaren-in-of-svb293', ['Markera: 2 + 1 mot 2', 'Uppgivaren går in'], 'MV · 3 mot 2 · 25 × 20 m · ett mål', fp, 'FÖRSVARSSPEL',
       [('box', *BXF)], [lab(tp + 0.4, tp + 1.6, (80, 76), '3 MOT 2')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
