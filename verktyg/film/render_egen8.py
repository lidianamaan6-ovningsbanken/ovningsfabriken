# Övningsfabrikens egna versioner, omgång 8 (futsal). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
GUL = '#f2cf45'

# ============ svb35673 Futsal MV: tillbakaspel, förflyttning och dubbelräddning ============
d = Drill(); BX = (26, 4, 74, 70)
d.p('m1', 'MV1', MVC, (50, 8)); d.p('m2', 'MV2', MVC, (50, 48)); d.p('t', 'T', T_COL, (44, 62))
b = d.newball(rec(d, 'm2', 0))
d.mv('m1', 0.3, 1.0, (42, 8)); t = d.pas(b, 1.0, rec(d, 'm1', 1.7))
d.mv('m2', t, t + 0.5, (54, 48)); t = d.pas(b, t + 0.02, rec(d, 'm2', t + 0.8)); d.carry(b, 'm2', t, t + 0.4)       # tillbaka med ett tillslag
d.mv('m2', t + 0.4, t + 0.9, (60, 46)); d.carry(b, 'm2', t + 0.4, t + 0.9); hide(d, b, t + 1.2)                  # flyttar bollen i sidled
d.mv('m1', t, t + 0.8, (58, 8)); b2 = d.newball((200, 200)); show(d, b2, t + 1.2, rec(d, 't', t + 1.2))
t1 = d.pas(b2, t + 1.5, rec(d, 'm1', t + 2.0), 0.5); t1 = catch(d, b2, t1, 'm1', 0.4); d.pas(b2, t1, (70, 30), 0.6); hide(d, b2, t1 + 0.7); ts = t1   # första räddningen
d.mv('m1', t1 + 0.1, t1 + 0.8, (42, 8)); b3 = d.newball((200, 200)); show(d, b3, t1 + 0.3, rec(d, 't', t1 + 0.3))
t2 = d.pas(b3, t1 + 0.6, rec(d, 'm1', t1 + 1.1), 0.5); t2 = catch(d, b3, t2, 'm1', 0.7); hide(d, b3, t2)       # andra räddningen
d.mv('m1', t2, t2 + 1.4, (50, 48)); d.mv('m2', t2, t2 + 1.4, (50, 8))
fp = [(0, 'Förflytta till stolpen', 'Mv2 passar – spela tillbaka med ett tillslag.'),
      (2.6, 'Förflytta till andra halvan', 'Snabba sidledssteg, tyngden på framfoten.'),
      (ts - 0.2, 'Tränaren skjuter – rädda', 'Direkt upp i grundposition igen.'),
      (t2 - 0.4, 'Andra skottet: motsatt halva', 'Byt uppgift efter tre repetitioner.')]
finish(d, 'svb35673', 'futsal-mv-dubbelraddning-of-svb35673', ['Futsal MV: tillbakaspel', 'Förflyttning och dubbelräddning'], '2 MV + målvaktstränare · 7 × 7 m · Ett mål', fp, 'MÅLVAKT',
       [('box', *BX)], [lab(ts - 0.1, ts + 0.7, (70, 18), 'RÄDDNING 1'), lab(t2 - 0.6, t2 + 0.4, (30, 18), 'RÄDDNING 2')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb34246 Futsal: hög press 4 mot 4 med joker bakåt ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('jk', 'J', JK, (50, 102))
team(d, 'b', B, [(28, 82), (72, 82), (50, 70), (50, 36)], [''] * 4)            # tre bak + pivot
team(d, 'r', R, [(34, 64), (66, 64), (50, 56), (50, 28)], [''] * 4)            # tre pressar högt + markerar pivoten
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'b0', 1.2)); d.mv('r0', t - 0.4, t + 0.6, (32, 76))
t = d.pas(b, t + 0.4, rec(d, 'jk', t + 1.1)); tj = t                                                         # via jokern
d.mv('b1', t - 0.6, t + 0.4, (76, 76)); d.mv('r1', t, t + 0.9, (70, 72)); t = d.pas(b, t + 0.02, rec(d, 'b1', t + 0.8))
d.mv('r2', t - 0.3, t + 0.4, (60, 62)); tv = d.pas(b, t + 0.4, rec(d, 'r2', t + 0.8))                         # passningen mot pivoten bryts
d.mv('r2', tv, tv + 0.8, (56, 74)); d.carry(b, 'r2', tv, tv + 0.8)
d.mv('m1', tv + 0.4, tv + 1.0, (54, 94)); tg = shoot(d, b, tv + 0.9, (44, 101)); hide(d, b, tg + 0.3)
fp = [(0, 'Utrullning – tre pressar högt', 'Den fjärde markerar pivoten.'),
      (tj - 0.3, 'Anfallarna får spela via jokern', 'Jokern spelar bara direkt.'),
      (tv - 0.3, 'Stäng passningen till pivoten', 'Bollvinst – avsluta direkt.'),
      (tg, 'Mål inom 5 s: 2 poäng', 'Annars 1 poäng.')]
finish(d, 'svb34246', 'futsal-hog-press-joker-of-svb34246', ['Futsal: hög press', '4 mot 4 med joker bakåt'], '2 MV · 4 mot 4 + joker · 40 × 20 m · Två mål', fp, 'FÖRSVARSSPEL',
       [('box', *BX), ('line', [(16, 50), (84, 50)])], countdown(tv + 0.05, 5, (80, 70), (tg - tv) / 5) + [lab(tv, tv + 0.8, (66, 56), 'BOLLVINST'), lab(tg, tg + 1.2, (50, 88), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb35791 Futsal: 3 mot 3 + jokrar på kortsidorna ============
d = Drill(); BX = (26, 6, 74, 94)
d.p('jn', 'J', JK, (50, 1)); d.p('js', 'J', JK, (50, 99))
team(d, 'b', B, [(36, 76), (64, 72), (50, 56)], [''] * 3); team(d, 'g', GUL, [(40, 44), (60, 40), (50, 28)], [''] * 3)
b = d.newball(rec(d, 'b0', 0)); cnt = []
t = d.pas(b, 0.4, rec(d, 'js', 1.1)); cnt.append(t)
d.mv('b1', t - 0.6, t + 0.3, (66, 80)); t = d.pas(b, t + 0.02, rec(d, 'b1', t + 0.8)); cnt.append(t)
d.mv('b2', t - 0.6, t + 0.3, (40, 54)); d.mv('g0', t, t + 0.8, (44, 48)); t = d.pas(b, t + 0.3, rec(d, 'b2', t + 1.0)); cnt.append(t)
d.mv('b0', t - 0.8, t + 0.3, (64, 56)); d.mv('g1', t, t + 0.8, (62, 46)); t = d.pas(b, t + 0.3, rec(d, 'b0', t + 1.0)); cnt.append(t)
d.mv('b1', t - 0.8, t + 0.3, (34, 40)); t = d.pas(b, t + 0.3, rec(d, 'b1', t + 1.1)); cnt.append(t); t5 = t      # fem passningar
d.mv('jn', t - 0.4, t + 0.4, (40, 1)); t = d.pas(b, t + 0.3, rec(d, 'jn', t + 1.1)); tj = t
fp = [(0, '3 mot 3 + jokrar på kortsidorna', 'Jokrarna spelar med laget som har bollen.'),
      (2.2, 'Fem passningar först', 'Använd jokern bakom för spelvändning.'),
      (t5 - 0.2, 'Driv över kortsidan: 1 poäng', 'Eller …'),
      (tj - 0.3, '… passa jokern där: 2 poäng', 'Jokern spelar direkt tillbaka in.')]
finish(d, 'svb35791', 'futsal-3-mot-3-jokrar-kortsidor-of-svb35791', ['Futsal: 3 mot 3', 'Jokrar på kortsidorna'], '8 spelare · 3 mot 3 + 2 jokrar · 14 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], counter(cnt, (80, 50), '') + [lab(tj, tj + 1.2, (50, 12), '+2 POÄNG')])
for k in range(3): color_at(idx(d, f'g{k}'), lambda tt: GUL)

# ============ svb140456 Futsal: 1 mot 1 + MV med kontring till konport ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('a', '', B, (30, 92)); d.p('f', '', R, (70, 30)); d.p('qa', '', B, (24, 98)); d.p('qf', '', R, (80, 24))
b = d.newball(rec(d, 'mv', 0))
d.mv('a', 0.3, 1.6, (40, 62)); t = d.pas(b, 0.4, rec(d, 'a', 1.6), 1.2); d.mv('f', 0.4, 1.8, (52, 44))            # utkast – försvararen springer ut
d.mv('a', t, t + 1.0, (58, 46)); d.carry(b, 'a', t, t + 1.0); tf = t + 0.6                                     # fint och riktningsförändring
d.mv('f', t + 0.2, t + 1.0, (46, 40)); d.mv('a', t + 1.0, t + 1.6, (56, 26)); d.carry(b, 'a', t + 1.0, t + 1.6)
d.mv('mv', t + 1.2, t + 1.8, (54, 8)); ts = d.pas(b, t + 1.7, rec(d, 'mv', t + 2.1), 0.4); ts = catch(d, b, ts, 'mv', 0.5)   # räddning
d.mv('f', ts - 0.6, ts + 0.6, (34, 46)); t = d.pas(b, ts + 0.1, rec(d, 'f', ts + 1.0), 0.9)                       # målvakten startar kontringen
d.mv('f', t, t + 1.8, (32, 92)); d.carry(b, 'f', t, t + 1.8); tk = t + 1.8; hide(d, b, tk + 0.2)             # genom konporten
d.mv('a', ts, ts + 2.0, (42, 98))
fp = [(0, 'Utkast – försvararen springer ut', '1 mot 1 + MV.'),
      (tf - 0.4, 'Utmana med tempo och fint', 'Mål ger anfallaren 1 poäng.'),
      (ts - 0.4, 'Räddning – kontra direkt', 'Målvakten rullar ut till försvararen.'),
      (tk - 0.6, 'Genom konporten: 1 poäng', 'Byt led efter varje försök.')]
finish(d, 'svb140456', 'futsal-1-mot-1-mv-kontring-port-of-svb140456', ['Futsal: 1 mot 1 + MV', 'Kontring till konport'], 'Två led + MV · 15 × 12 m · Ett mål · 2 konportar', fp, 'AVSLUT',
       [('box', *BX), ('cone', 22, 92), ('cone', 38, 92), ('cone', 62, 92), ('cone', 78, 92)], [lab(ts - 0.3, ts + 0.7, (70, 14), 'RÄDDNING'), lab(tk, tk + 1.2, (30, 84), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb140459 Futsal: 3 mot 3 + joker mot två mål ============
d = Drill(); BX = (16, 10, 84, 90)
d.p('jk', 'J', JK, (50, 50))
team(d, 'b', B, [(30, 74), (66, 76), (48, 62)], [''] * 3); team(d, 'r', R, [(28, 44), (40, 34), (56, 40)], [''] * 3)
b = d.newball(rec(d, 'b0', 0))
d.mv('r0', 0.2, 1.2, (30, 30)); d.mv('r1', 0.2, 1.2, (34, 26)); d.mv('r2', 0.2, 1.2, (42, 32))                # försvaret samlas på vänster sida
d.mv('b0', 0.3, 1.0, (30, 50)); t = d.pas(b, 0.6, rec(d, 'b0', 1.2)); d.carry(b, 'b0', t, t + 0.3)
t = d.pas(b, t + 0.3, rec(d, 'jk', t + 1.0)); tv = t                                                         # spelvändning via jokern
d.mv('b1', t - 0.8, t + 0.4, (70, 32)); t = d.pas(b, t + 0.02, rec(d, 'b1', t + 0.9)); d.mv('r2', t - 0.4, t + 0.6, (56, 26))
tg = shoot(d, b, t + 0.2, (70, 9)); hide(d, b, tg + 0.3)
fp = [(0, '3 mot 3 + joker, två mål var', 'Jokern spelar med laget som har bollen.'),
      (1.4, 'Titta upp – var är det öppet?', 'Motståndarna samlas på ena sidan.'),
      (tv - 0.2, 'Vänd spelet', 'Från ena kanten till den andra.'),
      (tg - 0.2, 'Mål efter spelvändning: 2 poäng', 'Vanligt mål ger 1 poäng.')]
finish(d, 'svb140459', 'futsal-3-mot-3-joker-tva-mal-of-svb140459', ['Futsal: 3 mot 3 + joker', 'Mot två mål'], '7 spelare · 15 × 12 m · 2 små mål per lag', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('cone', 24, 10), ('cone', 36, 10), ('cone', 64, 10), ('cone', 76, 10), ('cone', 24, 90), ('cone', 36, 90), ('cone', 64, 90), ('cone', 76, 90)],
       [lab(tv - 0.1, tv + 0.8, (66, 56), 'VÄND'), lab(tg, tg + 1.2, (70, 18), '+2 POÄNG')])

# ============ svb140060 Futsal: ta bollen – med genombrottspoäng ============
d = Drill(); BX = (26, 4, 74, 96)
team(d, 'b', B, [(36, 90), (64, 90)], [''] * 2); team(d, 'r', R, [(40, 50), (60, 54)], [''] * 2)
b1 = d.newball(rec(d, 'b0', 0)); b2 = d.newball(rec(d, 'b1', 0))
d.mv('b0', 0.3, 1.6, (40, 64)); d.carry(b1, 'b0', 0.3, 1.6); d.mv('b1', 0.3, 1.6, (62, 66)); d.carry(b2, 'b1', 0.3, 1.6)
d.mv('r0', 1.0, 1.9, (42, 60)); tv = 2.0; d.mv('r0', tv, tv + 1.6, (40, 14)); d.mv('b0', tv, tv + 1.2, (46, 40))     # erövrar och driver till zon C
d.carry(b1, 'r0', tv, tv + 1.6); hide(d, b1, tv + 1.8)
d.mv('r1', 1.2, 2.2, (58, 58)); d.mv('b1', 1.6, 2.4, (68, 52)); d.carry(b2, 'b1', 1.6, 2.4)                 # skyddar bollen med kroppen
d.mv('b1', 2.4, 3.8, (66, 14)); d.carry(b2, 'b1', 2.4, 3.8); d.mv('r1', 2.4, 3.6, (60, 26)); tb = 3.8; hide(d, b2, tb + 0.3)   # genombrott
d.mv('b1', tb + 0.4, tb + 2.8, (64, 90)); d.mv('b0', tv + 1.4, tv + 2.8, (36, 90))
b3 = d.newball((200, 200)); show(d, b3, tb + 2.9, rec(d, 'b1', tb + 2.9)); d.mv('b1', tb + 3.0, tb + 4.2, (60, 66)); d.carry(b3, 'b1', tb + 3.0, tb + 4.2)
fp = [(0, 'Driv in bollarna i mittzonen', 'Inga passningar.'),
      (tv - 0.4, 'Försvaret erövrar – in i zon C', 'Bryt mellan tillslagen.'),
      (2.6, 'Skydda bollen med kroppen', 'Snedställd, kontroll med sulan.'),
      (tb - 0.2, 'Genombrott till zon C: 1 poäng', 'Hämta ny boll i zon A.')]
finish(d, 'svb140060', 'futsal-ta-bollen-genombrott-of-svb140060', ['Futsal: ta bollen', 'Med genombrottspoäng'], '8 spelare · 20 × 12 m · Tre zoner', fp, 'ÅTERERÖVRING',
       [('box', *BX), ('line', [(26, 22), (74, 22)]), ('line', [(26, 78), (74, 78)])],
       [lab(0.1, 1.2, (82, 88), 'A'), lab(0.1, 1.2, (82, 50), 'B'), lab(0.1, 1.2, (82, 12), 'C'), lab(tv + 1.6, tv + 2.4, (36, 22), 'ZON C'), lab(tb, tb + 1.2, (66, 26), '+1 POÄNG')])

# ============ svb69880 Futsal: vågor 1–2–3 med kontring till konportar ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('s1', '1', B, (50, 92)); d.p('s2', '2', B, (22, 92)); d.p('s3', '3', B, (78, 92))
d.p('q1', '', B, (50, 98)); d.p('q2', '', B, (22, 98))
b = d.newball(rec(d, 'mv', 0))
d.mv('s1', 0.2, 1.6, (50, 56)); t = d.pas(b, 0.4, rec(d, 's1', 1.6), 1.2); d.mv('s1', t, t + 1.0, (50, 30)); d.carry(b, 's1', t, t + 1.0)
d.mv('mv', t + 0.6, t + 1.2, (46, 8)); tg = shoot(d, b, t + 1.0, (56, -1)); hide(d, b, tg + 0.3)                # våg 1: 1 mot 0
d.mv('s1', tg, tg + 1.2, (50, 36)); b2 = d.newball((200, 200)); show(d, b2, tg + 0.4, rec(d, 'mv', tg + 0.4))
d.mv('s2', tg + 0.3, tg + 1.8, (26, 50)); d.mv('s3', tg + 0.3, tg + 2.2, (72, 50)); t = d.pas(b2, tg + 0.6, rec(d, 's2', tg + 1.8), 1.2); t2 = tg + 0.4
d.mv('s2', t, t + 0.8, (34, 34)); d.carry(b2, 's2', t, t + 0.8); d.mv('s1', t, t + 0.8, (40, 30))
d.mv('s3', t + 0.4, t + 1.4, (64, 24)); tv = d.pas(b2, t + 0.8, rec(d, 's1', t + 1.2), 0.4)                    # försvararen bryter passningen i sidled
d.mv('s1', tv, tv + 1.6, (60, 92)); d.carry(b2, 's1', tv, tv + 1.6); tk = tv + 1.6; hide(d, b2, tk + 0.2)         # kontring genom konporten
fp = [(0, 'Våg 1: 1 mot 0', 'Attackera bollen med sulan och full fart.'),
      (t2, 'Våg 2: 2 mot 1', 'Spelare 1 försvarar – stäng passningen i sidled.'),
      (tv - 0.3, 'Bollvinst – kontra!', 'Genom en konport ger 1 poäng.'),
      (tk - 0.2, 'Kontring genom porten: 1 poäng', 'Sedan våg 3: 3 mot 2 – in centralt, ut på kanten.')]
finish(d, 'svb69880', 'futsal-vagor-1-2-3-kontring-of-svb69880', ['Futsal: vågor 1–2–3', 'Med kontring till konportar'], '1 MV · minst 6 utespelare · 20 × 20 m · Ett mål', fp, 'AVSLUT',
       [('box', *BX), ('cone', 28, 86), ('cone', 40, 86), ('cone', 60, 86), ('cone', 72, 86)],
       [lab(tg, tg + 0.8, (50, 14), 'MÅL'), lab(tv, tv + 0.8, (40, 22), 'BOLLVINST'), lab(tk, tk + 1.2, (66, 80), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
