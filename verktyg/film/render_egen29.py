# Övningsfabrikens egna versioner, omgång 29. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb260 Skjuta efter snettpassning förbi passiv försvarare ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
d.p('A', 'A', B, (30, 86)); d.p('Bb', 'B', B, (70, 14)); d.p('f1', '', R, (40, 52)); d.p('f2', '', R, (60, 48))
team(d, 'qa', B, [(24, 92), (18, 96)], [''] * 2); team(d, 'qb', B, [(76, 8), (82, 4)], [''] * 2)
ba = d.newball(rec(d, 'A', 0)); bbb = d.newball(rec(d, 'Bb', 0))
d.mv('A', 0.3, 1.5, (38, 60)); d.carry(ba, 'A', 0.3, 1.5); d.mv('f1', 1.0, 1.5, (40, 56))
t = d.pas(ba, 1.55, (50, 44), 0.5); d.mv('A', 1.5, t + 0.1, (49, 45)); d.carry(ba, 'A', t + 0.1, t + 0.4); ta = t
d.mv('m2', ta, ta + 0.4, (46, 7)); tg1 = shoot(d, ba, ta + 0.35, (56, -1)); hide(d, ba, tg1 + 0.3)
d.mv('A', tg1, tg1 + 1.6, (62, 34))
t0 = tg1 - 0.4; d.mv('Bb', t0, t0 + 1.2, (62, 40)); d.carry(bbb, 'Bb', t0, t0 + 1.2); d.mv('f2', t0 + 0.7, t0 + 1.2, (60, 44))
t = d.pas(bbb, t0 + 1.25, (50, 56), 0.5); d.mv('Bb', t0 + 1.2, t + 0.1, (51, 55)); d.carry(bbb, 'Bb', t + 0.1, t + 0.4); tb = t
d.mv('m1', tb, tb + 0.4, (54, 93)); tg2 = shoot(d, bbb, tb + 0.35, (44, 101)); hide(d, bbb, tg2 + 0.3)
fp = [(0, 'A utmanar försvararen', 'Passiv försvarare.'),
      (ta - 0.5, 'Spela bollen snett förbi', 'Avsluta tidigt.'),
      (tg1, 'Sist i motsatta ledet', 'Nu startar B.'),
      (tg2 - 0.4, 'Samma åt andra hållet', 'Byt försvarare och målvakt.')]
finish(d, 'svb260', 'skjuta-snett-forbi-forsvarare-of-svb260', ['Skjuta efter snettpassning', 'Förbi passiv försvarare'], '2 MV · två led · 20 m', fp, 'AVSLUT',
       [('box', *BXF)], [lab(ta - 0.4, ta + 0.6, (24, 46), 'SNETT'), lab(tg1, tg1 + 1.0, (72, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb259 Snabbt avslut 3 mot 2 – sex sekunder ============
d = Drill()
d.p('m', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 76), (50, 80), (70, 76)], [''] * 3); team(d, 'r', R, [(42, 50), (60, 46)], [''] * 2)
bb = d.newball(rec(d, 'b1', 0)); T0 = 0.5
d.mv('b1', T0, T0 + 1.0, (50, 62)); d.carry(bb, 'b1', T0, T0 + 1.0); d.mv('r0', T0 + 0.4, T0 + 1.2, (48, 56))
d.mv('b0', T0, T0 + 1.6, (30, 44)); d.mv('b2', T0, T0 + 1.6, (70, 46))
t = d.pas(bb, T0 + 1.05, rec(d, 'b0', T0 + 1.8), 0.75); d.mv('r1', t - 0.6, t + 0.4, (44, 36))
d.mv('b2', t - 0.4, t + 0.6, (60, 24)); t = d.pas(bb, t + 0.3, rec(d, 'b2', t + 1.1), 0.8)
d.mv('m', t, t + 0.4, (55, 7)); tg = shoot(d, bb, t + 0.05, (45, -1)); hide(d, bb, tg + 0.3)
fp = [(0, '3 mot 2 – avsluta inom sex sekunder', 'Tränaren räknar ner.'),
      (T0 + 1.0, 'Fart framåt direkt', 'Hitta den fria spelaren.'),
      (tg - 1.0, 'Avsluta när du ser målet', 'Inte för många touch.'),
      (tg + 0.2, 'Bollvinst: mål i konmålen', 'Byt uppgifter.')]
finish(d, 'svb259', 'snabbt-avslut-3mot2-sex-sek-of-svb259', ['Snabbt avslut 3 mot 2', 'Sex sekunder'], 'MV · 3 mot 2 · 20 × 20 m · två konmål', fp, 'AVSLUT',
       [('box', *BXF), ('cone', 24, 96), ('cone', 34, 96), ('cone', 66, 96), ('cone', 76, 96)], countdown(T0, 6, (88, 50)) + [lab(tg, tg + 1.0, (72, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb258 Lek: rätt antal kroppsdelar – med boll ============
d = Drill(); BX = (20, 20, 80, 80)
team(d, 'p', B, [(30, 30), (66, 28), (48, 46), (30, 66), (70, 64), (52, 74)], [''] * 6)
bl = [d.newball(rec(d, 'p%d' % k, 0)) for k in range(6)]
PTS = [[(44, 36), (60, 50)], [(72, 44), (56, 34)], [(36, 52), (40, 70)], [(46, 62), (62, 72)], [(62, 46), (40, 36)], [(70, 74), (30, 46)]]
TS = 3.6
for k in range(6):
    t = 0.4
    for q in PTS[k]: d.mv('p%d' % k, t, t + 1.5, q); d.carry(bl[k], 'p%d' % k, t, t + 1.5); t += 1.6
    d.carry(bl[k], 'p%d' % k, TS, TS + 1.6)
fp = [(0, 'Alla driver runt', 'Bollen nära foten.'),
      (1.6, 'Lyssna efter siffran', 'Titta upp.'),
      (TS - 0.2, '\"Tre!\" – stanna med sulan på', 'Sulan räknas som en kroppsdel.'),
      (TS + 1.0, 'Tre kroppsdelar i marken', 'Hitta på egna lösningar.')]
finish(d, 'svb258', 'lek-kroppsdelar-med-boll-of-svb258', ['Lek: rätt antal kroppsdelar', 'Med boll'], 'Alla barn med boll', fp, 'LEK',
       [('cone', 20, 20), ('cone', 80, 20), ('cone', 20, 80), ('cone', 80, 80)], [lab(TS - 0.1, TS + 1.6, (50, 12), 'TRE!')])

# ============ svb257 Lek: rävarna i hönsgården ============
d = Drill(); BX = (20, 16, 80, 84)
team(d, 'f', B, [(30, 28), (66, 26), (48, 44), (30, 62), (70, 60), (52, 76)], [''] * 6); team(d, 'g', R, [(50, 60), (40, 34)], [''] * 2)
bl = [d.newball(rec(d, 'f%d' % k, 0)) for k in range(6)]
MVS = [(40, 22), (74, 36), (58, 52), (26, 50), (64, 70), (42, 74)]
for k in range(6):
    if k != 4: d.mv('f%d' % k, 0.4, 2.4, MVS[k]); d.carry(bl[k], 'f%d' % k, 0.4, 2.4)
d.mv('f4', 0.4, 1.6, (66, 66)); d.carry(bl[4], 'f4', 0.4, 1.6); d.mv('g0', 0.4, 1.7, (64, 64))
t = d.pas(bl[4], 1.75, (94, 70), 0.9); tk = t                                                            # bortsparkad
d.mv('f4', 1.8, tk + 0.3, (93, 68)); d.carry(bl[4], 'f4', tk + 0.3, tk + 1.6); tt = tk + 0.3
d.mv('f4', tk + 1.6, tk + 2.6, (72, 62)); d.carry(bl[4], 'f4', tk + 1.6, tk + 2.6)
for k in range(6):
    if k != 4: d.carry(bl[k], 'f%d' % k, 2.4, tk + 2.6)
d.mv('g1', 0.6, 2.4, (42, 30)); d.mv('g0', tk, tk + 1.4, (52, 52))
fp = [(0, 'Rävarna driver i hönsgården', 'Bönderna jagar.'),
      (1.2, 'Skydda bollen med kroppen', 'Vänd bort från bonden.'),
      (tk - 0.3, 'Bortsparkad: hämta bollen', 'Tio tåtouchar utanför.'),
      (tk + 1.6, 'Sedan in igen', 'Byt bönder efter två minuter.')]
finish(d, 'svb257', 'lek-ravar-honsgard-tatouch-of-svb257', ['Lek: rävarna i hönsgården', 'Tåtouch för att komma tillbaka'], '8 rävar · 2 bönder · 25 × 20 m', fp, 'LEK',
       [('box', *BX)], [lab(tt, tt + 1.3, (88, 54), '10 TÅTOUCH')])

# ============ svb256 Smålagsspel 3 mot 3 – vänd och byt anfallsmål ============
d = Drill()
team(d, 'b', B, [(34, 66), (60, 60), (40, 40)], [''] * 3); team(d, 'r', R, [(40, 52), (58, 44), (30, 26)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.3, 1.1, (34, 32)); t = d.pas(bb, 0.4, rec(d, 'b2', 1.2), 0.8)
d.mv('b2', t + 0.05, t + 0.6, (32, 24)); d.carry(bb, 'b2', t + 0.05, t + 0.6); d.mv('r2', t - 0.3, t + 0.6, (32, 16)); tv = t + 0.6   # stängt
d.mv('b2', tv, tv + 0.5, (36, 28)); d.carry(bb, 'b2', tv, tv + 0.5)
d.mv('b1', t, tv + 0.8, (64, 30)); t = d.pas(bb, tv + 0.55, rec(d, 'b1', tv + 1.3), 0.75)
d.mv('b1', t + 0.05, t + 0.7, (68, 20)); d.carry(bb, 'b1', t + 0.05, t + 0.7); tg = d.pas(bb, t + 0.75, (70, 1), 0.5); hide(d, bb, tg + 0.3)
d.mv('r1', tv, tg, (62, 30))
fp = [(0, '3 mot 3 – två mål var', 'Fyra små mål.'),
      (tv - 0.6, 'Stängt? Vänd', 'Titta upp först.'),
      (tv + 0.5, 'Byt anfallsmål', 'Fart ut ur vändningen.'),
      (tg - 0.2, 'Mål efter byte: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb256', 'smalag-3mot3-vand-byt-mal-of-svb256', ['Smålagsspel 3 mot 3', 'Vänd och byt anfallsmål'], '3 mot 3 · fyra små mål · 25 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)], [lab(tv - 0.2, tv + 0.8, (18, 22), 'VÄND'), lab(tg, tg + 1.2, (80, 12), '+2 POÄNG')])
C[-1]['goals'] = [(30, 0), (70, 0), (30, 100), (70, 100)]; C[-1]['keep_goals'] = True

# ============ svb252 Vända vid mittkonen – passa sista biten ============
d = Drill()
CORN = [(24, 24), (76, 24), (76, 76), (24, 76)]; MID = [(42, 42), (58, 42), (58, 58), (42, 58)]
for k, (x, y) in enumerate(CORN):
    sx = 1 if x < 50 else -1; sy = 1 if y < 50 else -1
    d.p('a%d' % k, 'A', B, (x, y)); d.p('b%d' % k, 'B', B, (x - sx * 6, y - sy * 2))
bl = [d.newball(rec(d, 'a%d' % k, 0)) for k in range(4)]
for k, (x, y) in enumerate(CORN):
    t = 0.4 + 0.2 * k; mx, my = MID[k]
    d.mv('a%d' % k, t, t + 1.3, (mx + (x - mx) * 0.15, my + (y - my) * 0.15)); d.carry(bl[k], 'a%d' % k, t, t + 1.3); t += 1.3; tv = t
    hx, hy = (x + mx) / 2, (y + my) / 2
    d.mv('a%d' % k, t, t + 0.8, (hx, hy)); d.carry(bl[k], 'a%d' % k, t, t + 0.8); t += 0.8
    t2 = d.pas(bl[k], t + 0.05, rec(d, 'b%d' % k, t + 0.6), 0.55)
    d.mv('a%d' % k, t2 - 0.2, t2 + 0.8, (x + (x - mx) * 0.1, y + (y - my) * 0.1 + 4))
    d.mv('b%d' % k, t2 + 0.05, t2 + 1.2, ((x + mx) / 2 + 2, (y + my) / 2)); d.carry(bl[k], 'b%d' % k, t2 + 0.05, t2 + 1.2)
    if k == 0: TV = tv; TP = t2
fp = [(0, 'Fyra par i hörnen', 'Driv till konen.'),
      (TV - 0.4, 'Bromsa – vänd 180 grader', 'Höger och vänster.'),
      (TV + 0.6, 'Halvvägs – passa sista biten', 'På kamratens fot.'),
      (TP, 'Kamraten startar direkt', 'Fart ut.')]
finish(d, 'svb252', 'vanda-mittkon-passa-sista-of-svb252', ['Vända vid mittkonen', 'Passa sista biten'], 'Fyra par · 15 × 15 m', fp, 'PASSNING',
       [('cone', x, y) for x, y in MID] + [('cone', x, y) for x, y in CORN], [lab(TV - 0.2, TV + 0.7, (50, 30), 'VÄND')])

# ============ svb251 Smålagsspel 3 mot 3 – driv in i ett nytt mål ============
d = Drill(); BX = (20, 20, 80, 80)
team(d, 'b', B, [(40, 64), (62, 56), (34, 40)], [''] * 3); team(d, 'r', R, [(48, 54), (56, 40), (44, 30)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (30, 44)); t = d.pas(bb, 0.4, rec(d, 'b2', 1.2), 0.8)
d.mv('b2', t + 0.05, t + 1.0, (16, 50)); d.carry(bb, 'b2', t + 0.05, t + 1.0); tg = t + 0.9; d.mv('r2', t, t + 1.0, (30, 38))
d.mv('b2', tg + 0.2, tg + 1.2, (26, 54)); d.carry(bb, 'b2', tg + 0.2, tg + 1.2)
d.mv('b1', tg, tg + 1.2, (60, 70)); t = d.pas(bb, tg + 1.25, rec(d, 'b1', tg + 2.0), 0.75); tn = t
d.mv('b1', t + 0.05, t + 1.0, (50, 84)); d.carry(bb, 'b1', t + 0.05, t + 1.0); tg2 = t + 0.9; d.mv('r0', tg, tg2, (54, 70))
fp = [(0, '3 mot 3 – fyra konmål', 'Driv in bollen.'),
      (tg - 0.3, 'Mål i vänstra målet', 'Behåll bollen.'),
      (tn - 0.6, 'Nästa mål: ett annat mål', 'Samma mål räknas inte.'),
      (tg2 - 0.2, 'Mål i nytt mål', 'Titta upp – vilket är öppet?')]
CG = [(50 - 5, 20), (50 + 5, 20), (50 - 5, 80), (50 + 5, 80), (20, 45), (20, 55), (80, 45), (80, 55)]
finish(d, 'svb251', 'smalag-3mot3-driv-nytt-mal-of-svb251', ['Smålagsspel 3 mot 3', 'Driv in i ett nytt mål'], '3 mot 3 · fyra konmål · 20 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BX)] + [('cone', x, y) for x, y in CG], [lab(tg, tg + 1.0, (12, 40), 'MÅL'), lab(tg2, tg2 + 1.0, (66, 90), 'NYTT MÅL')])

if __name__ == "__main__": render(C, sys.argv)
