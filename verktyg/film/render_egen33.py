# Övningsfabrikens egna versioner, omgång 33. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)

def kedja(d, b, t, steps, fly=0.75, hold=0.35):
    arr = []
    for pid, mvp in steps:
        if mvp: d.mv(pid, t - 0.3, t + 0.5, mvp)
        t = d.pas(b, t, rec(d, pid, t + fly), fly); arr.append(t)
        d.carry(b, pid, t, t + hold); t += hold
    return arr

# ============ svb59877 Spel i vinklar ============
d = Drill(); BX = (32, 10, 68, 90)
team(d, 'p', B, [(38, 82), (62, 66), (38, 50), (62, 34), (50, 18)], [''] * 5)
bb = d.newball(rec(d, 'p0', 0))
arr = kedja(d, bb, 0.4, [('p1', (60, 70)), ('p2', (40, 54)), ('p3', (60, 38)), ('p4', (40, 20)), ('p3', (62, 30)), ('p2', (52, 46))])
fp = [(0, 'Spela i vinkel – aldrig rakt', 'Tre korridorer i sidled.'),
      (arr[1], 'Snett framåt eller snett bakåt', 'Inte i samma korridor.'),
      (arr[3], 'Högst två tillslag', 'Tänk före.'),
      (arr[5] - 0.3, 'Tillbaka till passaren räknas inte', 'Räkna i följd.')]
finish(d, 'svb59877', 'spel-i-vinklar-tva-tillslag-of-svb59877', ['Spel i vinklar', 'Högst två tillslag'], '5 spelare · 25 × 15 m · rutor 5 × 5', fp, 'PASSNING',
       [('box', *BX), ('line', [(44, 10), (44, 90)]), ('line', [(56, 10), (56, 90)])] + [('line', [(32, y), (68, y)]) for y in (26, 42, 58, 74)], counter(arr, (80, 14), ''))

# ============ svb59883 Spel i korridorer – överflyttning ============
d = Drill()
d.p('m', 'MV', MVC, (50, 6))
team(d, 'b', B, [(22, 60), (38, 70), (62, 70), (78, 58), (44, 40), (60, 36)], [''] * 6); team(d, 'r', R, [(30, 30), (44, 26), (58, 26), (70, 30)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', (36, 66)), ('b4', (46, 46)), ('b2', (64, 62)), ('b3', (82, 46))])
d.mv('r0', 0.6, 2.0, (28, 40)); d.mv('r3', arr[2], arr[3] + 0.5, (76, 34))
t = arr[-1]; d.mv('b3', t + 0.05, t + 1.0, (82, 20)); d.carry(bb, 'b3', t + 0.05, t + 1.0); t += 1.0
d.mv('b5', t - 0.6, t + 0.6, (54, 16)); t = d.pas(bb, t + 0.05, rec(d, 'b5', t + 0.8), 0.75)
d.mv('m', t, t + 0.4, (46, 8)); tg = shoot(d, bb, t + 0.05, (56, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Anfall i överläge', 'En passning per korridor.'),
      (arr[1] - 0.2, 'Flytta bollen mellan korridorerna', 'Bredd på båda kanterna.'),
      (arr[3] - 0.3, 'Från vänster kant till höger', 'Överflyttning.'),
      (tg - 0.2, 'Mål efter överflyttning: 2 poäng', 'Bollförlust: återerövra.')]
finish(d, 'svb59883', 'korridorer-overflyttning-tva-poang-of-svb59883', ['Spel i korridorer', 'Två poäng efter överflyttning'], 'Anfall i överläge · MV · 2/3 plan', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)] + [('line', [(x, 4), (x, 96)]) for x in (30, 43, 57, 70)], [lab(tg, tg + 1.2, (22, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb59884 Matchspel stor plan – spelvändning ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(24, 78), (40, 82), (60, 82), (76, 78), (30, 60), (50, 62), (70, 58), (22, 40), (50, 36), (78, 40)], [''] * 10)
team(d, 'r', R, [(28, 68), (44, 70), (58, 70), (72, 66), (36, 50), (52, 48), (66, 48), (30, 24), (50, 20), (70, 24)], [''] * 10)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', None), ('b2', None), ('b3', (80, 72)), ('b9', (82, 30))], fly=0.7, hold=0.3)
d.mv('r3', 0.6, 2.0, (36, 66)); d.mv('r9', arr[2], arr[3] + 0.3, (76, 28))
t = arr[-1]; d.mv('b8', t - 0.5, t + 0.7, (52, 16)); t = d.pas(bb, t + 0.05, rec(d, 'b8', t + 0.85), 0.8)
d.mv('m2', t, t + 0.4, (46, 7)); tg = shoot(d, bb, t + 0.05, (56, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Matchspel på stor plan', 'Vanliga matchregler.'),
      (arr[1], 'Vänd spelet när en sida stängs', 'Via backlinjen.'),
      (arr[3] - 0.3, 'Bredd på andra kanten', 'Tålamod.'),
      (tg - 0.2, 'Mål efter spelvändning: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb59884', 'matchspel-stor-plan-spelvandning-of-svb59884', ['Matchspel på stor plan', 'Spelvändning ger dubbelt'], 'Lag mot lag · fullstor plan', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tg, tg + 1.2, (72, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb60098 Flytta över i korridorer ============
d = Drill(); BX = (22, 14, 78, 86)
team(d, 'b', B, [(28, 80), (42, 80), (58, 80), (72, 80)], [''] * 4); team(d, 'u', B, [(28, 20), (42, 20), (58, 20), (72, 20)], [''] * 4)
team(d, 'r', R, [(36, 50), (50, 50), (64, 50)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0)); t = 0.4; tt = []
for pid in ['b1', 'b2', 'b3']:
    t = d.pas(bb, t, rec(d, pid, t + 0.7), 0.7); tt.append(t); d.carry(bb, pid, t, t + 0.4); t += 0.45
d.mv('r0', 0.8, 2.0, (44, 50)); d.mv('r1', 0.9, 2.2, (56, 50)); d.mv('r2', 1.0, 2.4, (66, 50))
d.mv('r2', 2.4, 3.6, (68, 50))
t = d.pas(bb, t, rec(d, 'b2', t + 0.7), 0.7); d.carry(bb, 'b2', t, t + 0.4); t += 0.45; d.mv('r1', t - 1.0, t, (54, 50))
t = d.pas(bb, t, rec(d, 'b0', t + 0.9), 0.9); d.carry(bb, 'b0', t, t + 0.4); t += 0.45; d.mv('r0', t - 0.8, t + 0.4, (38, 50))
t = d.pas(bb, t, rec(d, 'u0', t + 1.5), 1.5); tp = t                                                       # rak passning i vänstra korridoren
t = catch(d, bb, tp, 'u0', 0.5)
fp = [(0, 'Spela över till andra laget', 'Rak passning i samma korridor.'),
      (tt[1], 'Försvararna flyttar över', 'Kort avstånd i lagdelen.'),
      (tp - 1.6, 'Korridoren öppnas – spela', 'Minst två tillslag.'),
      (tp, 'Överspelning: 1 poäng', 'Brytning: poäng till försvararna.')]
finish(d, 'svb60098', 'flytta-over-korridorer-forst-fem-of-svb60098', ['Flytta över i korridorer', 'Först till fem'], '4 + 4 mot 3 · 25 × 25 m · fem korridorer', fp, 'FÖRSVARSSPEL',
       [('box', *BX)] + [('line', [(x, 14), (x, 86)]) for x in (33.2, 44.4, 55.6, 66.8)], [lab(tp, tp + 1.2, (14, 20), '+1')])

# ============ svb60101 Korridorspel – en försvarare faller ner ============
d = Drill()
d.p('m', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 82), (50, 84), (70, 82), (36, 56), (64, 54), (50, 62)], [''] * 6); team(d, 'r', R, [(50, 74), (40, 50), (60, 48), (50, 42)], [''] * 4)
bb = d.newball(rec(d, 'b1', 0))
arr = kedja(d, bb, 0.4, [('b0', (28, 78)), ('b3', (30, 58)), ('b4', (66, 58))])
d.mv('r0', 0.6, 1.6, (38, 76)); d.mv('r1', arr[1] - 0.4, arr[1] + 0.4, (34, 50)); d.mv('r2', arr[2] - 0.6, arr[2] + 0.2, (62, 50))
t = arr[-1]; d.mv('b5', t - 0.4, t + 0.8, (56, 24)); t = d.pas(bb, t + 0.05, rec(d, 'b5', t + 0.9), 0.85); tz = t
d.mv('r3', tz - 0.4, tz + 0.6, (52, 20)); d.mv('m', tz, tz + 0.4, (54, 8)); tg = shoot(d, bb, tz + 0.1, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Tre zoner – överläge bakifrån', 'Minst två tillslag.'),
      (arr[1], 'Flytta bollen i sidled', 'Tills det öppnas.'),
      (tz - 0.6, 'Genom mittzonen – löp in', 'En försvarare får falla ner.'),
      (tg - 0.2, 'Avsluta under press', 'Bollvinst: kontra.')]
finish(d, 'svb60101', 'korridorspel-forsvarare-faller-of-svb60101', ['Korridorspel', 'En försvarare faller ner'], 'Zoner och korridorer · MV · planhalva', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])] + [('line', [(x, 4), (x, 96)]) for x in (30, 70)], [lab(tz, tz + 1.0, (76, 22), 'FALLER NER')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb60132 Matchspel stor plan – hög bollvinst ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'r', R, [(24, 22), (40, 18), (60, 18), (76, 22), (30, 40), (50, 38), (70, 40), (24, 60), (50, 62), (76, 60)], [''] * 10)
team(d, 'b', B, [(28, 30), (46, 28), (62, 30), (74, 34), (36, 48), (54, 50), (68, 52), (30, 70), (50, 74), (70, 70)], [''] * 10)
bb = d.newball(rec(d, 'r1', 0))
d.mv('b1', 0.3, 1.2, (44, 22)); d.mv('b2', 0.3, 1.2, (60, 24))
t = d.pas(bb, 0.6, rec(d, 'r2', 1.3), 0.7); d.mv('b2', 1.0, 1.6, (58, 20)); d.carry(bb, 'r2', t, t + 0.3)
d.mv('b6', t - 0.4, t + 0.5, (72, 26)); t = d.pas(bb, t + 0.35, rec(d, 'b6', t + 0.85), 0.5); tw = t            # bollvinst
d.carry(bb, 'b6', tw, tw + 0.3); d.mv('b5', tw - 0.3, tw + 0.6, (56, 22)); t = d.pas(bb, tw + 0.35, rec(d, 'b5', tw + 1.0), 0.65)
d.mv('m2', t, t + 0.4, (46, 7)); tg = shoot(d, bb, t + 0.05, (56, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Matchspel på stor plan', 'Pressa tillsammans.'),
      (0.9, 'Styr mot kanten', 'Stäng mitten.'),
      (tw - 0.2, 'Bollvinst högt upp', 'Spela framåt direkt.'),
      (tg - 0.2, 'Mål inom tre passningar: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb60132', 'matchspel-stor-plan-hog-bollvinst-of-svb60132', ['Matchspel på stor plan', 'Hög bollvinst ger dubbelt'], 'Lag mot lag · fullstor plan', fp, 'FÖRSVARSSPEL',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tw, tw + 0.9, (86, 30), 'VUNNEN'), lab(tg, tg + 1.2, (24, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb60488 Kontring med uppflyttning – sex sekunder ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 80), (50, 84), (70, 80), (40, 70), (36, 50), (64, 50)], ['', '', '', '', 'FW', 'FW'])
team(d, 'r', R, [(36, 22), (50, 18), (64, 22), (50, 30)], [''] * 4)
bb = d.newball(rec(d, 'b1', 0))
arr = kedja(d, bb, 0.4, [('b0', (28, 76)), ('b3', (42, 72)), ('b2', (72, 76))])
t = arr[-1]; d.mv('b5', t - 0.4, t + 0.4, (62, 54)); t = d.pas(bb, t + 0.05, rec(d, 'b5', t + 0.8), 0.75); tu = t
for pid, q in [('b4', (40, 24)), ('b5', (64, 30)), ('b3', (46, 36)), ('b2', (70, 40)), ('b0', (32, 56)), ('b1', (52, 60))]:
    d.mv(pid, tu + 0.1, tu + 1.8, q)
d.carry(bb, 'b5', tu, tu + 1.8); t = d.pas(bb, tu + 1.85, rec(d, 'b4', tu + 2.5), 0.65)
d.mv('m2', t, t + 0.4, (46, 7)); tg = shoot(d, bb, t + 0.05, (56, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Tre passningar på egen halva', 'Sedan uppspel.'),
      (tu - 0.6, 'Uppspel på forwarden', 'Vänd eller lägg av.'),
      (tu + 0.4, 'Fyra framåt – två flyttar upp', 'Avslut inom sex sekunder.'),
      (tg - 0.2, 'Avslut!', 'Bollen till målvakten – vänd.')]
finish(d, 'svb60488', 'kontring-uppflyttning-sex-sek-of-svb60488', ['Kontring med uppflyttning', 'Avslut inom sex sekunder'], 'Två lag · 2 MV · 36 × 20 m · tre zoner', fp, 'KONTRING',
       [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])], countdown(tu, 6, (90, 50)))
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
