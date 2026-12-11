# Övningsfabrikens egna versioner, omgång 3. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE

# ============ svb96635 Uppbyggnad genom tre zoner med sidojoker ============
d = Drill(); BX = (14, 4, 86, 96)
d.p('m1', 'MV1', MVC, (50, 96)); d.p('m3', 'MV3', MVC, (50, 4)); d.p('m2', 'MV2', B, (50, 56)); d.p('t', 'T', T_COL, (90, 92))
d.p('j', 'J', JK, (88, 52))
d.p('x1', 'X', B, (30, 82)); d.p('x2', 'X', B, (70, 82)); d.p('x3', 'X', B, (34, 24)); d.p('x4', 'X', B, (66, 22))
d.p('o1', 'O', R, (40, 60)); d.p('o2', 'O', R, (60, 60)); d.p('o3', 'O', R, (42, 16)); d.p('o4', 'O', R, (58, 26))
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.3, rec(d, 'x2', 1.2))
d.mv('o1', 0.6, t + 0.6, (56, 74)); d.mv('o2', 0.6, t + 0.6, (66, 72))                       # press
d.mv('j', t - 0.4, t + 0.4, (88, 64)); t = d.pas(b, t + 0.2, rec(d, 'j', t + 0.9)); tj = t      # via sidojokern
d.mv('m2', t - 0.6, t + 0.3, (60, 50)); t = d.pas(b, t + 0.2, rec(d, 'm2', t + 0.9))
d.carry(b, 'm2', t, t + 0.2); t = drive(d, b, 'm2', t + 0.2, (54, 30), 12)                       # in i anfallszonen
d.mv('x3', t - 0.8, t + 0.2, (36, 16)); d.mv('o3', t - 0.4, t + 0.4, (46, 18)); t = d.pas(b, t + 0.1, rec(d, 'x3', t + 0.8))
d.mv('m3', t - 0.6, t, (46, 6)); tg = shoot(d, b, t + 0.2, (56, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Tränaren spelar in – O pressar', 'Mv1, X1 och X2 bygger upp ur försvarszonen.'),
      (tj - 0.8, 'Vänd spelet via sidojokern', 'Jokern spelar med laget som bygger upp.'),
      (tj + 0.8, 'Mv2 tar med sig bollen in', '3 mot 2 i anfallszonen mot Mv3.'),
      (tg - 0.5, 'Mål via jokern: 2 poäng', 'Bryter O spelar de till Mv3 och övningen vänder.')]
finish(d, 'svb96635', 'uppbyggnad-tre-zoner-sidojoker-of-svb96635', ['Uppbyggnad genom tre zoner', 'Med sidojoker'], '3 MV · 2 lag om 4 + 1 joker · 35 × 25 m · Två mål', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('line', [(14, 34), (86, 34)]), ('line', [(14, 68), (86, 68)])],
       [lab(1.6, 2.8, (66, 84), 'PRESS'), lab(tj, tj + 1.0, (80, 56), 'JOKER'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96685 Långa eller korta hörnet – tränaren ropar ============
d = Drill(); BX = (16, 6, 84, 94)
d.p('mv', 'MV', MVC, (50, 8)); d.p('t', 'T', T_COL, (50, 72)); d.p('x1', 'X1', B, (26, 50)); d.p('x2', 'X2', B, (74, 50)); d.p('w', 'MV', MVC, (84, 90))
b = d.newball(rec(d, 't', 0))
d.mv('x1', 0.9, 1.6, (34, 36)); t = d.pas(b, 0.5, rec(d, 'x1', 1.6)); d.mv('mv', 0.7, 1.6, (44, 9)); ta = t
tg = d.pas(b, t + 0.3, (60, 6), 0.6); d.mv('mv', tg - 0.5, tg, (58, 8)); t = catch(d, b, tg, 'mv', 0.7); hide(d, b, t)   # långa hörnet
d.mv('x1', t, t + 1.4, (26, 50))
b2 = d.newball((200, 200)); show(d, b2, t + 0.4, rec(d, 't', t + 0.4))
d.mv('x2', t + 1.3, t + 2.0, (66, 36)); t2 = d.pas(b2, t + 0.9, rec(d, 'x2', t + 2.0)); d.mv('mv', t + 1.1, t + 2.0, (59, 9)); tb = t2
tg2 = d.pas(b2, t2 + 0.3, (63, 6), 0.5); d.mv('mv', tg2 - 0.4, tg2, (62, 8)); t3 = catch(d, b2, tg2, 'mv', 0.7); hide(d, b2, t3)   # korta hörnet
fp = [(0, 'Tränaren passar – målvakten flyttar', 'Skytten löper mot bollen.'),
      (ta - 0.4, 'Tränaren ropar hörnet', '"Långa!" – målvakten måste läsa skytten.'),
      (tb - 0.6, 'Ny boll från andra sidan', 'Nu ropar tränaren "Korta!".'),
      (tg2 - 0.2, 'Kasta dig och fånga', 'Landa på sidan med kroppen bakom bollen.')]
finish(d, 'svb96685', 'langa-eller-korta-hornet-of-svb96685', ['Långa eller korta hörnet', 'Tränaren ropar'], 'Tre målvakter och tränare · 15 × 15 m · Ett mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('cone', 38, 3), ('cone', 62, 3)], [lab(ta - 0.3, ta + 0.8, (50, 60), 'LÅNGA!'), lab(tb - 0.3, tb + 0.8, (50, 60), 'KORTA!')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96609 Målvaktsmatch med skottzon och blockpoäng ============
d = Drill(); BX = (20, 8, 80, 92)
d.p('m1', 'MV1', MVC, (50, 90)); d.p('m2', 'MV2', MVC, (50, 10)); d.p('p1', '', B, (40, 72)); d.p('p2', '', R, (58, 26))
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'p1', 1.1)); d.carry(b, 'p1', t, t + 0.2); t = drive(d, b, 'p1', t + 0.2, (44, 46), 10)
d.mv('p2', t - 0.8, t, (52, 30)); tg = d.pas(b, t + 0.2, rec(d, 'm2', t + 0.8)); t = catch(d, b, tg, 'm2', 0.6)     # MV2 fångar: 2 p
d.mv('p2', t - 0.4, t + 0.4, (62, 26)); t = d.pas(b, t + 0.2, rec(d, 'p2', t + 0.9)); d.carry(b, 'p2', t, t + 0.2)
d.mv('p1', t - 0.6, t + 0.4, (46, 70)); t = drive(d, b, 'p2', t + 0.2, (56, 52), 10)
tb = block(d, b, t + 0.2, 'p1', (24, 80)); hide(d, b, tb + 0.2)                                              # medspelaren blockerar: 1 p
fp = [(0, 'Rulla ut till medspelaren', 'Avslut får bara tas från mittzonen.'),
      (tg - 0.4, 'Fångad boll: 2 poäng', 'Medspelaren täcker en del av målet.'),
      (tg + 0.8, 'Nu åt andra hållet', 'Rulla ut – driv in i mittzonen – avsluta.'),
      (tb - 0.4, 'Block av medspelaren: 1 poäng', 'Byt uppgift inom paret efter varje avslut.')]
finish(d, 'svb96609', 'malvaktsmatch-skottzon-blockpoang-of-svb96609', ['Målvaktsmatch', 'Skottzon och blockpoäng'], 'Fyra målvakter i två par · 12 × 12 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('zone', 20, 36, 80, 64, (230, 200, 80), 'SKOTTZON')], [lab(tg, tg + 1.0, (50, 20), '+2 POÄNG'), lab(tb - 0.2, tb + 0.9, (46, 82), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96606 Fånga och passa med två bollar ============
d = Drill(); BX = (10, 14, 90, 86)
P = {'a': (24, 30), 'b': (72, 26), 'c': (30, 72), 'd': (76, 70)}
for k, q in P.items(): d.p(k, 'MV', MVC, q)
CON = [(20, 50), (50, 22), (82, 48), (50, 80), (38, 48), (62, 52)]
b1 = d.newball(rec(d, 'a', 0)); b2 = d.newball(rec(d, 'd', 0)); cnt = []
t = d.pas(b1, 0.4, rec(d, 'b', 1.2)); cnt.append(t); d.mv('a', 1.2, 2.8, (52, 82)); d.mv('a', 2.8, 4.2, (34, 60))
u = d.pas(b2, 0.8, rec(d, 'c', 1.7)); cnt.append(u); d.mv('d', 1.6, 3.2, (48, 20)); d.mv('d', 3.2, 4.6, (66, 36))
t = catch(d, b1, t, 'b', 0.6); d.mv('c', u + 0.6, u + 1.2, (34, 70)); u = catch(d, b2, u, 'c', 0.6)
t = d.pas(b1, t, rec(d, 'a', 4.2)); cnt.append(t); d.mv('b', t - 1.6, t - 0.2, (84, 44)); d.mv('b', t - 0.2, t + 1.2, (70, 66))
u = d.pas(b2, u + 0.4, rec(d, 'd', 4.6)); cnt.append(u); d.mv('c', u - 1.2, u + 0.4, (16, 52))
t = catch(d, b1, t, 'a', 0.6); u = catch(d, b2, u, 'd', 0.6)
t = d.pas(b1, t + 0.2, rec(d, 'b', t + 1.2)); cnt.append(t); u = d.pas(b2, u + 0.2, rec(d, 'c', u + 1.2)); cnt.append(u)
fp = [(0, 'Två bollar i spel', 'Fånga, lägg ner bollen och passa vidare.'),
      (1.6, 'Runda en kon – inte den närmaste', 'Efter varje passning.'),
      (4.0, 'Variera höjden', 'Längs marken, låga bollar och höga bollar mot kroppen.'),
      (6.4, 'Titta upp – var är båda bollarna?', 'Bollar vid sidan: flytta i sidled och kom bakom.')]
finish(d, 'svb96606', 'fanga-och-passa-tva-bollar-of-svb96606', ['Fånga och passa', 'Med två bollar'], 'Fyra målvakter · 18 × 12 m · Sex koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX)] + [('cone', *c) for c in CON], counter(sorted(cnt), (50, 8), '') + [lab(2.0, 3.0, (60, 86), 'RUNDA KONEN')])

# ============ svb89745 4 mot 4 med kantjokrar och löpning in i anfallszonen ============
d = Drill(); BX = (14, 4, 86, 96)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('j1', 'J', JK, (10, 46)); d.p('j2', 'J', JK, (90, 56))
team(d, 'b', B, [(30, 62), (70, 62), (40, 44), (60, 40)], [''] * 4)
team(d, 'r', R, [(34, 40), (66, 44), (44, 58), (58, 60)], [''] * 4)
b = d.newball(rec(d, 'b0', 0))
d.mv('j1', 0.2, 1.0, (10, 54)); t = d.pas(b, 0.4, rec(d, 'j1', 1.1)); tj = t
d.mv('b2', t - 0.6, t + 0.3, (36, 50)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 0.9))
d.mv('b3', t - 0.4, t + 1.0, (58, 24)); d.mv('r1', t, t + 1.0, (62, 36)); t = d.pas(b, t + 0.2, rec(d, 'b3', t + 1.0)); ti = t   # löpning in i zonen
d.mv('m2', t - 0.6, t, (54, 8)); tg = shoot(d, b, t + 0.05, (42, -1)); hide(d, b, tg + 0.3)
fp = [(0, '4 mot 4 + två kantjokrar', 'Jokrarna spelar med laget som har bollen.'),
      (tj + 0.2, 'Hitta löparen', 'Ingen motspelare får följa med in i försvarszonen.'),
      (ti - 0.4, 'Avsluta på första tillslaget', 'Det ger 2 poäng.'),
      (tg + 0.3, 'Målvakten täcker ytan framför', 'Fånga bollen i steget.')]
finish(d, 'svb89745', '4-mot-4-kantjokrar-lopning-of-svb89745', ['4 mot 4 med kantjokrar', 'Löpning in i anfallszonen'], '2 MV · 2 lag om 4 + 2 jokrar · 30 × 25 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('line', [(14, 30), (86, 30)]), ('line', [(14, 70), (86, 70)])],
       [lab(tj, tj + 1.0, (20, 60), 'JOKER'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb89744 Målvaktsmatch med tre passningar och nedräkning ============
d = Drill(); BX = (16, 6, 84, 94)
d.p('m1', 'MV1', MVC, (50, 10)); d.p('m2', 'MV2', MVC, (50, 90)); d.p('a', 'MV3', B, (30, 70)); d.p('c', 'MV4', B, (70, 74))
b = d.newball(rec(d, 'a', 0)); cnt = []
t = d.pas(b, 0.4, rec(d, 'c', 1.2)); cnt.append(t)
d.mv('a', t - 0.6, t + 0.3, (36, 62)); t = d.pas(b, t + 0.2, rec(d, 'a', t + 1.0)); cnt.append(t)
d.mv('c', t - 0.6, t + 0.2, (66, 62)); t = d.pas(b, t + 0.2, rec(d, 'c', t + 0.9)); cnt.append(t)
d.mv('a', t - 0.4, t + 1.4, (44, 30)); t = d.pas(b, t + 0.2, rec(d, 'a', t + 1.4)); td = t        # djupledspass
d.mv('m1', t - 1.0, t + 0.5, (46, 20)); d.carry(b, 'a', t, t + 0.4); tb = block(d, b, t + 0.6, 'm1', (76, 18)); hide(d, b, tb + 0.2)
fp = [(0, 'Högst tre passningar på egen halva', 'Paret letar läge för djupledspassningen.'),
      (td - 1.2, 'Djupledspassning', 'Mottagaren har tre sekunder på sig.'),
      (td, 'Kliv ut och blockera', 'Kom nära, böj knäna, benen ihop.'),
      (tb + 0.4, 'Övningen vänder', 'Nu anfaller det andra paret.')]
finish(d, 'svb89744', 'malvaktsmatch-tre-passningar-of-svb89744', ['Målvaktsmatch', 'Tre passningar och nedräkning'], 'Fyra målvakter i två par · 20 × 20 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('line', [(16, 50), (84, 50)])],
       counter(cnt, (50, 56), '') + countdown(td, 3, (72, 34), 0.4) + [lab(tb - 0.2, tb + 0.9, (56, 30), 'BLOCK')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb89743 Blockera friläget med jagande försvarare ============
d = Drill(); BX = (16, 6, 84, 94)
d.p('mv', 'MV1', MVC, (50, 8)); d.p('t', 'T', T_COL, (64, 70)); d.p('x1', 'X1', B, (40, 74)); d.p('x2', 'X2', R, (40, 84)); d.p('w', 'MV2', MVC, (82, 92))
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.4, (48, 34), 1.0)
d.mv('x1', 0.5, t + 0.1, (47, 36)); d.mv('x2', 0.7, t + 0.4, (44, 42)); d.carry(b, 'x1', t + 0.1, t + 0.4)
d.mv('x1', t + 0.4, t + 1.0, (49, 24)); d.mv('x2', t + 0.4, t + 1.1, (46, 28)); d.carry(b, 'x1', t + 0.4, t + 1.0)
d.mv('mv', t - 0.4, t + 1.0, (49, 16)); tb = block(d, b, t + 1.1, 'mv', (72, 20)); hide(d, b, tb + 0.2)
r0 = tb + 0.4; d.mv('x1', r0, r0 + 1.6, (40, 84)); d.mv('x2', r0, r0 + 1.6, (82, 92)); d.mv('w', r0, r0 + 1.6, (50, 8)); d.mv('mv', r0, r0 + 1.6, (40, 74))
fp = [(0, 'Tränaren passar i djupled', 'X1 löper efter – X2 jagar tre meter bakom.'),
      (t, 'Snabbt avslut under press', 'Målvakten kliver fram när löparen tittar ner.'),
      (tb - 0.4, 'Blockera', 'Nära, låg, benen ihop, armarna längs kroppen.'),
      (r0, 'Rotera', 'Löpare blir jagare, jagare blir målvakt.')]
finish(d, 'svb89743', 'blockera-friläget-jagande-forsvarare-of-svb89743'.replace('ä', 'a'), ['Blockera friläget', 'Med jagande försvarare'], 'Fyra målvakter och tränare · 20 × 25 m · Ett mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('cone', 36, 74), ('cone', 36, 84)], [lab(t + 0.3, t + 1.2, (30, 30), 'JAGAR'), lab(tb - 0.2, tb + 0.9, (64, 14), 'BLOCK')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
