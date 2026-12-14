# Övningsfabrikens egna versioner, omgång 61. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def driv(d, pid, b, t0, pts, seg):
    t = t0
    for q in pts: d.mv(pid, t, t + seg, q); d.carry(b, pid, t, t + seg); t += seg
    return t

# ============ svb10560 Tjuv och polis – byt roll utan att stanna ============
d = Drill()
TJ = [[(28, 24), (40, 40), (26, 56), (34, 74), (22, 88)], [(70, 20), (58, 36), (74, 50), (60, 66), (74, 82)], [(48, 60), (52, 78), (40, 88), (56, 52), (46, 30)]]
team(d, 'b', B, [p[0] for p in TJ], ['T'] * 3)
team(d, 'o', ORA, [(p[0][0] + 6, p[0][1] + 6) for p in TJ], ['P'] * 3)
bt = [d.newball(rec(d, f'b{i}', 0)) for i in range(3)]; bp = [d.newball(rec(d, f'o{i}', 0)) for i in range(3)]
for i, P in enumerate(TJ):
    driv(d, f'b{i}', bt[i], 0.3, P[1:3], 1.4)
    driv(d, f'o{i}', bp[i], 0.7, [(x + 5, y + 5) for x, y in P[1:3]], 1.4)
    driv(d, f'o{i}', bp[i], 3.5, P[3:5], 1.4)
    driv(d, f'b{i}', bt[i], 3.9, [(x - 5, y - 5) for x, y in P[3:5]], 1.4)
fp = [(0, 'Tjuven driver, polisen skuggar', 'Alla har var sin boll.'),
      (1.2, 'Finta och byt riktning', 'Kom ifrån polisen.'),
      (3.2, 'Signal – byt roll!', 'Utan att stanna.'),
      (5.6, 'Stopp!', 'Inom armlängd – polisen vinner.')]
finish(d, 'svb10560', 'tjuv-och-polis-byt-roll-of-svb10560', ['Tjuv och polis', 'Byt roll utan att stanna'], 'Par med boll · 20 × 20 m', fp, 'LEK',
       [('box', *BXF)], [lab(3.1, 4.1, (50, 12), 'BYT!'), lab(6.4, 7.0, (50, 12), 'STOPP!')])

# ============ svb11336 Rävar och bönder – tillbaka via konen ============
d = Drill()
RV = [(30, 20), (50, 16), (70, 22), (26, 44), (74, 46), (32, 72), (52, 80), (70, 70)]
team(d, 'b', B, RV, [''] * 8); team(d, 'r', R, [(46, 46), (58, 56)], ['B', 'B'])
bs = [d.newball(rec(d, f'b{i}', 0)) for i in range(8)]
J = [(10, 8), (-8, 10), (-10, 6), (8, -8), (-6, -10), (10, -6), (-10, -8), (-8, 8)]
for i, (x, y) in enumerate(RV):
    if i == 3: continue
    dx, dy = J[i]; driv(d, f'b{i}', bs[i], 0.3, [(x + dx, y + dy), (x, y), (x + dx, y - dy), (x, y)], 1.6)
d.mv('b3', 0.3, 1.6, (34, 50)); d.carry(bs[3], 'b3', 0.3, 1.6)
d.mv('r0', 0.3, 1.6, (40, 50))
to = d.pas(bs[3], 1.65, (8, 58), 0.6)
d.mv('b3', 1.7, 2.5, (12, 56))
d.carry(bs[3], 'b3', 2.5, 2.6); t = driv(d, 'b3', bs[3], 2.6, [(6, 70), (10, 78)], 0.8); t = driv(d, 'b3', bs[3], t, [(24, 64)], 0.9)
d.carry(bs[3], 'b3', t, 7.0)
d.mv('r0', 2.0, 3.4, (52, 40)); d.mv('r1', 0.6, 2.0, (66, 64)); d.mv('r1', 2.4, 4.0, (40, 66))
fp = [(0, 'Rävarna driver i hönsgården', 'Bönderna jagar.'),
      (1.4, 'Bonden sparkar ut bollen', 'Skydda bollen.'),
      (2.5, 'Runt konen utanför', 'Snabbt tillbaka in.'),
      (4.6, 'Tillbaka i leken', 'Vänd bort från bonden.')]
finish(d, 'svb11336', 'ravar-och-bonder-tillbaka-konen-of-svb11336', ['Rävar och bönder', 'Tillbaka via konen'], '8 rävar + 2 bönder · 25 × 20 m', fp, 'LEK',
       [('box', *BXF), ('cone', 6, 76), ('cone', 94, 24)], [lab(1.6, 2.6, (8, 46), 'UT!'), lab(2.8, 4.0, (20, 86), 'RUNT KONEN')])

# ============ svb10570 Skjut ner bollarna – längre bort ger två poäng ============
d = Drill()
team(d, 'b', B, [(26, 62), (42, 76), (58, 62), (74, 76)], [''] * 4)
team(d, 'o', ORA, [(10, 84), (10, 90), (90, 84), (90, 90)], [''] * 4)
TX = (26, 42, 58, 74); tb = [d.newball((x + 1.2, 4.6)) for x in TX]
sb = [d.newball(rec(d, f'b{i}', 0)) for i in range(4)]
T0 = (0.5, 1.4, 2.3, 3.2); HIT = (True, False, True, True)
for i, x in enumerate(TX):
    t = T0[i]; d.carry(sb[i], f'b{i}', 0, t)
    tg = d.pas(sb[i], t, (x + 1.2 + (0 if HIT[i] else 8), 4.8), 0.8 if i % 2 == 0 else 1.0)
    if HIT[i]: d.pas(tb[i], tg, (x + 4, -3), 0.4)
    hide(d, sb[i], tg + 0.3)
nb = ny_boll(d, 4.6, rec(d, 'o0', 4.6)); d.mv('o0', 4.6, 6.6, (26, 62)); d.carry(nb, 'o0', 4.6, 6.6)
fp = [(0, 'Lag A skjuter', 'Välj ditt avstånd.'),
      (1.2, 'Nära ger en poäng', 'Längre bort ger två.'),
      (2.6, 'Träff från långt håll!', 'Två poäng.'),
      (4.5, 'Nu är det lag B', 'Flest poäng vinner.')]
finish(d, 'svb10570', 'skjut-ner-bollarna-tva-poang-of-svb10570', ['Skjut ner bollarna', 'Längre bort ger två poäng'], 'Två lag om fyra · 20 × 20 m', fp, 'AVSLUT',
       [('box', *BXF)] + [('cone', x, 5) for x in TX], [lab(1.3, 2.3, (34, 14), '+1'), lab(3.1, 4.2, (66, 14), '+2'), lab(4.0, 5.0, (82, 14), '+2')])

# ============ svb10574 Ta bollen 1 mot 1 – försvararen rundar konen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(44, 76)], ['A']); team(d, 'r', R, [(78, 10)], ['B'])
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.1), 0.7)
d.mv('r0', 0.4, 1.4, (78, 30)); d.mv('r0', 1.4, 1.9, (70, 34)); d.mv('r0', 1.9, 3.2, (54, 30))
d.mv('b0', t, t + 1.8, (46, 26)); d.carry(bb, 'b0', t, t + 1.8); d.mv('m2', t + 1.2, t + 1.8, (54, 7))
tg = shoot(d, bb, t + 1.85, (42, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b0', (44, 76)), ('r0', (78, 10)), ('m2', (50, 6))])
fp = [(0, 'Målvakten rullar ut', 'Försvararen springer runt konen.'),
      (1.2, 'Anfall direkt', 'Fart mot mål.'),
      (2.2, 'Försvararen jagar', 'Ta bollen.'),
      (tg - 0.2, 'Mål!', 'Byt efter mål eller viss tid.')]
finish(d, 'svb10574', 'ta-bollen-1-mot-1-runda-konen-of-svb10574', ['Ta bollen 1 mot 1', 'Försvararen rundar konen'], '1 + MV mot 1 + MV · 20 × 15 m', fp, 'LEK',
       [('box', *BXF), ('cone', 78, 36), ('cone', 22, 64)], [lab(1.2, 2.2, (90, 44), 'RUNT'), lab(tg, tg + 1.2, (70, 12), 'MÅL!')])
tva_mal()

# ============ svb10620 Väggspel 2 mot 1 – mål efter vägg ger två ============
d = Drill()
team(d, 'b', B, [(50, 84), (30, 60), (40, 96), (60, 96)], ['', 'V', '', ''])
team(d, 'r', R, [(50, 46), (40, 4), (60, 4), (70, 4)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b0', 0.3, 1.3, (48, 62)); d.carry(bb, 'b0', 0.3, 1.3); d.mv('r0', 0.6, 1.3, (48, 54))
t = d.pas(bb, 1.35, rec(d, 'b1', 1.9), 0.55); d.carry(bb, 'b1', t, t + 0.15)
d.mv('b0', 1.4, 2.6, (40, 36)); d.mv('r0', 1.6, 2.6, (46, 46)); d.mv('b1', 1.9, 2.8, (32, 50))
t = d.pas(bb, t + 0.15, rec(d, 'b0', 2.6), 2.6 - t - 0.15); d.mv('b0', t, t + 0.6, (44, 24)); d.carry(bb, 'b0', t, t + 0.6)
tg = shoot(d, bb, t + 0.65, (52, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.5, rec(d, 'r1', tg + 0.5)); d.mv('r1', tg + 0.6, tg + 2.6, (44, 30)); d.carry(b2, 'r1', tg + 0.5, tg + 2.6)
tillbaka(d, tg + 0.4, tg + 2.4, [('b0', (50, 70)), ('r0', (30, 40)), ('b1', (60, 96))])
fp = [(0, 'Utmana försvararen', 'Med en vägg bredvid.'),
      (1.3, 'Vägg!', 'Passa när den kliver.'),
      (2.4, 'Spring förbi och skjut', 'Skjut direkt.'),
      (tg - 0.2, 'Mål efter vägg – två poäng!', 'Nu startar lag B.')]
finish(d, 'svb10620', 'vaggspel-2-mot-1-tva-poang-of-svb10620', ['Väggspel 2 mot 1', 'Mål efter vägg ger två'], '2 mot 1 · 30 m', fp, 'AVSLUT',
       [('box', *BXF)], [lab(1.5, 2.5, (16, 56), 'VÄGG'), lab(tg, tg + 1.4, (72, 12), '+2')])
tva_mal()

# ============ svb10626 Bollstafett – över hela vägen, under tillbaka ============
d = Drill()
team(d, 'a', B, [(36, 20), (36, 34), (36, 48), (36, 62), (36, 76)], [''] * 5)
team(d, 'c', ORA, [(64, 20), (64, 34), (64, 48), (64, 62), (64, 76)], [''] * 5)
ba = d.newball(rec(d, 'a0', 0)); bc = d.newball(rec(d, 'c0', 0))
for pre, b, t0 in (('a', ba, 0.3), ('c', bc, 0.6)):
    arr = kedja(d, b, t0, [(f'{pre}{i}', None) for i in (1, 2, 3, 4)], fly=0.45, hold=0.3)
    arr2 = kedja(d, b, arr[-1] + 0.4, [(f'{pre}{i}', None) for i in (3, 2, 1, 0)], fly=0.5, hold=0.3)
    d.carry(b, f'{pre}0', arr2[-1] + 0.3, arr2[-1] + 1.6)
fp = [(0, 'Över huvudet bakåt', 'Armarna upp.'),
      (3.4, 'Mellan benen framåt', 'Benen isär.'),
      (6.0, 'Först tillbaka vinner', 'Heja på laget!'),
      (7.0, 'Byt plats i ledet', 'Kör igen.')]
finish(d, 'svb10626', 'bollstafett-over-under-tillbaka-of-svb10626', ['Bollstafett', 'Över hela vägen, under tillbaka'], 'Lag om 4–6', fp, 'LEK',
       [('box', *BXF), ('cone', 36, 10), ('cone', 64, 10), ('cone', 36, 86), ('cone', 64, 86)], [lab(0.4, 3.2, (18, 50), 'ÖVER'), lab(3.4, 6.0, (18, 50), 'UNDER')])

# ============ svb10630 Stafett över–under med boll i händerna ============
d = Drill()
YS = [14, 26, 38, 50, 62, 74]
team(d, 'a', B, [(34, y) for y in YS], ['', 'B', '', 'B', '', 'B'])
team(d, 'c', ORA, [(66, y) for y in YS], ['', 'B', '', 'B', '', 'B'])
ba = d.newball(rec(d, 'a5', 0)); bc = d.newball(rec(d, 'c5', 0))
for pre, b, x, t0 in (('a', ba, 34, 0.3), ('c', bc, 66, 0.6)):
    pts = []
    for k, y in enumerate(reversed(YS[:-1])): pts.append((x + (6 if k % 2 == 0 else -6), y + 6))
    pts.append((x, 4))
    t = driv(d, f'{pre}5', b, t0, pts, 0.9)
    for i, y in enumerate(YS[:-1]): d.mv(f'{pre}{i}', t, t + 1.0, (x, YS[i + 1]))
    d.mv(f'{pre}5', t, t + 1.0, (x, YS[0])); d.carry(b, f'{pre}5', t, t + 1.4)
fp = [(0, 'Vartannat bredbent, vartannat bock', 'Sista barnet börjar.'),
      (0.5, 'Under och över', 'Med bollen i händerna.'),
      (3.2, 'Först i ledet', 'Sedan börjar nästa.'),
      (5.8, 'Klart när alla är tillbaka', 'Heja på laget!')]
finish(d, 'svb10630', 'stafett-over-under-boll-handerna-of-svb10630', ['Stafett över–under', 'Med boll i händerna'], 'Lag om sex', fp, 'LEK',
       [('box', *BXF)], [lab(0.6, 1.5, (14, 70), 'UNDER'), lab(1.5, 2.4, (14, 58), 'ÖVER')])

if __name__ == "__main__": render(C, sys.argv)
