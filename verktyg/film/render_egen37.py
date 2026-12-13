# Övningsfabrikens egna versioner, omgång 37. Varje film visar VÅRT upplägg (se data/omgjorda.json).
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

def nedrakning(t0, t1, n, pos): return [lab(t0 + i, min(t0 + i + 1, t1 + 0.6), pos, str(n - i)) for i in range(int(t1 - t0) + 1)]
ZON = [('box', 34, 4, 66, 96), ('line', [(34, 34), (66, 34)]), ('line', [(34, 66), (66, 66)])]

# ============ svb40567 Återerövring i överläge – åtta sekunder ============
d = Drill()
team(d, 'b', B, [(40, 72), (60, 74), (42, 90), (58, 88)], [''] * 4); team(d, 'r', R, [(40, 10), (60, 12), (42, 26), (58, 28)], [''] * 4); d.p('rm', '', R, (50, 50))
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', None), ('b3', None), ('b2', None), ('b0', None), ('b1', (60, 72))], fly=0.55, hold=0.25)
t = arr[-1]; tp = d.pas(bb, t, rec(d, 'rm', t + 0.6), 0.6)
d.mv('rm', tp, tp + 0.5, (48, 47)); d.carry(bb, 'rm', tp, tp + 0.5); d.mv('b0', tp - 0.2, tp + 0.8, (42, 52))
tw = win(d, bb, 'b1', 'rm', tp + 0.5, lead=0.9)
d.mv('b1', tw, tw + 0.4, (53, 50)); d.carry(bb, 'b1', tw, tw + 0.4)
d.mv('r2', tw, tw + 0.7, (44, 28)); to = d.pas(bb, tw + 0.45, rec(d, 'r2', tw + 1.2), 0.75); d.carry(bb, 'r2', to, to + 0.4); hide(d, bb, to + 0.45)
for pid, q in [('b0', (40, 72)), ('b1', (60, 74)), ('rm', (50, 50)), ('r2', (42, 26))]: d.mv(pid, to + 0.3, to + 1.6, q)
fp = [(0, 'Fem passningar i egen zon', 'Sedan till motståndaren i mitten.'),
      (tp - 0.2, 'Pressa i överläge', 'Två på bollen.'),
      (tw - 0.1, 'Vinn bollen – passa över', 'Inom åtta sekunder.'),
      (to, 'Övningen vänder', 'För sent: poäng till mittspelaren.')]
finish(d, 'svb40567', 'ateroverring-overlage-atta-sek-of-svb40567', ['Återerövring i överläge', 'Åtta sekunder'], '4 + 4 + mittspelare · 36 × 15 m · tre zoner', fp, 'ÅTERERÖVRING',
       ZON, counter(arr, (80, 80), '') + nedrakning(tp, to, 8, (80, 50)))

# ============ svb40576 Återerövring i sista tredjedelen ============
d = Drill()
d.p('m', 'MV', MVC, (50, 5))
team(d, 'b', B, [(26, 40), (44, 44), (62, 42), (76, 36), (36, 24), (60, 22)], [''] * 6)
team(d, 'r', R, [(30, 30), (46, 32), (58, 30), (70, 26), (40, 16), (56, 14)], [''] * 6)
bb = d.newball(rec(d, 'm', 0))
d.mv('b1', 0.3, 1.2, (44, 47)); t = d.pas(bb, 0.4, rec(d, 'b1', 1.4), 1.0); d.carry(bb, 'b1', t, t + 0.35); t += 0.35
d.mv('r2', t - 0.4, t + 0.35, (54, 42)); tl = d.pas(bb, t, rec(d, 'r2', t + 0.4), 0.4)                       # brytning
d.mv('r2', tl, tl + 0.35, (56, 39)); d.carry(bb, 'r2', tl, tl + 0.35); d.mv('b1', tl, tl + 0.6, (50, 44))
tr = win(d, bb, 'b2', 'r2', tl + 0.4, lead=0.6)
d.mv('b2', tr, tr + 0.4, (62, 36)); d.carry(bb, 'b2', tr, tr + 0.4); d.mv('r2', tr, tr + 0.6, (52, 36)); t = tr + 0.4
d.mv('b5', t - 0.5, t + 0.5, (63, 18)); d.mv('r5', t - 0.3, t + 0.5, (54, 12)); t = d.pas(bb, t, rec(d, 'b5', t + 0.6), 0.6)
d.mv('m', t - 0.1, t + 0.35, (54, 6)); tg = shoot(d, bb, t + 0.05, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Målvakten spelar till lag 1', 'Lag 1 håller bollen.'),
      (tl - 0.2, 'Brytning – reagera direkt', 'Pressa tillsammans.'),
      (tr - 0.1, 'Tillbaka inom tre sekunder', 'Avsluta inom sju.'),
      (tg - 0.2, 'Mål efter snabb återerövring: 2 poäng', 'Lag 2: fem passningar och ut.')]
finish(d, 'svb40576', 'ateroverring-sista-tredjedel-dubbelt-of-svb40576', ['Återerövring i sista tredjedelen', 'Snabb vinst ger dubbelt'], '6 mot 6 + MV · planhalva', fp, 'ÅTERERÖVRING',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tl, tl + 0.8, (84, 46), '3'), lab(tl + 0.8, tr + 0.3, (84, 46), '2'), lab(tg, tg + 1.2, (24, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb40600 Matchspel – vinn tillbaka före mittlinjen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 72), (50, 74), (70, 72), (26, 52), (44, 50), (58, 52), (74, 54), (50, 30)], [''] * 8)
team(d, 'r', R, [(30, 22), (50, 18), (70, 22), (26, 38), (42, 36), (60, 36), (76, 38), (50, 62)], [''] * 8)
bb = d.newball(rec(d, 'b4', 0))
d.mv('b5', 0.3, 1.0, (58, 50)); t = d.pas(bb, 0.4, rec(d, 'b5', 1.1), 0.7); d.carry(bb, 'b5', t, t + 0.35); t += 0.35
d.mv('r5', t - 0.4, t + 0.4, (54, 40)); tl = d.pas(bb, t, rec(d, 'r5', t + 0.45), 0.45)
d.mv('r5', tl, tl + 0.4, (57, 38)); d.carry(bb, 'r5', tl, tl + 0.4); d.mv('b5', tl, tl + 0.6, (60, 44))
d.mv('b6', tl, tl + 1.1, (70, 42)); tw = d.pas(bb, tl + 0.45, rec(d, 'b6', tl + 1.1), 0.65)
d.mv('r6', tl, tl + 1.0, (78, 34)); d.carry(bb, 'b6', tw, tw + 0.4)
d.mv('b7', tw - 0.4, tw + 0.6, (56, 22)); t = d.pas(bb, tw + 0.4, rec(d, 'b7', tw + 1.0), 0.6)
d.mv('m2', t - 0.1, t + 0.35, (54, 6)); tg = shoot(d, bb, t + 0.05, (43, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Matchspel lag mot lag', 'Vanliga regler.'),
      (tl - 0.2, 'Bollförlust på deras planhalva', 'Pressa framåt – inte bakåt.'),
      (tw - 0.2, 'Vunnen före mittlinjen: 1 poäng', 'Stäng passningen framåt.'),
      (tg - 0.2, 'Anfall igen', 'Mål: 1 poäng till.')]
finish(d, 'svb40600', 'matchspel-vinn-tillbaka-fore-mittlinjen-of-svb40600', ['Matchspel lag mot lag', 'Vinn tillbaka före mittlinjen'], 'Lag mot lag · 2 MV · 70 × 55 m', fp, 'ÅTERERÖVRING',
       [('box', *BXF), ('line', [(16, 50), (84, 50)])], [lab(tw, tw + 1.0, (88, 42), '+1'), lab(tg, tg + 1.0, (24, 12), '+1')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb40603 Vinna yta efter bollvinst – sex sekunder ============
d = Drill(); BX = (32, 20, 68, 80)
team(d, 'b', B, [(38, 30), (62, 34), (40, 66), (60, 70)], [''] * 4); team(d, 'r', R, [(48, 44), (54, 58)], ['', ''])
d.p('o0', '', R, (62, 13)); d.p('o1', '', R, (38, 87))
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', None), ('b3', (60, 68))], fly=0.7)
t = arr[-1]; d.mv('r1', t - 0.4, t + 0.4, (50, 67)); tw = d.pas(bb, t, rec(d, 'r1', t + 0.45), 0.45)          # bollvinst
d.carry(bb, 'r1', tw, tw + 0.3); t = d.pas(bb, tw + 0.3, rec(d, 'o1', tw + 0.85), 0.55); d.carry(bb, 'o1', t, t + 0.3)
d.mv('r0', tw, tw + 1.4, (47, 73)); d.mv('b2', tw + 0.2, tw + 1.4, (42, 72)); t = d.pas(bb, t + 0.3, rec(d, 'r0', tw + 1.6), tw + 1.6 - t - 0.3)
d.mv('r0', t, t + 0.9, (50, 84)); d.carry(bb, 'r0', t, t + 0.9); tm = t + 0.6; hide(d, bb, t + 0.95)
for pid, q in [('r0', (48, 44)), ('r1', (54, 58)), ('b2', (40, 66)), ('b3', (60, 70))]: d.mv(pid, t + 1.0, t + 2.6, q)
fp = [(0, 'Anfallande laget håller bollen', 'Försvararna är färre i ytan.'),
      (tw - 0.2, 'Bollvinst – ut till kortsidan', 'Sex sekunder börjar.'),
      (tw + 0.9, 'Löp i djupled', 'Kortsidan får inte göra mål.'),
      (tm, 'Genom konmålet i tid: 2 poäng', 'För sent: 1 poäng.')]
finish(d, 'svb40603', 'vinna-yta-efter-bollvinst-sex-sek-of-svb40603', ['Vinna yta efter bollvinst', 'Sex sekunder'], 'Anfall mot försvar + 2 kortsidesspelare · 20 × 15 m', fp, 'KONTRING',
       [('box', *BX), ('cone', 44, 20), ('cone', 56, 20), ('cone', 44, 80), ('cone', 56, 80)], nedrakning(tw, tm, 6, (80, 50)) + [lab(tm, tm + 1.0, (66, 88), '+2')])

# ============ svb58342 Rävar och bönder – ta tillbaka bollen ============
d = Drill(); BX = (28, 20, 72, 80)
team(d, 'b', B, [(36, 30), (62, 32), (38, 68), (62, 66)], [''] * 4); d.p('r0', 'R', R, (50, 50))
K0, K1, K2, K3 = [d.newball(rec(d, p, 0)) for p in ('b0', 'b1', 'b2', 'b3')]
d.mv('b1', 0.3, 1.6, (56, 40)); d.carry(K1, 'b1', 0.3, 1.6); d.mv('b1', 1.8, 3.2, (64, 46)); d.carry(K1, 'b1', 1.8, 3.2)
d.mv('b3', 0.3, 1.7, (54, 60)); d.carry(K3, 'b3', 0.3, 1.7); d.mv('b3', 2.0, 3.4, (62, 56)); d.carry(K3, 'b3', 2.0, 3.4)
d.mv('b0', 0.3, 1.4, (42, 38)); d.carry(K0, 'b0', 0.3, 1.4)
d.mv('b2', 0.3, 1.5, (46, 64)); d.carry(K2, 'b2', 0.3, 1.5)
tt = win(d, K0, 'r0', 'b0', 1.6, lead=1.0)
d.mv('r0', tt, tt + 1.1, (33, 44)); d.carry(K0, 'r0', tt, tt + 1.1); d.mv('b0', tt + 0.1, tt + 0.9, (38, 42))
tb = win(d, K0, 'b0', 'r0', tt + 1.1, lead=0.5)
d.mv('b0', tb, tb + 0.6, (40, 36)); d.carry(K0, 'b0', tb, tb + 0.6); d.mv('r0', tb, tb + 0.5, (36, 50))
d.mv('b2', tb - 1.0, tb + 0.2, (42, 68)); d.carry(K2, 'b2', tb - 1.0, tb + 0.2)
t2 = win(d, K2, 'r0', 'b2', tb + 0.6, lead=0.8)
d.mv('r0', t2, t2 + 1.0, (25, 74)); d.carry(K2, 'r0', t2, t2 + 1.0); d.mv('b2', t2 + 0.1, t2 + 1.0, (32, 70)); tu = t2 + 1.0; hide(d, K2, tu + 0.3)
for pid, q in [('r0', (50, 50)), ('b2', (38, 68)), ('b0', (36, 30)), ('b1', (62, 32)), ('b3', (62, 66))]: d.mv(pid, tu + 0.4, tu + 2.2, q)
for K, p in [(K0, 'b0'), (K1, 'b1'), (K3, 'b3')]: d.carry(K, p, tu + 0.4, tu + 2.2)
fp = [(0, 'Alla bönder har en boll', 'Räven tar bollar och driver ut dem.'),
      (tt - 0.2, 'Räven tar bollen', 'Jaga direkt!'),
      (tb - 0.1, 'Tillbaka innan den är ute: 1 poäng', 'Skydda bollen med kroppen.'),
      (tu - 0.4, 'Ute – bonden blir räv', 'Titta upp – var är räven?')]
finish(d, 'svb58342', 'ravar-och-bonder-ta-tillbaka-of-svb58342', ['Rävar och bönder', 'Ta tillbaka bollen'], 'Bönder med boll + räv · 20 × 15 m', fp, 'LEK',
       [('box', *BX)], [lab(tb, tb + 1.0, (22, 36), '+1'), lab(tu, tu + 1.0, (22, 84), 'UTE')])

# ============ svb58343 1 mot 1 mot tre mål – med joker ============
d = Drill(); BX = (36, 14, 64, 86)
d.p('b', '', B, (50, 72)); d.p('r', '', R, (50, 40)); d.p('j', 'J', JK, (60, 58))
bb = d.newball(rec(d, 'b', 0))
d.mv('b', 0.3, 0.9, (50, 66)); d.carry(bb, 'b', 0.3, 0.9); d.mv('r', 0.3, 1.1, (50, 52))
d.mv('j', 0.6, 1.2, (58, 54)); t = d.pas(bb, 1.0, rec(d, 'j', 1.5), 0.5)
d.mv('b', 1.2, 2.0, (43, 46)); d.mv('r', 1.5, 2.1, (54, 50)); t = d.pas(bb, t + 0.25, rec(d, 'b', 2.1), 2.1 - t - 0.25)
d.mv('b', t, t + 0.9, (42, 24)); d.carry(bb, 'b', t, t + 0.9); d.mv('r', t + 0.2, t + 1.1, (50, 26))
tg = d.pas(bb, t + 0.95, (42, 12), 0.35); hide(d, bb, tg + 0.2)
for pid, q in [('b', (50, 72)), ('r', (50, 40)), ('j', (60, 58))]: d.mv(pid, tg + 0.4, tg + 1.7, q)
fp = [(0, '1 mot 1 med joker', 'Jokern spelar med bollhållaren.'),
      (1.0, 'Väggspel med jokern', '2 mot 1 i anfall.'),
      (t, 'Förbi – välj det öppna målet', 'Jokern får inte göra mål.'),
      (tg - 0.1, 'Mål!', 'Försvarare: styr mot ett mål.')]
finish(d, 'svb58343', 'en-mot-en-tre-mal-joker-of-svb58343', ['1 mot 1 mot tre mål', 'Med joker'], '1 mot 1 + joker · 10 × 15 m · tre konmål', fp, 'SMÅLAGSSPEL',
       [('box', *BX)] + [('cone', x + s, y) for x in (42, 50, 58) for s in (-2.5, 2.5) for y in (14, 86)], [lab(tg, tg + 1.0, (30, 14), 'MÅL')])

# ============ svb60660 Återerövring och skydda bakåt – två i mitten ============
d = Drill()
team(d, 'b', B, [(40, 72), (60, 74), (42, 90), (58, 88)], [''] * 4); team(d, 'r', R, [(40, 10), (60, 12), (42, 26), (58, 28)], [''] * 4)
d.p('m0', '', R, (42, 50)); d.p('m1', '', R, (58, 46))
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', None), ('b3', None), ('b2', None), ('b0', None), ('b1', (60, 72))], fly=0.55, hold=0.25)
t = arr[-1]; tp = d.pas(bb, t, rec(d, 'm1', t + 0.6), 0.6); d.mv('m1', tp, tp + 0.4, (58, 48)); d.carry(bb, 'm1', tp, tp + 0.4)
d.mv('b1', tp - 0.2, tp + 0.7, (60, 56)); d.mv('b3', tp, tp + 1.0, (50, 70))
d.mv('b0', tp - 0.1, tp + 0.9, (49, 49)); tw = d.pas(bb, tp + 0.45, rec(d, 'b0', tp + 0.95), 0.5)              # brytning på passningen
d.carry(bb, 'b0', tw, tw + 0.3); d.mv('m0', tw - 0.4, tw + 0.4, (40, 56))
d.mv('r3', tw, tw + 0.6, (56, 28)); to = d.pas(bb, tw + 0.3, rec(d, 'r3', tw + 1.05), 0.75); d.carry(bb, 'r3', to, to + 0.4); hide(d, bb, to + 0.45)
for pid, q in [('b0', (40, 72)), ('b1', (60, 74)), ('b3', (58, 88)), ('m0', (42, 50)), ('m1', (58, 46)), ('r3', (58, 28))]: d.mv(pid, to + 0.3, to + 1.7, q)
fp = [(0, 'Fem passningar i egen zon', 'Sedan till mittzonen.'),
      (tp - 0.2, 'Två motståndare i mitten', 'Pressa i överläge.'),
      (tw - 0.3, 'En skyddar bakåt', 'Stäng passningen tillbaka.'),
      (to - 0.2, 'Vunnen – passa över', 'Övningen vänder.')]
finish(d, 'svb60660', 'ateroverring-skydda-bakat-tva-i-mitten-of-svb60660', ['Återerövring och skydda bakåt', 'Två i mitten'], 'Lag mot lag + 2 i mittzonen · 36 × 15 m', fp, 'ÅTERERÖVRING',
       ZON, counter(arr, (80, 80), '') + [lab(tp + 0.6, tp + 1.6, (80, 66), 'SKYDDA BAKÅT')])

if __name__ == "__main__": render(C, sys.argv)
