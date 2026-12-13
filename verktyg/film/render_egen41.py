# Övningsfabrikens egna versioner, omgång 41. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb58382 Behålla bollen – rör en kona ============
d = Drill(); BX = (28, 20, 72, 80)
team(d, 'b', B, [(36, 30), (62, 34), (38, 64), (60, 66), (50, 48)], [''] * 5); team(d, 'r', R, [(44, 36), (66, 54), (32, 48), (52, 72), (56, 58)], [''] * 5)
A = d.newball(rec(d, 'b0', 0)); Rb = d.newball(rec(d, 'r3', 0))
t1 = d.pas(A, 0.4, rec(d, 'b1', 1.1), 0.7); d.carry(A, 'b1', t1, t1 + 0.35)
d.mv('b0', 0.6, 1.6, (48, 23)); d.mv('b0', 1.8, 2.8, (42, 40))
t2 = d.pas(A, t1 + 0.35, rec(d, 'b3', t1 + 1.05), 0.7); d.carry(A, 'b3', t2, t2 + 0.35)
d.mv('b1', t1 + 0.5, t1 + 1.5, (70, 44)); d.mv('b1', t1 + 1.7, t1 + 2.7, (62, 36))
t3 = d.pas(A, t2 + 0.35, rec(d, 'b0', t2 + 1.05), 0.7); d.carry(A, 'b0', t3, t3 + 0.4)
s1 = d.pas(Rb, 0.6, rec(d, 'r4', 1.3), 0.7); d.carry(Rb, 'r4', s1, s1 + 0.35)
d.mv('r3', 0.8, 1.8, (50, 78)); d.mv('r3', 2.0, 3.0, (50, 68))
s2 = d.pas(Rb, s1 + 0.35, rec(d, 'r2', s1 + 1.05), 0.7); d.carry(Rb, 'r2', s2, s2 + 0.35)
d.mv('r4', s1 + 0.5, s1 + 1.6, (31, 56)); d.mv('r4', s1 + 1.8, s1 + 2.8, (46, 60))
s3 = d.pas(Rb, s2 + 0.35, rec(d, 'r0', s2 + 1.05), 0.7); d.carry(Rb, 'r0', s3, s3 + 0.4)
tillbaka(d, t3 + 0.6, t3 + 2.0, [('b0', (36, 30)), ('b1', (62, 34)), ('r3', (52, 72)), ('r4', (56, 58))])
d.carry(A, 'b0', t3 + 0.6, t3 + 2.0)
fp = [(0, 'Två lag – var sin boll', 'Håll bollen inom laget.'),
      (0.8, 'Passa – spring och rör en kona', 'Sedan spelbar igen.'),
      (t2, 'Titta upp', 'Två bollar i samma yta.'),
      (t3, 'Räkna passningarna högt', 'Progression: två försvarare.')]
finish(d, 'svb58382', 'behalla-bollen-ror-en-kona-of-svb58382', ['Behålla bollen', 'Rör en kona efter passningen'], '2 lag med var sin boll · 20 × 15 m', fp, 'PASSNING',
       [('box', *BX), ('cone', 50, 20), ('cone', 72, 50), ('cone', 50, 80), ('cone', 28, 50)], counter([t1, t2, t3], (82, 30), ''))

# ============ svb58330 Stafett – driv och vänd med sulan ============
d = Drill(); BX = (28, 26, 72, 82)
d.p('b0', '', B, (40, 84)); d.p('b1', '', B, (40, 91)); d.p('r0', '', R, (60, 84)); d.p('r1', '', R, (60, 91))
Bb = d.newball(rec(d, 'b0', 0)); Rb = d.newball(rec(d, 'r0', 0))
def stafett(b, a, n, x, t0, sp):
    d.mv(a, t0, t0 + 1.6 * sp, (x, 30)); d.carry(b, a, t0, t0 + 1.6 * sp); t = t0 + 1.6 * sp
    d.carry(b, a, t, t + 0.4); t += 0.4                                                                # sulan – vänd
    d.mv(a, t, t + 1.5 * sp, (x, 80)); d.carry(b, a, t, t + 1.5 * sp); t += 1.5 * sp
    d.mv(n, t - 0.6, t, (x, 84)); t = d.pas(b, t, rec(d, n, t + 0.3), 0.3); d.mv(a, t, t + 0.8, (x - 4, 94))
    d.mv(n, t, t + 1.6 * sp, (x, 30)); d.carry(b, n, t, t + 1.6 * sp); t += 1.6 * sp
    d.carry(b, n, t, t + 0.4); t += 0.4
    d.mv(n, t, t + 1.5 * sp, (x, 82)); d.carry(b, n, t, t + 1.5 * sp); t += 1.5 * sp
    return t
tv = stafett(Bb, 'b0', 'b1', 40, 0.5, 1.0); stafett(Rb, 'r0', 'r1', 60, 0.5, 1.12)
fp = [(0, 'Driv till vändlinjen', 'Små tillslag i fart.'),
      (1.9, 'Sulan på bollen – vänd', 'Ingen båge.'),
      (2.6, 'Tillbaka – lämna över', 'Nästa tar över vid ledet.'),
      (tv - 1.2, 'Klart på tid', 'Slå förra tiden.')]
finish(d, 'svb58330', 'stafett-driv-vand-sulan-of-svb58330', ['Stafett', 'Driv och vänd med sulan'], 'Lag i led · 15 × 15 m', fp, 'LEK',
       [('line', [(30, 30), (70, 30)]), ('line', [(30, 80), (70, 80)])], [lab(1.9, 2.5, (24, 30), 'SULAN'), lab(tv, tv + 1.0, (24, 80), 'KLAR!')])

# ============ svb58308 Fyra hörn – tränaren visar ============
d = Drill(); BX = (24, 14, 76, 86)
d.p('t', 'T', T_COL, (90, 20))
team(d, 'p', B, [(50, 86), (50, 14), (24, 50), (76, 50)], [''] * 4); team(d, 'r', R, [(50, 95), (50, 5), (14, 50), (86, 50)], [''] * 4)
Ks = [d.newball(rec(d, 'p%d' % i, 0)) for i in range(4)]
IN = [(50, 70), (50, 30), (38, 50), (62, 50)]; HO = [(66, 66), (34, 34), (36, 66), (64, 34)]
for i in range(4):
    p = 'p%d' % i; d.mv(p, 0.4, 1.6, IN[i]); d.carry(Ks[i], p, 0.4, 1.6); d.mv(p, 2.4, 3.8, HO[i]); d.carry(Ks[i], p, 2.4, 3.8)
for i, q in enumerate([(62, 74), (38, 26), (30, 62), (70, 38)]): d.mv('r%d' % i, 4.4, 5.4, q)
for i in range(4): d.carry(Ks[i], 'p%d' % i, 4.4, 5.4)
for i in range(4): d.mv('r%d' % i, 6.0, 7.2, [(50, 95), (50, 5), (14, 50), (86, 50)][i]); d.mv('p%d' % i, 6.0, 7.4, [(50, 86), (50, 14), (24, 50), (76, 50)][i]); d.carry(Ks[i], 'p%d' % i, 6.0, 7.4)
fp = [(0, 'Driv in från din linje', 'Titta upp – var är tränaren?'),
      (1.8, 'Tränaren visar: höger', 'Höger sett från där du startade.'),
      (4.2, 'Tränaren visar: pressa!', 'Försvararna springer in.'),
      (5.4, 'Skydda bollen', 'Håll bollen nära.')]
finish(d, 'svb58308', 'fyra-horn-tranaren-visar-of-svb58308', ['Fyra hörn', 'Tränaren visar riktningen'], 'Spelare med boll + 4 försvarare · 30 × 20 m', fp, 'LEK',
       [('box', *BX)], [lab(1.8, 2.8, (84, 30), 'HÖGER →'), lab(4.2, 5.2, (84, 30), 'PRESSA!')])

# ============ svb58299 Spel – driv över linjen efter två passningar ============
d = Drill(); BX = (30, 20, 70, 80)
team(d, 'b', B, [(40, 70), (60, 62), (48, 46)], [''] * 3); team(d, 'r', R, [(52, 58), (38, 36), (60, 30)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', (62, 60)), ('b2', (46, 42))], fly=0.65)
d.mv('r0', 0.6, 1.6, (54, 54)); t = arr[-1]
d.mv('b2', t, t + 0.6, (50, 32)); d.carry(bb, 'b2', t, t + 0.6); d.mv('b2', t + 0.6, t + 1.3, (52, 16)); d.carry(bb, 'b2', t + 0.6, t + 1.3)
d.mv('r1', t, t + 1.0, (46, 26)); tg = t + 1.1; hide(d, bb, t + 1.35)
tillbaka(d, t + 1.5, t + 2.8, [('b2', (48, 46)), ('b1', (60, 62)), ('r1', (38, 36)), ('r0', (52, 58))])
fp = [(0, 'Driv över motståndarnas linje', '2 mot 2 eller 3 mot 3.'),
      (arr[0], 'Passa när du blir pressad', 'Minst två passningar.'),
      (arr[1] + 0.2, 'Driv in i ytan', 'Vänd bort från försvararen.'),
      (tg - 0.2, 'Över efter två passningar: 2 poäng', 'Annars 1 poäng.')]
finish(d, 'svb58299', 'driv-over-linjen-tva-passningar-of-svb58299', ['Driv över linjen', 'Efter två passningar'], '3 mot 3 · 20 × 15 m', fp, 'SMÅLAGSSPEL',
       [('box', *BX)], counter(arr, (80, 50), '') + [lab(tg, tg + 1.2, (24, 16), '+2')])

# ============ svb58288 Vem är rädd för? – med fristad ============
d = Drill(); BX = (28, 20, 72, 80)
team(d, 'b', B, [(34, 78), (50, 78), (66, 78)], [''] * 3); team(d, 'r', R, [(40, 40), (60, 36)], ['', ''])
K0, K1, K2 = [d.newball(rec(d, p, 0)) for p in ('b0', 'b1', 'b2')]
d.mv('b0', 0.4, 1.8, (34, 52)); d.carry(K0, 'b0', 0.4, 1.8); d.mv('b0', 1.8, 3.2, (32, 18)); d.carry(K0, 'b0', 1.8, 3.2); hide(d, K0, 3.3)
d.mv('r0', 1.0, 2.2, (40, 46))
d.mv('b1', 0.4, 1.8, (50, 51)); d.carry(K1, 'b1', 0.4, 1.8); d.carry(K1, 'b1', 1.8, 3.6); d.mv('b1', 3.6, 4.8, (56, 18)); d.carry(K1, 'b1', 3.6, 4.8); hide(d, K1, 4.9)
d.mv('b2', 0.4, 1.9, (64, 50)); d.carry(K2, 'b2', 0.4, 1.9)
tw = win(d, K2, 'r1', 'b2', 2.0, lead=0.8)
d.mv('r1', tw, tw + 1.6, (64, 82)); d.carry(K2, 'r1', tw, tw + 1.6); hide(d, K2, tw + 1.7); d.mv('b2', tw, tw + 1.2, (68, 60))
tillbaka(d, 5.2, 6.8, [('b0', (34, 78)), ('b1', (50, 78)), ('b2', (66, 78)), ('r0', (40, 40)), ('r1', (60, 36))])
fp = [(0, 'Ta bollen till andra kortsidan', 'Försvararna bryter.'),
      (1.8, 'Fristad i mitten', 'Högst tre sekunder.'),
      (tw - 0.2, 'Bruten – driv över andra sidan', 'Försvararens poäng.'),
      (3.6, 'Ut ur fristaden i fart', 'Ändra fart.')]
finish(d, 'svb58288', 'vem-ar-radd-for-fristad-of-svb58288', ['Vem är rädd för?', 'Med fristad'], 'Spelare med boll + försvarare · 20 × 15 m', fp, 'LEK',
       [('box', *BX), ('zone', 44, 44, 56, 56, (255, 220, 80), 'FRISTAD')], [lab(1.8, 2.6, (50, 38), '3'), lab(2.6, 3.4, (50, 38), '2'), lab(3.4, 3.8, (50, 38), '1')])

# ============ svb45164 Skjuta, kasta och rulla genom en port ============
d = Drill(); BX = (36, 14, 64, 86)
d.p('a', '', B, (50, 22)); d.p('b', '', R, (50, 78))
bb = d.newball(rec(d, 'a', 0)); arr = []; t = 0.5
for to in ['b', 'a', 'b', 'a', 'b']:
    t = d.pas(bb, t, rec(d, to, t + 0.8), 0.8); arr.append(t); d.carry(bb, to, t, t + 0.5); t += 0.5
fp = [(0, 'Skjut genom porten', 'Sikta på porten.'),
      (arr[0], 'Stoppa – skjut tillbaka', 'Träff: 1 poäng.'),
      (arr[2], 'Höger och vänster fot', 'Först till tio.'),
      (arr[3], 'Byt till rulla och kasta', 'Höger och vänster hand.')]
finish(d, 'svb45164', 'skjuta-kasta-rulla-genom-port-of-svb45164', ['Skjuta, kasta och rulla', 'Genom en port'], '2 spelare · en boll · konport', fp, 'PASSNING',
       [('cone', 46, 50), ('cone', 54, 50)], counter(arr, (74, 50), ''))

# ============ svb40611 Matchspel – kontring på fyra passningar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'r', R, [(30, 34), (50, 32), (70, 34), (26, 52), (44, 56), (60, 58), (76, 52), (50, 72)], [''] * 8)
team(d, 'b', B, [(30, 84), (50, 86), (70, 84), (28, 66), (42, 70), (62, 70), (74, 64), (52, 48)], [''] * 8)
bb = d.newball(rec(d, 'r4', 0))
d.mv('r5', 0.3, 1.0, (60, 60)); t = d.pas(bb, 0.4, rec(d, 'r5', 1.1), 0.7); d.carry(bb, 'r5', t, t + 0.3); t += 0.3
d.mv('b5', t - 0.3, t + 0.4, (58, 66)); tw = d.pas(bb, t, rec(d, 'b5', t + 0.5), 0.5); d.carry(bb, 'b5', tw, tw + 0.3); t = tw + 0.3
arr = kedja(d, bb, t, [('b6', (80, 64)), ('b7', (60, 36))], fly=0.75, hold=0.3)
t = arr[-1]; d.mv('b3', t - 1.2, t + 0.6, (40, 22)); d.mv('r0', t - 0.6, t + 0.4, (36, 26)); p3 = d.pas(bb, t, rec(d, 'b3', t + 0.8), 0.8)
d.mv('m2', p3 - 0.1, p3 + 0.4, (46, 6)); tg = shoot(d, bb, p3 + 0.05, (56, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Matchspel lag mot lag', 'Vanliga regler.'),
      (tw - 0.3, 'Bollvinst', 'Första passningen framåt.'),
      (arr[0], 'Spring i djupled direkt', 'Högst fyra passningar.'),
      (tg - 0.2, 'Mål på tre passningar: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb40611', 'matchspel-kontring-fyra-passningar-of-svb40611', ['Matchspel lag mot lag', 'Kontring på fyra passningar'], 'Lag mot lag · 2 MV · 70 × 55 m', fp, 'KONTRING',
       plan(), counter(arr + [p3], (90, 50), '') + [lab(tw, tw + 0.9, (70, 78), 'BRUTEN'), lab(tg, tg + 1.2, (76, 12), '+2 POÄNG')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
