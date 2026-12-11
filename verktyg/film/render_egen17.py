# Övningsfabrikens egna versioner, omgång 17. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)
YS = [30, 40, 50, 60, 70]

def stafett(d, pre, x, t0, dur, side):
    b = d.newball(rec(d, pre + '0', 0)); t = t0; arr = []
    for k in range(1, 5):
        t = d.pas(b, t, rec(d, pre + str(k), t + dur), dur); arr.append(t); t += 0.25
    return b, t, arr

# ============ svb140460 Futsal: bollstafett – slalom tillbaka ============
d = Drill()
team(d, 'b', B, [(34, y) for y in YS], [''] * 5); team(d, 'r', R, [(66, y) for y in YS], [''] * 5)
bb, t, arr = stafett(d, 'b', 34, 0.4, 0.45, -1); br, u, _ = stafett(d, 'r', 66, 0.6, 0.55, 1)
ts = t
for k, (x, y) in enumerate([(41, 65), (27, 55), (41, 45), (27, 35), (34, 22)]):
    d.mv('b4', t, t + 0.55, (x, y)); d.carry(bb, 'b4', t, t + 0.55); t += 0.55
for k in range(4): d.mv('b' + str(k), t - 0.4, t + 0.6, (34, YS[k] + 10))
d.mv('b4', t, t + 0.6, (34, 30)); d.carry(bb, 'b4', t, t + 0.6); te = t + 0.6
for k, (x, y) in enumerate([(73, 65), (59, 55), (73, 45), (59, 35), (66, 22)]):
    d.mv('r4', u, u + 0.65, (x, y)); d.carry(br, 'r4', u, u + 0.65); u += 0.65
fp = [(0, 'Över huvudet – mellan benen', 'Varannan spelare.'),
      (arr[2], 'Ropa när bollen kommer', 'Rätt avstånd i ledet.'),
      (ts - 0.1, 'Sista spelaren: slalom fram', 'Små touch mellan lagkamraterna.'),
      (te - 0.6, 'Alla ett steg bakåt', 'Klart när alla varit först och sitter.')]
finish(d, 'svb140460', 'futsal-bollstafett-slalom-of-svb140460', ['Futsal: bollstafett', 'Slalom tillbaka till starten'], 'Lag om 4–6 · 15 × 12 m', fp, 'LEK',
       [('cone', 26, 30), ('cone', 26, 70), ('cone', 74, 30), ('cone', 74, 70)],
       [lab(arr[0] - 0.3, arr[0] + 0.2, (20, 36), 'ÖVER'), lab(arr[1] - 0.3, arr[1] + 0.2, (20, 46), 'UNDER'), lab(ts, ts + 1.4, (20, 56), 'SLALOM')])

# ============ svb140415 Futsal: kortsida till kortsida ============
d = Drill()
d.p('w1', 'V', JK, (50, 97)); d.p('w2', 'V', JK, (50, 3))
team(d, 'x', B, [(30, 72), (70, 52), (36, 28)], [''] * 3); team(d, 'o', R, [(60, 74), (40, 54), (64, 30)], [''] * 3)
b = d.newball(rec(d, 'w1', 0)); cnt = []
d.mv('x0', 0.2, 1.0, (26, 76)); t = d.pas(b, 0.4, rec(d, 'x0', 1.2)); cnt.append(t); d.mv('o0', t - 0.6, t + 0.4, (48, 74))
d.mv('x1', t - 0.6, t + 0.4, (72, 58)); t = d.pas(b, t + 0.3, rec(d, 'x1', t + 1.2)); cnt.append(t); d.mv('o1', t - 0.6, t + 0.4, (56, 56))
d.mv('x1', t + 0.1, t + 0.7, (70, 50)); d.carry(b, 'x1', t + 0.1, t + 0.7); t = d.pas(b, t + 0.8, rec(d, 'w2', t + 1.9), 1.1); tp = t   # bortre foten
d.mv('w2', t + 0.2, t + 1.2, (44, 18)); d.carry(b, 'w2', t + 0.2, t + 1.2); d.mv('x1', t + 0.4, t + 2.0, (54, 3))         # byter plats
fp = [(0, 'Från vägg till vägg', 'Väggarna spelar med båda lagen.'),
      (cnt[1] - 0.4, 'Minst två i laget rör bollen', 'Möt bollen halvt rättvänd.'),
      (tp - 0.6, 'Till andra väggen: 1 poäng', 'Passa på foten längst från motspelaren.'),
      (tp + 0.3, 'Byt plats med väggen', 'Väggen driver in med bollen.')]
finish(d, 'svb140415', 'futsal-kortsida-tva-touch-vagg-of-svb140415', ['Futsal: kortsida till kortsida', 'Två i laget innan väggen'], '3 mot 3 + 2 väggar · 12–15 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], [lab(cnt[0], cnt[0] + 0.8, (14, 76), '1'), lab(cnt[1], cnt[1] + 0.8, (86, 58), '2'), lab(tp, tp + 1.2, (70, 12), '+1 POÄNG')])

# ============ svb140295 Futsal: spelvändning i mitten inom tre tillslag ============
d = Drill(); BX = (10, 36, 90, 64)
d.p('l1', '', B, (14, 40)); d.p('l2', '', B, (14, 60)); d.p('r1', '', B, (86, 40)); d.p('r2', '', B, (86, 60))
b = d.newball(rec(d, 'l1', 0)); sw = []
d.mv('l2', 0.2, 1.3, (44, 54)); t = d.pas(b, 0.6, rec(d, 'l2', 1.4))
d.mv('l2', t + 0.1, t + 0.6, (48, 50)); d.carry(b, 'l2', t + 0.1, t + 0.6); d.mv('l2', t + 0.6, t + 1.0, (44, 46)); d.carry(b, 'l2', t + 0.6, t + 1.0)
tv = t + 1.0; t = d.pas(b, tv + 0.1, rec(d, 'r1', tv + 1.1), 1.0); sw.append(t); d.mv('l2', t, t + 1.3, (14, 60))           # vänder och spelar över
d.mv('r2', t - 0.2, t + 1.0, (56, 54)); t = d.pas(b, t + 0.3, rec(d, 'r2', t + 1.1))
d.mv('r2', t + 0.1, t + 0.6, (52, 50)); d.carry(b, 'r2', t + 0.1, t + 0.6); d.mv('r2', t + 0.6, t + 1.0, (56, 46)); d.carry(b, 'r2', t + 0.6, t + 1.0)
tv2 = t + 1.0; t = d.pas(b, tv2 + 0.1, rec(d, 'l1', tv2 + 1.1), 1.0); sw.append(t); d.mv('r2', t, t + 1.3, (86, 60))
fp = [(0, 'In i mitten – få passningen', 'Sulmottagning.'),
      (tv - 0.8, 'Framåt och snett bakåt – vänd', 'Lock åt ena sidan.'),
      (sw[0] - 0.4, 'Spelvändning inom tre tillslag', 'Backa ut till andra sidan.'),
      (sw[1] - 0.6, 'Räkna vändningar på 60 sekunder', 'Slå gruppens rekord.')]
finish(d, 'svb140295', 'futsal-spelvandning-tre-tillslag-of-svb140295', ['Futsal: spelvändning i mitten', 'Inom tre tillslag'], '4 spelare · 10 × 20 m', fp, 'PASSNING',
       [('box', *BX)], counter(sw, (50, 74), '') + [lab(tv - 0.2, tv + 0.6, (50, 30), 'VÄND')])

# ============ svb140414 Futsal: kvadraten 3 + joker mot 1 ============
d = Drill(); BX = (30, 30, 70, 70)
d.p('a0', '', B, (26, 50)); d.p('a1', '', B, (50, 26)); d.p('a2', '', B, (74, 50)); d.p('j', 'J', JK, (50, 74)); d.p('f', '', R, (50, 50))
b = d.newball(rec(d, 'a0', 0)); cnt = []; t = 0.4
for pid, fpos in [('a1', (44, 44)), ('a2', (56, 44)), ('j', (56, 56)), ('a0', (44, 56)), ('a1', (44, 44)), ('a2', (56, 44)), ('j', (56, 56))]:
    d.mv('f', t, t + 0.8, fpos); t = d.pas(b, t, rec(d, pid, t + 0.75)); cnt.append(t); t += 0.1 if pid == 'j' else 0.35
d.mv('f', t - 0.2, t + 0.5, (40, 60)); tb = d.pas(b, t, rec(d, 'f', t + 0.6), 0.6); d.carry(b, 'f', tb, tb + 0.3)      # mittspelaren bryter
fp = [(0, '3 + joker håller bollen', 'Inga passningar rakt igenom.'),
      (cnt[1], 'Jokern: bara ett tillslag', 'Spelar alltid med bollhållarna.'),
      (cnt[4], 'Tio i rad ger 1 poäng', 'Öppen kroppsställning – titta upp.'),
      (tb - 0.3, 'Bryter mittspelaren: byt', 'Den som tappade går in.')]
finish(d, 'svb140414', 'futsal-kvadraten-joker-of-svb140414', ['Futsal: kvadraten', '3 + joker mot 1'], '3 + joker mot 1 · 7–10 × 7–10 m', fp, 'PASSNING',
       [('box', *BX), ('cone', 30, 30), ('cone', 70, 30), ('cone', 30, 70), ('cone', 70, 70)],
       counter(cnt, (86, 80), '') + [lab(tb, tb + 1.0, (50, 86), 'BYT')])

# ============ svb140296 Futsal: rotation med tre – varannan direktspel ============
d = Drill(); BX = (10, 36, 90, 64)
d.p('v1', 'V1', B, (14, 40)); d.p('li', 'L', B, (50, 60)); d.p('v2', 'V2', B, (86, 40))
b = d.newball(rec(d, 'v1', 0)); n = []
t = d.pas(b, 0.4, rec(d, 'li', 1.3)); d.mv('v1', t - 0.4, t + 0.8, (50, 42)); t = d.pas(b, t + 0.35, rec(d, 'v2', t + 1.4), 1.0); n.append(t)
d.mv('li', t - 0.6, t + 0.7, (16, 58)); d.mv('v1', t - 0.2, t + 0.6, (52, 50))
t = d.pas(b, t + 0.35, rec(d, 'v1', t + 1.0)); d.mv('v2', t - 0.2, t + 1.0, (50, 60)); t = d.pas(b, t + 0.35, rec(d, 'li', t + 1.4), 1.0); n.append(t)
td = t; d.mv('v1', t - 0.2, t + 0.8, (84, 42)); t = d.pas(b, t + 0.05, rec(d, 'v2', t + 0.8), 0.75)                     # ett tillslag
d.mv('li', t - 0.3, t + 0.6, (50, 44)); t = d.pas(b, t + 0.05, rec(d, 'li', t + 0.8), 0.75); n.append(t)
fp = [(0, 'Vinge passar liberon', 'Rör dig in mot mitten.'),
      (n[0] - 0.4, 'Liberon backar ut', 'Spelbar för båda.'),
      (td - 0.2, 'Nästa rotation: ett tillslag', 'Tajma rörelsen.'),
      (n[2] - 0.2, 'Fem rotationer i rad: 1 poäng', 'Utan misslyckad mottagning.')]
finish(d, 'svb140296', 'futsal-rotation-tre-direktspel-of-svb140296', ['Futsal: rotation med tre', 'Varannan rotation direktspel'], '3 spelare · 10 × 20 m', fp, 'PASSNING',
       [('box', *BX)], counter(n, (50, 74), '') + [lab(td, td + 1.4, (50, 30), 'ETT TILLSLAG')])

# ============ svb140055 Futsal: bollstafett med fötterna – runt konen ============
d = Drill()
team(d, 'b', B, [(34, y) for y in YS], [''] * 5); team(d, 'r', R, [(66, y) for y in YS], [''] * 5)
bb, t, arr = stafett(d, 'b', 34, 0.4, 0.5, -1); br, u, _ = stafett(d, 'r', 66, 0.6, 0.6, 1)
ts = t
for x, y, dt in [(24, 62, 0.6), (24, 26, 1.5), (30, 14, 0.6), (40, 16, 0.6), (38, 22, 0.5)]:
    d.mv('b4', t, t + dt, (x, y)); d.carry(bb, 'b4', t, t + dt); t += dt
for k in range(4): d.mv('b' + str(k), t - 0.6, t + 0.4, (34, YS[k] + 10))
d.mv('b4', t, t + 0.6, (34, 30)); d.carry(bb, 'b4', t, t + 0.6); te = t + 0.6
for x, y, dt in [(76, 62, 0.7), (76, 26, 1.7), (70, 14, 0.7), (60, 16, 0.7), (62, 22, 0.6)]:
    d.mv('r4', u, u + dt, (x, y)); d.carry(br, 'r4', u, u + dt); u += dt
fp = [(0, 'Sulpass bakåt mellan benen', 'Kort och exakt.'),
      (arr[2], 'Kommunicera i ledet', 'Rätt avstånd.'),
      (ts - 0.1, 'Sista: driv längs utsidan', 'Runt vändkonen – nära bollen.'),
      (te - 0.6, 'Först i ledet – alla bakåt', 'Klart när alla sitter.')]
finish(d, 'svb140055', 'futsal-bollstafett-fotter-kon-of-svb140055', ['Futsal: bollstafett med fötterna', 'Runt konen och först'], 'Lag om 4–6 · Vändkon framför laget', fp, 'LEK',
       [('cone', 26, 30), ('cone', 26, 70), ('cone', 74, 30), ('cone', 74, 70), ('cone', 34, 12), ('cone', 66, 12)],
       [lab(arr[0] - 0.3, arr[0] + 0.3, (18, 40), 'SULAN'), lab(ts + 1.2, ts + 2.4, (16, 20), 'RUNT KONEN')])

# ============ svb140410 Futsal: 3 mot 3 mot fyra småmål – vänd spelet ============
d = Drill()
team(d, 'x', B, [(30, 72), (72, 68), (50, 50)], [''] * 3); team(d, 'o', R, [(36, 56), (62, 42), (42, 30)], [''] * 3)
b = d.newball(rec(d, 'x0', 0))
d.mv('x0', 0.4, 1.4, (26, 60)); d.carry(b, 'x0', 0.4, 1.4); d.mv('o0', 0.6, 1.5, (30, 50)); d.mv('o2', 0.6, 1.6, (34, 32)); d.mv('o1', 0.8, 1.8, (48, 40))
d.mv('x2', 1.0, 1.8, (44, 54)); t = d.pas(b, 1.6, rec(d, 'x2', 2.4)); tl = t                                             # locka åt vänster
d.mv('x1', t - 0.8, t + 0.4, (74, 44)); t = d.pas(b, t + 0.3, rec(d, 'x1', t + 1.3), 1.0); tv = t                        # spelvändning
d.mv('o1', tv - 0.6, tv + 0.6, (60, 34)); d.mv('x1', t, t + 1.0, (72, 22)); d.carry(b, 'x1', t, t + 1.0)
tg = shoot(d, b, t + 1.0, (70, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Locka över motståndarna', 'Driv mot ena kanten.'),
      (tl - 0.3, 'Vänd spelet', 'Till den fria kanten.'),
      (tv + 0.2, 'Mål efter spelvändning: 2 poäng', 'Övriga mål ger 1 poäng.'),
      (tg + 0.3, 'Ta tillbaka bollen direkt', 'Försvar: hjälps åt och styr.')]
finish(d, 'svb140410', 'futsal-fyra-smamal-vand-spelet-of-svb140410', ['Futsal: 3 mot 3 mot fyra småmål', 'Vänd spelet'], '3 mot 3 · 12–15 × 20 m · 4 småmål', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], [lab(tv - 0.6, tv + 0.4, (52, 62), 'VÄND'), lab(tg, tg + 1.2, (70, 14), '+2 POÄNG')])
C[-1]['goals'] = [(30, 0), (70, 0), (30, 100), (70, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
