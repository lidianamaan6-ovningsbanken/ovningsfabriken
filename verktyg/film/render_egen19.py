# Övningsfabrikens egna versioner, omgång 19. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

# ============ svb122273 Passningsstjärnan – vänd till ny sida ============
d = Drill(); BX = (30, 30, 70, 70)
d.p('T', '', B, (50, 24)); d.p('R', '', B, (76, 50)); d.p('Bo', '', B, (50, 76)); d.p('L', '', B, (24, 50))
d.p('m0', '', B, (44, 42)); d.p('m1', '', B, (56, 58)); d.p('m2', '', B, (56, 42))
b1 = d.newball(rec(d, 'm0', 0)); b2 = d.newball(rec(d, 'm1', 0))
t = d.pas(b1, 0.4, rec(d, 'T', 1.2)); d.mv('m0', 0.6, 1.6, (40, 26))                                                     # följ passningen
d.mv('m2', t - 0.4, t + 0.3, (52, 46)); t = d.pas(b1, t + 0.3, rec(d, 'm2', t + 1.0)); ti = t
d.mv('T', t - 0.6, t + 0.6, (44, 40)); d.mv('m0', t - 0.2, t + 0.6, (50, 24))
d.mv('m2', t + 0.1, t + 0.7, (56, 50)); d.carry(b1, 'm2', t + 0.1, t + 0.7); tv = t + 0.7                                 # vänd med sulan
t = d.pas(b1, tv + 0.1, rec(d, 'R', tv + 0.9)); d.mv('m2', t, t + 0.9, (70, 56))
u = d.pas(b2, 2.6, rec(d, 'L', 3.4)); d.mv('m1', 2.8, 3.8, (32, 60))
u = d.pas(b2, 3.9, rec(d, 'T', 4.7)); d.mv('L', 4.0, 5.0, (40, 52)); d.mv('m1', 4.2, 5.0, (24, 50))
fp = [(0, 'Passa ut – följ bollen', 'Byt plats med mottagaren.'),
      (ti - 0.3, 'In till den fria i mitten', 'Passa först när hen är redo.'),
      (tv - 0.5, 'Vänd med sulan till ny sida', 'Inte tillbaka dit bollen kom från.'),
      (u - 0.6, 'Två bollar hela tiden', 'Alltid minst en fri i mitten.')]
finish(d, 'svb122273', 'passningsstjarnan-vand-ny-sida-of-svb122273', ['Passningsstjärnan', 'Vänd till ny sida'], '3 i mitten + 4 ute · 15 × 15 m', fp, 'PASSNING',
       [('box', *BX), ('cone', 30, 30), ('cone', 70, 30), ('cone', 30, 70), ('cone', 70, 70)], [lab(tv - 0.3, tv + 0.7, (66, 40), 'VÄND')])

# ============ svb122267 Spel med fokus på avslut – direktavslut ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(30, 76), (70, 76), (36, 52), (64, 50), (24, 30), (52, 30)], [''] * 6)
team(d, 'r', R, [(40, 66), (60, 64), (44, 42), (64, 36), (34, 20), (62, 18)], [''] * 6)
b = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (34, 56)); t = d.pas(b, 0.4, rec(d, 'b2', 1.1)); d.mv('r2', t - 0.4, t + 0.5, (40, 48))
d.mv('b4', t - 0.4, t + 0.6, (20, 26)); t = d.pas(b, t + 0.3, rec(d, 'b4', t + 1.2)); d.mv('r4', t - 0.6, t + 0.4, (28, 22))
d.mv('b5', t - 0.6, t + 0.6, (46, 20)); d.mv('r5', t - 0.4, t + 0.6, (56, 18)); t = d.pas(b, t + 0.3, rec(d, 'b5', t + 1.0)); tp = t
d.mv('m2', t - 0.2, t + 0.3, (46, 6)); tg = shoot(d, b, t + 0.02, (56, -1)); hide(d, b, tg + 0.3)                         # direkt på första tillslaget
fp = [(0, 'Lag mot lag – sök avslutsläget', 'Spela framåt när det går.'),
      (tp - 1.4, 'Rätt timing in i ytan', 'Mot bollen – före försvararen.'),
      (tp - 0.2, 'Direktavslut: 2 poäng', 'Placera – inte bara hårt.'),
      (tg + 0.2, 'Övriga mål: 1 poäng', 'Försvar: täck skottlinjen.')]
finish(d, 'svb122267', 'spel-avslut-direktavslut-of-svb122267', ['Spel med fokus på avslut', 'Direktavslut ger dubbelt'], '6 + MV mot 6 + MV · Planhalva · Två mål', fp, 'AVSLUT',
       [('box', *BXF)], [lab(tp, tp + 0.8, (36, 14), 'DIREKT'), lab(tg, tg + 1.2, (70, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb122266 Possessionspel med kontring – åtta sekunder ============
d = Drill(); BX = (24, 30, 76, 70)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('s1', '', B, (50, 78)); d.p('s2', '', B, (50, 22))
d.p('q1', '', R, (64, 78)); d.p('q2', '', R, (34, 22))
team(d, 'x', B, [(32, 40), (68, 40), (32, 62), (68, 62)], [''] * 4); team(d, 'o', R, [(46, 48), (56, 58), (52, 38), (42, 60)], [''] * 4)
b = d.newball(rec(d, 'x0', 0))
t = d.pas(b, 0.4, rec(d, 'x1', 1.3), 0.9); d.mv('o2', 0.6, 1.4, (60, 40))
t = d.pas(b, t + 0.3, rec(d, 's2', t + 1.1)); d.mv('o0', t - 0.4, t + 0.4, (48, 42))
t = d.pas(b, t + 0.3, rec(d, 'x0', t + 1.1)); d.mv('o1', t - 0.2, t + 0.6, (52, 52))
tl = d.pas(b, t + 0.3, rec(d, 'o1', t + 0.8), 0.5)                                                                       # bollvinst
d.mv('q2', tl - 0.2, tl + 0.6, (36, 26)); t = d.pas(b, tl + 0.2, rec(d, 'q2', tl + 1.1)); d.mv('o1', tl + 0.2, tl + 1.6, (48, 24))
d.mv('q2', t + 0.1, t + 1.0, (40, 12)); d.carry(b, 'q2', t + 0.1, t + 1.0); d.mv('m2', t + 0.4, t + 1.0, (46, 5))
tg = shoot(d, b, t + 1.0, (44, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Blått håller bollen i mittzonen', 'Understöd utanför kortsidorna.'),
      (tl - 1.0, 'Rött jagar', 'Vinn bollen i ytan.'),
      (tl, 'Bollvinst – kontra direkt!', 'Första passningen framåt.'),
      (tg - 0.3, 'Mål inom åtta sekunder: 2 poäng', 'Sedan vänder övningen.')]
finish(d, 'svb122266', 'possession-kontring-atta-sek-of-svb122266', ['Possessionspel med kontring', 'Kontra på åtta sekunder'], '2 MV · 4 + 2 mot 4 + 2 · Mittzon 20 × 20 m', fp, 'KONTRING',
       [('box', *BXF), ('box', *BX)], [lab(tl, tl + 1.0, (60, 46), 'KONTRA!'), lab(tg, tg + 1.2, (64, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb122219 Inläggsspel – rensning ger försvaret poäng ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('j1', 'J', JK, (9, 50)); d.p('j2', 'J', JK, (91, 50))
team(d, 'b', B, [(36, 62), (64, 60), (40, 30), (60, 34)], [''] * 4); team(d, 'r', R, [(46, 70), (32, 40), (52, 22), (70, 26)], [''] * 4)
b = d.newball(rec(d, 'b0', 0))
d.mv('j1', 0.2, 1.2, (9, 40)); t = d.pas(b, 0.4, rec(d, 'j1', 1.4), 1.0); d.mv('r1', t - 0.4, t + 0.4, (28, 38))
d.mv('j1', t + 0.1, t + 0.6, (9, 30)); d.carry(b, 'j1', t + 0.1, t + 0.6); tc = t + 0.6                               # två tillslag
d.mv('b2', tc - 0.4, tc + 0.6, (46, 18)); d.mv('r2', tc - 0.2, tc + 0.6, (44, 16)); t = d.pas(b, tc + 0.1, rec(d, 'r2', tc + 1.0), 0.9); tr = t
d.mv('r3', t - 0.6, t + 0.4, (78, 30)); t = d.pas(b, t + 0.05, rec(d, 'r3', t + 0.9), 0.85)                               # rensning ut
fp = [(0, 'Joker på varje långsida', 'Får inte pressas – högst två tillslag.'),
      (tc - 0.4, 'Inlägget kommer', 'Försvar: se både boll och motståndare.'),
      (tr - 0.4, 'Attackera bollen', 'Före anfallaren.'),
      (tr + 0.1, 'Rensning ut ur ytan: 1 poäng', 'Högt, brett och långt.')]
finish(d, 'svb122219', 'inlaggsspel-rensning-poang-of-svb122219', ['Inläggsspel', 'Rensning ger försvaret poäng'], '2 MV · lag mot lag + 2 jokrar · Dubbla straffområden', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BXF)], [lab(tr, tr + 1.2, (60, 12), '+1 FÖRSVAR')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb122218 Avslut med återerövring – vinn tillbaka högt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(30, 72), (70, 70), (50, 60), (36, 32), (64, 30)], [''] * 5)
team(d, 'r', R, [(42, 70), (60, 76), (30, 36), (70, 36), (50, 22)], [''] * 5)
b = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (52, 58)); t = d.pas(b, 0.4, rec(d, 'b2', 1.2)); d.mv('r0', t - 0.4, t + 0.6, (46, 64))
d.mv('b2', t + 0.1, t + 0.6, (54, 54)); d.carry(b, 'b2', t + 0.1, t + 0.6)
d.mv('m2', t + 0.6, t + 1.6, (54, 6)); ts = t + 0.7; t = d.pas(b, ts, rec(d, 'm2', ts + 1.3), 1.3)                      # skott från egen halva – räddning
d.mv('r3', t - 0.6, t + 0.4, (76, 30)); d.mv('b2', ts + 0.2, ts + 2.4, (66, 40)); t = d.pas(b, t + 0.5, rec(d, 'r3', t + 1.4))
d.mv('b4', t - 0.6, t + 0.4, (72, 28)); tw = t + 0.5; d.carry(b, 'r3', t, tw - 0.1); t = d.pas(b, tw - 0.1, rec(d, 'b4', tw + 0.2), 0.3)
d.carry(b, 'b4', t, t + 0.4)
fp = [(0, 'Överläge på egen halva', 'Avsluta från egen planhalva.'),
      (ts - 0.2, 'Avslut – följ upp direkt', 'Spring in på motståndarnas halva.'),
      (tw - 1.2, 'Närmaste spelare pressar', 'Stäng passningar bakåt.'),
      (tw - 0.1, 'Vinn tillbaka inom 5 s: 1 poäng', 'Högt upp i planen.')]
finish(d, 'svb122218', 'avslut-aterovring-hogt-of-svb122218', ['Avslut med återerövring', 'Vinn tillbaka högt'], '2 MV · 3 + 2 per halva · Dubbla straffområden', fp, 'ÅTERERÖVRING',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(ts, ts + 1.0, (70, 56), 'SKOTT'), lab(tw, tw + 1.2, (80, 18), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb122210 Possessionspel i överläge – via målvakten ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'x', B, [(24, 70), (76, 70), (50, 56), (24, 34), (76, 34), (50, 22)], [''] * 6); team(d, 'o', R, [(40, 64), (60, 46), (42, 32)], [''] * 3)
b = d.newball(rec(d, 'x2', 0)); cnt = []; t = 0.4
for pid, opid, opos in [('x0', 'o0', (32, 68)), ('m1', 'o0', (40, 80)), ('x1', 'o1', (66, 60)), ('x4', 'o1', (66, 42)), ('x5', 'o2', (48, 28)), ('m2', 'o2', (46, 16)), ('x3', 'o2', (34, 28))]:
    d.mv(opid, t, t + 0.8, opos); t = d.pas(b, t, rec(d, pid, t + 1.0)); cnt.append(t); t += 0.3
fp = [(0, 'Sex mot tre – målvakt på varje kortsida', 'Gör ytan stor.'),
      (cnt[1] - 0.3, 'Använd målvakten', 'Minst en passning via målvakt.'),
      (cnt[4], 'Tio i rad: 1 poäng', 'Återerövra direkt vid bolltapp.'),
      (cnt[6] - 0.2, 'Rött: driv ut genom kortsidan', 'Det ger 1 poäng.')]
finish(d, 'svb122210', 'possession-overlage-via-mv-of-svb122210', ['Possessionspel i överläge', 'Via målvakten'], '6 + 2 MV mot 3 · 20 × 15 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], counter(cnt, (92, 50), '') + [lab(cnt[1], cnt[1] + 1.0, (70, 90), 'VIA MV')])

# ============ svb48743 Spel 7 mot 7 med offside – djupledslöpning ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(30, 78), (70, 78), (40, 56), (62, 54), (30, 36), (64, 34)], [''] * 6)
team(d, 'r', R, [(44, 68), (58, 64), (40, 44), (60, 42), (36, 26), (62, 26)], [''] * 6)
b = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (38, 60)); t = d.pas(b, 0.4, rec(d, 'b2', 1.1)); d.mv('r2', t - 0.4, t + 0.5, (40, 50))
d.mv('b3', t - 0.4, t + 0.4, (60, 52)); t = d.pas(b, t + 0.3, rec(d, 'b3', t + 1.0)); tr = t
d.mv('b5', t - 0.4, t + 0.3, (64, 28)); d.mv('b5', t + 0.3, t + 1.4, (54, 12)); d.mv('r5', t + 0.3, t + 1.4, (58, 18))   # löp på passningen
t = d.pas(b, t + 0.3, rec(d, 'b5', t + 1.4), 1.1); tp = t
d.mv('m2', t - 0.2, t + 0.3, (52, 6)); tg = shoot(d, b, t + 0.3, (44, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Spel 7 mot 7 med offside', 'Backlinjen håller linjen.'),
      (tr - 0.4, 'Löp på passningen – inte före', 'Böj löpningen längs linjen.'),
      (tp - 0.3, 'Mottagning bakom linjen: 1 poäng extra', 'Utan offside.'),
      (tg - 0.1, 'Mål: 1 poäng', 'Byt spelare varje minut.')]
finish(d, 'svb48743', 'spel-7-mot-7-offside-djupled-of-svb48743', ['Spel 7 mot 7 med offside', 'Timad djupledslöpning'], '6 + MV mot 6 + MV · 54 × 24 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], [lab(tp, tp + 1.0, (74, 14), 'INTE OFFSIDE'), lab(tg, tg + 1.2, (30, 14), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
