# Övningsfabrikens egna versioner, omgång 14 (futsal). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb164619 Futsal: felvänd pivot – vända eller lägga tillbaka ============
d = Drill(); BX = (30, 4, 70, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('pv', 'P', B, (50, 30)); d.p('f', '', R, (50, 24)); d.p('p', '', B, (50, 80)); d.p('q', '', B, (50, 88))
b = d.newball(rec(d, 'p', 0))
t = d.pas(b, 0.4, rec(d, 'pv', 1.4), 1.0); d.carry(b, 'pv', t, t + 0.4); tp = t                                   # sulan, halvt felvänd
d.mv('p', 0.6, t + 0.8, (42, 40))                                                                               # passaren löper på
t = d.pas(b, t + 0.4, rec(d, 'p', t + 0.9)); tl = t
d.mv('mv', t - 0.3, t + 0.2, (46, 7)); tg = shoot(d, b, t + 0.02, (58, -1)); hide(d, b, tg + 0.3)
d.mv('p', tg + 0.3, tg + 1.6, (50, 30)); d.mv('pv', tg + 0.3, tg + 1.8, (60, 88)); d.mv('q', tg + 0.4, tg + 1.4, (50, 80))
fp = [(0, 'Passa till pivoten – löp på', 'Försvararen börjar passiv.'),
      (tp - 0.2, 'Ta emot halvt felvänd', 'Sulan – täck bollen med kroppen.'),
      (tl - 0.4, 'Lägg tillbaka till löparen', 'Direktskott ger 2 poäng.'),
      (tg + 0.3, 'Byt uppgift', 'Vända och avsluta själv ger 1 poäng.')]
finish(d, 'svb164619', 'futsal-felvand-pivot-lagg-tillbaka-of-svb164619', ['Futsal: felvänd pivot', 'Vända eller lägga tillbaka'], '1 MV · pivot + försvarare + led · 20 × 10 m', fp, 'AVSLUT',
       [('box', *BX)], [lab(tp, tp + 0.8, (64, 30), 'PIVOT'), lab(tg, tg + 1.2, (50, 14), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164612 Futsal: 1 mot 1 centralt på tid ============
d = Drill(); BX = (30, 4, 70, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('a', '', B, (50, 92)); d.p('f', '', R, (66, 4)); d.p('qa', '', B, (56, 98)); d.p('qf', '', R, (72, 2))
b = d.newball(rec(d, 'mv', 0))
d.mv('a', 0.3, 1.6, (50, 62)); t = d.pas(b, 0.4, rec(d, 'a', 1.6), 1.2); d.mv('f', 0.5, 2.0, (52, 36)); t0 = t
d.mv('a', t, t + 0.7, (44, 46)); d.carry(b, 'a', t, t + 0.7); d.mv('f', t + 0.5, t + 1.1, (46, 38))                   # utmanar
d.mv('a', t + 0.7, t + 1.4, (58, 34)); d.carry(b, 'a', t + 0.7, t + 1.4); d.mv('f', t + 1.1, t + 1.8, (52, 36))       # riktningsförändring
d.mv('mv', t + 1.3, t + 1.8, (54, 7)); tg = shoot(d, b, t + 1.6, (42, -1)); hide(d, b, tg + 0.3)
d.mv('a', tg + 0.3, tg + 2.0, (72, 2)); d.mv('f', tg + 0.3, tg + 2.0, (56, 98))
fp = [(0, 'Utkast – försvararen startar', '1 mot 1 + MV centralt.'),
      (t0, 'Fem sekunder från mottagningen', 'Utmana direkt.'),
      (t0 + 0.8, 'Tempoväxling – riktningsförändring', 'Förbi försvararen.'),
      (tg - 0.2, 'Mål inom 5 s: 2 poäng', 'Senare ger 1 poäng.')]
finish(d, 'svb164612', 'futsal-1-mot-1-centralt-tid-of-svb164612', ['Futsal: 1 mot 1 centralt', 'På tid'], 'Två led + MV · 20 × 10 m · Ett mål', fp, 'AVSLUT',
       [('box', *BX)], countdown(t0, 5, (80, 50), (tg - t0) / 5) + [lab(tg, tg + 1.2, (50, 14), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164607 Futsal: 1 mot 1 mot två mål – passning från olika håll ============
d = Drill(); BX = (16, 10, 84, 90)
d.p('t', 'T', T_COL, (50, 6)); d.p('a', '', B, (18, 86)); d.p('f', '', R, (82, 14)); d.p('qa', '', B, (12, 92)); d.p('qf', '', R, (88, 8))
b = d.newball(rec(d, 't', 0))
d.mv('a', 0.3, 1.3, (46, 50)); t = d.pas(b, 0.5, rec(d, 'a', 1.4), 0.9); d.mv('f', 0.5, 2.0, (60, 40))                # passning snett bakifrån – ryggen mot mål
d.mv('a', t, t + 0.5, (40, 46)); d.carry(b, 'a', t, t + 0.5); tv = t                                                 # öppnar kroppen och vänder
d.mv('f', t + 0.3, t + 1.0, (40, 38)); d.mv('a', t + 0.5, t + 1.3, (24, 50)); d.carry(b, 'a', t + 0.5, t + 1.3)
tg = drive(d, b, 'a', t + 1.3, (12, 50), 12); hide(d, b, tg + 0.3)
d.mv('a', tg + 0.4, tg + 2.2, (82, 14)); d.mv('f', tg + 0.4, tg + 2.2, (18, 86))
fp = [(0, 'Tränaren byter position', 'Här kommer passningen snett bakifrån.'),
      (tv - 0.2, 'Öppna kroppen i mottagningen', 'Vänd upp med första tillslaget.'),
      (tv + 0.6, 'Ta fart – välj mål', 'Hörnmålet eller långsidesmålet.'),
      (tg - 0.2, 'Mål efter mottagning bakifrån: 2 poäng', 'Bryter försvararen: över kortsidan.')]
finish(d, 'svb164607', 'futsal-1-mot-1-passning-olika-hall-of-svb164607', ['Futsal: 1 mot 1 mot två mål', 'Passning från olika håll'], 'Två led + tränare · 15 × 10 m · Två mål', fp, 'AVSLUT',
       [('box', *BX), ('cone', 16, 43), ('cone', 16, 57)], [lab(tv, tv + 0.8, (56, 56), 'VÄND'), lab(tg, tg + 1.2, (30, 40), '+2 POÄNG')])
C[-1]['goals'] = [(30, 0)]; C[-1]['keep_goals'] = True

# ============ svb164605 Futsal: uppbyggnad i 4-0 mot hög press – rotationspoäng ============
d = Drill()
d.p('mv', 'MV', MVC, (50, 96))
team(d, 'b', B, [(26, 80), (74, 80), (26, 60), (74, 60)], [''] * 4); team(d, 'r', R, [(34, 72), (66, 72), (34, 54), (66, 54)], [''] * 4)
b = d.newball(rec(d, 'mv', 0))
t = d.pas(b, 0.4, rec(d, 'b0', 1.2)); tr = t                                                                      # diagonal rotation alla fyra
d.mv('b2', t - 0.2, t + 1.2, (70, 70)); d.mv('b3', t - 0.2, t + 1.2, (74, 48)); d.mv('b1', t, t + 1.2, (30, 56))
d.mv('r2', t + 0.2, t + 1.2, (60, 62)); d.mv('r3', t + 0.2, t + 1.4, (66, 46)); d.mv('r0', t, t + 0.8, (30, 76))
t = d.pas(b, t + 0.8, rec(d, 'b1', t + 1.6)); d.mv('r1', t - 0.6, t + 0.4, (40, 60))
d.mv('b1', t, t + 1.0, (32, 44)); d.carry(b, 'b1', t, t + 1.0); tm = t + 1.0                                            # över mittlinjen
fp = [(0, 'Igångsättning mot hög press', 'Fyra i 4-0 mot fyra.'),
      (tr - 0.2, 'Diagonal rotation – alla fyra', 'Fyll den yta som lämnas.'),
      (tm - 1.0, 'Hitta spelaren som blir fri', 'Ta emot med rätt fot.'),
      (tm - 0.2, 'Över mittlinjen efter rotation: 2 poäng', 'Annars 1 poäng.')]
finish(d, 'svb164605', 'futsal-uppbyggnad-4-0-rotation-of-svb164605', ['Futsal: uppbyggnad i 4-0', 'Mot hög press – rotationspoäng'], '1 MV · 4 mot 4 · 40 × 20 m · Ett mål', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tr, tr + 1.2, (50, 86), 'ROTATION'), lab(tm, tm + 1.2, (30, 36), '+2 POÄNG')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164604 Futsal: uppbyggnad i 3-1 från MV – avläggning på tid ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(50, 80), (24, 70), (76, 70), (30, 36)], ['', '', '', 'P']); team(d, 'r', R, [(50, 62), (34, 46), (66, 46), (50, 26)], [''] * 4)
b = d.newball(rec(d, 'm1', 0)); T0 = 0.4
d.mv('b3', 0.3, 1.0, (34, 46)); d.mv('b3', 1.0, 1.8, (28, 30)); tdr = 1.0                                           # pivoten: dummy run, möter och går
d.mv('b2', 0.4, 1.8, (70, 40)); t = d.pas(b, 1.0, rec(d, 'b3', 2.2), 1.2); d.mv('r1', 1.4, 2.4, (32, 36))          # utkast på pivoten
d.mv('b2', t - 0.4, t + 0.6, (60, 26)); t = d.pas(b, t + 0.3, rec(d, 'b2', t + 1.0)); ta = t                          # avläggning
d.mv('m2', t - 0.3, t + 0.2, (54, 6)); tg = shoot(d, b, t + 0.02, (44, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Utkast på pivoten', 'Pivoten gör dummy run, möter och går.'),
      (tdr + 0.8, 'Vingen löper på andra sidan', 'Tajma – inte för tidigt.'),
      (ta - 0.3, 'Pivoten lägger av', 'Avsluta direkt.'),
      (tg - 0.2, 'Avslut inom 6 s: 2 poäng', 'Vinner försvaret bollen kontrar de.')]
finish(d, 'svb164604', 'futsal-uppbyggnad-3-1-avlaggning-of-svb164604', ['Futsal: uppbyggnad i 3-1', 'Avläggning på tid'], '2 MV · 4 mot 4 · 40 × 20 m · Två mål', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], countdown(T0, 6, (88, 50), (tg - T0) / 6) + [lab(tdr, tdr + 0.8, (16, 40), 'DUMMY'), lab(tg, tg + 1.2, (50, 14), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164603 Futsal: förhindra uppbyggnad i 1-1-3 – bollvinst högt ger 2 ============
d = Drill()
d.p('mv', 'MV', MVC, (50, 96)); d.p('pv', 'P', B, (50, 26)); d.p('li', 'L', R, (50, 36))
team(d, 'b', B, [(50, 80), (24, 68), (76, 68)], [''] * 3); team(d, 'r', R, [(50, 70), (50, 58), (30, 52)], [''] * 3)   # 1-1-3: topp, mitt, bakre
b = d.newball(rec(d, 'mv', 0))
t = d.pas(b, 0.4, rec(d, 'b1', 1.3)); d.mv('r0', t - 0.6, t + 0.4, (32, 70)); d.mv('r1', t - 0.4, t + 0.4, (44, 66))   # en pressar, de andra täcker
d.mv('r2', t - 0.2, t + 0.6, (56, 56)); tw = d.pas(b, t + 0.5, rec(d, 'r1', t + 1.0), 0.5)                              # passningen inåt bryts
d.mv('r1', tw, tw + 0.8, (46, 82)); d.carry(b, 'r1', tw, tw + 0.8); d.mv('mv', tw + 0.4, tw + 0.9, (54, 94))
tg = shoot(d, b, tw + 0.8, (44, 101)); hide(d, b, tg + 0.3)
fp = [(0, 'Utrullning – försvaret i 1-1-3', 'Pivot och libero på andra halvan.'),
      (1.0, 'En pressar – de andra täcker', 'Bortre spelaren flyttar in.'),
      (tw - 0.3, 'Bollvinst på deras halva', 'Avsluta direkt.'),
      (tg - 0.2, 'Mål inom 5 s: 2 poäng', 'Över mittlinjen med kontroll ger anfallarna 1 poäng.')]
finish(d, 'svb164603', 'futsal-forhindra-1-1-3-of-svb164603', ['Futsal: förhindra uppbyggnad', '1-1-3 – bollvinst högt ger 2'], '1 MV · 3 + pivot mot 3 + libero · 30 × 20 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], countdown(tw, 5, (88, 70), (tg - tw) / 5) + [lab(tw, tw + 0.8, (60, 66), 'BOLLVINST'), lab(tg, tg + 1.2, (50, 86), '+2 POÄNG')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164602 Futsal: förhindra uppbyggnad i 1-1-1-2 – stäng pivoten ============
d = Drill()
d.p('mv', 'MV', MVC, (50, 96)); d.p('pv', 'P', B, (50, 26)); d.p('li', 'L', R, (50, 36))
team(d, 'b', B, [(50, 80), (24, 66), (76, 66)], [''] * 3); team(d, 'r', R, [(40, 58), (60, 58), (50, 70)], [''] * 3)
b = d.newball(rec(d, 'mv', 0))
t = d.pas(b, 0.4, rec(d, 'b2', 1.3)); d.mv('r1', t - 0.6, t + 0.4, (70, 62)); d.mv('r0', t - 0.4, t + 0.4, (56, 50))   # en pressar, en stänger pivoten
d.mv('r2', t - 0.2, t + 0.6, (56, 72)); t = d.pas(b, t + 0.4, rec(d, 'b0', t + 1.2)); d.mv('r2', t - 0.6, t + 0.2, (50, 74))
d.mv('b1', t - 0.6, t + 0.3, (26, 58)); d.mv('r0', t - 0.4, t + 0.4, (40, 50)); t = d.pas(b, t + 0.3, rec(d, 'b1', t + 1.1))
d.mv('r1', t - 0.6, t + 0.4, (30, 62)); d.mv('r0', t - 0.4, t + 0.4, (34, 46)); tw = d.pas(b, t + 0.4, rec(d, 'r0', t + 0.8), 0.4)   # passningen mot pivoten stängs
d.mv('r0', tw, tw + 0.8, (40, 76)); d.carry(b, 'r0', tw, tw + 0.8); d.mv('mv', tw + 0.4, tw + 0.9, (46, 94)); tg = shoot(d, b, tw + 0.8, (56, 101)); hide(d, b, tg + 0.3)
fp = [(0, 'Utrullning – försvaret i 1-1-1-2', 'Pivot och libero på andra halvan.'),
      (1.0, 'En pressar – en stänger pivoten', 'Passning till pivoten ger anfallarna 1 poäng.'),
      (tw - 0.3, 'Bollvinst: 1 poäng', 'Ställ om direkt.'),
      (tg - 0.2, 'Bollvinst som blir mål: 2 poäng', 'Liberon läser och kliver in.')]
finish(d, 'svb164602', 'futsal-forhindra-1-1-1-2-of-svb164602', ['Futsal: förhindra uppbyggnad', '1-1-1-2 – stäng pivoten'], '1 MV · 3 + pivot mot 3 + libero · 30 × 20 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tw, tw + 0.8, (22, 46), 'BOLLVINST'), lab(tg, tg + 1.2, (50, 86), '+2 POÄNG')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
