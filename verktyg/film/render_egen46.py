# Övningsfabrikens egna versioner, omgång 46. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *
MO = straff(38, 62, 4, 14) + straff(38, 62, 96, 86)

# ============ svb163 Distansskott – låga skott och korgen ============
d = Drill()
d.p('m1', 'A', MVC, (50, 92)); d.p('m2', 'C', MVC, (50, 8)); d.p('s0', 'B', B, (50, 70)); d.p('s1', 'D', R, (50, 30))
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.5, rec(d, 's0', 1.3), 0.8); d.mv('s0', t, t + 0.5, (46, 66)); d.carry(bb, 's0', t, t + 0.5); t += 0.5
d.mv('m2', t - 0.2, t + 0.5, (48, 9)); ts = d.pas(bb, t, rec(d, 'm2', t + 1.1), 1.1); catch(d, bb, ts, 'm2', 0.7); t1 = ts
t = d.pas(bb, ts + 0.7, rec(d, 's1', ts + 1.5), 0.8); d.mv('s1', t, t + 0.5, (54, 34)); d.carry(bb, 's1', t, t + 0.5); t += 0.5
d.mv('m1', t - 0.2, t + 0.5, (52, 91)); ts2 = d.pas(bb, t, rec(d, 'm1', t + 1.1), 1.1); catch(d, bb, ts2, 'm1', 0.7); hide(d, bb, ts2 + 0.75)
tillbaka(d, ts2 + 0.6, ts2 + 1.6, [('s0', (50, 70)), ('s1', (50, 30)), ('m1', (50, 92)), ('m2', (50, 8))])
fp = [(0, 'A rullar ut till B', 'B vänder och skjuter.'),
      (t1 - 1.2, 'Skott längs marken', 'Gå ner bakom bollen.'),
      (t1, 'Händerna som en korg', 'Benen nära varandra.'),
      (ts2 - 1.2, 'C rullar ut till D', 'Byt uppgifter efter tio skott.')]
finish(d, 'svb163', 'distansskott-laga-korgen-of-svb163', ['Distansskott', 'Låga skott och korgen'], '2 MV + 2 skyttar · mål 20–25 m isär', fp, 'MÅLVAKT',
       [('cone', 30, 50), ('cone', 70, 50)], [lab(t1, t1 + 1.0, (74, 12), 'KORGEN'), lab(ts2, ts2 + 1.0, (74, 88), 'KORGEN')])
tva_mal()

# ============ svb164 Distansskott – direktskott ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
d.p('a', 'A', B, (30, 40)); d.p('f', 'F', B, (22, 34)); d.p('b', 'B', B, (70, 42)); d.p('e', 'E', B, (78, 36)); d.p('dd', 'D', B, (70, 62)); d.p('c', 'C', B, (78, 68))
bb = d.newball(rec(d, 'a', 0))
d.mv('b', 0.6, 1.6, (60, 52)); t = d.pas(bb, 0.9, rec(d, 'b', 1.6), 0.7); tb = t
d.mv('m1', t - 0.1, t + 0.4, (46, 94)); ts = d.pas(bb, t + 0.02, rec(d, 'm1', t + 0.8), 0.78); catch(d, bb, ts, 'm1', 0.6); hide(d, bb, ts + 0.65)
d.mv('b', ts, ts + 1.6, (84, 30))
b2 = d.newball(rec(d, 'dd', ts + 0.4)); d.mv('a', ts + 0.2, ts + 1.2, (42, 48))
t = d.pas(b2, ts + 0.6, rec(d, 'a', ts + 1.3), 0.7); ta = t
d.mv('m2', t - 0.1, t + 0.4, (54, 6)); ts2 = d.pas(b2, t + 0.02, rec(d, 'm2', t + 0.8), 0.78); catch(d, b2, ts2, 'm2', 0.6); hide(d, b2, ts2 + 0.65)
d.mv('a', ts2, ts2 + 1.6, (16, 30))
tillbaka(d, ts2 + 1.8, ts2 + 3.0, [('a', (30, 40)), ('b', (70, 42)), ('m1', (50, 94)), ('m2', (50, 6))])
fp = [(0, 'A passar till B', 'B skjuter direkt mot målvakt 1.'),
      (tb, 'Direktskott – ingen mottagning', 'Målvakt: grundposition.'),
      (ts + 0.4, 'B ställer sig bakom E', 'D passar till A.'),
      (ta, 'A skjuter direkt mot målvakt 2', 'Räkna räddningarna.')]
finish(d, 'svb164', 'distansskott-direktskott-of-svb164', ['Distansskott', 'Direktskott'], '2 MV + 6 skyttar · mål 20–25 m isär', fp, 'MÅLVAKT',
       [('cone', 30, 46), ('cone', 70, 46), ('cone', 70, 68)], [lab(ts, ts + 1.0, (26, 88), 'RÄDDNING'), lab(ts2, ts2 + 1.0, (74, 12), 'RÄDDNING')])
tva_mal()

# ============ svb165 Vinkelskott – flytta till rätt vinkel ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 6)); d.p('m2', 'MV', MVC, (12, 8))
d.p('a', 'A', B, (22, 50)); d.p('b', 'B', B, (34, 32)); d.p('f', 'F', B, (16, 58))
d.p('c', 'C', R, (78, 50)); d.p('dd', 'D', R, (66, 32)); d.p('e', 'E', R, (84, 58))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.4, rec(d, 'b', 1.1), 0.7); d.mv('m1', t - 0.4, t + 0.5, (44, 7))
d.mv('b', t, t + 0.5, (36, 28)); d.carry(bb, 'b', t, t + 0.5); tv = t; t += 0.5
ts = d.pas(bb, t, rec(d, 'm1', t + 0.6), 0.6); catch(d, bb, ts, 'm1', 0.6); hide(d, bb, ts + 0.65)
d.mv('b', ts, ts + 1.6, (12, 64)); d.mv('a', ts + 0.2, ts + 1.4, (34, 32))
b2 = d.newball(rec(d, 'c', ts + 0.6)); t = d.pas(b2, ts + 0.8, rec(d, 'dd', ts + 1.5), 0.7); d.mv('m1', t - 0.6, t + 0.4, (56, 7))
d.mv('dd', t, t + 0.5, (64, 28)); d.carry(b2, 'dd', t, t + 0.5); tv2 = t; t += 0.5
ts2 = d.pas(b2, t, rec(d, 'm1', t + 0.6), 0.6); catch(d, b2, ts2, 'm1', 0.6); hide(d, b2, ts2 + 0.65)
tillbaka(d, ts2 + 0.6, ts2 + 2.0, [('m1', (50, 6)), ('b', (34, 32)), ('a', (22, 50))])
fp = [(0, 'A passar till B', 'Målvakten startar mitt i målet.'),
      (tv - 0.3, 'Flytta till rätt vinkel', 'Mitt mellan bollen och målet.'),
      (ts + 0.5, 'B bakom F – A tar B:s plats', 'Nu från andra sidan.'),
      (tv2 - 0.3, 'Flytta med bollen', 'Stilla när skottet går.')]
finish(d, 'svb165', 'vinkelskott-ratt-vinkel-of-svb165', ['Vinkelskott', 'Flytta till rätt vinkel'], '2 MV + 6 utespelare · ett mål', fp, 'MÅLVAKT',
       [('box', 16, 4, 84, 70)] + straff(30, 70, 4, 22), [lab(tv, tv + 1.0, (54, 18), 'VINKLA'), lab(tv2, tv2 + 1.0, (46, 18), 'VINKLA')])
ett_mal(0)

# ============ svb166 Skott från olika avstånd – långskott ger dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
d.p('a', 'A', B, (34, 72)); d.p('b', 'B', B, (66, 74)); d.p('dd', 'D', R, (50, 62))
d.p('c', 'C', B, (50, 30)); d.p('e', 'E', R, (32, 34)); d.p('f', 'F', R, (68, 32))
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'a', 1.1), 0.7); d.mv('a', t, t + 0.5, (36, 64)); d.carry(bb, 'a', t, t + 0.5); t += 0.5
d.mv('dd', t - 0.6, t + 0.2, (44, 60))
d.mv('m2', t - 0.1, t + 0.5, (46, 7)); ts = d.pas(bb, t, rec(d, 'm2', t + 1.1), 1.1); catch(d, bb, ts, 'm2', 0.6); hide(d, bb, ts + 0.65)
d.mv('c', ts - 0.6, ts + 0.3, (46, 18))
b2 = d.newball(rec(d, 'm1', ts + 0.4)); d.mv('dd', ts + 0.3, ts + 1.2, (58, 80))
t = d.pas(b2, ts + 0.6, rec(d, 'dd', ts + 1.2), 0.6); d.carry(b2, 'dd', t, t + 0.3); tb = t; t += 0.3
d.mv('e', t - 0.4, t + 0.6, (34, 40)); t = d.pas(b2, t, rec(d, 'e', t + 1.0), 1.0); d.carry(b2, 'e', t, t + 0.3); t += 0.3
d.mv('m1', t - 0.1, t + 0.5, (46, 93)); ts2 = d.pas(b2, t, rec(d, 'm1', t + 1.2), 1.2); catch(d, b2, ts2, 'm1', 0.6); hide(d, b2, ts2 + 0.65)
tillbaka(d, ts2 + 0.5, ts2 + 2.0, [('a', (34, 72)), ('dd', (50, 62)), ('c', (50, 30)), ('e', (32, 34)), ('m1', (50, 94)), ('m2', (50, 6))])
fp = [(0, '2 mot 1 på varje planhalva', 'Målvakt 1 spelar ut till A eller B.'),
      (ts - 1.1, 'Skott från egen planhalva: 2 poäng', 'Målvakt: fånga långskottet.'),
      (tb - 0.2, 'D bryter – till E', 'C tar returer.'),
      (ts2 - 1.2, 'E skjuter från långt håll', 'Närskott: 1 poäng.')]
finish(d, 'svb166', 'skott-avstand-langskott-dubbelt-of-svb166', ['Skott från olika avstånd', 'Långskott ger dubbelt'], '2 mot 1 per planhalva + 2 MV · 25 × 20 m', fp, 'MÅLVAKT',
       plan(), [lab(tb - 0.1, tb + 0.9, (70, 86), 'BRYTNING')])
tva_mal()

# ============ svb168 Friläge – avslut inom fem sekunder ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
d.p('a', 'A', B, (40, 74)); d.p('b', 'B', R, (48, 76)); d.p('c', 'C', B, (86, 30)); d.p('dd', 'D', R, (86, 38)); d.p('e', '', B, (14, 66)); d.p('f', '', R, (14, 74))
bb = d.newball(rec(d, 'm1', 0))
d.mv('a', 0.6, 1.6, (42, 58)); t = d.pas(bb, 0.4, rec(d, 'a', 1.6), 1.2); ta = t
d.mv('a', t, t + 1.6, (46, 26)); d.carry(bb, 'a', t, t + 1.6)
d.mv('b', t + 0.1, t + 1.7, (54, 34)); d.mv('m2', t + 0.4, t + 1.6, (50, 15)); t += 1.6
tg = shoot(d, bb, t + 0.05, (58, -1)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.3, tg + 2.2, [('a', (40, 74)), ('b', (48, 76)), ('m2', (50, 6))])
fp = [(0, 'Målvakt 1 spelar fram bollen', 'Framför spelare A.'),
      (ta - 0.2, 'A rör bollen – B får starta', 'Avsluta inom fem sekunder.'),
      (ta + 0.8, 'Målvakt: gå ut och minska vinkeln', 'Gör dig stor – vänta ut.'),
      (tg - 0.3, 'Avslut i tid', 'Sedan C och D åt andra hållet.')]
finish(d, 'svb168', 'frilage-fem-sekunder-of-svb168', ['Friläge', 'Avslut inom fem sekunder'], '1 mot 1 + 2 MV · mål 20–25 m isär', fp, 'MÅLVAKT',
       plan() + MO, nedrakning(ta, tg, 5, (88, 50)))
tva_mal()

# ============ svb189 Friläge – målvakten spelar med ute ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
d.p('a', 'A', B, (36, 74)); d.p('b', 'B', B, (64, 74)); d.p('dd', 'D', R, (50, 40)); d.p('e', 'E', R, (82, 20))
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'a', 1.1), 0.7)
d.mv('a', t, t + 1.4, (40, 50)); d.carry(bb, 'a', t, t + 1.4); d.mv('b', t, t + 1.8, (64, 40)); d.mv('dd', t + 0.4, t + 1.4, (44, 42)); t += 1.4
d.mv('b', t, t + 0.9, (60, 24)); d.mv('m2', t - 0.2, t + 0.8, (56, 20))
tc = d.pas(bb, t, rec(d, 'm2', t + 0.8), 0.8); catch(d, bb, tc, 'm2', 0.7); hide(d, bb, tc + 0.75)
tillbaka(d, tc + 0.6, tc + 2.2, [('a', (36, 74)), ('b', (64, 74)), ('dd', (50, 40)), ('m2', (50, 6))])
fp = [(0, 'Målvakt 1 rullar ut', 'A och B anfaller 2 mot 1.'),
      (t - 1.2, 'Målvakten läser passningen', 'Prata med försvararen.'),
      (t, 'Ut ur målområdet', 'Målvakten spelar med.'),
      (tc - 0.1, 'Brytning utanför målområdet: 2 poäng', 'Sedan åt andra hållet.')]
finish(d, 'svb189', 'frilage-malvakt-spelar-ute-of-svb189', ['Friläge', 'Målvakten spelar med ute'], '2 mot 1 + 2 MV · 25 × 18 m', fp, 'MÅLVAKT',
       plan() + MO, [lab(tc, tc + 1.2, (76, 12), '+2')])
tva_mal()

# ============ svb240 Skott mot varandra – tillbaka på tre sekunder ============
d = Drill()
d.p('a', 'A', B, (50, 90)); d.p('b', 'B', R, (50, 10))
bb = d.newball(rec(d, 'a', 0))
d.mv('a', 0.4, 1.6, (50, 70)); d.carry(bb, 'a', 0.4, 1.6)
d.mv('b', 1.4, 1.9, (47, 10)); ts = d.pas(bb, 1.65, rec(d, 'b', 2.5), 0.85); catch(d, bb, ts, 'b', 0.5)
d.mv('a', 1.8, 3.4, (50, 90))
d.mv('b', ts + 0.5, ts + 1.7, (50, 30)); d.carry(bb, 'b', ts + 0.5, ts + 1.7); t = ts + 1.7
d.mv('a', t - 0.3, t + 0.2, (53, 90)); ts2 = d.pas(bb, t + 0.05, rec(d, 'a', t + 0.9), 0.85); catch(d, bb, ts2, 'a', 0.6)
d.mv('b', t + 0.2, t + 1.8, (50, 10)); tillbaka(d, ts2 + 0.6, ts2 + 1.4, [('a', (50, 90))])
fp = [(0, 'A spelar fram och skjuter', 'B räddar.'),
      (1.8, 'Tillbaka till målet – tre sekunder', 'Grundposition innan skottet.'),
      (ts + 0.5, 'B spelar fram och skjuter', 'A har hunnit tillbaka.'),
      (ts2, 'Fånga eller styr ut', 'Variant: rulla bollen mot B.')]
finish(d, 'svb240', 'skott-mot-varandra-tre-sek-of-svb240', ['Skott mot varandra', 'Tillbaka på tre sekunder'], '1 mot 1 med två mål · 14–18 m', fp, 'MÅLVAKT',
       [('cone', 36, 50), ('cone', 64, 50)], nedrakning(1.8, ts + 1.7, 3, (80, 70)))
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
