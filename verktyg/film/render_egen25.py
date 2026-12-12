# Övningsfabrikens egna versioner, omgång 25. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

def hops(d, pid, t, start, end, n, mv=0.36, gap=0.2):
    """Apa-/grodhopp: n korta hopp med paus mellan."""
    for k in range(1, n + 1):
        f = k / n; d.mv(pid, t, t + mv, (start[0] + (end[0] - start[0]) * f, start[1] + (end[1] - start[1]) * f)); t += mv + gap
    return t

# ============ svb331 Lek: skorpionvändning med boll ============
d = Drill()
CN = [(28, 30), (50, 24), (72, 30), (30, 62), (52, 56), (74, 64), (40, 82), (64, 84)]
ST = [(28, 30), (72, 30), (30, 62), (74, 64)]; NX = [(50, 24), (52, 56), (40, 82), (64, 84)]
for k, p in enumerate(ST): d.p('p%d' % k, '', B, (p[0] + 4, p[1] + 4))
bl = [d.newball(rec(d, 'p%d' % k, 0)) for k in range(4)]
TV = 2.4
for k, q in enumerate(NX):
    t0 = TV + 0.1 * k; d.mv('p%d' % k, t0, t0 + 1.4, (q[0] + 4, q[1] + 4)); d.carry(bl[k], 'p%d' % k, t0, t0 + 1.4)
for k in range(4): d.carry(bl[k], 'p%d' % k, TV + 1.5 + 0.1 * k, TV + 3.6)
fp = [(0, 'Skorpionvändning vid konen', 'Ben upp-bakåt – vänd magen upp.'),
      (1.2, 'Båda sidor', 'Lugnt och kontrollerat.'),
      (TV, 'Driv till en ny kon', 'Titta upp – var är det ledigt?'),
      (TV + 1.6, 'Ny vändning där', 'Upprepa.')]
finish(d, 'svb331', 'lek-skorpionvandning-boll-of-svb331', ['Lek: skorpionvändning', 'Med boll mellan konerna'], 'Alla barn med boll · utspridda koner', fp, 'LEK',
       [('cone', x, y) for x, y in CN], [lab(0.3, 2.2, (50, 44), 'SKORPION'), lab(TV + 1.6, TV + 3.4, (50, 44), 'SKORPION')])

# ============ svb330 Lek: bakåthoppande apa i par ============
d = Drill(); LX = [30, 50, 70]
for k, x in enumerate(LX):
    d.p('h%d' % k, '', B, (x, 52)); d.p('q%d' % k, '', R, (x, 84))
bl = [d.newball(rec(d, 'q%d' % k, 0)) for k in range(3)]
for k, x in enumerate(LX):
    t = hops(d, 'h%d' % k, 0.4 + 0.15 * k, (x, 52), (x, 30), 4); th = t
    t = d.pas(bl[k], t + 0.1, rec(d, 'h%d' % k, t + 0.9), 0.8); tr = t
    t = d.pas(bl[k], t + 0.3, rec(d, 'q%d' % k, t + 1.1), 0.8)
    t = catch(d, bl[k], t, 'q%d' % k, 0.6)
fp = [(0, 'Apa-hopp bakåt till konen', 'Händerna kvar i marken.'),
      (1.2, 'Små hopp bakåt', 'Händerna närmare fötterna.'),
      (th - 0.1, 'Res dig – redo för bollen', 'Ta emot med insidan.'),
      (tr + 0.2, 'Passa tillbaka', 'Sedan byter ni uppgift.')]
finish(d, 'svb330', 'lek-bakathoppande-apa-par-of-svb330', ['Lek: bakåthoppande apa', 'I par med boll'], 'Par · en boll · en kon', fp, 'LEK',
       [('cone', x, 26) for x in LX], [lab(0.5, 2.2, (50, 64), 'APA-HOPP')])

# ============ svb329 Lek: framåthoppande apa – hämta bollen ============
d = Drill()
for k, x in enumerate(LX):
    d.p('h%d' % k, '', B, (x, 28)); d.p('q%d' % k, '', R, (x, 72))
bl = [d.newball(rec(d, 'q%d' % k, 0)) for k in range(3)]
for k, x in enumerate(LX):
    t = hops(d, 'h%d' % k, 0.4 + 0.15 * k, (x, 28), (x, 58), 5); th = t
    t = d.pas(bl[k], t, rec(d, 'h%d' % k, t + 0.5), 0.5)
    d.mv('h%d' % k, t + 0.05, t + 1.5, (x, 30)); d.carry(bl[k], 'h%d' % k, t + 0.05, t + 1.5); te = t + 1.5
    d.carry(bl[k], 'h%d' % k, te, te + 0.6)
fp = [(0, 'Apa-hopp framåt', 'Händerna först – sedan fötterna.'),
      (1.4, 'Jämfota hopp', 'Ända fram till kamraten.'),
      (th - 0.1, 'Bollen från kamraten', 'Driv tillbaka till konen.'),
      (te - 0.3, 'Byt uppgift', 'Heja på varandra.')]
finish(d, 'svb329', 'lek-framathoppande-apa-boll-of-svb329', ['Lek: framåthoppande apa', 'Hämta bollen'], 'Par · en boll · en kon', fp, 'LEK',
       [('cone', x, 24) for x in LX], [lab(0.5, 2.4, (50, 46), 'APA-HOPP')])

# ============ svb327 Lek: spegeln med frys ============
d = Drill()
d.p('L', '', B, (40, 50)); d.p('F', '', R, (60, 50))
team(d, 'wb', B, [(40, 76), (40, 84)], [''] * 2); team(d, 'wr', R, [(60, 76), (60, 84)], [''] * 2)
bL = d.newball(rec(d, 'L', 0)); bF = d.newball(rec(d, 'F', 0))
t = 0.5
for (x, y), dt in [((34, 43), 0.8), ((44, 57), 1.0), ((35, 56), 0.8), ((45, 44), 1.0)]:
    d.mv('L', t, t + dt, (x, y)); d.carry(bL, 'L', t, t + dt)
    d.mv('F', t + 0.12, t + dt + 0.12, (100 - x, y)); d.carry(bF, 'F', t + 0.12, t + dt + 0.12); t += dt
tf = t + 0.15
d.carry(bL, 'L', tf, tf + 1.2); d.carry(bF, 'F', tf, tf + 1.2)
d.mv('L', tf + 1.2, tf + 2.0, (40, 50)); d.carry(bL, 'L', tf + 1.2, tf + 2.0); d.mv('F', tf + 1.3, tf + 2.1, (60, 50)); d.carry(bF, 'F', tf + 1.3, tf + 2.1)
fp = [(0, 'Ledaren driver – spegeln följer', 'Två rutor 5 × 5 m.'),
      (1.4, 'Titta på kamraten', 'Små touch, snabba byten.'),
      (tf - 0.2, 'Sulan på bollen: FRYS!', 'Spegeln fryser samtidigt.'),
      (tf + 1.2, 'Byt par efter 10 sekunder', 'Nästa gång byter ni uppgift.')]
finish(d, 'svb327', 'lek-spegeln-frys-of-svb327', ['Lek: spegeln', 'Med boll och frys'], 'Tre par · två rutor 5 × 5 m', fp, 'LEK',
       [('box', 30, 40, 70, 60), ('line', [(50, 40), (50, 60)])], [lab(tf, tf + 1.2, (50, 32), 'FRYS!')])

# ============ svb325 Spelbarhet: 3 mot 3 + 3 – tio passningar ============
d = Drill(); BX = (20, 14, 80, 86)
d.p('jl', 'J', JK, (15, 50)); d.p('jr', 'J', JK, (85, 50)); d.p('jf', 'J', JK, (50, 50))
team(d, 'b', B, [(32, 70), (66, 72), (40, 28)], [''] * 3); team(d, 'r', R, [(44, 62), (62, 40), (34, 44)], [''] * 3)
b = d.newball(rec(d, 'b0', 0)); cnt = []; t = 0.4
for pid, mvp in [('jl', (15, 60)), ('b2', (36, 30)), ('jf', (54, 46)), ('jr', (85, 44)), ('b1', (70, 66)), ('b0', (36, 74))]:
    d.mv(pid, t - 0.2, t + 0.5, mvp); t = d.pas(b, t, rec(d, pid, t + 0.75), 0.75); cnt.append(t)
    d.carry(b, pid, t, t + 0.3); t += 0.35
d.mv('r0', 0.5, 2.5, (36, 52)); d.mv('r1', 2.6, 4.6, (68, 52)); d.mv('r2', 1.0, 3.0, (44, 36))
fp = [(0, '3 mot 3 + tre jokrar', 'Två på sidorna, en fri.'),
      (cnt[1] - 0.3, 'Gör dig spelbar – fri yta', 'Inte i linje med bollen.'),
      (cnt[3] - 0.3, 'Jokrarna: högst två tillslag', 'Sidojokern flyttar med bollen.'),
      (cnt[5] - 0.2, 'Tio i rad: 1 poäng', 'Bollvinst – räkna från noll.')]
finish(d, 'svb325', 'spelbarhet-3mot3-3-jokrar-tio-of-svb325', ['Spelbarhet och speldjup', '3 mot 3 + 3 jokrar'], '3 mot 3 + 3 J · 25 × 20 m', fp, 'PASSNING',
       [('box', *BX)], counter(cnt, (90, 14), ''))

# ============ svb324 Smålagsspel 4 mot 4 + joker – passa genom målen ============
d = Drill(); BX = (16, 16, 84, 84)
team(d, 'b', B, [(60, 62), (70, 34), (38, 68), (30, 42)], [''] * 4); team(d, 'r', R, [(58, 50), (68, 26), (46, 44), (36, 30)], [''] * 4)
d.p('j', 'J', JK, (50, 74))
b = d.newball(rec(d, 'b0', 0))
d.mv('r1', 0.3, 1.3, (70, 24)); d.mv('j', 0.4, 1.1, (52, 72)); t = d.pas(b, 0.5, rec(d, 'j', 1.2), 0.7); tb = t     # stängt – passa bakåt
d.mv('b2', t - 0.4, t + 0.5, (36, 62)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 0.9), 0.7)
d.mv('b3', t - 0.4, t + 0.6, (30, 30)); t = d.pas(b, t + 0.15, rec(d, 'b3', t + 0.9), 0.75); ts = t
d.mv('b1', 1.0, ts + 1.0, (32, 8)); d.mv('r3', ts - 0.6, ts + 0.3, (34, 24))
t = d.pas(b, ts + 0.15, rec(d, 'b1', ts + 1.0), 0.8); tg = t; t = catch(d, b, tg, 'b1', 0.8)
fp = [(0, '4 mot 4 + joker – två mål var', 'Passa genom målet till en lagkamrat.'),
      (tb - 0.4, 'Stängt? Passa bakåt', 'Speldjup bakom bollen.'),
      (ts - 0.4, 'Byt anfallsmål', 'Spelbredd – hela planen.'),
      (tg - 0.3, 'Genom målet efter bytet: 2 poäng', 'Drivning räknas inte.')]
CG = [(24, 16), (36, 16), (64, 16), (76, 16), (24, 84), (36, 84), (64, 84), (76, 84)]
finish(d, 'svb324', 'smalag-4mot4-joker-passa-genom-mal-of-svb324', ['Smålagsspel 4 mot 4 + joker', 'Passa genom målen'], '4 mot 4 + J · 30 × 30 m · fyra konmål', fp, 'SMÅLAGSSPEL',
       [('box', *BX)] + [('cone', x, y) for x, y in CG], [lab(tb, tb + 1.0, (70, 14), 'STÄNGT'), lab(tg, tg + 1.2, (50, 6), '+2 POÄNG')])

# ============ svb306 Smålagsspel 3 mot 3 + 2 väggar – tre passningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('w0', 'V', JK, (9, 56)); d.p('w1', 'V', JK, (91, 44))
team(d, 'b', B, [(38, 70), (62, 60), (46, 40)], [''] * 3); team(d, 'r', R, [(44, 58), (58, 48), (40, 30)], [''] * 3)
b = d.newball(rec(d, 'b0', 0)); cnt = []
d.mv('w0', 0.2, 0.9, (9, 62)); t = d.pas(b, 0.4, rec(d, 'w0', 1.1), 0.7); cnt.append(t)
d.mv('b2', t - 0.3, t + 0.6, (32, 44)); t = d.pas(b, t + 0.3, rec(d, 'b2', t + 1.1), 0.8); cnt.append(t); d.mv('r2', t - 0.6, t + 0.2, (36, 36))
d.mv('b1', t - 0.6, t + 0.6, (60, 30)); t = d.pas(b, t + 0.25, rec(d, 'b1', t + 1.0), 0.75); cnt.append(t); d.mv('r1', t - 0.7, t + 0.2, (56, 38))
d.mv('m2', t, t + 0.4, (54, 8)); tg = shoot(d, b, t + 0.05, (44, -1)); hide(d, b, tg + 0.3)
fp = [(0, '3 mot 3 + två väggar', 'Väggarna längs långsidorna.'),
      (cnt[0] - 0.3, 'Använd väggen', 'Spelavstånd – inte för nära.'),
      (cnt[2] - 0.4, 'Tredje passningen', 'Räkna högt!'),
      (tg - 0.2, 'Mål efter tre passningar: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb306', 'smalag-3mot3-vaggar-tre-pass-of-svb306', ['Smålagsspel 3 mot 3 + väggar', 'Tre passningar före mål'], '2 MV · 3 mot 3 + 2 V · 30 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)], counter(cnt, (90, 88), '') + [lab(tg, tg + 1.2, (72, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
