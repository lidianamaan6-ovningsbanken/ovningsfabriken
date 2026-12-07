# Handgjorda SvFF-filmer, omgång 3 – följer SvFF:s bild och anvisningar.
from hand_bas import *

# ============ svb89743 Ö3 – Färdighetsövning 2 – Blockera avslut vid frilägen ============
# Tränaren passar mot mål. X1 löper i djupled och avslutar, Mv1 rör sig framåt och blockerar. Sedan X2 mot Mv2.
d = Drill(); d.p('m1', 'MV1', MVC, (50, 8)); d.p('m2', 'MV2', MVC, (80, 4)); d.p('t', 'T', T_COL, (34, 76))
d.p('x1', 'X1', B, (64, 76)); d.p('x2', 'X2', B, (66, 86))
b = d.newball(rec(d, 't', 0)); t = d.pas(b, 0.4, (48, 34), 1.2); d.mv('x1', 0.5, t, (50, 36)); d.mv('m1', t - 0.8, t + 0.3, (49, 24))
d.carry(b, 'x1', t, t + 0.2); tb = block(d, b, t + 0.3, 'm1', (24, 20)); hide(d, b, tb + 0.2)
d.mv('m1', tb, tb + 1.4, (80, 4)); d.mv('m2', tb - 0.2, tb + 1.2, (50, 8)); d.mv('x1', tb, tb + 2.0, (70, 92)); d.mv('x2', tb, tb + 0.8, (64, 76))
b2 = d.newball((200, 200)); show(d, b2, tb + 1.0, rec(d, 't', tb + 1.0)); t = d.pas(b2, tb + 1.2, (54, 32), 1.2)
d.mv('x2', tb + 1.3, t, (55, 34)); d.mv('m2', t - 0.8, t + 0.3, (53, 22)); d.carry(b2, 'x2', t, t + 0.2)
tb2 = block(d, b2, t + 0.3, 'm2', (78, 22)); hide(d, b2, tb2 + 0.2)
fp = [(0, 'Tränaren passar bollen mot mål', 'X1 löper i djupled och avslutar.'),
      (1.2, 'Mv1 rör sig framåt och blockerar', 'Kom nära, böj knäna, benen ihop, armarna längs kroppen.'),
      (tb + 0.6, 'Nästa: X2 mot Mv2', 'Starta några meter framför mållinjen.'),
      (tb2 + 0.2, 'Byt efter fyra upprepningar', 'Per målvakt.')]
finish(d, 'svb89743', 'o3-fardighetsovning-2-blockera-avslut-vid-frilagen-v2-svb89743', ['Färdighetsövning 2', 'Blockera avslut vid frilägen'], 'Fyra målvakter och tränare · Yta 20 × 25 m · Ett mål · Koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 12, 0, 88, 62)], [lab(tb - 0.4, tb + 0.8, (30, 30), 'BLOCK'), lab(tb2 - 0.4, tb2 + 0.8, (70, 30), 'BLOCK')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96611 Ö5 – Spelövning 1 – Skott ============
# 3 mot 1 på respektive planhalva. Lagen avslutar från egen planhalva. Medspelaren på motståndarnas halva får avsluta
# om hen erövrar bollen eller tar en retur. Progression: spela till medspelaren på motståndarnas halva – närskott/friläge.
d = Drill(); d.p('mt', 'MV', R, (50, 4)); d.p('mb', 'MV', B, (50, 96))
team(d, 'b', B, [(28, 70), (54, 64), (74, 78)], ['O'] * 3); d.p('bf', 'O', B, (34, 30))
team(d, 'r', R, [(26, 26), (60, 34), (76, 20)], ['X'] * 3); d.p('rf', 'X', R, (58, 74))
b = d.newball(rec(d, 'b0', 0))
d.mv('b1', 0.2, 1.0, (50, 60)); t = d.pas(b, 0.4, rec(d, 'b1', 1.0)); d.mv('rf', 0.4, t + 0.2, (54, 68))
d.mv('b2', t - 0.6, t + 0.3, (70, 62)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 0.8))
ts = d.pas(b, t + 0.2, rec(d, 'mt', t + 0.9), 0.8); d.mv('mt', t, ts, (54, 5))                  # skott från egen planhalva
d.mv('bf', ts - 0.8, ts + 0.3, (42, 14)); tr = d.pas(b, ts, rec(d, 'bf', ts + 0.4), 0.4)        # retur – medspelaren avslutar
tg = shoot(d, b, tr + 0.1, (42, -1)); hide(d, b, tg + 0.3)
T2 = tg + 0.5; b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'r1', T2))                    # röda anfaller
t = d.pas(b2, T2 + 0.2, rec(d, 'r2', T2 + 0.9)); d.mv('bf', T2, t + 0.2, (66, 24))
ts2 = d.pas(b2, t + 0.2, rec(d, 'mb', t + 1.0), 0.8); d.mv('mb', t, ts2, (54, 95)); ts2 = catch(d, b2, ts2, 'mb', 0.6)
TP = ts2 + 0.3; d.carry(b2, 'mb', TP, TP + 0.3); t = d.pas(b2, TP + 0.4, rec(d, 'b0', TP + 1.1))   # progression
d.mv('bf', t - 0.6, t + 0.8, (46, 26)); t = d.pas(b2, t + 0.2, rec(d, 'bf', t + 1.2), 1.0); d.mv('r0', t - 0.8, t, (40, 30))
t = drive(d, b2, 'bf', t, (52, 14), 12); tg2 = shoot(d, b2, t + 0.1, (58, -1)); hide(d, b2, tg2 + 0.3); d.mv('mt', t - 0.6, tg2, (46, 6))
fp = [(0, '3 mot 1 på varje planhalva', 'Lagen avslutar med skott från egen planhalva.'),
      (ts - 0.6, 'Retur? Medspelaren får avsluta', 'Också om hen erövrar bollen på motståndarnas halva.'),
      (T2, 'Målvakten styr medspelarna', 'Anpassa positionen till boll, med- och motspelare.'),
      (TP, 'Progression: spela fram till medspelaren', 'Närskott eller friläge – de bakre får följa med.')]
finish(d, 'svb96611', 'o5-spelovning-1-skott-v2-svb96611', ['Spelövning 1', 'Skott – 3 mot 1 per halva'], 'Två målvakter, sex utespelare · Plan 20 × 20 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 12, 0, 88, 100), ('line', [(12, 50), (88, 50)])], [lab(tg, tg + 1.2, (40, 12), 'MÅL'), lab(ts2 - 0.6, ts2 + 0.6, (66, 88), 'FÅNGAD'), lab(tg2, tg2 + 1.2, (60, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96613 Ö6 – Spelövning 2 – Skott ============
# Spel 4 mot 4 (tre utespelare och målvakt per lag). Avsluta så ofta som möjligt när det finns lägen på motståndarnas halva.
d = Drill(); d.p('mt', 'MV', R, (50, 4)); d.p('mb', 'MV', B, (50, 96))
team(d, 'b', B, [(30, 66), (66, 58), (56, 40)], ['O'] * 3); team(d, 'r', R, [(36, 34), (66, 30), (44, 58)], ['X'] * 3)
b = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (60, 44)); t = d.pas(b, 0.4, rec(d, 'b2', 1.0), 0.6); d.mv('r1', 0.6, t + 0.4, (62, 36))
t = drive(d, b, 'b2', t + 0.1, (52, 36), 10); ts = d.pas(b, t + 0.1, rec(d, 'mt', t + 0.7), 0.6); d.mv('mt', t - 0.3, ts, (48, 5))   # avslut direkt
ts = catch(d, b, ts, 'mt', 0.6); d.mv('r0', ts - 0.8, ts, (30, 30))
t = d.pas(b, ts + 0.1, rec(d, 'r0', ts + 0.9), 0.8); d.mv('r2', t - 0.8, t + 0.4, (40, 62)); t = d.pas(b, t + 0.2, rec(d, 'r2', t + 1.0), 0.8)
d.mv('b0', t - 0.8, t + 0.2, (36, 70)); tg = shoot(d, b, t + 0.1, (58, 101)); hide(d, b, tg + 0.3); d.mv('mb', t - 0.4, tg, (46, 95))
d.mv('b1', ts, tg, (62, 64)); d.mv('b2', ts, tg, (54, 52))
T2 = tg + 0.5; b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'mb', T2))
t = d.pas(b2, T2 + 0.2, rec(d, 'b1', T2 + 1.0), 0.8); d.mv('b1', T2, t, (66, 56)); t = drive(d, b2, 'b1', t + 0.1, (64, 42), 10)
ts2 = d.pas(b2, t + 0.1, rec(d, 'mt', t + 0.7), 0.6); d.mv('mt', t - 0.3, ts2, (56, 5)); d.mv('r1', t - 1.0, t, (62, 34))
ts2 = d.pas(b2, ts2, (80, 2), 0.5); hide(d, b2, ts2 + 0.2)
fp = [(0, 'Spel 4 mot 4', 'Avsluta så ofta det finns lägen på motståndarnas halva.'),
      (1.6, 'Målvakten: anpassa positionen', 'Till bollen, medspelarna och motspelarna.'),
      (ts + 0.2, 'Snabb omställning – nytt avslut', 'Styr medspelarna så att de täcker eller blockerar.'),
      (T2, 'Skjut igen när läget finns', 'Fånga, kasta dig, palma eller benparad.')]
finish(d, 'svb96613', 'o6-spelovning-2-skott-v2-svb96613', ['Spelövning 2', 'Skott – 4 mot 4'], 'Två målvakter, sex utespelare · Plan 25 × 15 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 18, 0, 82, 100), ('line', [(18, 50), (82, 50)])], [lab(ts - 0.6, ts + 0.6, (62, 12), 'FÅNGAD'), lab(tg, tg + 1.2, (58, 88), 'MÅL'), lab(ts2 - 0.4, ts2 + 0.8, (70, 12), 'PALMING')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96618 Ö1 – Förberedelseträning – Djupledsspel och frilägen ============
# Tränaren spelar i djupled mot Mv1 som löper mot bollen och fångar. Når målvakten bollen utanför straffområdet passar hen
# till Mv3, som rör sig utanför straffområdet. Därefter är Mv2 målvakt.
d = Drill(); d.p('m1', 'MV1', MVC, (50, 8)); d.p('m2', 'MV2', MVC, (82, 4)); d.p('t', 'T', T_COL, (36, 60)); d.p('m3', 'MV3', MVC, (68, 40))
b = d.newball(rec(d, 't', 0)); t = d.pas(b, 0.4, (48, 14), 1.1); d.mv('m1', 0.6, t, (48, 13)); t = catch(d, b, t, 'm1', 0.6)   # i straffområdet – fånga
t = d.pas(b, t + 0.1, rec(d, 't', t + 1.0), 0.9); d.mv('m1', t - 0.4, t + 0.6, (50, 8))
d.mv('m3', t - 0.6, t + 1.0, (76, 34)); t = d.pas(b, t + 0.4, (54, 30), 1.1); d.mv('m1', t - 1.0, t, (53, 28))    # utanför straffområdet
d.carry(b, 'm1', t, t + 0.3); t = d.pas(b, t + 0.4, rec(d, 'm3', t + 1.0)); tp = t                                 # tar emot och passar Mv3
d.mv('m1', tp, tp + 1.4, (82, 4)); d.mv('m2', tp - 0.4, tp + 1.0, (50, 8)); d.mv('m3', tp, tp + 1.2, (30, 38))
d.carry(b, 'm3', tp, tp + 1.2); t = d.pas(b, tp + 1.3, rec(d, 't', tp + 2.0))
t = d.pas(b, t + 0.3, (46, 22), 1.0); d.mv('m2', t - 0.9, t, (46, 21)); t = catch(d, b, t, 'm2', 0.6)
fp = [(0, 'Tränaren spelar i djupled mot Mv1', 'Mv1 löper mot bollen och fångar den.'),
      (2.4, 'Utanför straffområdet: spela med fötterna', 'Ta emot och passa till Mv3, som rör sig utanför.'),
      (tp + 0.2, 'Därefter är Mv2 målvakt', 'Starta några meter framför mållinjen.'),
      (t - 1.6, 'Fånga i steget', 'Det ena benet framför det andra.')]
finish(d, 'svb96618', 'o1-forberedelsetraning-djupledsspel-och-frilagen-v2-svb96618', ['Förberedelseträning', 'Djupledsspel och frilägen'], 'Tre målvakter och tränare · Yta 20 × 20 m · Ett mål · Koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [], [lab(1.4, 2.4, (64, 14), 'FÅNGAD'), lab(tp - 0.6, tp + 0.6, (60, 40), 'PASS TILL MV3')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96686 Ö4 – Färdighetsövning 3 – Skott ============
# Bollhållarna spelar vägg med medspelarna och avslutar mot mål. Efter avslut sist i ledet på motsatt sida.
d = Drill(); d.p('mv', 'MV', MVC, (50, 5)); d.p('m2', 'MV', MVC, (50, 44)); d.p('m3', 'MV', MVC, (88, 4))
d.p('v1', 'X', R, (36, 24)); d.p('v2', 'X', R, (64, 24))
for k in range(3): d.p(f'l{k}', '', B, (10 + 3 * k, 6 + 5 * k)); d.p(f'r{k}', '', B, (80 + 4 * k, 40 + 6 * k))
b = d.newball(rec(d, 'l0', 0))
t = drive(d, b, 'l0', 0.4, (24, 24), 12); t = d.pas(b, t + 0.1, rec(d, 'v1', t + 0.6)); d.mv('l0', t - 0.4, t + 0.6, (36, 32))
t = d.pas(b, t + 0.1, rec(d, 'l0', t + 0.6)); d.mv('mv', t - 0.4, t + 0.3, (46, 5)); tg = d.pas(b, t + 0.1, rec(d, 'mv', t + 0.6), 0.5)
tg = catch(d, b, tg, 'mv', 0.6); hide(d, b, tg + 0.2)
d.mv('l0', tg, tg + 2.6, (92, 58))                                                                # sist i ledet på motsatt sida
for k in (1, 2): d.mv(f'l{k}', tg, tg + 0.8, (10 + 3 * (k - 1), 6 + 5 * (k - 1)))
b2 = d.newball(rec(d, 'r0', 0)); t = drive(d, b2, 'r0', tg + 0.3, (74, 32), 12); t = d.pas(b2, t + 0.1, rec(d, 'v2', t + 0.6)); d.mv('r0', t - 0.4, t + 0.6, (62, 32))
t = d.pas(b2, t + 0.1, rec(d, 'r0', t + 0.6)); d.mv('mv', t - 0.4, t + 0.3, (56, 5)); tg2 = d.pas(b2, t + 0.1, (61, 3), 0.5)
d.mv('mv', tg2 - 0.4, tg2, (60, 5)); tg2 = catch(d, b2, tg2, 'mv', 0.5); hide(d, b2, tg2 + 0.2)
d.mv('r0', tg2, tg2 + 2.4, (19, 16))
b3 = d.newball((200, 200)); show(d, b3, tg2 + 0.3, rec(d, 'l1', tg2 + 0.3))
t = drive(d, b3, 'l1', tg2 + 0.4, (24, 24), 12); t = d.pas(b3, t + 0.1, rec(d, 'v1', t + 0.6)); d.mv('l1', t - 0.4, t + 0.6, (36, 32))
t = d.pas(b3, t + 0.1, rec(d, 'l1', t + 0.6)); d.mv('mv', t - 0.4, t + 0.3, (45, 5)); tg3 = d.pas(b3, t + 0.1, (39, 3), 0.5)
d.mv('mv', tg3 - 0.4, tg3, (40, 5)); tg3 = catch(d, b3, tg3, 'mv', 0.5); hide(d, b3, tg3 + 0.2)
fp = [(0, 'Spela vägg och avsluta', 'Bollhållaren spelar med väggspelaren och skjuter.'),
      (tg - 0.8, 'Fånga lägre och högre bollar', 'Händerna under bollen – eller möt bollen framför kroppen.'),
      (tg + 0.2, 'Sist i ledet på motsatt sida', 'Nu avslutar nästa från andra hållet.'),
      (tg2 - 0.6, 'Byt målvakt, väggspelare och sida', 'Kasta dig, palma eller benparad när det behövs.')]
finish(d, 'svb96686', 'o4-fardighetsovning-3-skott-v2-svb96686', ['Färdighetsövning 3', 'Skott – väggspel och avslut'], 'Tre målvakter, tio utespelare · Yta 25 × 20 m · Två mål · Koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 30, 0, 70, 40)], [lab(tg - 0.6, tg + 0.6, (66, 12), 'FÅNGAD'), lab(tg2 - 0.6, tg2 + 0.6, (36, 12), 'FÅNGAD')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96687 Ö5 – Spelövning 1 – Skott ============
# Mv1 spelar in bollen i mittzonen till en joker, som spelar in den i anfallszonen: 3 mot 3. Bryter lag O spelar de till
# den andra jokern i mittzonen och spelet vänder mot lag O:s anfallszon, där den jokern får delta.
d = Drill(); Z1, Z2 = 34, 66
d.p('m3', 'MV3', MVC, (50, 4)); d.p('m2', 'MV2', MVC, (50, 96)); d.p('m1', 'MV1', MVC, (95, 50))
d.p('j1', 'J', WHITE, (36, 50)); d.p('j2', 'J', WHITE, (64, 50))
team(d, 'xt', R, [(30, 22), (52, 26), (72, 20)], ['X'] * 3); team(d, 'ot', B, [(38, 14), (60, 14), (44, 28)], ['O'] * 3)
team(d, 'ob', B, [(30, 78), (52, 74), (70, 80)], ['O'] * 3); team(d, 'xb', R, [(38, 86), (62, 86), (54, 72)], ['X'] * 3)
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'j2', 1.2))
d.mv('xt2', t - 0.6, t + 0.3, (74, 26)); t = d.pas(b, t + 0.2, rec(d, 'xt2', t + 0.9))           # joker spelar in i anfallszonen
d.mv('xt1', t - 0.6, t + 0.3, (54, 20)); t = d.pas(b, t + 0.2, rec(d, 'xt1', t + 0.8)); d.mv('ot1', t - 0.8, t, (56, 12))
ts = d.pas(b, t + 0.1, rec(d, 'm3', t + 0.6), 0.5); d.mv('m3', t - 0.3, ts, (52, 5)); ts = catch(d, b, ts, 'm3', 0.6); hide(d, b, ts + 0.2)
T2 = ts + 0.4; b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'm1', T2))                       # ny boll – O bryter
t = d.pas(b2, T2 + 0.2, rec(d, 'j2', T2 + 1.0)); t = d.pas(b2, t + 0.2, rec(d, 'xt0', t + 0.9))
d.mv('ot2', t - 0.6, t + 0.4, (32, 26)); tw = win(d, b2, 'ot2', 'xt0', t + 0.5, 0.5)
d.mv('j1', tw - 0.4, tw + 0.4, (40, 46)); t = d.pas(b2, tw + 0.2, rec(d, 'j1', tw + 0.9))            # till andra jokern
t = drive(d, b2, 'j1', t + 0.1, (44, 70), 12); d.mv('ob0', t - 0.6, t + 0.4, (30, 84))              # spelet vänder – jokern deltar
t = d.pas(b2, t + 0.1, rec(d, 'ob0', t + 0.8)); tg = shoot(d, b2, t + 0.1, (44, 101)); hide(d, b2, tg + 0.3); d.mv('m2', t - 0.4, tg, (54, 95))
fp = [(0, 'Mv1 spelar in till en joker i mittzonen', 'Jokern spelar in bollen i anfallszonen.'),
      (1.6, '3 mot 3 i anfallszonen', 'Målvakten styr medspelarna att täcka eller blockera.'),
      (tw - 0.2, 'Lag O bryter – till andra jokern', 'Spelet vänder mot lag O:s anfallszon.'),
      (tg - 1.2, 'Jokern deltar i anfallet', 'Fånga tidigt, kasta dig, palma eller benparad.')]
finish(d, 'svb96687', 'o5-spelovning-1-skott-v2-svb96687', ['Spelövning 1', 'Skott – 3 mot 3 med jokrar'], 'Tre målvakter, tio utespelare (två jokrar) · Plan 25 × 20 m · Två mål · Tre zoner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 14, 0, 86, 100), ('line', [(14, Z1), (86, Z1)]), ('line', [(14, Z2), (86, Z2)])],
       [lab(ts - 0.6, ts + 0.6, (66, 12), 'FÅNGAD'), lab(tw, tw + 1.2, (24, 34), 'BRYTNING'), lab(tg, tg + 1.2, (50, 88), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb89742 Ö2 – Färdighetsövning 1 – Blockera avslut vid frilägen ============
# Bollhållaren driver snabbt mot mål. Mv1 möter och blockerar avslutet från kort avstånd. Nästa driver mot Mv2.
# Variant: dribbling åt ett förutbestämt håll – Mv1 kastar sig och bryter. Progression: bollhållaren väljer.
d = Drill(); d.p('m1', 'MV1', MVC, (50, 8)); d.p('m2', 'MV2', MVC, (80, 4))
for k in range(3): d.p(f'x{k}', '', B, (50, 80 + 7 * k))
b = d.newball(rec(d, 'x0', 0)); t = drive(d, b, 'x0', 0.4, (50, 30), 16); d.mv('m1', t - 1.0, t + 0.2, (50, 22))
tb = block(d, b, t + 0.2, 'm1', (26, 26)); hide(d, b, tb + 0.2)
d.mv('m1', tb, tb + 1.4, (80, 4)); d.mv('m2', tb - 0.2, tb + 1.2, (50, 8)); d.mv('x0', tb, tb + 2.2, (60, 96))
d.mv('x1', tb, tb + 0.8, (50, 80)); d.mv('x2', tb, tb + 0.8, (50, 87))
b2 = d.newball((200, 200)); show(d, b2, tb + 0.8, rec(d, 'x1', tb + 0.8))
t = drive(d, b2, 'x1', tb + 1.0, (50, 32), 16); d.mv('m2', t - 1.0, t + 0.2, (50, 22))
t = drive(d, b2, 'x1', t + 0.1, (40, 24), 10); d.mv('m2', t - 0.6, t, (42, 22)); tw = win(d, b2, 'm2', 'x1', t + 0.2, 0.3); tw = catch(d, b2, tw, 'm2', 0.5)   # variant: dribbling – kasta sig
fp = [(0, 'Bollhållaren driver snabbt mot mål', 'Mv1 möter och avslutet kommer från kort avstånd.'),
      (1.4, 'Blockera avslutet', 'Nära, böj knäna, benen ihop, armarna längs kroppen.'),
      (tb + 0.4, 'Nästa driver mot Mv2', 'Variant: dribbla åt ett förutbestämt håll.'),
      (tw - 0.6, 'Följ med och kasta dig framåt mot bollen', 'Progression: bollhållaren väljer avslut eller dribbling.')]
finish(d, 'svb89742', 'o2-fardighetsovning-1-blockera-avslut-vid-frilagen-v2-svb89742', ['Färdighetsövning 1', 'Blockera avslut vid frilägen'], 'Fyra målvakter · Yta 20 × 25 m · Ett mål · Koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 12, 0, 88, 70)], [lab(tb - 0.4, tb + 0.8, (30, 34), 'BLOCK'), lab(tw - 0.4, tw + 0.8, (30, 34), 'BRUTEN')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb89741 Ö1 – Förberedelseträning – Djupledsspel och frilägen ============
# Tränaren spelar mot målet. (1) Mv1 bryter djupledspassningen och fångar. (2) Utanför straffområdet: ta emot och passa
# tränaren. Därefter Mv2. Progression (3): bollen i vinkel så att målvakten kastar sig och fångar.
d = Drill(); d.p('m1', 'MV1', MVC, (50, 8)); d.p('m2', 'MV2', MVC, (76, 4)); d.p('m3', 'MV3', MVC, (84, 4)); d.p('m4', 'MV4', MVC, (92, 4))
d.p('t', 'T', T_COL, (50, 90))
b = d.newball(rec(d, 't', 0)); t = d.pas(b, 0.4, (50, 18), 1.4); d.mv('m1', 0.8, t, (50, 17)); t = catch(d, b, t, 'm1', 0.6)   # (1)
t = d.pas(b, t + 0.1, rec(d, 't', t + 1.2), 1.1); d.mv('m1', t - 1.0, t, (50, 8))
d.mv('m1', t + 0.1, t + 1.2, (76, 4)); d.mv('m2', t, t + 1.2, (50, 8))
t = d.pas(b, t + 1.0, (62, 30), 1.4); d.mv('m2', t - 1.2, t, (61, 29)); d.carry(b, 'm2', t, t + 0.3)             # (2) utanför straffområdet
t = d.pas(b, t + 0.4, rec(d, 't', t + 1.4), 1.0); d.mv('m2', t - 0.6, t + 0.8, (50, 8)); TP = t
t = d.pas(b, TP + 0.6, (32, 14), 1.3); d.mv('m2', t - 0.8, t, (34, 13)); t = catch(d, b, t, 'm2', 0.6)            # (3) i vinkel – kasta sig
fp = [(0, '(1) Bryt djupledspassningen och fånga', 'Starta några meter framför mållinjen.'),
      (2.6, 'Därefter Mv2', ''),
      (3.6, '(2) Utanför straffområdet: spela med fötterna', 'Ta emot och passa tillbaka till tränaren.'),
      (TP + 0.4, 'Progression (3): bollen i vinkel', 'Kasta dig: landa på sidan, möt bollen framför kroppen.')]
finish(d, 'svb89741', 'o1-forberedelsetraning-djupledsspel-och-frilagen-v2-svb89741', ['Förberedelseträning', 'Djupledsspel och frilägen'], 'Fyra målvakter och tränare · Yta 20 × 20 m · Ett mål · Koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [], [lab(1.6, 2.6, (64, 16), '1'), lab(4.4, 5.6, (74, 30), '2'), lab(t - 0.6, t + 0.8, (22, 20), '3')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96694 Ö3 – Spelövning 1 – Inlägg ============
# Mv1 passar Mv2 som spelar ut till kantspelaren. Kantspelaren driver och slår tidigt eller sent inlägg. I straffområdet
# försvarar Mv3 och en utespelare, anfallarna försöker göra mål. Fångar Mv3 – kast till Mv1, som startar nästa via Mv3.
d = Drill(); d.p('m3', 'MV3', MVC, (50, 5)); d.p('m2', 'MV2', MVC, (50, 94)); d.p('m1', 'MV1', MVC, (70, 60))
d.p('f', 'O', B, (54, 14)); d.p('a1', 'X', R, (40, 24)); d.p('a2', 'X', R, (60, 26)); d.p('k1', 'X', R, (86, 44)); d.p('k2', 'O', B, (12, 40))
d.p('c1', 'X', R, (38, 46)); d.p('c2', 'X', R, (62, 52))
b = d.newball(rec(d, 'm1', 0)); t = d.pas(b, 0.4, rec(d, 'm2', 1.1)); t = d.pas(b, t + 0.2, rec(d, 'k1', t + 1.0), 0.8)
t = drive(d, b, 'k1', t + 0.1, (88, 16), 14); d.mv('a1', t - 1.0, t + 0.4, (44, 12)); d.mv('a2', t - 1.0, t + 0.4, (58, 10))
tc = d.pas(b, t + 0.1, (52, 9), 0.8); d.mv('m3', t, tc, (51, 8)); tc = catch(d, b, tc, 'm3', 0.6)                  # sent inlägg – fångas högt
t = d.pas(b, tc + 0.1, rec(d, 'm1', tc + 1.1), 1.0)                                                                # kast till Mv1
d.mv('a1', t - 1.0, t, (40, 24)); d.mv('a2', t - 1.0, t, (60, 26))
t = d.pas(b, t + 0.2, rec(d, 'm3', t + 1.1), 1.0); t = d.pas(b, t + 0.2, rec(d, 'k2', t + 1.1), 1.0)            # Mv1 – Mv3 – kantspelaren O
t = drive(d, b, 'k2', t + 0.1, (14, 22), 14); d.mv('c1', t - 1.0, t + 0.4, (42, 14))
tc2 = d.pas(b, t + 0.1, rec(d, 'f', t + 0.7), 0.6); d.mv('f', t - 0.6, tc2, (40, 16))                            # tidigt inlägg – försvararen bryter
t = d.pas(b, tc2 + 0.2, rec(d, 'm1', tc2 + 1.2), 1.0)
fp = [(0, 'Mv1 – Mv2 – ut till kantspelaren', 'Kantspelaren driver och slår ett tidigt eller sent inlägg.'),
      (tc - 1.2, 'Mv3: fånga så tidigt och högt som möjligt', 'Attackera bollen med fart – upphopp på ett ben.'),
      (tc + 0.2, 'Fångar Mv3 – kast till Mv1', 'Mv1 passar Mv3 som spelar till kantspelaren O.'),
      (tc2 - 0.6, 'Bryter försvararen – passa Mv1', 'Variant: kontra, eller cutback från kantspelaren.')]
finish(d, 'svb96694', 'o3-spelovning-1-inlagg-v2-svb96694', ['Spelövning 1', 'Inlägg'], 'Tre målvakter, åtta utespelare · Plan 30 × 50 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [], [lab(tc - 0.6, tc + 0.6, (66, 6), 'FÅNGAD'), lab(tc2 - 0.4, tc2 + 0.8, (28, 10), 'BRUTEN')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96695 Ö4 – Spelövning 2 – Inlägg ============
# Mv1 slår inlägg mot Mv2 som fångar och kastar ut till en kantspelare på motståndarnas halva. Kantspelaren slår inlägg
# mot Mv3, som försvarar med två backar. Forwards och vänster kantspelare går på avslut. Spelet fortsätter till mål eller ut.
d = Drill(); d.p('m2', 'MV2', B, (50, 5)); d.p('m3', 'MV3', R, (50, 95)); d.p('m1', 'MV1', MVC, (92, 22))
d.p('kv', 'O', B, (12, 62)); d.p('kh', 'O', B, (88, 62)); d.p('f1', 'O', B, (42, 70)); d.p('f2', 'O', B, (58, 72))
d.p('b1', 'X', R, (40, 82)); d.p('b2', 'X', R, (60, 84)); d.p('x1', 'X', R, (30, 16)); d.p('x2', 'X', R, (66, 18))
b = d.newball(rec(d, 'm1', 0)); tc = d.pas(b, 0.4, (52, 10), 1.0); d.mv('m2', 0.6, tc, (52, 9)); tc = catch(d, b, tc, 'm2', 0.6)   # inlägg – fångar
t = d.pas(b, tc + 0.2, rec(d, 'kh', tc + 1.6), 1.4); d.mv('kh', tc, t, (86, 58))                                   # utkast till kantspelaren
t = drive(d, b, 'kh', t + 0.1, (88, 80), 14)
d.mv('f1', t - 1.4, t + 0.4, (44, 86)); d.mv('f2', t - 1.4, t + 0.4, (58, 88)); d.mv('kv', t - 1.6, t + 0.6, (26, 86))
d.mv('b1', t - 1.0, t + 0.4, (44, 88)); d.mv('b2', t - 1.0, t + 0.4, (60, 90))
ti = d.pas(b, t + 0.1, (30, 88), 0.9); d.mv('kv', ti - 0.5, ti, (30, 88))                                         # långa stolpen – vänster kantspelare
tg = shoot(d, b, ti + 0.2, (44, 101)); hide(d, b, tg + 0.3); d.mv('m3', ti - 0.4, tg, (46, 94))
T2 = tg + 0.6; b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'm1', T2))                                    # O gjorde mål: inlägg till Mv3
for p, q in (('kv', (12, 62)), ('f1', (42, 70)), ('f2', (58, 72)), ('kh', (88, 62)), ('b1', (40, 82)), ('b2', (60, 84))): d.mv(p, tg, T2 + 1.2, q)
d.mv('m1', tc + 0.4, T2, (92, 78)); tc2 = d.pas(b2, T2 + 0.3, (52, 90), 1.0); d.mv('m3', T2 + 0.4, tc2, (52, 91)); tc2 = catch(d, b2, tc2, 'm3', 0.6)
t = d.pas(b2, tc2 + 0.2, rec(d, 'x1', tc2 + 1.6), 1.4)
fp = [(0, 'Mv1 slår inlägg – Mv2 fångar', 'Utkast till en kantspelare på motståndarnas halva.'),
      (tc + 1.6, 'Inlägg mot Mv3 och två backar', 'Forwards och vänster kantspelare går på avslut.'),
      (tg - 0.2, 'Mål eller ut – nytt inlägg från Mv1', 'Lag O mål: inlägget går mot Mv3.'),
      (tc2 - 0.6, 'Fånga tidigt och högt – boxa annars', 'Målvakten och utespelarna har olika roller.')]
finish(d, 'svb96695', 'o4-spelovning-2-inlagg-v2-svb96695', ['Spelövning 2', 'Inlägg'], 'Tre målvakter, tolv utespelare · Plan 30 × 50 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('line', [(0, 50), (100, 50)])], [lab(tc - 0.6, tc + 0.6, (66, 6), 'FÅNGAD'), lab(tg, tg + 1.2, (40, 88), 'MÅL'), lab(tc2 - 0.6, tc2 + 0.6, (66, 92), 'FÅNGAD')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
