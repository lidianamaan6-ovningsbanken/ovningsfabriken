# Övningsfabrikens egna versioner, omgång 4. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE

# ============ svb96611 3 mot 1 på varje halva med returpoäng ============
d = Drill(); BX = (14, 4, 86, 96)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
team(d, 'b', B, [(30, 70), (70, 72), (50, 84)], [''] * 3); d.p('bf', '', B, (60, 22))
team(d, 'r', R, [(30, 28), (70, 26), (50, 16)], [''] * 3); d.p('rf', '', R, (46, 66))
b = d.newball(rec(d, 'b2', 0)); cnt = []
t = d.pas(b, 0.4, rec(d, 'b0', 1.2)); cnt.append(t); d.mv('rf', 0.6, 1.4, (38, 70))
d.mv('b1', t - 0.4, t + 0.4, (66, 64)); t = d.pas(b, t + 0.2, rec(d, 'b1', t + 1.1)); cnt.append(t); d.mv('rf', t - 0.8, t, (58, 68))
d.mv('b2', t - 0.6, t + 0.2, (44, 78)); t = d.pas(b, t + 0.2, rec(d, 'b2', t + 0.9)); cnt.append(t); d.mv('rf', t - 0.6, t + 0.2, (48, 72))
d.mv('b2', t, t + 0.4, (46, 60)); d.carry(b, 'b2', t, t + 0.4)
ts = t + 0.5; d.mv('m2', ts, ts + 0.5, (52, 7)); tr = d.pas(b, ts, rec(d, 'm2', ts + 1.0), 1.0)                # långskott
d.mv('bf', ts, tr + 0.4, (56, 12)); tr = d.pas(b, tr, rec(d, 'bf', tr + 0.4), 0.4)                         # retur till anfallaren
d.mv('m2', tr - 0.2, tr + 0.2, (46, 6)); tg = shoot(d, b, tr + 0.1, (62, -1)); hide(d, b, tg + 0.3)
fp = [(0, '3 mot 1 på varje halva', 'Minst tre passningar – sedan skott från egen halva.'),
      (ts - 0.4, 'Skott från egen planhalva', 'Målvakten anpassar positionen och styr medspelarna.'),
      (tr - 0.3, 'Retur – anfallaren är först', 'Mål på retur ger 2 poäng.'),
      (tg + 0.3, 'Vanligt skottmål: 1 poäng', 'Palma bort returer från anfallaren.')]
finish(d, 'svb96611', '3-mot-1-varje-halva-returpoang-of-svb96611', ['3 mot 1 på varje halva', 'Med returpoäng'], '2 MV · 2 lag om 3 + 1 anfallare · 20 × 20 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('line', [(14, 50), (86, 50)])], counter(cnt, (50, 56), '') + [lab(tr - 0.1, tr + 0.9, (70, 18), 'RETUR'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96613 4 mot 4 + joker med långskottspoäng ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('j', 'J', JK, (50, 50))
team(d, 'b', B, [(30, 78), (70, 76), (36, 56), (64, 36)], [''] * 4)
team(d, 'r', R, [(32, 26), (68, 28), (42, 44), (60, 60)], [''] * 4)
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'b0', 1.3))
d.mv('j', t - 0.6, t + 0.3, (44, 58)); t = d.pas(b, t + 0.2, rec(d, 'j', t + 0.9)); tj = t
d.mv('b1', t - 0.8, t + 0.3, (66, 62)); t = d.pas(b, t + 0.2, rec(d, 'b1', t + 1.0)); d.carry(b, 'b1', t, t + 0.3)
d.mv('r3', t - 0.6, t + 0.5, (62, 56)); ts = t + 0.4; d.mv('m2', ts, ts + 0.6, (54, 7))
tg = d.pas(b, ts, (40, -1), 1.1); hide(d, b, tg + 0.3)                                                         # långskott från egen halva
fp = [(0, '4 mot 4 + joker', 'Jokern spelar med laget som har bollen men gör inte mål.'),
      (tj - 0.3, 'Spela via jokern', 'Leta läge att skjuta.'),
      (ts - 0.4, 'Skjut från egen planhalva', 'Mål från egen planhalva ger 2 poäng.'),
      (tg + 0.2, 'Avsluta när läget finns', 'Målvakten styr medspelarna att blockera.')]
finish(d, 'svb96613', '4-mot-4-joker-langskott-of-svb96613', ['4 mot 4 + joker', 'Med långskottspoäng'], '2 MV · 2 lag om 4 + 1 joker · 25 × 15 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('line', [(16, 50), (84, 50)])], [lab(tj, tj + 1.0, (36, 62), 'JOKER'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96618 Djupledsbollar med utspel genom port ============
d = Drill(); BX = (10, 6, 90, 94)
d.p('mv', 'MV1', MVC, (50, 10)); d.p('t', 'T', T_COL, (50, 86)); d.p('m3', 'MV3', MVC, (24, 50)); d.p('m2', 'MV2', MVC, (82, 8))
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.4, (48, 40), 1.4); d.mv('mv', 0.6, t, (48, 38)); d.carry(b, 'mv', t, t + 0.4)             # utanför straffområdet
tp = d.pas(b, t + 0.5, rec(d, 'm3', t + 1.3)); hide(d, b, tp + 0.4)                                       # genom porten där Mv3 står
d.mv('mv', tp, tp + 1.4, (82, 8)); d.mv('m2', tp, tp + 1.2, (50, 10)); d.mv('m3', tp + 0.2, tp + 1.6, (76, 50))
b2 = d.newball((200, 200)); show(d, b2, tp + 1.2, rec(d, 't', tp + 1.2))
t2 = d.pas(b2, tp + 1.6, (54, 22), 1.3); d.mv('m2', tp + 1.8, t2, (54, 20)); t3 = catch(d, b2, t2, 'm2', 0.8); hide(d, b2, t3)   # i straffområdet: fånga
fp = [(0, 'Tränaren spelar i djupled', 'Mv1 löper mot bollen.'),
      (t - 0.3, 'Utanför straffområdet: spela med foten', 'Passa genom porten där Mv3 står – 1 poäng.'),
      (tp + 0.8, 'Mv3 byter port – Mv2 i mål', 'Nästa boll.'),
      (t2 - 0.4, 'Inne i straffområdet: fånga', 'Fånga bollen i steget.')]
finish(d, 'svb96618', 'djupledsbollar-utspel-port-of-svb96618', ['Djupledsbollar', 'Med utspel genom port'], 'Tre målvakter och tränare · 20 × 20 m · Ett mål · 2 portar', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('line', [(26, 6), (26, 30), (74, 30), (74, 6)]), ('cone', 20, 44), ('cone', 20, 56), ('cone', 80, 44), ('cone', 80, 56)],
       [lab(tp - 0.2, tp + 0.9, (30, 40), '+1 POÄNG'), lab(t2, t2 + 0.9, (54, 30), 'FÅNGA')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96686 Vägg och avslut med utkast till nästa led ============
d = Drill(); BX = (10, 4, 90, 96)
d.p('m1', 'MV', MVC, (50, 4)); d.p('m2', 'MV', MVC, (50, 96)); d.p('w', 'MV', MVC, (94, 50))
d.p('v1', 'V', JK, (40, 36)); d.p('v2', 'V', JK, (60, 64))
for k in range(3): d.p(f'a{k}', '', B, (16, 70 + 7 * k))
for k in range(3): d.p(f'c{k}', '', R, (84, 30 - 7 * k))
b = d.newball(rec(d, 'a0', 0))
d.mv('a0', 0.3, 1.2, (24, 52)); d.carry(b, 'a0', 0.3, 1.2)
t = d.pas(b, 1.3, rec(d, 'v1', 2.0)); d.mv('a0', t - 0.5, t + 0.4, (36, 24)); t = d.pas(b, t + 0.2, rec(d, 'a0', t + 0.8))
tg = d.pas(b, t + 0.2, rec(d, 'm1', t + 0.8)); t = catch(d, b, tg, 'm1', 0.6)
tk = d.pas(b, t + 0.1, rec(d, 'c0', t + 1.3), 1.2)                                                         # utkast till nästa led
d.mv('a0', tg, tg + 2.0, (84, 4))
d.mv('c0', tk, tk + 0.9, (76, 48)); d.carry(b, 'c0', tk, tk + 0.9)
t = d.pas(b, tk + 1.0, rec(d, 'v2', tk + 1.7)); d.mv('c0', t - 0.5, t + 0.4, (64, 76)); t = d.pas(b, t + 0.2, rec(d, 'c0', t + 0.8))
d.mv('m2', t - 0.4, t + 0.2, (54, 94)); tg2 = shoot(d, b, t + 0.2, (40, 101)); hide(d, b, tg2 + 0.3)
d.mv('c0', tg2, tg2 + 2.0, (16, 92))
fp = [(0, 'Vägg och avslut', 'Bollhållaren spelar vägg med väggspelaren.'),
      (tg - 0.3, 'Målvakten fångar', 'Låga bollar: händerna under bollen.'),
      (tk - 1.0, 'Utkast till nästa led', 'Nästa anfall går direkt mot andra målet.'),
      (tg2 - 0.6, 'Skytten byter sida', 'Ställ dig sist i ledet på motsatt sida.')]
finish(d, 'svb96686', 'vagg-och-avslut-utkast-of-svb96686', ['Vägg och avslut', 'Med utkast till nästa led'], '3 MV · 10 utespelare varav 2 väggspelare · 25 × 20 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX)], [lab(tk - 0.8, tk + 0.6, (60, 18), 'UTKAST'), lab(tg2, tg2 + 1.2, (50, 88), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96687 3 mot 3 med mittjokrar och snabb omställning ============
d = Drill(); BX = (14, 4, 86, 96)
d.p('m1', 'MV1', MVC, (50, 96)); d.p('m2', 'MV2', MVC, (50, 4)); d.p('m3', 'MV3', MVC, (90, 92))
d.p('j1', 'J', JK, (34, 50)); d.p('j2', 'J', JK, (66, 50))
team(d, 'x', B, [(30, 22), (70, 24), (50, 28)], ['X'] * 3); team(d, 'o', R, [(36, 14), (64, 16), (50, 20)], ['O'] * 3)
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'j1', 1.4)); d.mv('x0', t - 0.6, t + 0.4, (36, 26)); t = d.pas(b, t + 0.2, rec(d, 'x0', t + 1.0))
d.mv('x2', t - 0.4, t + 0.4, (52, 22)); t = d.pas(b, t + 0.2, rec(d, 'x2', t + 0.8))
t1 = t + 0.2; d.mv('o2', t1 - 0.5, t1 + 0.3, (52, 18)); tw = d.pas(b, t1, rec(d, 'o2', t1 + 0.5), 0.45)   # O vinner bollen
d.mv('j2', tw, tw + 0.8, (62, 42)); t = d.pas(b, tw + 0.4, rec(d, 'j2', tw + 1.4)); tj = t                 # inom fem sekunder till jokern
d.mv('o1', t - 1.0, t + 0.8, (60, 70)); d.mv('o0', t - 1.0, t + 0.8, (40, 74)); d.mv('j2', t, t + 0.6, (64, 58))
t = d.pas(b, t + 0.7, rec(d, 'o1', t + 1.4)); d.mv('m1', t - 0.5, t, (54, 92)); tg = shoot(d, b, t + 0.2, (44, 101)); hide(d, b, tg + 0.3)
fp = [(0, 'Mv1 – joker – 3 mot 3', 'Jokern spelar in bollen i anfallszonen.'),
      (tw - 0.3, 'Bollvinst för O', 'Fem sekunder på sig att nå jokern i mittzonen.'),
      (tj - 0.2, 'Spelet vänder', 'Den andra jokern deltar mot O:s anfallszon.'),
      (tg - 0.4, 'Mål i andra riktningen', 'Hinner O inte i tid går bollen till Mv1.')]
finish(d, 'svb96687', '3-mot-3-mittjokrar-omstallning-of-svb96687', ['3 mot 3 med mittjokrar', 'Snabb omställning'], '3 MV · 2 lag om 4 + 2 jokrar · 25 × 20 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('line', [(14, 34), (86, 34)]), ('line', [(14, 66), (86, 66)])],
       countdown(tw + 0.05, 5, (80, 40), (tj - tw) / 5) + [lab(tj, tj + 1.0, (74, 50), 'JOKER'), lab(tg, tg + 1.2, (50, 88), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb89742 Blockera eller bryt dribblingen – två portar ============
d = Drill(); BX = (12, 6, 88, 94)
d.p('mv', 'MV1', MVC, (50, 10)); d.p('m2', 'MV2', MVC, (84, 6))
for k in range(3): d.p(f'a{k}', '', B, (50, 80 + 6 * k))
b = d.newball(rec(d, 'a0', 0))
d.carry(b, 'a0', 0.3, 0.5); t = drive(d, b, 'a0', 0.5, (48, 34), 14); d.mv('mv', 0.8, t + 0.2, (49, 22))
tb = block(d, b, t + 0.2, 'mv', (70, 30)); hide(d, b, tb + 0.2)
d.mv('a0', tb, tb + 2.0, (30, 92)); d.mv('mv', tb + 0.2, tb + 1.4, (16, 6)); d.mv('m2', tb + 0.2, tb + 1.4, (50, 10))
d.mv('a1', tb, tb + 0.8, (50, 80))
b2 = d.newball((200, 200)); show(d, b2, tb + 0.8, rec(d, 'a1', tb + 0.8))
d.carry(b2, 'a1', tb + 1.0, tb + 1.2); t = drive(d, b2, 'a1', tb + 1.2, (46, 32), 14); d.mv('m2', tb + 1.4, t, (48, 24))
d.mv('a1', t, t + 0.5, (36, 26)); d.carry(b2, 'a1', t, t + 0.3); d.mv('m2', t, t + 0.4, (40, 26)); tw = t + 0.4
t2 = d.pas(b2, tw, rec(d, 'm2', tw + 0.2), 0.2); t3 = catch(d, b2, t2, 'm2', 0.8); hide(d, b2, t3)          # målvakten kastar sig och bryter
fp = [(0, 'Driv snabbt mot mål', 'Mv1 möter bollhållaren.'),
      (tb - 0.5, 'Blockera avslutet', 'Nära, låg, benen ihop.'),
      (tb + 0.8, 'Nästa: dribbling mot porten', 'Mål eller dribbling genom en port ger 1 poäng.'),
      (tw - 0.2, 'Kasta dig och bryt', 'Följ med i rörelsen och ta bollen.')]
finish(d, 'svb89742', 'blockera-eller-bryt-dribblingen-of-svb89742', ['Blockera eller bryt', 'Dribbling mot två portar'], 'Fyra målvakter · 20 × 25 m · Ett mål · 2 portar', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('cone', 20, 20), ('cone', 28, 20), ('cone', 72, 20), ('cone', 80, 20)],
       [lab(tb - 0.2, tb + 0.9, (64, 22), 'BLOCK'), lab(tw, tw + 1.0, (40, 34), 'BRYT')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb89741 Bryt djupledspassningen – tränaren ropar sida ============
d = Drill(); BX = (10, 6, 90, 94)
d.p('mv', 'MV1', MVC, (50, 10)); d.p('t', 'T', T_COL, (50, 86)); d.p('m2', 'MV2', MVC, (84, 6)); d.p('m3', 'MV3', MVC, (88, 92))
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.4, (52, 38), 1.4); d.mv('mv', 0.6, t, (52, 36)); d.carry(b, 'mv', t, t + 0.4); tr = t
tp = d.pas(b, t + 0.6, (14, 50), 1.0); hide(d, b, tp + 0.2)                                               # genom vänster port
d.mv('mv', tp, tp + 1.4, (84, 6)); d.mv('m2', tp, tp + 1.2, (50, 10))
b2 = d.newball((200, 200)); show(d, b2, tp + 1.0, rec(d, 't', tp + 1.0))
t2 = d.pas(b2, tp + 1.4, (48, 40), 1.4); d.mv('m2', tp + 1.6, t2, (48, 38)); d.carry(b2, 'm2', t2, t2 + 0.4)
tp2 = d.pas(b2, t2 + 0.6, (86, 50), 1.0); hide(d, b2, tp2 + 0.2)                                         # genom höger port
fp = [(0, 'Bryt djupledspassningen', 'Starta några meter framför mållinjen.'),
      (tr - 0.2, 'Tränaren ropar "Vänster!"', 'Ta emot med foten och passa genom porten.'),
      (tp + 0.8, 'Mv2:s tur', 'Ny djupledsboll.'),
      (t2 - 0.2, 'Nu "Höger!"', 'Lyssna på ropet – passa med insidan.')]
finish(d, 'svb89741', 'bryt-djupledspassningen-ropa-sida-of-svb89741', ['Bryt djupledspassningen', 'Tränaren ropar sida'], 'Fyra målvakter och tränare · 20 × 20 m · Ett mål · 2 portar', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('line', [(26, 6), (26, 30), (74, 30), (74, 6)]), ('cone', 12, 44), ('cone', 12, 56), ('cone', 88, 44), ('cone', 88, 56)],
       [lab(tr - 0.1, tr + 1.0, (30, 46), 'VÄNSTER!'), lab(t2 - 0.1, t2 + 1.0, (70, 46), 'HÖGER!')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
