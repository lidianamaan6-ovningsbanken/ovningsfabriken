# Övningsfabrikens egna versioner, omgång 1. Varje film visar VÅRT upplägg (se data/omgjorda.json),
# inklusive ändringen mot förlagan (t.ex. jokrar, frizoner, portar). Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE

# ============ svb96636 Kantjokrar i 6 mot 6 ============
# 5 + MV mot 5 + MV, två jokrar på långsidorna spelar med bollhållande lag. Vinst på egen halva: spela via en kantjoker eller egen MV före avslut.
d = Drill(); d.p('t', 'T', T_COL, (97, 92))
d.p('m1', 'MV', B, (50, 4)); d.p('m2', 'MV', R, (50, 96)); d.p('j1', 'J', JK, (3, 38)); d.p('j2', 'J', JK, (97, 62))
team(d, 'b', B, [(22, 24), (78, 24), (34, 42), (66, 42), (50, 62)], [''] * 5)
team(d, 'r', R, [(26, 76), (74, 76), (36, 58), (64, 58), (50, 38)], [''] * 5)
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'b0', 1.1))
d.mv('j1', t - 0.6, t + 0.4, (3, 30)); t = d.pas(b, t + 0.2, rec(d, 'j1', t + 0.9))          # via kantjokern
d.mv('b2', t - 0.6, t + 0.4, (30, 44)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 0.9))
d.mv('b3', t - 0.6, t + 0.4, (66, 54)); t1 = t + 0.25
d.mv('r1', t1 - 0.4, t1 + 0.4, (60, 62)); tw = d.pas(b, t1, rec(d, 'r1', t1 + 0.6), 0.45)  # röd vinner bollen på egen halva
d.mv('j2', tw - 0.4, tw + 0.5, (97, 70)); t = d.pas(b, tw + 0.3, rec(d, 'j2', tw + 1.0))    # måste via kantjoker (eller egen MV)
d.mv('r4', t - 1.0, t + 0.4, (60, 30)); t = d.pas(b, t + 0.2, rec(d, 'r4', t + 1.0))
d.mv('r2', t - 1.0, t + 0.3, (44, 22)); t = d.pas(b, t + 0.2, rec(d, 'r2', t + 0.8))
tg = shoot(d, b, t + 0.2, (44, -1)); hide(d, b, tg + 0.3)
for k, q in enumerate([(30, 30), (64, 34), (40, 46), (58, 46), (50, 56)]): d.mv(f'b{k}', t1, tg, q)
d.mv('m1', tg - 0.6, tg, (47, 4))
fp = [(0, 'Kantjokrar i 6 mot 6', 'Två jokrar på långsidorna spelar alltid med laget som har bollen.'),
      (1.4, 'Använd bredden', 'Spela till kantjokern och vänd spelet.'),
      (tw - 0.2, 'Bollvinst på egen halva', 'Spela först via en kantjoker eller egen målvakt.'),
      (t - 0.4, 'Sedan fritt avslut', 'Bollvinst på motståndarnas halva: avsluta direkt.')]
finish(d, 'svb96636', 'kantjokrar-i-6-mot-6-of-svb96636', ['Kantjokrar i 6 mot 6', 'Speluppbyggnad'], '2 lag om 5 + MV · 2 kantjokrar · Plan 45 × 30 m · Två mål', fp, 'SPELUPPBYGGNAD',
       [('line', [(0, 50), (100, 50)]), ('box', 6, 0, 94, 100)], [lab(tw, tw + 1.4, (80, 70), 'VIA JOKERN'), lab(tg, tg + 1.4, (50, 10), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96620 Blockera skott efter dribbling genom port ============
# Skytten driver genom en konport och avslutar; målvakten kliver fram och blockerar. Två skyttar turas om från två portar.
d = Drill(); BX = (20, 14, 80, 90)
d.p('m1', 'MV1', MVC, (50, 20)); d.p('m2', 'MV2', MVC, (36, 80)); d.p('m3', 'MV3', MVC, (64, 80))
b = d.newball(rec(d, 'm2', 0))
d.carry(b, 'm2', 0.3, 0.5); t = drive(d, b, 'm2', 0.5, (42, 52), 12)                         # genom vänster port
d.mv('m1', 0.6, t, (46, 32)); tb = block(d, b, t + 0.2, 'm1', (70, 22)); hide(d, b, tb + 0.2)
d.mv('m1', tb + 0.3, tb + 1.2, (50, 20)); d.mv('m2', tb + 0.2, tb + 1.8, (36, 80))
b2 = d.newball((200, 200)); show(d, b2, tb + 1.0, rec(d, 'm3', tb + 1.0))
d.carry(b2, 'm3', tb + 1.2, tb + 1.4); t = drive(d, b2, 'm3', tb + 1.4, (58, 52), 12)        # genom höger port
d.mv('m1', tb + 1.5, t, (54, 32)); tb2 = block(d, b2, t + 0.2, 'm1', (30, 24)); hide(d, b2, tb2 + 0.2)
r0 = tb2 + 0.5; d.mv('m1', r0, r0 + 1.6, (36, 80)); d.mv('m2', r0, r0 + 1.6, (50, 20))       # rotation: skytt blir målvakt
fp = [(0, 'Driv genom porten och avsluta', 'Skytten måste passera konporten innan avslutet.'),
      (1.2, 'Kliv fram och blockera', 'Kom nära, låg tyngdpunkt, armarna nära kroppen.'),
      (tb + 0.8, 'Nu från andra porten', 'Målvakten måste snabbt flytta sig i sidled.'),
      (r0, 'Byt roller', 'Skytten blir målvakt, målvakten ställer sig i kön.')]
finish(d, 'svb96620', 'blockera-skott-efter-port-of-svb96620', ['Blockera skott', 'Efter dribbling genom port'], 'Tre målvakter · Yta 15 × 10 m · Ett konmål · 2 portar', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('cone', 42, 14), ('cone', 58, 14), ('cone', 38, 56), ('cone', 46, 56), ('cone', 54, 56), ('cone', 62, 56)],
       [lab(tb - 0.4, tb + 0.8, (66, 40), 'BLOCK'), lab(tb2 - 0.4, tb2 + 0.8, (34, 40), 'BLOCK')])

# ============ svb35765 Felvänd pivot med väggjoker ============
# Passning in till pivoten som har en passiv försvarare i ryggen. Pivoten får spela vägg med en joker innan avslut.
d = Drill(); d.p('mv', 'MV', MVC, (50, 4)); d.p('f', '', R, (50, 24)); d.p('j', 'J', JK, (78, 30))
d.p('p', 'P', B, (50, 32)); d.p('w1', '', B, (16, 56)); d.p('w2', '', B, (84, 56))
for k in range(3): d.p(f'l{k}', '', B, (50, 72 + 7 * k))
b = d.newball(rec(d, 'w1', 0))
t = d.pas(b, 0.4, rec(d, 'l0', 1.2))
d.mv('p', t - 0.6, t + 0.3, (50, 36)); t = d.pas(b, t + 0.3, rec(d, 'p', t + 1.0))
d.mv('f', t - 0.5, t + 0.1, (50, 30))
t = d.pas(b, t + 0.3, rec(d, 'j', t + 0.9))                                                  # vägg med jokern
d.mv('p', t - 0.7, t + 0.3, (62, 22)); d.mv('f', t - 0.5, t + 0.4, (56, 26)); t = d.pas(b, t + 0.2, rec(d, 'p', t + 0.8))
tg = shoot(d, b, t + 0.1, (56, -1)); hide(d, b, tg + 0.3)
d.mv('p', tg + 0.2, tg + 2.0, (50, 94)); d.mv('l0', tg - 0.6, tg + 0.6, (50, 32)); d.mv('f', tg, tg + 0.8, (50, 24))
for k in (1, 2): d.mv(f'l{k}', tg + 0.4, tg + 1.4, (50, 72 + 7 * (k - 1)))
b2 = d.newball(rec(d, 'w2', 0)); t = d.pas(b2, tg + 1.6, rec(d, 'l1', tg + 2.3))
d.mv('l0', t - 0.6, t + 0.3, (50, 36)); t = d.pas(b2, t + 0.3, rec(d, 'l0', t + 1.0)); d.mv('f', t - 0.5, t + 0.1, (50, 30))
d.carry(b2, 'l0', t, t + 0.4); t = drive(d, b2, 'l0', t + 0.4, (40, 26), 10); d.mv('f', t - 0.8, t, (52, 28))
tg2 = shoot(d, b2, t + 0.1, (44, -1)); hide(d, b2, tg2 + 0.3)
fp = [(0, 'Passning in till pivoten', 'Pivoten tar emot halvt felvänd med en försvarare i ryggen.'),
      (1.6, 'Vägg med jokern', 'Jokern spelar alltid direkt tillbaka – pivoten löper runt.'),
      (tg - 0.6, 'Avsluta direkt', 'Pivoten ställer sig sist i ledet efter avslutet.'),
      (tg + 1.4, 'Eller vänd själv och avsluta', 'Välj det som är öppet: vägg eller vändning.')]
finish(d, 'svb35765', 'felvand-pivot-med-vaggjoker-of-svb35765', ['Felvänd pivot', 'Med väggjoker · U11–U15'], '2 MV, 8 utespelare + 1 joker · Yta 20 × 10 m · 1 mål', fp, 'AVSLUT',
       [('box', 8, 0, 92, 100)], [lab(t - 0.9, t, (76, 22), 'VÄGG'), lab(tg, tg + 1.2, (50, 12), 'MÅL'), lab(tg2, tg2 + 1.2, (50, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164776 Par-jage med frizoner ============
# Jägarna håller varandra i händerna. Två frizoner där man får vila högst 3 sekunder. Tagen blir jägare; fyra jägare delar sig.
d = Drill(); BX = (14, 14, 86, 86)
d.p('j0', '', R, (46, 50)); d.p('j1', '', R, (52, 50))
team(d, 'k', B, [(24, 24), (76, 26), (26, 74), (74, 76), (50, 22), (50, 80), (22, 50), (80, 52)], [''] * 8)
for k in range(8):
    if k not in (2, 3, 4): wander(d, f'k{k}', 0, 17.9, BX, 300 + k, 1.3)
d.mv('k4', 0.2, 1.4, (30, 30)); d.mv('k4', 1.4, 4.4, (30, 30)); d.mv('k4', 4.4, 5.6, (50, 22))   # vilar i frizonen max 3 s
d.mv('j0', 0.3, 2.4, (30, 66)); d.mv('j1', 0.3, 2.4, (36, 66)); d.mv('k2', 0, 2.4, (26, 72)); T1 = 2.4
d.mv('k2', T1, T1 + 0.4, (24, 66))
d.mv('j0', T1 + 0.4, T1 + 2.6, (64, 72)); d.mv('j1', T1 + 0.4, T1 + 2.6, (70, 72)); d.mv('k2', T1 + 0.4, T1 + 2.6, (58, 72))
d.mv('k3', T1, T1 + 2.6, (76, 74)); T2 = T1 + 2.6; d.mv('k3', T2, T2 + 0.4, (76, 72))
d.mv('j0', T2 + 0.6, T2 + 2.6, (40, 34)); d.mv('k2', T2 + 0.6, T2 + 2.6, (46, 34))
d.mv('j1', T2 + 0.6, T2 + 2.6, (76, 40)); d.mv('k3', T2 + 0.6, T2 + 2.6, (80, 44))
for k in (2, 3): wander(d, f'k{k}', T2 + 2.6, 17.9, BX, 500 + k, 1.0)
wander(d, 'k4', 5.6, 17.9, BX, 404, 1.3)
fp = [(0, 'Två jägare håller varandra i händerna', 'Alla andra rör sig fritt i ytan.'),
      (0.8, 'Frizon: vila högst 3 sekunder', 'Två ringar på planen – där kan man inte bli tagen.'),
      (T1 - 0.2, 'Tagen? Håll i handen och jaga med', 'Spring utanför ytan räknas som tagen.'),
      (T2 - 0.2, 'Fyra jägare – dela er i två par', 'Den som är ensam kvar vinner.')]
finish(d, 'svb164776', 'par-jage-med-frizoner-of-svb164776', ['Par-jage', 'Med frizoner · U16+'], 'Alla spelare · Yta 20 × 20 m · 2 frizoner', fp, 'LEK',
       [('box', *BX), ('circle', 30, 30, 6), ('circle', 70, 66, 6)],
       countup(1.4, 3, (30, 20), 1.0) + [lab(T1, T1 + 1.2, (26, 60), 'TAGEN!'), lab(T2, T2 + 1.2, (74, 64), 'TAGEN!')])
fc = factor(fp)
color_at(idx(d, 'k2'), lambda tt, a=T1 * fc: R if tt >= a else B)
color_at(idx(d, 'k3'), lambda tt, a=T2 * fc: R if tt >= a else B)

# ============ svb48347 Målvakt till målvakt med mittjoker ============
# Två lag om 6 + MV. Varsin boll: alla ska ha haft bollen innan passningen till målvakten. Sedan lagen mot varandra
# med en joker i mittcirkeln: bollen målvakt till målvakt = 1 poäng, via jokern = 2 poäng.
d = Drill(); d.p('m1', 'MV', MVC, (50, 4)); d.p('m2', 'MV', MVC, (50, 96)); d.p('j', 'J', JK, (50, 50))
BP = [(30, 22), (68, 26), (40, 40), (62, 44), (34, 64), (66, 72)]
RP = [(70, 20), (32, 30), (58, 36), (38, 56), (64, 60), (30, 78)]
team(d, 'b', B, BP, [''] * 6); team(d, 'r', R, RP, [''] * 6)
bb = d.newball(rec(d, 'm1', 0)); br = d.newball(rec(d, 'm2', 0))
tb = chain(d, bb, 0.4, ['b0', 'b1', 'b2', 'b3', 'b4', 'b5'], 0.35); tb = d.pas(bb, tb + 0.3, rec(d, 'm2', tb + 1.0))
tr = chain(d, br, 0.6, ['r5', 'r4', 'r3', 'r2', 'r1', 'r0'], 0.35); tr = d.pas(br, tr + 0.3, rec(d, 'm1', tr + 1.0))
T2 = max(tb, tr) + 0.6; hide(d, br, T2 - 0.2)
d.mv('m2', T2 - 0.4, T2, (50, 96)); t = d.pas(bb, T2, rec(d, 'b4', T2 + 0.8))
d.mv('b3', t - 0.6, t + 0.3, (60, 56)); t = d.pas(bb, t + 0.2, rec(d, 'b3', t + 0.8))
d.mv('j', t - 0.5, t + 0.3, (52, 46)); t = d.pas(bb, t + 0.2, rec(d, 'j', t + 0.8)); tj = t       # via jokern
d.mv('b1', t - 0.6, t + 0.3, (64, 22)); t = d.pas(bb, t + 0.2, rec(d, 'b1', t + 0.8))
d.mv('r0', t - 0.6, t + 0.4, (60, 16)); t = d.pas(bb, t + 0.3, rec(d, 'm1', t + 1.0))
fp = [(0, 'Två lag – varsin boll', 'Alla i laget ska ha haft bollen innan passningen till målvakten.'),
      (1.8, 'Spela målvakt till målvakt', 'Rätt fart och riktning i varje passning.'),
      (T2, 'Nu mot varandra – med mittjoker', 'Jokern spelar med laget som har bollen.'),
      (tj, 'Via jokern: 2 poäng', 'Målvakt till målvakt utan att motståndarna rört bollen: 1 poäng.')]
finish(d, 'svb48347', 'malvakt-till-malvakt-med-mittjoker-of-svb48347', ['Målvakt till målvakt', 'Med mittjoker'], '2 lag om 6 + MV · 1 joker · Yta ca 35 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', 14, 10, 86, 90), ('circle', 50, 50, 8)], [lab(tb, tb + 1.2, (50, 88), '6/6 – MV'), lab(tj, tj + 1.2, (50, 60), 'JOKER'), lab(t, t + 1.4, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96632 Målvaktsuppbyggnad mot pressande tränare ============
# Tre målvakter bygger upp: speldjup bakåt, spelvändning, lång passning. Tränaren pressar efter den långa passningen,
# så mottagaren måste spela snabbt tillbaka eller driva förbi.
d = Drill(); d.p('t', 'T', T_COL, (14, 84)); d.p('m1', 'MV1', MVC, (46, 82)); d.p('m2', 'MV2', MVC, (88, 76)); d.p('m3', 'MV3', MVC, (10, 66))
b = d.newball(rec(d, 't', 0))
d.mv('m1', 0.3, 1.2, (44, 92)); t = d.pas(b, 0.6, rec(d, 'm1', 1.4))
t = drive(d, b, 'm1', t + 0.1, (60, 90), 12); t = d.pas(b, t + 0.1, rec(d, 'm2', t + 0.9))
d.mv('m1', t - 0.8, t + 0.4, (64, 96)); t = d.pas(b, t + 0.4, rec(d, 'm1', t + 1.1))
d.mv('m3', t - 0.4, t + 0.4, (12, 60)); t = d.pas(b, t + 0.2, rec(d, 'm3', t + 1.4), 1.2); tp = t
d.mv('t', t - 1.0, t + 0.6, (16, 70))                                                         # tränaren pressar
d.mv('m1', t - 1.2, t + 0.4, (36, 88)); t = d.pas(b, t + 0.3, rec(d, 'm1', t + 0.9))          # snabbt tillbaka
d.mv('t', t - 0.4, t + 1.0, (26, 82)); t = drive(d, b, 'm1', t + 0.1, (56, 86), 10)
d.mv('m2', t - 1.0, t, (84, 84)); t = d.pas(b, t + 0.1, rec(d, 'm2', t + 0.9)); t = d.pas(b, t + 0.3, rec(d, 'm1', t + 1.0))
d.mv('t', t - 1.2, t, (14, 84))
fp = [(0, 'Speldjup bakåt', 'Mv1 tar emot från tränaren och driver.'),
      (1.6, 'Vänd spelet', 'Djup bakåt, tillbakaspel och sedan en lång passning.'),
      (tp - 0.2, 'Tränaren pressar mottagaren', 'Spela snabbt tillbaka eller driv förbi.'),
      (t - 1.6, 'Ny vända', 'Byt position efter varje runda.')]
finish(d, 'svb96632', 'malvaktsuppbyggnad-mot-press-of-svb96632', ['Målvaktsuppbyggnad', 'Mot pressande tränare'], 'Tre målvakter och tränare · Yta 20 × 50 m · Ett mål', fp, 'SPELUPPBYGGNAD',
       [('line', [(30, 100), (30, 84), (70, 84), (70, 100)])], [lab(tp, tp + 1.2, (24, 62), 'PRESS')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96633 3 mot 3 + joker med tre målvakter ============
# Lag X och O spelar 3 mot 3 plus en utejoker. Tre målvakter (två vid målen, en central) spelar med bollhållande lag.
# 5 passningar i rad = 1 poäng. Bollvinst: mål i valfritt mål.
d = Drill(); BX = (14, 8, 86, 92)
d.p('m1', 'MV', MVC, (50, 12)); d.p('m2', 'MV', MVC, (50, 88)); d.p('m3', 'MV', MVC, (50, 50)); d.p('j', 'J', JK, (82, 50))
team(d, 'o', B, [(32, 30), (72, 32), (70, 68)], ['O'] * 3); team(d, 'x', R, [(54, 40), (26, 62), (60, 74)], ['X'] * 3)
b = d.newball(rec(d, 'o0', 0)); cnt = []
d.mv('m3', 0.2, 1.0, (42, 46)); t = d.pas(b, 0.4, rec(d, 'm3', 1.0)); cnt.append(t)
d.mv('j', t - 0.6, t + 0.3, (78, 44)); t = d.pas(b, t + 0.2, rec(d, 'j', t + 0.9)); cnt.append(t)
t = d.pas(b, t + 0.2, rec(d, 'm1', t + 0.9)); cnt.append(t)
d.mv('o0', t - 0.8, t + 0.3, (24, 34)); t = d.pas(b, t + 0.2, rec(d, 'o0', t + 1.0)); cnt.append(t)
d.mv('o2', t - 1.0, t + 0.4, (66, 60)); t = d.pas(b, t + 0.2, rec(d, 'o2', t + 1.0)); cnt.append(t); tp = t
t1 = t + 0.3; d.mv('x2', t1 - 0.6, t1 + 0.3, (64, 66)); tw = d.pas(b, t1, rec(d, 'x2', t1 + 0.6), 0.5)
d.mv('x1', tw - 0.6, tw + 0.6, (40, 82)); t = d.pas(b, tw + 0.2, rec(d, 'x1', tw + 0.8))
tg = shoot(d, b, t + 0.1, (46, 101)); hide(d, b, tg + 0.3); d.mv('m2', t, tg, (54, 90))
fp = [(0, '3 mot 3 + joker och tre målvakter', 'Jokern och målvakterna spelar med laget som har bollen.'),
      (1.2, 'Fem passningar i rad: 1 poäng', 'Använd målvakterna för speldjup bakåt.'),
      (tp + 0.2, 'Bollvinst', 'Laget som vinner bollen får göra mål i valfritt mål.'),
      (tg - 0.4, 'Mål eller poäng – spela vidare', 'Tränaren spelar in en ny boll.')]
finish(d, 'svb96633', '3-mot-3-joker-tre-malvakter-of-svb96633', ['3 mot 3 + joker', 'Med tre målvakter'], 'Tre målvakter, sex utespelare + 1 joker · Plan 30 × 20 m · Två mål', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], counter(cnt, (50, 30), '') + [lab(tp, tp + 1.2, (66, 52), '+1 POÄNG'), lab(tg, tg + 1.2, (50, 84), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
