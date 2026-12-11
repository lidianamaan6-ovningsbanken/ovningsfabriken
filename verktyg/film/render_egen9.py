# Övningsfabrikens egna versioner, omgång 9 (futsal). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE

# ============ svb140091 Futsal: 1 mot 1 med fart – olika poäng per mål ============
d = Drill(); BX = (16, 10, 84, 90)
d.p('t', 'T', T_COL, (50, 94)); d.p('a', '', B, (18, 86)); d.p('f', '', R, (82, 14)); d.p('qa', '', B, (12, 92)); d.p('qf', '', R, (88, 8))
b = d.newball(rec(d, 't', 0))
d.mv('a', 0.3, 1.2, (28, 74)); t = d.pas(b, 0.5, rec(d, 'a', 1.3)); d.mv('f', 0.5, 2.0, (60, 46))
d.mv('a', t, t + 1.0, (40, 56)); d.carry(b, 'a', t, t + 1.0); tf = t + 1.0                                   # tar fart i mottagningen
d.mv('f', t + 0.8, t + 1.6, (48, 44)); d.mv('a', tf, tf + 0.5, (32, 46)); d.carry(b, 'a', tf, tf + 0.5)         # fint
d.mv('a', tf + 0.5, tf + 1.4, (22, 50)); d.carry(b, 'a', tf + 0.5, tf + 1.4); tg = drive(d, b, 'a', tf + 1.4, (12, 50), 12); hide(d, b, tg + 0.3)   # långsidesmålet
d.mv('f', tf + 0.8, tf + 1.6, (30, 44))
d.mv('a', tg + 0.4, tg + 2.2, (82, 14)); d.mv('f', tg + 0.4, tg + 2.2, (18, 86))
fp = [(0, 'Tränaren passar – försvararen startar', '1 mot 1 mot två mål.'),
      (1.6, 'Ta fart redan i mottagningen', 'Attackera bollen med sulan.'),
      (tf - 0.1, 'Finta – välj mål', 'Hörnmålet 1 poäng, långsidesmålet 2 poäng.'),
      (tg - 0.2, 'Långsidesmålet: 2 poäng', 'Bryter försvararen: över kortsidan ger 1 poäng.')]
finish(d, 'svb140091', 'futsal-1-mot-1-fart-tva-mal-of-svb140091', ['Futsal: 1 mot 1 med fart', 'Olika poäng per mål'], 'Två led + tränare · 15 × 10 m · Två mål', fp, 'AVSLUT',
       [('box', *BX), ('cone', 16, 43), ('cone', 16, 57)], [lab(1.0, 2.2, (50, 24), '1 POÄNG'), lab(1.0, 2.2, (8, 36), '2 POÄNG'), lab(tf, tf + 0.8, (44, 56), 'FINT'), lab(tg, tg + 1.2, (30, 40), '+2 POÄNG')])
C[-1]['goals'] = [(30, 0)]; C[-1]['keep_goals'] = True

# ============ svb140282 Futsal: attackera med sulan – skott förbi passiv försvarare ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('m2', 'MV', MVC, (90, 8)); d.p('f', '', R, (54, 40))
d.p('p', '', B, (28, 90)); d.p('s', '', B, (74, 70)); d.p('qp', '', B, (22, 96)); d.p('qs', '', B, (80, 76))
b = d.newball(rec(d, 'p', 0))
d.mv('s', 0.4, 1.3, (68, 56)); t = d.pas(b, 0.4, rec(d, 's', 1.4))                                          # möter bollen
d.mv('s', t, t + 0.6, (74, 46)); d.carry(b, 's', t, t + 0.6); ta = t                                           # attackerar med sulan bort från försvararen
d.mv('mv', t + 0.3, t + 0.8, (58, 8)); tg = shoot(d, b, t + 0.7, (60, -1)); hide(d, b, tg + 0.3)
d.mv('s', tg + 0.2, tg + 1.8, (22, 96)); d.mv('p', tg + 0.2, tg + 1.8, (80, 76)); d.mv('qp', tg + 0.4, tg + 1.6, (28, 90)); d.mv('qs', tg + 0.4, tg + 1.6, (74, 70))
fp = [(0, 'Passa upp – skytten möter bollen', 'En passiv försvarare står centralt.'),
      (ta - 0.2, 'Attackera bollen med sulan', 'Ta med den bort från försvararen.'),
      (tg - 0.5, 'Skjut med foten längst bort', 'Mål med rätt fot ger 2 poäng.'),
      (tg + 0.5, 'Byt led', 'Målvakterna byts efter 3–4 avslut.')]
finish(d, 'svb140282', 'futsal-sulan-skott-forsvarare-of-svb140282', ['Futsal: attackera med sulan', 'Skott förbi passiv försvarare'], '2 MV · 8–10 utespelare · 15 × 20 m · Ett mål', fp, 'AVSLUT',
       [('box', *BX)], [lab(ta - 0.1, ta + 0.8, (84, 50), 'SULAN'), lab(tg, tg + 1.2, (50, 14), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb140288 Futsal: 4 + MV mot 3 – snabbt till målzonen ============
d = Drill(); BX = (26, 4, 74, 96)
d.p('mv', 'MV', MVC, (50, 96)); team(d, 'b', B, [(32, 78), (68, 78), (50, 62), (50, 12)], [''] * 4)
team(d, 'r', R, [(38, 56), (62, 56), (50, 34)], [''] * 3)
b = d.newball(rec(d, 'mv', 0)); T0 = 0.4
t = d.pas(b, T0, rec(d, 'b0', 1.2))
d.mv('b2', t - 0.6, t + 0.4, (60, 52)); d.mv('b1', t - 0.4, t + 0.4, (72, 66)); d.mv('r1', t, t + 0.8, (66, 60))   # dummy run öppnar ytan
t = d.pas(b, t + 0.3, rec(d, 'b1', t + 1.1)); d.mv('b3', t - 0.6, t + 0.4, (58, 14))
d.mv('r2', t, t + 0.8, (54, 30)); tz = d.pas(b, t + 0.3, rec(d, 'b3', t + 1.2), 0.9)                      # in i målzonen
fp = [(0, 'Utkast längs marken', 'Fyra + MV mot tre.'),
      (1.4, 'Dummy run skapar yta', 'Håll spelbredd.'),
      (tz - 0.6, 'Till målzonen inom 8 s: 2 poäng', 'Senare ger 1 poäng.'),
      (tz + 0.6, 'Bryter försvaret …', '… ska de avsluta inom 5 sekunder.')]
finish(d, 'svb140288', 'futsal-4-mv-mot-3-malzon-of-svb140288', ['Futsal: 4 + MV mot 3', 'Snabbt till målzonen'], '1 MV · 7 utespelare · 12 × 20 m · Målzon', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('zone', 26, 4, 74, 20, (255, 255, 255), 'MÅLZON')], countup(T0, int(tz - T0) + 1, (80, 70), 1.0) + [lab(tz, tz + 1.2, (50, 26), '+2 POÄNG')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164624 Futsal: 3-1 mot hög press – vägg via pivoten ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('mv', 'MV', MVC, (50, 96)); team(d, 'b', B, [(28, 76), (72, 76), (50, 66), (50, 16)], [''] * 4)
team(d, 'r', R, [(36, 58), (64, 58), (50, 40)], [''] * 3)
b = d.newball(rec(d, 'mv', 0))
t = d.pas(b, 0.4, rec(d, 'b1', 1.2)); d.mv('r1', t - 0.4, t + 0.6, (68, 66))
d.mv('b3', t - 0.4, t + 0.4, (60, 22)); t = d.pas(b, t + 0.3, rec(d, 'b3', t + 1.2), 0.9); tp = t                # till pivoten
d.mv('b2', t - 1.0, t + 0.3, (44, 36)); t = d.pas(b, t + 0.02, rec(d, 'b2', t + 0.6))                            # tillbaka direkt
d.mv('b2', t, t + 1.0, (40, 18)); d.carry(b, 'b2', t, t + 1.0); tz = t + 1.0; d.mv('r2', t, t + 1.0, (50, 30))    # driver in i målzonen
fp = [(0, 'Utrullning – hitta pivoten', 'Passning till pivoten ger 1 poäng.'),
      (tp - 0.4, 'Pivoten lägger tillbaka direkt', 'Ett tillslag.'),
      (tp + 0.6, 'Löp på tillbakaläggningen', 'Driv in i målzonen.'),
      (tz - 0.2, 'Vägg via pivoten: 2 poäng', 'Bryter försvaret: avslut inom 5 s.')]
finish(d, 'svb164624', 'futsal-3-1-vagg-pivot-of-svb164624', ['Futsal: 3-1 mot hög press', 'Vägg via pivoten'], '1 MV · 7 utespelare · 25 × 20 m · Målzon', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('zone', 16, 4, 84, 24, (255, 255, 255), 'MÅLZON')], [lab(tp, tp + 0.8, (74, 30), 'PIVOT'), lab(tz, tz + 1.2, (60, 30), '+2 POÄNG')])
C[-1]['goals'] = [(50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164611 Futsal: 1 mot 1 på kanten med väggspelare ============
d = Drill(); BX = (36, 4, 84, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('v', 'V', JK, (42, 70)); d.p('a', '', B, (86, 82)); d.p('f', '', R, (66, 36))
d.p('qa', '', B, (90, 88)); d.p('qf', '', R, (70, 2))
b = d.newball(rec(d, 'qf', 0))
d.mv('a', 0.3, 1.4, (78, 74)); t = d.pas(b, 0.4, rec(d, 'a', 1.6), 1.2); d.mv('f', 0.6, 1.8, (72, 56))
d.mv('a', t, t + 0.6, (72, 66)); d.carry(b, 'a', t, t + 0.6); t = t + 0.6
d.mv('f', t - 0.2, t + 0.6, (66, 58)); tf = t; d.mv('a', t, t + 0.5, (80, 58)); d.carry(b, 'a', t, t + 0.5)        # fint inåt, ut längs kanten
d.mv('a', t + 0.5, t + 1.5, (74, 26)); d.carry(b, 'a', t + 0.5, t + 1.5); d.mv('f', t + 0.6, t + 1.5, (72, 40))
d.mv('mv', t + 1.2, t + 1.7, (56, 8)); tg = shoot(d, b, t + 1.6, (44, -1)); hide(d, b, tg + 0.3)
d.mv('a', tg + 0.3, tg + 2.0, (70, 2)); d.mv('f', tg + 0.3, tg + 2.0, (90, 88))
fp = [(0, 'Passning – försvararen pressar upp', '1 mot 1 på kanten.'),
      (tf - 0.6, 'Väggspel eller dribbling?', 'Väggspelaren står vid mittlinjen.'),
      (tf + 0.4, 'Fint – förbi på kanten', 'Försvararen styr ut mot sidlinjen.'),
      (tg - 0.2, 'Avslut efter dribbling: 2 poäng', 'Efter väggspel: 1 poäng.')]
finish(d, 'svb164611', 'futsal-1-mot-1-kanten-vagg-of-svb164611', ['Futsal: 1 mot 1 på kanten', 'Med väggspelare'], 'Två led + vägg + MV · 20 × 10 m · Ett mål', fp, 'AVSLUT',
       [('box', *BX)], [lab(tf, tf + 0.8, (86, 50), 'FINT'), lab(tg, tg + 1.2, (50, 14), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164779 Futsal MV: blockräddning och slängning – läs avslutet ============
d = Drill(); BX = (20, 4, 80, 76)
d.p('m1', 'MV1', MVC, (50, 10)); d.p('m2', 'MV2', MVC, (30, 40)); d.p('m3', 'MV3', MVC, (74, 44))
b = d.newball(rec(d, 'm2', 0))
d.mv('m1', 0.4, 1.0, (36, 28)); d.mv('m2', 0.4, 1.0, (32, 36)); t = d.pas(b, 1.0, rec(d, 'm1', 1.3), 0.3); tb = t   # blockräddning
d.pas(b, t, (20, 30), 0.5); hide(d, b, t + 0.6)
d.mv('m1', t + 0.2, t + 1.2, (60, 10)); b2 = d.newball((200, 200)); show(d, b2, t + 0.4, rec(d, 'm3', t + 0.4))
t2 = d.pas(b2, t + 0.8, rec(d, 'm2', t + 1.6), 0.8); tp = t2                                                     # Mv3 passar tvärs
d.mv('m1', t2 - 0.4, t2 + 0.3, (42, 10)); t3 = d.pas(b2, t2 + 0.1, rec(d, 'm1', t2 + 0.5), 0.4); t3 = catch(d, b2, t3, 'm1', 0.6); hide(d, b2, t3)
d.mv('m1', t3, t3 + 1.2, (50, 10)); d.mv('m2', t3, t3 + 1.2, (30, 40))
fp = [(0, 'Ut mot Mv2 – blockräddning', 'Låg kroppsställning, nära bollhållaren.'),
      (tb + 0.3, 'Tillbaka mot andra stolpen', 'Mv3 skjuter – eller passar tvärs.'),
      (tp - 0.4, 'Passning tvärs: läs och förflytta', 'Mv2 avslutar.'),
      (t3 - 0.2, 'Räddning', 'Målvakterna turas om.')]
finish(d, 'svb164779', 'futsal-mv-block-slangning-las-of-svb164779', ['Futsal MV: block och slängning', 'Läs avslutet'], '3 MV · 8 × 8 m · Ett mål', fp, 'MÅLVAKT',
       [('box', *BX)], [lab(tb - 0.1, tb + 0.8, (24, 20), 'BLOCK'), lab(tp - 0.6, tp + 0.2, (54, 46), 'TVÄRS'), lab(t3 - 0.4, t3 + 0.6, (66, 18), 'RÄDDNING')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164778 Futsal MV: fotarbete och blockräddning på rop ============
d = Drill(); BX = (20, 4, 80, 70)
d.p('m1', 'MV1', MVC, (50, 12)); d.p('m2', 'MV2', MVC, (50, 56))
b = d.newball(rec(d, 'm2', 0))
d.mv('m1', 0.9, 1.7, (30, 12)); tr = 0.6; d.mv('m1', 2.1, 2.9, (50, 12))                                       # ropet: vänster – flytta konan
d.mv('m1', 3.0, 3.1, (50, 13)); t = d.pas(b, 3.0, rec(d, 'm1', 3.4), 0.4); t = catch(d, b, t, 'm1', 0.5); tb = t   # blockräddning längs golvet
d.pas(b, t, rec(d, 'm2', t + 0.8), 0.8); tr2 = t + 1.0
d.mv('m1', tr2 + 0.4, tr2 + 1.2, (70, 12)); d.mv('m1', tr2 + 1.6, tr2 + 2.4, (50, 12))                            # ropet: höger
t = d.pas(b, tr2 + 2.5, rec(d, 'm1', tr2 + 2.9), 0.4); t = catch(d, b, t, 'm1', 0.5); hide(d, b, t)
fp = [(0, 'Mv2 ropar en sida', '"Vänster!" – flytta konan dit.'),
      (2.0, 'Tillbaka in i mitten', 'Små korta steg i sidled.'),
      (tb - 0.6, 'Blockräddning längs golvet', 'Tryck ner bollen med handflatorna.'),
      (tr2, '"Höger!" – reagera direkt', 'Två–tre repetitioner, sedan byte.')]
finish(d, 'svb164778', 'futsal-mv-fotarbete-block-rop-of-svb164778', ['Futsal MV: fotarbete och block', 'På rop'], '2 MV · 8 × 6 m · Ett mål · 2 koner', fp, 'MÅLVAKT',
       [('box', *BX), ('cone', 26, 16), ('cone', 74, 16)], [lab(tr, tr + 1.0, (50, 44), 'VÄNSTER!'), lab(tb - 0.4, tb + 0.4, (66, 22), 'BLOCK'), lab(tr2, tr2 + 1.0, (50, 44), 'HÖGER!')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
