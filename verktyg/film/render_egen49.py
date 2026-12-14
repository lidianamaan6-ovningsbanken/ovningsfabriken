# Övningsfabrikens egna versioner, omgång 49. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *
GUL = (242, 207, 69)

# ============ svb378 Upphoppsteknik – ansatssteg och knät upp ============
d = Drill()
d.p('a', 'A', MVC, (50, 80)); d.p('b', 'B', MVC, (50, 50)); d.p('c', 'C', MVC, (50, 20))
ba = d.newball(rec(d, 'a', 0)); bc = d.newball(rec(d, 'c', 0))
d.mv('b', 0.9, 1.4, (50, 56)); t = d.pas(ba, 0.5, rec(d, 'b', 1.5), 1.0); catch(d, ba, t, 'b', 0.6); t1 = t
d.mv('b', t + 0.5, t + 2.3, (40, 8)); d.carry(ba, 'b', t + 0.6, t + 2.3); hide(d, ba, t + 2.4)
t = t + 0.8; d.mv('a', t + 0.4, t + 0.9, (50, 74)); t = d.pas(bc, t, rec(d, 'a', t + 1.0), 1.0); catch(d, bc, t, 'a', 0.6); t2 = t
d.mv('a', t + 0.5, t + 1.6, (50, 92)); d.carry(bc, 'a', t + 0.6, t + 1.6); hide(d, bc, t + 1.7)
tillbaka(d, t + 1.8, t + 3.4, [('a', (50, 80)), ('b', (50, 50))])
fp = [(0, 'A kastar högt mot B', 'Ansatssteg mot bollen.'),
      (t1 - 0.4, 'Hoppa från ett ben – knät upp', 'Fånga i högsta punkten.'),
      (t1 + 0.6, 'B går till mål 1', 'C kastar mot A.'),
      (t2 - 0.4, 'Ansatssteg – hoppa – fånga', 'A går till mål 2.')]
finish(d, 'svb378', 'upphoppsteknik-ansats-knat-of-svb378', ['Upphoppsteknik', 'Ansatssteg och knät upp'], '3 MV · mål 10–15 m isär', fp, 'MÅLVAKT',
       [], [lab(t1, t1 + 0.9, (70, 54), 'KNÄT UPP'), lab(t2, t2 + 0.9, (70, 74), 'KNÄT UPP')])
tva_mal()

# ============ svb379 Boxteknik – boxa till zonen ============
d = Drill()
d.p('a', 'A', MVC, (50, 84)); d.p('b', 'B', MVC, (50, 50)); d.p('c', 'C', MVC, (50, 16))
bb = d.newball(rec(d, 'a', 0))
q = d.pas(bb, 0.5, (53, 79), 0.45); t = d.pas(bb, q, rec(d, 'b', q + 1.0), 1.0); catch(d, bb, t, 'b', 0.6); t1 = t
d.mv('a', q, q + 1.4, (50, 66)); t += 0.6
q = d.pas(bb, t, (53, 45), 0.45); t = d.pas(bb, q, rec(d, 'c', q + 1.0), 1.0); catch(d, bb, t, 'c', 0.6); t2 = t; hide(d, bb, t + 0.65)
d.mv('b', q, q + 1.4, (50, 32))
tillbaka(d, t + 0.6, t + 2.0, [('a', (50, 84)), ('b', (50, 50))])
fp = [(0, 'A kastar upp och boxar till B', 'Knytnävarna ihop.'),
      (t1 - 0.6, 'Boxa genom bollen', 'Följ bollen.'),
      (t1, 'Träff i zonen: 1 poäng', 'B boxar vidare till C.'),
      (t2, 'Träff igen', 'Armarna rakt fram.')]
finish(d, 'svb379', 'boxteknik-boxa-till-zonen-of-svb379', ['Boxteknik', 'Boxa till zonen'], '3 MV · mål 10–15 m isär', fp, 'MÅLVAKT',
       [('zone', 40, 40, 60, 60, GUL, 'ZON'), ('zone', 40, 6, 60, 26, GUL, 'ZON')], [lab(t1, t1 + 1.0, (70, 50), '+1'), lab(t2, t2 + 1.0, (70, 16), '+1')])
tva_mal()

# ============ svb380 Inlägg – ropa "Min!" först ============
d = Drill()
d.p('b', 'B', MVC, (50, 8)); d.p('c', 'C', MVC, (60, 24)); d.p('a', 'A', MVC, (88, 50))
bb = d.newball(rec(d, 'a', 0))
d.mv('b', 1.0, 1.8, (51, 17)); d.mv('c', 1.0, 1.8, (57, 21)); t = d.pas(bb, 0.6, rec(d, 'b', 1.9), 1.3); catch(d, bb, t, 'b', 0.6); t1 = t
d.mv('c', t + 0.3, t + 2.4, (50, 92)); d.mv('b', t + 0.6, t + 2.8, (60, 76))
t = d.pas(bb, t + 0.6, rec(d, 'a', t + 1.8), 1.2); d.carry(bb, 'a', t, t + 0.6); t += 0.6
d.mv('c', t + 0.4, t + 1.2, (51, 83)); t = d.pas(bb, t, rec(d, 'c', t + 1.3), 1.3); catch(d, bb, t, 'c', 0.6); t2 = t; hide(d, bb, t + 0.65)
tillbaka(d, t + 0.6, t + 2.6, [('b', (50, 8)), ('c', (60, 24))])
fp = [(0, 'Inlägg mot B', 'C är motståndare.'),
      (t1 - 1.0, 'Ropa "Min!" – gå ut', 'Fånga i högsta punkten.'),
      (t1 + 0.6, 'Byt: C i mål, B motståndare', 'Bollen tillbaka till A.'),
      (t2 - 1.0, 'Ropa först – sedan ut', 'Inget rop: bollen till motståndaren.')]
finish(d, 'svb380', 'inlagg-ropa-min-of-svb380', ['Inlägg', 'Ropa "Min!" först'], '3 MV · två mål', fp, 'MÅLVAKT',
       straff(36, 64, 4, 20) + straff(36, 64, 96, 80), [lab(t1 - 0.9, t1, (30, 18), '"MIN!"'), lab(t2 - 0.9, t2, (30, 82), '"MIN!"')])
tva_mal()

# ============ svb1991 Ambulansleken – bara ett sjukhus öppet ============
d = Drill()
d.p('r0', '', R, (50, 50)); d.p('t', 'T', T_COL, (90, 88))
pos = [(30, 44), (40, 58), (58, 40), (66, 60), (36, 70), (54, 72), (72, 44), (46, 30)]
team(d, 'b', B, pos, [''] * 8)
fb = d.newball(rec(d, 'r0', 0)); d.mv('r0', 0.3, 1.2, (54, 56))
t = d.pas(fb, 1.2, rec(d, 'b3', 1.8), 0.6); th = t
car = [('b1', (-3, -2)), ('b5', (-3, 2)), ('b2', (3, -2)), ('b6', (3, 2))]
x0, y0 = pos[3]
for k, (dx, dy) in car: d.mv(k, th + 0.3, th + 1.8, (x0 + dx, y0 + dy))
x1, y1 = (62, 26)
for k, (dx, dy) in car: d.mv(k, th + 2.2, th + 4.2, (x1 + dx, y1 + dy))
d.mv('b3', th + 2.2, th + 4.2, (x1, y1)); d.mv('r0', th + 0.4, th + 2.0, (34, 52))
te = th + 4.4
d.mv('b3', te + 0.4, te + 2.0, pos[3])
for k, _ in car: i = int(k[1]); d.mv(k, te + 0.4, te + 2.0, pos[i])
d.mv('r0', te, te + 2.0, (50, 50)); d.carry(fb, 'b3', th, te + 2.2)
fp = [(0, 'Olyckan kullar med skumgummibollen', 'Kullad: lägg dig på rygg.'),
      (th + 0.2, 'Fyra kompisar bär', 'Armar och ben.'),
      (th + 2.2, 'Till det öppna sjukhuset', 'Tränaren pekar ut vilket.'),
      (te, 'Frisk – med i leken igen', 'Bärarna får inte kullas.')]
finish(d, 'svb1991', 'ambulansleken-ett-sjukhus-of-svb1991', ['Ambulansleken', 'Bara ett sjukhus öppet'], 'Lek · tre sjukhus 3 × 3 m', fp, 'LEK',
       [('box', 16, 14, 84, 86), ('zone', 54, 18, 70, 34, GUL, 'ÖPPET'), ('zone', 20, 18, 36, 34, (200, 200, 200), 'STÄNGT'), ('zone', 42, 76, 58, 86, (200, 200, 200), 'STÄNGT')],
       [lab(th, th + 1.2, (76, 68), 'SKADAD')])

# ============ svb362 Greppteknik bröst- och ansiktshöjd – från kast till skott ============
d = Drill()
d.p('a', 'A', MVC, (50, 86)); d.p('b', 'B', MVC, (50, 50)); d.p('c', 'C', MVC, (50, 14))
bb = d.newball(rec(d, 'a', 0)); t = 0.4; fang = []
for frm, to in [('a', 'b'), ('b', 'c'), ('c', 'b'), ('b', 'a'), ('a', 'b')]:
    t = d.pas(bb, t, rec(d, to, t + 0.8), 0.8); catch(d, bb, t, to, 0.5); fang.append(t); t += 0.5
ts = t; t = d.pas(bb, t, rec(d, 'c', t + 0.6), 0.6); catch(d, bb, t, 'c', 0.6); hide(d, bb, t + 0.65)
fp = [(0, 'Börja med kast', 'Bröst- eller ansiktshöjd.'),
      (fang[1], 'Fånga i W-grepp', 'Armbågarna in mot kroppen.'),
      (fang[3], 'Räkna fångsterna', 'Fem i rad?'),
      (ts - 0.2, 'Fem i rad: nu skott', 'Byt så alla står i mitten.')]
finish(d, 'svb362', 'greppteknik-brost-kast-skott-of-svb362', ['Greppteknik bröst- och ansiktshöjd', 'Från kast till skott'], '3 barn med konmål', fp, 'MÅLVAKT',
       [('cone', x, y) for y in (86, 50, 14) for x in (40, 60)], counter(fang, (80, 50), '') + [lab(ts, ts + 1.0, (76, 30), 'SKOTT')])

# ============ svb361 Greppteknik längs marken – rulla tillbaka genom målet ============
d = Drill()
d.p('a', 'A', MVC, (50, 86)); d.p('b', 'B', MVC, (50, 50)); d.p('c', 'C', MVC, (50, 14))
ba = d.newball(rec(d, 'a', 0)); bc = d.newball(rec(d, 'c', 0))
t = d.pas(ba, 0.4, rec(d, 'b', 1.1), 0.7); catch(d, ba, t, 'b', 0.6); t1 = t; t += 0.6
t = d.pas(ba, t, rec(d, 'a', t + 0.9), 0.9); d.carry(ba, 'a', t, t + 0.6); tg1 = t; t += 0.6
t = d.pas(bc, t, rec(d, 'b', t + 0.7), 0.7); catch(d, bc, t, 'b', 0.6); t += 0.6
t = d.pas(bc, t, rec(d, 'c', t + 0.9), 0.9); d.carry(bc, 'c', t, t + 0.6); tg2 = t
fp = [(0, 'A skjuter längs marken', 'B går ner bakom bollen.'),
      (t1, 'Fånga – händerna som en korg', 'Rulla tillbaka genom A:s mål.'),
      (tg1, 'Genom målet: 1 poäng', 'Nu skjuter C.'),
      (tg2, 'Genom målet igen', 'Byt så alla står i mitten.')]
finish(d, 'svb361', 'greppteknik-marken-rulla-tillbaka-of-svb361', ['Greppteknik längs marken', 'Rulla tillbaka genom målet'], '3 barn med konmål', fp, 'MÅLVAKT',
       [('cone', x, y) for y in (86, 50, 14) for x in (40, 60)], [lab(tg1, tg1 + 1.0, (72, 86), '+1'), lab(tg2, tg2 + 1.0, (72, 14), '+1')])

# ============ svb360 Spel 4 mot 4 – låga mål räknas dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(34, 70), (64, 68), (40, 42), (62, 36)], [''] * 4)
team(d, 'r', R, [(36, 58), (62, 54), (42, 22), (72, 24)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b1', (66, 66)), ('b3', (62, 38)), ('b2', (40, 32))], fly=0.7, hold=0.3)
d.mv('r1', arr[0], arr[1], (60, 48)); d.mv('r2', arr[1], arr[2] + 0.3, (46, 26))
t = arr[-1]; d.mv('b2', t, t + 0.5, (36, 26)); d.carry(bb, 'b2', t, t + 0.5); t += 0.5
d.mv('m2', t - 0.1, t + 0.4, (46, 6)); tg = shoot(d, bb, t + 0.05, (57, -1)); hide(d, bb, tg + 0.3)
tillbaka(d, tg + 0.3, tg + 2.0, [('b1', (64, 68)), ('b3', (62, 36)), ('b2', (40, 42)), ('r1', (62, 54)), ('r2', (42, 22)), ('m2', (50, 6))])
fp = [(0, 'Spel 4 mot 4 med målvakter', 'Byt målvakt ofta.'),
      (arr[1], 'Skjut lågt', 'Mål längs marken: dubbelt.'),
      (tg - 0.3, 'Lågt skott i mål: 2 poäng', 'Målvakt: ner bakom bollen.'),
      (tg + 0.8, 'Ny boll från målvakten', 'Alla får stå i mål.')]
finish(d, 'svb360', 'spel-4-mot-4-laga-mal-of-svb360', ['Spel 4 mot 4', 'Låga mål räknas dubbelt'], '4 mot 4 + 2 MV · 25 × 20 m', fp, 'MÅLVAKT',
       plan(), [lab(tg, tg + 1.2, (74, 12), 'LÅGT +2')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
