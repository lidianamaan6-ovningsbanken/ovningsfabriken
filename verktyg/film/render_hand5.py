# Handgjorda SvFF-filmer, omgång 5 – följer SvFF:s anvisningar (dessa övningar saknar bild hos SvFF).
from hand_bas import *
GUL = YEL; FMV = WHITE   # futsal: gult och blått lag, målvakter i vitt

# ============ svb35703 Futsal – Press, täckning och understöd ============
# Lagen spelar två anfall 3 mot 3 mot ett mål. Närmaste försvarare pressar, den andre täcker/ger understöd.
# Spelet pågår tills mål eller boll utanför; sedan startar det andra laget sitt anfall och utespelarna byts.
d = Drill(); d.p('m1', 'MV1', FMV, (50, 11)); d.p('m2', 'MV2', FMV, (90, 14))
team(d, 'b', B, [(30, 72), (50, 80), (70, 72)], [''] * 3); team(d, 'g', GUL, [(38, 44), (50, 34), (62, 44)], [''] * 3)
b = d.newball(rec(d, 'b1', 0))
d.mv('b0', 0.3, 1.3, (28, 62)); t = d.pas(b, 0.4, rec(d, 'b0', 1.3), 0.9)
d.mv('g0', 0.7, t + 0.3, (31, 54)); d.mv('g1', 0.7, t + 0.4, (42, 40)); d.mv('g2', 0.7, t + 0.4, (56, 40))           # press + täckning
d.mv('b2', t - 0.4, t + 0.6, (70, 58)); t = d.pas(b, t + 0.3, rec(d, 'b2', t + 1.3), 1.0)
d.mv('g2', t - 0.9, t + 0.2, (66, 50)); d.mv('g1', t - 0.9, t + 0.2, (56, 40)); d.mv('g0', t - 0.9, t + 0.3, (44, 42))   # ny press, ny täckning
t = drive(d, b, 'b2', t + 0.1, (72, 42), 12); d.mv('g2', t - 1.3, t, (68, 36)); d.mv('b0', t - 1.4, t, (40, 30))
tg = d.pas(b, t + 0.1, rec(d, 'm1', t + 0.6), 0.5); d.mv('m1', t - 0.2, tg, (56, 11)); tg = catch(d, b, tg, 'm1', 0.6); hide(d, b, tg + 0.2)
T2 = tg + 1.6
for p, q in (('g0', (30, 72)), ('g1', (50, 80)), ('g2', (70, 72)), ('b0', (38, 44)), ('b1', (50, 34)), ('b2', (62, 44))): d.mv(p, tg + 0.1, T2, q)
d.mv('m1', tg + 0.1, T2, (90, 14)); d.mv('m2', tg + 0.1, T2, (50, 11))                                               # nytt anfall – byt målvakt
b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'g1', T2))
d.mv('g2', T2, T2 + 1.0, (72, 62)); t = d.pas(b2, T2 + 0.2, rec(d, 'g2', T2 + 1.1), 0.9)
d.mv('b2', T2 + 0.4, t + 0.3, (69, 54)); d.mv('b1', T2 + 0.4, t + 0.4, (58, 42)); d.mv('b0', T2 + 0.4, t + 0.4, (46, 44))
d.mv('g0', t - 0.4, t + 0.8, (38, 40)); t = d.pas(b2, t + 0.3, rec(d, 'g0', t + 1.4), 1.1)
d.mv('b0', t - 1.0, t + 0.3, (40, 32)); d.mv('b1', t - 1.0, t + 0.3, (50, 30))
tg2 = shoot(d, b2, t + 0.1, (46, 6)); d.mv('m2', t - 0.2, tg2, (52, 10)); hide(d, b2, tg2 + 0.4)
fp = [(0, 'Två anfall 3 mot 3', 'Blått anfaller först – målvakten står i mål.'),
      (1.0, 'Närmaste försvarare pressar bollhållaren', 'Den andre täcker och ger understöd.'),
      (tg - 0.8, 'Samarbeta med målvakten', 'Täck och blockera avslut.'),
      (T2 - 1.2, 'Gult startar sitt anfall', 'Pågår tills mål eller boll ut – sedan byte av utespelare.')]
finish(d, 'svb35703', 'futsal-press-tackning-och-understod-tva-mot-tva-u13-v2-svb35703', ['Futsal – Press, täckning och understöd', 'Två mot två · U13+'], '2 målvakter, 8 utespelare · Plan 20 × 20 m · 1 mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 16, 8, 84, 92), ('ugoal', 50, 8, 'up')],
       [lab(0.9, 2.4, (18, 54), 'PRESS'), lab(0.9, 2.4, (32, 34), 'TÄCK'), lab(tg - 0.4, tg + 0.8, (68, 8), 'RÄDDAD'), lab(tg2, tg2 + 1.2, (32, 12), 'MÅL')])

# ============ svb35687 Futsal (MV) – Palmning, fånga bollen och sidledsförflyttning ============
# Mv1 något framför mållinjen. Mv2 kastar/skjuter mot ena hörnet (i luften eller med studs) så Mv1 vet var bollen kommer.
# Mv1 parerar med händer, ben eller fötter. Upprepa, sedan byter målvakterna. Variant: djupare grundposition.
d = Drill(); d.p('m1', 'MV1', FMV, (50, 14)); d.p('m2', 'MV2', B, (50, 56)); d.p('t', 'T', T_COL, (76, 66))
b = d.newball(rec(d, 'm2', 0))
d.mv('m1', 0.5, 1.1, (60, 14)); tc = d.pas(b, 0.6, (64, 13), 0.7); d.mv('m1', 1.1, tc, (63, 14)); tc = catch(d, b, tc, 'm1', 0.6)   # fångar i höger hörn
d.mv('m1', tc, tc + 0.6, (50, 14)); t = d.pas(b, tc + 0.2, rec(d, 'm2', tc + 1.0), 0.8)                              # rullar tillbaka
d.mv('m1', t + 0.2, t + 0.8, (40, 14)); tp = d.pas(b, t + 0.3, (37, 13), 0.7); d.mv('m1', t + 0.8, tp, (38, 14))
tp = d.pas(b, tp, (22, 22), 0.5); hide(d, b, tp + 0.2)                                                               # palmar ut i sidled
T2 = tp + 0.6; d.mv('m1', tp, T2, (50, 14))
b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'm2', T2))
d.mv('m1', T2 + 0.2, T2 + 0.8, (61, 14)); tb = d.pas(b2, T2 + 0.3, (64, 14), 0.7); d.mv('m1', T2 + 0.8, tb, (63, 15))
tb = d.pas(b2, tb, (80, 22), 0.5); hide(d, b2, tb + 0.2)                                                             # benparad
T3 = tb + 0.4; d.mv('m1', T3, T3 + 1.6, (50, 56)); d.mv('m2', T3, T3 + 1.6, (50, 18))                                 # byt uppgift, djupare position
b3 = d.newball((200, 200)); show(d, b3, T3 + 1.7, rec(d, 'm1', T3 + 1.7))
d.mv('m2', T3 + 1.9, T3 + 2.5, (40, 18)); tc3 = d.pas(b3, T3 + 2.0, (37, 17), 0.7); d.mv('m2', T3 + 2.5, tc3, (38, 18)); tc3 = catch(d, b3, tc3, 'm2', 0.6)
fp = [(0, 'Mv2 kastar mot ena hörnet', 'Mv1 vet i förväg var bollen kommer.'),
      (0.9, 'Sidledsförflyttning – korta snabba steg', 'Kroppen i grundposition. Kom bakom bollen.'),
      (tp - 0.8, 'Parera med händer, ben eller fötter', 'Palma ut bollen åt sidan.'),
      (T3, 'Byt uppgift', 'Variant: målvakterna har en djupare grundposition.')]
finish(d, 'svb35687', 'futsal-mv-palmning-fanga-bollen-och-sidledsforflyttning-u9-u15-v2-svb35687', ['Futsal (MV) – Palmning och fånga', 'Sidledsförflyttning · U9–U15'], '2 målvakter och målvaktstränare · Yta 7 × 7 m · 1 mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 20, 6, 80, 80), ('ugoal', 50, 8, 'up')],
       [lab(tc - 0.4, tc + 0.8, (76, 10), 'FÅNGAD'), lab(tp - 0.2, tp + 0.9, (24, 10), 'PALMAD'), lab(tb - 0.4, tb + 0.8, (76, 10), 'BENPARAD')])

# ============ svb35761 Futsal – Komma till avslut vid fyra mot fyra med väggar ============
# Spel 4 mot 4 plus 2 väggar, en på varje långsida. Väggarna spelar med det bollhållande laget som ska komma till
# avslut så ofta som möjligt. Även väggarna får avsluta.
d = Drill(); d.p('m1', 'MV', FMV, (50, 4)); d.p('m2', 'MV', FMV, (50, 96))
d.p('v1', 'V', WHITE, (20, 46)); d.p('v2', 'V', WHITE, (80, 56))
team(d, 'b', B, [(34, 70), (66, 72), (40, 48), (60, 40)], [''] * 4); team(d, 'g', GUL, [(36, 34), (64, 30), (44, 58), (58, 62)], [''] * 4)
b = d.newball(rec(d, 'm2', 0))
t = d.pas(b, 0.3, rec(d, 'b0', 1.1)); d.mv('g2', 0.6, t + 0.3, (38, 64))
d.mv('v1', t - 0.4, t + 0.3, (20, 54)); t = d.pas(b, t + 0.2, rec(d, 'v1', t + 0.9))                                     # till väggen
d.mv('b2', t - 0.9, t + 0.3, (32, 30)); d.mv('g0', t - 0.6, t + 0.5, (40, 28)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 1.0))
tg = shoot(d, b, t + 0.1, (46, 1)); d.mv('m1', t - 0.2, tg, (47, 5)); tg = catch(d, b, tg, 'm1', 0.5)                    # avslut – räddning
d.mv('g1', tg - 0.6, tg + 0.4, (70, 22)); t = d.pas(b, tg + 0.1, rec(d, 'g1', tg + 0.9))                                # gult anfaller nedåt
d.mv('v2', t - 0.6, t + 0.4, (80, 46)); d.mv('b3', t - 0.6, t + 0.4, (68, 32)); t = d.pas(b, t + 0.2, rec(d, 'v2', t + 0.9))
d.mv('g3', t - 1.2, t + 0.3, (62, 74)); d.mv('b1', t - 0.9, t + 0.4, (60, 80)); t = drive(d, b, 'v2', t + 0.1, (80, 64), 12)
tg2 = shoot(d, b, t + 0.1, (56, 101)); d.mv('m2', t - 0.2, tg2, (46, 96)); hide(d, b, tg2 + 0.3)                          # väggen avslutar
fp = [(0, 'Spel 4 mot 4 plus 2 väggar', 'En vägg på varje långsida.'),
      (1.0, 'Väggen spelar med bollhållande lag', 'Skapa yta genom förflyttningar – kombinera.'),
      (tg - 0.6, 'Kom till avslut så ofta som möjligt', 'Tajmade löpningar och passningar.'),
      (tg + 0.4, 'Även väggarna får avsluta', 'Utmana och utnyttja numerära överlägen.')]
finish(d, 'svb35761', 'futsal-komma-till-avslut-vid-fyra-mot-fyra-med-vaggar-u13-v2-svb35761', ['Futsal – Avslut 4 mot 4', 'Med väggar · U13+'], '2 målvakter, 8 utespelare + 2 väggar · Plan 30 × 15 m', fp, 'KOMMA TILL AVSLUT',
       [('box', 26, 0, 74, 100)], [lab(tg - 0.4, tg + 0.8, (64, 8), 'RÄDDAD'), lab(tg2, tg2 + 1.2, (36, 92), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb35764 Futsal – Skott och skop-pass ============
# Bollhållaren chippar till spelaren utanför straffområdet som fångar med händerna och lämnar tillbaka: kastar upp
# (volley), släpper ner eller rullar. Bollhållaren avslutar. Rotation: avslutaren blir den som chippar, chipparen sist i ledet.
d = Drill(); d.p('mv', 'MV', FMV, (50, 4)); d.p('m2', 'MV', FMV, (86, 6)); d.p('f', 'F', GUL, (50, 34))
for k in range(4): d.p(f'l{k}', '', B, (50, 62 + 7 * k))
b = d.newball(rec(d, 'l0', 0))
d.mv('l0', 0.2, 0.8, (50, 52)); t = d.pas(b, 0.9, rec(d, 'f', 1.8), 0.9); t = catch(d, b, t, 'f', 0.5)                     # chip – fångas med händerna
d.mv('l0', t - 0.6, t + 0.3, (46, 42)); t = d.pas(b, t + 0.1, (48, 38), 0.5)                                            # kastar upp bollen
tg = shoot(d, b, t + 0.05, (40, 1)); d.mv('mv', t - 0.1, tg, (45, 4)); hide(d, b, tg + 0.3)                              # volley
d.mv('f', tg, tg + 1.0, (50, 75)); d.mv('l0', tg, tg + 0.9, (50, 34))                                                     # rotation
for k in range(1, 4): d.mv(f'l{k}', tg + 0.2, tg + 1.0, (50, 62 + 7 * (k - 1)))
d.mv('f', tg + 1.0, tg + 1.6, (50, 83))
b2 = d.newball((200, 200)); T2 = tg + 1.2; show(d, b2, T2, rec(d, 'l1', T2))
d.mv('l1', T2 + 0.2, T2 + 0.8, (50, 52)); t = d.pas(b2, T2 + 0.9, rec(d, 'l0', T2 + 1.8), 0.9); t = catch(d, b2, t, 'l0', 0.5)
d.mv('l1', t - 0.6, t + 0.4, (58, 42)); t = d.pas(b2, t + 0.1, rec(d, 'l1', t + 0.8), 0.7)                                # rullar i sidled
t = drive(d, b2, 'l1', t, (60, 36), 10); tg2 = shoot(d, b2, t + 0.05, (58, 1)); d.mv('mv', t - 0.2, tg2, (55, 5)); hide(d, b2, tg2 + 0.3)
fp = [(0, 'Chippa till spelaren utanför straffområdet', 'Hen tar emot bollen med händerna.'),
      (1.9, 'Kastar upp – avslut på volley', 'Fokus på bollen. Balans i skottögonblicket.'),
      (tg + 0.2, 'Rotation', 'Avslutaren chippar nästa – chipparen ställer sig sist.'),
      (T2 + 2.0, 'Rullar bollen – avslut efter mottagning', 'Dummy run före avslut. Lagen byter målvakt.')]
finish(d, 'svb35764', 'futsal-skott-och-skop-pass-u11-v2-svb35764', ['Futsal – Skott och skop-pass', 'U11+'], '2 målvakter, 6 utespelare · Yta 20 × 20 m · 1 mål', fp, 'KOMMA TILL AVSLUT',
       [('box', 20, 0, 80, 100)], [lab(tg, tg + 1.2, (30, 10), 'MÅL'), lab(tg2, tg2 + 1.2, (70, 10), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb35779 Futsal – Kontringar ============
# Gul löper längs kanten, målvakten kastar ut framför honom och han avslutar mot blått mål. Direkt kontrar blått 2 mot 1,
# sedan gult 3 mot 2, sedan blått 4 mot 3.
d = Drill(); d.p('mb', 'MV', FMV, (50, 4)); d.p('mg', 'MV', FMV, (50, 96))
team(d, 'g', GUL, [(26, 70), (40, 88), (60, 88), (74, 82)], [''] * 4); team(d, 'b', B, [(40, 16), (60, 16), (74, 20)], [''] * 3)
b = d.newball(rec(d, 'mg', 0))
d.mv('g0', 0.2, 2.0, (26, 30)); t = d.pas(b, 0.6, rec(d, 'g0', 2.0), 1.4); t = drive(d, b, 'g0', t, (34, 20), 12)       # utkast framför löparen
tg = shoot(d, b, t + 0.1, (44, 1)); d.mv('mb', t - 0.2, tg, (48, 4)); tg = catch(d, b, tg, 'mb', 0.4)
d.mv('b0', tg - 0.4, tg + 1.8, (38, 66)); d.mv('b1', tg - 0.4, tg + 1.8, (62, 60)); d.mv('g1', tg - 0.2, tg + 1.0, (50, 74))   # blått kontrar 2 mot 1
t = d.pas(b, tg + 0.2, rec(d, 'b1', tg + 1.4), 1.2); d.mv('g1', t - 0.6, t + 0.3, (56, 70))
t = d.pas(b, t + 0.2, rec(d, 'b0', t + 0.9)); tg2 = shoot(d, b, t + 0.1, (44, 101)); d.mv('mg', t - 0.2, tg2, (46, 96)); tg2 = catch(d, b, tg2, 'mg', 0.4)
d.mv('g2', tg2 - 0.4, tg2 + 1.8, (62, 34)); d.mv('g3', tg2 - 0.4, tg2 + 1.8, (74, 42)); d.mv('g1', tg2 - 0.2, tg2 + 1.8, (44, 40))   # gult kontrar 3 mot 2
d.mv('b0', tg2, tg2 + 2.0, (46, 30)); d.mv('b1', tg2, tg2 + 2.0, (60, 26))
t = d.pas(b, tg2 + 0.2, rec(d, 'g1', tg2 + 1.4), 1.2); t = d.pas(b, t + 0.2, rec(d, 'g3', t + 1.0))
tg3 = shoot(d, b, t + 0.1, (56, -1)); d.mv('mb', t - 0.2, tg3, (52, 4)); hide(d, b, tg3 + 0.3)
d.mv('b2', tg3 - 1.0, tg3 + 1.0, (74, 50)); d.mv('b0', tg3, tg3 + 1.2, (36, 52))
fp = [(0, 'Utkast framför löpande medspelare', 'Gul avslutar mot blått lags mål.'),
      (tg - 0.2, 'Blått kontrar direkt 2 mot 1', 'Löpning med hög fart.'),
      (tg2 - 0.2, 'Gult kontrar 3 mot 2', 'Utmana och skapa numerära överlägen.'),
      (tg3 - 0.2, 'Sedan blått 4 mot 3', 'Bollhållaren söker en central position.')]
finish(d, 'svb35779', 'futsal-kontringar-u13-v2-svb35779', ['Futsal – Kontringar', 'U13+'], '2 målvakter, 7 utespelare · Plan 40 × 20 m', fp, 'KONTRING',
       [('box', 22, 0, 78, 100)], [lab(tg - 0.4, tg + 0.6, (66, 8), 'RÄDDAD'), lab(tg2 - 0.4, tg2 + 0.6, (32, 92), 'RÄDDAD'), lab(tg3, tg3 + 1.2, (36, 8), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb35786 Futsal – Kontring och avslut ============
# En spelare löper längs kanten. Mv1 kastar ut framför honom; han tar emot och avslutar mot Mv2. Direkt kastar en
# utespelare vid andra målet en ny boll till Mv2, som kastar ut till en löpare på andra kanten som avslutar mot Mv1.
d = Drill(); d.p('m1', 'MV1', FMV, (50, 96)); d.p('m2', 'MV2', FMV, (50, 4))
for k in range(3): d.p(f'a{k}', '', B, (14, 74 + 7 * k))
for k in range(3): d.p(f'c{k}', '', GUL, (86, 26 - 7 * k))
b = d.newball(rec(d, 'm1', 0))
d.mv('a0', 0.2, 2.1, (24, 34)); t = d.pas(b, 0.6, rec(d, 'a0', 2.1), 1.5); t = drive(d, b, 'a0', t, (34, 22), 12)
tg = shoot(d, b, t + 0.1, (56, -1)); d.mv('m2', t - 0.2, tg, (53, 4)); hide(d, b, tg + 0.3)
b2 = d.newball((200, 200)); show(d, b2, tg + 0.1, rec(d, 'c2', tg + 0.1)); t = d.pas(b2, tg + 0.2, rec(d, 'm2', tg + 0.9), 0.7)   # ny boll till Mv2
d.mv('c0', tg, t + 1.5, (74, 64)); t2 = d.pas(b2, t + 0.1, rec(d, 'c0', t + 1.5), 1.4); t2 = drive(d, b2, 'c0', t2, (66, 78), 12)
tg2 = shoot(d, b2, t2 + 0.1, (44, 101)); d.mv('m1', t2 - 0.2, tg2, (47, 96)); tg2 = catch(d, b2, tg2, 'm1', 0.4)
d.mv('a1', tg2 - 1.6, tg2, (20, 52)); t3 = d.pas(b2, tg2 + 0.1, rec(d, 'a1', tg2 + 1.1), 1.0)                                # fångar – direkt utkast
d.mv('a1', t3, t3 + 0.2, (22, 48)); t3 = drive(d, b2, 'a1', t3, (32, 26), 14); tg3 = shoot(d, b2, t3 + 0.1, (44, -1)); d.mv('m2', t3 - 0.2, tg3, (47, 4)); hide(d, b2, tg3 + 0.3)
d.mv('a0', tg, tg + 2.6, (92, 34)); d.mv('c0', tg2, tg2 + 2.4, (14, 96))
fp = [(0, 'Mv1 kastar ut mot ytan framför löparen', 'Som tar emot och avslutar mot Mv2.'),
      (tg - 0.2, 'Ny boll till Mv2 direkt', 'Mv2 kastar ut till löparen på andra kanten.'),
      (tg2 - 0.4, 'Fångar Mv1 avslutet – direkt utkast', 'Tajmning och precision i utkast och löpning.'),
      (tg3 - 0.4, 'Kast mot ytan framför medspelaren', 'God bollmottagning i fart.')]
finish(d, 'svb35786', 'futsal-kontring-och-avslut-u13-v2-svb35786', ['Futsal – Kontring och avslut', 'U13+'], '2 målvakter, 10 utespelare · Plan 28 × 20 m', fp, 'KONTRING',
       [('box', 10, 0, 90, 100)], [lab(tg, tg + 1.2, (66, 8), 'MÅL'), lab(tg2 - 0.4, tg2 + 0.6, (32, 92), 'FÅNGAD'), lab(tg3, tg3 + 1.2, (32, 8), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb35793 Futsal – Spelvändningar ============
# 4 mot 4 med 4 jokrar, en vid varje sida. En passning till en joker ska spelas till en annan i samma lag.
# Poäng när en spelare får passning från en joker och passar till jokern på motsatt sida.
d = Drill(); BX = (16, 16, 84, 84)
d.p('jn', 'J', WHITE, (50, 11)); d.p('js', 'J', WHITE, (50, 89)); d.p('jv', 'J', WHITE, (11, 50)); d.p('jo', 'J', WHITE, (89, 50))
team(d, 'b', B, [(30, 30), (66, 28), (34, 66), (70, 70)], [''] * 4); team(d, 'g', GUL, [(44, 38), (58, 44), (42, 60), (60, 62)], [''] * 4)
b = d.newball(rec(d, 'b2', 0))
t = d.pas(b, 0.4, rec(d, 'jv', 1.2)); d.mv('g2', 0.6, t + 0.3, (36, 58))                                                   # till jokern
d.mv('b0', t - 0.6, t + 0.4, (28, 38)); t = d.pas(b, t + 0.2, rec(d, 'b0', t + 1.0)); tj = t                              # jokern till en annan i laget
d.mv('g0', t - 0.4, t + 0.6, (34, 40)); d.mv('b1', t - 1.0, t + 0.3, (64, 36))
t = d.pas(b, t + 0.2, rec(d, 'jo', t + 1.3), 1.1); tp = t                                                                 # till motsatt joker: poäng
d.mv('b3', t - 0.6, t + 0.4, (70, 60)); t = d.pas(b, t + 0.2, rec(d, 'b3', t + 1.0)); d.mv('g3', t - 0.6, t + 0.3, (64, 62))
tw = win(d, b, 'g3', 'b3', t + 0.5, 0.5)                                                                                  # gult erövrar
d.mv('jn', tw - 0.2, tw + 0.4, (56, 11)); t = d.pas(b, tw + 0.2, rec(d, 'jn', tw + 1.2), 1.0)
d.mv('g1', t - 0.8, t + 0.3, (56, 30)); t = d.pas(b, t + 0.2, rec(d, 'g1', t + 0.9)); d.mv('b1', t - 0.6, t + 0.4, (60, 38))
t = d.pas(b, t + 0.2, rec(d, 'js', t + 1.6), 1.4); tp2 = t
fp = [(0, '4 mot 4 med 4 jokrar', 'En joker vid varje sida av planen.'),
      (tj - 0.8, 'Jokern passar till en annan spelare i laget', 'Skapa trianglar. Mottagning i fart.'),
      (tj + 0.4, 'Vänd på spelet – till motsatt joker', 'Högt bolltempo. Poäng!'),
      (tw - 0.2, 'Gult erövrar – samma regler', 'Skapa yta för medspelarna.')]
finish(d, 'svb35793', 'futsal-spelvandningar-u13-v2-svb35793', ['Futsal – Spelvändningar', 'U13+'], '12 utespelare · Plan 20 × 20 m · 4 jokrar', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], [lab(tp, tp + 1.2, (80, 38), '+1 POÄNG'), lab(tp2, tp2 + 1.2, (64, 92), '+1 POÄNG'), lab(tw, tw + 1.0, (76, 70), 'BRYTNING')])

# ============ svb35799 Futsal – Screen ============
# Bollhållaren passar till en medspelare, följer passningen och screenar försvarsspelaren.
# Den nye bollhållaren tar emot och spelar vidare. Anfallsspelarna byter led.
d = Drill(); BX = (26, 4, 74, 96)
for k in range(3): d.p(f'a{k}', '', B, (36, 84 + 5 * k - 5))
for k in range(2): d.p(f'c{k}', '', B, (64, 84 + 5 * k - 5))
d.p('f', 'F', GUL, (62, 56)); d.p('f2', 'F', GUL, (40, 30))
b = d.newball(rec(d, 'a0', 0))
d.mv('c0', 0.2, 1.0, (62, 68)); t = d.pas(b, 0.4, rec(d, 'c0', 1.1), 0.7)                                                 # passa
d.mv('a0', t - 0.4, t + 0.6, (58, 62)); d.mv('f', t - 0.2, t + 0.6, (64, 58))                                            # följ passningen och screena
t = drive(d, b, 'c0', t + 0.4, (48, 52), 10); d.mv('f', t - 1.0, t, (61, 55)); d.mv('a0', t - 1.0, t, (56, 59))          # förbi på andra sidan
t = drive(d, b, 'c0', t, (42, 40), 10); d.mv('f2', t - 1.2, t, (42, 34))
d.mv('a1', t - 0.6, t + 0.4, (36, 64)); t = d.pas(b, t + 0.1, rec(d, 'a1', t + 0.9))                                     # spelar vidare
d.mv('c0', t - 0.6, t + 1.6, (36, 96)); d.mv('a0', t - 0.4, t + 1.8, (64, 94)); d.mv('f', t - 0.4, t + 1.0, (62, 56))     # byter led
d.mv('f2', t, t + 0.8, (40, 30)); hide(d, b, t + 0.3)
T2 = t + 1.0; b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'c1', T2))
d.mv('a1', T2 - 0.6, T2 + 0.4, (38, 72)); d.mv('a2', T2 - 0.4, T2 + 0.4, (36, 79))
d.mv('a2', T2 + 0.2, T2 + 1.0, (38, 66)); t = d.pas(b2, T2 + 0.4, rec(d, 'a2', T2 + 1.1), 0.7)
d.mv('c1', t - 0.4, t + 0.6, (42, 60)); d.mv('f', t - 0.6, t + 0.4, (47, 56)); d.mv('f', t + 0.4, t + 0.8, (46, 56))      # screen igen
t = drive(d, b2, 'a2', t + 0.4, (56, 46), 10); d.mv('f', t - 1.0, t, (50, 52)); d.mv('c1', t - 1.0, t, (45, 57))
fp = [(0, 'Passa till medspelaren', 'Följ passningen.'),
      (1.0, 'Screena försvarsspelaren', '”Först in i ytan” vid screening.'),
      (2.0, 'Den nye bollhållaren spelar vidare', 'Flytta bollen med fotsulan, bort från motspelaren.'),
      (T2 - 0.6, 'Anfallsspelarna byter led', 'Tajmning mellan screening och fint.')]
finish(d, 'svb35799', 'futsal-screen-u16-v2-svb35799', ['Futsal – Screen', 'U16+'], '8 spelare · Yta 10 × 20 m · Bollar och västar', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], [lab(1.2, 2.6, (76, 60), 'SCREEN'), lab(T2 + 1.4, T2 + 2.6, (30, 56), 'SCREEN')])

# ============ svb35807 Futsal – Dummy runs ============
# En spelare gör en dummy run. Bollhållaren passar precis innan medspelaren är klar med sin dummy run. Medspelaren tar
# emot, den tidigare bollhållaren ställer sig sist i ledet. Övningen fortsätter från andra sidan.
d = Drill(); BX = (40, 6, 60, 94)
for k in range(3): d.p(f'n{k}', '', B, (50, 14 + 7 * k))
for k in range(3): d.p(f's{k}', '', GUL, (50, 86 - 7 * k))
b = d.newball(rec(d, 'n0', 0))
d.mv('s0', 0.3, 1.1, (50, 62)); d.mv('s0', 1.1, 1.7, (55, 70))                                                          # dummy run: framåt – tillbaka
t = d.pas(b, 1.3, rec(d, 's0', 2.2), 0.9); d.mv('s0', 1.7, 2.2, (52, 66))                                                # passen precis innan
t = drive(d, b, 's0', t + 0.1, (50, 58), 8); d.mv('n0', 1.6, 3.6, (52, 6)); d.mv('n0', 3.6, 4.2, (50, 35))                 # sist i ledet
for k in (1, 2): d.mv(f'n{k}', 1.8, 2.6, (50, 14 + 7 * (k - 1)))
d.mv('n1', t - 0.4, t + 0.4, (50, 38)); d.mv('n1', t + 0.4, t + 1.0, (45, 30))                                           # dummy run från andra sidan
t2 = d.pas(b, t + 0.6, rec(d, 'n1', t + 1.5), 0.9); d.mv('n1', t + 1.0, t + 1.5, (48, 34))
t2 = drive(d, b, 'n1', t2 + 0.1, (50, 42), 8); d.mv('s0', t, t + 2.0, (56, 96)); d.mv('s0', t + 2.0, t + 2.6, (50, 65))
for k in (1, 2): d.mv(f's{k}', t + 0.2, t + 1.0, (50, 86 - 7 * (k - 1)))
d.mv('s1', t2 - 0.6, t2 + 0.2, (50, 64)); d.mv('s1', t2 + 0.2, t2 + 0.8, (45, 72))
t3 = d.pas(b, t2 + 0.4, rec(d, 's1', t2 + 1.3), 0.9); d.mv('s1', t2 + 0.8, t2 + 1.3, (48, 68))
t3 = drive(d, b, 's1', t3 + 0.1, (50, 60), 8); d.mv('n1', t2, t2 + 2.2, (44, 6))
fp = [(0, 'Dummy run', 'En spelare gör en löpning för att skapa yta.'),
      (1.2, 'Passa precis innan dummy run är klar', 'Tajmning i förhållande till bollhållaren.'),
      (2.4, 'Bollhållaren ställer sig sist i ledet', 'Övningen fortsätter från andra sidan.'),
      (t2 - 0.4, 'Tempoväxling', 'Ta emot i fart.')]
finish(d, 'svb35807', 'futsal-dummy-runs-u11-v2-svb35807', ['Futsal – Dummy runs', 'U11+'], '6 spelare · Yta 5 × 20 m · Bollar', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], [lab(0.6, 1.8, (66, 64), 'DUMMY RUN'), lab(t - 0.2, t + 1.2, (66, 34), 'DUMMY RUN')])

# ============ svb35673 Futsal MV – Passning och räddning ============
# Mv1 i mitten av målet förflyttar sig till ena stolpen. Mv2 passar till Mv1 som spelar tillbaka med ett tillslag.
# Mv2 tar emot med sulan och flyttar bollen i sidled. Mv1 förflyttar sig till andra delen av målet; tränaren skjuter
# och Mv1 räddar. Målvakterna byter uppgift. Alternativ: rädda bara med händerna eller fötterna.
d = Drill(); d.p('m1', 'MV1', FMV, (50, 14)); d.p('m2', 'MV2', B, (50, 50)); d.p('t', 'T', T_COL, (64, 62))
b = d.newball(rec(d, 'm2', 0)); bt = d.newball((200, 200))
d.mv('m1', 0.3, 0.9, (40, 14)); t = d.pas(b, 0.8, rec(d, 'm1', 1.5), 0.7); t = d.pas(b, t + 0.05, rec(d, 'm2', t + 0.8), 0.7)   # tillbakaspel med ett tillslag
t = drive(d, b, 'm2', t + 0.1, (58, 50), 8); hide(d, b, t + 0.6); d.mv('m2', t + 0.6, t + 1.2, (34, 52))                     # sulan, i sidled
show(d, bt, t, rec(d, 't', t)); d.mv('m1', t - 0.2, t + 0.5, (58, 14))                                                       # förflytta till andra delen
tr = d.pas(bt, t + 0.4, rec(d, 'm1', t + 0.9), 0.5); d.mv('m1', t + 0.5, tr, (60, 14)); tr = catch(d, bt, tr, 'm1', 0.6); hide(d, bt, tr + 0.2)
T2 = tr + 0.4; d.mv('m1', T2, T2 + 1.6, (50, 50)); d.mv('m2', T2, T2 + 1.6, (50, 14))                                       # byt uppgift
b3 = d.newball((200, 200)); show(d, b3, T2 + 1.7, rec(d, 'm1', T2 + 1.7)); bt2 = d.newball((200, 200))
d.mv('m2', T2 + 1.8, T2 + 2.4, (60, 14)); t = d.pas(b3, T2 + 2.3, rec(d, 'm2', T2 + 3.0), 0.7); t = d.pas(b3, t + 0.05, rec(d, 'm1', t + 0.8), 0.7)
t = drive(d, b3, 'm1', t + 0.1, (42, 50), 8); hide(d, b3, t + 0.6)
show(d, bt2, t, rec(d, 't', t)); d.mv('m2', t - 0.2, t + 0.5, (40, 14))
tr2 = d.pas(bt2, t + 0.4, (38, 14), 0.5); d.mv('m2', t + 0.5, tr2, (39, 15)); tr2 = d.pas(bt2, tr2, (22, 26), 0.5); hide(d, bt2, tr2 + 0.2)   # fotparad
fp = [(0, 'Mv1 förflyttar sig till ena stolpen', 'Mv2 passar – tillbakaspel med ett tillslag.'),
      (1.8, 'Mv2 tar emot med sulan', 'Och flyttar bollen något i sidled.'),
      (2.8, 'Förflytta dig – tränaren skjuter', 'Sidledsförflyttning med snabba steg.'),
      (T2, 'Målvakterna byter uppgift', 'Alternativ: rädda bara med händerna eller fötterna.')]
finish(d, 'svb35673', 'futsal-mv-passning-och-raddning-u9-u15-v2-svb35673', ['Futsal MV – Passning och räddning', 'U9–U15'], '2 målvakter och målvaktstränare · Yta 7 × 7 m · 1 mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 20, 6, 80, 80), ('ugoal', 50, 8, 'up')], [lab(tr - 0.4, tr + 0.8, (76, 10), 'RÄDDAD'), lab(tr2 - 0.4, tr2 + 0.8, (24, 10), 'RÄDDAD')])

if __name__ == "__main__": render(C, sys.argv)
