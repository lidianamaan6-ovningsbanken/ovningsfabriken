# Övningsfabrikens egna versioner, omgång 11 (futsal). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)


def palm(d, b, t, out):
    d.pas(b, t, out, 0.5); hide(d, b, t + 0.55); return t + 0.5


# ============ svb164719 Futsal MV: fånga och kontra – poäng för räddningen ============
d = Drill()
d.p('m1', 'MV1', MVC, (50, 8)); d.p('m2', 'MV2', MVC, (30, 70)); d.p('m3', 'MV3', MVC, (64, 34))
b = d.newball(rec(d, 'm2', 0))
for k, (x, y) in enumerate([(36, 62), (28, 54), (36, 46)]):                                                      # slalom
    d.mv('m2', 0.3 + k * 0.6, 0.9 + k * 0.6, (x, y)); d.carry(b, 'm2', 0.3 + k * 0.6, 0.9 + k * 0.6)
t = 2.1; t = d.pas(b, t, rec(d, 'm3', t + 0.6)); d.mv('m2', t - 0.6, t + 0.2, (42, 36)); t = d.pas(b, t + 0.02, rec(d, 'm2', t + 0.5))   # vägg
d.mv('m1', t, t + 0.4, (46, 9)); tg = d.pas(b, t + 0.3, rec(d, 'm1', t + 0.7), 0.4); t = catch(d, b, tg, 'm1', 0.5); tc = tg       # fångar: 2 p
d.mv('m1', t, t + 2.0, (50, 50)); d.carry(b, 'm1', t, t + 2.0); d.mv('m2', t + 0.2, t + 2.0, (44, 44)); tm = t + 2.0; hide(d, b, tm + 0.3)   # kontring
fp = [(0, 'Slalom – passa – vägg', 'Mv2 avslutar från skottzonen.'),
      (tc - 0.6, 'Fånga bollen: 2 poäng', 'Palmning eller split ger 1 poäng.'),
      (tc + 0.6, 'Kontra till mittlinjen', 'Mv2 pressar bakifrån.'),
      (tm - 0.2, 'Först till linjen: 1 poäng till', 'Byt efter 3–4 repetitioner.')]
finish(d, 'svb164719', 'futsal-mv-fanga-kontra-poang-of-svb164719', ['Futsal MV: fånga och kontra', 'Poäng för räddningen'], '3 MV · 20 × 12 m · Ett mål · Koner', fp, 'MÅLVAKT',
       [('box', *BXF), ('line', [(16, 50), (84, 50)]), ('cone', 34, 58), ('cone', 30, 50), ('zone', 30, 30, 56, 42, (255, 255, 255), 'SKOTTZON')],
       [lab(tc - 0.2, tc + 0.8, (70, 16), '+2 POÄNG'), lab(tm, tm + 1.0, (66, 56), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164717 Futsal MV: block och utkast till målzon ============
d = Drill()
d.p('m1', 'MV1', MVC, (50, 8)); d.p('m2', 'MV2', MVC, (34, 40)); d.p('m3', 'MV3', MVC, (66, 30))
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'm2', 1.2), 0.8); d.mv('m2', t, t + 0.8, (40, 24)); d.carry(b, 'm2', t, t + 0.8)          # utrullning – driver mot mål
d.mv('m1', t + 0.3, t + 0.8, (44, 16)); tb = d.pas(b, t + 0.8, rec(d, 'm1', t + 1.1), 0.3); d.pas(b, tb, (24, 12), 0.5); hide(d, b, tb + 0.6)   # block
d.mv('m1', tb + 0.2, tb + 0.9, (50, 8)); d.mv('m2', tb + 0.2, tb + 1.8, (40, 76))
b2 = d.newball((200, 200)); show(d, b2, tb + 0.6, rec(d, 'm3', tb + 0.6))
t = d.pas(b2, tb + 1.1, rec(d, 'm1', tb + 1.6), 0.5); t = catch(d, b2, t, 'm1', 0.5); tu = t
t = d.pas(b2, t + 0.1, rec(d, 'm2', t + 1.5), 1.4); d.carry(b2, 'm2', t, t + 0.6); tz = t                            # utkast till målzonen
fp = [(0, 'Utrullning till Mv2', 'Bollen mot underarmen, böj främre knät.'),
      (tb - 0.6, 'Ut snabbt – blockräddning', 'Låg kroppsställning.'),
      (tu - 0.6, 'Fånga skottet från Mv3', 'Kroppen bakom bollen.'),
      (tu, 'Utkast till målzonen', 'Kontroll i zonen ger 1 poäng.')]
finish(d, 'svb164717', 'futsal-mv-block-utkast-malzon-of-svb164717', ['Futsal MV: block och utkast', 'Till målzon'], '3 MV · 20 × 20 m · Ett mål · Målzon', fp, 'MÅLVAKT',
       [('box', *BXF), ('line', [(16, 50), (84, 50)]), ('zone', 28, 66, 56, 88, (255, 255, 255), 'MÅLZON')],
       [lab(tb - 0.2, tb + 0.6, (24, 22), 'BLOCK'), lab(tz, tz + 1.0, (60, 62), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164716 Futsal MV: split och palmning – sida på signal ============
d = Drill(); BX = (20, 4, 80, 76)
d.p('m1', 'MV1', MVC, (50, 10)); d.p('m2', 'MV2', MVC, (50, 22)); d.p('m3', 'MV3', MVC, (50, 60))
b = d.newball(rec(d, 'm2', 0))
t = d.pas(b, 0.4, rec(d, 'm1', 0.9)); t = d.pas(b, t + 0.2, rec(d, 'm2', t + 0.7)); t = d.pas(b, t + 0.2, rec(d, 'm1', t + 0.7))
t = d.pas(b, t + 0.2, rec(d, 'm2', t + 0.7)); tr = t; hide(d, b, t + 0.3)
d.mv('m1', tr + 0.1, tr + 0.9, (34, 12))                                                                         # "Vänster!" – till konen, viker mot stolpen
b2 = d.newball((200, 200)); show(d, b2, tr + 0.4, rec(d, 'm3', tr + 0.4))
ts = d.pas(b2, tr + 1.0, (30, 8), 0.6); d.mv('m1', tr + 1.0, ts, (32, 9)); t = catch(d, b2, ts, 'm1', 0.6); hide(d, b2, t)   # split längs golvet
fp = [(0, 'Passa med insidan eller sulan', 'Mv1 och Mv2 i mitten.'),
      (tr - 0.2, '"Vänster!"', 'Till konen – vik av mot stolpen.'),
      (ts - 0.4, 'Längs golvet: spliträddning', 'I luften: palmning.'),
      (ts + 0.4, 'Nästa gång kan ropet bli höger', 'Byt efter fyra repetitioner.')]
finish(d, 'svb164716', 'futsal-mv-split-palm-signal-of-svb164716', ['Futsal MV: split och palmning', 'Sida på signal'], '3 MV · 8 × 10 m · Ett mål · 2 koner', fp, 'MÅLVAKT',
       [('box', *BX), ('cone', 32, 18), ('cone', 68, 18)], [lab(tr - 0.1, tr + 0.9, (50, 34), 'VÄNSTER!'), lab(ts - 0.2, ts + 0.6, (24, 22), 'SPLIT')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164715 Futsal: offensiva insparkar – direktmål ger 2 ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 4)); d.p('m2', 'MV', MVC, (50, 96)); d.p('ib', '', B, (13, 34)); d.p('ir', '', R, (87, 66))
team(d, 'b', B, [(40, 40), (56, 30), (46, 56)], [''] * 3); team(d, 'r', R, [(36, 34), (54, 24), (50, 46)], [''] * 3)
b = d.newball(rec(d, 'ib', 0))
d.mv('b2', 0.4, 1.2, (40, 48)); d.mv('b1', 0.6, 1.3, (52, 34)); d.mv('r1', 0.6, 1.3, (50, 28))                    # screen
d.mv('b0', 0.8, 1.6, (34, 22)); d.mv('r0', 0.9, 1.7, (40, 30)); t = d.pas(b, 1.2, rec(d, 'b0', 1.8)); ti = t       # löpning bakom
d.mv('m1', t - 0.3, t + 0.2, (44, 6)); tg = shoot(d, b, t + 0.02, (56, -1)); hide(d, b, tg + 0.3)                 # direkt
fp = [(0, 'Inspark från sidlinjen', 'Tre mot tre inne på planen.'),
      (0.8, 'Screen och löpning', 'Tajma med insparken.'),
      (ti - 0.2, 'Mål på första tillslaget: 2 poäng', 'Annars 1 poäng.'),
      (tg + 0.6, 'Bollvinst? Kontra direkt', 'Mål inom 5 s ger också 2 poäng.')]
finish(d, 'svb164715', 'futsal-insparkar-direktmal-of-svb164715', ['Futsal: offensiva insparkar', 'Direktmål ger 2'], '2 MV · 8 utespelare · 20 × 20 m · Två mål', fp, 'FASTA SITUATIONER',
       [('box', *BXF)], [lab(0.9, 1.7, (64, 30), 'SCREEN'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164714 Futsal: hörnor med screen-variant ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 4)); d.p('m2', 'MV', MVC, (50, 96)); d.p('h1', '', B, (14, 3)); d.p('h2', '', B, (86, 3))
team(d, 'b', B, [(40, 30), (56, 36), (48, 50)], [''] * 3); team(d, 'r', R, [(36, 22), (58, 20), (46, 30), (52, 42)], [''] * 4)
b = d.newball(rec(d, 'h1', 0))
d.mv('b1', 0.4, 1.2, (50, 24)); d.mv('r1', 0.6, 1.4, (54, 22))                                                      # screen på försvararen
d.mv('b0', 0.8, 1.7, (62, 16)); t = d.pas(b, 1.2, rec(d, 'b0', 1.9), 0.8); ts = t                                  # fri efter screenen
d.mv('m1', t - 0.3, t + 0.2, (56, 6)); tg = shoot(d, b, t + 0.02, (42, -1)); hide(d, b, tg + 0.3)
b2 = d.newball((200, 200)); show(d, b2, tg + 0.8, rec(d, 'h2', tg + 0.8))
d.mv('r2', tg + 1.0, tg + 1.8, (60, 14)); t = d.pas(b2, tg + 1.2, rec(d, 'r2', tg + 1.9), 0.8)                      # nästa hörna bryts
d.mv('r2', t, t + 1.4, (54, 70)); d.carry(b2, 'r2', t, t + 1.4); tk = t; d.mv('b2', t, t + 1.4, (50, 62)); hide(d, b2, t + 1.6)
fp = [(0, 'Hörna – screen-variant', 'En anfallare screenar en försvarare.'),
      (ts - 0.4, 'Medspelaren blir fri', 'Mål efter screen ger 2 poäng.'),
      (tg + 1.2, 'Hörna från andra sidan', 'Annat mål ger 1 poäng.'),
      (tk - 0.2, 'Försvaret vinner bollen', 'Kontra mot det andra målet.')]
finish(d, 'svb164714', 'futsal-hornor-screen-of-svb164714', ['Futsal: hörnor', 'Med screen-variant'], '2 MV · 9 utespelare · 20 × 20 m · Två mål', fp, 'FASTA SITUATIONER',
       [('box', *BXF)], [lab(0.8, 1.6, (30, 24), 'SCREEN'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG'), lab(tk, tk + 1.0, (70, 40), 'KONTRA')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164713 Futsal: fasta situationer – poängjakt ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 4)); d.p('m2', 'MV', MVC, (50, 96))
d.p('c1', 'J', JK, (14, 3)); d.p('c2', 'J', JK, (13, 40)); d.p('c3', 'J', JK, (87, 30)); d.p('c4', 'J', JK, (86, 3))
team(d, 'b', B, [(40, 28), (58, 34)], [''] * 2); team(d, 'r', R, [(44, 20), (54, 26)], [''] * 2)
b = d.newball(rec(d, 'c1', 0))
d.mv('b0', 0.4, 1.2, (36, 14)); t = d.pas(b, 0.8, rec(d, 'b0', 1.5), 0.7); d.mv('m1', t - 0.3, t + 0.2, (44, 5))    # hörna
tg = shoot(d, b, t + 0.02, (56, -1)); hide(d, b, tg + 0.3)
b2 = d.newball((200, 200)); show(d, b2, tg + 0.6, rec(d, 'c2', tg + 0.6))
d.mv('b1', tg + 0.6, tg + 1.4, (36, 44)); d.mv('r1', tg + 0.8, tg + 1.5, (38, 40)); t = d.pas(b2, tg + 1.0, rec(d, 'r1', tg + 1.6), 0.6); tb = t   # inspark bryts
d.mv('r1', t, t + 1.4, (52, 80)); d.carry(b2, 'r1', t, t + 1.4); d.mv('m2', t + 1.0, t + 1.5, (54, 94)); tk = shoot(d, b2, t + 1.4, (44, 101)); hide(d, b2, tk + 0.3)
fp = [(0, 'Hörna, inspark, inspark, hörna', 'Fyra igångsättare utanför planen.'),
      (tg - 0.6, 'Mål på hörna: 2 poäng', 'Mål på inspark: 1 poäng.'),
      (tb - 0.4, 'Brytning på insparken', 'Kontra direkt.'),
      (tk - 0.4, 'Kontringsmål: 1 poäng till försvaret', 'Byt efter fyra situationer.')]
finish(d, 'svb164713', 'futsal-fasta-situationer-poangjakt-of-svb164713', ['Futsal: fasta situationer', 'Poängjakt'], '2 MV · 2 mot 2 + 4 igångsättare · 20 × 20 m', fp, 'FASTA SITUATIONER',
       [('box', *BXF)], [lab(tg, tg + 1.2, (50, 12), '+2 POÄNG'), lab(tb, tb + 0.8, (26, 50), 'BRYTNING'), lab(tk, tk + 1.0, (50, 88), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164712 Futsal: 3 mot 3 + väggar i 4-0 – anfallsvapen ger 2 ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 4)); d.p('m2', 'MV', MVC, (50, 96))
d.p('vb1', 'V', B, (11, 30)); d.p('vb2', 'V', B, (89, 70)); d.p('vr1', 'V', R, (89, 30)); d.p('vr2', 'V', R, (11, 70))
team(d, 'b', B, [(34, 62), (64, 60), (50, 46)], [''] * 3); team(d, 'r', R, [(40, 40), (60, 38), (50, 26)], [''] * 3)
b = d.newball(rec(d, 'b0', 0))
t = d.pas(b, 0.4, rec(d, 'b1', 1.2)); d.mv('b2', t - 0.6, t + 0.3, (44, 52)); d.mv('r2', t, t + 0.8, (46, 34))      # dummy run
d.mv('b0', t - 0.4, t + 0.6, (24, 40)); t = d.pas(b, t + 0.3, rec(d, 'b0', t + 1.2))
t = d.pas(b, t + 0.2, rec(d, 'vb1', t + 0.8)); tv = t                                                            # väggspel
d.mv('b0', t - 0.8, t + 0.4, (30, 18)); d.mv('r0', t - 0.4, t + 0.6, (36, 26)); t = d.pas(b, t + 0.02, rec(d, 'b0', t + 0.8))
d.mv('m1', t - 0.3, t + 0.2, (44, 6)); tg = shoot(d, b, t + 0.1, (56, -1)); hide(d, b, tg + 0.3)
d.mv('b0', tg + 0.4, tg + 1.8, (11, 30)); d.mv('vb1', tg + 0.4, tg + 1.8, (28, 34))                              # byter med väggen
fp = [(0, '3 mot 3 i 4-0 + väggar', 'Mycket rörelse – var alltid spelbar.'),
      (1.4, 'Dummy run skapar yta', 'Väggarna: max två tillslag.'),
      (tv - 0.3, 'Väggspel med väggen', 'Mål efter anfallsvapen ger 2 poäng.'),
      (tg + 0.4, 'Målskytten byter med sin vägg', 'Spelet fortsätter direkt.')]
finish(d, 'svb164712', 'futsal-3-mot-3-vaggar-4-0-of-svb164712', ['Futsal: 3 mot 3 + väggar i 4-0', 'Anfallsvapen ger 2'], '2 MV · 10 utespelare · 28 × 20 m · Två mål', fp, 'SPELUPPBYGGNAD',
       [('box', *BXF)], [lab(tv - 0.2, tv + 0.6, (24, 22), 'VÄGG'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG'), lab(tg + 0.6, tg + 1.6, (20, 46), 'BYT')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
