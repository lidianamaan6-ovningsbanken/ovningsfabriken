# Handgjorda SvFF-filmer, omgång 1 – följer SvFF:s bild och anvisningar.
from hand_bas import *

# ============ svb96636 Ö4 – Spelövning 3 – Speluppbyggnad ============
# 6 mot 6 (5 utespelare + målvakt) med Mv3 som joker för bollhållande laget. Tränaren startar med passning till Mv1/Mv2.
# Erövring på motståndarnas halva: direkt avslut. Erövring på egen halva: först till egen målvakt.
d = Drill(); d.p('t', 'T', T_COL, (97, 50))
d.p('m1', 'MV1', B, (50, 4)); d.p('m2', 'MV2', R, (50, 96)); d.p('j', 'MV3', MVC, (50, 50))
team(d, 'b', B, [(22, 24), (78, 24), (34, 42), (66, 42), (50, 62)], [''] * 5)
team(d, 'r', R, [(26, 76), (74, 76), (36, 58), (64, 58), (50, 38)], [''] * 5)
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.4, rec(d, 'm1', 1.2), 0.8)                                                   # tränaren startar till Mv1
d.mv('b0', t - 0.6, t + 0.4, (18, 20)); t = d.pas(b, t + 0.2, rec(d, 'b0', t + 0.8))
d.mv('b2', t - 0.6, t + 0.4, (30, 40)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 0.8))
d.mv('j', t - 0.6, t + 0.4, (44, 48)); t = d.pas(b, t + 0.2, rec(d, 'j', t + 0.8))          # jokern spelar med bollhållande lag
d.mv('b3', t - 0.6, t + 0.4, (66, 56)); t1 = t + 0.25
d.mv('r1', t1 - 0.4, t1 + 0.4, (66, 62)); tw = d.pas(b, t1, rec(d, 'r1', t1 + 0.5), 0.45)   # röd erövrar på egen halva
d.mv('m2', tw - 0.3, tw + 0.5, (56, 94)); t = d.pas(b, tw + 0.3, rec(d, 'm2', tw + 1.1))  # först till egen målvakt
d.mv('r3', t - 1.0, t + 0.2, (70, 72)); t = d.pas(b, t + 0.3, rec(d, 'r3', t + 1.0))
d.mv('j', t - 1.2, t + 0.3, (60, 46)); t = d.pas(b, t + 0.2, rec(d, 'j', t + 0.8))          # jokern byter till röda laget
d.mv('r4', t - 1.0, t + 0.4, (46, 20)); t = d.pas(b, t + 0.2, rec(d, 'r4', t + 0.8))
tg = shoot(d, b, t + 0.2, (44, -1)); hide(d, b, tg + 0.3)
for k, q in enumerate([(30, 30), (64, 34), (40, 48), (58, 46), (50, 56)]): d.mv(f'b{k}', t1, tg, q)
d.mv('m1', tg - 0.6, tg, (46, 4))
fp = [(0, 'Spel 6 mot 6 – Mv3 är joker', 'Tränaren startar med en passning till Mv1 eller Mv2.'),
      (1.6, 'Skapa passningsvinklar', 'Jokern spelar alltid med det bollhållande laget.'),
      (tw - 0.2, 'Erövring på egen planhalva', 'Bollen måste först spelas till egen målvakt.'),
      (t - 0.6, 'Sedan får laget gå på avslut', 'Erövring på motståndarnas halva ger direkt avslut.')]
finish(d, 'svb96636', 'o4-spelovning-3-speluppbyggnad-svb96636', ['Spelövning 3', 'Speluppbyggnad'], 'Tre målvakter, tio utespelare · Plan 45 × 30 m · Två mål', fp, 'SPELUPPBYGGNAD',
       [('line', [(0, 50), (100, 50)])], [lab(tw, tw + 1.4, (80, 64), 'TILL MV FÖRST'), lab(tg, tg + 1.4, (50, 10), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96620 Ö3 – Färdighetsövning 2 – Blockera skott vid avslut ============
# Mv2 spelar bollen mot Mv1 och följer efter. Mv1 förflyttar sig snabbt framför konmålet. Mv2 avslutar, Mv1 blockerar.
# Rotation: Mv2 blir målvakt, Mv3 blir utespelare, Mv1 vilar bakom Mv3.
d = Drill(); BX = (26, 18, 74, 86)
d.p('m1', 'MV1', MVC, (50, 22)); d.p('m2', 'MV2', MVC, (50, 66)); d.p('m3', 'MV3', MVC, (50, 76))
b = d.newball(rec(d, 'm2', 0))
t = d.pas(b, 0.5, (50, 46), 0.8); d.mv('m2', 0.5, t + 0.2, (50, 50)); d.carry(b, 'm2', t + 0.2, t + 0.4)   # spelar mot Mv1 och följer efter
d.mv('m1', 0.6, t + 0.2, (50, 32))                                                         # Mv1 snabbt fram framför konmålet
d.mv('m1', t + 0.2, t + 0.6, (50, 36))
tb = block(d, b, t + 0.5, 'm1', (70, 26)); hide(d, b, tb + 0.2)
r0 = tb + 0.6                                                                               # rotation
d.mv('m2', r0, r0 + 1.4, (50, 22)); d.mv('m3', r0, r0 + 1.4, (50, 66)); d.mv('m1', r0, r0 + 1.6, (50, 78))
b2 = d.newball((200, 200)); show(d, b2, r0 + 1.5, rec(d, 'm3', r0 + 1.5))
t = d.pas(b2, r0 + 1.8, (50, 46), 0.8); d.mv('m3', r0 + 1.8, t + 0.2, (50, 50)); d.carry(b2, 'm3', t + 0.2, t + 0.4)
d.mv('m2', r0 + 1.9, t + 0.2, (50, 32)); d.mv('m2', t + 0.2, t + 0.6, (51, 36))
tb2 = block(d, b2, t + 0.5, 'm2', (28, 28)); hide(d, b2, tb2 + 0.2)
fp = [(0, 'Mv2 spelar mot Mv1 och följer efter', 'Mv1 förflyttar sig snabbt framför konmålet.'),
      (1.4, 'Blockera avslutet', 'Kom nära, böj knäna, benen ihop, armarna längs kroppen.'),
      (r0, 'Byt: Mv2 målvakt, Mv3 utespelare', 'Mv1 vilar bakom Mv3.'),
      (tb2 - 0.8, 'Palming när det behövs', 'Stöt bort bollen från målet med en eller båda händerna.')]
finish(d, 'svb96620', 'o3-fardighetsovning-2-blockera-skott-svb96620', ['Blockera skott', 'Vid avslut'], 'Tre målvakter · Yta 15 × 10 m · Konmål · Bollar', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('cone', 42, 18), ('cone', 58, 18)], [lab(tb - 0.4, tb + 0.8, (66, 40), 'BLOCK'), lab(tb2 - 0.4, tb2 + 0.8, (66, 40), 'BLOCK')])

# ============ svb35765 Futsal – Mottagning och avslut av felvänd pivot ============
# En ving passar till förste i ledet, som passar pivoten. Pivoten vänder bort en passiv försvarare och avslutar.
# Pivoten ställer sig sist i ledet; den andra vingen passar nästa i ledet.
d = Drill(); d.p('mv', 'MV', MVC, (50, 4)); d.p('f', '', R, (50, 24))
d.p('p', 'P', B, (50, 32)); d.p('w1', '', B, (16, 56)); d.p('w2', '', B, (84, 56))
for k in range(3): d.p(f'l{k}', '', B, (50, 72 + 7 * k))
b = d.newball(rec(d, 'w1', 0))
t = d.pas(b, 0.4, rec(d, 'l0', 1.2))                                                         # vingen till förste i ledet
d.mv('p', t - 0.6, t + 0.3, (50, 36)); t = d.pas(b, t + 0.3, rec(d, 'p', t + 1.0))         # passning till pivoten
d.mv('f', t - 0.5, t + 0.1, (50, 30))                                                       # passiv försvarare i ryggen
d.carry(b, 'p', t, t + 0.4); t = drive(d, b, 'p', t + 0.4, (40, 26), 10); d.mv('f', t - 0.8, t, (52, 28))   # vänder bort
tg = shoot(d, b, t + 0.1, (44, -1)); hide(d, b, tg + 0.3)
d.mv('p', tg + 0.2, tg + 2.0, (50, 94)); d.mv('l0', tg - 0.6, tg + 0.6, (50, 32))           # pivoten sist i ledet, passaren ny pivot
d.mv('f', tg, tg + 0.8, (50, 24))
for k in (1, 2): d.mv(f'l{k}', tg + 0.4, tg + 1.4, (50, 72 + 7 * (k - 1)))
b2 = d.newball(rec(d, 'w2', 0)); t = d.pas(b2, tg + 1.6, rec(d, 'l1', tg + 2.3))
d.mv('l0', t - 0.6, t + 0.3, (50, 36)); t = d.pas(b2, t + 0.3, rec(d, 'l0', t + 1.0)); d.mv('f', t - 0.5, t + 0.1, (50, 30))
d.carry(b2, 'l0', t, t + 0.4); t = drive(d, b2, 'l0', t + 0.4, (60, 26), 10); d.mv('f', t - 0.8, t, (48, 28))
tg2 = shoot(d, b2, t + 0.1, (56, -1)); hide(d, b2, tg2 + 0.3)
fp = [(0, 'Vingen passar förste spelaren i ledet', 'Som spelar vidare till pivoten.'),
      (1.4, 'Mottagning med sulan, halvt felvänd', 'Täck bollen med kroppen.'),
      (tg - 1.0, 'Vänd bort försvararen – avsluta', 'Pivoten ställer sig sist i ledet.'),
      (tg + 1.4, 'Nu passar andra vingen', 'Efter 3 avslut byter lagen målvakt.')]
finish(d, 'svb35765', 'futsal-mottagning-och-avslut-felvand-pivot-svb35765', ['Futsal – Felvänd pivot', 'Mottagning och avslut · U11–U15'], '2 målvakter, 8 utespelare · Yta 20 × 10 m · 1 mål', fp, 'AVSLUT',
       [('box', 8, 0, 92, 100)], [lab(tg, tg + 1.2, (50, 12), 'MÅL'), lab(tg2, tg2 + 1.2, (50, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164776 Futsal – Par-jage ============
# Två jägare håller varandra i händerna. Tagen spelare håller i handen och jagar med. Fyra jägare delar sig i två par.
d = Drill(); BX = (14, 14, 86, 86)
d.p('j0', '', R, (46, 50)); d.p('j1', '', R, (52, 50))
RUN = [(24, 24), (76, 26), (26, 74), (74, 76), (50, 22), (50, 80), (22, 50), (80, 52)]
team(d, 'k', B, RUN, [''] * 8)
for k in range(8): wander(d, f'k{k}', 0, 17.9, BX, 300 + k, 1.3)
d.mv('j0', 0.3, 2.4, (30, 66)); d.mv('j1', 0.3, 2.4, (36, 66))                             # paret jagar tillsammans
d.mv('k2', 0, 2.4, (26, 72)); T1 = 2.4                                                     # tagen
d.mv('k2', T1, T1 + 0.4, (24, 66))
d.mv('j0', T1 + 0.4, T1 + 2.6, (64, 72)); d.mv('j1', T1 + 0.4, T1 + 2.6, (70, 72)); d.mv('k2', T1 + 0.4, T1 + 2.6, (58, 72))
d.mv('k3', T1, T1 + 2.6, (76, 74)); T2 = T1 + 2.6                                          # fjärde jägaren
d.mv('k3', T2, T2 + 0.4, (76, 72))
d.mv('j0', T2 + 0.6, T2 + 2.6, (40, 30)); d.mv('k2', T2 + 0.6, T2 + 2.6, (46, 30))         # delar sig i två par
d.mv('j1', T2 + 0.6, T2 + 2.6, (76, 40)); d.mv('k3', T2 + 0.6, T2 + 2.6, (80, 44))
d.mv('k4', T2 + 0.6, T2 + 2.6, (40, 22)); d.mv('k7', T2 + 0.6, T2 + 2.6, (84, 34))
for k in (0, 1, 5, 6): wander(d, f'k{k}', T2, 17.9, BX, 400 + k, 1.3)
fp = [(0, 'Två jägare håller varandra i händerna', 'De jagar tillsammans – rör dig mot fria ytor.'),
      (T1 - 0.4, 'Tagen? Håll i handen och jaga med', 'Spring utanför ytan räknas också som tagen.'),
      (T2 - 0.4, 'Fyra jägare – dela er i två par', 'Kommunicera och samarbeta i paret.'),
      (T2 + 2.4, 'Den som är ensam kvar vinner', 'Öka farten och gör riktningsförändringar.')]
finish(d, 'svb164776', 'futsal-par-jage-svb164776', ['Futsal – Par-jage', 'Lek · U16+'], 'Spelare · Yta 20 × 20 m (efter antal)', fp, 'LEK', [('box', *BX)],
       [lab(T1, T1 + 1.2, (26, 60), 'TAGEN!'), lab(T2, T2 + 1.2, (74, 64), 'TAGEN!'), lab(T2 + 0.6, T2 + 2.0, (58, 50), 'DELA!')])
fc = factor(fp)
color_at(idx(d, 'k2'), lambda tt, a=T1 * fc: R if tt >= a else B)
color_at(idx(d, 'k3'), lambda tt, a=T2 * fc: R if tt >= a else B)

# ============ svb48347 Färdighetsövning: Speluppbyggnad ============
# En målvakt på varje kortsida. Två lag har varsin boll som spelas från den ena målvakten till den andra.
# Alla i laget måste ha haft bollen innan passningen till målvakten. Progression 2: lagen spelar mot varandra.
d = Drill(); d.p('m1', 'MV', MVC, (50, 4)); d.p('m2', 'MV', MVC, (50, 96)); d.p('t', 'T', T_COL, (97, 50))
BP = [(30, 22), (68, 26), (40, 42), (62, 46), (34, 64), (66, 72)]
RP = [(70, 20), (32, 30), (58, 38), (38, 54), (64, 60), (30, 78)]
team(d, 'b', B, BP, [''] * 6); team(d, 'r', R, RP, [''] * 6)
bb = d.newball(rec(d, 'm1', 0)); br = d.newball(rec(d, 'm2', 0))
tb = chain(d, bb, 0.4, ['b0', 'b1', 'b2', 'b3', 'b4', 'b5'], 0.35)
tb = d.pas(bb, tb + 0.3, rec(d, 'm2', tb + 1.0))                                            # alla har haft bollen – till målvakten
tr = chain(d, br, 0.6, ['r5', 'r4', 'r3', 'r2', 'r1', 'r0'], 0.35); tr = d.pas(br, tr + 0.3, rec(d, 'm1', tr + 1.0))
T2 = max(tb, tr) + 0.6; hide(d, br, T2 - 0.2)                                               # progression 2: en boll, lagen mot varandra
d.mv('m2', T2 - 0.4, T2, (50, 96)); t = d.pas(bb, T2, rec(d, 'b4', T2 + 0.8))
d.mv('b2', t - 0.6, t + 0.3, (44, 50)); t = d.pas(bb, t + 0.2, rec(d, 'b2', t + 0.8))
d.mv('r2', t - 0.4, t + 0.6, (52, 46)); tw = win(d, bb, 'r2', 'b2', t + 0.6, 0.6)          # motståndarna rör bollen – ny start
d.mv('r1', tw - 0.6, tw + 0.4, (36, 34)); t = d.pas(bb, tw + 0.2, rec(d, 'r1', tw + 0.8))
d.mv('r0', t - 0.6, t + 0.3, (66, 16)); t = d.pas(bb, t + 0.2, rec(d, 'r0', t + 0.8)); t = d.pas(bb, t + 0.3, rec(d, 'm1', t + 1.0))
fp = [(0, 'Två lag – varsin boll', 'Spela bollen från ena målvakten till den andra.'),
      (1.6, 'Alla måste ha haft bollen', 'Sedan passning till målvakten.'),
      (T2, 'Progression 2: lagen spelar mot varandra', 'Poäng när bollen gått målvakt till målvakt utan att motståndarna rört den.'),
      (tw, 'Förhindra: styr mot en sida och pressa', 'Spela genom, utanför eller bakåt för att vända spelet.')]
finish(d, 'svb48347', 'fardighetsovning-speluppbyggnad-svb48347', ['Färdighetsövning', 'Speluppbyggnad'], '2 lag om 7 spelare (6 + målvakt) · Yta ca 35 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', 14, 10, 86, 90), ('circle', 50, 50, 8)], [lab(tb, tb + 1.2, (50, 88), '6/6 – MV'), lab(tw, tw + 1.2, (56, 54), 'BRUTEN'), lab(t, t + 1.4, (50, 12), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96632 Ö1 – Förberedelseträning – Speluppbyggnad ============
# Mv1 ger speldjup bakåt och får passning från tränaren, driver och vänder spelet till Mv2. Mv1 ger speldjup bakåt till Mv2,
# som spelar tillbaka. Mv1 slår en längre passning till Mv3, som driver mot mållinjen och passar till Mv1.
d = Drill(); d.p('t', 'T', T_COL, (14, 84)); d.p('m1', 'MV1', MVC, (46, 82)); d.p('m2', 'MV2', MVC, (88, 76)); d.p('m3', 'MV3', MVC, (10, 66))
b = d.newball(rec(d, 't', 0))
d.mv('m1', 0.3, 1.2, (44, 92)); t = d.pas(b, 0.6, rec(d, 'm1', 1.4))                       # speldjup bakåt – passning från tränaren
t = drive(d, b, 'm1', t + 0.1, (60, 90), 12); t = d.pas(b, t + 0.1, rec(d, 'm2', t + 0.9))  # driver och vänder spelet
d.mv('m1', t - 0.8, t + 0.4, (64, 96)); t = d.pas(b, t + 0.4, rec(d, 'm1', t + 1.1))        # speldjup bakåt – tillbakaspel
d.mv('m3', t - 0.4, t + 0.4, (12, 60)); t = d.pas(b, t + 0.2, rec(d, 'm3', t + 1.4), 1.2)   # längre passning till Mv3
d.mv('m1', t - 1.2, t + 0.4, (42, 90)); t = drive(d, b, 'm3', t + 0.1, (14, 94), 12)       # driver mot mållinjen
d.mv('m1', t - 0.8, t, (38, 92)); t = d.pas(b, t + 0.1, rec(d, 'm1', t + 0.8))
d.mv('m3', t, t + 1.4, (10, 66)); d.mv('m2', t, t + 1.4, (86, 80))
t = drive(d, b, 'm1', t + 0.2, (48, 84), 10); t = d.pas(b, t + 0.1, rec(d, 'm2', t + 0.9)); t = d.pas(b, t + 0.3, rec(d, 'm1', t + 1.0))
fp = [(0, 'Mv1 ger speldjup bakåt', 'Och får en passning från tränaren.'),
      (1.6, 'Driv och vänd spelet till Mv2', 'Rikta stödjebenet dit mottagningen ska göras.'),
      (3.6, 'Djup bakåt – tillbakaspel – lång passning', 'Mv3 driver mot mållinjen och passar till Mv1.'),
      (t - 2.4, 'Improvisera vidare', 'Byt position och uppgift.')]
finish(d, 'svb96632', 'o1-forberedelsetraning-speluppbyggnad-svb96632', ['Förberedelseträning', 'Speluppbyggnad för målvakter'], 'Tre målvakter och tränare · Yta 20 × 50 m · Ett mål', fp, 'SPELUPPBYGGNAD',
       [('line', [(30, 100), (30, 84), (70, 84), (70, 100)])], [])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96633 Ö2 – Spelövning 1 – Speluppbyggnad ============
# Lag X och lag O håller bollen inom laget. Tre målvakter spelar med det bollhållande laget: två nära målen, en centralt.
# Progression: erövrar laget bollen får det göra mål i valfritt mål.
d = Drill(); BX = (14, 8, 86, 92)
d.p('m1', 'MV', MVC, (50, 12)); d.p('m2', 'MV', MVC, (50, 88)); d.p('m3', 'MV', MVC, (50, 50))
team(d, 'o', B, [(32, 30), (72, 32), (70, 68)], ['O'] * 3); team(d, 'x', R, [(54, 40), (26, 62), (60, 74)], ['X'] * 3)
b = d.newball(rec(d, 'o0', 0)); cnt = []
d.mv('m3', 0.2, 1.0, (42, 46)); t = d.pas(b, 0.4, rec(d, 'm3', 1.0)); cnt.append(t)
d.mv('o1', t - 0.6, t + 0.3, (76, 40)); t = d.pas(b, t + 0.2, rec(d, 'o1', t + 0.9)); cnt.append(t)
t = d.pas(b, t + 0.2, rec(d, 'm1', t + 0.9)); cnt.append(t)                                  # speldjup bakåt via målvakten
d.mv('o0', t - 0.8, t + 0.3, (24, 34)); t = d.pas(b, t + 0.2, rec(d, 'o0', t + 1.0)); cnt.append(t)   # spelvändning
d.mv('o2', t - 1.0, t + 0.4, (66, 60)); d.mv('x0', t - 0.8, t + 0.3, (48, 50))
t = d.pas(b, t + 0.2, rec(d, 'm3', t + 0.9)); cnt.append(t)
t1 = t + 0.2; d.mv('x0', t1 - 0.6, t1 + 0.3, (58, 56)); tw = d.pas(b, t1, rec(d, 'x0', t1 + 0.6), 0.5)    # X erövrar
d.mv('x2', tw - 0.6, tw + 0.6, (62, 84)); t = d.pas(b, tw + 0.2, rec(d, 'x2', tw + 0.8))
tg = shoot(d, b, t + 0.1, (56, 101)); hide(d, b, tg + 0.3); d.mv('m2', t, tg, (54, 90))
for k, q in enumerate([(38, 44), (66, 44), (64, 72)]): d.mv(f'o{k}', tw, tg, q)
fp = [(0, 'Håll bollen inom laget', 'Tre målvakter spelar med det bollhållande laget.'),
      (1.2, 'Spelbarhet och speldjup', 'Sök fri yta – kunna spela både framåt och bakåt.'),
      (3.2, 'Spelvändning', 'Utnyttja ytan som lämnas på motsatt kant.'),
      (tw - 0.2, 'Progression: erövring – mål i valfritt mål', 'Mittmålvakten hör till det bollhållande laget.')]
finish(d, 'svb96633', 'o2-spelovning-1-speluppbyggnad-svb96633', ['Spelövning 1', 'Speluppbyggnad'], 'Tre målvakter, sex utespelare · Plan 30 × 20 m · Två mål', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], counter(cnt, (50, 30), '') + [lab(tw, tw + 1.2, (70, 56), 'ERÖVRING'), lab(tg, tg + 1.2, (50, 84), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96621 Ö4 – Spelövning 1 – Djupledsspel och frilägen ============
# Mv1 spelar till en anfallsspelare. 4 mot 2: spela in bollen bakom försvararna för genombrott och friläge mot Mv2.
# Försvararna får inte följa med in i försvarszonen. Erövrar de bollen: kontring mot Mv3, anfallarna återerövrar.
d = Drill(); ZY = 30
d.p('m2', 'MV2', MVC, (50, 6)); d.p('m3', 'MV3', MVC, (50, 94)); d.p('m1', 'MV1', MVC, (92, 56))
team(d, 'x', B, [(26, 50), (44, 58), (60, 48), (76, 60)], ['X'] * 4); team(d, 'o', R, [(40, 38), (62, 36)], ['O'] * 2)
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'x3', 1.1))
d.mv('x2', t - 0.6, t + 0.3, (58, 44)); t = d.pas(b, t + 0.2, rec(d, 'x2', t + 0.8))
d.mv('o0', t - 0.6, t + 0.4, (48, 36)); d.mv('o1', t - 0.6, t + 0.4, (60, 34))
d.mv('x0', t - 0.4, t + 1.2, (32, 20))                                                       # löpning bakom försvararna
t = d.pas(b, t + 0.3, rec(d, 'x0', t + 1.2), 0.9)
d.mv('o0', t - 0.6, t, (40, ZY + 1))                                                         # får inte följa med in i zonen
t = drive(d, b, 'x0', t, (42, 14), 12); d.mv('m2', t - 1.0, t, (46, 10)); tg = shoot(d, b, t + 0.1, (56, -1)); hide(d, b, tg + 0.3)
T2 = tg + 0.6; b2 = d.newball((200, 200))                                                    # ny passning från Mv1
for k, q in enumerate([(26, 50), (44, 58), (60, 48), (76, 60)]): d.mv(f'x{k}', tg, T2 + 0.6, q)
d.mv('o0', tg, T2 + 0.6, (40, 40)); d.mv('o1', tg, T2 + 0.6, (60, 40)); d.mv('m2', tg, T2, (50, 6))
show(d, b2, T2, rec(d, 'm1', T2)); t = d.pas(b2, T2 + 0.4, rec(d, 'x1', T2 + 1.2))
d.mv('o1', t - 0.6, t + 0.6, (48, 52)); tw = win(d, b2, 'o1', 'x1', t + 0.5, 0.6)          # försvararen erövrar – kontring mot Mv3
t = drive(d, b2, 'o1', tw, (52, 80), 16); d.mv('x1', tw, t, (48, 76)); d.mv('x2', tw, t, (58, 74))   # anfallarna återerövrar
tw2 = win(d, b2, 'x1', 'o1', t + 0.2, 0.4)
fp = [(0, 'Mv1 spelar till en anfallare – 4 mot 2', 'Spela in bollen bakom de två försvararna.'),
      (2.4, 'Genombrott och friläge', 'Försvararna får inte följa med in i försvarszonen.'),
      (T2, 'Erövrar försvararna – kontring mot Mv3', 'Anfallarna försöker återerövra direkt.'),
      (tw2, 'Målvakten: täck ytan, blockera, palma', 'Progression: en försvarare får följa med ner.')]
finish(d, 'svb96621', 'o4-spelovning-1-djupledsspel-och-frilagen-svb96621', ['Spelövning 1', 'Djupledsspel och frilägen'], 'Tre målvakter, sex utespelare · Plan 30 × 20 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 22, 0, 78, 100), ('line', [(22, ZY), (78, ZY)])], [lab(tg, tg + 1.2, (50, 14), 'MÅL'), lab(tw, tw + 1.2, (40, 60), 'KONTRING'), lab(tw2, tw2 + 1.2, (60, 82), 'ÅTERERÖVRING')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96608 Ö3 – Färdighetsövning 2 – Skott ============
# X1 passar tränaren, som skarvar bollen i djupled. X1 löper efter och avslutar mot Mv1. Sedan Mv2 och X2.
# Alternativ: tränaren gör tillbakaspel som följs av avslut.
d = Drill(); d.p('m1', 'MV1', MVC, (50, 8)); d.p('m2', 'MV2', MVC, (80, 4)); d.p('t', 'T', T_COL, (50, 58))
d.p('x1', 'X1', B, (50, 76)); d.p('x2', 'X2', B, (50, 84)); d.p('m3', 'MV3', MVC, (70, 84)); d.p('m4', 'MV4', MVC, (76, 84))
b = d.newball(rec(d, 'x1', 0))
t = d.pas(b, 0.4, rec(d, 't', 1.0)); d.mv('x1', t - 0.2, t + 1.4, (40, 34))
t = d.pas(b, t + 0.2, (40, 32), 0.9)                                                        # skarv i djupled
d.mv('m1', t - 0.6, t + 0.2, (46, 12)); tg = shoot(d, b, t + 0.2, (44, 8)); d.carry(b, 'm1', tg, tg + 0.4); hide(d, b, tg + 0.6)   # Mv1 fångar
d.mv('m1', tg + 0.4, tg + 1.8, (80, 4)); d.mv('m2', tg + 0.2, tg + 1.6, (50, 8)); d.mv('x1', tg + 0.4, tg + 2.2, (56, 90))     # Mv2 och X2 nästa
b2 = d.newball(rec(d, 'x2', 0)); d.mv('x2', tg + 0.6, tg + 1.6, (50, 76))
t = d.pas(b2, tg + 1.8, rec(d, 't', tg + 2.4)); d.mv('x2', t - 0.2, t + 1.4, (62, 32)); t = d.pas(b2, t + 0.2, (62, 30), 0.9)
d.mv('m2', t - 0.6, t + 0.2, (56, 12)); tg2 = shoot(d, b2, t + 0.2, (60, 9)); d.carry(b2, 'm2', tg2, tg2 + 0.4); hide(d, b2, tg2 + 0.6)
TA = tg2 + 0.8; b3 = d.newball((200, 200)); show(d, b3, TA, rec(d, 'x1', TA)); d.mv('x1', TA - 1.0, TA, (50, 76))   # alternativ: tillbakaspel
t = d.pas(b3, TA + 0.2, rec(d, 't', TA + 0.8)); d.mv('x1', t - 0.2, t + 0.5, (50, 64)); t = d.pas(b3, t + 0.2, rec(d, 'x1', t + 0.7))
tg3 = shoot(d, b3, t + 0.1, (44, 8)); d.carry(b3, 'm2', tg3, tg3 + 0.3); hide(d, b3, tg3 + 0.5)
fp = [(0, 'X1 passar tränaren – skarv i djupled', 'X1 löper efter bollen och avslutar mot Mv1.'),
      (tg - 0.6, 'Fånga bollen', 'Lägre: händerna under bollen. Högre: möt bollen framför kroppen.'),
      (tg + 0.4, 'Nästa: Mv2 och X2', 'Byt efter fyra avslut per målvakt.'),
      (TA, 'Alternativ: tillbakaspel och avslut', 'Kasta dig och fånga, eller palma mot långsidan.')]
finish(d, 'svb96608', 'o3-fardighetsovning-2-skott-svb96608', ['Färdighetsövning 2', 'Skott – målvakter'], 'Fyra målvakter och tränare · Yta 15 × 15 m · Ett mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 24, 4, 76, 56)], [lab(tg, tg + 1.2, (62, 18), 'FÅNGAD'), lab(tg2, tg2 + 1.2, (72, 18), 'FÅNGAD')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96619 Ö2 – Färdighetsövning 1 – Blockera avslut vid frilägen ============
# Tränaren spelar bollen mot Mv1. Mv1 löper mot bollen för att avsluta, Mv2 försöker blockera. Mv3 spelar nästa boll.
# Varianter: lika stor chans att nå bollen först; Mv1 kan välja att dribbla förbi.
d = Drill(); BX = (34, 18, 66, 82)
d.p('m1', 'MV1', MVC, (50, 20)); d.p('m2', 'MV2', MVC, (50, 78)); d.p('m3', 'MV3', MVC, (80, 50)); d.p('t', 'T', T_COL, (18, 46))
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.4, (50, 46), 1.0); d.mv('m1', 0.6, t + 0.1, (50, 44)); d.mv('m2', 0.8, t + 0.3, (50, 66))   # båda mot bollen
d.carry(b, 'm1', t + 0.1, t + 0.3); tb = block(d, b, t + 0.35, 'm2', (70, 74)); hide(d, b, tb + 0.2)
d.mv('m1', tb, tb + 1.2, (50, 20)); d.mv('m2', tb, tb + 1.0, (50, 78))
b2 = d.newball(rec(d, 'm3', 0)); t = d.pas(b2, tb + 1.2, (50, 48), 1.0)                   # Mv3 spelar nästa boll
d.mv('m1', tb + 1.3, t + 0.1, (50, 46)); d.mv('m2', tb + 1.5, t + 0.3, (50, 66)); d.carry(b2, 'm1', t + 0.1, t + 0.3)
tb2 = block(d, b2, t + 0.35, 'm2', (32, 74)); hide(d, b2, tb2 + 0.2)
TV = tb2 + 0.8; d.mv('m1', tb2, TV, (50, 20)); d.mv('m2', tb2, TV, (50, 78))               # variant 2: dribbla förbi
b3 = d.newball(rec(d, 't', 0)); t = d.pas(b3, TV, (50, 50), 1.0)
d.mv('m1', TV + 0.2, t + 0.1, (50, 48)); d.mv('m2', TV + 0.3, t + 0.4, (50, 60))
t = drive(d, b3, 'm1', t + 0.1, (40, 62), 10); d.mv('m2', t - 0.8, t, (44, 64))             # målvakten kastar sig framåt mot bollen
tw = win(d, b3, 'm2', 'm1', t + 0.2, 0.3)
fp = [(0, 'Tränaren spelar bollen mot Mv1', 'Mv1 löper mot bollen och avslutar, Mv2 blockerar.'),
      (1.6, 'Blockteknik', 'Starta några meter framför mållinjen. Böj knäna, benen ihop.'),
      (tb + 1.0, 'Mv3 spelar nästa boll', 'Mv3 byter in efter sex avslut.'),
      (TV, 'Variant: Mv1 får dribbla förbi', 'Följ med i rörelsen och kasta dig framåt mot bollen.')]
finish(d, 'svb96619', 'o2-fardighetsovning-1-blockera-avslut-vid-frilagen-svb96619', ['Färdighetsövning 1', 'Blockera avslut vid frilägen'], 'Tre målvakter och tränare · Yta 10 × 10 m · Två konmål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('cone', 42, 18), ('cone', 58, 18), ('cone', 42, 82), ('cone', 58, 82)],
       [lab(tb - 0.4, tb + 0.8, (66, 70), 'BLOCK'), lab(tb2 - 0.4, tb2 + 0.8, (34, 70), 'BLOCK'), lab(tw, tw + 1.2, (60, 70), 'RÄDDAD')])

if __name__ == "__main__": render(C, sys.argv)
