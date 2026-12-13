# Övningsfabrikens egna versioner, omgång 39. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb69614 Spel 5 mot 5 – fyra passningar ============
d = Drill(); fem(d, [(38, 76), (62, 74), (40, 52), (60, 40)], [(48, 64), (56, 54), (42, 28), (60, 26)])
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', (64, 72)), ('b3', (64, 46)), ('b2', (36, 50)), ('b3', (60, 30))], fly=0.65, hold=0.3)
d.mv('r1', arr[0], arr[1] + 0.3, (60, 52)); d.mv('r0', arr[1], arr[2] + 0.3, (44, 58)); d.mv('r3', arr[2], arr[3] + 0.2, (64, 24))
t = arr[-1]; d.mv('b3', t, t + 0.4, (56, 24)); d.carry(bb, 'b3', t, t + 0.4)
d.mv('m2', t + 0.2, t + 0.6, (53, 6)); tg = shoot(d, bb, t + 0.45, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Spel 5 mot 5', 'Försvararna markerar varsin.'),
      (arr[0], 'Spelbar bort från markeringen', 'Ta emot åt rätt håll.'),
      (arr[3] - 0.3, 'Fyra passningar i följd', 'Nu kan målet ge dubbelt.'),
      (tg - 0.2, 'Mål efter fyra passningar: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb69614', 'spel-5-mot-5-fyra-passningar-of-svb69614', ['Spel 5 mot 5', 'Fyra passningar ger dubbelt'], '5 mot 5 med MV · 30 × 20 m', fp, 'SMÅLAGSSPEL',
       femplan(), counter(arr, (80, 50), '') + [lab(tg, tg + 1.2, (22, 12), '+2 POÄNG')])
tva_mal()

# ============ svb69504 Spel 5 mot 5 – vändning ============
d = Drill(); fem(d, [(40, 76), (60, 74), (52, 50), (40, 30)], [(46, 62), (54, 40), (40, 22), (62, 26)])
bb = d.newball(rec(d, 'b1', 0))
d.mv('b2', 0.3, 1.0, (52, 52)); t = d.pas(bb, 0.4, rec(d, 'b2', 1.1), 0.7)
d.mv('r1', 0.8, t + 0.2, (53, 45))
d.mv('b2', t, t + 0.5, (58, 48)); d.carry(bb, 'b2', t, t + 0.5); tv = t + 0.5                                  # vändning bort från pressen
d.mv('b2', tv, tv + 1.0, (58, 30)); d.carry(bb, 'b2', tv, tv + 1.0); d.mv('r1', tv, tv + 1.0, (52, 34))
t = tv + 1.0; d.mv('m2', t, t + 0.4, (54, 6)); tg = shoot(d, bb, t + 0.05, (45, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Spel 5 mot 5', 'Kolla över axeln.'),
      (t - 1.6, 'Ryggen mot mål – vänd bort från pressen', 'Försvararen pressar i ryggen.'),
      (tv + 0.2, 'Driv in i ytan', 'Framåt i fart.'),
      (tg - 0.2, 'Mål efter vändning: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb69504', 'spel-5-mot-5-vandning-dubbelt-of-svb69504', ['Spel 5 mot 5', 'Vändning ger dubbelt'], '5 mot 5 med MV · 30 × 20 m', fp, 'SMÅLAGSSPEL',
       femplan(), [lab(tv - 0.2, tv + 0.8, (80, 48), 'VÄND!'), lab(tg, tg + 1.2, (22, 12), '+2 POÄNG')])
tva_mal()

# ============ svb69135 MV bryta djupled eller rädda skott ============
d = Drill(); BX = (24, 4, 76, 70)
d.p('m', 'MV', MVC, (50, 7)); d.p('t', 'T', T_COL, (82, 14)); d.p('h', '', B, (50, 64)); d.p('a', '', B, (38, 44)); d.p('u', '', B, (64, 36))
b1 = d.newball(rec(d, 'h', 0))
d.mv('a', 0.3, 1.0, (40, 42)); t = d.pas(b1, 0.4, rec(d, 'a', 1.1), 0.7); d.carry(b1, 'a', t, t + 0.3)
d.mv('u', t + 0.3, t + 1.5, (57, 22)); d.mv('m', t + 0.3, t + 1.3, (54, 18))
tc = d.pas(b1, t + 0.3, rec(d, 'm', t + 1.3), 1.0); tc2 = catch(d, b1, tc, 'm', 0.4)
tk = d.pas(b1, tc2, rec(d, 't', tc2 + 0.7), 0.7); catch(d, b1, tk, 't', 0.3); hide(d, b1, tk + 0.35)
d.mv('m', tc2 + 0.2, tc2 + 1.2, (49, 7)); d.mv('u', tc2, tc2 + 1.3, (64, 36))
b2 = d.newball(rec(d, 'h', 0)); t2 = tk + 0.3
d.mv('a', t2 - 0.3, t2 + 0.4, (42, 40)); t = d.pas(b2, t2, rec(d, 'a', t2 + 0.7), 0.7)
d.mv('m', t - 0.3, t + 0.2, (46, 7)); ts = d.pas(b2, t + 0.05, rec(d, 'm', t + 0.5), 0.45); catch(d, b2, ts, 'm', 0.5); hide(d, b2, ts + 0.55)
tillbaka(d, ts + 0.5, ts + 1.5, [('a', (38, 44)), ('m', (50, 7))])
fp = [(0, 'Medspelaren väljer', 'Djupled eller skott direkt.'),
      (tc - 0.6, 'Djupledspassning – ut och fånga', 'Läs kroppen hos passaren.'),
      (tk, 'Snabbt kast till tränaren', 'Tillbaka i mål.'),
      (t2 + 0.5, 'Nu skott direkt', 'Följ bollen i sidled – rädda.')]
finish(d, 'svb69135', 'mv-djupled-eller-skott-of-svb69135', ['Målvaktsträning', 'Bryta djupled eller rädda skott'], 'MV + 2 utespelare + tränare · 40 × 20 m', fp, 'MÅLVAKT',
       [('box', *BX), ('line', [(30, 4), (30, 24)]), ('line', [(30, 24), (70, 24)]), ('line', [(70, 4), (70, 24)])], [lab(tc, tc + 0.9, (30, 30), 'BRUTEN'), lab(ts, ts + 0.9, (30, 12), 'RÄDDNING')])
ett_mal()

# ============ svb69132 MV fånga efter förflyttning, två skyttar ============
d = Drill(); BX = (24, 4, 76, 70)
d.p('m', 'MV', MVC, (50, 7)); d.p('t', 'T', T_COL, (82, 14)); d.p('h', '', B, (50, 62)); d.p('s0', '', B, (34, 34)); d.p('s1', '', B, (66, 32))
b1 = d.newball(rec(d, 'h', 0))
d.mv('m', 0.5, 1.3, (44, 8)); t = d.pas(b1, 0.4, rec(d, 's0', 1.2), 0.8)
ts = d.pas(b1, t + 0.05, rec(d, 'm', t + 0.5), 0.45); tc = catch(d, b1, ts, 'm', 0.4)
tk = d.pas(b1, tc, rec(d, 't', tc + 0.9), 0.9); catch(d, b1, tk, 't', 0.3); hide(d, b1, tk + 0.35)
b2 = d.newball(rec(d, 'h', 0)); t2 = tc + 0.4
d.mv('m', t2 + 0.1, t2 + 0.9, (56, 8)); t = d.pas(b2, t2, rec(d, 's1', t2 + 0.8), 0.8)
ts2 = d.pas(b2, t + 0.05, rec(d, 'm', t + 0.5), 0.45); tc2 = catch(d, b2, ts2, 'm', 0.4)
tk2 = d.pas(b2, tc2, rec(d, 't', tc2 + 0.7), 0.7); catch(d, b2, tk2, 't', 0.3); hide(d, b2, tk2 + 0.35)
d.mv('m', tk2, tk2 + 0.8, (50, 7))
fp = [(0, 'Bollhållaren väljer skytt', 'Två vinklar.'),
      (0.6, 'Flytta med passningen', 'Stå still när skottet går.'),
      (tc, 'Fånga – rulla till tränaren', 'Snabbt tillbaka i position.'),
      (t2 + 0.3, 'Nu andra skytten', 'Ny vinkel.')]
finish(d, 'svb69132', 'mv-fanga-forflyttning-tva-skyttar-of-svb69132', ['Målvaktsträning', 'Fånga efter förflyttning – två skyttar'], 'MV + 3 spelare + tränare · 40 × 20 m', fp, 'MÅLVAKT',
       [('box', *BX), ('line', [(30, 4), (30, 24)]), ('line', [(30, 24), (70, 24)]), ('line', [(70, 4), (70, 24)])], [lab(ts, ts + 0.8, (30, 12), 'FÅNGA'), lab(ts2, ts2 + 0.8, (70, 30), 'FÅNGA')])
ett_mal()

# ============ svb69128 MV fånga och starta inom två sekunder ============
d = Drill(); BX = (24, 4, 76, 70)
d.p('m', 'MV', MVC, (50, 7)); d.p('t', 'T', T_COL, (50, 66)); d.p('h', '', B, (36, 56)); d.p('s', '', B, (54, 34))
bb = d.newball(rec(d, 'h', 0))
d.mv('s', 0.3, 1.0, (52, 34)); t = d.pas(bb, 0.4, rec(d, 's', 1.1), 0.7); d.carry(bb, 's', t, t + 0.25)
d.mv('h', t - 0.4, t + 0.4, (42, 40)); t = d.pas(bb, t + 0.25, rec(d, 'h', t + 0.85), 0.6)                     # tillbakaspel
d.mv('m', t - 0.3, t + 0.2, (47, 7)); ts = d.pas(bb, t + 0.05, rec(d, 'm', t + 0.5), 0.45); tc = catch(d, bb, ts, 'm', 0.6)
tr = d.pas(bb, tc + 0.3, (68, 52), 1.1); hide(d, bb, tr + 0.3)
tillbaka(d, tr, tr + 1.2, [('m', (50, 7)), ('h', (36, 56)), ('s', (54, 34))])
fp = [(0, 'Tillbakaspel för avslut', 'Eller vänd upp och skjut.'),
      (t - 0.4, 'Rätt position före skottet', 'Fånga säkert.'),
      (ts + 0.1, 'Titta upp direkt', 'Två sekunder.'),
      (tr - 0.6, 'Rulla genom en konport', 'Lätt och rakt.')]
finish(d, 'svb69128', 'mv-fanga-starta-tva-sek-of-svb69128', ['Målvaktsträning', 'Fånga och starta inom två sekunder'], 'MV + 2 spelare + tränare · 40 × 20 m', fp, 'MÅLVAKT',
       [('box', *BX), ('cone', 28, 52), ('cone', 34, 52), ('cone', 66, 52), ('cone', 72, 52)],
       [lab(ts, ts + 1.0, (70, 16), '2'), lab(ts + 1.0, tr, (70, 16), '1')])
ett_mal()

# ============ svb67868 Vem är rädd för? – tagare hand i hand ============
d = Drill(); BX = (26, 22, 74, 78)
team(d, 'b', B, [(30, 30), (30, 42), (30, 54), (30, 66)], [''] * 4); team(d, 'r', R, [(52, 46), (52, 52)], ['T', 'T'])
for p, y, q in [('b0', 30, (70, 28)), ('b1', 42, (70, 40)), ('b3', 66, (70, 70))]:
    d.mv(p, 1.0, 2.2, (50, y + (-4 if y < 50 else 4))); d.mv(p, 2.2, 3.4, q)
d.mv('b2', 1.0, 2.0, (46, 56)); d.mv('r0', 1.4, 2.4, (46, 54)); d.mv('r1', 1.4, 2.4, (46, 60))
tt = 2.4; d.mv('b2', tt, tt + 0.6, (44, 58))
tillbaka(d, 3.8, 5.4, [('b0', (30, 30)), ('b1', (30, 42)), ('b3', (30, 66)), ('r0', (52, 46)), ('r1', (52, 52))]); d.mv('b2', 3.8, 5.4, (52, 40))
fp = [(0, '"Vem är rädd för …?"', '"Inte jag!"'),
      (1.0, 'Spring till andra sidan', 'Titta upp – var är tagarna?'),
      (tt - 0.3, 'Tagarna håller handen', 'De tar svansen tillsammans.'),
      (3.8, 'Tagen – blir tagare', 'Nästa omgång.')]
finish(d, 'svb67868', 'vem-ar-radd-for-hand-i-hand-of-svb67868', ['Vem är rädd för?', 'Tagare hand i hand'], 'Spelare med svans + 2 tagare · 15 × 12 m', fp, 'LEK',
       [('box', *BX)], [lab(tt, tt + 1.0, (40, 70), 'SVANS!')])

# ============ svb60757 Inläggsspel – inspel bakåt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(38, 76), (62, 76), (44, 56), (60, 52), (40, 30), (58, 34), (78, 40), (22, 60)], [''] * 8)
team(d, 'r', R, [(38, 22), (50, 18), (62, 22), (44, 42), (58, 44), (44, 70), (60, 68), (22, 40)], [''] * 8)
bb = d.newball(rec(d, 'b3', 0))
d.mv('b6', 0.3, 1.0, (80, 36)); t = d.pas(bb, 0.4, rec(d, 'b6', 1.1), 0.7); d.carry(bb, 'b6', t, t + 0.3); t += 0.3
d.mv('b3', 0.8, t + 0.9, (78, 24)); d.mv('b6', t + 0.1, t + 1.2, (66, 30))                                       # överlapp, ytterspelaren går in
tp = d.pas(bb, t + 0.05, rec(d, 'b3', t + 0.85), 0.8); d.mv('b3', tp, tp + 1.0, (80, 8)); d.carry(bb, 'b3', tp, tp + 1.0); t = tp + 1.0
d.mv('b5', t - 1.4, t + 0.6, (54, 16)); d.mv('b4', t - 1.2, t + 0.4, (42, 10)); d.mv('r2', t - 1.0, t + 0.3, (60, 10)); d.mv('r1', t - 1.0, t + 0.3, (48, 8))
tc = d.pas(bb, t + 0.05, rec(d, 'b5', t + 0.7), 0.65)
d.mv('m2', tc - 0.3, tc + 0.2, (54, 6)); tg = shoot(d, bb, tc + 0.05, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Ut i ytterzonen', 'Ingen press där.'),
      (tp - 0.6, 'Överlapp i fart', 'Ytterspelaren går in i spelytan.'),
      (tc - 0.6, 'Ända ner – inspel bakåt', 'Skytten kommer sent.'),
      (tg - 0.2, 'Mål på inspel bakåt: 2 poäng', 'Alla över mittlinjen.')]
finish(d, 'svb60757', 'inlaggsspel-inspel-bakat-dubbelt-of-svb60757', ['Inläggsspel', 'Mål på inspel bakåt ger dubbelt'], 'Lag mot lag + 2 MV · planhalva · ytterzoner', fp, 'INLÄGG',
       plan() + [('line', [(30, 4), (30, 96)]), ('line', [(70, 4), (70, 96)])], [lab(tg, tg + 1.2, (24, 12), '+2 POÄNG')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
