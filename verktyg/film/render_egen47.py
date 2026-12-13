# Övningsfabrikens egna versioner, omgång 47. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *
BX = (20, 20, 80, 80)

def dribbla(d, pid, steg, slut=None):
    """steg = [(t0, t1, pos), ...]; bollen följer spelaren hela tiden."""
    for t0, t1, q in steg: d.mv(pid, t0, t1, q)
    b = d.newball(rec(d, pid, 0)); d.carry(b, pid, 0, slut or steg[-1][1]); return b

# ============ svb241 Tunnelkull – jägarna dribblar också ============
d = Drill(); BY = (20, 26, 80, 74)
S = {'b0': (28, 32), 'b1': (50, 30), 'b2': (70, 34), 'b3': (30, 66), 'b4': (50, 68), 'b5': (72, 66), 'r0': (44, 48)}
for k, q in S.items(): d.p(k, '', R if k[0] == 'r' else B, q)
dribbla(d, 'b0', [(0.3, 2.0, (36, 40)), (2.2, 3.6, (28, 48)), (5.0, 6.6, (28, 32))], 7.2)
dribbla(d, 'b1', [(0.3, 2.0, (58, 34)), (2.2, 3.6, (66, 30)), (5.0, 6.6, (50, 30))], 7.2)
dribbla(d, 'b3', [(0.3, 2.0, (26, 56)), (2.2, 3.6, (36, 66)), (5.0, 6.6, (30, 66))], 7.2)
dribbla(d, 'b5', [(0.3, 2.0, (74, 56)), (2.2, 3.6, (76, 68)), (5.0, 6.6, (72, 66))], 7.2)
dribbla(d, 'r0', [(0.3, 2.0, (59, 50)), (2.4, 3.8, (40, 38)), (4.4, 6.4, (44, 48))], 7.2)
dribbla(d, 'b2', [(0.3, 2.0, (64, 46)), (5.0, 6.6, (70, 34))], 7.2)
d.mv('b4', 0.3, 2.0, (46, 60)); d.mv('b4', 2.2, 3.6, (72, 52))
b4 = d.newball(rec(d, 'b4', 0)); d.carry(b4, 'b4', 0, 3.6)
tt = d.pas(b4, 3.7, (56, 41), 0.7)
d.mv('b4', 3.7, 4.15, (63, 55)); d.mv('b4', 4.15, 4.6, (57, 44)); d.carry(b4, 'b4', 4.6, 5.0)
d.mv('b4', 5.0, 6.6, (50, 68)); d.carry(b4, 'b4', 5.0, 7.2)
fp = [(0, 'Alla dribblar – även jägaren', 'Titta upp när du dribblar.'),
      (2.0, 'Kullad: kasta och fånga', 'Stå bredbent.'),
      (3.6, 'Tunnel – bollen mellan benen', 'Kompisen är fri.'),
      (5.0, 'Fri igen', 'Byt jägare efter en stund.')]
finish(d, 'svb241', 'tunnelkull-jagare-dribblar-of-svb241', ['Tunnelkull', 'Jägarna dribblar också'], 'Lek · alla med boll · 20 × 15 m', fp, 'LEK',
       [('box', *BY)], [lab(2.0, 3.4, (66, 56), 'KULLAD'), lab(3.8, 4.8, (50, 36), 'TUNNEL!')])

# ============ svb364 Fallteknik – upp och vänd på två sekunder ============
d = Drill()
d.p('a', 'A', MVC, (50, 86)); d.p('b', 'B', MVC, (50, 50)); d.p('c', 'C', MVC, (50, 14))
bb = d.newball(rec(d, 'a', 0))
d.mv('b', 0.7, 1.3, (57, 50)); t = d.pas(bb, 0.5, rec(d, 'b', 1.3), 0.8); catch(d, bb, t, 'b', 0.5); t1 = t; t += 0.5
d.mv('b', t, t + 0.6, (50, 50)); d.carry(bb, 'b', t, t + 0.9); t += 0.9
d.mv('c', t + 0.2, t + 0.8, (43, 14)); t = d.pas(bb, t, rec(d, 'c', t + 0.8), 0.8); catch(d, bb, t, 'c', 0.7); t2 = t; t += 0.7
d.mv('c', t, t + 0.6, (50, 14)); d.carry(bb, 'c', t, t + 0.8); t += 0.8
d.mv('b', t + 0.2, t + 0.8, (43, 50)); t = d.pas(bb, t, rec(d, 'b', t + 0.8), 0.8); catch(d, bb, t, 'b', 0.5); t3 = t; t += 0.5
d.mv('b', t, t + 0.6, (50, 50)); d.carry(bb, 'b', t, t + 0.9); t += 0.9
d.mv('a', t + 0.2, t + 0.8, (57, 86)); t = d.pas(bb, t, rec(d, 'a', t + 0.8), 0.8); catch(d, bb, t, 'a', 0.6); hide(d, bb, t + 0.65)
tillbaka(d, t + 0.5, t + 1.2, [('a', (50, 86))])
fp = [(0, 'A skjuter till höger om B', 'B kastar sig och fångar.'),
      (t1 + 0.3, 'Upp och vänd – två sekunder', 'Mot nästa skytt.'),
      (t2, 'C fångar och skjuter tillbaka', 'Fall på sidan.'),
      (t3 + 0.3, 'Upp och vänd igen', 'Byt målvakt i mitten efter en stund.')]
gates = [('cone', x, y) for y in (86, 50, 14) for x in (40, 60)]
finish(d, 'svb364', 'fallteknik-upp-vand-of-svb364', ['Fallteknik', 'Upp och vänd på två sekunder'], '3 barn med konmål', fp, 'MÅLVAKT',
       gates, nedrakning(t1 + 0.5, t1 + 1.9, 2, (74, 50)) + nedrakning(t3 + 0.5, t3 + 1.9, 2, (74, 50)))

# ============ svb365 Spel 4 mot 4 – målskytten går i mål ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6))
team(d, 'b', B, [(34, 70), (64, 68), (40, 42), (62, 36)], [''] * 4)
team(d, 'r', R, [(36, 58), (62, 54), (42, 22), (72, 24)], [''] * 4)
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('b0', (30, 70)), ('b2', (38, 44)), ('b3', (60, 34))], fly=0.7, hold=0.3)
d.mv('r0', arr[0], arr[1], (34, 52)); d.mv('r2', arr[1], arr[2], (46, 28))
t = arr[-1]; d.mv('b3', t, t + 0.6, (58, 24)); d.carry(bb, 'b3', t, t + 0.6); t += 0.6
d.mv('m2', t - 0.1, t + 0.4, (54, 6)); tg = shoot(d, bb, t + 0.05, (44, -1)); hide(d, bb, tg + 0.3)
d.mv('b3', tg + 0.3, tg + 2.6, (50, 92)); d.mv('m1', tg + 0.6, tg + 1.6, (44, 76))
tillbaka(d, tg + 3.0, tg + 5.0, [('b3', (62, 36)), ('m1', (50, 94)), ('b0', (34, 70)), ('b2', (40, 42)), ('r0', (36, 58)), ('r2', (42, 22)), ('m2', (50, 6))])
fp = [(0, 'Spel 4 mot 4 med målvakter', 'Vanliga regler.'),
      (arr[1], 'Våga skjuta', 'Målvakt: grundposition.'),
      (tg - 0.2, 'Mål! Målskytten går i mål', 'Byt snabbt.'),
      (tg + 1.2, 'Målvakten kommer ut', 'Alla får prova att stå i mål.')]
finish(d, 'svb365', 'spel-4-mot-4-malskytten-i-mal-of-svb365', ['Spel 4 mot 4', 'Målskytten går i mål'], '4 mot 4 + 2 MV · 25 × 20 m', fp, 'MÅLVAKT',
       plan(), [lab(tg, tg + 1.0, (30, 12), 'MÅL!'), lab(tg + 0.8, tg + 2.6, (74, 86), 'BYT')])
tva_mal()

# ============ svb366 Fånga och bli fri – skicka vidare på tre sekunder ============
d = Drill(); BY = (16, 24, 84, 76)
team(d, 'r', R, [(34, 42), (64, 62)], [''] * 2)
team(d, 'b', B, [(24, 30), (76, 30), (50, 70)], [''] * 3)
team(d, 'w', JK, [(48, 34), (62, 40), (30, 62), (72, 48), (52, 54), (40, 50)], [''] * 6)
fr = d.newball(rec(d, 'r0', 0)); f2 = d.newball(rec(d, 'r1', 0)); fb = d.newball(rec(d, 'b0', 0))
d.mv('r0', 0.4, 1.6, (42, 36)); d.carry(fr, 'r0', 0, 4.0)
t = d.pas(fb, 1.0, rec(d, 'w0', 1.6), 0.6); catch(d, fb, t, 'w0', 1.2); tf = t
d.mv('w0', t + 0.3, t + 1.2, (52, 40)); d.carry(fb, 'w0', t + 0.3, t + 1.2)
d.mv('w4', t + 0.2, t + 1.4, (56, 50)); t2 = d.pas(fb, t + 1.4, rec(d, 'w4', t + 1.9), 0.5); d.carry(fb, 'w4', t2, t2 + 1.2)
d.mv('r1', 1.0, 2.4, (68, 54)); d.carry(f2, 'r1', 0, 2.5); th = d.pas(f2, 2.6, rec(d, 'w3', 3.1), 0.5); d.carry(f2, 'w3', th, th + 2.4)
d.mv('w3', th + 0.4, th + 1.8, (70, 38)); d.mv('r1', th + 0.3, th + 1.6, (60, 64))
tillbaka(d, th + 2.4, th + 3.6, [('r0', (34, 42)), ('w0', (48, 34)), ('w4', (52, 54)), ('w3', (72, 48)), ('r1', (64, 62))])
fp = [(0, 'Jägarna har skumgummibollar', 'Tre har fotbollar i händerna.'),
      (tf - 0.4, 'Fånga fotbollen – du är fri', 'Skicka vidare inom tre sekunder.'),
      (th - 0.3, 'Träffad av skumgummibollen', 'Du blir ny jägare.'),
      (t2, 'Kasta till den som är hotad', 'Titta upp.')]
finish(d, 'svb366', 'fanga-bli-fri-tre-sek-of-svb366', ['Fånga och bli fri', 'Skicka vidare på tre sekunder'], 'Lek · 12 barn · 30 × 20 m', fp, 'LEK',
       [('box', *BY)], nedrakning(tf, tf + 1.4, 3, (52, 28)) + [lab(th, th + 1.4, (80, 52), 'NY JÄGARE')])

# ============ svb367 Plocka bollen – gå ner bakom den ============
d = Drill()
par = [((32, 36), 1), ((68, 36), 1), ((32, 64), -1), ((68, 64), -1)]
for i, ((cx, cy), sy) in enumerate(par):
    a, c = 'a' + str(i), 'c' + str(i)
    d.p(a, '', B, (cx - 3, cy - 10 * sy)); d.p(c, '', R if i % 2 else B, (cx + 3, cy - 10 * sy))
    for p, x, y2 in ((a, cx - 3, cy), (c, cx + 3, cy)): d.mv(p, 0.3, 1.5, (x, y2))
    d.mv(a, 1.6, 2.1, (cx + 1, cy - 2.5)); d.mv(a, 2.1, 2.6, (cx + 3, cy))
    d.mv(c, 1.6, 2.1, (cx - 1, cy + 2.5)); d.mv(c, 2.1, 2.6, (cx - 3, cy))
    d.mv(a, 3.2, 4.6, (cx + 3, cy - 10 * sy)); d.mv(c, 3.2, 4.6, (cx - 3, cy - 10 * sy))
    ba = d.newball(rec(d, a, 0)); d.carry(ba, a, 0, 1.5); d.carry(ba, c, 2.7, 5.4)
    bc = d.newball(rec(d, c, 0)); d.carry(bc, c, 0, 1.5); d.carry(bc, a, 2.7, 5.4)
fp = [(0, 'Spring med bollen', 'Lägg ner den på en ny plats.'),
      (1.5, 'Spring till en annan boll', 'Titta efter nästa boll.'),
      (2.6, 'Ner på knä bakom bollen', 'Händerna som en korg.'),
      (3.2, 'Upp snabbt – vidare', 'Lika många bollar som barn.')]
finish(d, 'svb367', 'plocka-bollen-knä-of-svb367'.replace('ä', 'a'), ['Plocka bollen', 'Gå ner bakom den'], 'Lek · en boll per barn · 15–20 × 25–30 m', fp, 'LEK',
       [('box', *BX)], [lab(2.6, 3.2, (50, 50), 'NER PÅ KNÄ')])

# ============ svb368 Ropa och rulla ut ============
d = Drill()
team(d, 'b', B, [(28, 30), (70, 28), (30, 70), (70, 70)], [''] * 4)
team(d, 'w', JK, [(50, 30), (46, 52), (60, 46), (50, 72)], [''] * 4)
dribbla(d, 'b1', [(0.3, 2.0, (62, 36)), (2.4, 4.4, (72, 56)), (5.0, 6.6, (70, 28))], 7.0)
dribbla(d, 'b2', [(0.3, 2.0, (38, 62)), (2.4, 4.4, (26, 50)), (5.0, 6.6, (30, 70))], 7.0)
dribbla(d, 'b3', [(0.3, 2.0, (64, 76)), (2.4, 4.4, (56, 64)), (5.0, 6.6, (70, 70))], 7.0)
d.mv('b0', 0.3, 1.6, (34, 40)); b0 = d.newball(rec(d, 'b0', 0)); d.carry(b0, 'b0', 0, 2.6)
d.mv('w0', 1.8, 2.6, (38, 40)); d.carry(b0, 'w0', 2.7, 3.2); tc = 1.6
d.mv('b0', 3.0, 4.6, (26, 28)); d.mv('w2', 2.4, 3.4, (60, 54))
t = d.pas(b0, 3.2, rec(d, 'w2', 4.0), 0.8); d.mv('w2', t, t + 1.6, (66, 40)); d.carry(b0, 'w2', t, t + 2.0); tr = 3.2
d.mv('w0', 3.6, 5.0, (48, 30))
tillbaka(d, 5.2, 6.6, [('w2', (60, 46)), ('b0', (28, 30))])
fp = [(0, 'Hälften driver en boll', 'Titta upp.'),
      (tc, 'Stanna och ropa ett namn', 'Ropa tydligt.'),
      (tr - 0.4, 'Plocka upp – rulla ut', 'Som en målvakt.'),
      (tr + 1.0, 'Ta emot och driv vidare', 'Övningen fortsätter.')]
finish(d, 'svb368', 'ropa-och-rulla-ut-of-svb368', ['Ropa och rulla ut', 'Plocka upp som en målvakt'], 'Lek · hälften med boll · 15–20 × 25–30 m', fp, 'LEK',
       [('box', *BX)], [lab(tc, tc + 1.0, (30, 48), '"SAM!"'), lab(tr, tr + 0.9, (48, 48), 'RULLA')])

# ============ svb369 Passa framför – fånga innan den stannar ============
d = Drill()
team(d, 'b', B, [(28, 30), (70, 28), (30, 70), (70, 70)], [''] * 4)
team(d, 'w', JK, [(50, 30), (40, 54), (62, 50), (50, 74)], [''] * 4)
dribbla(d, 'b1', [(0.3, 2.0, (62, 36)), (2.4, 4.4, (74, 56)), (5.0, 6.6, (70, 28))], 7.0)
dribbla(d, 'b2', [(0.3, 2.0, (36, 64)), (2.4, 4.4, (24, 50)), (5.0, 6.6, (30, 70))], 7.0)
dribbla(d, 'b3', [(0.3, 2.0, (64, 76)), (2.4, 4.4, (56, 66)), (5.0, 6.6, (70, 70))], 7.0)
d.mv('b0', 0.3, 1.4, (34, 38)); b0 = d.newball(rec(d, 'b0', 0)); d.carry(b0, 'b0', 0, 1.6)
d.mv('w1', 1.5, 2.6, (58, 40)); t = d.pas(b0, 1.6, rec(d, 'w1', 2.6), 1.0); tp = 1.6
catch(d, b0, t, 'w1', 0.6); tc = t; d.mv('w1', t + 0.8, t + 2.4, (66, 60)); d.carry(b0, 'w1', t + 0.6, t + 2.6)
d.mv('b0', 2.4, 3.8, (42, 50))
tillbaka(d, t + 2.8, t + 4.2, [('w1', (40, 54)), ('b0', (28, 30))])
fp = [(0, 'Hälften driver en boll', 'Titta efter någon utan boll.'),
      (tp - 0.2, 'Passa framför mottagaren', 'I djupled.'),
      (tc - 0.3, 'Spring på bollen – fånga', 'Innan den hunnit stanna.'),
      (tc + 0.6, 'Lägg ner och driv vidare', 'Övningen fortsätter.')]
finish(d, 'svb369', 'passa-framfor-fanga-of-svb369', ['Passa framför', 'Fånga innan den stannar'], 'Lek · hälften med boll · 15–20 × 25–30 m', fp, 'LEK',
       [('box', *BX)], [lab(tc, tc + 1.0, (64, 34), 'FÅNGA')])

if __name__ == "__main__": render(C, sys.argv)
