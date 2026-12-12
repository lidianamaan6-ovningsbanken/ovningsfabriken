# Övningsfabrikens egna versioner, omgång 24. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb349 Lek: stafett över–under med bollhämtning ============
d = Drill()
YS = [48, 56, 64, 72, 80]
team(d, 'p', B, [(50, y) for y in YS], [''] * 5)
d.p('t', 'T', T_COL, (64, 30))
b = d.newball(rec(d, 't', 0))
t = 0.5; ts = t
for x, y in [(43, 76), (57, 68), (43, 60), (57, 52), (50, 40)]:
    d.mv('p4', t, t + 0.6, (x, y)); t += 0.6
t = d.pas(b, t - 0.1, rec(d, 'p4', t + 0.5), 0.6); tb = t
for x, y in [(44, 28), (50, 22), (56, 28)]:
    d.mv('p4', t, t + 0.5, (x, y)); d.carry(b, 'p4', t, t + 0.5); t += 0.5
d.mv('t', t - 0.4, t + 0.2, (64, 32)); t = d.pas(b, t, rec(d, 't', t + 0.5), 0.5); tp = t
d.mv('p4', tp, tp + 1.0, (50, 40)); t = catch(d, b, tp, 't', 1.2)
fp = [(0, 'Lag om fem – bredbent och bock', 'Sista barnet startar.'),
      (ts + 0.3, 'Under – över – under – över', 'Smidig under, spänst över.'),
      (tb - 0.4, 'Bollen från tränaren', 'Driv runt konen.'),
      (tp - 0.2, 'Passa tillbaka – först i ledet', 'Då startar nästa.')]
finish(d, 'svb349', 'lek-stafett-over-under-boll-of-svb349', ['Lek: stafett över–under', 'Med bollhämtning'], 'Lag om fem · en kon · en boll', fp, 'LEK',
       [('cone', 50, 28)], [lab(ts + 0.1, ts + 0.8, (30, 76), 'UNDER'), lab(ts + 0.7, ts + 1.4, (70, 68), 'ÖVER')])

# ============ svb339 Väggspel 1 mot 1 med vägg – målvakter ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
d.p('a', 'A', B, (40, 66)); d.p('w', 'V', B, (68, 50)); d.p('f', 'B', R, (50, 40))
team(d, 'qa', B, [(8, 56), (8, 64)], [''] * 2); team(d, 'qb', R, [(92, 44), (92, 52)], [''] * 2)
b = d.newball(rec(d, 'a', 0))
d.mv('a', 0.3, 1.3, (42, 52)); d.carry(b, 'a', 0.3, 1.3); d.mv('f', 0.6, 1.3, (46, 44))
d.mv('w', 0.9, 1.6, (68, 42)); t = d.pas(b, 1.35, rec(d, 'w', 2.0), 0.6); tw = t
d.mv('a', t - 0.5, t + 0.9, (50, 26)); t = d.pas(b, t + 0.05, rec(d, 'a', t + 0.85), 0.75)
d.mv('f', t - 0.8, t + 0.2, (44, 34)); d.mv('m2', t, t + 0.4, (46, 8)); tg = shoot(d, b, t + 0.02, (56, -1)); hide(d, b, tg + 0.3)
d.mv('a', tg + 0.1, tg + 1.0, (60, 30))
fp = [(0, 'A utmanar – väggen hjälper', 'Målvakt i båda målen.'),
      (tw - 0.5, 'Passa vid rätt tillfälle', 'Väggen halvt rättvänd.'),
      (tg - 0.4, 'Mål efter väggspel: 2 poäng', 'Utan väggspel: 1 poäng.'),
      (tg + 0.3, 'Nu anfaller lag B', 'A blir försvarare, väggen sist i led.')]
finish(d, 'svb339', 'vaggspel-1mot1-vagg-mv-of-svb339', ['Väggspel 1 mot 1 med vägg', 'Målvakt i båda målen'], '2 lag om 4 · 2 MV · 30 m', fp, 'AVSLUT',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tw, tw + 0.9, (82, 34), 'VÄGG'), lab(tg, tg + 1.2, (72, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb337 Väggspel genom två zoner ============
d = Drill()
d.p('a', 'A', B, (50, 92)); d.p('a2', '', B, (38, 94)); d.p('w0', 'V', B, (82, 72)); d.p('w1', 'V', B, (18, 34))
d.p('f0', '', R, (50, 70)); d.p('f1', '', R, (50, 32))
b = d.newball(rec(d, 'a', 0)); b2 = d.newball(rec(d, 'a2', 0))
d.mv('a', 0.3, 1.2, (50, 80)); d.carry(b, 'a', 0.3, 1.2); d.mv('f0', 0.5, 1.2, (50, 74))
d.mv('w0', 0.8, 1.5, (80, 68)); t = d.pas(b, 1.25, rec(d, 'w0', 1.9), 0.6); t1 = t
d.mv('a', t - 0.5, t + 0.8, (58, 58)); t = d.pas(b, t + 0.05, rec(d, 'a', t + 0.8), 0.7); d.mv('f0', t - 0.8, t, (54, 70))
d.mv('a', t + 0.05, t + 0.9, (50, 44)); d.carry(b, 'a', t + 0.05, t + 0.9); t += 0.9; d.mv('f1', t - 0.7, t, (50, 38))
d.mv('w1', t - 0.4, t + 0.3, (20, 30)); t = d.pas(b, t + 0.05, rec(d, 'w1', t + 0.7), 0.6); t2 = t
d.mv('a', t - 0.5, t + 0.8, (42, 22)); t = d.pas(b, t + 0.05, rec(d, 'a', t + 0.8), 0.7); d.mv('f1', t - 0.8, t, (46, 32))
d.mv('a', t + 0.05, t + 1.1, (48, 8)); d.carry(b, 'a', t + 0.05, t + 1.1); te = t + 1.1
d.mv('a2', te - 0.6, te + 2.0, (46, 82)); d.carry(b2, 'a2', te - 0.6, te + 2.0); d.mv('a', te + 0.2, te + 2.0, (82, 40))
fp = [(0, 'En försvarare i varje zon', 'Väggspelare vid sidan.'),
      (t1 - 0.5, 'Zon 1: utmana – vägg', 'Inte för tidigt, inte för sent.'),
      (t2 - 0.5, 'Zon 2: ny vägg', 'Fart efter väggen.'),
      (te - 0.3, 'Över slutlinjen: 1 poäng', 'Nästa startar.')]
finish(d, 'svb337', 'vaggspel-tva-zoner-of-svb337', ['Väggspel genom två zoner', 'En försvarare per zon'], '4 anfallare · 2 försvarare · 30 × 20 m', fp, 'AVSLUT',
       [('box', 26, 10, 74, 90), ('line', [(26, 50), (74, 50)])], counter([te], (88, 12), ''))

# ============ svb336 Smålagsspel 2 mot 2 + joker ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('j', 'J', JK, (76, 44))
team(d, 'b', B, [(36, 66), (64, 62)], [''] * 2); team(d, 'r', R, [(42, 50), (58, 44)], [''] * 2)
b = d.newball(rec(d, 'b0', 0))
d.mv('b0', 0.3, 1.2, (36, 54)); d.carry(b, 'b0', 0.3, 1.2); d.mv('r0', 0.5, 1.2, (40, 48))
d.mv('j', 0.8, 1.5, (76, 38)); t = d.pas(b, 1.25, rec(d, 'j', 1.95), 0.7); tw = t
d.mv('b0', t - 0.5, t + 0.9, (46, 28)); d.mv('b1', t - 0.4, t + 0.8, (64, 40)); t = d.pas(b, t + 0.05, rec(d, 'b0', t + 0.85), 0.75)
d.mv('r1', t - 0.8, t + 0.2, (52, 32)); d.mv('m2', t, t + 0.4, (46, 8)); tg = shoot(d, b, t + 0.02, (55, -1)); hide(d, b, tg + 0.3)
d.mv('b0', tg + 0.1, tg + 1.0, (40, 30))
fp = [(0, '2 mot 2 + joker med målvakter', 'Jokern spelar med bollhållarna.'),
      (tw - 0.5, 'Väggspel med jokern', 'Utmana först – sedan passa.'),
      (tg - 0.4, 'Mål efter jokervägg: 2 poäng', 'Vägg med lagkamrat: 1 poäng.'),
      (tg + 0.3, 'Inget väggspel – inget mål', 'Byt joker och målvakt.')]
finish(d, 'svb336', 'smalag-2mot2-joker-vagg-of-svb336', ['Smålagsspel 2 mot 2 + joker', 'Väggspel med jokern'], '2 MV · 2 mot 2 + J · 25 × 20 m', fp, 'SMÅLAGSSPEL',
       [('box', *BXF)], [lab(tw, tw + 0.9, (88, 30), 'JOKER'), lab(tg, tg + 1.2, (72, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb335 Väggspel förbi passiv försvarare – konport ============
d = Drill(); LANES = [(34, -1), (66, 1)]
for k, (x, s) in enumerate(LANES):
    d.p('a%d' % k, 'A' if k == 0 else 'B', B, (x, 90)); d.p('f%d' % k, '', R, (x, 62))
    d.p('w%d' % k, 'C' if k == 0 else 'D', B, (x + s * 14, 52)); d.p('e%d' % k, 'E' if k == 0 else 'F', B, (x, 10))
bl = [d.newball(rec(d, 'a%d' % k, 0)) for k in range(2)]
for k, (x, s) in enumerate(LANES):
    a, w, f, e, b = 'a%d' % k, 'w%d' % k, 'f%d' % k, 'e%d' % k, bl[k]
    d.mv(a, 0.3, 1.2, (x, 72)); d.carry(b, a, 0.3, 1.2); d.mv(f, 0.6, 1.2, (x, 66))
    t = d.pas(b, 1.25, rec(d, w, 1.85), 0.6); tw = t
    d.mv(a, t - 0.5, t + 0.8, (x - s * 6, 52)); t = d.pas(b, t + 0.05, rec(d, a, t + 0.8), 0.7)
    d.mv(a, t + 0.05, t + 1.0, (x, 32)); d.carry(b, a, t + 0.05, t + 1.0); tgp = t + 0.7; t += 1.0
    d.mv(e, t - 0.4, t + 0.3, (x, 14)); t = d.pas(b, t + 0.05, rec(d, e, t + 0.8), 0.75); te = t
    t = catch(d, b, te, e, 0.5); d.mv(e, t, t + 0.8, (x, 18)); d.carry(b, e, t, t + 0.8)
fp = [(0, 'Driv mot försvararen', 'Två banor samtidigt.'),
      (tw - 0.5, 'Väggen spelar direkt framför', 'Ett tillslag.'),
      (tgp - 0.5, 'Genom konporten med fart', 'Sedan passning till E.'),
      (te, 'E vänder – samma åt andra hållet', 'Byt uppgifter efter en stund.')]
finish(d, 'svb335', 'vaggspel-passiv-forsvarare-konport-of-svb335', ['Väggspel förbi försvararen', 'Genom konporten'], '8 barn · två banor · 30 × 20 m', fp, 'PASSNING',
       [('cone', 29, 36), ('cone', 39, 36), ('cone', 61, 36), ('cone', 71, 36)], [lab(tw, tw + 0.9, (50, 52), 'VÄGG'), lab(tgp - 0.2, tgp + 0.7, (50, 36), 'PORTEN')])

# ============ svb333 Smålagsspel 4 mot 4 + joker – tre mål ============
d = Drill()
team(d, 'b', B, [(40, 72), (64, 74), (34, 50), (60, 48)], [''] * 4); team(d, 'r', R, [(48, 62), (66, 58), (44, 40), (56, 30)], [''] * 4)
d.p('j', 'J', JK, (70, 64))
b = d.newball(rec(d, 'b0', 0))
d.mv('j', 0.2, 0.9, (72, 58)); t = d.pas(b, 0.4, rec(d, 'j', 1.1), 0.7); d.mv('r1', t - 0.6, t + 0.2, (68, 52))
d.mv('b2', t - 0.4, t + 0.6, (32, 40)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 1.0), 0.8); tw = t; d.mv('r2', t - 0.6, t + 0.3, (40, 38))
d.mv('b3', t - 0.4, t + 0.6, (52, 26)); t = d.pas(b, t + 0.15, rec(d, 'b3', t + 0.9), 0.75); d.mv('r3', t - 0.6, t + 0.2, (60, 24))
d.mv('b3', t + 0.05, t + 1.0, (50, 5)); d.carry(b, 'b3', t + 0.05, t + 1.0); tg = t + 0.9
d.mv('b2', tw + 0.2, tw + 1.4, (40, 28))
fp = [(0, '4 mot 4 + joker', 'Tre mål att anfalla.'),
      (tw - 0.6, 'Speldjup framåt', 'Bollhållaren rättvänd – spring.'),
      (tg - 0.6, 'Genom kortsidans mål', 'Två poäng.'),
      (tg + 0.1, 'Långsidornas mål: 1 poäng', 'Stängt? Byt anfallsmål.')]
CG = [(44, 8), (56, 8), (22, 22), (22, 32), (78, 22), (78, 32), (44, 92), (56, 92), (22, 68), (22, 78), (78, 68), (78, 78)]
finish(d, 'svb333', 'smalag-4mot4-joker-tre-mal-of-svb333', ['Smålagsspel 4 mot 4 + joker', 'Tre mål att anfalla'], '4 mot 4 + J · 40 × 30 m · sex konmål', fp, 'SMÅLAGSSPEL',
       [('box', 22, 8, 78, 92), ('line', [(22, 50), (78, 50)])] + [('cone', x, y) for x, y in CG], [lab(tg, tg + 1.2, (70, 14), '+2 POÄNG')])

# ============ svb332 Lek: grodhoppsstafett ============
d = Drill(); LX = [34, 66]
for k, x in enumerate(LX):
    team(d, 'p%d' % k, B if k == 0 else R, [(x, 80), (x, 87), (x, 94)], [''] * 3)
    d.p('t%d' % k, 'T', T_COL, (x + 10, 46))
bl = [d.newball(rec(d, 't%d' % k, 0)) for k in range(2)]
for k, x in enumerate(LX):
    r, tc, b = 'p%d0' % k, 't%d' % k, bl[k]
    t = 0.4 + 0.15 * k; y = 80; ts = t
    while y > 52:
        y -= 5; d.mv(r, t, t + 0.4, (x, y)); t += 0.58
    t = d.pas(b, t - 0.1, rec(d, r, t + 0.5), 0.6); tb = t
    d.mv(r, t + 0.05, t + 1.4, (x - 6, 78)); d.carry(b, r, t + 0.05, t + 1.4); t += 1.4
    t = d.pas(b, t + 0.05, rec(d, 'p%d1' % k, t + 0.5), 0.45); tp = t
    t = catch(d, b, tp, 'p%d1' % k, 0.6)
fp = [(0, 'Grodhopp fram till konen', 'Händerna först – sedan fötterna.'),
      (ts + 1.2, 'Korta, snabba hopp', 'Som en groda.'),
      (tb - 0.4, 'Bollen från tränaren', 'Driv tillbaka.'),
      (tp - 0.3, 'Passa till nästa', 'Laget klart när alla hoppat.')]
finish(d, 'svb332', 'lek-grodhoppsstafett-of-svb332', ['Lek: grodhoppsstafett', 'Hoppa – driv – passa'], 'Lag om tre · en kon och en boll per lag', fp, 'LEK',
       [('cone', 34, 50), ('cone', 66, 50)], [lab(0.5, 2.0, (50, 64), 'GRODHOPP')])

if __name__ == "__main__": render(C, sys.argv)
