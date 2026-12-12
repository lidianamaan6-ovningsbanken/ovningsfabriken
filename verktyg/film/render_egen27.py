# Övningsfabrikens egna versioner, omgång 27. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
import math
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb292 Passa och följ – sex barn i femhörning ============
d = Drill()
SP5 = [(50 + 26 * math.sin(2 * math.pi * k / 5), 52 + 26 * math.cos(2 * math.pi * k / 5)) for k in range(5)]
SP5 = [(round(x, 1), round(y, 1)) for x, y in SP5]
names = ['A', 'B', 'C', 'D', 'E']
for k in range(5): d.p('k%d' % k, names[k], B, SP5[k])
d.p('k5', '', B, (SP5[0][0], SP5[0][1] + 8))
bb = d.newball(rec(d, 'k0', 0)); occ = ['k0', 'k1', 'k2', 'k3', 'k4']; t = 0.4; arr = []
for i in range(5):
    src = occ[i % 5]; dst = occ[(i + 1) % 5] if i < 4 else 'k5'
    if i == 4: d.mv('k5', t - 0.9, t - 0.1, SP5[0])
    t2 = d.pas(bb, t, rec(d, dst, t + 0.7), 0.7); arr.append(t2)
    d.mv(src, t + 0.05, t + 1.5, (SP5[(i + 1) % 5][0] + 4, SP5[(i + 1) % 5][1] + 4) if i == 4 else SP5[(i + 1) % 5])
    d.carry(bb, dst, t2, t2 + 0.3); t = t2 + 0.3
d.carry(bb, 'k5', t, t + 0.9)
fp = [(0, 'Passa och följ bollen', 'Sex barn – fem koner.'),
      (arr[0] + 0.1, 'Spring till nästa kon', 'Direkt efter passningen.'),
      (arr[2], 'Ta emot med foten längst bort', 'Passa på rätt fot.'),
      (arr[4] - 0.3, 'Extra barn redo vid starten', 'Byt riktning efter en stund.')]
finish(d, 'svb292', 'passa-folj-sex-femhorning-of-svb292', ['Passa och följ', 'Sex barn i femhörning'], 'Sex barn · fem koner · 15 × 15 m', fp, 'PASSNING',
       [('cone', x - 5, y) for x, y in SP5], counter(arr, (88, 14), ''))

# ============ svb291 Markera 1 mot 1 med vägg ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('A', 'A', B, (44, 70)); d.p('Bb', 'B', R, (46, 60)); d.p('w', 'V', JK, (90, 52))
team(d, 'qa', B, [(8, 20), (8, 28)], [''] * 2)
bb = d.newball(rec(d, 'm1', 0))
d.mv('A', 0.2, 0.9, (42, 74)); t = d.pas(bb, 0.3, rec(d, 'A', 1.1), 0.8)
d.mv('A', t + 0.05, t + 0.8, (52, 66)); d.carry(bb, 'A', t + 0.05, t + 0.8); d.mv('Bb', t, t + 0.8, (54, 58))
t = d.pas(bb, t + 0.85, rec(d, 'w', t + 1.6), 0.75); tw = t
d.mv('A', t - 0.6, t + 0.6, (66, 46)); d.mv('Bb', t - 0.4, t + 0.5, (72, 48)); t = d.pas(bb, t + 0.1, rec(d, 'Bb', t + 0.6), 0.5); tb = t   # inkliv
d.mv('Bb', tb + 0.05, tb + 1.1, (58, 80)); d.carry(bb, 'Bb', tb + 0.05, tb + 1.1); d.mv('A', tb + 0.2, tb + 1.2, (62, 70))
d.mv('m1', tb + 0.6, tb + 1.2, (54, 92)); tg = shoot(d, bb, tb + 1.15, (45, 101)); hide(d, bb, tg + 0.3)
fp = [(0, 'Målvakten rullar ut till A', 'B markerar.'),
      (tw - 0.6, 'A spelar vägg', 'B: se både bollen och väggen.'),
      (tb - 0.2, 'Kliv in – bollvinst efter vägg', 'En extra poäng.'),
      (tg - 0.3, 'Snabbt mot mål', 'Nästa par vänder från MV 2.')]
finish(d, 'svb291', 'markera-1mot1-vagg-langsida-of-svb291', ['Markera 1 mot 1', 'Vägg på långsidan'], '2 MV · 1 mot 1 + vägg · 25 × 15 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF)], [lab(tb, tb + 1.0, (82, 38), '+1 EXTRA'), lab(tg, tg + 1.2, (72, 88), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb290 Markera – stoppa passningen till D ============
d = Drill(); BX = (26, 22, 74, 78)
d.p('A', 'A', B, (50, 82)); d.p('Bb', 'B', B, (50, 60)); d.p('Cc', 'C', R, (50, 52)); d.p('Dd', 'D', B, (50, 18))
bb = d.newball(rec(d, 'A', 0))
t = d.pas(bb, 0.4, rec(d, 'Bb', 1.1), 0.7); d.mv('Cc', 0.6, 1.2, (50, 55))
d.mv('Bb', t + 0.05, t + 1.0, (36, 54)); d.carry(bb, 'Bb', t + 0.05, t + 1.0); d.mv('Cc', t + 0.2, t + 1.1, (40, 48))
d.mv('Bb', t + 1.0, t + 1.8, (56, 50)); d.carry(bb, 'Bb', t + 1.0, t + 1.8); d.mv('Cc', t + 1.1, t + 2.0, (50, 44)); tt = t + 1.8
d.mv('Dd', t + 0.5, tt + 0.4, (66, 18)); t = d.pas(bb, tt + 0.05, rec(d, 'Dd', tt + 0.9), 0.8); tp = t
t = catch(d, bb, tp, 'Dd', 0.5); d.mv('Bb', tp, tp + 1.0, (50, 60)); d.mv('Cc', tp, tp + 1.0, (50, 52))
fp = [(0, 'A passar till B', 'C markerar B.'),
      (1.5, 'C: mellan B och D', 'Låg och på tå.'),
      (tt - 0.5, 'D rör sig längs linjen', 'B söker vinkeln.'),
      (tp - 0.3, 'Passning till D: 1 poäng till B', 'Bollvinst: 1 poäng till C.')]
finish(d, 'svb290', 'markera-stoppa-passningen-d-of-svb290', ['Markera', 'Stoppa passningen till D'], 'Fyra barn · 15 × 10 m', fp, 'FÖRSVARSSPEL',
       [('box', *BX)], [lab(tp, tp + 1.2, (80, 12), '+1 B')])

# ============ svb287 Innelag passar – utelag driver i par ============
d = Drill(); BX = (26, 26, 74, 74)
team(d, 'i', B, [(36, 38), (62, 36), (64, 62), (38, 64)], ['1', '2', '3', '4'])
team(d, 'u', R, [(20, 80), (26, 84), (14, 86), (8, 80)], ['1', '2', '3', '4'])
bb = d.newball(rec(d, 'i0', 0)); u0 = d.newball(rec(d, 'u0', 0)); u1 = d.newball(rec(d, 'u1', 0))
d.newball(rec(d, 'u2', 0)); d.newball(rec(d, 'u3', 0))
cnt = []; t = 0.4; seq = ['i1', 'i2', 'i3', 'i0', 'i1', 'i2', 'i3']
MV = {'i0': (38, 40), 'i1': (60, 38), 'i2': (62, 60), 'i3': (40, 62)}; ORG = {'i0': (36, 38), 'i1': (62, 36), 'i2': (64, 62), 'i3': (38, 64)}
for k, pid in enumerate(seq):
    d.mv(pid, t - 0.3, t + 0.4, MV[pid] if k < 4 else ORG[pid]); t = d.pas(bb, t, rec(d, pid, t + 0.7), 0.7); cnt.append(t)
    d.carry(bb, pid, t, t + 0.35); t += 0.4
for pid, b, off in [('u0', u0, 0.0), ('u1', u1, 0.3)]:
    tt = 0.5 + off
    for x, y in [(20, 20), (80, 20), (80, 80), (24, 82) if pid == 'u0' else (30, 86)]:
        d.mv(pid, tt, tt + 2.0, (x + (0 if pid == 'u0' else 4), y + (0 if pid == 'u0' else 3))); d.carry(b, pid, tt, tt + 2.0); tt += 2.0
fp = [(0, 'Innelaget passar 1–2–3–4', 'Två tillslag – räkna högt.'),
      (1.5, 'Utelaget driver två åt gången', 'Runt hela ytan.'),
      (cnt[3], 'Rör dig innan bollen kommer', 'Fri yta.'),
      (cnt[6] - 0.4, 'Alla runt? Räkna passningarna', 'Byt uppgifter.')]
finish(d, 'svb287', 'innelag-passar-utelag-driver-par-of-svb287', ['Innelaget passar', 'Utelaget driver i par'], 'Två lag om fyra · 20 × 20 m', fp, 'PASSNING',
       [('box', *BX)], counter(cnt, (88, 12), ''))

# ============ svb286 Smålagsspel 4 mot 4 + joker – vänd med första touchen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('j', 'J', JK, (70, 66))
team(d, 'b', B, [(36, 76), (64, 76), (30, 46), (56, 40)], [''] * 4); team(d, 'r', R, [(44, 62), (66, 52), (38, 38), (60, 30)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
d.mv('j', 0.2, 0.9, (72, 62)); t = d.pas(bb, 0.4, rec(d, 'j', 1.1), 0.7)
d.mv('b3', t - 0.4, t + 0.6, (52, 44)); d.mv('r3', t - 0.2, t + 0.7, (58, 36)); t = d.pas(bb, t + 0.25, rec(d, 'b3', t + 1.0), 0.75); tv = t
d.mv('b3', tv + 0.02, tv + 0.6, (44, 34)); d.carry(bb, 'b3', tv + 0.02, tv + 0.6)
d.mv('m2', tv + 0.3, tv + 0.8, (46, 8)); tg = shoot(d, bb, tv + 0.65, (56, -1)); hide(d, bb, tg + 0.3)
d.mv('b2', tv - 0.4, tv + 0.8, (34, 30))
fp = [(0, '4 mot 4 + joker', 'Jokern spelar med bollhållarna.'),
      (tv - 0.8, 'Kolla över axeln', 'Halvt rättvänd.'),
      (tv - 0.1, 'Första touchen framåt', 'Vänd förbi försvararen.'),
      (tg - 0.2, 'Mål efter vändning: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb286', 'smalag-4mot4-joker-vand-forsta-touch-of-svb286', ['Smålagsspel 4 mot 4 + joker', 'Vänd med första touchen'], '2 MV · 4 mot 4 + J · 30 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)], [lab(tv, tv + 0.9, (24, 40), 'VÄND'), lab(tg, tg + 1.2, (72, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb285 Ta emot och passa – två bollar per lag ============
d = Drill(); BX = (20, 22, 80, 78)
team(d, 'b', B, [(28, 30), (48, 36), (68, 30), (50, 56)], ['1', '2', '3', '4'])
team(d, 'r', R, [(30, 70), (40, 50), (60, 68), (72, 50)], ['1', '2', '3', '4'])
bl = {('b', 0): d.newball(rec(d, 'b0', 0)), ('b', 1): d.newball(rec(d, 'b2', 0)), ('r', 0): d.newball(rec(d, 'r0', 0)), ('r', 1): d.newball(rec(d, 'r2', 0))}
for tm in ('b', 'r'):
    for k, start in enumerate([0, 2]):
        b = bl[(tm, k)]; t = 0.4 + 0.2 * (tm == 'r'); cur = start
        for s in range(4):
            nxt = (cur + 1) % 4; t2 = d.pas(b, t, rec(d, '%s%d' % (tm, nxt), t + 0.75), 0.75)
            d.carry(b, '%s%d' % (tm, nxt), t2, t2 + 0.35); t = t2 + 0.35; cur = nxt
fp = [(0, 'Två bollar per lag', 'Turordning 1–2–3–4.'),
      (1.4, 'Två tillslag: ta emot – passa', 'Ut från kroppen.'),
      (2.8, 'Titta upp – var är nästa?', 'Ingen får två bollar.'),
      (4.0, 'Gör dig spelbar igen', 'Stegring: passa till andra laget.')]
finish(d, 'svb285', 'ta-emot-passa-tva-bollar-lag-of-svb285', ['Ta emot och passa', 'Två bollar per lag'], 'Två lag om fyra · 20 × 15 m', fp, 'PASSNING',
       [('box', *BX)], [])

# ============ svb280 Ta bollen – två erövrare ============
d = Drill(); BX = (24, 14, 76, 90)
team(d, 'b', B, [(32, 84), (44, 84), (56, 84), (68, 84)], [''] * 4)
d.p('r0', '', R, (40, 52)); d.p('r1', '', R, (60, 52)); team(d, 'rw', R, [(36, 22), (64, 22)], [''] * 2)
bl = [d.newball(rec(d, 'b%d' % k, 0)) for k in range(4)]
for k, (x, dt) in enumerate([(34, 1.6), (46, 1.4), (58, 1.5), (66, 1.7)]):
    d.mv('b%d' % k, 0.4, 0.4 + dt, (x, 64)); d.carry(bl[k], 'b%d' % k, 0.4, 0.4 + dt)
d.mv('r0', 1.0, 1.9, (36, 60)); t = d.pas(bl[0], 2.0, rec(d, 'r0', 2.3), 0.3); tw = t                                    # erövring
d.mv('r0', tw + 0.05, tw + 1.6, (40, 30)); d.carry(bl[0], 'r0', tw + 0.05, tw + 1.6)
d.mv('b0', tw, tw + 1.0, (30, 72)); d.mv('r1', 1.4, 2.2, (56, 58))
d.mv('b3', 2.1, 3.6, (72, 30)); d.carry(bl[3], 'b3', 2.1, 3.6); tp = 3.6                                                # genombrott
d.carry(bl[1], 'b1', 1.8, tp + 0.8); d.carry(bl[2], 'b2', 1.9, tp + 0.8); d.mv('r1', 2.3, tp + 0.6, (52, 62))
fp = [(0, 'Blått driver in i zon B', 'Två röda erövrar.'),
      (tw - 0.5, 'Rätt avstånd – sedan in', 'Skydda bollen med kroppen.'),
      (tw + 0.3, 'Erövrad: driv in i zon C', 'Ingen passning.'),
      (tp - 0.3, 'Igenom till zon C: 1 poäng', 'Byt erövrare efter rundan.')]
finish(d, 'svb280', 'ta-bollen-tva-erovrare-of-svb280', ['Ta bollen', 'Två erövrare i zon B'], '4 mot 2 · tre zoner · 15 × 15 m', fp, 'ÅTERERÖVRING',
       [('box', *BX), ('line', [(24, 36), (76, 36)]), ('line', [(24, 70), (76, 70)])],
       [lab(0.2, 2.0, (86, 80), 'A'), lab(0.2, 2.0, (86, 52), 'B'), lab(0.2, 2.0, (86, 24), 'C'), lab(tp, tp + 1.0, (54, 28), '+1 BLÅ')])

if __name__ == "__main__": render(C, sys.argv)
