# Övningsfabrikens egna versioner, omgång 40. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

# ============ svb60753 Pendelspel med löpningar – gyllene zonen ============
d = Drill(); BX = (24, 4, 76, 96)
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
team(d, 'b', B, [(34, 74), (62, 64), (40, 56), (66, 42), (40, 36), (58, 30)], [''] * 6)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', None), ('b1', (64, 62)), ('b2', (42, 46))], fly=0.7, hold=0.3)
t = arr[-1]; arr2 = kedja(d, bb, t, [('b3', (68, 34)), ('b4', (46, 18))], fly=0.7, hold=0.3)
d.mv('b5', arr2[0], arr2[1] + 0.3, (58, 22))
t = arr2[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.5), 0.5); catch(d, bb, tm, 'm2', 0.5); hide(d, bb, tm + 0.55)
tillbaka(d, tm + 0.4, tm + 1.8, [('b0', (34, 74)), ('b1', (62, 64)), ('b2', (40, 56)), ('b3', (66, 42)), ('b4', (40, 36)), ('b5', (58, 30))])
fp = [(0, 'Från målvakt till målvakt', 'Mittlinjen är offsidelinje.'),
      (arr[-1], 'Över mittlinjen', 'Högst tre passningar kvar.'),
      (arr2[0] + 0.1, 'Fyll på in i gyllene zonen', 'Passningen slås utifrån.'),
      (tm - 0.2, 'Till målvakten – vänd', 'Nu åt andra hållet.')]
finish(d, 'svb60753', 'pendelspel-lopningar-gyllene-zonen-of-svb60753', ['Pendelspel med löpningar', 'In i gyllene zonen på tre passningar'], 'Lag + 2 MV · 52 × 40 m', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('line', [(24, 50), (76, 50)]), ('zone', 34, 8, 66, 22, (255, 220, 80), 'GYLLENE ZONEN'), ('zone', 34, 78, 66, 92, (255, 220, 80), 'GYLLENE ZONEN')],
       counter(arr2 + [tm], (86, 30), '') + [lab(arr2[1], arr2[1] + 0.9, (80, 14), 'I ZONEN')])
tva_mal()

# ============ svb58510 Doppboll med joker ============
d = Drill(); BX = (30, 14, 70, 86)
team(d, 'b', B, [(40, 72), (40, 44), (62, 48), (58, 30)], [''] * 4); d.p('j', 'J', JK, (56, 62))
team(d, 'r', R, [(48, 58), (50, 36), (36, 26), (64, 20)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0)); hl = 0.7
d.mv('j', 0.4, 1.1, (58, 60)); t = d.pas(bb, 0.6, rec(d, 'j', 1.3), 0.7); d.carry(bb, 'j', t, t + hl); t1 = t; t += hl
d.mv('b1', t - 0.6, t + 0.3, (38, 42)); t = d.pas(bb, t, rec(d, 'b1', t + 0.7), 0.7); d.carry(bb, 'b1', t, t + hl); t2 = t; t += hl
d.mv('r0', t1, t2, (44, 50)); d.mv('r2', t2 - 0.4, t2 + 0.6, (38, 32))
d.mv('b3', t - 1.0, t + 0.8, (54, 10)); d.mv('r3', t - 0.8, t + 0.6, (62, 14)); tg = d.pas(bb, t, rec(d, 'b3', t + 0.8), 0.8); d.carry(bb, 'b3', tg, tg + 0.6)
fp = [(0, 'Kasta och fånga – inte springa med bollen', 'Jokern spelar med laget med bollen.'),
      (t1, 'Doppa – titta upp – kasta', 'Doppa varje gång du fångat.'),
      (t2 + 0.2, 'Löp bakom linjen', 'I rätt ögonblick.'),
      (tg, 'Fånga och doppa bakom linjen: mål!', 'Bytt spelriktning ger längre mållinje.')]
finish(d, 'svb58510', 'doppboll-med-joker-of-svb58510', ['Doppboll', 'Med joker'], '4 + joker mot 4 · 20 × 15 m', fp, 'LEK',
       [('box', *BX)], [lab(t1, t1 + hl, (72, 66), 'DOPPA'), lab(t2, t2 + hl, (26, 44), 'DOPPA'), lab(tg, tg + 1.0, (30, 8), 'MÅL')])

# ============ svb58429 Isolerade skott – målvakten ropar foten ============
d = Drill(); BX = (28, 4, 72, 96)
d.p('m1', 'MV', MVC, (50, 95)); d.p('m2', 'MV', MVC, (50, 5))
d.p('p0', '', B, (32, 84)); d.p('p1', '', B, (28, 90)); d.p('q0', '', B, (68, 16)); d.p('q1', '', B, (72, 10))
b1 = d.newball(rec(d, 'p0', 0)); b2 = d.newball(rec(d, 'q0', 0))
d.mv('p0', 0.4, 1.8, (47, 54)); d.carry(b1, 'p0', 0.4, 1.8); d.mv('p0', 1.8, 2.3, (56, 48)); d.carry(b1, 'p0', 1.8, 2.3)
d.mv('m2', 2.0, 2.4, (47, 5)); tg = shoot(d, b1, 2.35, (42, -1)); hide(d, b1, tg + 0.3)
d.mv('p0', tg, tg + 2.2, (32, 84))
d.mv('q0', tg + 0.2, tg + 1.6, (53, 46)); d.carry(b2, 'q0', tg + 0.2, tg + 1.6); d.mv('q0', tg + 1.6, tg + 2.1, (44, 52)); d.carry(b2, 'q0', tg + 1.6, tg + 2.1)
d.mv('m1', tg + 1.8, tg + 2.2, (53, 95)); tg2 = shoot(d, b2, tg + 2.15, (58, 101)); hide(d, b2, tg2 + 0.3)
d.mv('q0', tg2, tg2 + 2.0, (68, 16))
fp = [(0, 'Driv fram till konan', 'Blicken uppe.'),
      (1.7, 'Riktningsförändring – lyssna', 'Målvakten ropar foten.'),
      (tg, 'Sist i ledet', 'Nästa från andra hållet.'),
      (tg + 1.9, 'Skjut med rätt fot', 'Byt sida: driv från andra stolpen.')]
finish(d, 'svb58429', 'isolerade-skott-ropar-foten-of-svb58429', ['Isolerade skott', 'Målvakten ropar foten'], '2 led + 2 MV · 15 × 15 m', fp, 'AVSLUT',
       [('box', *BX), ('cone', 50, 50)], [lab(1.8, 2.6, (40, 14), 'VÄNSTER!'), lab(tg + 1.6, tg + 2.4, (60, 86), 'HÖGER!')])
tva_mal()

# ============ svb58423 Distansskott i överläge – direktskott ============
d = Drill(); BX = (30, 4, 70, 96)
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(38, 74), (62, 72), (50, 60), (50, 30)], [''] * 4); team(d, 'r', R, [(38, 26), (62, 28), (50, 40), (50, 68)], [''] * 4)
bb = d.newball(rec(d, 'b0', 0))
arr = kedja(d, bb, 0.4, [('b1', (64, 70))], fly=0.7)
d.mv('r3', 0.8, 1.8, (58, 68)); t = arr[-1]
d.mv('b2', t - 0.4, t + 0.4, (48, 58)); t = d.pas(bb, t, rec(d, 'b2', t + 0.7), 0.7)
d.mv('m2', t + 0.4, t + 1.0, (55, 6)); tg = d.pas(bb, t + 0.02, (44, -1), 1.0); hide(d, bb, tg + 0.3)
d.mv('b3', tg - 0.6, tg + 0.2, (48, 16))
fp = [(0, '3 + MV mot 1 på egen planhalva', 'Skjut därifrån.'),
      (t - 0.7, 'Flytta bollen tills läget öppnas', 'Spelaren framme bryter.'),
      (t, 'Direktskott!', 'Första tillslaget.'),
      (tg - 0.2, 'Mål på direktskott: 2 poäng', 'Följ upp på retur.')]
finish(d, 'svb58423', 'distansskott-overlage-direktskott-of-svb58423', ['Distansskott i överläge', 'Direktskott ger dubbelt'], '3 + MV mot 1 på varje planhalva · 20 × 15 m', fp, 'AVSLUT',
       [('box', *BX), ('line', [(30, 50), (70, 50)])], [lab(tg, tg + 1.2, (22, 12), '+2 POÄNG')])
tva_mal()

# ============ svb58419 Nummerboll för målvakter – två bollar ============
d = Drill(); BX = (28, 20, 72, 80)
for i, p in enumerate([(36, 30), (62, 28), (66, 58), (44, 70), (32, 52)]): d.p('k%d' % (i + 1), str(i + 1), MVC, p)
for pid, q, a in [('k1', (40, 34), 0.0), ('k2', (58, 32), 0.4), ('k3', (62, 54), 0.2), ('k4', (48, 66), 0.6), ('k5', (36, 48), 0.3)]:
    d.mv(pid, 1.4 + a, 3.0 + a, q)
A = d.newball(rec(d, 'k1', 0)); Bb = d.newball(rec(d, 'k3', 0))
def kast(b, t, seq):
    out = []
    for pid in seq:
        t = d.pas(b, t, rec(d, pid, t + 0.8), 0.8); d.carry(b, pid, t, t + 0.5); out.append(t); t += 0.5
    return out
ta = kast(A, 0.4, ['k2', 'k3', 'k4', 'k5']); tb = kast(Bb, 0.6, ['k4', 'k5', 'k1', 'k2'])
fp = [(0, 'Spela i nummerordning', 'Ett till två, två till tre …'),
      (0.6, 'Två bollar samtidigt', 'Den andra startar hos nummer 3.'),
      (ta[1], 'Titta efter nästa nummer', 'Fånga med händerna framför.'),
      (ta[3] - 0.6, 'Rulla – kasta – kasta dig', 'Byt sätt efter en stund.')]
finish(d, 'svb58419', 'nummerboll-malvakter-tva-bollar-of-svb58419', ['Nummerboll för målvakter', 'Två bollar'], 'Målvaktsgrupp · 20 × 15 m', fp, 'MÅLVAKT', [('box', *BX)], [])

# ============ svb58388 Pendelspel med joker mot två försvarare ============
d = Drill(); BX = (30, 4, 70, 96)
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(38, 76), (40, 44), (62, 28)], [''] * 3); d.p('j', 'J', JK, (60, 60)); team(d, 'r', R, [(48, 62), (52, 38)], ['', ''])
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (36, 78)), ('j', (60, 58)), ('b1', (38, 44)), ('b2', (62, 26))], fly=0.7, hold=0.3)
d.mv('r0', arr[0], arr[1] + 0.2, (54, 62)); d.mv('r1', arr[1], arr[2] + 0.3, (46, 40))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.6), 0.6); catch(d, bb, tm, 'm2', 0.5); hide(d, bb, tm + 0.55)
fp = [(0, 'Från målvakt till målvakt', 'Jokern hjälper anfallarna.'),
      (arr[1], 'Spela via jokern', 'Passa förbi försvararen.'),
      (arr[3] - 0.3, 'Gör ytan stor', 'Försvarare: stäng tillsammans.'),
      (tm - 0.1, 'Framme utan att de rört bollen: 1 poäng', 'Bryter de: 2 poäng till dem.')]
finish(d, 'svb58388', 'pendelspel-joker-tva-forsvarare-of-svb58388', ['Pendelspel', 'Med joker mot två försvarare'], '3 + joker mot 2 + 2 MV · 30 × 20 m', fp, 'PASSNING',
       [('box', *BX)], [lab(tm, tm + 1.0, (70, 10), '+1')])

# ============ svb58384 3 mot 3 med målvakter – via målvakten ============
d = Drill(); BX = (34, 4, 66, 96)
d.p('m1', 'MV', MVC, (50, 92)); d.p('m2', 'MV', MVC, (50, 8))
team(d, 'b', B, [(40, 72), (60, 64), (50, 44)], [''] * 3); team(d, 'r', R, [(46, 60), (58, 50), (46, 28)], [''] * 3)
bb = d.newball(rec(d, 'b0', 0))
d.mv('r0', 0.4, 1.0, (42, 66)); t = d.pas(bb, 0.6, rec(d, 'm1', 1.2), 0.6); d.carry(bb, 'm1', t, t + 0.4); tv = t                    # via målvakten
d.mv('b1', t - 0.2, t + 0.5, (62, 62)); t = d.pas(bb, t + 0.4, rec(d, 'b1', t + 1.1), 0.7); d.carry(bb, 'b1', t, t + 0.3)
d.mv('b2', t - 0.4, t + 0.5, (56, 38)); d.mv('r1', t - 0.2, t + 0.6, (60, 44)); t = d.pas(bb, t + 0.3, rec(d, 'b2', t + 0.95), 0.65)
d.mv('m2', t, t + 0.4, (54, 8)); tg = shoot(d, bb, t + 0.05, (44, -1)); hide(d, bb, tg + 0.3)
fp = [(0, 'Spel 3 mot 3', 'Målvakterna får inte pressas.'),
      (tv - 0.4, 'Använd målvakten när det är trångt', 'Spela framåt direkt efteråt.'),
      (tv + 0.9, 'Snabbt framåt', 'Gör planen stor.'),
      (tg - 0.2, 'Mål via egen målvakt: 2 poäng', 'Annat mål: 1 poäng.')]
finish(d, 'svb58384', 'tre-mot-tre-via-malvakten-of-svb58384', ['3 mot 3 med målvakter', 'Spel via målvakten ger dubbelt'], '3 mot 3 + 2 MV · 30 × 15 m', fp, 'SMÅLAGSSPEL',
       [('box', *BX), ('line', [(34, 16), (66, 16)]), ('line', [(34, 84), (66, 84)])], [lab(tg, tg + 1.2, (24, 12), '+2 POÄNG')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
