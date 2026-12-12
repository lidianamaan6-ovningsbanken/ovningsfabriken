# Övningsfabrikens egna versioner, omgång 20. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)
BXQ = (14, 14, 86, 86)

def swap_rep(d, pid, a, before, after):
    """Färgbyte vid tiden a i båda repetitionerna av filmen."""
    ph = C[-1]['phases']; i = [k for k, p in enumerate(ph) if p[1] == 'Ny repetition']
    if not i: color_at(idx(d, pid), lambda tt: after if tt >= a else before); return
    Lr = ph[i[0]][0]; O = ph[i[0] + 1][0]
    color_at(idx(d, pid), lambda tt: after if (a <= tt < Lr or tt >= a + O) else before)

# ============ svb50864 Ta bollen framåt – djupledspassning över mittlinjen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'x', B, [(26, 80), (40, 64), (22, 56)], [''] * 3); team(d, 'r', R, [(74, 20), (60, 36), (78, 44)], [''] * 3)
bx = d.newball(rec(d, 'm1', 0)); br = d.newball(rec(d, 'm2', 0))
t = d.pas(bx, 0.4, rec(d, 'x0', 1.3)); d.mv('x1', t - 0.4, t + 0.4, (38, 60)); t = d.pas(bx, t + 0.3, rec(d, 'x1', t + 1.1))
d.mv('x2', t - 0.2, t + 1.2, (30, 34)); t = d.pas(bx, t + 0.5, rec(d, 'x2', t + 1.4), 0.9); tx = t                       # djupled över mittlinjen
t = d.pas(bx, t + 0.4, rec(d, 'm2', t + 1.5), 1.1)
u = d.pas(br, 0.7, rec(d, 'r0', 1.6)); d.mv('r1', u - 0.4, u + 0.4, (62, 40)); u = d.pas(br, u + 0.3, rec(d, 'r1', u + 1.1))
d.mv('r2', u - 0.2, u + 1.2, (70, 66)); u = d.pas(br, u + 0.5, rec(d, 'r2', u + 1.4), 0.9); ur = u
fp = [(0, 'Två lag – från målvakt till målvakt', 'Mittlinjen är offsidelinje.'),
      (tx - 1.4, 'Löp på passningen – inte före', 'Passa i ytan bakom mittlinjen.'),
      (tx - 0.2, 'Djupledspassning utan offside: 1 poäng', 'Driva över räknas inte.'),
      (t - 0.6, 'Sedan till målvakten', 'Ta bollen framåt när det går.')]
finish(d, 'svb50864', 'ta-bollen-framat-djupled-mittlinje-of-svb50864', ['Ta bollen framåt', 'Djupledspassning över mittlinjen'], '2 MV · två lag med varsin boll · 47–54 × 41–46 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tx, tx + 1.2, (14, 34), '+1 POÄNG'), lab(ur, ur + 1.0, (88, 66), '+1')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb48740 Spel 5 mot 5 + MV med retreatlinje ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(24, 80), (76, 80), (50, 72), (36, 42), (64, 40)], [''] * 5); team(d, 'r', R, [(40, 66), (62, 68), (50, 46), (34, 30), (66, 30)], [''] * 5)
b = d.newball(rec(d, 'm1', 0)); cnt = []
d.mv('r0', 0.2, 1.0, (40, 54)); d.mv('r1', 0.2, 1.0, (62, 54))                                                             # bakom retreatlinjen
t = d.pas(b, 1.0, rec(d, 'b0', 1.9)); cnt.append(t)
d.mv('b2', t - 0.4, t + 0.4, (46, 66)); t = d.pas(b, t + 0.3, rec(d, 'b2', t + 1.0)); cnt.append(t); d.mv('r0', t - 0.4, t + 0.4, (42, 60))
d.mv('b4', t - 0.6, t + 0.4, (68, 50)); t = d.pas(b, t + 0.3, rec(d, 'b4', t + 1.1)); cnt.append(t); tp = t; d.mv('r4', t - 0.4, t + 0.6, (66, 40))
d.mv('b4', t + 0.1, t + 1.0, (64, 36)); d.carry(b, 'b4', t + 0.1, t + 1.0); d.mv('m2', t + 0.6, t + 1.1, (54, 6)); tg = shoot(d, b, t + 1.0, (56, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Målvakten har bollen – rött backar', 'Bakom retreatlinjen.'),
      (cnt[0] - 0.3, 'Gör dig spelbar – bred och djup', 'Spela framåt när det går.'),
      (tp - 0.2, 'Mittlinjen inom fyra passningar: 1 poäng', 'Här på tre.'),
      (tg - 0.2, 'Mål: 1 poäng', 'Byt spelare varje minut.')]
finish(d, 'svb48740', 'spel-5-mot-5-retreat-mitten-of-svb48740', ['Spel 5 mot 5 + MV', 'Retreatlinje – snabbt till mitten'], '5 + MV mot 5 + MV · 36–41 × 19 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)]), ('line', [(16, 60), (84, 60)])],
       counter(cnt, (92, 50), '') + [lab(0.3, 1.2, (88, 60), 'RETREAT'), lab(tp, tp + 1.2, (80, 44), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb48738 Ta bollen framåt – passa förbi pressaren ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(24, 78), (76, 78), (50, 56)], [''] * 3); team(d, 'r', R, [(38, 48), (62, 46), (50, 40)], [''] * 3)
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'b0', 1.3)); d.mv('r2', 0.5, 1.8, (32, 72)); tpr = 0.5                                          # pressaren springer in
t = d.pas(b, t + 0.3, rec(d, 'm1', t + 1.1)); d.mv('r2', t - 0.4, t + 0.6, (40, 84))
d.mv('b1', t - 0.6, t + 0.4, (78, 74)); t = d.pas(b, t + 0.2, rec(d, 'b1', t + 1.2), 1.0)
d.mv('b2', t - 0.6, t + 0.4, (64, 58)); d.mv('r1', t - 0.2, t + 0.6, (60, 50)); t = d.pas(b, t + 0.3, rec(d, 'b2', t + 1.0)); tz = t
fp = [(0, 'Målvakten startar – en pressar in', 'Rött startar i mittzonen.'),
      (tpr + 1.0, 'Spela bort från pressaren', 'Målvakten väljer rätt sida.'),
      (tz - 1.4, 'Bred uppställning', 'Gör ytan stor.'),
      (tz - 0.2, 'Förbi pressaren in i mittzonen: 1 poäng', 'Ta emot halvt rättvänd.')]
finish(d, 'svb48738', 'ta-bollen-framat-forbi-pressaren-of-svb48738', ['Ta bollen framåt', 'Passa förbi pressaren'], '2 MV · lag mot lag · 36–41 × 19 m · Tredjedelar', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], [lab(tpr, tpr + 1.2, (20, 62), 'PRESS'), lab(tz, tz + 1.2, (80, 60), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb38518 Uppspel från egen planhalva – byt kant först ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96))
team(d, 'b', B, [(24, 80), (50, 84), (76, 80), (32, 56), (68, 54), (50, 36)], [''] * 6); team(d, 'r', R, [(40, 64), (58, 62), (36, 40), (62, 36)], [''] * 4)
b = d.newball(rec(d, 'm1', 0))
d.mv('b0', 0.2, 1.0, (22, 76)); t = d.pas(b, 0.4, rec(d, 'b0', 1.2)); d.mv('r0', t - 0.6, t + 0.6, (30, 70)); d.mv('r2', t - 0.4, t + 0.8, (30, 48)); d.mv('r1', t - 0.2, t + 0.8, (46, 64))
d.mv('b1', t - 0.4, t + 0.4, (48, 82)); t = d.pas(b, t + 0.4, rec(d, 'b1', t + 1.2))
d.mv('b2', t - 0.6, t + 0.4, (78, 72)); t = d.pas(b, t + 0.3, rec(d, 'b2', t + 1.3), 1.0); tv = t                        # kanten byts
d.mv('b4', t - 0.6, t + 0.4, (72, 46)); d.mv('r3', t - 0.2, t + 0.8, (66, 34)); t = d.pas(b, t + 0.3, rec(d, 'b4', t + 1.1))
d.mv('b4', t + 0.1, t + 1.5, (76, 8)); d.carry(b, 'b4', t + 0.1, t + 1.5); tl = t + 1.2
fp = [(0, 'Start hos målvakten', 'Överläge mot rött.'),
      (tv - 2.0, 'Locka till ena sidan', 'Målvakten som speldjup.'),
      (tv - 0.2, 'Byt kant – till den fria sidan', 'Försvaret hinner inte flytta över.'),
      (tl - 0.3, 'Över mittlinjen efter kantbyte: 2 poäng', 'Utan kantbyte: 1 poäng.')]
finish(d, 'svb38518', 'uppspel-egen-planhalva-byt-kant-of-svb38518', ['Uppspel från egen planhalva', 'Byt kant först'], 'MV + 6 mot 4 · Planhalva', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 14), (84, 14)])], [lab(tv, tv + 1.0, (90, 64), 'BYT KANT'), lab(tl, tl + 1.2, (50, 10), '+2 POÄNG')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb343 Lek: kompis kom och hjälp – med boll ============
d = Drill()
d.p('h0', '', R, (30, 30)); d.p('h1', '', R, (72, 74))
team(d, 'p', B, [(50, 26), (74, 34), (26, 56), (54, 66), (36, 42), (66, 52)], [''] * 6)
bl = [d.newball(rec(d, 'p%d' % k, 0)) for k in range(6)]
def drib(pid, k, t0, t1, pos): d.mv(pid, t0, t1, pos); d.carry(bl[k], pid, t0, t1)
d.mv('h0', 0.4, 1.6, (36, 36)); drib('p4', 4, 0.6, 1.8, (46, 31)); drib('p0', 0, 0.8, 1.8, (54, 30)); tp = 1.8          # bildar par
d.mv('h0', 1.6, 3.2, (30, 62)); drib('p2', 2, 2.0, 3.4, (22, 72)); d.mv('h0', 3.2, 3.8, (28, 68)); T1 = 3.8                 # kullad
hide(d, bl[2], T1 + 0.3); d.mv('h1', 0.8, 3.0, (62, 62)); drib('p5', 5, 1.2, 2.6, (72, 44)); drib('p1', 1, 1.4, 2.6, (78, 38))
d.mv('p2', T1 + 0.4, T1 + 1.6, (40, 58))
fp = [(0, 'Jägarna jagar – alla andra dribblar', 'Bollen nära foten.'),
      (tp - 0.8, 'Ta en kompis i handen', 'Ett par kan inte kullas.'),
      (T1 - 0.6, 'Ensam = kan kullas', 'Titta upp – var är jägarna?'),
      (T1 + 0.1, 'Kullad: lämna bollen – ny jägare', 'Fem slag på ryggen skiljer ett par.')]
finish(d, 'svb343', 'lek-kompis-kom-och-hjalp-boll-b-of-svb343', ['Lek: kompis kom och hjälp', 'Med boll'], '2–3 jägare · övriga med boll · 20 × 20 m', fp, 'LEK',
       [('box', *BXQ)], [lab(tp, tp + 1.0, (50, 20), 'PAR'), lab(T1, T1 + 1.2, (18, 80), 'KULLAD')])
fc = factor(fp); swap_rep(d, 'p2', T1 * fc, B, R)

# ============ svb344 Lek: förstenad på tid – med boll ============
d = Drill()
d.p('t0', '', R, (30, 30)); d.p('t1', '', R, (72, 74))
team(d, 'p', B, [(50, 32), (72, 42), (34, 62), (58, 60)], [''] * 4)
bl = [d.newball(rec(d, 'p%d' % k, 0)) for k in range(4)]
def drib(pid, k, t0, t1, pos): d.mv(pid, t0, t1, pos); d.carry(bl[k], pid, t0, t1)
d.mv('t0', 0.4, 1.8, (52, 28)); drib('p0', 0, 0.5, 1.8, (60, 22)); T1 = 1.8                                                 # förstenad
d.mv('t0', T1 + 0.2, T1 + 1.6, (44, 46)); drib('p1', 1, 0.6, T1 + 0.6, (70, 24)); t = T1 + 0.6
for pos in [(64, 15), (54, 18), (54, 27), (64, 30), (70, 24)]:
    drib('p1', 1, t, t + 0.45, pos); t += 0.45
TV = t; drib('p0', 0, TV + 0.1, TV + 1.3, (44, 18)); d.mv('t1', 0.8, 3.0, (62, 66)); drib('p3', 3, 1.0, 2.6, (54, 76))
fp = [(0, 'Rött förstenar – blått dribblar', 'Bollen nära foten.'),
      (T1 - 0.1, 'Förstenad: sulan på bollen', 'Stå still tills någon väcker dig.'),
      (T1 + 0.8, 'Väck: dribbla ett varv runt', 'Hjälp en förstenad kamrat.'),
      (TV, 'Väckt – fortsätt!', 'Alla förstenade: byt uppgift.')]
finish(d, 'svb344', 'lek-forstenad-pa-tid-boll-of-svb344', ['Lek: förstenad på tid', 'Med boll'], 'Två lag · ett lag med boll · 20 × 20 m', fp, 'LEK',
       [('box', *BXQ)], [lab(T1, T1 + 1.0, (60, 8), 'FÖRSTENAD'), lab(TV, TV + 1.0, (36, 10), 'VÄCKT')])

# ============ svb345 Lek: bollstafett i sicksack ============
d = Drill()
PB = [(30, 30), (40, 40), (30, 50), (40, 60), (30, 70)]; PR = [(70, 30), (60, 40), (70, 50), (60, 60), (70, 70)]
team(d, 'b', B, PB, [''] * 5); team(d, 'r', R, PR, [''] * 5)
def kedja(pre, P, t0, dur, ox, dd):
    b = d.newball(rec(d, pre + '0', 0)); t = t0; arr = []
    for k in range(1, 5): t = d.pas(b, t, rec(d, pre + str(k), t + dur), dur); arr.append(t); t += 0.25
    for pos, dt in [((ox, 66), 0.5), ((ox, 24), dd), (P[0][:1] + (22,), 0.5)]:
        d.mv(pre + '4', t, t + dt, pos); d.carry(b, pre + '4', t, t + dt); t += dt
    for k in range(4): d.mv(pre + str(k), t - 0.2, t + 0.7, P[k + 1])
    d.mv(pre + '4', t + 0.2, t + 0.9, P[0]); d.carry(b, pre + '4', t + 0.2, t + 0.9)
    return arr, t
arr, te = kedja('b', PB, 0.4, 0.55, 20, 1.5); kedja('r', PR, 0.6, 0.65, 80, 1.7)
fp = [(0, 'Sicksack – passa längs marken', 'Insidan, stödjebenet mot mottagaren.'),
      (arr[1], 'Ta emot och passa vidare', 'Ropa när bollen kommer.'),
      (arr[3] + 0.3, 'Sista spelaren: driv fram', 'Längs utsidan – små touch.'),
      (te - 0.2, 'Först – alla ett steg bakåt', 'Klart när alla varit först.')]
finish(d, 'svb345', 'lek-bollstafett-sicksack-of-svb345', ['Lek: bollstafett i sicksack', 'Passa längs marken'], 'Lag om 4–6 · 2–3 m mellanrum', fp, 'LEK',
       [('cone', 22, 30), ('cone', 22, 70), ('cone', 78, 30), ('cone', 78, 70)], [lab(arr[3] + 0.3, arr[3] + 1.6, (10, 50), 'DRIV')])

if __name__ == "__main__": render(C, sys.argv)
