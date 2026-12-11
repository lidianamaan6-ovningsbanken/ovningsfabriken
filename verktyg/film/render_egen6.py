# Övningsfabrikens egna versioner, omgång 6 (futsal). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
GUL = '#f2cf45'

# ============ svb35730 Futsal: 1 mot 1 till målzon med kontringsbonus ============
d = Drill(); BX = (20, 4, 80, 96)
d.p('b1', '1', B, (50, 90)); d.p('b2', '2', B, (40, 98)); d.p('b3', '3', B, (60, 98))
d.p('g2', '2', R, (50, 12)); d.p('g1', '1', R, (40, 2)); d.p('g3', '3', R, (60, 2))
b = d.newball(rec(d, 'b1', 0))
d.carry(b, 'b1', 0.3, 0.5); t = drive(d, b, 'b1', 0.5, (52, 40), 12); d.mv('g2', 0.5, t, (50, 34))
d.mv('b1', t, t + 0.6, (40, 32)); d.carry(b, 'b1', t, t + 0.3); t1 = t + 0.4
d.mv('g2', t1 - 0.4, t1 + 0.2, (42, 32)); tw = d.pas(b, t1, rec(d, 'g2', t1 + 0.3), 0.3)                   # gul vinner bollen
d.carry(b, 'g2', tw, tw + 0.2); t = drive(d, b, 'g2', tw + 0.2, (48, 84), 14); d.mv('b1', tw + 0.2, t, (46, 78))   # mot blås målzon inom 5 s
hide(d, b, t + 0.3)
d.mv('g2', t + 0.3, t + 2.4, (72, 2)); d.mv('b1', t + 0.3, t + 2.4, (28, 98)); d.mv('g1', t + 0.3, t + 1.4, (50, 12)); d.mv('b2', t + 0.3, t + 1.4, (50, 90))
fp = [(0, 'Driv mot målzonen', 'Blå ska in i guls målzon med bollen under kontroll.'),
      (tw - 0.4, 'Gul vinner bollen', 'Fem sekunder på sig att nå blås målzon.'),
      (t - 0.4, 'In i zonen: 2 poäng', 'Anfallaren ställer om direkt till försvar.'),
      (t + 0.6, 'Nästa duell', 'Ställ dig sist i ditt led.')]
finish(d, 'svb35730', 'futsal-1-mot-1-kontringsbonus-of-svb35730', ['Futsal: 1 mot 1 till målzon', 'Med kontringsbonus'], '6 spelare · 20 × 10 m · Två målzoner', fp, 'ÅTERERÖVRING',
       [('box', *BX), ('zone', 20, 4, 80, 18, (230, 200, 80), 'MÅLZON'), ('zone', 20, 82, 80, 96, (230, 200, 80), 'MÅLZON')],
       countdown(tw, 5, (72, 50), (t - tw) / 5) + [lab(t, t + 1.0, (50, 76), '+2 POÄNG')])

# ============ svb35728 Futsal: 5 mot 4 med återerövringspoäng ============
d = Drill(); BX = (14, 10, 86, 90)
team(d, 'g', R, [(22, 20), (78, 22), (24, 78), (76, 80), (50, 50)], [''] * 5)
team(d, 'b', B, [(40, 36), (60, 36), (40, 64), (60, 64)], [''] * 4)
b = d.newball(rec(d, 'g0', 0)); cnt = []
t = d.pas(b, 0.4, rec(d, 'g1', 1.4)); cnt.append(t)
d.mv('g4', t - 0.6, t + 0.3, (56, 46)); t = d.pas(b, t + 0.2, rec(d, 'g4', t + 0.9)); cnt.append(t)
t = d.pas(b, t + 0.2, rec(d, 'g3', t + 1.0)); cnt.append(t)
t1 = t + 0.3; d.mv('b3', t1 - 0.5, t1 + 0.3, (66, 72)); tw = d.pas(b, t1, rec(d, 'b3', t1 + 0.5), 0.45)   # blått vinner
d.mv('b2', tw - 0.2, tw + 0.6, (46, 70)); t = d.pas(b, tw + 0.2, rec(d, 'b2', tw + 0.8))
d.mv('g2', tw, t + 0.3, (44, 74)); d.mv('g3', tw, t + 0.3, (54, 76)); tr = d.pas(b, t + 0.3, rec(d, 'g2', t + 0.7), 0.4)   # gult återerövrar inom 5 s
d.mv('g0', tr - 0.6, tr + 0.4, (26, 50)); t = d.pas(b, tr + 0.3, rec(d, 'g0', tr + 1.1)); cnt2 = [t]
fp = [(0, '5 mot 4 – håll bollen', 'Fem passningar i rad ger 1 poäng.'),
      (tw - 0.3, 'Bollförlust', 'Fem sekunder på er att vinna tillbaka den.'),
      (tr - 0.2, 'Återerövring: 1 poäng', 'Närmaste pressar, de andra stänger.'),
      (tr + 1.0, 'Possessionspelet fortsätter', 'Gör planen stor igen.')]
finish(d, 'svb35728', 'futsal-5-mot-4-atererovring-of-svb35728', ['Futsal: 5 mot 4', 'Med återerövringspoäng'], '9 spelare · 20 × 20 m', fp, 'ÅTERERÖVRING',
       [('box', *BX)], counter(cnt, (50, 6), '') + countdown(tw, 5, (80, 50), (tr - tw) / 5 if tr - tw < 5 else 1.0) + [lab(tr, tr + 1.0, (40, 84), '+1 POÄNG')])
color_at(idx(d, 'g0'), lambda tt: GUL); color_at(idx(d, 'g1'), lambda tt: GUL); color_at(idx(d, 'g2'), lambda tt: GUL); color_at(idx(d, 'g3'), lambda tt: GUL); color_at(idx(d, 'g4'), lambda tt: GUL)

# ============ svb35726 Futsal: 4 mot 4 possession med hörnzoner ============
d = Drill(); BX = (14, 10, 86, 90)
team(d, 'b', B, [(28, 30), (72, 30), (30, 70), (70, 70)], [''] * 4)
team(d, 'g', R, [(44, 40), (58, 42), (44, 60), (58, 58)], [''] * 4)
b = d.newball(rec(d, 'b0', 0))
t = d.pas(b, 0.4, rec(d, 'b1', 1.4)); t = d.pas(b, t + 0.3, rec(d, 'b3', t + 1.2))
t1 = t + 0.3; d.mv('g3', t1 - 0.5, t1 + 0.3, (66, 64)); tw = d.pas(b, t1, rec(d, 'g3', t1 + 0.5), 0.45)     # gult vinner
d.mv('g1', tw - 0.2, tw + 0.6, (60, 48)); t = d.pas(b, tw + 0.2, rec(d, 'g1', tw + 0.8)); cnt = [t]
d.mv('b1', tw, t + 0.4, (64, 44)); d.mv('b3', tw, t + 0.4, (62, 56)); d.mv('b0', tw, t + 0.4, (40, 40))       # stäng hörnzonerna
tr = d.pas(b, t + 0.3, rec(d, 'b1', t + 0.7), 0.4)
fp = [(0, '4 mot 4 – blått håller bollen', 'Fyra hörnzoner i ytan.'),
      (tw - 0.3, 'Gult vinner bollen', 'Gult får poäng i hörnzon eller efter fyra passningar.'),
      (tw + 0.4, 'Pressa och stäng djupet', 'Stäng vägen mot hörnzonerna först.'),
      (tr - 0.1, 'Återerövring före fyra passningar: 1 poäng', 'Kort paus – lagen byter uppgift.')]
finish(d, 'svb35726', 'futsal-4-mot-4-hornzoner-of-svb35726', ['Futsal: 4 mot 4 possession', 'Med hörnzoner'], '8 spelare · 20 × 20 m · 4 hörnzoner', fp, 'ÅTERERÖVRING',
       [('box', *BX), ('zone', 14, 10, 26, 22, (230, 200, 80), ''), ('zone', 74, 10, 86, 22, (230, 200, 80), ''), ('zone', 14, 78, 26, 90, (230, 200, 80), ''), ('zone', 74, 78, 86, 90, (230, 200, 80), '')],
       counter(cnt, (50, 6), '') + [lab(tr, tr + 1.2, (70, 36), '+1 POÄNG')])
for k in range(4): color_at(idx(d, f'g{k}'), lambda tt: GUL)

# ============ svb35724 Futsal: 4 mot 3 med väggar och poäng till kortsidan ============
d = Drill(); BX = (20, 10, 80, 90)
team(d, 'g', R, [(28, 24), (72, 24), (30, 74), (70, 76)], [''] * 4); d.p('v1', 'V', GUL, (50, 4)); d.p('v2', 'V', GUL, (50, 96))
team(d, 'b', B, [(44, 40), (58, 48), (46, 62)], [''] * 3); d.p('bu', '', B, (88, 50))
b = d.newball(rec(d, 'g0', 0))
t = d.pas(b, 0.4, rec(d, 'g1', 1.4)); t = d.pas(b, t + 0.3, rec(d, 'g3', t + 1.3))
t1 = t + 0.3; d.mv('b1', t1 - 0.5, t1 + 0.3, (64, 70)); tw = d.pas(b, t1, rec(d, 'b1', t1 + 0.5), 0.45)     # blått vinner
t = d.pas(b, tw + 0.2, rec(d, 'bu', tw + 1.0)); d.carry(b, 'bu', t, t + 0.2); t = drive(d, b, 'bu', t + 0.2, (70, 50), 10)   # driver in: 4 mot 4
d.mv('g1', t - 1.0, t + 0.2, (68, 44)); tr = d.pas(b, t + 0.1, rec(d, 'g1', t + 0.4), 0.3)                  # gult återerövrar
d.mv('v1', tr - 0.4, tr + 0.4, (60, 4)); tp = d.pas(b, tr + 0.2, rec(d, 'v1', tr + 1.1)); d.mv('bu', tr + 0.2, tr + 1.8, (88, 50))
fp = [(0, '4 mot 3 – gult håller bollen', 'Två gula väggar på kortsidorna.'),
      (tw - 0.3, 'Blått vinner – in med spelaren utanför', 'Nu 4 mot 4.'),
      (tr - 0.3, 'Gult återerövrar snabbt', 'Titta upp efter väggen.'),
      (tp - 0.3, 'Till väggen: 1 poäng', 'Spelaren som kom in går tillbaka ut.')]
finish(d, 'svb35724', 'futsal-4-mot-3-vaggar-kortsida-of-svb35724', ['Futsal: 4 mot 3 med väggar', 'Poäng till kortsidan'], '10 spelare · 15 × 10 m · 2 väggar', fp, 'ÅTERERÖVRING',
       [('box', *BX)], [lab(tw + 0.6, tw + 1.6, (82, 40), 'IN!'), lab(tp, tp + 1.2, (50, 14), '+1 POÄNG')])
for k in range(4): color_at(idx(d, f'g{k}'), lambda tt: GUL)

# ============ svb35707 Futsal: 2 mot 1 som blir 2 mot 2 ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('o1', '', R, (50, 36)); d.p('o2', '', R, (84, 88)); d.p('m2', 'MV', MVC, (90, 6))
d.p('y1', '', GUL, (30, 70)); d.p('y2', '', GUL, (70, 70)); d.p('q1', '', GUL, (26, 92)); d.p('q2', '', GUL, (74, 92))
b = d.newball(rec(d, 'mv', 0))
t = d.pas(b, 0.4, rec(d, 'o1', 1.3)); tp = d.pas(b, t + 0.3, rec(d, 'y1', t + 1.4))
d.mv('o2', tp + 2.0 * 0.6, tp + 3.2, (60, 30))                                                             # startar två sekunder efter passningen
d.carry(b, 'y1', tp, tp + 0.2); t = drive(d, b, 'y1', tp + 0.2, (36, 40), 12); d.mv('y2', tp, t + 0.4, (64, 30)); d.mv('o1', tp, t, (42, 30))
t = d.pas(b, t + 0.1, rec(d, 'y2', t + 0.8)); d.mv('mv', t - 0.6, t, (56, 8)); tg = shoot(d, b, t + 0.1, (44, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'MV rullar – orange passar in', 'De två gula anfaller 2 mot 1 + MV.'),
      (tp + 0.4, 'Andra försvararen startar efter två sekunder', 'Avgör snabbt innan det blir 2 mot 2.'),
      (t - 0.6, 'Passa förbi försvararen', 'Målvakten täcker närmaste stolpen.'),
      (tg + 0.2, 'Ställ dig sist i ledet', 'Tre nya utespelare. Byt målvakt efter tre avslut.')]
finish(d, 'svb35707', 'futsal-2-mot-1-blir-2-mot-2-of-svb35707', ['Futsal: 2 mot 1', 'Som blir 2 mot 2'], '2 MV · 9 utespelare · 20 × 20 m · Ett mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX)], [lab(tp + 1.2, tp + 2.2, (80, 76), 'IN!'), lab(tg, tg + 1.2, (50, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb35703 Futsal: 3 mot 3 med kontringsport ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('mv', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 60), (70, 58), (50, 72)], [''] * 3); team(d, 'r', R, [(36, 30), (64, 32), (50, 20)], [''] * 3)
b = d.newball(rec(d, 'b2', 0))
t = d.pas(b, 0.4, rec(d, 'b0', 1.2)); d.mv('b1', t - 0.6, t + 0.4, (66, 42)); t = d.pas(b, t + 0.2, rec(d, 'b1', t + 1.0))
t1 = t + 0.3; d.mv('r1', t1 - 0.5, t1 + 0.3, (64, 38)); tw = d.pas(b, t1, rec(d, 'r1', t1 + 0.4), 0.4)      # röd vinner
d.carry(b, 'r1', tw, tw + 0.2); t = drive(d, b, 'r1', tw + 0.2, (72, 62), 12); d.mv('b1', tw, t, (70, 54)); d.mv('r0', tw, t + 0.6, (32, 56))
tp = d.pas(b, t + 0.1, (80, 72), 0.6); hide(d, b, tp + 0.3)                                                # genom konporten
fp = [(0, '3 mot 3 mot målet', 'Press, täckning och understöd.'),
      (tw - 0.3, 'Försvaret vinner bollen', 'Titta direkt efter konporten.'),
      (t - 0.6, 'Kontra genom porten', 'Driv eller passa igenom.'),
      (tp, 'Genom porten: 1 poäng', 'Därefter byts utespelarna.')]
finish(d, 'svb35703', 'futsal-3-mot-3-kontringsport-of-svb35703', ['Futsal: 3 mot 3', 'Med kontringsport'], '2 MV · 8 utespelare · 20 × 20 m · Ett mål · 2 portar', fp, 'FÖRSVAR',
       [('box', *BX), ('line', [(16, 70), (84, 70)]), ('cone', 22, 70), ('cone', 32, 70), ('cone', 68, 70), ('cone', 78, 70)],
       [lab(tw, tw + 1.0, (56, 30), 'BOLLVINST'), lab(tp, tp + 1.2, (72, 80), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb35687 Futsal: dubbel räddning – palma och flytta ============
d = Drill(); BX = (18, 6, 82, 94)
d.p('mv', 'MV1', MVC, (50, 14)); d.p('m2', 'MV2', MVC, (40, 64)); d.p('t', 'T', T_COL, (62, 64))
b = d.newball(rec(d, 'm2', 0)); b2 = d.newball(rec(d, 't', 0))
d.mv('mv', 0.9, 1.4, (40, 12)); tp = d.pas(b, 0.8, rec(d, 'mv', 1.4), 0.6); tb = d.pas(b, tp, (20, 4), 0.5); hide(d, b, tb + 0.1)   # palmar utåt
d.mv('mv', tb + 0.1, tb + 0.9, (60, 12)); tc = d.pas(b2, tb + 0.2, rec(d, 'mv', tb + 0.9), 0.7); te = catch(d, b2, tc, 'mv', 0.8); hide(d, b2, te)
fp = [(0, 'Palma utåt', 'Mv2 kastar mot ett förutbestämt hörn.'),
      (tb - 0.2, 'Direkt en andra boll', 'Tränaren kastar mot motsatt hörn.'),
      (tc - 0.4, 'Flytta i sidled och fånga', 'Utan korsade ben.'),
      (te + 0.3, 'Byt efter sex dubbla räddningar', 'Upp snabbt efter första räddningen.')]
finish(d, 'svb35687', 'futsal-dubbel-raddning-of-svb35687', ['Futsal: dubbel räddning', 'Palma och flytta'], 'Två målvakter och tränare · 7 × 7 m · Ett mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX)], [lab(tp, tp + 0.8, (30, 22), 'PALMA'), lab(tc, tc + 0.8, (66, 22), 'FÅNGA')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
