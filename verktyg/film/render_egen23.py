# Övningsfabrikens egna versioner, omgång 23. Varje film visar VÅRT upplägg (se data/omgjorda.json).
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

# ============ svb320 Målvakt: avstyr dribblingen ============
d = Drill()
d.p('A', 'A', B, (50, 90)); d.p('B', 'B', MVC, (50, 8)); d.p('C', 'C', B, (70, 94)); d.p('Dd', 'D', MVC, (30, 94))
b = d.newball(rec(d, 'A', 0))
d.mv('A', 0.4, 2.2, (50, 40)); d.carry(b, 'A', 0.4, 2.2); d.mv('B', 1.4, 2.6, (50, 26))                                    # målvakten möter
d.mv('A', 2.2, 2.7, (44, 34)); d.carry(b, 'A', 2.2, 2.6); t = d.pas(b, 2.6, rec(d, 'B', 2.9), 0.3); tr = t                # B tar bollen
t = catch(d, b, t, 'B', 0.6); d.mv('A', tr + 0.2, tr + 2.0, (50, 90)); d.mv('B', t, t + 1.0, (50, 10)); d.carry(b, 'B', t, t + 1.0)
fp = [(0, 'A dribblar mot B:s mål', 'B går ut och möter.'),
      (1.4, 'Låg position – händerna nära marken', 'Gå ut i rätt ögonblick.'),
      (tr - 0.2, 'Bollen i händerna: 1 poäng', 'Kasta dig mot bollen, inte benen.'),
      (tr + 0.8, 'A backar – B utmanar C', 'Förbi och mål: 2 poäng till anfallaren.')]
finish(d, 'svb320', 'mv-avstyr-dribbling-hander-of-svb320', ['Målvakt: avstyr dribblingen', 'Ta bollen med händerna'], 'Fyra barn · två mål 10–15 m', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BXF)], [lab(tr, tr + 1.2, (70, 26), '+1 MV')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb321 Djupledsspel – målvakten först till bollen ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 60), (66, 62), (40, 40), (62, 44)], [''] * 4); team(d, 'r', R, [(42, 54), (58, 50), (34, 36), (70, 38)], [''] * 4)
b = d.newball(rec(d, 'b0', 0))
d.mv('b2', 0.2, 1.0, (44, 42)); t = d.pas(b, 0.4, rec(d, 'b2', 1.2)); d.mv('r2', t - 0.4, t + 0.4, (38, 40))
d.mv('b2', t + 0.1, t + 1.0, (48, 32)); d.carry(b, 'b2', t + 0.1, t + 1.0); ti = t + 0.8                                   # in i anfallszonen
d.mv('b2', t + 1.0, t + 1.8, (50, 22)); t = d.pas(b, t + 1.0, rec(d, 'm2', t + 1.8), 0.8); d.mv('m2', t - 1.0, t, (50, 18)); tm = t   # för lång – målvakten först
t = catch(d, b, t, 'm2', 0.6); d.mv('m2', t, t + 0.8, (50, 8)); d.carry(b, 'm2', t, t + 0.8)
fp = [(0, 'Fyra mot fyra i mittzonen', 'In i anfallszonen – avsluta.'),
      (ti - 0.4, 'Driver in – motståndarna stannar', 'Ingen får följa med.'),
      (tm - 0.8, 'Bollen släpps för långt – målvakten går', 'Snabbt och bestämt.'),
      (tm - 0.1, 'Först till bollen: 1 poäng till målvakten', 'Ta den med händerna.')]
finish(d, 'svb321', 'djupled-mv-forst-till-bollen-of-svb321', ['Djupledsspel', 'Målvakten först till bollen'], '2 MV · 4 mot 4 · 35 × 25 m · Tre zoner', fp, 'FÖRHINDRA OCH RÄDDA AVSLUT',
       [('box', *BXF), ('line', [(16, 30), (84, 30)]), ('line', [(16, 70), (84, 70)])], [lab(tm, tm + 1.2, (72, 16), '+1 MV')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb323 Spelbredd och speldjup – halvt rättvänd ============
d = Drill(); BX = (16, 16, 84, 84)
d.p('A', 'A', B, (50, 56)); d.p('Bb', 'B', B, (22, 70)); d.p('Cc', 'C', B, (50, 80)); d.p('Dd', 'D', B, (78, 44)); d.p('E', 'E', B, (50, 20))
b = d.newball(rec(d, 'A', 0)); cnt = []; t = 0.4
for pid, mvp in [('Bb', (24, 66)), ('Cc', (46, 78)), ('A', (52, 60)), ('Dd', (76, 48)), ('E', (52, 22))]:
    d.mv(pid, t - 0.2, t + 0.6, mvp); t = d.pas(b, t, rec(d, pid, t + 0.9)); cnt.append(t)
    if pid != 'E':
        d.carry(b, pid, t + 0.05, t + 0.35); t += 0.4
fp = [(0, 'A–B–C–A–D–E', 'Fem barn – bred och djup yta.'),
      (cnt[1] - 0.2, 'Halvt rättvänd mottagning', 'Se både bollen och nästa.'),
      (cnt[3] - 0.3, 'Första touchen framåt', 'Passa på rätt fot.'),
      (cnt[4] - 0.2, 'Hel kedja – räkna på två minuter', 'Vänd från E.')]
finish(d, 'svb323', 'spelbredd-speldjup-halvt-rattvand-of-svb323', ['Spelbredd och speldjup', 'Halvt rättvänd mottagning'], 'Fem barn · 30 × 20 m', fp, 'PASSNING',
       [('box', *BX)], counter(cnt, (90, 70), ''))

# ============ svb338 Smålagsspel: väggspel med ett tillslag ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(30, 68), (66, 54), (42, 44)], [''] * 3); team(d, 'r', R, [(44, 58), (58, 42), (36, 28)], [''] * 3)
b = d.newball(rec(d, 'b0', 0))
d.mv('b0', 0.3, 1.0, (36, 60)); d.carry(b, 'b0', 0.3, 1.0); d.mv('r0', 0.5, 1.2, (40, 54))
t = d.pas(b, 1.1, rec(d, 'b1', 1.8), 0.7); d.mv('b0', 1.2, 2.5, (46, 30)); tw = t                                           # vägg – ett tillslag
t = d.pas(b, t + 0.05, rec(d, 'b0', 2.6), 0.75); d.mv('r2', t - 0.6, t + 0.3, (40, 26))
d.mv('m2', t, t + 0.4, (46, 8)); tg = shoot(d, b, t + 0.02, (56, -1)); hide(d, b, tg + 0.3)
fp = [(0, 'Tre mot tre med målvakter', 'Mål: 1 poäng.'),
      (tw - 0.5, 'Väggen: ett tillslag', 'Väggspel: 1 poäng.'),
      (tg - 0.3, 'Mål direkt efter väggen: 3 poäng', 'Avsluta direkt.'),
      (tg + 0.4, 'Passa och spring', 'Ropa på bollen.')]
finish(d, 'svb338', 'smalag-vaggspel-ett-tillslag-of-svb338', ['Smålagsspel: väggspel', 'Med ett tillslag'], '2 MV · 3 mot 3 · 30 × 20 m', fp, 'AVSLUT',
       [('box', *BXF)], [lab(tw, tw + 0.9, (80, 50), 'ETT TILLSLAG'), lab(tg, tg + 1.2, (72, 12), '+3 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb341 Lek: vem är rädd för...? ============
d = Drill()
d.p('j', '', R, (50, 50))
team(d, 'p', B, [(26, 12), (40, 12), (54, 12), (68, 12), (82, 12)], [''] * 5)
bl = [d.newball(rec(d, 'p%d' % k, 0)) for k in range(5)]
TS = 1.2
for k, (x, y, dt) in enumerate([(22, 88, 2.6), (40, 48, 1.4), (58, 88, 2.8), (76, 88, 2.5), (84, 88, 2.7)]):
    d.mv('p%d' % k, TS, TS + dt, (x, y)); d.carry(bl[k], 'p%d' % k, TS, TS + dt)
d.mv('j', TS + 0.4, TS + 1.4, (44, 50)); T1 = TS + 1.4
hide(d, bl[1], T1 + 0.2); d.mv('p1', T1 + 0.3, T1 + 1.0, (40, 50)); d.mv('p1', T1 + 1.0, T1 + 2.2, (62, 50)); d.mv('j', T1 + 0.4, T1 + 1.6, (30, 64))
fp = [(0, '\"Vem är rädd för mig?\" – \"Inte jag!\"', 'Alla med boll vid kortsidan.'),
      (TS, 'Driv över till andra sidan', 'Titta upp – var finns luckan?'),
      (T1 - 0.1, 'Kullad: lämna bollen', 'Ställ dig på mittlinjen.'),
      (T1 + 1.0, 'På linjen: bara i sidled', 'Sist kullad vinner.')]
finish(d, 'svb341', 'lek-vem-ar-radd-mittlinjen-of-svb341', ['Lek: vem är rädd för...?', 'Kullade på mittlinjen'], 'Alla barn med boll · en jagare', fp, 'LEK',
       [('box', 16, 8, 92, 92), ('line', [(16, 50), (92, 50)])], [lab(0.2, TS, (50, 30), 'INTE JAG!'), lab(T1, T1 + 1.2, (30, 40), 'KULLAD')])
fc = factor(fp); swap_rep(d, 'p1', T1 * fc, B, R)

# ============ svb342 Lek: stafett zick-zack – alla med boll ============
d = Drill()
YS = [26, 35, 44, 53, 62, 71]
team(d, 'b', B, [(40, y) for y in YS], [''] * 6)
bl = [d.newball(rec(d, 'b%d' % k, 0)) for k in range(6)]
t = 0.6; ts = t
for x, y in [(47, 66.5), (33, 57.5), (47, 48.5), (33, 39.5), (47, 30.5), (40, 17)]:
    d.mv('b5', t, t + 0.6, (x, y)); d.carry(bl[5], 'b5', t, t + 0.6); t += 0.6
for k in range(5): d.mv('b%d' % k, t - 0.4, t + 0.6, (40, YS[k + 1]))
d.mv('b5', t, t + 0.7, (40, 26)); d.carry(bl[5], 'b5', t, t + 0.7)
for k in range(5): d.carry(bl[k], 'b%d' % k, t - 0.4, t + 0.6)
te = t + 0.7
fp = [(0, 'Alla med boll – sulan på i kön', 'Armlängds avstånd.'),
      (ts + 0.2, 'Sista driver zick-zack', 'Små touch runt kamraterna.'),
      (te - 1.2, 'Först i kön – alla ett steg bakåt', 'Då startar nästa.'),
      (te, 'Klart när alla är tillbaka', 'Heja på varandra.')]
finish(d, 'svb342', 'lek-stafett-zickzack-boll-of-svb342', ['Lek: stafett zick-zack', 'Alla med boll'], 'Lag om sex · en boll var', fp, 'LEK',
       [('cone', 32, 26), ('cone', 32, 71)], [lab(ts + 0.3, ts + 1.6, (64, 50), 'ZICK-ZACK')])

# ============ svb350 Lek: stafett-tafatt – kulla med passning ============
d = Drill(); BX = (36, 14, 86, 86)
team(d, 'r', R, [(20, 44), (20, 52), (20, 60), (20, 68), (20, 76)], [''] * 5)
team(d, 'b', B, [(52, 30), (72, 34), (60, 56), (78, 66), (48, 74)], [''] * 5)
b = d.newball(rec(d, 'r0', 0))
d.mv('r0', 0.4, 1.8, (44, 48)); d.carry(b, 'r0', 0.4, 1.8); t = d.pas(b, 1.9, rec(d, 'b2', 2.6), 0.7); th = t               # träff på fötterna
d.mv('b2', t + 0.1, t + 1.0, (64, 62)); d.mv('r0', t - 0.2, t + 0.8, (54, 54)); t = d.pas(b, t + 0.2, rec(d, 'r0', t + 0.8), 0.6)
d.mv('r0', t + 0.1, t + 1.6, (24, 48)); d.carry(b, 'r0', t + 0.1, t + 1.6); t = d.pas(b, t + 1.7, rec(d, 'r1', t + 2.2), 0.5); to = t
d.mv('r0', to, to + 1.0, (12, 82)); d.mv('r1', to + 0.2, to + 1.4, (40, 60)); d.carry(b, 'r1', to + 0.2, to + 1.4)
d.mv('b4', 1.0, 2.6, (54, 80)); d.mv('b0', 1.2, 2.8, (60, 24))
fp = [(0, 'Rött på led – blått i ytan', 'Tränaren tar tiden.'),
      (th - 0.6, 'Kulla med en passning på fötterna', 'Insidan – sikta lågt.'),
      (to - 1.4, 'Dribbla tillbaka – lämna över', 'Bollen nära foten.'),
      (to + 0.2, 'Nästa springer ut', 'Alla har kullat: byt uppgift.')]
finish(d, 'svb350', 'lek-stafett-tafatt-passning-of-svb350', ['Lek: stafett-tafatt', 'Kulla med passning'], 'Två lag om fem · en fotboll', fp, 'LEK',
       [('box', *BX)], [lab(th, th + 1.0, (70, 50), 'TRÄFF'), lab(to - 0.3, to + 0.7, (12, 40), 'LÄMNA ÖVER')])

if __name__ == "__main__": render(C, sys.argv)
