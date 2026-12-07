# Handgjorda SvFF-filmer, omgång 4 – följer SvFF:s bild och anvisningar.
from hand_bas import *
GUL = YEL; FMV = WHITE   # futsal: gult och blått lag, målvakter i vitt

# ============ svb96692 Ö1 – Förberedelseträning – Inlägg ============
# Mv1 spelar/kastar ut till kantspelaren som slår inlägg mot Mv2, som fångar eller boxar. Mv2 kastar ut till kantspelaren
# som slår inlägg mot Mv1. Byt efter åtta inlägg. Progression: dockor/käppar vid målen som motspelare.
d = Drill(); d.p('m2', 'MV2', MVC, (50, 5)); d.p('m1', 'MV1', MVC, (50, 95)); d.p('k', 'X', B, (86, 56))
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'k', 1.4), 1.0); t = drive(d, b, 'k', t + 0.1, (88, 24), 14)
tc = d.pas(b, t + 0.1, (50, 12), 0.9); d.mv('m2', t, tc, (51, 11)); tc = catch(d, b, tc, 'm2', 0.6)                 # fångar högt
d.mv('k', tc - 1.0, tc, (86, 44)); t = d.pas(b, tc + 0.1, rec(d, 'k', tc + 1.2), 1.0); t = drive(d, b, 'k', t + 0.1, (88, 76), 14)
tc2 = d.pas(b, t + 0.1, rec(d, 'm1', t + 0.9), 0.9); d.mv('m1', t, tc2, (50, 89)); tc2 = d.pas(b, tc2, (74, 70), 0.6)   # boxar bort
hide(d, b, tc2 + 0.2)
b2 = d.newball((200, 200)); show(d, b2, tc2 + 0.4, rec(d, 'm1', tc2 + 0.4)); d.mv('m1', tc2, tc2 + 0.4, (50, 95))
d.mv('k', tc2 - 0.6, tc2 + 0.8, (86, 56)); t = d.pas(b2, tc2 + 0.8, rec(d, 'k', tc2 + 1.8), 1.0); t = drive(d, b2, 'k', t + 0.1, (88, 26), 14)
tc3 = d.pas(b2, t + 0.1, (48, 10), 0.9); d.mv('m2', t, tc3, (49, 9)); tc3 = catch(d, b2, tc3, 'm2', 0.6)
fp = [(0, 'Mv1 kastar ut till kantspelaren', 'Som slår ett inlägg mot Mv2.'),
      (tc - 1.0, 'Fånga så tidigt och högt som möjligt', 'Upphopp på ett ben eller jämfota.'),
      (tc + 0.2, 'Mv2 kastar ut – inlägg mot Mv1', 'Boxa bollen: träffa den snett underifrån.'),
      (tc2 + 0.4, 'Byt uppgift efter åtta inlägg', 'Progression: två dockor eller käppar vid varje mål.')]
finish(d, 'svb96692', 'o1-forberedelsetraning-inlagg-v2-svb96692', ['Förberedelseträning', 'Inlägg – målvakter'], 'Tre målvakter · Yta 18 × 50 m · Två mål · Bollar', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [], [lab(tc - 0.6, tc + 0.6, (66, 6), 'FÅNGAD'), lab(tc2 - 0.4, tc2 + 0.8, (66, 90), 'BOXAD')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96693 Ö2 – Färdighetsövning 1 – Inlägg ============
# Bollhållaren spelar till kantspelaren. Målvakten korrigerar positionen; tränaren är försvarare vid främre stolpen.
# Kantspelaren slår tidigt eller sent inlägg, medspelaren avslutar, målvakten förhindrar/räddar.
d = Drill(); d.p('mv', 'MV', MVC, (50, 5)); d.p('t', 'T', T_COL, (62, 10)); d.p('a', 'X', B, (36, 30)); d.p('k', 'X', B, (86, 30))
d.p('m2', 'MV2', MVC, (86, 4)); d.p('m3', 'MV3', MVC, (92, 10))
b = d.newball(rec(d, 'a', 0)); t = d.pas(b, 0.4, rec(d, 'k', 1.4), 1.0); d.mv('mv', t - 0.6, t + 0.2, (55, 5))   # målvakten korrigerar
t = drive(d, b, 'k', t + 0.1, (88, 12), 12); d.mv('a', t - 1.2, t + 0.4, (46, 14))
tc = d.pas(b, t + 0.1, (50, 11), 0.8); d.mv('mv', t, tc, (50, 10)); tc = catch(d, b, tc, 'mv', 0.6); hide(d, b, tc + 0.2)   # sent inlägg – fångas
d.mv('a', tc, tc + 1.2, (36, 30)); d.mv('k', tc, tc + 1.2, (86, 30)); d.mv('mv', tc, tc + 0.8, (50, 5))
b2 = d.newball((200, 200)); show(d, b2, tc + 1.2, rec(d, 'a', tc + 1.2)); t = d.pas(b2, tc + 1.4, rec(d, 'k', tc + 2.4), 1.0)
d.mv('a', t - 0.4, t + 0.8, (44, 16)); tc2 = d.pas(b2, t + 0.3, rec(d, 'a', t + 1.0), 0.7)                            # tidigt inlägg – avslut
tg = d.pas(b2, tc2 + 0.05, rec(d, 'mv', tc2 + 0.4), 0.35); d.mv('mv', tc2 - 0.4, tg, (46, 7)); tg = d.pas(b2, tg, (30, 2), 0.5); hide(d, b2, tg + 0.2)
fp = [(0, 'Bollhållaren spelar till kantspelaren', 'Målvakten korrigerar positionen – tränaren är försvarare vid främre stolpen.'),
      (1.6, 'Sent inlägg – fånga tidigt och högt', 'Centralt i målet, halvt vänd mot bollen.'),
      (tc + 0.4, 'Tidigt inlägg – medspelaren avslutar', 'Kom före motspelaren till bollen.'),
      (tg - 0.6, 'Förhindra eller rädda avslutet', 'Byt efter två inlägg. Träna från båda sidor.')]
finish(d, 'svb96693', 'o2-fardighetsovning-1-inlagg-v2-svb96693', ['Färdighetsövning 1', 'Inlägg'], 'Tre målvakter och tränare · Yta 15 × 55 m · Ett mål · Bollar', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [], [lab(tc - 0.6, tc + 0.6, (36, 8), 'FÅNGAD'), lab(tg - 0.4, tg + 0.8, (30, 12), 'RÄDDAD')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb191 Målvakt C – 12–14 år – Färdighetsövning – Inlägg ============
# A passar B som slår inlägg; A och C försöker avsluta, Mv1 hindrar. D passar E som slår inlägg; D och F avslutar. Byt målvakt.
d = Drill(); d.p('m1', 'MV1', MVC, (50, 5)); d.p('m2', 'MV2', MVC, (82, 3))
d.p('E', 'E', B, (8, 44)); d.p('B', 'B', B, (92, 44))
for k, (n, x, y) in enumerate([('C', 32, 54), ('D', 32, 61), ('H', 32, 68), ('A', 68, 54), ('F', 68, 61), ('G', 68, 68)]): d.p(n, n, B, (x, y))
b = d.newball(rec(d, 'A', 0)); t = d.pas(b, 0.4, rec(d, 'B', 1.2)); t = drive(d, b, 'B', t + 0.1, (92, 18), 14)
d.mv('A', 0.8, t + 0.4, (56, 14)); d.mv('C', 0.8, t + 0.4, (40, 12))
tc = d.pas(b, t + 0.1, (48, 10), 0.8); d.mv('m1', t, tc, (48, 9)); tc = catch(d, b, tc, 'm1', 0.6); hide(d, b, tc + 0.2)
d.mv('A', tc, tc + 1.8, (68, 75)); d.mv('C', tc, tc + 1.8, (32, 75)); d.mv('B', tc, tc + 1.6, (92, 44)); d.mv('m1', tc, tc + 0.6, (50, 5))
d.mv('D', tc, tc + 0.8, (32, 54)); d.mv('F', tc, tc + 0.8, (68, 54))
b2 = d.newball((200, 200)); show(d, b2, tc + 0.8, rec(d, 'D', tc + 0.8)); t = d.pas(b2, tc + 1.0, rec(d, 'E', tc + 1.9), 0.9)
t = drive(d, b2, 'E', t + 0.1, (8, 18), 14); d.mv('D', t - 1.4, t + 0.3, (44, 12)); d.mv('F', t - 1.4, t + 0.3, (58, 14))
tc2 = d.pas(b2, t + 0.1, rec(d, 'F', t + 0.9), 0.8); tg = shoot(d, b2, tc2 + 0.05, (56, -1)); d.mv('m1', tc2 - 0.6, tg, (46, 6)); hide(d, b2, tg + 0.3)
d.mv('m1', tg + 0.2, tg + 1.6, (82, 3)); d.mv('m2', tg, tg + 1.4, (50, 5))
fp = [(0, 'A passar B som slår inlägg', 'A och C försöker avsluta – Mv1 försöker hindra.'),
      (tc - 0.8, 'Var ska du ha din utgångsposition?', 'Hur når du bollen före motståndarna?'),
      (tc + 0.4, 'D passar E – inlägg från vänster', 'D och F försöker avsluta.'),
      (tg + 0.2, 'Byt målvakt efter några inlägg', '')]
finish(d, 'svb191', 'malvakt-c-12-14-ar-fardighetsovning-inlagg-v2-svb191', ['Målvakt C · 12–14 år', 'Färdighetsövning – Inlägg'], '2 målvakter, 8 utespelare · 1 mål · Bollar och koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [], [lab(tc - 0.6, tc + 0.6, (36, 6), 'FÅNGAD'), lab(tg, tg + 1.2, (60, 8), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb35787 Futsal – Speluppbyggnad vid högt försvarsspel ============
# 4 + målvakt mot 3. Målvakten startar med utkast längs marken. 1 poäng efter 5 passningar och passning till medspelaren
# i målzonen. Vid brytning ska försvararna avsluta inom 5 sekunder.
d = Drill(); BX = (26, 4, 74, 96); ZY = 20
d.p('mv', 'MV', FMV, (50, 94)); team(d, 'g', GUL, [(32, 72), (68, 70), (50, 50), (52, 12)], ['', '', '', ''])
team(d, 'b', B, [(40, 62), (60, 60), (50, 36)], [''] * 3)
b = d.newball(rec(d, 'mv', 0)); cnt = []
t = d.pas(b, 0.4, rec(d, 'g0', 1.2)); cnt.append(t); d.mv('b0', 0.6, t + 0.4, (36, 68))
d.mv('g2', t - 0.6, t + 0.3, (58, 50)); t = d.pas(b, t + 0.2, rec(d, 'g2', t + 0.8)); cnt.append(t)
d.mv('b2', t - 0.6, t + 0.4, (54, 42)); t = d.pas(b, t + 0.2, rec(d, 'g1', t + 0.8)); cnt.append(t)
d.mv('b1', t - 0.6, t + 0.4, (64, 64)); t = d.pas(b, t + 0.2, rec(d, 'mv', t + 0.8)); cnt.append(t)
d.mv('g0', t - 0.8, t + 0.3, (30, 60)); t = d.pas(b, t + 0.2, rec(d, 'g0', t + 0.9)); cnt.append(t)
d.mv('g3', t - 0.8, t + 0.3, (40, 12)); t = d.pas(b, t + 0.2, rec(d, 'g3', t + 1.0), 0.9); tp = t                    # till målzonen: poäng
T2 = tp + 0.8; hide(d, b, T2 - 0.2); b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'mv', T2))
for p, q in (('g0', (32, 72)), ('g1', (68, 70)), ('g2', (50, 50)), ('g3', (52, 12)), ('b0', (40, 62)), ('b1', (60, 60)), ('b2', (50, 36))): d.mv(p, tp, T2, q)
t = d.pas(b2, T2 + 0.2, rec(d, 'g1', T2 + 1.0)); t = d.pas(b2, t + 0.2, rec(d, 'g2', t + 0.8))
d.mv('b2', t - 0.4, t + 0.4, (52, 46)); tw = win(d, b2, 'b2', 'g2', t + 0.5, 0.5)                                     # brytning – avsluta inom 5 s
d.mv('b0', tw - 0.4, tw + 0.6, (38, 76)); t = d.pas(b2, tw + 0.2, rec(d, 'b0', tw + 0.8)); tg = shoot(d, b2, t + 0.2, (44, 101)); hide(d, b2, tg + 0.3)
d.mv('mv', t - 0.4, tg, (46, 94))
fp = [(0, '4 + målvakt mot 3', 'Målvakten startar med utkast längs marken.'),
      (1.2, 'Fem passningar – sedan till målzonen', 'Rörelse för att bli spelbar, behåll spelbredden.'),
      (T2, 'Skapa yta med dummy runs', 'Byt uppgift efter 10 anfall.'),
      (tw - 0.2, 'Brytning: avsluta inom 5 sekunder', '')]
finish(d, 'svb35787', 'futsal-speluppbyggnad-vid-hogt-forsvarsspel-u16-v2-svb35787', ['Futsal – Speluppbyggnad', 'Vid högt försvarsspel · U16+'], '1 målvakt, 7 utespelare · Plan 12 × 20 m · Målzon', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('line', [(26, ZY), (74, ZY)]), ('ugoal', 50, 97, 'down')],
       counter(cnt, (84, 50), '') + [lab(tp, tp + 1.2, (50, 26), '+1 POÄNG')] + countdown(tw, 3, (66, 50), 0.6) + [lab(tg, tg + 1.2, (50, 86), 'MÅL')])

# ============ svb35684 Futsal (MV) – Spliträddning vid skymd sikt ============
# Mv1 något framför mållinjen, Mv2 skymmer sikten. Tränaren skjuter låga skott: mitten, höger, vänster. Mv1 räddar med benen
# och skapar fri sikt med sidledsförflyttning. Variant: kasta sig och stöta bort med händerna.
d = Drill(); d.p('m1', 'MV1', FMV, (50, 14)); d.p('m2', 'MV2', B, (50, 34)); d.p('t', 'T', T_COL, (50, 72))
balls = [d.newball(rec(d, 't', 0))] + [d.newball((200, 200)) for _ in range(2)]; t = 0.6; outs = [(50, 16), (60, 15), (40, 15)]
for k, (b, tgt) in enumerate(zip(balls, outs)):
    if k: show(d, b, t, rec(d, 't', t))
    else: d.balls[b][0] = (0, rec(d, 't', 0))
    d.mv('m1', t, t + 0.5, (tgt[0] + (2 if k == 1 else -2 if k == 2 else 4), 14))                                     # luta / flytta för fri sikt
    ts = d.pas(b, t + 0.6, tgt, 0.5); d.mv('m1', ts - 0.3, ts, (tgt[0], 15)); ts = d.pas(b, ts, (tgt[0] + (18 if tgt[0] >= 50 else -18), 26), 0.5)
    hide(d, b, ts + 0.2); t = ts + 0.7
    d.mv('m1', ts, t, (50, 14))
TV = t; b4 = d.newball((200, 200)); show(d, b4, TV, rec(d, 't', TV)); d.mv('m2', TV - 0.6, TV, (48, 34))
ts = d.pas(b4, TV + 0.4, (66, 12), 0.5); d.mv('m1', TV + 0.4, ts, (64, 13)); ts = d.pas(b4, ts, (84, 20), 0.5); hide(d, b4, ts + 0.2)   # variant: händerna
fp = [(0, 'Mv2 skymmer sikten för Mv1', 'Tränaren skjuter låga skott mot Mv1.'),
      (1.0, 'Rädda med benen – spliträddning', 'Grundposition, tyngden på främre delen av fötterna.'),
      (2.8, 'Skapa fri sikt', 'Sidledsförflyttning – eller luta överkroppen i sidled.'),
      (TV, 'Variant: kasta dig och stöt bort', 'Styr bollen mot planens långsida. Byt uppgift.')]
finish(d, 'svb35684', 'futsal-mv-splitraddning-vid-skymd-sikt-u13-v2-svb35684', ['Futsal (MV) – Spliträddning', 'Vid skymd sikt · U13+'], '2 målvakter och målvaktstränare · Yta 7 × 7 m · 1 mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 20, 6, 80, 80), ('ugoal', 50, 8, 'up')], [])

# ============ svb35730 Futsal – Direkt återerövring en mot en ============
# Målzon 3 × 10 m vid varje kortsida. Blå driver mot gul och ska in i guls målzon. När blå nått zonen (eller gul erövrar)
# ställer blå om till försvar: gul 2 utmanar blå 1 mot blås målzon. Gul 1 ställer sig bakom sina medspelare. Sedan blå 2 mot gul 2.
d = Drill(); BX = (24, 4, 76, 96); Z1, Z2 = 19, 81
team(d, 'b', B, [(50, 84), (40, 96), (60, 96)], ['1', '2', '3']); team(d, 'g', GUL, [(50, 30), (40, 4), (60, 4)], ['1', '2', '3'])
b = d.newball(rec(d, 'b0', 0)); t = drive(d, b, 'b0', 0.4, (46, 40), 20); d.mv('g0', 0.4, t, (50, 34))
t = drive(d, b, 'b0', t, (60, 26), 20); d.mv('g0', t - 1.0, t, (56, 24)); t = drive(d, b, 'b0', t, (58, 14), 20); tz = t   # in i guls målzon
d.mv('g0', tz, tz + 1.6, (50, 2)); hide(d, b, tz + 0.3)                                                                  # gul 1 ställer sig bakom
b2 = d.newball((200, 200)); show(d, b2, tz + 0.2, rec(d, 'g1', tz + 0.2)); t = drive(d, b2, 'g1', tz + 0.2, (44, 40), 20)                                         # gul 2 utmanar blå 1
d.mv('b0', tz + 0.2, t + 0.2, (46, 46))                                                                                   # omedelbar press
t = drive(d, b2, 'g1', t, (34, 54), 20); d.mv('b0', t - 0.8, t, (38, 54)); tw = win(d, b2, 'b0', 'g1', t + 0.2, 0.3)    # blå 1 återerövrar
d.mv('b0', tw + 0.2, tw + 1.6, (50, 96)); hide(d, b2, tw + 0.3)
d.mv('b1', tw, tw + 0.6, (46, 86)); b3 = d.newball((200, 200)); show(d, b3, tw + 0.6, rec(d, 'b1', tw + 0.6)); t = drive(d, b3, 'b1', tw + 0.6, (44, 50), 20)      # blå 2 utmanar gul 2
d.mv('g1', tw + 0.4, t, (44, 40)); t = drive(d, b3, 'b1', t, (56, 30), 20); d.mv('g1', t - 1.0, t, (52, 28))
t = drive(d, b3, 'b1', t, (64, 22), 20); d.mv('g1', t - 0.8, t, (60, 20)); tw3 = win(d, b3, 'g1', 'b1', t + 0.2, 0.3); t = drive(d, b3, 'g1', tw3, (46, 50), 20); d.mv('b1', tw3, t, (50, 54))
fp = [(0, 'Blå driver mot gul', 'Ta dig in i guls målzon med bollen under kontroll.'),
      (tz - 0.2, 'Ställ om direkt till försvar', 'Gul 2 utmanar blå 1 mot blås målzon.'),
      (tw - 0.8, 'Löp med hög fart mot bollhållaren', 'Omedelbar press vid defensiv omställning.'),
      (tw + 0.4, 'Blå 2 utmanar gul 2 – och så vidare', 'Gul 1 ställer sig bakom sina medspelare.')]
finish(d, 'svb35730', 'futsal-direkt-atererovring-en-mot-en-u11-v2-svb35730', ['Futsal – Direkt återerövring', 'En mot en · U11+'], '6 spelare · Plan 20 × 10 m · Målzon 3 × 10 m vid varje kortsida', fp, 'ÅTERERÖVRING',
       [('box', *BX), ('line', [(24, Z1), (76, Z1)]), ('line', [(24, Z2), (76, Z2)])], [lab(tz, tz + 1.2, (62, 10), 'I ZONEN'), lab(tw, tw + 1.2, (28, 54), 'ÅTERERÖVRAD')])

# ============ svb35728 Futsal – Övertalighet med direkt återerövring ============
# Gult lag håller bollen, blått försöker erövra. Har gult förlorat bollen ska laget återerövra direkt och fortsätta.
d = Drill(); BX = (12, 12, 88, 88)
team(d, 'g', GUL, [(20, 22), (80, 20), (80, 80), (20, 80), (50, 50)], [''] * 5); team(d, 'b', B, [(40, 36), (62, 38), (40, 64), (62, 62)], [''] * 4)
b = d.newball(rec(d, 'g0', 0))
t = d.pas(b, 0.4, rec(d, 'g1', 1.2)); d.mv('b1', 0.6, t + 0.2, (70, 28)); t = d.pas(b, t + 0.2, rec(d, 'g2', t + 1.0))
d.mv('b3', t - 0.6, t + 0.2, (70, 70)); t = d.pas(b, t + 0.2, rec(d, 'g4', t + 0.8))
d.mv('b2', t - 0.6, t + 0.4, (48, 58)); tw = win(d, b, 'b2', 'g4', t + 0.5, 0.5)                                       # bollförlust
d.mv('b2', tw, tw + 0.6, (44, 64)); d.carry(b, 'b2', tw, tw + 0.6)
d.mv('g4', tw - 0.2, tw + 0.6, (46, 62)); d.mv('g3', tw - 0.2, tw + 0.7, (36, 70)); d.mv('g0', tw, tw + 0.9, (34, 52))  # kollektiv rörelse mot bollen
tw2 = win(d, b, 'g3', 'b2', tw + 0.9, 0.3)
t = d.pas(b, tw2 + 0.2, rec(d, 'g0', tw2 + 0.8)); t = d.pas(b, t + 0.2, rec(d, 'g1', t + 1.0))
d.mv('g3', tw2, t, (20, 80)); d.mv('g4', tw2, t, (50, 50)); d.mv('g0', t - 1.4, t, (20, 22))
t = d.pas(b, t + 0.2, rec(d, 'g2', t + 1.0))
fp = [(0, 'Gult lag håller bollen', 'Blått lag försöker erövra den.'),
      (tw - 0.4, 'Bollförlust – omedelbar press', 'Kollektiv rörelse mot bollen.'),
      (tw2 - 0.4, 'Direkt återerövring', 'Understöd och markering – samarbeta.'),
      (tw2 + 0.6, 'Fortsätt possessionspelet', '')]
finish(d, 'svb35728', 'futsal-overtalighet-med-direkt-atererovring-u13-v2-svb35728', ['Futsal – Övertalighet', 'Med direkt återerövring · U13+'], '9 spelare · Plan 20 × 20 m · Västar och koner', fp, 'ÅTERERÖVRING',
       [('box', *BX)], [lab(tw, tw + 1.0, (56, 72), 'FÖRLUST'), lab(tw2, tw2 + 1.2, (30, 74), 'ÅTERERÖVRAD')])

# ============ svb35726 Futsal – Possession med direkt återerövring ============
# 4 mot 4. Blått håller bollen. När gult erövrar ska blått återerövra innan gult hunnit 4 passningar – då 1 poäng.
d = Drill(); BX = (12, 12, 88, 88)
team(d, 'b', B, [(22, 24), (78, 24), (78, 76), (22, 76)], [''] * 4); team(d, 'g', GUL, [(42, 38), (60, 40), (42, 62), (58, 60)], [''] * 4)
b = d.newball(rec(d, 'b0', 0))
t = d.pas(b, 0.4, rec(d, 'b1', 1.2)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 1.0)); d.mv('g3', t - 0.6, t + 0.4, (66, 70))
tw = win(d, b, 'g3', 'b2', t + 0.5, 0.5); gp = []                                                                       # gult erövrar
d.mv('g1', tw - 0.4, tw + 0.4, (68, 44)); t = d.pas(b, tw + 0.2, rec(d, 'g1', tw + 0.8)); gp.append(t)
d.mv('b1', tw, t + 0.2, (70, 36)); d.mv('b2', tw, t + 0.4, (66, 56))                                                    # blått pressar direkt
t = d.pas(b, t + 0.2, rec(d, 'g0', t + 0.9)); gp.append(t); d.mv('b0', t - 0.8, t, (38, 34)); d.mv('b3', t - 0.8, t + 0.2, (38, 52))
tw2 = win(d, b, 'b0', 'g0', t + 0.4, 0.4)                                                                               # återerövring efter 2 passningar
t = d.pas(b, tw2 + 0.3, rec(d, 'b3', tw2 + 0.9))
fp = [(0, 'Spel 4 mot 4 – blått håller bollen', ''),
      (tw - 0.2, 'Gult erövrar – blått återerövrar snabbt', 'Omedelbar press vid defensiv omställning.'),
      (gp[0], 'Innan gult gjort 4 passningar', 'Kollektiv rörelse mot bollen, understöd och markering.'),
      (tw2, 'Återerövrat i tid: 1 poäng', 'Stegring: utan avbrott – återerövra vid varje förlust.')]
finish(d, 'svb35726', 'futsal-possession-med-direkt-atererovring-u13-v2-svb35726', ['Futsal – Possession', 'Med direkt återerövring · U13+'], '8 spelare · Plan 20 × 20 m · Västar och koner', fp, 'ÅTERERÖVRING',
       [('box', *BX)], [lab(gp[0], gp[1], (50, 6), 'GULT: 1'), lab(gp[1], tw2, (50, 6), 'GULT: 2'), lab(tw2, tw2 + 1.6, (50, 6), '+1 POÄNG BLÅTT')])

# ============ svb35724 Futsal – Övertalighet med direkt återerövring med väggar ============
# Gult (4) mot 3 blå. Erövrar blått bollen passas en blå utanför planen, som driver in: 4 mot 4. Gult återerövrar snabbt,
# då går den blå spelaren tillbaka ut. Vid nästa bollförlust kommer ytterligare en blå in.
d = Drill(); BX = (20, 16, 80, 84)
team(d, 'g', GUL, [(28, 26), (72, 26), (72, 74), (28, 74)], [''] * 4); team(d, 'b', B, [(44, 44), (58, 56), (44, 62)], [''] * 3)
team(d, 'w', B, [(10, 50), (90, 50), (50, 94)], [''] * 3)
b = d.newball(rec(d, 'g0', 0))
t = d.pas(b, 0.4, rec(d, 'g1', 1.2)); t = d.pas(b, t + 0.2, rec(d, 'g2', t + 1.0)); d.mv('b1', t - 0.6, t + 0.4, (64, 66))
tw = win(d, b, 'b1', 'g2', t + 0.5, 0.5); t = d.pas(b, tw + 0.2, rec(d, 'w1', tw + 0.8))                               # blå erövrar – till väggen
t = drive(d, b, 'w1', t + 0.1, (70, 46), 12)                                                                            # väggen driver in: 4 mot 4
d.mv('g1', t - 1.0, t + 0.3, (72, 40)); d.mv('g2', t - 1.0, t + 0.3, (68, 56)); tw2 = win(d, b, 'g1', 'w1', t + 0.4, 0.3)   # gult återerövrar snabbt
d.mv('w1', tw2 + 0.2, tw2 + 1.4, (90, 50))                                                                               # tillbaka till utgångsposition
t = d.pas(b, tw2 + 0.2, rec(d, 'g0', tw2 + 1.0)); t = d.pas(b, t + 0.2, rec(d, 'g3', t + 1.0))
fp = [(0, 'Gult håller bollen mot 3 blå', ''),
      (tw - 0.2, 'Blå erövrar – passa en vägg utanför', 'Väggen driver in bollen: 4 mot 4.'),
      (tw2 - 0.6, 'Gult återerövrar snabbt', 'Omedelbar press – kollektiv rörelse mot bollen.'),
      (tw2 + 0.4, 'Väggen går tillbaka ut', 'Vid nästa bollförlust kommer en blå till in.')]
finish(d, 'svb35724', 'futsal-overtalighet-med-direkt-atererovring-med-vaggar-u13-v2-svb35724', ['Futsal – Övertalighet med väggar', 'Direkt återerövring · U13+'], '10 spelare · Plan 15 × 10 m · Västar och koner', fp, 'ÅTERERÖVRING',
       [('box', *BX)], [lab(tw, tw + 1.2, (60, 76), 'BLÅ ERÖVRAR'), lab(tw2, tw2 + 1.2, (60, 34), 'ÅTERERÖVRAD')])

# ============ svb35707 Futsal – Förhindra och rädda avslut en mot två ============
# Målvakten rullar till orange spelare, som passar till en av de gula. Två gula anfaller mot orange och målvakten.
# Spelarna ställer sig sist i sina led. Tre nya utespelare. Målvaktsbyte efter 3 avslut.
d = Drill(); d.p('mv', 'MV', FMV, (50, 5)); d.p('m2', 'MV', FMV, (84, 4))
for k in range(3): d.p(f'o{k}', '', ORA, (14, 30 + 6 * k)); d.p(f'a{k}', '', GUL, (34, 84 + 5 * k)); d.p(f'c{k}', '', GUL, (66, 84 + 5 * k))
b = d.newball(rec(d, 'mv', 0)); d.mv('o0', 0.2, 0.9, (22, 26)); t = d.pas(b, 0.4, rec(d, 'o0', 1.2))
d.mv('a0', 0.8, t + 0.4, (36, 66)); d.mv('c0', 0.8, t + 0.4, (64, 66)); t = d.pas(b, t + 0.2, rec(d, 'a0', t + 1.2), 1.0)
d.mv('o0', t - 1.0, t + 0.4, (40, 40))                                                                                   # orange styr mot kanten
t = drive(d, b, 'a0', t + 0.1, (30, 36), 12); d.mv('c0', t - 1.4, t, (62, 26)); d.mv('o0', t - 0.6, t + 0.2, (34, 32))
d.mv('mv', t - 0.6, t + 0.2, (44, 7)); ts = d.pas(b, t + 0.2, rec(d, 'mv', t + 0.7), 0.5); ts = catch(d, b, ts, 'mv', 0.6); hide(d, b, ts + 0.2)
d.mv('o0', ts, ts + 2.0, (14, 48)); d.mv('a0', ts, ts + 2.2, (34, 98)); d.mv('c0', ts, ts + 2.2, (66, 98))               # sist i leden
for k in (1, 2): d.mv(f'o{k}', ts, ts + 0.8, (14, 30 + 6 * (k - 1))); d.mv(f'a{k}', ts, ts + 0.8, (34, 84 + 5 * (k - 1))); d.mv(f'c{k}', ts, ts + 0.8, (66, 84 + 5 * (k - 1)))
b2 = d.newball((200, 200)); show(d, b2, ts + 0.6, rec(d, 'mv', ts + 0.6)); d.mv('o1', ts + 0.8, ts + 1.4, (22, 26))
t = d.pas(b2, ts + 1.0, rec(d, 'o1', ts + 1.8)); d.mv('a1', ts + 1.2, t + 0.4, (36, 66)); d.mv('c1', ts + 1.2, t + 0.4, (64, 66))
t = d.pas(b2, t + 0.2, rec(d, 'c1', t + 1.2), 1.0); d.mv('o1', t - 1.0, t + 0.4, (58, 42))
t = drive(d, b2, 'c1', t + 0.1, (66, 40), 12); d.mv('a1', t - 1.2, t, (42, 24)); t = d.pas(b2, t + 0.1, rec(d, 'a1', t + 0.7))
tg = shoot(d, b2, t + 0.1, (44, -1)); hide(d, b2, tg + 0.3); d.mv('mv', t - 0.4, tg, (46, 6))
fp = [(0, 'Målvakten rullar till orange', 'Orange passar till en av de gula.'),
      (1.6, 'Två gula anfaller mot orange och målvakten', 'Styr bollhållaren mot ena kanten. Låg tyngdpunkt.'),
      (ts - 0.6, 'Minimera skottvinkeln tillsammans', 'Utespelare och målvakt täcker skott och passningsvägar.'),
      (ts + 0.8, 'Tre nya utespelare', 'Sist i ledet. Målvaktsbyte efter 3 avslut.')]
finish(d, 'svb35707', 'futsal-forhindra-och-radda-avslut-en-mot-tva-u13-v2-svb35707', ['Futsal – Förhindra och rädda avslut', 'En mot två · U13+'], '2 målvakter, 9 utespelare · Plan 20 × 20 m · 1 mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 8, 0, 92, 100)], [lab(ts - 0.6, ts + 0.6, (60, 10), 'RÄDDAD'), lab(tg, tg + 1.2, (50, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
