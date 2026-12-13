# Övningsfabrikens egna versioner, omgång 48. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *
GUL = (242, 207, 69)

# ============ svb370 Friläge 2 mot 1 – avslut inne i zonen ============
d = Drill()
d.p('m2', 'D', MVC, (50, 6)); d.p('a', 'A', B, (36, 72)); d.p('b', 'B', B, (64, 70)); d.p('c', 'C', R, (50, 42))
bb = d.newball(rec(d, 'a', 0))
d.mv('a', 0.4, 1.6, (38, 52)); d.carry(bb, 'a', 0.4, 1.6); d.mv('c', 0.8, 1.8, (44, 44))
d.mv('b', 0.6, 2.0, (64, 44)); t = d.pas(bb, 1.7, rec(d, 'b', 2.4), 0.7); d.carry(bb, 'b', t, t + 0.4); t += 0.4
d.mv('c', t - 0.6, t + 0.4, (58, 38)); d.mv('a', t - 0.8, t + 0.6, (42, 26))
t = d.pas(bb, t, rec(d, 'a', t + 0.7), 0.7); d.mv('a', t, t + 0.4, (44, 21)); d.carry(bb, 'a', t, t + 0.4); tz = t; t += 0.4
d.mv('m2', tz - 0.2, t, (46, 8)); tg = shoot(d, bb, t + 0.05, (57, -1)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.3, tg + 2.0, [('a', (36, 72)), ('b', (64, 70)), ('c', (50, 42)), ('m2', (50, 6))])
fp = [(0, '2 mot 1 mot målvakt', 'A och B anfaller, D står i mål.'),
      (1.7, 'Spela dig fri', 'Passa i rätt läge.'),
      (tz - 0.3, 'In i avslutszonen', 'Avslut bara inifrån zonen.'),
      (tg - 0.2, 'Mål!', 'Sedan vänder övningen.')]
finish(d, 'svb370', 'frilage-2-mot-1-zon-of-svb370', ['Friläge 2 mot 1', 'Avslut inne i zonen'], '2 mot 1 + MV · 20 × 15 m', fp, 'MÅLVAKT',
       [('box', *BXF), ('zone', 30, 4, 70, 24, GUL, 'AVSLUTSZON'), ('zone', 30, 76, 70, 96, GUL, 'AVSLUTSZON')], [lab(tg, tg + 1.0, (26, 12), 'MÅL!')])
tva_mal()

# ============ svb371 Fånga djupledspassningen – rulla ut ============
d = Drill()
d.p('a', 'A', MVC, (44, 88)); d.p('c', 'C', MVC, (56, 88)); d.p('b', 'B', MVC, (44, 12)); d.p('dd', 'D', MVC, (56, 12))
bb = d.newball(rec(d, 'a', 0))
d.mv('b', 0.8, 1.8, (44, 22)); t = d.pas(bb, 0.4, rec(d, 'b', 1.8), 1.4); catch(d, bb, t, 'b', 0.6); t1 = t; t += 0.6
d.mv('c', t + 0.4, t + 1.4, (55, 84)); t = d.pas(bb, t, rec(d, 'c', t + 1.4), 1.4); catch(d, bb, t, 'c', 0.6); t2 = t
d.mv('b', t1 + 0.8, t1 + 2.0, (44, 12)); t += 0.6
d.mv('dd', t + 0.4, t + 1.4, (56, 22)); t = d.pas(bb, t, rec(d, 'dd', t + 1.4), 1.4); catch(d, bb, t, 'dd', 0.6); t3 = t; hide(d, bb, t + 0.65)
tillbaka(d, t + 0.6, t + 1.6, [('dd', (56, 12)), ('c', (56, 88))])
fp = [(0, 'A spelar längs marken mot B', 'B springer fram.'),
      (t1 - 0.4, 'Fånga före konmålet', 'Ner bakom bollen.'),
      (t1 + 0.6, 'Rulla ut till C', 'Inte sparka.'),
      (t3 - 1.4, 'Nu åt andra hållet', 'D springer fram och fångar.')]
finish(d, 'svb371', 'fanga-djupled-rulla-ut-of-svb371', ['Fånga djupledspassningen', 'Rulla ut'], '4 barn i två par · 15–20 m', fp, 'MÅLVAKT',
       [('cone', 38, 26), ('cone', 62, 26), ('cone', 38, 74), ('cone', 62, 74)], [lab(t1, t1 + 0.9, (24, 24), 'FÅNGA'), lab(t2, t2 + 0.9, (76, 84), 'FÅNGA')])

# ============ svb372 Avstyra dribbling – poäng till målvakten ============
d = Drill()
d.p('b', 'B', MVC, (50, 8)); d.p('a', 'A', B, (50, 84)); d.p('c', 'C', MVC, (70, 92)); d.p('dd', 'D', R, (30, 8))
bb = d.newball(rec(d, 'a', 0))
d.mv('a', 0.4, 2.2, (50, 42)); d.carry(bb, 'a', 0.4, 2.2); d.mv('b', 1.0, 2.4, (50, 28))
d.mv('a', 2.2, 2.7, (57, 36)); d.carry(bb, 'a', 2.2, 2.7)
d.mv('b', 2.4, 2.8, (56, 31)); tb = d.pas(bb, 2.75, rec(d, 'b', 3.0), 0.25); catch(d, bb, tb, 'b', 0.7)
d.mv('a', tb + 0.4, tb + 2.4, (50, 90)); d.mv('c', tb + 0.6, tb + 1.8, (76, 94))
d.mv('b', tb + 0.7, tb + 2.2, (50, 50)); d.carry(bb, 'b', tb + 0.7, tb + 2.4); te = tb + 2.4
tillbaka(d, te + 0.2, te + 2.0, [('b', (50, 8)), ('a', (50, 84)), ('c', (70, 92))])
fp = [(0, 'A dribblar mot B:s mål', 'B möter.'),
      (2.0, 'Vänta ut – gå ner i rätt läge', 'Blocka med kroppen på sidan.'),
      (tb, 'Avstyrd: 1 poäng till målvakten', 'A backar till sitt mål.'),
      (tb + 1.0, 'B utmanar nästa', 'Mål ger anfallaren en poäng.')]
finish(d, 'svb372', 'avstyra-dribbling-poang-mv-of-svb372', ['Avstyra dribbling', 'Poäng till målvakten'], '1 mot 1 med två mål · 10–15 m', fp, 'MÅLVAKT',
       [('cone', 36, 50), ('cone', 64, 50)], [lab(tb, tb + 1.2, (72, 28), '+1 MV')])
tva_mal()

# ============ svb373 Friläge – högst två tillslag ============
d = Drill()
d.p('m1', 'A', MVC, (50, 8)); d.p('m2', 'C', MVC, (50, 92)); d.p('b', 'B', B, (62, 16)); d.p('dd', 'D', R, (38, 84))
bb = d.newball(rec(d, 'm1', 0))
d.mv('b', 0.5, 1.9, (53, 42)); t = d.pas(bb, 0.4, rec(d, 'b', 1.9), 1.5)
d.mv('b', t, t + 0.35, (52, 46)); d.carry(bb, 'b', t, t + 0.35); t2 = t; t += 0.35
d.mv('m2', t - 0.3, t + 0.3, (46, 86)); tg = d.pas(bb, t + 0.05, rec(d, 'm2', t + 0.8), 0.75); catch(d, bb, tg, 'm2', 0.6); hide(d, bb, tg + 0.65)
d.mv('b', tg, tg + 1.6, (62, 16))
b2 = d.newball(rec(d, 'm2', tg + 0.6)); d.mv('dd', tg + 0.9, tg + 2.3, (47, 58))
t = d.pas(b2, tg + 0.8, rec(d, 'dd', tg + 2.3), 1.5); d.mv('dd', t, t + 0.35, (48, 54)); d.carry(b2, 'dd', t, t + 0.35); t += 0.35
d.mv('m1', t - 0.3, t + 0.3, (54, 14)); tg2 = d.pas(b2, t + 0.05, rec(d, 'm1', t + 0.8), 0.75); catch(d, b2, tg2, 'm1', 0.6); hide(d, b2, tg2 + 0.65)
tillbaka(d, tg2 + 0.6, tg2 + 2.2, [('dd', (38, 84)), ('m1', (50, 8)), ('m2', (50, 92))])
fp = [(0, 'A spelar bollen mot C', 'B följer bollen.'),
      (t2 - 0.3, 'Två tillslag – avsluta', 'Innan bollen passerar mittlinjen.'),
      (tg - 0.5, 'Målvakt: gå ut i rätt läge', 'Gör dig stor.'),
      (tg + 0.8, 'Åt andra hållet', 'D avslutar mot A.')]
finish(d, 'svb373', 'frilage-tva-tillslag-of-svb373', ['Friläge', 'Högst två tillslag'], '2 MV + 2 anfallare · 15–20 m', fp, 'MÅLVAKT',
       [('line', [(30, 50), (70, 50)])], [lab(t2, t2 + 0.9, (70, 50), '2 TILLSLAG')])
tva_mal()

# ============ svb374 Först till bollen – joker i mittzonen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('j', 'J', JK, (50, 50))
team(d, 'b', B, [(30, 58), (70, 60), (36, 40), (64, 40)], [''] * 4)
team(d, 'r', R, [(42, 64), (58, 58), (44, 42), (68, 50)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('j', (48, 50)), ('b3', (64, 40))], fly=0.7, hold=0.35)
d.mv('r3', arr[0], arr[1] + 0.2, (66, 44))
t = arr[-1]; d.mv('b3', t, t + 1.4, (58, 20)); d.carry(bb, 'b3', t, t + 1.4); ti = t + 0.4
d.mv('r3', t + 0.2, t + 0.9, (64, 37)); d.mv('m2', t + 0.4, t + 1.4, (54, 13)); t += 1.4
tg = shoot(d, bb, t + 0.05, (42, -1)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.3, tg + 2.2, [('b3', (64, 40)), ('r3', (68, 50)), ('j', (50, 50)), ('b0', (30, 58)), ('m2', (50, 6))])
fp = [(0, '4 mot 4 + joker i mittzonen', 'Jokern spelar med bollhållande lag.'),
      (arr[0], 'Spela via jokern', '5 mot 4 i mitten.'),
      (ti - 0.2, 'Driv in i anfallszonen', 'Motståndarna får inte följa med.'),
      (tg - 0.4, 'Friläge mot målvakten', 'Byt målvakt efter några minuter.')]
finish(d, 'svb374', 'forst-till-bollen-joker-of-svb374', ['Först till bollen', 'Joker i mittzonen'], '4 mot 4 + joker + 2 MV · 25–35 × 15 m', fp, 'MÅLVAKT',
       tredjedelar(), [lab(arr[0], arr[0] + 1.0, (66, 56), 'JOKER'), lab(tg, tg + 1.0, (26, 12), 'MÅL!')])
tva_mal()

# ============ svb375 Fånga volleyn – ovanför huvudet ============
d = Drill()
d.p('a', 'A', MVC, (50, 88)); d.p('b', 'B', MVC, (50, 12))
bb = d.newball(rec(d, 'a', 0))
d.mv('b', 0.8, 1.7, (50, 28)); t = d.pas(bb, 0.5, rec(d, 'b', 1.8), 1.3); catch(d, bb, t, 'b', 0.8); t1 = t; t += 0.8
d.mv('b', t, t + 0.8, (50, 12)); d.carry(bb, 'b', t, t + 0.8); t += 1.0
d.mv('a', t + 0.3, t + 1.2, (50, 72)); t = d.pas(bb, t, rec(d, 'a', t + 1.3), 1.3); catch(d, bb, t, 'a', 0.8); t2 = t
d.mv('a', t + 0.8, t + 1.6, (50, 88)); d.carry(bb, 'a', t + 0.8, t + 1.6)
fp = [(0, 'A slår en volley', 'Mot B:s planhalva.'),
      (t1 - 0.6, 'Spring fram – fånga högt', 'Innan bollen studsar.'),
      (t1 + 0.8, 'Tillbaka till baslinjen', 'Sedan B:s volley.'),
      (t2 - 0.4, 'Ovanför huvudet i W-grepp', 'Lågt eller studs: poäng till skytten.')]
finish(d, 'svb375', 'fanga-volley-ovanfor-huvudet-of-svb375', ['Fånga volleyn', 'Ovanför huvudet'], '1 mot 1 · 15 × 5 m', fp, 'MÅLVAKT',
       [('box', 38, 8, 62, 92), ('line', [(38, 50), (62, 50)])], [lab(t1, t1 + 1.0, (74, 28), 'HÖGT'), lab(t2, t2 + 1.0, (74, 72), 'HÖGT')])

# ============ svb377 Fånga höga bollar – titta på tränaren ============
d = Drill()
d.p('a', 'MV', MVC, (30, 30)); d.p('b', 'MV', MVC, (70, 34)); d.p('c', 'MV', MVC, (50, 66)); d.p('t', 'T', T_COL, (50, 90))
P1 = {'a': (44, 26), 'b': (74, 52), 'c': (32, 56)}; P2 = {'a': (64, 30), 'b': (60, 66), 'c': (30, 40)}; P3 = {'a': (30, 30), 'b': (70, 34), 'c': (50, 66)}
for k in 'abc': d.mv(k, 0.3, 1.8, P1[k]); d.mv(k, 3.2, 4.8, P2[k]); d.mv(k, 6.6, 8.2, P3[k])
for k in 'abc':
    bb = d.newball(rec(d, k, 0)); d.carry(bb, k, 0, 5.0)
    x, y = P2[k]; q = d.pas(bb, 5.1, (x + 1.8, y - 4), 0.45); t = d.pas(bb, q, rec(d, k, q + 0.45), 0.45); d.carry(bb, k, t, 8.6)
fp = [(0, 'Spring med bollen i händerna', 'Titta på tränaren.'),
      (1.8, 'Gul kon: stanna – bollen högt', 'W-grepp.'),
      (3.2, 'Röd kon: jämfota upphopp', 'Bollen så högt som möjligt.'),
      (5.0, 'Grön kon: kasta upp och fånga', 'I högsta punkten.')]
finish(d, 'svb377', 'fanga-hoga-bollar-titta-upp-of-svb377', ['Fånga höga bollar', 'Titta på tränaren'], '3 MV med boll', fp, 'MÅLVAKT',
       [('box', 20, 20, 80, 80)], [lab(1.8, 3.0, (68, 90), 'GUL'), lab(3.2, 4.6, (68, 90), 'RÖD'), lab(5.0, 6.4, (68, 90), 'GRÖN')])

if __name__ == "__main__": render(C, sys.argv)
