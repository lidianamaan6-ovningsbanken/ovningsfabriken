# Övningsfabrikens egna versioner, omgång 55. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb207 Djupledsspel i tre zoner – två löpare in ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 58), (70, 58), (40, 42), (60, 40)], [''] * 4)
team(d, 'r', R, [(24, 44), (66, 48), (52, 48), (46, 62)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.5, rec(d, 'b2', 1.2), 0.7); d.carry(bb, 'b2', t, t + 0.4); t += 0.4
d.mv('b3', 1.0, 2.4, (62, 20)); d.mv('r1', 1.0, 2.2, (64, 34))
tz = d.pas(bb, t, rec(d, 'b3', t + 0.8), 0.8); d.carry(bb, 'b3', tz, tz + 0.3)
d.mv('b2', t, t + 1.2, (44, 16)); d.mv('r2', t, t + 1.0, (48, 34))
t = d.pas(bb, tz + 0.3, rec(d, 'b2', tz + 0.8), 0.5); d.mv('m2', t - 0.6, t, (46, 7))
tg = shoot(d, bb, t + 0.05, (40, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b2', (40, 42)), ('b3', (60, 40)), ('r1', (66, 48)), ('r2', (52, 48)), ('m2', (50, 6))])
fp = [(0, 'Spel 4 mot 4 i mittzonen', 'Inga försvarare i anfallszonen.'),
      (t - 1.6, 'Djupledslöpning', 'Passa framför löparen.'),
      (tz, 'Två löpare in', 'Två mot målvakten.'),
      (tg - 0.2, 'Mål!', 'Stegring: en försvarare följer med.')]
finish(d, 'svb207', 'djupledsspel-tre-zoner-tva-lopare-of-svb207', ['Djupledsspel i tre zoner', 'Två löpare in'], '4 + MV mot 4 + MV · 70 × 40 m', fp, 'SPELUPPBYGGNAD',
       tredjedelar(), [lab(tz, tz + 1.2, (80, 22), '2 MOT MV'), lab(tg, tg + 1.2, (24, 12), 'MÅL!')])
tva_mal()

# ============ svb208 Spel 4 mot 4 – djupledsmål räknas dubbelt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 70), (66, 70), (40, 52), (62, 46)], [''] * 4)
team(d, 'r', R, [(34, 30), (56, 28), (44, 42), (56, 60)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.1), 0.7); d.carry(bb, 'b0', t, t + 0.35); t += 0.35
d.mv('b2', 0.8, 1.6, (42, 56)); d.mv('r3', 0.8, 1.8, (40, 64))
t = d.pas(bb, t, rec(d, 'b2', t + 0.6), 0.6); d.carry(bb, 'b2', t, t + 0.35); t += 0.35
d.mv('b3', t - 0.8, t + 0.9, (76, 18)); tz = d.pas(bb, t, rec(d, 'b3', t + 0.9), 0.9)
d.mv('b3', tz, tz + 0.8, (64, 12)); d.carry(bb, 'b3', tz, tz + 0.8); d.mv('r1', tz - 0.6, tz + 0.8, (62, 20))
d.mv('m2', tz, tz + 0.8, (56, 7)); tg = shoot(d, bb, tz + 0.85, (44, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b3', (62, 46)), ('b2', (40, 52)), ('r1', (56, 28)), ('r3', (56, 60)), ('m2', (50, 6))])
fp = [(0, 'Spel 4 mot 4', 'Start från målvakten.'),
      (t - 0.6, 'Löp bakom försvararna', 'Passa i rätt ögonblick.'),
      (tz, 'Ta emot i fart', 'Avsluta snabbt.'),
      (tg - 0.2, 'Djupledsmål – räknas dubbelt!', 'Övriga mål räknas enkelt.')]
finish(d, 'svb208', 'spel-4-mot-4-djupledsmal-dubbelt-of-svb208', ['Spel 4 mot 4', 'Djupledsmål räknas dubbelt'], '4 + MV mot 4 + MV · 40 × 25 m', fp, 'SPELUPPBYGGNAD',
       plan(), [lab(t, t + 1.0, (86, 30), 'DJUPLED'), lab(tg, tg + 1.4, (24, 12), '2 MÅL')])
tva_mal()

# ============ svb408 Press 1 mot 1 – styr mot ett av två konmål ============
d = Drill()
team(d, 'b', B, [(50, 92), (50, 66)], ['1', '2'])
team(d, 'r', R, [(56, 30), (50, 4)], ['1', '2'])
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7)
d.mv('r0', 0.6, 1.6, (58, 54)); d.mv('b1', t, t + 1.1, (40, 52)); d.carry(bb, 'b1', t, t + 1.1)
d.mv('r0', 1.6, t + 1.2, (46, 47)); tw = t + 1.1
t2 = d.pas(bb, tw, rec(d, 'r0', tw + 0.25), 0.25); d.carry(bb, 'r0', t2, t2 + 0.4)
t = d.pas(bb, t2 + 0.4, rec(d, 'r1', t2 + 1.4), 1.0)
d.mv('r1', t, t + 1.6, (60, 30)); d.carry(bb, 'r1', t, t + 1.6); d.mv('b0', t2, t + 1.6, (58, 44))
tillbaka(d, t2 + 0.4, t2 + 1.8, [('b1', (50, 80))])
G = [('cone', x, y) for x in (24, 34, 66, 76) for y in (7, 93)]
fp = [(0, 'X1 passar till X2', 'Två konmål att välja på.'),
      (1.0, 'Pressa och styr', 'Stäng det ena konmålet.'),
      (tw - 0.2, 'Bollvinst – bryt', 'Vinn bollen när den släpps.'),
      (t2 + 0.6, 'O1 till O2 – nu åt andra hållet', 'X1 pressar.')]
finish(d, 'svb408', 'press-1-mot-1-tva-konmal-of-svb408', ['Press 1 mot 1', 'Styr mot ett av två konmål'], '1 mot 1 · 20 × 10 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF)] + G, [lab(1.2, 2.4, (74, 52), 'STYR'), lab(tw, tw + 1.2, (28, 40), 'BOLLVINST')])

# ============ svb409 Press 3 mot 3 – bollvinst inom fem sekunder ============
d = Drill()
team(d, 'b', B, [(30, 76), (50, 66), (70, 74), (50, 1)], [''] * 4)
team(d, 'r', R, [(26, 50), (60, 50), (50, 40), (50, 99)], [''] * 4)
bb = d.newball(rec(d, 'b1', 0))
t = d.pas(bb, 0.4, rec(d, 'b2', 1.1), 0.7); d.carry(bb, 'b2', t, t + 0.4)
d.mv('r1', 0.4, 1.4, (66, 64)); d.mv('r2', 0.6, 1.6, (50, 54)); d.mv('r0', 0.6, 1.6, (28, 60))
t = d.pas(bb, t + 0.4, rec(d, 'b0', t + 1.1), 0.7)
d.mv('r0', t - 0.6, t + 0.3, (32, 68)); d.mv('b0', t, t + 0.4, (30, 70)); d.carry(bb, 'b0', t, t + 0.4); tw = t + 0.4
t2 = d.pas(bb, tw, rec(d, 'r0', tw + 0.2), 0.2); d.carry(bb, 'r0', t2, t2 + 0.3)
t = d.pas(bb, t2 + 0.3, rec(d, 'r3', t2 + 1.3), 1.0); d.mv('r3', t, t + 1.2, (44, 98)); d.carry(bb, 'r3', t, t + 1.6)
tillbaka(d, t2 + 0.4, t + 1.6, [('r1', (60, 50)), ('r2', (50, 40)), ('r0', (26, 50)), ('b2', (70, 74)), ('b0', (30, 76))])
fp = [(0, 'Spel 3 mot 3', 'Nå medspelaren bakom kortsidan.'),
      (0.8, 'Pressa direkt', 'Fem sekunder att vinna bollen.'),
      (tw - 0.2, 'Bollvinst i tid – poäng!', 'Vinn bollen tillsammans.'),
      (t2 + 0.4, 'Spela till egen medspelare', 'Bakom andra kortsidan.')]
finish(d, 'svb409', 'press-3-mot-3-fem-sekunder-of-svb409', ['Press 3 mot 3', 'Bollvinst inom fem sekunder'], '3 + 1 mot 3 + 1 · 25 × 20 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF)], nedrakning(0.4, 3.4, 5, (90, 40)) + [lab(tw, tw + 1.2, (14, 68), '+1')])

# ============ svb411 Press 4 mot 4 – dubbla bollhållaren ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'r', R, [(28, 22), (70, 22), (40, 40), (62, 40)], [''] * 4)
team(d, 'b', B, [(40, 52), (62, 54), (26, 62), (50, 74)], [''] * 4)
bb = d.newball(rec(d, 'm2', 0))
t = d.pas(bb, 0.4, rec(d, 'r0', 1.1), 0.7); d.mv('r0', t, t + 0.6, (26, 28)); d.carry(bb, 'r0', t, t + 0.6)
d.mv('b0', 0.5, t + 0.7, (34, 32)); d.mv('b2', 0.5, t + 0.7, (21, 36)); d.mv('b1', 0.6, t + 0.8, (50, 38)); tw = t + 0.7
t2 = d.pas(bb, tw, rec(d, 'b0', tw + 0.25), 0.25); d.mv('b0', t2, t2 + 0.8, (42, 20)); d.carry(bb, 'b0', t2, t2 + 0.8)
d.mv('m2', t2, t2 + 0.8, (46, 7)); tg = shoot(d, bb, t2 + 0.85, (57, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'm2', tg + 0.6)); d.carry(b2, 'm2', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b0', (40, 52)), ('b2', (26, 62)), ('b1', (62, 54)), ('r0', (28, 22)), ('m2', (50, 6))])
fp = [(0, 'Start från målvakten', 'Bollen går ut mot sidan.'),
      (t - 0.2, 'Dubbla bollhållaren', 'Två på bollen, sidlinjen hjälper.'),
      (tw, 'Bollvinst', 'Anfall direkt.'),
      (tg - 0.2, 'Mål!', 'Övriga täcker centralt.')]
finish(d, 'svb411', 'press-4-mot-4-dubbla-of-svb411', ['Press 4 mot 4', 'Dubbla bollhållaren'], '4 + MV mot 4 + MV · 35 × 40 m', fp, 'FÖRSVARSSPEL',
       plan(), [lab(t, t + 1.2, (8, 44), 'DUBBLA'), lab(tg, tg + 1.2, (72, 12), 'MÅL!')])
tva_mal()

# ============ svb410 Felvänd 1 mot 1 – tillbakaspel ger 2 mot 1 ============
d = Drill()
team(d, 'b', B, [(50, 90), (50, 62)], ['1', '2'])
team(d, 'r', R, [(50, 48), (84, 6)], ['1', '2'])
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7); d.carry(bb, 'b1', t, t + 0.4)
d.mv('r0', 0.6, 1.3, (50, 54)); d.mv('b0', 0.8, 1.8, (46, 78))
t = d.pas(bb, t + 0.4, rec(d, 'b0', t + 1.0), 0.6); tb = t
d.mv('b0', t, t + 1.1, (36, 54)); d.carry(bb, 'b0', t, t + 1.1)
d.mv('b1', tb - 0.4, t + 1.1, (64, 36)); d.mv('r0', t + 0.2, t + 1.2, (42, 46))
t = d.pas(bb, t + 1.1, rec(d, 'b1', t + 1.7), 0.6); d.mv('b1', t, t + 0.8, (52, 16)); d.carry(bb, 'b1', t, t + 0.8)
tg = shoot(d, bb, t + 0.85, (50, 3)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.6, rec(d, 'r1', tg + 0.6)); d.mv('r1', tg + 0.6, tg + 2.4, (70, 20)); d.carry(b2, 'r1', tg + 0.6, tg + 2.4)
tillbaka(d, tg + 0.5, tg + 2.2, [('b1', (50, 40)), ('b0', (40, 60)), ('r0', (50, 60))])
fp = [(0, 'X2 står felvänd', 'O1 pressar tätt bakom.'),
      (tb - 0.4, 'Tillbakaspel till X1', 'Nu blir det två mot en.'),
      (tb + 1.0, 'X2 vänder ut', 'Bli spelbar framåt.'),
      (tg - 0.2, 'Mål i konmålet!', 'Övningen vänder.')]
finish(d, 'svb410', 'felvand-1-mot-1-tva-mot-en-of-svb410', ['Felvänd 1 mot 1', 'Tillbakaspel ger 2 mot 1'], '1 + 1 mot 1 · 20 × 10 m', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('cone', 44, 7), ('cone', 56, 7), ('cone', 44, 93), ('cone', 56, 93)], [lab(tb, tb + 1.2, (24, 80), '2 MOT 1'), lab(tg, tg + 1.2, (70, 12), 'MÅL!')])

# ============ svb52 Överlappning med avslut – försvararen kontrar ============
d = Drill()
d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(66, 80), (66, 60), (62, 94), (74, 94)], ['1', '2', '3', '4'])
team(d, 'r', R, [(58, 36)], ['1'])
bb = d.newball(rec(d, 'b0', 0))
t = d.pas(bb, 0.4, rec(d, 'b1', 1.1), 0.7); d.mv('b1', t, t + 1.0, (56, 46)); d.carry(bb, 'b1', t, t + 1.0)
d.mv('r0', 0.8, 2.0, (54, 38)); d.mv('b0', 0.8, 2.0, (78, 52)); d.mv('b0', 2.0, 2.8, (78, 30))
t = d.pas(bb, t + 1.05, rec(d, 'b0', 2.8), 2.8 - t - 1.05); d.mv('b0', t, t + 0.4, (76, 22)); d.carry(bb, 'b0', t, t + 0.4)
d.mv('b1', 2.2, 3.3, (52, 20)); t = d.pas(bb, t + 0.45, rec(d, 'b1', t + 0.95), 0.5)
d.mv('m2', t - 0.6, t, (54, 7)); tg = shoot(d, bb, t + 0.05, (43, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.5, rec(d, 'm2', tg + 0.5)); d.mv('r0', tg, tg + 0.8, (50, 30))
t = d.pas(b2, tg + 0.8, rec(d, 'r0', tg + 1.5), 0.7); d.mv('r0', t, t + 2.8, (26, 86)); d.carry(b2, 'r0', t, t + 2.8)
tillbaka(d, tg + 0.5, tg + 2.4, [('b0', (62, 94)), ('b1', (74, 94)), ('b2', (66, 80)), ('b3', (66, 60))])
fp = [(0, 'X2 utmanar O1', 'X1 överlappar.'),
      (2.0, 'Passa till överlapparen', 'Överlappa i fart.'),
      (tg - 0.6, 'Tillbaka till X2 – avslut', 'Passa i rätt ögonblick.'),
      (tg + 0.6, 'Försvararen kontrar', 'Mot konmålet vid mittlinjen.')]
finish(d, 'svb52', 'overlappning-avslut-forsvararen-kontrar-of-svb52', ['Överlappning med avslut', 'Försvararen kontrar'], '2 mot 1 + MV · 45 × 40 m', fp, 'AVSLUT',
       [('box', *BXF), ('cone', 20, 92), ('cone', 32, 92)], [lab(2.0, 3.0, (90, 44), 'ÖVERLAPP'), lab(tg, tg + 1.0, (30, 12), 'MÅL!'), lab(tg + 1.4, tg + 3.0, (12, 70), 'KONTRA')])
ett_mal(0)

if __name__ == "__main__": render(C, sys.argv)
