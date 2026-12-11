# Övningsfabrikens egna versioner, omgång 12 (futsal). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb164711 Futsal: pivotspel 2 mot 2 – avläggning ger 2 ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
d.p('bb', '', B, (40, 70)); d.p('bp', 'P', B, (50, 24)); d.p('rb', '', R, (46, 62)); d.p('rp', '', R, (50, 32))
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'bb', 1.1)); d.mv('bp', t - 0.4, t + 0.3, (54, 26)); t = d.pas(b, t + 0.3, rec(d, 'bp', t + 1.2), 0.9); tp = t   # upp till pivoten
d.carry(b, 'bp', t, t + 0.5); d.mv('bb', t - 0.4, t + 0.2, (34, 62)); d.mv('rb', t - 0.4, t + 0.3, (40, 58))       # fint
d.mv('bb', t + 0.2, t + 1.1, (40, 38)); d.mv('rb', t + 0.4, t + 1.2, (44, 46)); t = d.pas(b, t + 0.6, rec(d, 'bb', t + 1.1)); ta = t   # avläggning
d.mv('m2', t - 0.3, t + 0.2, (46, 6)); tg = shoot(d, b, t + 0.02, (42, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Spela upp till pivoten', 'Direkt eller via medspelaren.'),
      (tp - 0.3, 'Pivoten skyddar bollen', 'Sulan – kroppen mellan boll och motspelare.'),
      (ta - 0.6, 'Medspelaren fintar och löper in', 'Pivoten lägger av.'),
      (tg - 0.2, 'Mål efter avläggning: 2 poäng', 'Pivotens eget avslut ger 1 poäng.')]
finish(d, 'svb164711', 'futsal-pivotspel-2-mot-2-of-svb164711', ['Futsal: pivotspel 2 mot 2', 'Avläggning ger 2'], '2 MV · 2 mot 2 · 20 × 20 m · Två mål', fp, 'AVSLUT',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tp, tp + 0.8, (70, 22), 'PIVOT'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164677 Futsal: 2 mot 2 – ropa anfallsvapnet ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
d.p('b1', '', B, (50, 62)); d.p('b2', '', B, (78, 40)); d.p('r1', '', R, (50, 52)); d.p('r2', '', R, (72, 36))
b = d.newball(rec(d, 'b1', 0)); tr = 0.4
d.mv('b2', 0.4, 1.2, (80, 30)); d.mv('r2', 0.5, 1.3, (76, 28))                                                   # brett – trycker ner
d.mv('b2', 1.3, 2.1, (56, 48)); d.mv('r2', 1.4, 2.2, (62, 40)); ts = 2.1                                          # screen på b1:s försvarare
d.mv('b1', 1.6, 2.6, (64, 46)); d.carry(b, 'b1', 1.6, 2.6); d.mv('r1', 1.8, 2.6, (54, 52))
d.mv('b1', 2.6, 3.4, (64, 22)); d.carry(b, 'b1', 2.6, 3.4); d.mv('m2', 3.0, 3.5, (56, 6)); tg = shoot(d, b, 3.4, (42, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Bollhållaren ropar vapnet', '"Screen!" – eller parallell, eller vägg.'),
      (1.2, 'Starta brett – möt i mitten', 'Medspelaren ställer screenen.'),
      (ts, 'Gå tätt runt screenen', 'Accelerera mot mål.'),
      (tg - 0.2, 'Mål efter ropat vapen: 2 poäng', 'Annat mål ger 1 poäng.')]
finish(d, 'svb164677', 'futsal-2-mot-2-ropa-vapnet-of-svb164677', ['Futsal: 2 mot 2', 'Ropa anfallsvapnet'], '2 MV · 2 mot 2 · 20 × 20 m · Två mål', fp, 'AVSLUT',
       [('box', *BXF)], [lab(tr, tr + 1.0, (30, 66), 'SCREEN!'), lab(ts - 0.2, ts + 0.6, (40, 44), 'SCREEN'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164675 Futsal: 2 mot 1 som blir 2 mot 2 ============
d = Drill()
d.p('mv', 'MV', MVC, (50, 6)); d.p('s1', '', B, (50, 52)); d.p('s2', '', B, (24, 52)); d.p('s3', '', B, (76, 52))
d.p('q1', '', B, (50, 60)); d.p('q2', '', B, (24, 60))
b = d.newball(rec(d, 'mv', 0))
t = d.pas(b, 0.4, rec(d, 's1', 1.4), 1.0); t = d.pas(b, t + 0.3, rec(d, 's2', t + 1.0)); t0 = t                  # s1 passar och blir försvarare
d.mv('s1', t0 - 0.4, t0 + 0.6, (44, 34)); d.mv('s2', t0, t0 + 1.0, (34, 32)); d.carry(b, 's2', t0, t0 + 1.0); d.mv('s3', t0, t0 + 1.2, (64, 26))
d.mv('s1', t0 + 0.6, t0 + 1.2, (42, 28)); t = d.pas(b, t0 + 1.0, rec(d, 's3', t0 + 1.6))
d.mv('q1', t0 + 2.0, t0 + 3.4, (52, 28)); d.mv('mv', t - 0.3, t + 0.2, (56, 7)); tg = shoot(d, b, t + 0.02, (42, -1)); hide(d, b, tg + 0.3)   # mål före 4 s
fp = [(0, 'Passa – och bli försvarare', 'Mottagaren och tredje ledet anfaller.'),
      (t0, '2 mot 1 – fyra sekunder', 'Sedan startar en andra försvarare.'),
      (tg - 0.6, 'Utmana och spela vidare', 'Avsluta tidigt.'),
      (tg, 'Mål före 2 mot 2: 2 poäng', 'Efter ger 1 poäng.')]
finish(d, 'svb164675', 'futsal-2-mot-1-blir-2-mot-2-of-svb164675', ['Futsal: 2 mot 1', 'Som blir 2 mot 2'], '1 MV · tre led · 20 × 20 m · Ett mål', fp, 'AVSLUT',
       [('box', *BXF)], countdown(t0, 4, (80, 44), 0.6) + [lab(tg, tg + 1.2, (50, 14), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164674 Futsal: possession med styrda tillslag och poängkedja ============
d = Drill(); BX = (16, 16, 84, 84)
team(d, 'b', B, [(28, 30), (72, 28), (30, 70), (70, 72)], ['1', '2', '1', '2']); team(d, 'r', R, [(44, 40), (58, 44), (46, 60), (56, 30)], [''] * 4)
b = d.newball(rec(d, 'b0', 0)); cnt = []
order = [('b1', (70, 34)), ('b3', (68, 66)), ('b2', (34, 66)), ('b0', (30, 36)), ('b1', (72, 40)), ('b3', (66, 70))]
t = 0.4
for k, (pid, pos) in enumerate(order):
    d.mv(pid, t, t + 0.6, pos); t = d.pas(b, t + 0.1 + (0.3 if k % 2 == 1 else 0), rec(d, pid, t + 0.8)); cnt.append(t)
tp = t
d.mv('r1', 1.0, 3.0, (54, 52)); d.mv('r0', 2.0, 4.0, (40, 48)); d.mv('r3', 3.0, 5.0, (60, 40))
fp = [(0, 'Ettor: ett tillslag – tvåor: två', 'Varannan spelare har varje regel.'),
      (2.0, 'Vet hur många tillslag medspelaren har', 'Var i rörelse.'),
      (cnt[3], 'Sex passningar i rad: 1 poäng', 'Fel antal tillslag nollar räkningen.'),
      (tp, 'Poäng!', 'Fortsätt räkna från noll.')]
finish(d, 'svb164674', 'futsal-possession-styrda-tillslag-of-svb164674', ['Futsal: possession', 'Styrda tillslag och poängkedja'], '8 spelare · 4 mot 4 · 20 × 13 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], counter(cnt, (50, 10), '') + [lab(tp, tp + 1.2, (70, 60), '+1 POÄNG')])

# ============ svb164673 Futsal: 4 mot 3 med återerövringspoäng ============
d = Drill(); BX = (20, 16, 80, 84)
team(d, 'b', B, [(28, 28), (72, 28), (28, 72), (72, 72)], [''] * 4); team(d, 'r', R, [(44, 44), (58, 54), (50, 34)], [''] * 3)
b = d.newball(rec(d, 'b0', 0))
t = d.pas(b, 0.4, rec(d, 'b1', 1.4)); t = d.pas(b, t + 0.3, rec(d, 'b3', t + 1.3))
d.mv('r1', t, t + 0.6, (64, 60)); tl = d.pas(b, t + 0.3, rec(d, 'r1', t + 0.7), 0.4)                              # bolltapp
d.carry(b, 'r1', tl, tl + 0.6); d.mv('r1', tl, tl + 0.6, (60, 64))
d.mv('b3', tl, tl + 0.7, (64, 66)); d.mv('b2', tl, tl + 0.8, (52, 70)); d.mv('b1', tl, tl + 0.9, (66, 52)); tw = tl + 0.9   # krymper ytan
d.carry(b, 'b3', tw, tw + 0.3); t = d.pas(b, tw + 0.3, rec(d, 'b0', tw + 1.4))
fp = [(0, '4 mot 3 – håll bollen', 'Sök fri yta.'),
      (tl - 0.3, 'Bolltapp', 'Fem sekunder på er.'),
      (tw - 0.3, 'Krymp ytan – ta tillbaka den', 'Återerövring inom 5 s: 1 poäng.'),
      (tw + 0.4, 'Spela loss bollen', 'Laget som bryter får poäng för fyra passningar.')]
finish(d, 'svb164673', 'futsal-4-mot-3-atererovring-of-svb164673', ['Futsal: 4 mot 3', 'Med återerövringspoäng'], '7 spelare · 15 × 12 m', fp, 'ÅTERERÖVRING',
       [('box', *BX)], countdown(tl, 5, (88, 50), (tw - tl) / 5) + [lab(tw, tw + 1.0, (66, 80), '+1 POÄNG')])

# ============ svb164672 Futsal: possession med jokrar på sidorna ============
d = Drill()
d.p('j1', 'J', JK, (11, 50)); d.p('j2', 'J', JK, (89, 50))
team(d, 'b', B, [(30, 30), (66, 28), (32, 70), (64, 68)], [''] * 4); team(d, 'r', R, [(44, 40), (56, 50), (46, 62), (58, 34)], [''] * 4)
b = d.newball(rec(d, 'b2', 0)); cnt = []
d.mv('j1', 0.2, 0.9, (11, 56)); t = d.pas(b, 0.4, rec(d, 'j1', 1.1)); cnt.append(t)
d.mv('b0', t - 0.6, t + 0.2, (28, 44)); t = d.pas(b, t + 0.02, rec(d, 'b0', t + 0.8))
d.mv('b1', t - 0.6, t + 0.3, (70, 40)); t = d.pas(b, t + 0.3, rec(d, 'b1', t + 1.2), 0.9)
d.mv('j2', t - 0.6, t + 0.2, (89, 44)); t = d.pas(b, t + 0.2, rec(d, 'j2', t + 0.8)); tp = t
d.mv('b3', t - 0.6, t + 0.2, (70, 58)); t = d.pas(b, t + 0.02, rec(d, 'b3', t + 0.8))
fp = [(0, '4 mot 4 + jokrar på sidorna', 'Jokrarna spelar bara direkt.'),
      (1.2, 'Från ena jokern …', '… via minst en spelare …'),
      (tp - 0.4, '… till andra jokern: 1 poäng', 'Spelvänd över hela planen.'),
      (tp + 0.4, 'Spela vidare', 'Byt jokrar efter en stund.')]
finish(d, 'svb164672', 'futsal-possession-jokrar-sidor-of-svb164672', ['Futsal: possession', 'Med jokrar på sidorna'], '10 spelare · 4 mot 4 + 2 jokrar · 20 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], [lab(tp, tp + 1.2, (76, 36), '+1 POÄNG')])

# ============ svb164671 Futsal: possession med småmål – byt mål ============
d = Drill()
GP = [(30, 30), (70, 30), (30, 70), (70, 70)]
team(d, 'b', B, [(22, 22), (78, 40), (40, 80), (62, 54)], [''] * 4); team(d, 'r', R, [(44, 44), (54, 32), (40, 60), (66, 66)], [''] * 4)
b = d.newball(rec(d, 'b0', 0))
d.mv('b0', 0.3, 1.0, (30, 20)); d.carry(b, 'b0', 0.3, 1.0); d.mv('b2', 0.4, 1.2, (30, 40))
t = d.pas(b, 1.0, rec(d, 'b2', 1.6)); tg1 = t                                                                     # genom mål 1
d.mv('b3', t - 0.4, t + 0.6, (54, 44)); t = d.pas(b, t + 0.3, rec(d, 'b3', t + 1.2))
d.mv('b3', t, t + 0.6, (70, 42)); d.carry(b, 'b3', t, t + 0.6); d.mv('b1', t, t + 0.8, (70, 20)); t = d.pas(b, t + 0.6, rec(d, 'b1', t + 1.1)); tg2 = t   # genom annat mål
fp = [(0, 'Passa genom ett småmål', 'Till en lagkamrat – 1 poäng.'),
      (tg1 + 0.2, 'Samma mål igen räknas inte', 'Byt mål för nästa poäng.'),
      (tg2 - 0.6, 'Driv till fri yta', 'Vilket mål är öppet?'),
      (tg2, 'Nytt mål: 1 poäng', 'Kommunicera.')]
finish(d, 'svb164671', 'futsal-possession-smamal-byt-of-svb164671', ['Futsal: possession med småmål', 'Byt mål'], '8 spelare · 4 mot 4 · 20 × 20 m · 4 konmål', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)] + [('cone', x + dx, y) for x, y in GP for dx in (-4, 4)],
       [lab(tg1, tg1 + 1.0, (30, 20), '+1 POÄNG'), lab(tg2, tg2 + 1.0, (70, 20), '+1 POÄNG')])

if __name__ == "__main__": render(C, sys.argv)
