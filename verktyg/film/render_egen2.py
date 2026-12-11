# Övningsfabrikens egna versioner, omgång 2. Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE

# ============ svb96621 Djupledsspel 4 mot 2 med djupjoker ============
d = Drill(); BX = (16, 6, 84, 94)
d.p('m2', 'MV2', MVC, (50, 4)); d.p('m3', 'MV3', MVC, (50, 96)); d.p('m1', 'MV1', MVC, (22, 90))
d.p('j', 'J', JK, (80, 30))
team(d, 'a', B, [(30, 62), (68, 60), (40, 46), (60, 44)], [''] * 4)
team(d, 'r', R, [(42, 36), (58, 36)], [''] * 2)
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'a0', 1.3))
t = d.pas(b, t + 0.3, rec(d, 'a1', t + 1.2))
d.mv('j', t - 0.6, t + 0.2, (78, 30)); t = d.pas(b, t + 0.3, rec(d, 'j', t + 1.0)); tj = t      # vägg med jokern
d.mv('a3', t - 0.8, t + 0.6, (60, 20)); d.mv('r1', t - 0.4, t + 0.5, (58, 32)); t = d.pas(b, t + 0.1, rec(d, 'a3', t + 0.8))
d.mv('m2', t - 0.6, t + 0.2, (56, 10)); tg = shoot(d, b, t + 0.2, (44, -1)); hide(d, b, tg + 0.3)
# Andra anfallet: försvararna vinner bollen och kontrar mot Mv3 på sex sekunder
for k, q in enumerate([(30, 62), (68, 60), (40, 46), (60, 44)]): d.mv(f'a{k}', tg + 0.2, tg + 1.4, q)
d.mv('r1', tg + 0.2, tg + 1.4, (58, 36)); d.mv('m2', tg + 0.3, tg + 1.2, (50, 4))
b2 = d.newball((200, 200)); show(d, b2, tg + 1.4, rec(d, 'm1', tg + 1.4))
t = d.pas(b2, tg + 1.6, rec(d, 'a1', tg + 2.4))
t1 = t + 0.3; d.mv('r1', t1 - 0.5, t1 + 0.3, (62, 48)); tw = d.pas(b2, t1, rec(d, 'r1', t1 + 0.5), 0.45)
d.mv('r0', tw - 0.3, tw + 1.0, (40, 66)); t = d.pas(b2, tw + 0.2, rec(d, 'r0', tw + 1.0))
d.carry(b2, 'r0', t, t + 0.3); t = drive(d, b2, 'r0', t + 0.3, (46, 80), 12); d.mv('m3', t - 1.0, t, (48, 92))
tg2 = shoot(d, b2, t + 0.1, (56, 101)); hide(d, b2, tg2 + 0.3)
fp = [(0, '4 mot 2 – spela in bakom försvararna', 'Mv1 startar. Försvararna får inte gå in i försvarszonen.'),
      (tj - 0.8, 'Vägg med djupjokern', 'Jokern på zonlinjen spelar alltid direkt.'),
      (tg - 0.6, 'Genombrott via jokern: 2 poäng', 'Målvakten kliver fram och täcker ytan.'),
      (tw - 0.2, 'Bollvinst – kontra på 6 sekunder', 'Försvararna anfaller mot Mv3.')]
finish(d, 'svb96621', 'djupledsspel-4-mot-2-djupjoker-of-svb96621', ['Djupledsspel 4 mot 2', 'Med djupjoker'], '3 MV · 4 anfallare, 2 försvarare + 1 joker · 30 × 20 m', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('line', [(16, 30), (84, 30)])],
       [lab(tj, tj + 1.2, (78, 20), 'VÄGG'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')] + countdown(tw + 0.1, 6, (80, 70), (tg2 - tw) / 6 if tg2 - tw < 6 else 1.0))
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb96608 Skarv i djupled med returlöpare ============
d = Drill(); BX = (18, 6, 82, 94)
d.p('mv', 'MV1', MVC, (50, 8)); d.p('t', 'T', T_COL, (50, 46)); d.p('x1', 'X1', B, (40, 84)); d.p('x2', 'X2', B, (62, 86)); d.p('w', 'MV', MVC, (80, 92))
b = d.newball(rec(d, 'x1', 0))
t = d.pas(b, 0.4, rec(d, 't', 1.2))
d.mv('x1', t - 0.4, t + 0.9, (44, 36)); d.mv('x2', t - 0.2, t + 1.2, (60, 42))
t = d.pas(b, t + 0.2, rec(d, 'x1', t + 1.0))                                                   # skarv i djupled
d.mv('x1', t, t + 0.6, (46, 30)); d.carry(b, 'x1', t, t + 0.5); d.mv('mv', t - 0.6, t + 0.4, (48, 14))
d.mv('x2', t, t + 1.3, (62, 24)); tb = block(d, b, t + 0.6, 'mv', (62, 24))                 # palmar ut – X2 tar returen
d.carry(b, 'x2', tb, tb + 0.2); d.mv('mv', tb - 0.2, tb + 0.4, (56, 12)); t = d.pas(b, tb + 0.2, rec(d, 'mv', tb + 0.8))
t = catch(d, b, t, 'mv', 0.8); hide(d, b, t)
d.mv('x1', t - 0.4, t + 1.4, (40, 84)); d.mv('x2', t - 0.4, t + 1.4, (62, 86)); d.mv('mv', t, t + 0.8, (50, 8))
fp = [(0, 'Pass till tränaren', 'Tränaren skarvar bollen i djupled.'),
      (1.4, 'X1 avslutar – X2 följer med', 'Returlöparen startar samtidigt.'),
      (tb - 0.3, 'Palma ut från returlöparen', 'Kan du inte hålla bollen: stöt den mot långsidan.'),
      (tb + 0.6, 'Fånga utan retur: 1 poäng', 'Upp snabbt efter räddningen.')]
finish(d, 'svb96608', 'skarv-i-djupled-med-returlopare-of-svb96608', ['Skarv i djupled', 'Med returlöpare'], 'Fyra målvakter och tränare · 15 × 15 m · Ett mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX)], [lab(tb - 0.2, tb + 0.8, (72, 18), 'RETUR'), lab(t - 0.6, t + 0.8, (50, 22), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96619 Blockera friläget – dubbel duell ============
d = Drill(); BX = (22, 16, 78, 84)
d.p('m1', 'MV1', MVC, (50, 66)); d.p('m2', 'MV2', MVC, (50, 22)); d.p('t', 'T', T_COL, (28, 90)); d.p('m3', 'MV3', MVC, (72, 92))
b = d.newball(rec(d, 't', 0))
d.mv('m1', 0.5, 1.4, (48, 50)); t = d.pas(b, 0.4, rec(d, 'm1', 1.4)); t0 = t
d.carry(b, 'm1', t, t + 0.3); d.mv('m2', t - 0.4, t + 0.8, (49, 34))
tb = block(d, b, t + 0.6, 'm2', (52, 40)); t = d.pas(b, tb, rec(d, 'm2', tb + 0.5), 0.5)          # block – MV2 tar bollen
d.mv('m1', t - 0.2, t + 1.0, (50, 78))                                                        # MV1 backar hem
d.carry(b, 'm2', t, t + 0.3); t = drive(d, b, 'm2', t + 0.3, (48, 64), 11)
tg = d.pas(b, t + 0.1, rec(d, 'm1', t + 0.6), 0.5); t = catch(d, b, tg, 'm1', 0.6); hide(d, b, t)
d.mv('m2', t, t + 1.2, (50, 22)); d.mv('m1', t, t + 1.2, (50, 66))
b2 = d.newball((200, 200)); show(d, b2, t + 1.0, rec(d, 'm3', t + 1.0))
d.mv('m1', t + 1.3, t + 2.2, (56, 50)); t2 = d.pas(b2, t + 1.3, rec(d, 'm1', t + 2.2))
d.mv('m2', t2 - 0.4, t2 + 0.6, (54, 32)); tg2 = shoot(d, b2, t2 + 0.3, (62, 12)); hide(d, b2, tg2 + 0.3)
fp = [(0, 'Tränaren spelar in', 'Mv1 har 3 sekunder på sig att avsluta.'),
      (t0 - 0.2, 'Kliv ut och blockera', 'Kom nära, böj knäna, benen tätt ihop.'),
      (tb + 0.3, 'Blocket blir anfall', 'Mv2 anfaller direkt mot andra konmålet.'),
      (t + 0.8, 'Mv3 spelar in nästa boll', 'Byt roller efter sex dueller.')]
finish(d, 'svb96619', 'blockera-frilaget-dubbel-duell-of-svb96619', ['Blockera friläget', 'Dubbel duell'], 'Tre målvakter och tränare · 10 × 10 m · Två konmål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('cone', 42, 16), ('cone', 58, 16), ('cone', 42, 84), ('cone', 58, 84)],
       countdown(t0, 3, (72, 50), 0.5) + [lab(tb - 0.2, tb + 0.8, (64, 30), 'BLOCK'), lab(tg, tg + 1.0, (50, 90), 'RÄDDNING')])

# ============ svb96683 Skott-triangel med riktningsbyte ============
d = Drill()
G = {'m1': (50, 16), 'm2': (20, 78), 'm3': (80, 78)}
for k, q in G.items(): d.p(k, k.upper().replace('M', 'MV'), MVC, q)
d.p('t', 'T', T_COL, (50, 58))
b = d.newball(rec(d, 'm1', 0)); t = 0.4; seq = ['m2', 'm3', 'm1', 'm3', 'm2', 'm1']; cnt = []
for k, nx in enumerate(seq):
    t = d.pas(b, t, rec(d, nx, t + 0.9)); cnt.append(t); t = catch(d, b, t, nx, 0.6)
    if k == 2: tv = t; t += 0.6
fp = [(0, 'Skott-triangel', 'Målvakterna står kvar i sina mål – bollen går runt.'),
      (1.6, 'Fånga och skjut vidare', 'Volley eller lågt skott till nästa mål.'),
      (tv, 'Tränaren ropar "Vänd!"', 'Nu går bollen åt andra hållet.'),
      (tv + 1.6, 'Fångad boll utan retur: 1 poäng', 'Vänd snabbt med blicken mot nästa mål.')]
finish(d, 'svb96683', 'skott-triangel-riktningsbyte-of-svb96683', ['Skott-triangel', 'Med riktningsbyte'], 'Tre målvakter · Tre konmål · 15 m mellan målen', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('cone', 43, 12), ('cone', 57, 12), ('cone', 14, 72), ('cone', 22, 86), ('cone', 86, 72), ('cone', 78, 86)],
       counter(cnt, (50, 44), '') + [lab(tv, tv + 1.2, (50, 66), 'VÄND!')])

# ============ svb96684 Kontrollerad sidledsförflyttning från stolpen ============
d = Drill(); BX = (16, 6, 84, 94)
d.p('mv', 'MV', MVC, (40, 6)); d.p('t', 'T', T_COL, (30, 66)); d.p('x1', 'X1', B, (64, 46)); d.p('x2', 'X2', B, (36, 50)); d.p('w', 'MV', MVC, (82, 90))
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.6, rec(d, 'x1', 1.6)); d.mv('mv', 0.7, 1.8, (56, 10))                           # flyttar i sidled från stolpkonen
d.carry(b, 'x1', t, t + 0.4); tg = d.pas(b, t + 0.4, rec(d, 'mv', t + 1.0)); t = catch(d, b, tg, 'mv', 0.8); hide(d, b, t)
d.mv('mv', t + 0.2, t + 1.0, (60, 6))                                                         # till andra stolpen
b2 = d.newball((200, 200)); show(d, b2, t + 0.6, rec(d, 't', t + 0.6))
t2 = d.pas(b2, t + 1.2, rec(d, 'x2', t + 2.2)); d.mv('mv', t + 1.3, t + 2.4, (44, 10))
d.carry(b2, 'x2', t2, t2 + 0.4); tg2 = d.pas(b2, t2 + 0.4, rec(d, 'mv', t2 + 1.0)); t3 = catch(d, b2, tg2, 'mv', 0.8); hide(d, b2, t3)
fp = [(0, 'Starta vid stolpkonen', 'Rör konen – flytta sedan i sidled när tränaren passar.'),
      (1.8, 'I balans när skottet kommer', 'Skott i olika höjd men nära målvakten.'),
      (t, 'Nu från andra stolpen', 'Sidledsförflyttning utan korsade ben.'),
      (tg2 - 0.4, 'Fånga – byt efter sex avslut', 'Låga bollar: händerna under bollen.')]
finish(d, 'svb96684', 'sidled-fran-stolpen-of-svb96684', ['Sidledsförflyttning', 'Från stolpen'], 'Tre målvakter och tränare · 15 × 15 m · Ett mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('cone', 38, 3), ('cone', 62, 3)], [lab(0.2, 1.2, (30, 14), 'RÖR KONEN'), lab(tg, tg + 1.0, (56, 20), 'FÅNGA'), lab(tg2, tg2 + 1.0, (44, 20), 'FÅNGA')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96607 Sidledsräddning från tre vinklar med utkast ============
d = Drill(); BX = (10, 6, 90, 94)
d.p('mv', 'MV', MVC, (50, 8)); d.p('t', 'T', T_COL, (50, 70))
d.p('s1', 'X1', B, (24, 40)); d.p('s2', 'X2', B, (50, 44)); d.p('s3', 'X3', B, (76, 40)); d.p('w', 'MV', MVC, (86, 90))
b = d.newball(rec(d, 't', 0))
t = d.pas(b, 0.6, rec(d, 's3', 1.6)); d.mv('mv', 0.8, 1.8, (58, 10))
d.carry(b, 's3', t, t + 0.3); tg = d.pas(b, t + 0.3, (66, 8), 0.6); d.mv('mv', tg - 0.5, tg, (64, 10))
t = catch(d, b, tg, 'mv', 0.6)
tk = d.pas(b, t + 0.2, (96, 30), 0.8); hide(d, b, tk + 0.1)                                   # utkast genom konporten
d.mv('mv', tk + 0.2, tk + 1.0, (50, 8))
b2 = d.newball((200, 200)); show(d, b2, tk + 0.4, rec(d, 't', tk + 0.4))
t = d.pas(b2, tk + 0.8, rec(d, 's1', tk + 1.8)); d.mv('mv', tk + 1.0, tk + 2.0, (42, 10))
d.carry(b2, 's1', t, t + 0.3); tg2 = d.pas(b2, t + 0.3, (34, 6), 0.6); d.mv('mv', tg2 - 0.5, tg2, (36, 8))
t = catch(d, b2, tg2, 'mv', 0.6); tk2 = d.pas(b2, t + 0.2, (4, 30), 0.8); hide(d, b2, tk2 + 0.1)
fp = [(0, 'Tre skyttar – tränaren väljer', 'Målvakten förflyttar sig efter bollens läge.'),
      (tg - 0.5, 'Kasta dig och rädda', 'Frånskjut med foten närmast bollen.'),
      (tg + 0.6, 'Utkast genom konporten: 1 poäng', 'Kasta ut snabbt och exakt.'),
      (tk + 0.8, 'Ny vinkel', 'Byt efter fyra avslut per målvakt.')]
finish(d, 'svb96607', 'sidledsraddning-tre-vinklar-utkast-of-svb96607', ['Sidledsräddning', 'Tre vinklar och utkast'], 'Fyra målvakter och tränare · 15 × 20 m · Ett mål · 2 konportar', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('cone', 92, 24), ('cone', 92, 36), ('cone', 8, 24), ('cone', 8, 36)],
       [lab(tk - 0.2, tk + 1.0, (80, 30), '+1 POÄNG'), lab(tk2 - 0.2, tk2 + 1.0, (20, 30), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb96622 5 mot 5 i tre zoner med mittjoker ============
d = Drill(); BX = (14, 4, 86, 96)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('j', 'J', JK, (50, 52))
team(d, 'b', B, [(26, 60), (74, 60), (36, 46), (64, 44), (50, 38)], [''] * 5)
team(d, 'r', R, [(30, 40), (70, 40), (40, 54), (60, 56), (50, 62)], [''] * 5)
b = d.newball(rec(d, 'm1', 0))
t = d.pas(b, 0.4, rec(d, 'b0', 1.3))
d.mv('j', t - 0.6, t + 0.3, (42, 56)); t = d.pas(b, t + 0.2, rec(d, 'j', t + 0.9)); tj = t
d.mv('b3', t - 0.6, t + 0.3, (68, 50)); t = d.pas(b, t + 0.2, rec(d, 'b3', t + 0.9))
d.mv('b4', t - 0.8, t + 0.9, (56, 22)); d.mv('r0', t - 0.2, t + 0.9, (34, 36)); d.mv('r1', t - 0.2, t + 0.9, (64, 36))
t = d.pas(b, t + 0.2, rec(d, 'b4', t + 1.0)); td = t                                            # direkt djupledspass
d.mv('m2', t - 0.6, t + 0.2, (52, 10)); tg = shoot(d, b, t + 0.1, (42, -1)); hide(d, b, tg + 0.3)
fp = [(0, '5 mot 5 + mittjoker', 'Jokern spelar med laget som har bollen.'),
      (tj - 0.3, 'Spela via jokern', '6 mot 5 i mittzonen.'),
      (td - 1.0, 'Direkt djupledspass', 'Försvarare får inte gå in i egen försvarszon.'),
      (tg - 0.3, 'Mål efter direkt djupledspass: 2 poäng', 'Målvakten täcker ytan bakom.')]
finish(d, 'svb96622', '5-mot-5-tre-zoner-mittjoker-of-svb96622', ['5 mot 5 i tre zoner', 'Med mittjoker'], '2 MV · 2 lag om 5 + 1 joker · 30 × 35 m · Två mål', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BX), ('line', [(14, 30), (86, 30)]), ('line', [(14, 70), (86, 70)])],
       [lab(tj, tj + 1.0, (40, 64), 'JOKER'), lab(td, td + 1.0, (70, 22), 'DJUPLED'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
