# Övningsfabrikens egna versioner, omgång 13 (futsal). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb164670 Futsal: övertalsvågor som slutar 4 mot 3 ============
d = Drill()
d.p('mv', 'MV', MVC, (50, 6))
team(d, 'r', R, [(40, 36), (60, 34), (50, 24)], [''] * 3)                                                       # försvararna från tidigare vågor
team(d, 'b', B, [(24, 54), (50, 56), (76, 54), (50, 64)], [''] * 4)                                             # våg 4: tre + en från mittledet
b = d.newball(rec(d, 'mv', 0))
d.mv('b1', 0.3, 1.5, (50, 44)); t = d.pas(b, 0.5, rec(d, 'b1', 1.5), 1.0)
d.mv('b0', 0.6, 2.2, (24, 30)); d.mv('b2', 0.6, 2.2, (76, 30)); d.mv('b3', 0.8, 2.6, (54, 48)); tf = 0.8           # fjärde anfallaren följer med
d.mv('r0', t, t + 0.8, (38, 30)); d.carry(b, 'b1', t, t + 0.6); d.mv('b1', t, t + 0.6, (50, 40))
t = d.pas(b, t + 0.6, rec(d, 'b2', t + 1.3)); d.mv('r1', t - 0.6, t + 0.3, (66, 28))
d.mv('b3', t - 0.4, t + 0.6, (56, 30)); t = d.pas(b, t + 0.3, rec(d, 'b3', t + 1.0)); d.mv('r2', t - 0.4, t + 0.3, (52, 22))
t = d.pas(b, t + 0.02, rec(d, 'b0', t + 0.8)); d.mv('mv', t - 0.3, t + 0.2, (44, 7)); tg = shoot(d, b, t + 0.02, (40, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Våg 4: 4 mot 3', 'Efter 1 mot 0, 2 mot 1 och 3 mot 2.'),
      (tf + 0.4, 'Nästa i mittledet går med', 'Fyll alla fyra positioner.'),
      (tg - 1.6, 'Flytta bollen snabbt', 'Hitta den fria spelaren.'),
      (tg - 0.2, 'Avslut i 4 mot 3', 'Försvararna går av efter sin våg.')]
finish(d, 'svb164670', 'futsal-overtalsvagor-4-mot-3-of-svb164670', ['Futsal: övertalsvågor', 'Som slutar 4 mot 3'], '1 MV · minst 7 spelare · 20 × 20 m · Ett mål', fp, 'AVSLUT',
       [('box', *BXF), ('line', [(16, 60), (84, 60)])], [lab(tf, tf + 1.2, (66, 66), '+1 ANFALLARE'), lab(tg, tg + 1.2, (50, 14), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164669 Futsal: 3 mot 3 med byte efter avslut – övertalsmål ger 2 ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('xr', '', R, (90, 98)); d.p('xb', '', B, (10, 2))
team(d, 'b', B, [(32, 40), (66, 44), (50, 28)], [''] * 3); team(d, 'r', R, [(38, 32), (60, 36), (50, 52)], [''] * 3)
b = d.newball(rec(d, 'b1', 0))
d.mv('b2', 0.3, 1.0, (56, 20)); t = d.pas(b, 0.4, rec(d, 'b2', 1.1)); d.mv('m2', t - 0.3, t + 0.2, (54, 6)); tg = shoot(d, b, t + 0.1, (46, -1)); hide(d, b, tg + 0.3)
d.mv('b2', tg, tg + 1.6, (10, 2)); d.mv('xb', tg + 0.6, tg + 2.4, (40, 30)); ts = tg                              # avslutaren byter – blått i undertal en stund
b2 = d.newball((200, 200)); show(d, b2, tg + 0.4, rec(d, 'm2', tg + 0.4))
d.mv('r0', tg + 0.2, tg + 1.4, (30, 60)); d.mv('r1', tg + 0.2, tg + 1.6, (66, 66)); d.mv('r2', tg + 0.2, tg + 1.4, (50, 76))
d.mv('b0', tg + 0.4, tg + 1.8, (40, 66)); d.mv('b1', tg + 0.4, tg + 1.8, (60, 72))
t = d.pas(b2, tg + 0.6, rec(d, 'r0', tg + 1.5), 0.9); t = d.pas(b2, t + 0.3, rec(d, 'r1', t + 1.1)); t = d.pas(b2, t + 0.02, rec(d, 'r2', t + 0.6))
d.mv('m1', t - 0.3, t + 0.2, (46, 94)); tg2 = shoot(d, b2, t + 0.02, (56, 101)); hide(d, b2, tg2 + 0.3)
fp = [(0, '3 mot 3', 'Avbytarna står i hörnet.'),
      (ts, 'Avslutaren byter direkt', 'Ut vid motståndarnas mållinje.'),
      (ts + 0.8, 'Rött anfaller i 3 mot 2', 'Utnyttja övertalet direkt.'),
      (tg2 - 0.2, 'Mål i övertal: 2 poäng', 'Annat mål ger 1 poäng.')]
finish(d, 'svb164669', 'futsal-3-mot-3-byte-overtal-of-svb164669', ['Futsal: 3 mot 3 med byte', 'Övertalsmål ger 2'], '2 MV · 10 utespelare · 20 × 20 m · Två mål', fp, 'AVSLUT',
       [('box', *BXF)], [lab(ts + 0.2, ts + 1.2, (24, 12), 'BYT'), lab(ts + 0.8, ts + 1.8, (80, 50), '3 MOT 2'), lab(tg2, tg2 + 1.2, (50, 88), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164660 Futsal: driva med översikt – färger och byt boll ============
d = Drill()
P0 = [(30, 30), (70, 26), (26, 70), (72, 68), (50, 48), (40, 84), (62, 86), (50, 16)]
team(d, 'b', B, P0, [''] * 8)
balls = [d.newball(rec(d, f'b{k}', 0)) for k in range(8)]
T1 = [(36, 22), (78, 40), (20, 54), (60, 60), (44, 36), (30, 78), (70, 80), (60, 20)]          # till första färgen
T2 = [(64, 30), (40, 54), (40, 70), (76, 82), (56, 64), (24, 40), (52, 74), (34, 18)]          # till andra färgen
for k in range(8):
    d.mv(f'b{k}', 0.3, 2.2, T1[k]); d.carry(balls[k], f'b{k}', 0.3, 2.2)
    d.mv(f'b{k}', 2.4, 4.2, T2[k]); d.carry(balls[k], f'b{k}', 2.4, 4.2)
tb = 4.4
for k in range(8):                                                                                 # "Byt!" – ta närmaste medspelares boll
    j = k ^ 1; d.mv(f'b{k}', tb, tb + 1.4, T2[j]); d.carry(balls[j], f'b{k}', tb + 1.4, tb + 3.2); d.mv(f'b{k}', tb + 1.4, tb + 3.2, P0[k])
fp = [(0, '"Röd, sedan blå!"', 'Driv till föremålen i rätt ordning.'),
      (2.4, 'Titta upp – undvik krockar', 'Bollen nära fötterna.'),
      (tb - 0.2, '"Byt!"', 'Lämna bollen – ta närmaste medspelares.'),
      (tb + 0.8, 'Fortsätt driva', 'Fler färger höjer svårigheten.')]
finish(d, 'svb164660', 'futsal-driva-oversikt-byt-of-svb164660', ['Futsal: driva med översikt', 'Färger och byt boll'], 'Alla spelare med boll · 20 × 20 m · Färgade koner', fp, 'TEKNIK',
       [('box', *BXF), ('zone', 32, 16, 40, 24, (220, 60, 60), ''), ('zone', 74, 36, 82, 44, (220, 60, 60), ''), ('zone', 16, 50, 24, 58, (220, 60, 60), ''),
        ('zone', 60, 26, 68, 34, (60, 110, 230), ''), ('zone', 36, 50, 44, 58, (60, 110, 230), ''), ('zone', 72, 78, 80, 86, (60, 110, 230), '')],
       [lab(0.2, 1.2, (50, 8), 'RÖD, BLÅ!'), lab(tb - 0.1, tb + 0.9, (50, 8), 'BYT!')])

# ============ svb164659 Futsal: tåpaj före försvararen ============
d = Drill()
d.p('mv', 'MV', MVC, (50, 6)); d.p('p', '', B, (50, 52)); d.p('s', '', B, (82, 30)); d.p('f', '', R, (30, 4)); d.p('qp', '', B, (50, 60)); d.p('qs', '', B, (86, 36))
b = d.newball(rec(d, 'p', 0))
t = d.pas(b, 0.4, rec(d, 's', 1.4), 1.0); d.mv('f', 0.4, 2.2, (50, 18))                                          # försvararen startar
d.mv('s', t, t + 0.5, (72, 24)); d.carry(b, 's', t, t + 0.5); tt = t + 0.5                                           # sulan framåt
d.mv('mv', tt - 0.2, tt + 0.2, (56, 7)); tg = d.pas(b, tt, (40, -1), 0.4); hide(d, b, tg + 0.3)                       # tåpaj
d.mv('s', tg + 0.3, tg + 1.8, (50, 60)); d.mv('p', tg + 0.3, tg + 1.8, (86, 36)); d.mv('f', tg + 0.4, tg + 1.8, (30, 4))
d.mv('qp', tg + 0.6, tg + 1.6, (50, 52)); d.mv('qs', tg + 0.6, tg + 1.6, (82, 30))
fp = [(0, 'Passning ut – försvararen startar', 'Från mållinjen.'),
      (1.2, 'Ta emot med sulan', 'Närmaste fot – direkt framåt.'),
      (tt - 0.2, 'Tåpaj!', 'Innan försvararen hinner fram.'),
      (tg + 0.3, 'Byt position', 'Försvararen byts efter fem försök.')]
finish(d, 'svb164659', 'futsal-tapaj-fore-forsvararen-of-svb164659', ['Futsal: tåpaj', 'Före försvararen'], '1 MV · två led + försvarare · 20 × 20 m · Ett mål', fp, 'AVSLUT',
       [('box', *BXF)], [lab(tt - 0.1, tt + 0.8, (76, 16), 'TÅPAJ'), lab(tg, tg + 1.0, (50, 14), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164623 Futsal: markering med väggpoäng ============
d = Drill(); BX = (20, 14, 80, 86)
d.p('vn', 'V', JK, (50, 9)); d.p('vs', 'V', JK, (50, 91)); d.p('vv', 'V', JK, (14, 50)); d.p('vo', 'V', JK, (86, 50))
team(d, 'b', B, [(32, 30), (68, 30), (32, 70), (68, 70)], [''] * 4); team(d, 'r', R, [(36, 36), (64, 36), (36, 64), (64, 64)], [''] * 4)
b = d.newball(rec(d, 'vv', 0))
d.mv('b0', 0.3, 1.0, (28, 44)); d.mv('r0', 0.4, 1.1, (32, 46)); t = d.pas(b, 0.6, rec(d, 'b0', 1.2))
d.mv('b1', t - 0.6, t + 0.3, (56, 50)); d.mv('r1', t - 0.4, t + 0.4, (60, 44)); t = d.pas(b, t + 0.3, rec(d, 'b1', t + 1.1))   # frigör sig från markeringen
d.mv('vo', t - 0.4, t + 0.3, (86, 54)); t = d.pas(b, t + 0.3, rec(d, 'vo', t + 1.0)); tp = t
d.mv('r3', tp - 0.4, tp + 0.6, (72, 58)); d.mv('b3', tp - 0.6, tp + 0.2, (70, 62)); t = d.pas(b, t + 0.6, rec(d, 'b3', t + 1.2))
fp = [(0, 'Var och en markerar sin spelare', 'Bryt bara till din egen motspelare.'),
      (1.4, 'Frigör dig från markeringen', 'Väggarna håller bollen högst 5 s.'),
      (tp - 0.4, 'Vägg till motsatt vägg: 1 poäng', 'Via minst en spelare inne.'),
      (tp + 0.6, 'Bolltapp = byt roller', 'Läs spelet och kliv in.')]
finish(d, 'svb164623', 'futsal-markering-vaggpoang-of-svb164623', ['Futsal: markering', 'Med väggpoäng'], '12 spelare · 4 mot 4 + 4 väggar · 20 × 15 m', fp, 'FÖRSVARSSPEL',
       [('box', *BX)], [lab(tp, tp + 1.2, (80, 40), '+1 POÄNG')])

# ============ svb164622 Futsal: skott från fyra hörn förbi passiv försvarare ============
d = Drill()
d.p('mv', 'MV', MVC, (50, 6)); d.p('f', '', R, (50, 34))
d.p('n1', '', B, (20, 60)); d.p('n2', '', B, (80, 60)); d.p('k1', '', B, (20, 4)); d.p('k2', '', B, (80, 4))
b = d.newball(rec(d, 'k1', 0))
d.mv('n2', 0.4, 1.4, (72, 44)); t = d.pas(b, 0.5, rec(d, 'n2', 1.6), 1.1)                                       # diagonal boll
d.mv('n2', t, t + 0.5, (70, 34)); d.carry(b, 'n2', t, t + 0.5); ta = t                                              # attackera med sulan – vänster fot
d.mv('mv', t + 0.2, t + 0.6, (56, 7)); tg = d.pas(b, t + 0.5, (38, -1), 0.5); hide(d, b, tg + 0.3)                  # bortre hörnet
b2 = d.newball((200, 200)); show(d, b2, tg + 0.6, rec(d, 'k2', tg + 0.6))
d.mv('n1', tg + 0.6, tg + 1.6, (28, 44)); t = d.pas(b2, tg + 0.8, rec(d, 'n1', tg + 1.9), 1.1)
d.mv('mv', t - 0.3, t + 0.1, (44, 7)); tg2 = d.pas(b2, t + 0.02, (60, -1), 0.5); hide(d, b2, tg2 + 0.3)            # direktskott
fp = [(0, 'Diagonal boll från kortlinjen', 'En passiv försvarare står i mitten.'),
      (ta - 0.3, 'Attackera med foten längst bort', 'Från höger: vänster fot.'),
      (tg - 0.2, 'Bortre hörnet: 2 poäng', 'Annat mål ger 1 poäng.'),
      (tg2 - 0.8, 'Från andra hållet – direktskott', 'Spelarna byter led.')]
finish(d, 'svb164622', 'futsal-skott-fyra-horn-forsvarare-of-svb164622', ['Futsal: skott från fyra hörn', 'Förbi passiv försvarare'], '1 MV · fyra led + försvarare · 20 × 20 m', fp, 'AVSLUT',
       [('box', *BXF)], [lab(tg, tg + 1.0, (34, 14), '+2 POÄNG'), lab(tg2, tg2 + 1.0, (66, 14), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164621 Futsal: 1 mot 1 skydda slottet – kontra till småmål ============
d = Drill(); BX = (26, 4, 74, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('a', '', B, (22, 86)); d.p('f', '', R, (30, 56)); d.p('qa', '', B, (18, 92)); d.p('qf', '', R, (20, 50))
b = d.newball(rec(d, 'f', 0))
d.mv('a', 0.2, 1.0, (32, 78)); t = d.pas(b, 0.4, rec(d, 'a', 1.1)); d.mv('f', t - 0.5, t + 0.4, (38, 66))          # pass och press
d.mv('a', t, t + 0.8, (38, 72)); d.carry(b, 'a', t, t + 0.8); d.mv('f', t + 0.3, t + 0.9, (46, 62))                   # försöker in i slottet
tw = d.pas(b, t + 0.8, rec(d, 'f', t + 1.0), 0.2); d.carry(b, 'f', tw, tw + 0.3)                                     # bollvinst
d.mv('f', tw + 0.3, tw + 1.8, (50, 90)); d.carry(b, 'f', tw + 0.3, tw + 1.8); tg = d.pas(b, tw + 1.8, (50, 99), 0.3); hide(d, b, tg + 0.3)   # småmålet
d.mv('a', tw, tw + 1.8, (12, 36)); d.mv('qa', tg, tg + 0.8, (22, 86))
fp = [(0, 'Pass – och in i press', 'Styr anfallaren utåt.'),
      (1.4, 'Anfallaren söker slottet', 'Inne i slottet får försvararen inte följa.'),
      (tw - 0.2, 'Bollvinst!', 'Kontra direkt.'),
      (tg - 0.6, 'Mål i småmålet vid mittlinjen', 'Byt led efter varje anfall.')]
finish(d, 'svb164621', 'futsal-skydda-slottet-smamal-of-svb164621', ['Futsal: 1 mot 1 skydda slottet', 'Kontra till småmål'], 'Två led + MV · 20 × 12 m · Ett mål + småmål', fp, 'FÖRSVARSSPEL',
       [('box', *BX), ('cone', 44, 40), ('cone', 56, 40), ('cone', 44, 28), ('cone', 56, 28), ('cone', 46, 96), ('cone', 54, 96)],
       [lab(0.2, 1.4, (64, 34), 'SLOTTET'), lab(tw, tw + 0.8, (60, 64), 'BOLLVINST'), lab(tg, tg + 1.0, (62, 88), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
