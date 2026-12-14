# Övningsfabrikens egna versioner, omgång 62. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def driv(d, pid, b, t0, pts, seg):
    t = t0
    for q in pts: d.mv(pid, t, t + seg, q); d.carry(b, pid, t, t + seg); t += seg
    return t

# ============ svb10669 Rädda avslut – skytten följer upp returen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 6)); d.p('m2', 'MV', MVC, (50, 94))
team(d, 'b', B, [(24, 66), (46, 54), (76, 36), (20, 74), (80, 28), (84, 36)], ['A', 'B', 'D', 'E', 'F', ''])
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7); d.mv('b1', t, t + 0.5, (48, 44)); d.carry(bb, 'b1', t, t + 0.5)
d.mv('m1', t, t + 0.9, (46, 7)); ts = d.pas(bb, t + 0.55, rec(d, 'm1', t + 1.4), 0.85)
tr = d.pas(bb, ts, (60, 20), 0.45); d.mv('b1', t + 0.6, tr, (58, 24))
d.carry(bb, 'b1', tr, tr + 0.2); d.mv('m1', tr - 0.2, tr + 0.4, (54, 7)); tg = shoot(d, bb, tr + 0.2, (44, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm1', tg + 0.6)); d.carry(b2, 'm1', tg + 0.6, tg + 2.4)
d.mv('b1', tg, tg + 2.0, (16, 82)); d.mv('m1', tg + 0.4, tg + 1.0, (50, 6))
fp = [(0, 'A passar till B', 'B skjuter mot målvakt 1.'),
      (ts - 0.2, 'Målvakten räddar', 'Fånga eller slå bort.'),
      (tr - 0.2, 'Följ upp returen!', 'Skjut igen.'),
      (tg + 0.4, 'B ställer sig sist', 'Sedan D till A, mot målvakt 2.')]
finish(d, 'svb10669', 'radda-avslut-folj-upp-returen-of-svb10669', ['Rädda avslut', 'Skytten följer upp returen'], '6 + 2 MV · 20–25 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(ts, ts + 0.8, (30, 12), 'RÄDDNING'), lab(tr, tr + 1.0, (72, 22), 'RETUR'), lab(tg, tg + 1.0, (70, 10), 'MÅL!')])
tva_mal()

# ============ svb10761 Rädda och skjuta – målvakten pekar ============
d = Drill()
d.p('m1', 'A', MVC, (50, 94)); d.p('m2', 'C', MVC, (50, 6))
team(d, 'b', B, [(50, 70), (50, 30)], ['B', 'D'])
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.6, rec(d, 'b0', 1.3), 0.7); d.mv('b0', t, t + 0.5, (58, 66)); d.carry(bb, 'b0', t, t + 0.5)
d.mv('m2', t + 0.3, t + 0.9, (54, 7)); ts = d.pas(bb, t + 0.55, rec(d, 'm2', t + 1.5), 0.95); tc = catch(d, bb, ts, 'm2', 0.6)
t = d.pas(bb, tc, rec(d, 'b1', tc + 0.7), 0.7); d.mv('b1', t, t + 0.5, (42, 34)); d.carry(bb, 'b1', t, t + 0.5)
d.mv('m1', t + 0.3, t + 0.9, (46, 93)); ts2 = d.pas(bb, t + 0.55, rec(d, 'm1', t + 1.5), 0.95); tc2 = catch(d, bb, ts2, 'm1', 0.6); d.carry(bb, 'm1', tc2, tc2 + 1.4)
tillbaka(d, tc2, tc2 + 1.2, [('b0', (50, 70)), ('b1', (50, 30)), ('m2', (50, 6))])
fp = [(0, 'Målvakten rullar ut och pekar', 'Titta på målvakten.'),
      (1.3, 'Vänd åt rätt håll', 'Skjut direkt.'),
      (tc - 0.2, 'C rullar ut till D', 'Och pekar åt andra hållet.'),
      (tc2 - 0.6, 'Räddning!', 'Byt uppgifter efter tio skott.')]
finish(d, 'svb10761', 'radda-och-skjuta-malvakten-pekar-of-svb10761', ['Rädda och skjuta', 'Målvakten pekar'], '4 barn · 20–25 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(0.4, 1.4, (74, 86), 'HÖGER!'), lab(tc, tc + 1.0, (26, 14), 'VÄNSTER!')])
tva_mal()

# ============ svb10768 Bollstafett 2 – sitt ner efter passningen ============
d = Drill()
YS = [34, 46, 58, 70, 82]
team(d, 'a', B, [(36, 14)] + [(36, y) for y in YS[:4]], ['A', '', '', '', ''])
team(d, 'c', ORA, [(64, 14)] + [(64, y) for y in YS[:4]], ['A', '', '', '', ''])
ba = d.newball(rec(d, 'a0', 0)); bc = d.newball(rec(d, 'c0', 0))
for pre, b, x, t0 in (('a', ba, 36, 0.3), ('c', bc, 64, 0.6)):
    t = t0
    for i in range(1, 5):
        a = d.pas(b, t, rec(d, f'{pre}{i}', t + 0.5), 0.5); d.carry(b, f'{pre}{i}', a, a + 0.2)
        t = d.pas(b, a + 0.2, rec(d, f'{pre}0', a + 0.7), 0.5); d.carry(b, f'{pre}0', t, t + 0.15); t += 0.15
    d.pas(b, t, rec(d, f'{pre}4', t + 0.6), 0.6); t += 0.6
    d.mv(f'{pre}4', t, t + 1.6, (x, 14)); d.carry(b, f'{pre}4', t, t + 1.6)
    d.mv(f'{pre}0', t, t + 0.9, (x, 26)); d.carry(b, f'{pre}4', t + 1.6, t + 2.0)
fp = [(0, 'A passar i tur och ordning', 'Längs marken.'),
      (1.0, 'Passa tillbaka – sitt ner', 'Snabbt.'),
      (4.4, 'Alla sitter', 'Sista barnet springer fram.'),
      (6.0, 'Alla ett steg bakåt', 'Klart när alla är tillbaka.')]
finish(d, 'svb10768', 'bollstafett-2-sitt-ner-of-svb10768', ['Bollstafett 2', 'Sitt ner efter passningen'], 'Lag om 4–6', fp, 'LEK',
       [('box', *BXF), ('cone', 36, 6), ('cone', 64, 6)], [lab(1.4, 4.2, (16, 58), 'SITT'), lab(4.6, 5.8, (50, 50), 'SPRING!')])

# ============ svb22863 Inte passa framåt – bonus för dribbling ============
d = Drill()
team(d, 'b', B, [(50, 66), (30, 80), (70, 80)], [''] * 3)
team(d, 'r', R, [(50, 44), (34, 30), (66, 28)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('r0', 0.3, 1.2, (50, 58)); d.mv('b0', 0.3, 0.9, (52, 62)); d.carry(bb, 'b0', 0.3, 0.9)
t = d.pas(bb, 1.0, rec(d, 'b1', 1.6), 0.6); d.carry(bb, 'b1', t, t + 0.3)
t = driv(d, 'b1', bb, t + 0.3, [(34, 62), (40, 44)], 0.8); d.mv('r2', 1.6, 2.6, (44, 46))
t = driv(d, 'b1', bb, t, [(30, 34)], 0.6); t = driv(d, 'b1', bb, t, [(40, 18), (44, 4)], 0.7)
d.mv('r1', 2.6, 3.6, (36, 26)); d.mv('r1', t - 0.8, t, (38, 14)); d.carry(bb, 'b1', t, t + 1.4)
tillbaka(d, t + 0.4, t + 1.6, [('r0', (50, 44)), ('r1', (34, 30)), ('r2', (66, 28)), ('b0', (50, 66))])
fp = [(0, 'Inte passa framåt', 'Bara bakåt är tillåtet.'),
      (0.9, 'Stängt – spela bakåt', 'Och utmana.'),
      (2.2, 'Finta och dribbla', 'Fart förbi.'),
      (t - 0.4, 'Över linjen med bonus!', 'Förbi en motståndare = extra poäng.')]
finish(d, 'svb22863', 'inte-passa-framat-bonus-dribbling-of-svb22863', ['Inte passa framåt', 'Bonus för dribbling'], 'Två lag · 15 × 12 m', fp, 'LEK',
       [('box', *BXF), ('line', [(16, 6), (84, 6)]), ('line', [(16, 94), (84, 94)])], [lab(1.0, 1.8, (74, 66), 'BAKÅT OK'), lab(2.8, 3.8, (18, 40), 'FÖRBI'), lab(t, t + 1.4, (64, 10), '+2')])

# ============ svb22963 Prickboll – två stora bollar i mitten ============
d = Drill()
d.p('s0', '', JK, (38, 50)); d.p('s1', '', JK, (62, 50))
team(d, 'b', B, [(26, 90), (42, 90), (58, 90), (74, 90)], [''] * 4)
team(d, 'o', ORA, [(26, 10), (42, 10), (58, 10), (74, 10)], [''] * 4)
SH = [('b1', 's0', 0.5, -1), ('o2', 's1', 1.3, 1), ('b2', 's1', 2.1, -1), ('b0', 's0', 2.9, -1), ('o1', 's0', 3.7, 1), ('b3', 's1', 4.5, -1)]
pos = {'s0': [38, 50], 's1': [62, 50]}
for k, (p, s, t, dirn) in enumerate(SH):
    b = d.newball(rec(d, p, 0)) if k < 2 else ny_boll(d, t - 0.6, rec(d, p, t - 0.6))
    d.carry(b, p, 0 if k < 2 else t - 0.6, t)
    ta = d.pas(b, t, (pos[s][0] - dirn * 0.0, pos[s][1] - dirn * 3), 0.6); hide(d, b, ta + 0.05)
    pos[s][1] += dirn * 12; d.mv(s, ta, ta + 0.6, tuple(pos[s]))
fp = [(0, 'Prickboll', 'Två stora bollar i mitten.'),
      (0.8, 'Sikta noga', 'Träffa mitt på.'),
      (2.6, 'Hämta din boll snabbt', 'Samarbeta.'),
      (4.6, 'Båda över linjen vinner', 'Stegring: rulla med händerna.')]
finish(d, 'svb22963', 'prickboll-tva-stora-bollar-of-svb22963', ['Prickboll', 'Två stora bollar i mitten'], 'Två lag · 15 × 12 m', fp, 'LEK',
       [('box', *BXF), ('line', [(16, 18), (84, 18)]), ('line', [(16, 82), (84, 82)])], [lab(5.2, 6.4, (50, 30), 'NÄSTAN!')])

# ============ svb22979 Nummerboll målvakt – två bollar samtidigt ============
d = Drill()
P = [(30, 22), (70, 18), (78, 50), (68, 82), (30, 80), (22, 50)]
team(d, 'b', B, P, ['1', '2', '3', '4', '5', '6'])
b1 = d.newball(rec(d, 'b0', 0)); b2 = d.newball(rec(d, 'b3', 0))
kedja(d, b1, 0.4, [('b1', None), ('b2', None), ('b3', None), ('b4', None)], fly=0.8, hold=0.5)
a2 = kedja(d, b2, 0.8, [('b4', None), ('b5', None), ('b0', None), ('b1', None)], fly=0.8, hold=0.5)
d.carry(b2, 'b1', a2[-1] + 0.5, a2[-1] + 1.2)
fp = [(0, 'Rulla i nummerordning', 'Ta bollen med händerna.'),
      (0.9, 'Nummer 4 startar också', 'Två bollar samtidigt.'),
      (2.6, 'Var redo', 'Titta på bollen.'),
      (4.6, 'Variationer', 'Studs, höjd, volley.')]
finish(d, 'svb22979', 'nummerboll-malvakt-tva-bollar-of-svb22979', ['Nummerboll målvakt', 'Två bollar samtidigt'], '6 spelare · 15 × 12 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(0.8, 1.8, (50, 92), 'BOLL 2')])

# ============ svb22967 Pendelspel grund – via båda mittspelarna ============
d = Drill()
team(d, 'b', B, [(50, 92), (40, 62), (60, 38), (50, 8)], ['K', '', '', 'K'])
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', (38, 64)), ('b2', (62, 36)), ('b3', None), ('b2', (60, 40)), ('b1', (40, 60)), ('b0', None)], fly=0.7, hold=0.4)
d.carry(bb, 'b0', arr[-1] + 0.4, arr[-1] + 1.4)
fp = [(0, 'Från kortsida till kortsida', 'Via båda mittspelarna.'),
      (arr[1] - 0.2, 'Öppna kroppen', 'Spelbar i vinkel.'),
      (arr[2] - 0.2, 'Framme – och tillbaka', 'Passa med insidan.'),
      (arr[-1] - 0.2, 'Runt igen', 'Stegring: byt plats med kortsidan.')]
finish(d, 'svb22967', 'pendelspel-grund-bada-mittspelarna-of-svb22967', ['Pendelspel grund', 'Via båda mittspelarna'], '2 + 2 · 15 × 12 m', fp, 'PASSNING',
       [('box', *BXF)], [lab(arr[2], arr[2] + 1.0, (70, 12), 'FRAMME')])

if __name__ == "__main__": render(C, sys.argv)
