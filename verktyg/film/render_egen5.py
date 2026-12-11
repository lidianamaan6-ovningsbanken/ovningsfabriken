# Övningsfabrikens egna versioner, omgång 5 (inlägg och futsal). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE

# ============ svb96694 Inlägg med tidig-zon och kontring ============
d = Drill(); BX = (12, 4, 88, 96)
d.p('m1', 'MV1', MVC, (50, 96)); d.p('m2', 'MV2', MVC, (50, 62)); d.p('m3', 'MV3', MVC, (50, 6))
d.p('w', 'O', B, (82, 58)); d.p('f1', 'O', B, (40, 36)); d.p('f2', 'O', B, (60, 40)); d.p('df', '', R, (50, 18))
d.p('c1', '', R, (34, 70)); d.p('c2', '', R, (66, 72)); d.p('q1', '', B, (28, 84)); d.p('q2', '', B, (72, 84))
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'm2', 1.3)); t = d.pas(b, t + 0.3, rec(d, 'w', t + 1.2))
d.carry(b, 'w', t, t + 0.2); t = drive(d, b, 'w', t + 0.2, (82, 32), 12)                                   # inlägg före zonen = tidigt
d.mv('f1', t - 1.0, t + 0.9, (44, 12)); d.mv('f2', t - 1.0, t + 0.9, (60, 18)); d.mv('df', t - 0.6, t + 0.8, (52, 14))
tc = t + 0.1; t = d.pas(b, tc, rec(d, 'f1', tc + 1.0), 1.0)
d.mv('m3', t - 0.8, t, (46, 7)); tg = shoot(d, b, t + 0.05, (40, -1)); hide(d, b, tg + 0.3)
b2 = d.newball((200, 200)); show(d, b2, tg + 0.8, rec(d, 'm1', tg + 0.8))
d.mv('w', tg, tg + 1.5, (82, 58)); d.mv('f1', tg, tg + 1.5, (40, 36)); d.mv('f2', tg, tg + 1.5, (60, 40))
t = d.pas(b2, tg + 1.2, rec(d, 'm2', tg + 2.1)); t = d.pas(b2, t + 0.3, rec(d, 'w', t + 1.2)); d.carry(b2, 'w', t, t + 0.2)
t = drive(d, b2, 'w', t + 0.2, (84, 10), 12); d.mv('m3', t - 0.8, t + 0.6, (60, 10))
t = d.pas(b2, t + 0.1, rec(d, 'm3', t + 0.8)); t = catch(d, b2, t, 'm3', 0.4); tk = d.pas(b2, t, rec(d, 'm1', t + 1.6), 1.6); hide(d, b2, tk + 0.4)
fp = [(0, 'Mv1 – Mv2 – kantspelaren', 'Kantspelaren väljer tidigt eller sent inlägg.'),
      (tc - 0.6, 'Tidigt inlägg före zonen', 'Mål efter tidigt inlägg ger 2 poäng.'),
      (tg + 0.8, 'Sent inlägg inne i zonen', 'Mål ger 1 poäng – här fångar Mv3.'),
      (tk - 1.6, 'Mv3 fångar – kasta till Mv1', 'Nästa anfall startar direkt.')]
finish(d, 'svb96694', 'inlagg-tidig-zon-kontring-of-svb96694', ['Inlägg', 'Med tidig-zon'], '3 MV · 8 utespelare · 30 × 50 m · Två mål', fp, 'INLÄGG',
       [('box', *BX), ('zone', 74, 4, 88, 30, (230, 200, 80), 'ZON')], [lab(tc, tc + 1.0, (70, 34), 'TIDIGT'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96695 Inläggsmatch med snabbt utkast ============
d = Drill(); BX = (10, 4, 90, 96)
d.p('m1', 'MV1', MVC, (16, 50)); d.p('m2', 'MV2', MVC, (50, 96)); d.p('m3', 'MV3', MVC, (50, 4))
d.p('wx', '', B, (84, 30)); d.p('wv', '', B, (18, 30)); d.p('fx1', '', B, (42, 22)); d.p('fx2', '', B, (58, 26))
d.p('b1', '', R, (40, 14)); d.p('b2', '', R, (60, 14)); d.p('ro1', '', R, (30, 70)); d.p('ro2', '', R, (70, 72)); d.p('bo1', '', B, (40, 84)); d.p('bo2', '', B, (60, 84))
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'm2', 1.6), 1.2); tf = catch(d, b, t, 'm2', 0.5)                                    # inlägg till Mv2
tk = d.pas(b, tf + 0.1, rec(d, 'wx', tf + 1.6), 1.5)                                                       # utkast inom tre sekunder
d.carry(b, 'wx', tk, tk + 0.2); t = drive(d, b, 'wx', tk + 0.2, (84, 16), 12)
d.mv('fx1', t - 1.0, t + 0.9, (46, 10)); d.mv('wv', t - 1.4, t + 0.9, (30, 12)); d.mv('b1', t - 0.6, t + 0.8, (44, 12))
t = d.pas(b, t + 0.1, rec(d, 'wv', t + 1.0), 1.0); d.mv('m3', t - 0.6, t, (44, 6)); tg = shoot(d, b, t + 0.05, (56, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Mv1 slår inlägg – Mv2 fångar', 'Fånga högt och i steget.'),
      (tf - 0.2, 'Utkast inom tre sekunder: 1 poäng', 'Titta upp direkt efter den fria kantspelaren.'),
      (tk + 0.2, 'Inlägg mot Mv3 och två backar', 'Forwards och bortre kanten går på avslut.'),
      (tg - 0.2, 'Spelet fortsätter tills mål eller bollen går ut', 'Fångar Mv3 gör hen ett snabbt utkast.')]
finish(d, 'svb96695', 'inlaggsmatch-snabbt-utkast-of-svb96695', ['Inläggsmatch', 'Med snabbt utkast'], '3 MV · 12 utespelare · 30 × 50 m · Två mål', fp, 'INLÄGG',
       [('box', *BX), ('line', [(10, 50), (90, 50)])], countdown(tf - 0.4, 3, (40, 88), 0.4) + [lab(tk, tk + 1.0, (76, 40), '+1 POÄNG'), lab(tg, tg + 1.2, (50, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96692 Fånga eller boxa till sidozon ============
d = Drill(); BX = (18, 4, 82, 96)
d.p('m1', 'MV1', MVC, (50, 92)); d.p('m2', 'MV2', MVC, (50, 8)); d.p('k', 'MV3', MVC, (80, 54))
b = d.newball(rec(d, 'm1', 0))
d.mv('k', 0.4, 1.4, (80, 40)); t = d.pas(b, 0.4, rec(d, 'k', 1.5), 1.1)                                     # utkast till kanten
t = d.pas(b, t + 0.4, rec(d, 'm2', t + 1.6), 1.2); d.mv('m2', t - 0.8, t, (56, 12)); tf = catch(d, b, t, 'm2', 0.6)   # fångar: 2 p
d.mv('k', tf - 0.6, tf + 0.8, (80, 62)); t = d.pas(b, tf + 0.1, rec(d, 'k', tf + 1.3), 1.2)
t = d.pas(b, t + 0.4, rec(d, 'm1', t + 1.6), 1.2); d.mv('m1', t - 0.8, t, (56, 88)); tb = d.pas(b, t, (88, 86), 0.6); hide(d, b, tb + 0.2)   # boxar till sidozon: 1 p
fp = [(0, 'Utkast till kanten', 'Inlägget går mot Mv2.'),
      (t - 3.0, 'Fånga: 2 poäng', 'Fånga högt med fingrarna bakom bollen.'),
      (tf + 0.6, 'Nu mot Mv1', 'Ta tidigt beslut: fånga eller boxa.'),
      (tb - 0.4, 'Boxa ut i sidozonen: 1 poäng', 'Båda händerna, högt och långt ut åt sidan.')]
finish(d, 'svb96692', 'fanga-eller-boxa-sidozon-of-svb96692', ['Fånga eller boxa', 'Till sidozon'], 'Tre målvakter · 18 × 50 m · Två mål · 4 sidozoner', fp, 'INLÄGG',
       [('box', *BX), ('zone', 18, 4, 32, 18, (230, 200, 80), ''), ('zone', 68, 4, 82, 18, (230, 200, 80), ''), ('zone', 18, 82, 32, 96, (230, 200, 80), ''), ('zone', 68, 82, 82, 96, (230, 200, 80), '')],
       [lab(tf - 0.6, tf + 0.6, (50, 22), '+2 POÄNG'), lab(tb - 0.2, tb + 1.0, (74, 78), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96693 Inlägg med rop "Min!" och tränare vid främre stolpen ============
d = Drill(); BX = (14, 4, 86, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('t', 'T', T_COL, (60, 12)); d.p('a', 'MV2', MVC, (46, 60)); d.p('k', 'MV3', MVC, (82, 48)); d.p('s', 'X', B, (40, 34))
b = d.newball(rec(d, 'a', 0))
t = d.pas(b, 0.4, rec(d, 'k', 1.4)); d.mv('mv', 0.8, 1.6, (56, 8)); d.carry(b, 'k', t, t + 0.2); t = drive(d, b, 'k', t + 0.2, (82, 22), 12)
d.mv('s', t - 0.8, t + 0.9, (40, 14)); d.mv('mv', t, t + 0.9, (42, 12)); tc = t + 0.1; t = d.pas(b, tc, rec(d, 'mv', tc + 1.0), 1.0)   # högt mot bortre
tm = catch(d, b, t, 'mv', 0.8); hide(d, b, tm)
d.mv('mv', tm, tm + 0.8, (56, 8)); d.mv('s', tm, tm + 1.0, (44, 30)); d.mv('k', tm, tm + 0.8, (82, 22))
b2 = d.newball((200, 200)); show(d, b2, tm + 0.6, rec(d, 'k', tm + 0.6))
d.mv('s', tm + 1.0, tm + 2.0, (54, 14)); d.mv('mv', tm + 1.2, tm + 2.0, (58, 9)); t = d.pas(b2, tm + 1.2, rec(d, 'mv', tm + 2.0), 0.8)   # längs marken mot främre
t2 = catch(d, b2, t, 'mv', 0.8); hide(d, b2, t2)
fp = [(0, 'Ut till kantspelaren', 'Målvakten korrigerar sin position.'),
      (tc - 0.4, 'Högt inlägg mot bortre stolpen', 'Fånga i högsta punkten – ropa "Min!".'),
      (tm + 0.6, 'Nu inspel längs marken', 'Läs om bollen går högt eller längs marken.'),
      (t - 0.2, 'Utan rop räknas inte räddningen', 'Byt skytt och målvakt efter två inlägg.')]
finish(d, 'svb96693', 'inlagg-rop-min-framre-stolpen-of-svb96693', ['Inlägg med rop', '"Min!" och främre stolpen'], 'Tre målvakter och tränare · 15 × 55 m · Ett mål', fp, 'INLÄGG',
       [('box', *BX)], [lab(tm - 0.8, tm + 0.2, (34, 18), 'MIN!'), lab(t - 0.1, t + 0.9, (66, 20), 'MIN!')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb191 Inlägg från två sidor med försvarare i straffområdet ============
d = Drill(); BX = (10, 4, 90, 96)
d.p('mv', 'MV1', MVC, (50, 6)); d.p('m2', 'MV2', MVC, (92, 4)); d.p('df', '', R, (50, 18))
d.p('A', 'A', B, (36, 56)); d.p('B', 'B', B, (16, 40)); d.p('C', 'C', B, (50, 60))
d.p('D', 'D', B, (64, 58)); d.p('E', 'E', B, (84, 42)); d.p('F', 'F', B, (54, 66))
b = d.newball(rec(d, 'A', 0))
t = d.pas(b, 0.4, rec(d, 'B', 1.3)); d.carry(b, 'B', t, t + 0.2); t = drive(d, b, 'B', t + 0.2, (16, 20), 12)
d.mv('A', t - 1.4, t + 0.9, (56, 12)); d.mv('C', t - 1.4, t + 0.9, (42, 18)); d.mv('df', t - 0.4, t + 0.8, (46, 16))
t = d.pas(b, t + 0.1, rec(d, 'A', t + 1.1), 1.0); d.mv('mv', t - 0.6, t, (56, 7)); tg = shoot(d, b, t + 0.02, (44, -1)); hide(d, b, tg + 0.3)   # första tillslaget
for p_, q in (('A', (36, 56)), ('C', (50, 60)), ('B', (16, 40)), ('df', (50, 18))): d.mv(p_, tg + 0.2, tg + 1.6, q)
b2 = d.newball(rec(d, 'D', 0)); t = d.pas(b2, tg + 1.0, rec(d, 'E', tg + 1.9)); d.carry(b2, 'E', t, t + 0.2); t = drive(d, b2, 'E', t + 0.2, (84, 20), 12)
d.mv('D', t - 1.4, t + 0.9, (46, 14)); d.mv('F', t - 1.4, t + 0.9, (58, 18)); d.mv('df', t - 0.4, t + 0.7, (56, 15))
t = d.pas(b2, t + 0.1, rec(d, 'df', t + 0.9), 0.8); tb = d.pas(b2, t, (30, 30), 0.6); hide(d, b2, tb + 0.2)    # försvararen bryter
fp = [(0, 'A passar B – inlägg', 'A och C går på avslut.'),
      (tg - 0.5, 'Mål på första tillslaget: 2 poäng', 'Angrip främre och bortre stolpen.'),
      (tg + 1.0, 'Från andra sidan: D, E och F', 'Försvararen får bryta inlägget.'),
      (t - 0.4, 'Kommunicera med försvararen', 'Målvakten: kom ut på det du når, annars täck.')]
finish(d, 'svb191', 'inlagg-tva-sidor-forsvarare-of-svb191', ['Inlägg från två sidor', 'Med försvarare'], '2 MV · 8 utespelare · Ett mål', fp, 'INLÄGG',
       [('box', *BX)], [lab(tg, tg + 1.2, (50, 12), '+2 POÄNG'), lab(t - 0.1, t + 1.0, (40, 24), 'BRYTNING')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb35787 Futsal: uppbyggnad 4 + MV mot 3 med splitpassning ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('mv', 'MV', MVC, (50, 94)); team(d, 'a', B, [(24, 72), (76, 70), (50, 56), (50, 14)], [''] * 4)
team(d, 'r', R, [(36, 60), (64, 60), (50, 38)], [''] * 3)
b = d.newball(rec(d, 'mv', 0)); cnt = []
t = d.pas(b, 0.4, rec(d, 'a0', 1.2)); cnt.append(t)
d.mv('a2', t - 0.6, t + 0.3, (44, 50)); t = d.pas(b, t + 0.2, rec(d, 'a2', t + 0.9)); cnt.append(t)
d.mv('a1', t - 0.6, t + 0.3, (76, 56)); t = d.pas(b, t + 0.2, rec(d, 'a1', t + 1.0)); cnt.append(t)
d.mv('r1', t - 0.6, t + 0.3, (70, 50)); d.mv('r2', t - 0.6, t + 0.3, (56, 40))
d.mv('a3', t - 0.4, t + 0.8, (60, 14)); t = d.pas(b, t + 0.3, rec(d, 'a3', t + 1.2)); ts = t               # splitpassning mellan två försvarare
d.carry(b, 'a3', t, t + 0.6); hide(d, b, t + 0.6)
fp = [(0, 'Utkast längs marken', '4 + målvakt mot 3.'),
      (1.4, 'Fem passningar + målzon: 1 poäng', 'Skapa bredd och djup.'),
      (ts - 1.0, 'Leta luckan', 'Passning mellan två försvarare in i målzonen.'),
      (ts, 'Splitpassning: 2 poäng direkt', 'Vid brytning avslutar försvarande lag inom fem sekunder.')]
finish(d, 'svb35787', 'futsal-uppbyggnad-splitpass-of-svb35787', ['Futsal: uppbyggnad 4 + MV mot 3', 'Med splitpassning'], '1 MV · 7 utespelare · 12 × 20 m · Ett mål + målzon', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('zone', 16, 4, 84, 22, (230, 200, 80), 'MÅLZON')], counter(cnt, (30, 46), '') + [lab(ts, ts + 1.2, (50, 26), '+2 POÄNG')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb35684 Futsal: spliträddning med rörlig skymmare ============
d = Drill(); BX = (16, 6, 84, 94)
d.p('mv', 'MV1', MVC, (50, 14)); d.p('sk', 'MV2', MVC, (44, 34)); d.p('t', 'T', T_COL, (50, 74))
SK = [(32, 70), (50, 74), (68, 70)]
b = d.newball(rec(d, 't', 0))
d.mv('sk', 0.3, 1.4, (56, 34)); d.mv('sk', 1.4, 1.9, (70, 32)); tg = d.pas(b, 2.0, (40, 12), 0.6)           # kliver undan precis före skottet
d.mv('mv', 2.0, 2.6, (42, 14)); hide(d, b, tg + 0.5)
d.mv('t', tg + 0.3, tg + 1.2, SK[0]); b2 = d.newball((200, 200)); show(d, b2, tg + 1.3, rec(d, 't', tg + 1.3))
d.mv('sk', tg + 0.6, tg + 1.8, (40, 34)); d.mv('sk', tg + 2.0, tg + 2.5, (26, 32)); d.mv('mv', tg + 0.8, tg + 1.6, (50, 14))
tg2 = d.pas(b2, tg + 2.6, (60, 12), 0.6); d.mv('mv', tg + 2.6, tg2, (58, 14)); hide(d, b2, tg2 + 0.5)
fp = [(0, 'Skymmaren rör sig i sidled', 'Mv1 står något framför mållinjen.'),
      (1.6, 'Kliv undan – skottet kommer', 'Rädda med benet i en split.'),
      (tg + 0.6, 'Nytt skott från en annan kon', 'Låg tyngdpunkt, vikten framåt.'),
      (tg2 - 0.3, 'Spliträddning', 'Upp snabbt efter räddningen.')]
finish(d, 'svb35684', 'futsal-splitraddning-rorlig-skymmare-of-svb35684', ['Futsal: spliträddning', 'Med rörlig skymmare'], 'Två målvakter och tränare · 7 × 7 m · Ett mål · 3 koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX)] + [('cone', x, y + 6) for x, y in SK], [lab(tg - 0.2, tg + 0.8, (30, 20), 'SPLIT'), lab(tg2 - 0.2, tg2 + 0.8, (70, 20), 'SPLIT')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
