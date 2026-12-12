# Övningsfabrikens egna versioner, omgång 22. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)
BXQ = (14, 14, 86, 86)

def swap_rep(d, pid, a, before, after):
    """Färgbyte vid tiden a i båda repetitionerna av filmen."""
    ph = C[-1]['phases']; i = [k for k, p in enumerate(ph) if p[1] == 'Ny repetition']
    if not i: color_at(idx(d, pid), lambda tt: after if tt >= a else before); return
    Lr = ph[i[0]][0]; O = ph[i[0] + 1][0]
    color_at(idx(d, pid), lambda tt: after if (a <= tt < Lr or tt >= a + O) else before)

# ============ svb307 Lek: tafatt – fri med bollen vid foten ============
d = Drill()
d.p('h0', '', R, (30, 28)); d.p('h1', '', R, (74, 74))
team(d, 'p', B, [(40, 46), (62, 36), (70, 56), (26, 70), (44, 66), (56, 80)], [''] * 6)
b1 = d.newball(rec(d, 'p0', 0)); b2 = d.newball(rec(d, 'p3', 0))
d.mv('h0', 0.4, 2.2, (54, 32)); t = d.pas(b1, 1.4, rec(d, 'p1', 2.3), 0.9); tf = t                                        # passningen räddar
d.mv('h0', t + 0.3, t + 1.8, (40, 60)); d.mv('p4', t + 0.5, t + 1.8, (40, 76)); d.mv('h0', t + 1.8, t + 2.4, (40, 70)); T1 = t + 2.4   # kullad
u = d.pas(b2, 1.0, rec(d, 'p5', 1.9), 0.9); u = d.pas(b2, u + 0.4, rec(d, 'p2', u + 1.4))
d.mv('h1', 0.6, 2.6, (66, 62)); d.mv('p4', T1 + 0.3, T1 + 1.6, (52, 70)); d.mv('h0', T1 + 0.3, T1 + 1.6, (30, 56))
d.mv('p0', T1 - 0.4, T1 + 0.6, (44, 40)); d.pas(b1, T1 + 0.3, rec(d, 'p0', T1 + 1.2), 0.9)
fp = [(0, 'Jägarna nuddar – övriga passar', 'Två fotbollar längs marken.'),
      (tf - 0.6, 'Passa till den som är jagad', 'Sulan på bollen – fri.'),
      (T1 - 0.5, 'Utan boll kan man kullas', 'Titta upp hela tiden.'),
      (T1 + 0.1, 'Kullad – ny jägare', 'Jägaren blir vanlig spelare.')]
finish(d, 'svb307', 'lek-tafatt-fri-med-bollen-b-of-svb307', ['Lek: tafatt', 'Fri med bollen vid foten'], 'Alla barn · två jägare · två fotbollar', fp, 'LEK',
       [('box', *BXQ)], [lab(tf, tf + 1.0, (72, 28), 'FRI!'), lab(T1, T1 + 1.2, (26, 80), 'KULLAD')])
fc = factor(fp); swap_rep(d, 'p4', T1 * fc, B, R); swap_rep(d, 'h0', T1 * fc, R, B)

# ============ svb314 Målvakt: fånga avslut – fem i rad ============
d = Drill()
d.p('A', 'A', MVC, (50, 92)); d.p('B', 'B', MVC, (50, 8))
b = d.newball(rec(d, 'A', 0)); cnt = []; t = 0.5; who = ['B', 'A', 'B', 'A', 'B']
for k, pid in enumerate(who):
    t = d.pas(b, t, rec(d, pid, t + 1.1), 1.1); cnt.append(t); t = catch(d, b, t, pid, 0.6)
fp = [(0, 'A skjuter längs marken – B fångar', 'Händerna bakom bollen.'),
      (cnt[0] + 0.2, 'Varannan i midjehöjd', 'Korgen mot magen.'),
      (cnt[2] + 0.2, 'Ingen retur – håll fast', 'Kroppen bakom bollen.'),
      (cnt[4] - 0.2, 'Fem i rad: 1 poäng', 'Börja om vid retur.')]
finish(d, 'svb314', 'mv-fanga-avslut-fem-i-rad-of-svb314', ['Målvakt: fånga avslut', 'Fem i rad'], 'Två barn · två mål 5–8 m', fp, 'MÅLVAKT',
       [], counter(cnt, (84, 50), '') + [lab(cnt[0] - 1.0, cnt[0], (30, 30), 'MARKEN'), lab(cnt[1] - 1.0, cnt[1], (30, 70), 'MIDJEHÖJD'), lab(cnt[4], cnt[4] + 1.2, (50, 20), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb315 Målvakt: kasta sig från knä ============
d = Drill()
d.p('A', 'A', MVC, (50, 88)); d.p('B', 'B', B, (50, 50))
b = d.newball(rec(d, 'B', 0)); cnt = []; t = 0.5
for side in (42, 58, 42):
    d.mv('A', t + 0.4, t + 0.9, (side, 89)); t = d.pas(b, t, rec(d, 'A', t + 0.9), 0.9); cnt.append(t); t = catch(d, b, t, 'A', 0.5)
    d.mv('A', t, t + 0.6, (50, 88)); t = d.pas(b, t + 0.6, rec(d, 'B', t + 1.5), 0.9) + 0.3
fp = [(0, 'På knä – rak rygg', 'Skytten väljer sida.'),
      (cnt[0] - 0.4, 'Fall åt sidan och fånga', 'Inte bakåt.'),
      (cnt[1] - 0.4, 'Andra sidan', 'Båda händerna på bollen.'),
      (cnt[2] - 0.2, 'Räkna fångster av sex', 'Byt uppgift – slå rekordet.')]
finish(d, 'svb315', 'mv-kasta-sig-fran-kna-of-svb315', ['Målvakt: kasta sig från knä', 'Höger eller vänster'], 'Två barn · två mål 5–8 m', fp, 'MÅLVAKT',
       [], counter(cnt, (84, 70), '') + [lab(cnt[0] - 0.3, cnt[0] + 0.6, (30, 80), 'VÄNSTER'), lab(cnt[1] - 0.3, cnt[1] + 0.6, (72, 80), 'HÖGER')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb316 Spel 3 mot 3 med målvakter – räddningar ger poäng ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 70), (70, 66), (48, 46)], [''] * 3); team(d, 'r', R, [(40, 58), (62, 48), (36, 28)], [''] * 3)
b = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (52, 42)); t = d.pas(b, 0.4, rec(d, 'b2', 1.2)); d.mv('r1', t - 0.4, t + 0.5, (58, 44))
d.mv('b1', t - 0.6, t + 0.6, (70, 30)); t = d.pas(b, t + 0.3, rec(d, 'b1', t + 1.2))
d.mv('m2', t - 0.2, t + 0.6, (58, 8)); ts = t + 0.3; t = d.pas(b, ts, rec(d, 'm2', ts + 0.8), 0.8); tr = t; t = catch(d, b, t, 'm2', 0.6)   # räddning
d.mv('r2', t - 0.6, t + 0.4, (28, 22)); t = d.pas(b, t + 0.1, rec(d, 'r2', t + 1.0), 0.9)
fp = [(0, 'Tre mot tre med målvakter', 'Skjut när du har läge.'),
      (ts - 0.8, 'Målvakten: grundposition', 'Stå på tå – kliv mot bollen.'),
      (tr - 0.1, 'Räddning: 1 poäng till målvakten', 'Kroppen bakom bollen.'),
      (tr + 0.8, 'Kasta ut snabbt', 'Till fri medspelare.')]
finish(d, 'svb316', 'spel-3-mot-3-raddning-poang-of-svb316', ['Spel 3 mot 3 med målvakter', 'Räddningar ger poäng'], '2 MV · 3 mot 3 · 25 × 20 m', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BXF)], [lab(tr, tr + 1.2, (74, 12), '+1 MV')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb317 Målvakt: skott och räddning – två tillslag ============
d = Drill()
d.p('A', 'A', MVC, (50, 92)); d.p('B', 'B', MVC, (50, 8))
b = d.newball(rec(d, 'A', 0))
d.mv('A', 0.4, 1.4, (50, 72)); d.carry(b, 'A', 0.4, 1.4); t1 = 0.9                                                         # tillslag 1
d.mv('B', 1.2, 1.7, (46, 9)); t = d.pas(b, 1.5, rec(d, 'B', 2.4), 0.9); tr = t; t = catch(d, b, t, 'B', 0.5)               # räddning
d.mv('A', tr - 0.6, tr + 1.0, (50, 92))
d.mv('B', t, t + 1.0, (50, 28)); d.carry(b, 'B', t, t + 1.0); d.mv('A', t + 0.8, t + 1.4, (55, 93))
tg = shoot(d, b, t + 1.1, (40, 101)); hide(d, b, tg + 0.3); d.mv('B', tg, tg + 1.2, (50, 8))
fp = [(0, 'Tillslag 1: spela fram bollen', 'Titta upp.'),
      (1.3, 'Tillslag 2: skott', 'Högst två tillslag.'),
      (tr - 0.1, 'Räddning: 1 poäng till målvakten', 'Kliv fram och gör dig stor.'),
      (tg - 0.2, 'Mål: 1 poäng till skytten', 'Snabbt tillbaka i målet.')]
finish(d, 'svb317', 'mv-skott-raddning-tva-tillslag-of-svb317', ['Målvakt: skott och räddning', 'Två tillslag'], 'Två barn · två mål 14–18 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(t1, t1 + 0.8, (66, 76), '1'), lab(1.5, 2.2, (66, 66), '2'), lab(tr, tr + 1.2, (70, 14), '+1 MV'), lab(tg, tg + 1.2, (70, 88), '+1')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb318 Målvakt: fånga djupledspassningen i farten ============
d = Drill(); BX = (20, 8, 80, 92)
d.p('d0', '', B, (30, 74)); d.p('r0', '', MVC, (44, 56)); d.p('d1', '', B, (70, 42)); d.p('r1', '', MVC, (58, 26))
b0 = d.newball(rec(d, 'd0', 0)); b1 = d.newball(rec(d, 'd1', 0))
d.mv('d0', 0.3, 1.2, (32, 66)); d.carry(b0, 'd0', 0.3, 1.2); d.mv('r0', 1.2, 2.8, (46, 26)); t = d.pas(b0, 1.5, rec(d, 'r0', 2.8), 1.3); tc = t
t = catch(d, b0, t, 'r0', 0.6); d.mv('r0', t, t + 1.0, (38, 18)); d.carry(b0, 'r0', t, t + 1.0); d.mv('d0', 1.6, 3.2, (36, 52))
d.mv('d1', 2.0, 2.9, (68, 52)); d.carry(b1, 'd1', 2.0, 2.9); d.mv('r1', 2.9, 4.5, (64, 74)); u = d.pas(b1, 3.2, rec(d, 'r1', 4.5), 1.3)
u = catch(d, b1, u, 'r1', 0.6); d.mv('r1', u, u + 1.0, (70, 82)); d.carry(b1, 'r1', u, u + 1.0)
fp = [(0, 'Hälften driver – hälften utan boll', 'Gult: utan boll.'),
      (1.2, 'Ropa namnet – passa framför', 'Djupledspassning i farten.'),
      (tc - 0.2, 'Fånga med båda händerna', 'Målvaktsgrepp.'),
      (u - 0.4, 'Lägg ner och driv vidare', 'Den som passade blir utan boll.')]
finish(d, 'svb318', 'mv-fanga-djupledspass-of-svb318', ['Målvakt: fånga djupledspassningen', 'I farten'], 'Alla barn · halva med boll · 15–20 × 25–30 m', fp, 'MÅLVAKT',
       [('box', *BX)], [lab(tc, tc + 1.0, (60, 20), 'FÅNGA')])

# ============ svb319 2 mot 1 med målvakt – väggpass ger dubbelt ============
d = Drill()
d.p('D', 'D', MVC, (50, 6)); d.p('A', 'A', B, (36, 66)); d.p('Bb', 'B', B, (64, 60)); d.p('C', 'C', R, (50, 44)); d.p('Am', '', MVC, (50, 94))
b = d.newball(rec(d, 'A', 0))
d.mv('A', 0.3, 1.0, (40, 58)); d.carry(b, 'A', 0.3, 1.0); d.mv('C', 0.6, 1.2, (44, 50))
t = d.pas(b, 1.1, rec(d, 'Bb', 1.8), 0.7); d.mv('A', 1.2, 2.4, (40, 32)); tw = t                                           # vägg
t = d.pas(b, t + 0.05, rec(d, 'A', 2.6), 0.7); d.mv('C', t - 0.6, t + 0.4, (48, 40))
d.mv('D', t, t + 0.5, (46, 12)); tg = shoot(d, b, t + 0.3, (56, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'A och B mot C – D i mål', 'Spela er fram till friläge.'),
      (tw - 0.5, 'Väggpassning förbi försvararen', 'Spring direkt efter passningen.'),
      (tg - 0.3, 'Mål efter vägg: 2 poäng', 'Övriga mål: 1 poäng.'),
      (tg + 0.4, 'Sedan vänder övningen', 'C och D anfaller, A i mål.')]
finish(d, 'svb319', 'tva-mot-en-mv-vagg-dubbelt-of-svb319', ['2 mot 1 med målvakt', 'Väggpass ger dubbelt'], 'Fyra barn · 20 × 15 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BXF)], [lab(tw, tw + 0.9, (78, 56), 'VÄGG'), lab(tg, tg + 1.2, (72, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
