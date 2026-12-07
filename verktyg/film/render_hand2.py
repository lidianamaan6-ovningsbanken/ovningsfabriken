# Handgjorda SvFF-filmer, omgång 2 – följer SvFF:s bild och anvisningar.
from hand_bas import *

def catch(d, b, t, pid, hold=0.5):
    """Målvakten fångar och håller bollen."""
    d.carry(b, pid, t, t + hold); return t + hold

# ============ svb96683 Ö1 – Förberedelseträning – Skott ============
# Tre konmål på rad. Mv1 skjuter till Mv2 som fångar, Mv1 följer bollen. Mv2 vänder och volleyar till Mv3 som fångar,
# och tar Mv1:s utgångsposition. Mv3 skjuter till Mv1 (nu i mitten), och så vidare.
d = Drill(); Y = {'top': 16, 'mid': 50, 'bot': 84}
d.p('m3', 'MV3', MVC, (50, 16)); d.p('m2', 'MV2', MVC, (50, 50)); d.p('m1', 'MV1', MVC, (50, 84))
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.5, rec(d, 'm2', 1.2), 0.7); d.mv('m1', 0.6, 1.8, (50, 64)); t = catch(d, b, t, 'm2', 0.6)
d.mv('m2', t - 0.4, t, (50, 48)); t = d.pas(b, t + 0.1, rec(d, 'm3', t + 0.8), 0.7); t3 = t   # vänder och volleyar
d.mv('m2', t3 - 0.4, t3 + 1.6, (50, 84)); d.mv('m1', t3 - 0.2, t3 + 0.6, (50, 50))          # Mv2 till Mv1:s plats, Mv1 in i mitten
t = catch(d, b, t, 'm3', 0.7); t = d.pas(b, t + 0.1, rec(d, 'm1', t + 0.8), 0.7); d.mv('m3', t - 0.6, t + 0.6, (50, 34))
t = catch(d, b, t, 'm1', 0.6); d.mv('m1', t - 0.4, t, (50, 52)); t = d.pas(b, t + 0.1, rec(d, 'm2', t + 0.8), 0.7)
d.mv('m1', t - 0.4, t + 1.6, (50, 16)); d.mv('m3', t - 0.2, t + 0.8, (50, 50)); t = catch(d, b, t, 'm2', 0.6)
t = d.pas(b, t + 0.1, rec(d, 'm3', t + 0.8), 0.7); t = catch(d, b, t, 'm3', 0.6)
fp = [(0, 'Mv1 skjuter till Mv2 som fångar', 'Mv1 följer bollen.'),
      (1.4, 'Mv2 vänder och volleyar till Mv3', 'Och tar Mv1:s utgångsposition.'),
      (t3 + 0.8, 'Mv3 skjuter till Mv1 i mitten', 'Och så vidare.'),
      (t - 3.0, 'Fånga: händerna under eller möt bollen', 'Bollar vid sidan: flytta i sidled bakom bollen.')]
finish(d, 'svb96683', 'o1-forberedelsetraning-skott-v2-svb96683', ['Förberedelseträning', 'Skott – målvakter'], 'Tre målvakter · Tre konmål · 15 m mellan de yttre målen', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('cone', x, y) for y in Y.values() for x in (42, 58)], [])

# ============ svb96684 Ö2 – Färdighetsövning 1 – Skott ============
# Tränaren passar bollen, målvakten anpassar positionen i sidled. X1 löper mot bollen och avslutar nära målvakten.
# Därefter passar tränaren till X2. Byt sedan målvakt.
d = Drill(); d.p('mv', 'MV1', MVC, (50, 5)); d.p('m2', 'MV2', MVC, (84, 8)); d.p('m3', 'MV3', MVC, (88, 14))
d.p('t', 'T', T_COL, (30, 30)); d.p('x1', 'X1', B, (64, 48)); d.p('x2', 'X2', B, (66, 56))
b = d.newball(rec(d, 't', 0)); t = d.pas(b, 0.4, (58, 30), 1.0); d.mv('x1', 0.6, t, (58, 32)); d.mv('mv', 0.5, t, (54, 5))
tg = d.pas(b, t + 0.1, rec(d, 'mv', t + 0.6), 0.5); tg = catch(d, b, tg, 'mv', 0.6); hide(d, b, tg + 0.2)    # nära målvakten – fångar
d.mv('x1', tg, tg + 1.8, (70, 64)); d.mv('x2', tg - 0.4, tg + 0.4, (60, 46))
b2 = d.newball((200, 200)); show(d, b2, tg + 0.4, rec(d, 't', tg + 0.4)); t = d.pas(b2, tg + 0.6, (44, 30), 1.0)
d.mv('x2', tg + 0.8, t, (45, 32)); d.mv('mv', tg + 0.7, t, (47, 5)); tg2 = d.pas(b2, t + 0.1, rec(d, 'mv', t + 0.6), 0.5)
tg2 = catch(d, b2, tg2, 'mv', 0.6); hide(d, b2, tg2 + 0.2)
d.mv('mv', tg2 + 0.2, tg2 + 1.6, (84, 8)); d.mv('m2', tg2 + 0.2, tg2 + 1.6, (50, 5))                       # byt målvakt
fp = [(0, 'Tränaren passar – målvakten flyttar i sidled', 'Kom bakom bollen.'),
      (1.2, 'X1 löper mot bollen och avslutar', 'Avslut i olika höjd, nära målvakten.'),
      (tg + 0.2, 'Nästa: passning till X2', 'Lägre bollar: händerna under bollen.'),
      (tg2 + 0.1, 'Byt målvakt', 'Högre bollar: möt bollen och greppa framför kroppen.')]
finish(d, 'svb96684', 'o2-fardighetsovning-1-skott-v2-svb96684', ['Färdighetsövning 1', 'Skott – målvakter'], 'Tre målvakter och tränare · Yta 15 × 15 m · Ett mål · Koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 20, 0, 80, 72)], [lab(tg - 0.6, tg + 0.6, (66, 12), 'FÅNGAD'), lab(tg2 - 0.6, tg2 + 0.6, (34, 12), 'FÅNGAD')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96607 Ö2 – Färdighetsövning 1 – Skott ============
# Mv1 står rätt i förhållande till bollhållaren. Tränaren passar till X1 som tar emot och avslutar. Mv1 gör en sidledsförflyttning
# och räddar. Sedan X2 och Mv2. Först skott som går att rädda utan att kasta sig, sedan vid sidan. Progression: valfri utespelare, första tillslaget.
d = Drill(); d.p('m1', 'MV1', MVC, (46, 6)); d.p('m2', 'MV2', MVC, (82, 4)); d.p('t', 'T', T_COL, (26, 44))
d.p('x1', 'X1', B, (70, 50)); d.p('x2', 'X2', B, (76, 58))
b = d.newball(rec(d, 't', 0)); d.mv('m1', 0.3, 1.0, (40, 6))
t = d.pas(b, 0.4, rec(d, 'x1', 1.4), 1.0); d.mv('m1', t - 0.6, t + 0.3, (54, 6)); d.carry(b, 'x1', t, t + 0.4)   # tar emot – Mv1 flyttar i sidled
tg = d.pas(b, t + 0.5, rec(d, 'm1', t + 1.0), 0.5); tg = catch(d, b, tg, 'm1', 0.6); hide(d, b, tg + 0.2)
d.mv('m1', tg, tg + 1.4, (82, 4)); d.mv('m2', tg, tg + 1.4, (46, 6)); d.mv('x1', tg, tg + 1.6, (80, 66)); d.mv('x2', tg, tg + 1.0, (70, 50))
b2 = d.newball((200, 200)); show(d, b2, tg + 1.2, rec(d, 't', tg + 1.2))
t = d.pas(b2, tg + 1.4, rec(d, 'x2', tg + 2.4), 1.0); d.mv('m2', t - 0.6, t + 0.3, (54, 6)); d.carry(b2, 'x2', t, t + 0.4)
d.mv('m2', t + 0.6, t + 1.0, (62, 7)); tg2 = d.pas(b2, t + 0.5, (63, 6), 0.5); tg2 = catch(d, b2, tg2, 'm2', 0.5); hide(d, b2, tg2 + 0.2)   # vid sidan – kasta sig
TP = tg2 + 0.6; d.mv('m2', TP - 0.4, TP + 0.4, (46, 6)); d.mv('x1', TP - 1.2, TP, (40, 60))                   # progression: valfri spelare, direkt
b3 = d.newball((200, 200)); show(d, b3, TP, rec(d, 't', TP)); t = d.pas(b3, TP + 0.2, rec(d, 'x1', TP + 1.1), 0.9)
d.mv('m2', t - 0.6, t, (42, 6)); tg3 = d.pas(b3, t + 0.05, (36, 6), 0.5); d.mv('m2', tg3 - 0.4, tg3, (37, 7)); tg3 = catch(d, b3, tg3, 'm2', 0.5); hide(d, b3, tg3 + 0.2)
fp = [(0, 'Mv1 står rätt mot bollhållaren', 'Tränaren passar till X1 som tar emot och avslutar.'),
      (1.4, 'Sidledsförflyttning – rädda avslutet', 'I balans vid avslut. Först skott nära målvakten.'),
      (tg + 0.4, 'X2 och Mv2 – skott vid sidan', 'Kasta dig: landa på sidan, kroppen bakom bollen.'),
      (TP, 'Progression: valfri utespelare', 'Avslut på första tillslaget.')]
finish(d, 'svb96607', 'o2-fardighetsovning-1-skott-v2-svb96607', ['Färdighetsövning 1', 'Skott – sidledsförflyttning'], 'Fyra målvakter och tränare · Yta 15 × 20 m · Ett mål · Koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 14, 0, 86, 70)], [lab(tg - 0.4, tg + 0.8, (66, 14), 'RÄDDAD'), lab(tg2 - 0.4, tg2 + 0.8, (72, 14), 'RÄDDAD'), lab(tg3 - 0.4, tg3 + 0.8, (28, 14), 'RÄDDAD')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96622 Ö5 – Spelövning 2 – Djupledsspel och frilägen ============
# Tre zoner. Mv1 spelar till en medspelare. 5 mot 5 i mittzonen. Anfallande lag skapar genombrott med djupledsspel.
# Försvarande utespelare får inte vara i egen försvarszon. Progression: 1–3 får följa med ner när bollen spelats in.
d = Drill(); Z1, Z2 = 30, 70
d.p('m2', 'MV2', R, (50, 4)); d.p('m1', 'MV1', B, (50, 96))
team(d, 'b', B, [(22, 60), (40, 64), (60, 58), (78, 62), (50, 46)], [''] * 5)
team(d, 'r', R, [(26, 40), (44, 36), (60, 42), (76, 38), (50, 54)], [''] * 5)
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'b1', 1.2))
d.mv('b2', t - 0.6, t + 0.3, (62, 52)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 0.8))
d.mv('r4', t - 0.6, t + 0.3, (56, 50)); d.mv('b4', t - 0.4, t + 0.4, (46, 40))
t = d.pas(b, t + 0.2, rec(d, 'b4', t + 0.8))
d.mv('b0', t - 0.6, t + 1.0, (30, 20)); t = d.pas(b, t + 0.3, rec(d, 'b0', t + 1.1), 0.9)   # direkt brytpassning – löpning in i zonen
for k, q in enumerate([(24, Z1 + 2), (42, Z1 + 3), (58, Z1 + 4), (74, Z1 + 2)]): d.mv(f'r{k}', t - 1.2, t, q)   # försvararna stannar vid linjen
t = drive(d, b, 'b0', t, (40, 12), 12); d.mv('m2', t - 1.0, t, (46, 7)); tg = d.pas(b, t + 0.1, rec(d, 'm2', t + 0.5), 0.4)
tg = d.pas(b, tg + 0.1, (24, 4), 0.5); hide(d, b, tg + 0.2)                                    # palming
TP = tg + 0.5; b2 = d.newball((200, 200)); show(d, b2, TP, rec(d, 'b2', TP))                 # progression
d.mv('b0', tg, TP + 0.6, (28, 50)); d.mv('b3', TP - 0.4, TP + 0.8, (70, 22)); t = d.pas(b2, TP + 0.3, rec(d, 'b3', TP + 1.1), 0.8)
d.mv('r3', TP + 0.4, t + 0.6, (70, 16)); tw = win(d, b2, 'r3', 'b3', t + 0.6, 0.5)           # en försvarare följer med ner och bryter
fp = [(0, 'Mv1 spelar till en medspelare', 'Spel 5 mot 5 i den centrala zonen.'),
      (2.4, 'Djupledsspel – genombrott och friläge', 'Försvararna får inte vara i egen försvarszon.'),
      (tg - 1.2, 'Målvakten: täck ytan, blockera, palma', 'Fånga i steget eller kasta dig framför kroppen.'),
      (TP, 'Progression: 1–3 får följa med ner', 'När motståndarna spelat in bollen i zonen.')]
finish(d, 'svb96622', 'o5-spelovning-2-djupledsspel-och-frilagen-v2-svb96622', ['Spelövning 2', 'Djupledsspel och frilägen'], 'Två målvakter, tio utespelare · Plan 30 × 35 m · Två mål · Tre zoner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 14, 0, 86, 100), ('line', [(14, Z1), (86, Z1)]), ('line', [(14, Z2), (86, Z2)])],
       [lab(tg - 0.5, tg + 0.8, (60, 10), 'PALMING'), lab(tw, tw + 1.2, (80, 12), 'BRUTEN')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96635 Ö3 – Spelövning 2 – Speluppbyggnad ============
# Tränaren spelar till X1/X2. O1 och O2 pressar från mittzonen. Mv1, X1 och X2 spelar in bollen till Mv2 i mittzonen,
# som tar in den i anfallszonen: 3 mot 2 mot Mv3. Bryter O i sin försvarszon – tillbaka till Mv3 och övningen vänder.
d = Drill(); Z1, Z2 = 28, 70
d.p('m3', 'MV3', MVC, (50, 4)); d.p('m1', 'MV1', MVC, (50, 96)); d.p('m2', 'MV2', MVC, (46, 48)); d.p('t', 'T', T_COL, (97, 56))
d.p('x1', 'X1', R, (72, 78)); d.p('x2', 'X2', R, (26, 80)); d.p('x3', 'X3', R, (66, 22)); d.p('x4', 'X4', R, (34, 22))
d.p('o1', 'O1', B, (30, 60)); d.p('o2', 'O2', B, (70, 58)); d.p('o3', 'O3', B, (30, 14)); d.p('o4', 'O4', B, (72, 12))
b = d.newball(rec(d, 't', 0)); t = d.pas(b, 0.4, rec(d, 'x1', 1.2))
d.mv('o2', t - 0.4, t + 0.8, (70, 72)); d.mv('o1', t - 0.2, t + 1.0, (40, 76))                # O1 och O2 pressar
t = d.pas(b, t + 0.2, rec(d, 'm1', t + 0.8)); d.mv('o1', t - 0.6, t + 0.4, (36, 84))
t = d.pas(b, t + 0.2, rec(d, 'x2', t + 0.9)); d.mv('m2', t - 0.8, t + 0.4, (36, 58))
t = d.pas(b, t + 0.2, rec(d, 'm2', t + 0.8))                                                    # in i mittzonen till Mv2
t = drive(d, b, 'm2', t + 0.1, (44, 26), 14); d.mv('o3', t - 1.0, t, (40, 18)); d.mv('o4', t - 1.0, t, (62, 18))   # in i anfallszonen: 3 mot 2
d.mv('x3', t - 0.6, t + 0.3, (70, 14)); t = d.pas(b, t + 0.1, rec(d, 'x3', t + 0.7))
tg = shoot(d, b, t + 0.1, (56, -1)); hide(d, b, tg + 0.3); d.mv('m3', t - 0.4, tg, (54, 4))
T2 = tg + 0.6; b2 = d.newball((200, 200))                                                      # ny start – O bryter och övningen vänder
for p, q in (('m2', (46, 48)), ('x3', (66, 22)), ('x4', (34, 22)), ('o3', (30, 14)), ('o4', (72, 12)), ('o1', (30, 60)), ('o2', (70, 58)), ('x1', (72, 78)), ('x2', (26, 80))): d.mv(p, tg, T2 + 0.6, q)
show(d, b2, T2 + 0.6, rec(d, 'm2', T2 + 0.6)); t = drive(d, b2, 'm2', T2 + 0.8, (50, 30), 14)
d.mv('x4', t - 0.6, t + 0.3, (36, 18)); t1 = t + 0.2; d.mv('o3', t1 - 0.4, t1 + 0.3, (36, 22)); tw = d.pas(b2, t1, rec(d, 'o3', t1 + 0.5), 0.45)
t = d.pas(b2, tw + 0.3, rec(d, 'm3', tw + 1.0)); t = d.pas(b2, t + 0.4, rec(d, 'o4', t + 1.2), 0.9)
d.mv('m2', tw, t + 0.6, (60, 46)); t = d.pas(b2, t + 0.2, rec(d, 'm2', t + 0.9))
fp = [(0, 'Tränaren spelar till X1 eller X2', 'O1 och O2 pressar från mittzonen.'),
      (1.8, 'Spela in bollen till Mv2 i mittzonen', 'Skapa passningsvinklar – rätt fart på passningarna.'),
      (tg - 2.2, '3 mot 2 i anfallszonen mot Mv3', 'Mv2 tar in bollen i anfallszonen.'),
      (tw - 0.2, 'O bryter – tillbaka till Mv3', 'Övningen vänder åt andra hållet.')]
finish(d, 'svb96635', 'o3-spelovning-2-speluppbyggnad-v2-svb96635', ['Spelövning 2', 'Speluppbyggnad'], 'Tre målvakter, tränare, åtta utespelare · Plan 35 × 25 m · Två mål', fp, 'SPELUPPBYGGNAD',
       [('box', 10, 0, 90, 100), ('line', [(10, Z1), (90, Z1)]), ('line', [(10, Z2), (90, Z2)])],
       [lab(tg, tg + 1.2, (50, 12), 'MÅL'), lab(tw, tw + 1.2, (30, 30), 'BRYTNING')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96685 Ö3 – Färdighetsövning 2 – Skott ============
# Tränaren passar till X1, målvakten anpassar positionen. X1 avslutar i målvaktens långa hörn, målvakten kastar sig och fångar.
# Sedan X2. Alternativ: målvakten i mitten, skott i korta hörnet. Progression: valfritt hörn.
d = Drill(); d.p('mv', 'MV', MVC, (50, 5)); d.p('t', 'T', T_COL, (72, 20)); d.p('x1', 'X1', B, (52, 40)); d.p('x2', 'X2', B, (52, 48))
d.p('m2', 'MV2', MVC, (86, 6)); d.p('m3', 'MV3', MVC, (90, 12))
b = d.newball(rec(d, 't', 0)); t = d.pas(b, 0.4, (56, 30), 0.8); d.mv('x1', 0.6, t, (55, 31)); d.mv('mv', 0.5, t, (55, 5))
tg = d.pas(b, t + 0.1, (40, 3), 0.5); d.mv('mv', t, tg, (42, 4)); tg = catch(d, b, tg, 'mv', 0.5); hide(d, b, tg + 0.2)   # långa hörnet
d.mv('mv', tg, tg + 0.8, (50, 5)); d.mv('x1', tg, tg + 1.8, (60, 60)); d.mv('x2', tg - 0.4, tg + 0.4, (52, 40))
b2 = d.newball((200, 200)); show(d, b2, tg + 0.6, rec(d, 't', tg + 0.6)); t = d.pas(b2, tg + 0.8, (50, 30), 0.8)
d.mv('x2', tg + 1.0, t, (49, 31)); d.mv('mv', tg + 0.9, t, (50, 5))                          # alternativ: mitten – korta hörnet
tg2 = d.pas(b2, t + 0.1, (60, 3), 0.5); d.mv('mv', t, tg2, (58, 4)); tg2 = catch(d, b2, tg2, 'mv', 0.5); hide(d, b2, tg2 + 0.2)
d.mv('mv', tg2, tg2 + 1.2, (86, 6)); d.mv('m2', tg2, tg2 + 1.2, (50, 5))
fp = [(0, 'Tränaren passar – målvakten anpassar sig', 'Sidledsförflyttning för att komma bakom bollen.'),
      (1.2, 'Avslut i långa hörnet', 'Kasta dig: landa på sidan, möt bollen med båda händerna.'),
      (tg + 0.4, 'Alternativ: från mitten – korta hörnet', 'Frånskjut med foten närmast bollen.'),
      (tg2 + 0.2, 'Progression: valfritt hörn', 'Palma mot långsidan när du inte kan fånga.')]
finish(d, 'svb96685', 'o3-fardighetsovning-2-skott-v2-svb96685', ['Färdighetsövning 2', 'Skott – kasta sig och fånga'], 'Tre målvakter och tränare · Yta 15 × 15 m · Ett mål · Koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 20, 0, 80, 66)], [lab(tg - 0.4, tg + 0.8, (30, 14), 'FÅNGAD'), lab(tg2 - 0.4, tg2 + 0.8, (70, 14), 'FÅNGAD')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96609 Ö4 – Färdighetsövning 3 – Skott ============
# Tre zoner med fyra meters djup, spelarna i två par. Mv1 rullar ut till medspelaren som driver och avslutar mot Mv2.
# Försvarsspelaren hjälper Mv2 att täcka delar av målet. Mv2 rullar ut till sin medspelare som avslutar mot Mv1. Paren byter uppgift.
d = Drill(); Z1, Z2 = 36, 64
d.p('m2', 'MV2', R, (50, 6)); d.p('f2', '', R, (36, 24)); d.p('m1', 'MV1', B, (50, 94)); d.p('f1', '', B, (64, 88))
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.5, rec(d, 'f1', 1.2), 0.7); t = drive(d, b, 'f1', t + 0.1, (56, 68), 12)        # rullar ut – driver
d.mv('f2', t - 1.2, t, (46, 22)); tg = d.pas(b, t + 0.1, rec(d, 'm2', t + 0.6), 0.5); d.mv('m2', t - 0.6, t + 0.2, (54, 6))
tg = catch(d, b, tg, 'm2', 0.6)
d.mv('f1', tg - 0.6, tg + 0.6, (60, 76))
t = d.pas(b, tg + 0.1, rec(d, 'f2', tg + 0.9), 0.7); t = drive(d, b, 'f2', t + 0.1, (42, 34), 12)  # Mv2 rullar ut – avslut mot Mv1
d.mv('f1', t - 1.0, t, (50, 74)); d.mv('m1', t - 0.6, t + 0.2, (46, 94)); tg2 = d.pas(b, t + 0.1, rec(d, 'm1', t + 0.6), 0.5)
tg2 = catch(d, b, tg2, 'm1', 0.6)
d.mv('m1', tg2, tg2 + 1.2, (60, 82)); d.mv('f1', tg2, tg2 + 1.2, (50, 94))                      # paren byter uppgift
d.mv('m2', tg2, tg2 + 1.2, (40, 20)); d.mv('f2', tg2, tg2 + 1.2, (50, 6))
d.carry(b, 'm1', tg2, tg2 + 1.2); t = d.pas(b, tg2 + 1.4, rec(d, 'f1', tg2 + 2.0), 0.6)
fp = [(0, 'Mv1 rullar ut till medspelaren', 'Som driver bollen och avslutar mot Mv2.'),
      (1.4, 'Försvararen hjälper Mv2 att täcka målet', 'Anpassa positionen efter medspelaren som blockerar.'),
      (tg + 0.2, 'Mv2 rullar ut – avslut mot Mv1', 'Fånga, kasta dig eller palma mot långsidan.'),
      (tg2 + 0.2, 'Paren byter uppgift efter varje avslut', 'Benparad: flytta ena foten i sidled.')]
finish(d, 'svb96609', 'o4-fardighetsovning-3-skott-v2-svb96609', ['Färdighetsövning 3', 'Skott – målvakter i par'], 'Fyra målvakter · Yta 12 × 12 m · Två mål · Tre zoner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 18, 0, 82, 100), ('line', [(18, Z1), (82, Z1)]), ('line', [(18, Z2), (82, Z2)])], [])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96606 Ö1 – Förberedelseträning – Skott ============
# Målvakterna rör sig fritt. Bollhållaren spelar till någon som fångar, lägger ner bollen och passar vidare.
# Den som spelat rundar en valfri kon (inte den närmaste). Variera höjden på bollarna.
d = Drill(); BX = (20, 18, 80, 82); CN = [(20, 18), (80, 18), (20, 82), (80, 82), (20, 50), (80, 50)]
P = [(36, 34), (64, 40), (40, 64), (66, 66)]; team(d, 'm', MVC, P, ['MV'] * 4)
b = d.newball(rec(d, 'm0', 0)); t = 0.4
seq = [('m0', 'm1', (80, 18)), ('m1', 'm2', (20, 82)), ('m2', 'm3', (80, 82)), ('m3', 'm0', (20, 18)), ('m0', 'm2', (80, 50)), ('m2', 'm1', (20, 50))]
for a, c, cone in seq:
    t = d.pas(b, t + 0.2, rec(d, c, t + 0.9), 0.7); t = catch(d, b, t, c, 0.5)            # fångar och lägger ner
    cx, cy = cone; ax, ay = d.pos(a)
    t1 = d.path(a, t - 1.0, [(cx + (4 if cx < 50 else -4), cy + (4 if cy < 50 else -4)), (cx + (-3 if cx < 50 else 3), cy), ((ax + 50) / 2, (ay + 50) / 2)], 1.2)   # rundar en kon
fp = [(0, 'Rör er fritt i ytan', 'Bollhållaren spelar till någon som fångar.'),
      (1.4, 'Lägg ner bollen och passa vidare', 'Bestämd eller valfri turordning.'),
      (4.0, 'Har du spelat – runda en kon', 'Valfri kon, men inte den närmaste.'),
      (8.0, 'Variera höjden', 'Bollar på marken, låga i luften och höga mot kroppen.')]
finish(d, 'svb96606', 'o1-forberedelsetraning-skott-v2-svb96606', ['Förberedelseträning', 'Skott – fånga och passa'], 'Fyra målvakter · Yta 18 × 12 m · Bollar och koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX)] + [('cone', x, y) for x, y in CN], [])

# ============ svb89745 Ö5 – Spelövning 1 – Djupledsspel och frilägen ============
# 4 mot 4 i mittzonen. Bollhållaren passar till en medspelare som löper in i anfallszonen och avslutar.
# Ingen motspelare får följa med in i försvarszonen. Progression: driva in själv, en motspelare följer med, skott från mittzonen.
d = Drill(); Z1, Z2 = 34, 66
d.p('mt', 'MV', R, (50, 4)); d.p('mb', 'MV', B, (50, 96))
team(d, 'b', B, [(26, 58), (46, 62), (64, 56), (82, 52)], [''] * 4); team(d, 'r', R, [(24, 44), (42, 42), (62, 44), (76, 40)], [''] * 4)
b = d.newball(rec(d, 'b2', 0))
d.mv('b1', 0.2, 0.9, (44, 56)); t = d.pas(b, 0.4, rec(d, 'b1', 1.0)); d.mv('r1', 0.6, t + 0.2, (44, 48))
d.mv('b3', t - 0.4, t + 1.2, (74, 22)); t = d.pas(b, t + 0.3, rec(d, 'b3', t + 1.2), 0.9)      # passning till löpning in i anfallszonen
d.mv('r3', t - 1.0, t, (74, Z1 + 3))                                                            # får inte följa med
t = drive(d, b, 'b3', t, (62, 14), 12); d.mv('mt', t - 1.0, t, (56, 6)); tg = d.pas(b, t + 0.1, rec(d, 'mt', t + 0.5), 0.4); tg = catch(d, b, tg, 'mt', 0.6)
TP = tg + 0.4; d.mv('b3', tg, TP + 1.0, (70, 54)); d.mv('r3', tg, TP + 1.0, (76, 40))         # progression: driv in själv, en följer med
hide(d, b, TP)
b2 = d.newball(rec(d, 'b0', 0)); t = drive(d, b2, 'b0', TP + 0.4, (30, 26), 12); d.mv('r0', TP + 0.6, t + 0.2, (34, 22))
tg2 = shoot(d, b2, t + 0.1, (40, -1)); hide(d, b2, tg2 + 0.3); d.mv('mt', tg2 - 0.6, tg2, (46, 4))
fp = [(0, '4 mot 4 i mittzonen', 'Bollhållaren passar till en medspelare som löper in.'),
      (1.6, 'Ingen motspelare får följa med', 'Målvakten täcker ytan framför medspelarna.'),
      (tg - 0.6, 'Fånga i steget', 'Eller blockera: nära, böj knäna, benen ihop.'),
      (TP, 'Progression: driv in själv', 'En motspelare får följa med – eller skott från mittzonen.')]
finish(d, 'svb89745', 'o5-spelovning-1-djupledsspel-och-frilagen-v2-svb89745', ['Spelövning 1', 'Djupledsspel och frilägen'], 'Två målvakter, åtta utespelare · Plan 30 × 25 m · Två mål · Tre zoner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 10, 0, 90, 100), ('line', [(10, Z1), (90, Z1)]), ('line', [(10, Z2), (90, Z2)])],
       [lab(tg - 0.6, tg + 0.8, (70, 10), 'FÅNGAD'), lab(tg2, tg2 + 1.2, (40, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb89744 Ö4 – Färdighetsövning 3 – Djupledsspel och frilägen ============
# Målvaktsmatch. Paret passar på egen planhalva, slår en djupledspassning in på motståndarnas halva. Medspelaren avslutar
# på första tillslaget eller dribblar förbi målvakten. Mv1 förhindrar/räddar. Övningen vänder: Mv1 och Mv2 blir utespelare.
d = Drill()
d.p('m1', 'MV1', MVC, (50, 6)); d.p('m2', 'MV2', MVC, (84, 4)); d.p('m3', 'MV3', B, (34, 82)); d.p('m4', 'MV4', B, (72, 76))
b = d.newball(rec(d, 'm3', 0))
t = d.pas(b, 0.4, rec(d, 'm4', 1.2)); t = drive(d, b, 'm4', t + 0.1, (66, 70), 10)
d.mv('m3', t - 0.4, t + 1.6, (44, 30)); t = d.pas(b, t + 0.2, rec(d, 'm3', t + 1.2), 1.0)       # djupledspassning in på motståndarnas halva
d.mv('m1', t - 1.0, t, (46, 18)); t = drive(d, b, 'm3', t, (30, 18), 10); d.mv('m1', t - 0.6, t, (36, 16))   # dribbla förbi målvakten
tw = win(d, b, 'm1', 'm3', t + 0.2, 0.3); tw = catch(d, b, tw, 'm1', 0.5)                       # Mv1 kastar sig och tar bollen
T2 = tw + 0.4                                                                                    # övningen vänder
d.mv('m1', T2, T2 + 1.0, (40, 26)); d.mv('m2', T2 - 0.4, T2 + 1.0, (66, 22)); d.mv('m3', T2 - 0.2, T2 + 2.8, (50, 94)); d.mv('m4', T2, T2 + 1.4, (84, 96))
d.carry(b, 'm1', T2, T2 + 1.0); t = d.pas(b, T2 + 1.1, rec(d, 'm2', T2 + 1.8))
d.mv('m1', t - 0.2, t + 1.4, (56, 70)); t = d.pas(b, t + 0.3, rec(d, 'm1', t + 1.2), 0.9)
d.mv('m3', t - 0.8, t, (52, 92)); tg = d.pas(b, t + 0.05, rec(d, 'm3', t + 0.5), 0.4); tg = catch(d, b, tg, 'm3', 0.6)   # avslut på första tillslaget
fp = [(0, 'Målvaktsmatch – passa på egen halva', 'En av spelarna slår en djupledspassning.'),
      (2.0, 'Avsluta direkt eller dribbla förbi', 'Mv1: starta några meter framför mållinjen.'),
      (tw - 0.6, 'Kasta dig framåt mot bollen', 'Landa på sidan och möt bollen framför kroppen.'),
      (T2, 'Övningen vänder', 'Mv1 och Mv2 blir utespelare. Byt uppgift i paren.')]
finish(d, 'svb89744', 'o4-fardighetsovning-3-djupledsspel-och-frilagen-v2-svb89744', ['Färdighetsövning 3', 'Djupledsspel och frilägen'], 'Fyra målvakter · Yta 20 × 20 m · Två mål · Koner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', 14, 0, 86, 100), ('line', [(14, 50), (86, 50)])], [lab(tw - 0.4, tw + 0.8, (28, 26), 'RÄDDAD'), lab(tg - 0.4, tg + 0.8, (66, 88), 'FÅNGAD')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
