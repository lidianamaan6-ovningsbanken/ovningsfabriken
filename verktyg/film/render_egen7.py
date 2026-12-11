# Övningsfabrikens egna versioner, omgång 7 (futsal). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
JK = WHITE
GUL = '#f2cf45'

# ============ svb35761 Futsal: 4 mot 4 + väggar med byte efter mål ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('v1', 'V', JK, (10, 40)); d.p('v2', 'V', JK, (90, 60))
team(d, 'b', B, [(30, 70), (70, 72), (40, 50), (60, 46)], [''] * 4); team(d, 'r', R, [(34, 32), (66, 30), (46, 60), (58, 58)], [''] * 4)
b = d.newball(rec(d, 'b0', 0))
t = d.pas(b, 0.4, rec(d, 'b2', 1.3)); d.mv('v1', t - 0.6, t + 0.2, (10, 36)); t = d.pas(b, t + 0.2, rec(d, 'v1', t + 1.0))
d.mv('b2', t - 0.8, t + 0.5, (34, 22)); t = d.pas(b, t + 0.02, rec(d, 'b2', t + 0.8)); tv = t                   # väggen spelar direkt
d.mv('m2', t - 0.6, t, (46, 6)); tg = shoot(d, b, t + 0.1, (56, -1)); hide(d, b, tg + 0.3)
d.mv('b2', tg + 0.4, tg + 2.0, (10, 36)); d.mv('v1', tg + 0.4, tg + 2.0, (36, 40))                              # målskytten byter med väggen
fp = [(0, '4 mot 4 + två väggar', 'Väggarna spelar med laget som har bollen – bara direkt.'),
      (1.3, 'Spela via väggen', 'Löp in i ytan efter passningen.'),
      (tv - 0.4, 'Mål efter väggpass: 2 poäng', 'Även väggarna får avsluta.'),
      (tg + 0.4, 'Målskytten byter med väggen', 'In i spelet direkt.')]
finish(d, 'svb35761', 'futsal-4-mot-4-vaggar-byte-of-svb35761', ['Futsal: 4 mot 4 + väggar', 'Byte efter mål'], '2 MV · 2 lag om 4 + 2 väggar · 30 × 15 m · Två mål', fp, 'AVSLUT',
       [('box', *BX)], [lab(tv - 0.3, tv + 0.6, (24, 30), 'VÄGG'), lab(tg, tg + 1.2, (50, 12), '+2 POÄNG'), lab(tg + 0.6, tg + 1.8, (20, 50), 'BYT')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True
fc = factor(fp); color_at(idx(d, 'v1'), lambda tt, a=(tg + 1.2) * fc: B if tt >= a else JK); color_at(idx(d, 'b2'), lambda tt, a=(tg + 1.2) * fc: JK if tt >= a else B)

# ============ svb35764 Futsal: skop-pass och avslut i hörnzon ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('mv', 'MV', MVC, (50, 6)); d.p('s', '', B, (50, 62)); d.p('f', '', B, (50, 36)); d.p('q1', '', B, (34, 84)); d.p('q2', '', B, (66, 84))
b = d.newball(rec(d, 's', 0))
t = d.pas(b, 0.4, rec(d, 'f', 1.4), 1.0); t = catch(d, b, t, 'f', 0.6); tv = t                                 # skop-pass – fångas med händerna
d.mv('s', tv - 0.6, tv + 0.4, (50, 44)); t = d.pas(b, tv + 0.1, rec(d, 's', tv + 0.7), 0.6)                      # kastar upp för volley
d.mv('mv', t - 0.4, t + 0.2, (54, 6)); tg = d.pas(b, t + 0.02, (36, -1), 0.5); hide(d, b, tg + 0.3)              # i hörnzonen
d.mv('s', tg + 0.3, tg + 1.6, (34, 84)); d.mv('f', tg + 0.3, tg + 1.6, (50, 62)); d.mv('q1', tg + 0.3, tg + 1.6, (50, 36))
b2 = d.newball((200, 200)); show(d, b2, tg + 1.6, rec(d, 'f', tg + 1.6))
t = d.pas(b2, tg + 1.8, rec(d, 'q1', tg + 2.8), 1.0); t = catch(d, b2, t, 'q1', 0.6)
d.mv('f', t - 0.6, t + 0.4, (46, 42)); t2 = d.pas(b2, t + 0.1, rec(d, 'f', t + 0.9), 0.8)                         # rullar
tg2 = d.pas(b2, t2 + 0.02, (60, -1), 0.5); hide(d, b2, tg2 + 0.3)
fp = [(0, 'Skop-pass till medspelaren', 'Medspelaren fångar bollen med händerna.'),
      (tv - 0.2, '"Volley!"', 'Bollen kastas upp – avsluta på volley.'),
      (tg - 0.2, 'Mål i hörnzonen: 2 poäng', 'Paren byter roller.'),
      (t - 0.2, '"Rull!" – direktskott', 'Stödjebenet bredvid bollen.')]
finish(d, 'svb35764', 'futsal-skop-pass-hornzon-of-svb35764', ['Futsal: skop-pass', 'Avslut i hörnzon'], '2 MV · 6 utespelare i par · 20 × 20 m · Ett mål', fp, 'AVSLUT',
       [('box', *BX), ('cone', 38, 3), ('cone', 62, 3)], [lab(tv - 0.2, tv + 0.8, (66, 36), 'VOLLEY!'), lab(tg, tg + 1.0, (36, 12), '+2 POÄNG'), lab(t - 0.2, t + 0.8, (66, 36), 'RULL!')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb35779 Futsal: kontringsvågor med nedräkning ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4))
d.p('g1', '', GUL, (16, 80)); d.p('g2', '', GUL, (86, 92)); d.p('g3', '', GUL, (80, 96))
d.p('bl1', '', B, (30, 30)); d.p('bl2', '', B, (16, 6)); d.p('bl3', '', B, (24, 4))
b = d.newball(rec(d, 'm1', 0))
d.mv('g1', 0.3, 2.0, (18, 30)); t = d.pas(b, 0.5, rec(d, 'g1', 2.0), 1.4)
d.mv('bl1', t - 1.0, t + 0.2, (26, 26)); d.mv('m2', t - 0.4, t + 0.2, (44, 6)); tg = shoot(d, b, t + 0.1, (40, -1)); hide(d, b, tg + 0.2)
b2 = d.newball((200, 200)); show(d, b2, tg + 0.3, rec(d, 'm2', tg + 0.3))                                      # blått kontrar 2 mot 1
d.mv('bl1', tg + 0.2, tg + 2.4, (40, 74)); d.mv('bl2', tg + 0.2, tg + 2.4, (64, 70)); d.mv('g1', tg + 0.4, tg + 2.4, (50, 78))
t = d.pas(b2, tg + 0.5, rec(d, 'bl1', tg + 1.8), 1.2); t = d.pas(b2, t + 0.3, rec(d, 'bl2', t + 1.0)); tc = tg + 0.3
d.mv('m1', t - 0.4, t + 0.2, (56, 94)); tg2 = shoot(d, b2, t + 0.1, (60, 101)); hide(d, b2, tg2 + 0.2)
b3 = d.newball((200, 200)); show(d, b3, tg2 + 0.3, rec(d, 'm1', tg2 + 0.3))                                    # gult kontrar 3 mot 2
d.mv('g1', tg2, tg2 + 2.2, (30, 34)); d.mv('g2', tg2, tg2 + 2.2, (70, 36)); d.mv('g3', tg2, tg2 + 2.2, (50, 44))
d.mv('bl1', tg2, tg2 + 2.2, (40, 28)); d.mv('bl2', tg2, tg2 + 2.2, (60, 30))
t = d.pas(b3, tg2 + 0.5, rec(d, 'g3', tg2 + 1.8), 1.2); t = d.pas(b3, t + 0.2, rec(d, 'g2', t + 0.9)); d.mv('m2', t - 0.4, t + 0.2, (56, 6))
tg3 = shoot(d, b3, t + 0.1, (58, -1)); hide(d, b3, tg3 + 0.2)
fp = [(0, 'Utkast framför löparen', 'Gul avslutar mot blå målvakt.'),
      (tc, 'Blått kontrar 2 mot 1', 'Sex sekunder på sig att avsluta.'),
      (tg2 + 0.2, 'Gult kontrar 3 mot 2', 'Sedan blått 4 mot 3.'),
      (tg3, 'Hinner vågen inte avsluta', 'Då får försvarande lag 1 poäng.')]
finish(d, 'svb35779', 'futsal-kontringsvagor-nedrakning-of-svb35779', ['Futsal: kontringsvågor', 'Med nedräkning'], '2 MV · 7 utespelare · 40 × 20 m · Två mål', fp, 'KONTRING',
       [('box', *BX)], countdown(tc, 6, (80, 50), (tg2 - tc) / 6) + countdown(tg2 + 0.3, 6, (80, 50), (tg3 - tg2 - 0.3) / 6) + [lab(tg2, tg2 + 0.8, (50, 88), 'MÅL'), lab(tg3, tg3 + 1.0, (50, 12), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True
for k in ('g1', 'g2', 'g3'): color_at(idx(d, k), lambda tt: GUL)

# ============ svb35786 Futsal: kontring 2 mot 0 med inspel ============
d = Drill(); BX = (16, 4, 84, 96)
d.p('m1', 'MV1', MVC, (50, 96)); d.p('m2', 'MV2', MVC, (50, 4))
d.p('a1', '', B, (18, 86)); d.p('a2', '', B, (82, 88)); d.p('c1', '', R, (18, 14)); d.p('c2', '', R, (82, 12))
b = d.newball(rec(d, 'm1', 0))
d.mv('a1', 0.3, 2.0, (20, 30)); d.mv('a2', 0.3, 2.4, (56, 18)); t = d.pas(b, 0.5, rec(d, 'a1', 2.0), 1.4)
t = d.pas(b, t + 0.2, rec(d, 'a2', t + 0.8)); d.mv('m2', t - 0.6, t, (52, 6)); tg = shoot(d, b, t + 0.02, (42, -1)); hide(d, b, tg + 0.3)   # inspel – direkt mål
b2 = d.newball((200, 200)); show(d, b2, tg + 0.3, rec(d, 'm2', tg + 0.3))
d.mv('c1', tg + 0.2, tg + 2.2, (20, 70)); d.mv('c2', tg + 0.2, tg + 2.4, (46, 82)); t = d.pas(b2, tg + 0.5, rec(d, 'c1', tg + 2.0), 1.4)
d.mv('m1', t - 0.6, t + 0.2, (44, 94)); tg2 = shoot(d, b2, t + 0.1, (56, 101)); hide(d, b2, tg2 + 0.3)
d.mv('a1', tg, tg + 2.0, (18, 14)); d.mv('a2', tg, tg + 2.0, (82, 12))
fp = [(0, 'Två löpare längs kanterna', 'Mv1 gör utkast framför den ena.'),
      (2.0, 'Spela in till medlöparen', 'Mål direkt på inspel ger 2 poäng.'),
      (tg + 0.2, 'Direkt åt andra hållet', 'Mv2 gör utkast till nästa löparpar.'),
      (tg2 - 0.2, 'Avsluta på första tillslaget', 'Fångar målvakten startar hen nästa kontring.')]
finish(d, 'svb35786', 'futsal-kontring-2-mot-0-inspel-of-svb35786', ['Futsal: kontring 2 mot 0', 'Med inspel'], '2 MV · 10 utespelare · 28 × 20 m · Två mål', fp, 'KONTRING',
       [('box', *BX)], [lab(tg, tg + 1.2, (50, 12), '+2 POÄNG'), lab(tg2, tg2 + 1.0, (50, 88), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb35793 Futsal: spelvändning via jokrar på tre passningar ============
d = Drill(); BX = (16, 12, 84, 88)
d.p('jn', 'J', JK, (50, 6)); d.p('js', 'J', JK, (50, 94)); d.p('jv', 'J', JK, (10, 50)); d.p('jo', 'J', JK, (90, 50))
team(d, 'b', B, [(30, 30), (70, 34), (34, 66), (66, 70)], [''] * 4); team(d, 'g', GUL, [(46, 40), (56, 50), (44, 60), (60, 30)], [''] * 4)
b = d.newball(rec(d, 'b2', 0)); cnt = []
t = d.pas(b, 0.4, rec(d, 'jv', 1.3)); cnt.append(t)
d.mv('b0', t - 0.6, t + 0.2, (28, 40)); t = d.pas(b, t + 0.02, rec(d, 'b0', t + 0.8)); cnt.append(t)
t = d.pas(b, t + 0.3, rec(d, 'jo', t + 1.4), 1.1); cnt.append(t); tp = t
d.mv('b1', t - 0.6, t + 0.3, (72, 44)); t = d.pas(b, t + 0.02, rec(d, 'b1', t + 0.8))
fp = [(0, '4 mot 4 + fyra jokrar', 'Jokrarna spelar bara direkt.'),
      (1.4, 'Från joker – till jokern mittemot', 'Det ger 1 poäng.'),
      (tp - 0.6, 'Inom tre passningar: 2 poäng', 'Öppna kroppen mot motsatt sida.'),
      (tp + 0.6, 'Spela vidare', 'Jokrarna rör sig längs sin sida.')]
finish(d, 'svb35793', 'futsal-spelvandning-jokrar-of-svb35793', ['Futsal: spelvändning', 'Via jokrar på tre passningar'], '12 utespelare · 4 mot 4 + 4 jokrar · 20 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], counter(cnt, (50, 18), '') + [lab(tp, tp + 1.2, (76, 40), '+2 POÄNG')])
for k in range(4): color_at(idx(d, f'g{k}'), lambda tt: GUL)

# ============ svb35799 Futsal: screen och genombrott till port ============
d = Drill(); BX = (26, 4, 74, 96)
d.p('a', '', B, (36, 80)); d.p('c', '', B, (62, 64)); d.p('f', '', R, (56, 48)); d.p('q1', '', B, (36, 92)); d.p('q2', '', B, (64, 92)); d.p('f2', '', R, (78, 30))
b = d.newball(rec(d, 'a', 0))
t = d.pas(b, 0.4, rec(d, 'c', 1.3)); d.mv('a', t - 0.6, t + 0.6, (56, 54))                                   # följer passningen och screenar
d.mv('f', t, t + 0.6, (58, 50)); d.carry(b, 'c', t, t + 0.4); d.mv('c', t + 0.4, t + 1.0, (46, 46)); d.carry(b, 'c', t + 0.4, t + 1.0); ts = t + 0.4
d.mv('f', t + 0.8, t + 2.2, (46, 30)); t = drive(d, b, 'c', t + 1.0, (50, 12), 12); hide(d, b, t + 0.3)
d.mv('a', t, t + 1.6, (64, 92)); d.mv('c', t, t + 1.6, (36, 92)); d.mv('q1', t, t + 1.2, (36, 80)); d.mv('q2', t, t + 1.2, (62, 64)); d.mv('f', t + 0.2, t + 1.6, (56, 48))
fp = [(0, 'Passa och följ passningen', 'Screena försvararen – stå still och bred.'),
      (ts, 'Gå tätt runt screenen', 'Nu blir försvararen aktiv.'),
      (t - 0.8, 'Driv genom porten: 1 poäng', 'Accelerera efter screenen.'),
      (t + 0.4, 'Byt led', 'Försvararna byter efter fem försök.')]
finish(d, 'svb35799', 'futsal-screen-genombrott-port-of-svb35799', ['Futsal: screen', 'Och genombrott till port'], '8 spelare · 10 × 20 m · En konport', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('cone', 42, 8), ('cone', 58, 8)], [lab(ts - 0.2, ts + 0.8, (70, 56), 'SCREEN'), lab(t, t + 1.0, (50, 18), '+1 POÄNG')])

# ============ svb35807 Futsal: dummy runs mot passiv försvarare ============
d = Drill(); BX = (36, 4, 64, 96)
d.p('h', '', B, (50, 86)); d.p('dr', '', B, (40, 50)); d.p('m', '', B, (60, 30)); d.p('f', '', R, (50, 44)); d.p('q', '', B, (50, 96))
b = d.newball(rec(d, 'h', 0))
d.mv('dr', 0.4, 1.6, (42, 66)); d.mv('f', 0.6, 1.8, (46, 60))                                              # dummy run drar med försvararen
d.mv('m', 1.2, 2.2, (54, 40)); t = d.pas(b, 1.6, rec(d, 'm', 2.4))                                          # passning bakom
d.mv('h', t - 0.6, t + 1.2, (50, 96)); d.mv('q', t - 0.6, t + 1.0, (50, 86))
d.carry(b, 'm', t, t + 0.4); t = d.pas(b, t + 0.4, rec(d, 'q', t + 1.4)); tq = t
d.mv('dr', t - 1.0, t + 0.6, (60, 30)); d.mv('m', t - 1.0, t + 0.6, (40, 50)); d.mv('f', t - 1.0, t + 0.6, (50, 44))
d.mv('m', t + 0.6, t + 1.6, (42, 66)); d.mv('f', t + 0.8, t + 1.8, (46, 60)); d.mv('dr', t + 1.0, t + 2.0, (56, 40)); t = d.pas(b, t + 1.2, rec(d, 'dr', t + 2.2))
fp = [(0, 'Dummy run', 'Sälj löpningen så att försvararen följer med.'),
      (1.4, 'Passa när ytan öppnas', 'Medspelaren bakom tar emot rättvänd.'),
      (tq - 0.6, 'Ställ dig sist i ledet', 'Övningen fortsätter från andra sidan.'),
      (tq + 0.8, 'Läs försvararen', 'Följer hen inte med – passa till dummy-löparen.')]
finish(d, 'svb35807', 'futsal-dummy-runs-forsvarare-of-svb35807', ['Futsal: dummy runs', 'Mot passiv försvarare'], '6 spelare + försvarare · 5 × 20 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], [lab(0.8, 1.8, (30, 64), 'DUMMY'), lab(tq + 0.6, tq + 1.6, (30, 64), 'DUMMY')])

if __name__ == "__main__": render(C, sys.argv)
