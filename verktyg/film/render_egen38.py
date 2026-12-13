# Övningsfabrikens egna versioner, omgång 38. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb60661 Återerövring med bevakning bakom ============
d = Drill()
d.p('m', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(30, 72), (66, 74), (40, 58), (60, 60), (36, 22), (64, 22)], [''] * 6)
team(d, 'r', R, [(46, 48), (56, 52), (44, 16), (58, 26)], [''] * 4)
bb = d.newball(rec(d, 'm', 0))
d.mv('b0', 0.3, 1.0, (32, 74)); t = d.pas(bb, 0.4, rec(d, 'b0', 1.2), 0.8); d.carry(bb, 'b0', t, t + 0.35); t += 0.35
tp = d.pas(bb, t, rec(d, 'r0', t + 0.8), 0.8); d.mv('r0', tp, tp + 0.4, (48, 46)); d.carry(bb, 'r0', tp, tp + 0.4)
d.mv('b2', tp - 0.3, tp + 0.6, (44, 50)); d.mv('b3', tp - 0.2, tp + 0.8, (54, 44))                            # stänger passningen framåt
d.mv('b4', tp, tp + 1.0, (42, 20)); d.mv('b5', tp, tp + 1.0, (58, 28))                                         # bevakar bakom
tw = win(d, bb, 'b2', 'r0', tp + 0.5, lead=0.5)
d.mv('b2', tw, tw + 0.4, (42, 54)); d.carry(bb, 'b2', tw, tw + 0.4); d.mv('r0', tw, tw + 0.6, (50, 42))
d.mv('b0', tw - 0.4, tw + 0.6, (30, 66)); t = d.pas(bb, tw + 0.45, rec(d, 'b0', tw + 1.1), 0.65); d.carry(bb, 'b0', t, t + 0.4)
fp = [(0, 'Målvakten startar – passning till mittcirkeln', 'Motståndarna vill spela framåt.'),
      (tp - 0.2, 'Pressa direkt i mittcirkeln', 'Stäng passningen framåt.'),
      (tp + 0.4, 'Backlinjen bevakar bakom', 'I spelyta 2.'),
      (tw, 'Vunnen inom sex sekunder: 1 poäng', 'Når bollen spelyta 2: poäng till dem.')]
finish(d, 'svb60661', 'ateroverring-bevakning-bakom-sex-sek-of-svb60661', ['Återerövring med bevakning bakom', 'Sex sekunder'], 'Lag mot lag + MV · 70 × 65 m · zoner', fp, 'ÅTERERÖVRING',
       [('box', *BXF), ('zone', 38, 40, 62, 60, (255, 255, 255), 'MITTCIRKEL'), ('zone', 28, 10, 72, 32, (255, 255, 255), 'SPELYTA 2')],
       nedrakning(tp, tw, 6, (86, 50)) + [lab(tw, tw + 1.0, (28, 46), '+1')])
tva_mal()

# ============ svb60662 Matchspel stor plan – återerövring ger poäng ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(24, 72), (40, 76), (60, 76), (76, 72), (32, 56), (50, 58), (68, 54), (26, 36), (50, 30), (74, 36)], [''] * 10)
team(d, 'r', R, [(26, 18), (42, 14), (58, 14), (74, 18), (34, 30), (52, 40), (66, 30), (30, 48), (50, 66), (72, 46)], [''] * 10)
bb = d.newball(rec(d, 'b5', 0))
d.mv('b6', 0.3, 1.0, (68, 50)); t = d.pas(bb, 0.4, rec(d, 'b6', 1.1), 0.7); d.carry(bb, 'b6', t, t + 0.3); t += 0.3
d.mv('r9', t - 0.3, t + 0.4, (72, 42)); tl = d.pas(bb, t + 0.05, rec(d, 'r9', t + 0.5), 0.45)
d.mv('r9', tl, tl + 0.4, (74, 46)); d.carry(bb, 'r9', tl, tl + 0.4)
d.mv('b6', tl, tl + 0.5, (72, 50)); d.mv('b9', tl + 0.1, tl + 0.8, (78, 40))
tr = win(d, bb, 'b6', 'r9', tl + 0.4, lead=0.4)
d.mv('b6', tr, tr + 0.4, (70, 48)); d.carry(bb, 'b6', tr, tr + 0.4); d.mv('r9', tr, tr + 0.5, (78, 52))
d.mv('b8', tr - 0.4, tr + 0.6, (54, 24)); t = d.pas(bb, tr + 0.45, rec(d, 'b8', tr + 1.15), 0.7); d.carry(bb, 'b8', t, t + 0.4)
fp = [(0, 'Matchspel på stor plan', 'Vanliga matchregler.'),
      (tl - 0.2, 'Bollförlust', 'Reagera direkt.'),
      (tl + 0.4, 'Närmaste pressar', 'Stäng passningsvägarna.'),
      (tr - 0.1, 'Tillbaka inom fem sekunder: 1 poäng', 'Anfall igen.')]
finish(d, 'svb60662', 'matchspel-stor-plan-ateroverring-poang-of-svb60662', ['Matchspel på stor plan', 'Återerövring ger poäng'], 'Lag mot lag · fullstor plan', fp, 'ÅTERERÖVRING',
       plan(), nedrakning(tl, tr, 5, (92, 50)) + [lab(tr, tr + 1.0, (88, 60), '+1')])
tva_mal()

# ============ svb60761 Matchspel stor plan – mål på inlägg ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(24, 74), (40, 78), (60, 78), (76, 74), (34, 56), (52, 58), (68, 54), (24, 36), (46, 30), (78, 38)], [''] * 10)
team(d, 'r', R, [(26, 16), (42, 14), (58, 14), (74, 16), (32, 30), (50, 34), (68, 30), (30, 50), (50, 52), (70, 50)], [''] * 10)
bb = d.newball(rec(d, 'b5', 0))
arr = kedja(d, bb, 0.4, [('b6', (70, 52)), ('b9', (80, 30))], fly=0.7)
t = arr[-1]; d.mv('b9', t, t + 1.0, (82, 14)); d.carry(bb, 'b9', t, t + 1.0); d.mv('r3', t, t + 1.0, (76, 12)); t += 1.0
d.mv('b8', t - 1.0, t + 0.6, (52, 12)); d.mv('b7', t - 1.0, t + 0.7, (38, 16)); d.mv('r1', t - 0.6, t + 0.6, (42, 10)); d.mv('r2', t - 0.6, t + 0.6, (58, 10))
ti = d.pas(bb, t + 0.05, rec(d, 'b8', t + 0.8), 0.75)
d.mv('m2', ti - 0.3, ti + 0.2, (54, 6)); tg = shoot(d, bb, ti + 0.05, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Matchspel på stor plan', 'Bredd – hitta kanten.'),
      (arr[1] - 0.3, 'Ut till kanten', 'Fyll straffområdet.'),
      (ti - 0.7, 'Inlägg!', 'Första stolpe, andra stolpe, bakåt.'),
      (tg - 0.2, 'Mål på inlägg: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb60761', 'matchspel-stor-plan-inlagg-dubbelt-of-svb60761', ['Matchspel på stor plan', 'Mål på inlägg ger dubbelt'], 'Lag mot lag · fullstor plan', fp, 'AVSLUT',
       plan(), [lab(tg, tg + 1.2, (24, 12), '+2 POÄNG')])
tva_mal()

# ============ svb60782 Pendelspel – försvara straffområdet och flytta upp ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'r', R, [(32, 76), (44, 78), (56, 78), (68, 76)], [''] * 4); team(d, 'u', R, [(32, 24), (44, 22), (56, 22), (68, 24)], [''] * 4)
d.p('j0', 'J', JK, (36, 52)); d.p('j1', 'J', JK, (64, 50)); d.p('t', 'T', T_COL, (84, 72))
bb = d.newball(rec(d, 't', 0))
for pid, q in [('r0', (38, 84)), ('r1', (46, 86)), ('r2', (54, 86)), ('r3', (62, 84))]: d.mv(pid, 0.3, 1.2, q)
d.mv('r2', 1.0, 1.7, (52, 85)); ti = d.pas(bb, 0.6, rec(d, 'r2', 1.6), 1.0)                           # inspel mot gyllene zonen
d.carry(bb, 'r2', ti, ti + 0.3); d.mv('j1', ti - 0.5, ti + 0.3, (60, 62)); t = d.pas(bb, ti + 0.3, rec(d, 'j1', ti + 1.0), 0.7); d.carry(bb, 'j1', t, t + 0.3)
tu = t + 0.2
for pid, q in [('r0', (34, 62)), ('r1', (45, 62)), ('r2', (56, 62)), ('r3', (66, 62))]: d.mv(pid, ti + 0.4, tu + 1.0, q)
d.mv('j1', t + 0.3, t + 1.0, (62, 54)); d.carry(bb, 'j1', t + 0.3, t + 1.0)
d.mv('j0', t, t + 1.0, (40, 40)); t2 = d.pas(bb, t + 1.05, rec(d, 'j0', t + 1.75), 0.7); d.carry(bb, 'j0', t2, t2 + 0.3)
for pid, q in [('u0', (38, 16)), ('u1', (46, 14)), ('u2', (54, 14)), ('u3', (62, 16))]: d.mv(pid, t2 - 0.6, t2 + 0.4, q)
d.mv('u1', t2 + 0.3, t2 + 0.9, (47, 15)); ti2 = d.pas(bb, t2 + 0.3, rec(d, 'u1', t2 + 1.2), 0.9); d.carry(bb, 'u1', ti2, ti2 + 0.4)
tillbaka(d, ti2 + 0.5, ti2 + 2.0, [('r0', (32, 76)), ('r1', (44, 78)), ('r2', (56, 78)), ('r3', (68, 76)), ('j1', (64, 50)), ('j0', (36, 52))])
fp = [(0, 'Inspel mot gyllene zonen', 'Kom på plats före inspelet.'),
      (ti - 0.2, 'Vinn bollen – till jokern', 'Rensa om det behövs.'),
      (tu, 'Flytta upp tillsammans', 'Över konlinjen innan inspelet: 1 poäng.'),
      (t2, 'Övningen vänder', 'Andra backlinjen försvarar.')]
finish(d, 'svb60782', 'pendelspel-forsvara-straffomradet-of-svb60782', ['Pendelspel', 'Försvara straffområdet och flytta upp'], '2 backlinjer + 2 jokrar · 52 × 65 m', fp, 'FÖRSVARSSPEL',
       plan() + [('line', [(16, 66), (84, 66)]), ('line', [(16, 34), (84, 34)]), ('zone', 36, 80, 64, 92, (255, 220, 80), 'GYLLENE ZONEN')],
       [lab(tu + 0.9, tu + 1.9, (88, 62), '+1')])
tva_mal()

# ============ svb60789 Spelövning – försvara straffområdet, inlägg ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(36, 76), (50, 70), (64, 76), (44, 52), (58, 48), (40, 28), (60, 26), (24, 40)], [''] * 8)
team(d, 'r', R, [(36, 22), (50, 18), (64, 22), (42, 40), (58, 44), (44, 70), (60, 72), (76, 60)], [''] * 8)
bb = d.newball(rec(d, 'b1', 0))
arr = kedja(d, bb, 0.4, [('b3', (42, 54)), ('b7', (24, 36))], fly=0.7)
t = arr[-1]; d.mv('b7', t, t + 1.0, (20, 14)); d.carry(bb, 'b7', t, t + 1.0); d.mv('r0', t, t + 1.0, (26, 16)); t += 1.0
d.mv('b6', t - 1.2, t + 0.6, (56, 12)); d.mv('b5', t - 1.2, t + 0.6, (42, 18)); d.mv('r2', t - 0.8, t + 0.6, (62, 12)); d.mv('r1', t - 0.8, t + 0.6, (48, 12))
ti = d.pas(bb, t + 0.05, rec(d, 'b6', t + 0.85), 0.8)
d.mv('m2', ti - 0.3, ti + 0.2, (54, 6)); tg = shoot(d, bb, ti + 0.05, (45, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Försvara straffområdet', 'Fasta spelare i korridorerna.'),
      (arr[1] - 0.3, 'Ut i ytterzonen', 'En från varje lag får gå in.'),
      (ti - 0.7, 'Inlägg – fyll straffområdet', 'Försvararna: följ din spelare.'),
      (tg - 0.2, 'Mål efter inlägg: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb60789', 'forsvara-straffomradet-inlagg-dubbelt-of-svb60789', ['Spelövning', 'Försvara straffområdet – inlägg ger dubbelt'], 'Lag mot lag + 2 MV · planhalva · korridorer', fp, 'FÖRSVARSSPEL',
       plan() + [('line', [(30, 4), (30, 96)]), ('line', [(70, 4), (70, 96)])], [lab(tg, tg + 1.2, (76, 12), '+2 POÄNG')])
tva_mal()

# ============ svb60790 Matchspel stor plan – räddningar och blockar ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(28, 82), (42, 84), (58, 84), (72, 82), (32, 66), (50, 68), (68, 66), (30, 46), (50, 44), (70, 46)], [''] * 10)
team(d, 'r', R, [(26, 24), (42, 20), (58, 20), (74, 24), (32, 54), (50, 56), (68, 54), (36, 72), (54, 74), (66, 74)], [''] * 10)
bb = d.newball(rec(d, 'r5', 0))
d.mv('r8', 0.3, 1.0, (54, 72)); t = d.pas(bb, 0.4, rec(d, 'r8', 1.1), 0.7); d.carry(bb, 'r8', t, t + 0.3); t += 0.3
d.mv('b5', t - 0.6, t + 0.3, (53, 77)); tb = d.pas(bb, t, rec(d, 'b5', t + 0.3), 0.3)                          # blockat skott
d.mv('r7', tb - 0.4, tb + 0.4, (42, 78)); t = d.pas(bb, tb, rec(d, 'r7', tb + 0.55), 0.55)                      # retur
d.mv('m1', t - 0.1, t + 0.3, (46, 94)); ts = d.pas(bb, t + 0.05, rec(d, 'm1', t + 0.45), 0.4); catch(d, bb, ts, 'm1', 0.6); hide(d, bb, ts + 0.65)
tillbaka(d, ts + 0.6, ts + 1.6, [('b5', (50, 68)), ('r7', (36, 72)), ('r8', (54, 74)), ('m1', (50, 95))])
fp = [(0, 'Matchspel på stor plan', 'Vanliga matchregler.'),
      (tb - 0.4, 'Gå på skytten – täck skottet', 'Blockerat skott: 1 poäng.'),
      (tb + 0.2, 'Retur!', 'Målvakt: rätt position.'),
      (ts - 0.1, 'Räddning: 1 poäng', 'Mål: 1 poäng till anfallarna.')]
finish(d, 'svb60790', 'matchspel-stor-plan-raddning-block-of-svb60790', ['Matchspel på stor plan', 'Räddningar och blockar ger poäng'], 'Lag mot lag · fullstor plan', fp, 'FÖRSVARSSPEL',
       plan(), [lab(tb, tb + 0.9, (70, 82), 'BLOCK +1'), lab(ts, ts + 1.0, (30, 90), 'RÄDDNING +1')])
tva_mal()

# ============ svb69618 Inte nudda boll – med egen boll ============
d = Drill(); BX = (26, 22, 74, 78)
team(d, 'b', B, [(30, 32), (30, 50), (30, 68)], [''] * 3); d.p('t1', 'L', T_COL, (44, 16)); d.p('t2', 'L', T_COL, (58, 84))
K = [d.newball(rec(d, p, 0)) for p in ('b0', 'b1', 'b2')]
L1 = d.newball(rec(d, 't1', 0)); L2 = d.newball(rec(d, 't2', 0))
for i, (p, y) in enumerate([('b0', 32), ('b1', 50), ('b2', 68)]):
    d.mv(p, 0.6, 2.0, (50, y + (4 if i == 0 else -3))); d.carry(K[i], p, 0.6, 2.0)
    if p != 'b1': d.mv(p, 2.0, 3.4, (70, y)); d.carry(K[i], p, 2.0, 3.4)
th = d.pas(L1, 1.2, rec(d, 'b1', 2.0), 0.8); tm = d.pas(L1, th, rec(d, 't2', th + 0.8), 0.8); catch(d, L1, tm, 't2', 0.4); hide(d, L1, tm + 0.45)
d.carry(K[1], 'b1', 2.0, 2.4); d.mv('b1', 2.4, 3.6, (52, 82)); d.carry(K[1], 'b1', 2.4, 3.6); hide(d, K[1], 3.65)
t2 = d.pas(L2, 1.8, (52, 20), 1.1); hide(d, L2, t2 + 0.05)
tillbaka(d, 4.6, 6.2, [('b0', (30, 32)), ('b2', (30, 68)), ('b1', (30, 50))])
for i, p in [(0, 'b0'), (2, 'b2')]: d.carry(K[i], p, 4.6, 6.2)
fp = [(0, 'Alla på ena kortsidan med egen boll', 'Ledarna längs långsidorna.'),
      (0.6, 'Signal – dribbla över!', 'Titta upp, ändra fart.'),
      (th - 0.2, 'Träffad under knät', 'Går över till ledarna.'),
      (3.4, 'Över! Nästa omgång', 'Fortsätt tills alla är träffade.')]
finish(d, 'svb69618', 'inte-nudda-boll-egen-boll-of-svb69618', ['Inte nudda boll', 'Spring över med egen boll'], 'Spelare + ledare · 15 × 12 m', fp, 'LEK',
       [('box', *BX)], [lab(th, th + 1.0, (54, 60), 'TRÄFF')])

if __name__ == "__main__": render(C, sys.argv)
