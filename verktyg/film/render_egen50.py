# Övningsfabrikens egna versioner, omgång 50. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb200 Fallteknik från knä – först med förvarning ============
d = Drill()
d.p('a', 'A', MVC, (50, 86)); d.p('b', 'B', B, (50, 36))
bb = d.newball(rec(d, 'b', 0))
d.mv('a', 1.2, 1.7, (56, 86)); t = d.pas(bb, 1.0, rec(d, 'a', 1.75), 0.75); catch(d, bb, t, 'a', 0.6); t1 = t
d.mv('a', t + 0.6, t + 1.2, (50, 86)); t = d.pas(bb, t + 0.8, rec(d, 'b', t + 1.6), 0.8); d.carry(bb, 'b', t, t + 0.6); t += 0.6
d.mv('a', t + 0.15, t + 0.7, (44, 86)); t = d.pas(bb, t, rec(d, 'a', t + 0.75), 0.75); catch(d, bb, t, 'a', 0.6); t2 = t
d.mv('a', t + 0.6, t + 1.2, (50, 86)); t = d.pas(bb, t + 0.8, rec(d, 'b', t + 1.6), 0.8); d.carry(bb, 'b', t, t + 0.5)
fp = [(0, 'A på knä – rak rygg', 'B pekar åt vilket håll.'),
      (t1 - 0.6, 'Vik överkroppen åt sidan', 'Fånga med båda händer.'),
      (t1 + 1.4, 'Efter fem lyckade', 'Ingen förvarning.'),
      (t2, 'Fall åt sidan – inte bakåt', 'Byt efter 4–6 upprepningar.')]
finish(d, 'svb200', 'fallteknik-kna-forvarning-of-svb200', ['Fallteknik från knä', 'Först med förvarning'], '2 barn · mål 5–8 m isär', fp, 'MÅLVAKT',
       [('cone', 40, 36), ('cone', 60, 36)], [lab(0.2, 1.0, (70, 36), 'PEKAR')])
tva_mal()

# ============ svb199 Greppteknik midjehöjd – varannan med studs ============
d = Drill()
d.p('a', 'A', MVC, (50, 80)); d.p('b', 'B', MVC, (50, 20))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.5, rec(d, 'b', 1.4), 0.9); catch(d, bb, t, 'b', 0.6); t1 = t; t += 0.6
d.mv('a', t + 0.2, t + 1.0, (50, 74)); q = d.pas(bb, t, (51, 62), 0.6); t = d.pas(bb, q, rec(d, 'a', q + 0.45), 0.45); catch(d, bb, t, 'a', 0.6); tsd = q; t2 = t; t += 0.6
d.mv('a', t, t + 0.6, (50, 80)); d.carry(bb, 'a', t, t + 0.6); t += 0.6
t = d.pas(bb, t, rec(d, 'b', t + 0.9), 0.9); catch(d, bb, t, 'b', 0.6)
fp = [(0, 'Kast i midjehöjd', 'Gå ner mot bollen.'),
      (t1, 'Bollen in mot magen', 'Händerna som en korg.'),
      (tsd - 0.4, 'Varannan boll: studs', 'Följ bollen efter studsen.'),
      (t2 + 0.3, 'Fånga i midjehöjd', 'Kasta tillbaka.')]
finish(d, 'svb199', 'greppteknik-midja-studs-of-svb199', ['Greppteknik midjehöjd', 'Varannan med studs'], '2 barn · mål 5–8 m isär', fp, 'MÅLVAKT',
       [], [lab(tsd - 0.1, tsd + 0.7, (66, 62), 'STUDS')])
tva_mal()

# ============ svb196 Spel 3 mot 3 – alla ska ha rört bollen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(32, 70), (68, 66), (48, 46)], [''] * 3)
team(d, 'r', R, [(40, 56), (60, 50), (50, 26)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', (70, 62)), ('b2', (46, 40))], fly=0.75, hold=0.35)
d.mv('r1', arr[0] - 0.3, arr[1], (58, 44)); d.mv('r2', arr[1] - 0.3, arr[1] + 0.6, (44, 28))
t = arr[-1]; d.mv('b2', t, t + 0.6, (54, 30)); d.carry(bb, 'b2', t, t + 0.6); t += 0.6
d.mv('m2', t - 0.1, t + 0.4, (46, 6)); tg = shoot(d, bb, t + 0.05, (57, -1)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.4, tg + 2.2, [('b1', (68, 66)), ('b2', (48, 46)), ('r1', (60, 50)), ('r2', (50, 26)), ('m2', (50, 6))])
fp = [(0, 'Spel 3 mot 3 med målvakter', 'Alla tre ska röra bollen.'),
      (arr[0], 'Hitta den som inte rört bollen', 'Gör planen stor.'),
      (arr[1] + 0.3, 'Alla har rört – nu avslut', 'Målvakt: grundposition.'),
      (tg - 0.2, 'Mål räknas!', 'Byt målvakt efter några minuter.')]
finish(d, 'svb196', 'spel-3-mot-3-alla-rort-of-svb196', ['Spel 3 mot 3', 'Alla ska ha rört bollen'], '3 mot 3 + 2 MV · 25 × 20 m', fp, 'MÅLVAKT',
       plan(), counter([0.4] + arr, (90, 50), '') + [lab(tg, tg + 1.0, (26, 12), 'MÅL!')])
tva_mal()

# ============ svb195 Igångsättning – utkast och spel framåt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(24, 76), (76, 76), (40, 66), (60, 62), (30, 40), (70, 38)], [''] * 6)
team(d, 'r', R, [(46, 80), (60, 74), (36, 56), (66, 52), (50, 36), (30, 24)], [''] * 6)
bb = d.newball(rec(d, 'r0', 0))
tg = shoot(d, bb, 0.6, (70, 101)); hide(d, bb, tg + 0.2)
b2 = d.newball(rec(d, 'm1', tg + 0.4)); d.mv('b0', tg, tg + 1.0, (22, 80))
t = d.pas(b2, tg + 1.0, rec(d, 'b0', tg + 1.7), 0.7); tk = tg + 1.0
d.mv('b0', t, t + 0.4, (24, 76)); d.carry(b2, 'b0', t, t + 0.4); t += 0.4
d.mv('b4', t - 0.6, t + 0.3, (28, 46)); t = d.pas(b2, t, rec(d, 'b4', t + 0.9), 0.9); d.carry(b2, 'b4', t, t + 0.4); tp = t
d.mv('r2', tk, tp, (34, 62)); d.mv('r0', tg, tk + 0.6, (40, 70))
t = d.pas(b2, t + 0.4, rec(d, 'b5', t + 1.3), 0.9); d.carry(b2, 'b5', t, t + 0.6)
tillbaka(d, t + 0.6, t + 2.4, [('b0', (24, 76)), ('b4', (30, 40)), ('r2', (36, 56)), ('r0', (46, 80))])
fp = [(0, 'Bollen ut – målvakten sätter igång', 'Med utkast.'),
      (tk - 0.2, 'Utkast till den fria', 'Kasta lätt och rakt.'),
      (tp - 0.9, 'Mottagaren spelar framåt', 'Till en medspelare.'),
      (tp, 'Igångsättning: 1 poäng', 'Mål ger också en poäng.')]
finish(d, 'svb195', 'igangsattning-utkast-framat-of-svb195', ['Igångsättning', 'Utkast och spel framåt'], '6 mot 6 + 2 MV · 50 × 60 m', fp, 'MÅLVAKT',
       plan() + straff(30, 70, 96, 82) + straff(30, 70, 4, 18), [lab(tp, tp + 1.2, (16, 46), '+1')])
tva_mal()

# ============ svb193 Igångsättning – utkast inom tre sekunder ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
d.p('a', 'A', B, (42, 62)); d.p('b', 'B', B, (82, 72)); d.p('c', 'C', B, (60, 38)); d.p('dd', 'D', B, (18, 28))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.5, rec(d, 'm1', 1.3), 0.8); catch(d, bb, t, 'm1', 1.0); ts = t; t += 1.0
t = d.pas(bb, t, rec(d, 'b', t + 0.9), 0.9); d.carry(bb, 'b', t, t + 0.35); t += 0.35
d.mv('c', t - 0.4, t + 0.5, (58, 32)); t = d.pas(bb, t, rec(d, 'c', t + 0.8), 0.8); d.carry(bb, 'c', t, t + 0.3); t += 0.3
d.mv('m2', t - 0.1, t + 0.4, (54, 7)); t = d.pas(bb, t, rec(d, 'm2', t + 0.7), 0.7); catch(d, bb, t, 'm2', 1.0); ts2 = t; t += 1.0
t = d.pas(bb, t, rec(d, 'dd', t + 0.9), 0.9); d.carry(bb, 'dd', t, t + 0.6)
tillbaka(d, t + 0.6, t + 1.6, [('c', (60, 38)), ('m2', (50, 6))])
fp = [(0, 'A skjuter rakt på målvakt 1', 'Fånga säkert.'),
      (ts, 'Utkast inom tre sekunder', 'Titta upp direkt.'),
      (ts + 1.5, 'B passar – C avslutar', 'Mot målvakt 2.'),
      (ts2, 'Igen: utkast inom tre', 'Till D.')]
finish(d, 'svb193', 'igangsattning-utkast-tre-sek-of-svb193', ['Igångsättning', 'Utkast inom tre sekunder'], '2 MV + 4 utespelare · 45 × 35 m', fp, 'MÅLVAKT',
       plan(), nedrakning(ts, ts + 0.95, 3, (30, 86)) + nedrakning(ts2, ts2 + 0.95, 3, (70, 14)))
tva_mal()

# ============ svb192 Speldjup bakåt – målvakten två tillslag ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(28, 74), (72, 74), (42, 60), (62, 56), (50, 36)], [''] * 5)
team(d, 'r', R, [(38, 66), (60, 66), (34, 44), (66, 40), (50, 22)], [''] * 5)
bb = d.newball(rec(d, 'b2', 0))
d.mv('r0', 0.6, 1.6, (42, 70)); t = d.pas(bb, 0.5, rec(d, 'm1', 1.3), 0.8)
d.mv('m1', t, t + 0.35, (54, 93)); d.carry(bb, 'm1', t, t + 0.35); tm = t; t += 0.35
d.mv('b1', t - 0.8, t + 0.2, (76, 70)); t = d.pas(bb, t, rec(d, 'b1', t + 0.9), 0.9); d.carry(bb, 'b1', t, t + 0.35); tu = t; t += 0.35
d.mv('r1', tu - 0.6, tu + 0.4, (66, 66)); d.mv('b3', t - 0.6, t + 0.3, (68, 50)); t = d.pas(bb, t, rec(d, 'b3', t + 0.7), 0.7); d.carry(bb, 'b3', t, t + 0.4); t += 0.4
d.mv('b4', t - 0.6, t + 0.3, (54, 44)); t = d.pas(bb, t, rec(d, 'b4', t + 0.6), 0.6); d.carry(bb, 'b4', t, t + 0.4)
tillbaka(d, t + 0.4, t + 2.2, [('m1', (50, 94)), ('b1', (72, 74)), ('b3', (62, 56)), ('b4', (50, 36)), ('r0', (38, 66)), ('r1', (60, 66))])
fp = [(0, 'Passning till målvakten', 'Inga avslut i den här övningen.'),
      (tm, 'Målvakten: högst två tillslag', 'Ta emot bort från pressen.'),
      (tu, 'Lyckat uppspel: 1 poäng', 'Gör planen stor.'),
      (tu + 1.2, 'Över mittlinjen igen', 'Sedan kan laget få poäng igen.')]
finish(d, 'svb192', 'speldjup-bakat-mv-tva-tillslag-of-svb192', ['Speldjup bakåt', 'Målvakten två tillslag'], '5 mot 5 + 2 MV · 45 × 35 m', fp, 'MÅLVAKT',
       plan() + straff(30, 70, 96, 82) + straff(30, 70, 4, 18), [lab(tm, tm + 1.0, (30, 88), '2 TILLSLAG'), lab(tu, tu + 1.0, (84, 80), '+1')])
tva_mal()

# ============ svb190 Friläge 4 mot 2 – avslut inom tio sekunder ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(34, 66), (66, 64)], [''] * 2); team(d, 'j', JK, [(24, 46), (76, 44)], ['J', 'J'])
team(d, 'r', R, [(42, 36), (58, 32)], [''] * 2)
bb = d.newball(rec(d, 'b0', 0)); t0 = 0.4
arr = kedja(d, bb, t0, [('j0', (26, 40)), ('b1', (62, 46)), ('j1', (74, 30))], fly=0.75, hold=0.35)
d.mv('r0', arr[0] - 0.3, arr[1], (36, 36)); d.mv('r1', arr[1] - 0.3, arr[2], (64, 30))
d.mv('b0', arr[1], arr[2] + 0.4, (48, 26))
t = arr[-1]; t = d.pas(bb, t, rec(d, 'b0', t + 0.6), 0.6); d.mv('b0', t, t + 0.5, (48, 18)); d.carry(bb, 'b0', t, t + 0.5); tf = t; t += 0.5
d.mv('m2', tf, t, (49, 11)); tg = shoot(d, bb, t + 0.05, (58, -1)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.4, tg + 2.4, [('b0', (34, 66)), ('b1', (66, 64)), ('j0', (24, 46)), ('j1', (76, 44)), ('r0', (42, 36)), ('r1', (58, 32)), ('m2', (50, 6))])
fp = [(0, '4 mot 2 med två jokrar', 'Jokrarna är med det anfallande laget.'),
      (arr[1], 'Spela dig till friläge', 'Tio sekunder på dig.'),
      (tf - 0.3, 'Friläge – avsluta', 'Målvakt: minska vinkeln.'),
      (tg, 'Mål i tid!', 'Bryts anfallet: jokrarna ställer om.')]
finish(d, 'svb190', 'frilage-4-mot-2-tio-sek-of-svb190', ['Friläge 4 mot 2', 'Avslut inom tio sekunder'], '2 mot 2 + 2 jokrar + 2 MV · 30 × 18 m', fp, 'MÅLVAKT',
       plan(), nedrakning(t0, tg, 10, (90, 50)))
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
