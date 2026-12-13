# Övningsfabrikens egna versioner, omgång 44. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def kolumn(d, pre, col, cx, n=4):
    for i in range(n): d.p(pre + str(i), '', col, (cx, 64 + 8 * i))

# ============ svb1987 Tågstafett – fånga för att koppla på ============
d = Drill()
kolumn(d, 'b', B, 32); kolumn(d, 'r', R, 68)
def varv(pid, cx, t, lag=0.0):
    d.mv(pid, t + lag, t + lag + 1.4, (cx + 4, 28)); d.mv(pid, t + lag + 1.4, t + lag + 1.8, (cx - 4, 28)); d.mv(pid, t + lag + 1.8, t + lag + 3.2, (cx, 64 + 6 * (lag > 0)))
def tag(pre, cx, t0):
    bb = d.newball(rec(d, pre + '0', t0)); t = t0 + 0.3
    varv(pre + '0', cx, t); d.carry(bb, pre + '0', t, t + 3.2); t += 3.2
    t = d.pas(bb, t, rec(d, pre + '1', t + 0.5), 0.5); d.carry(bb, pre + '1', t, t + 0.35); tk = t
    t = d.pas(bb, t + 0.35, rec(d, pre + '0', t + 0.85), 0.5); d.carry(bb, pre + '0', t, t + 0.3); t += 0.3
    d.mv(pre + '1', t - 0.6, t, (cx, 70))
    varv(pre + '0', cx, t); varv(pre + '1', cx, t, 0.25); d.carry(bb, pre + '0', t, t + 3.2); t += 3.45
    return tk, t
tk, te = tag('b', 32, 0.2); tag('r', 68, 0.5)
fp = [(0, 'Tågstafett', 'Runda konen och hämta nästa.'),
      (tk - 0.6, 'Kasta – fånga – koppla på', 'Tappad boll: kasta igen.'),
      (tk + 1.2, 'Två i tåget', 'Håll ihop runt konen.'),
      (te - 0.8, 'Hämta nästa', 'Först klart vinner.')]
finish(d, 'svb1987', 'tagstafett-fanga-koppla-pa-of-svb1987', ['Tågstafett', 'Fånga för att koppla på'], 'Lek · lag om 4–6', fp, 'LEK',
       [('cone', 32, 26), ('cone', 68, 26), ('line', [(50, 20), (50, 92)])], [lab(tk - 0.2, tk + 0.9, (50, 58), 'FÅNGA')])

# ============ svb1988 Bilda kedja – bollen gör dig fri ============
d = Drill(); BX = (20, 20, 80, 80)
d.p('r0', 'J', R, (50, 50))
team(d, 'b', B, [(30, 30), (64, 28), (72, 52), (30, 68), (52, 72), (40, 46)], [''] * 6)
b1 = d.newball(rec(d, 'b1', 0)); b2 = d.newball(rec(d, 'b3', 0))
d.mv('r0', 0.3, 1.6, (66, 46)); d.mv('b2', 0.3, 1.6, (74, 40))
t = d.pas(b1, 0.9, rec(d, 'b2', 1.5), 0.6); d.carry(b1, 'b2', t, t + 1.4); tf = t
d.mv('r0', 1.6, 2.4, (68, 44))
t = d.pas(b1, tf + 1.4, rec(d, 'b0', tf + 2.1), 0.7); d.carry(b1, 'b0', t, t + 0.4)
d.mv('r0', 2.6, 4.0, (54, 66)); d.mv('b4', 2.6, 3.8, (58, 68)); tk = 4.0
d.mv('b4', tk, tk + 0.6, (57, 64))
d.mv('r0', tk + 0.6, tk + 2.4, (40, 56)); d.mv('b4', tk + 0.6, tk + 2.4, (44, 58))
d.mv('b5', tk + 0.8, tk + 2.4, (32, 52))
t = d.pas(b2, tk + 1.6, rec(d, 'b5', tk + 2.3), 0.7); d.carry(b2, 'b5', t, t + 0.6); te = t + 0.6
tillbaka(d, te, te + 1.6, [('r0', (50, 50)), ('b2', (72, 52)), ('b4', (52, 72)), ('b5', (40, 46))])
fp = [(0, 'Bilda kedja', 'Jägaren kullar – de jagade har två bollar.'),
      (tf - 0.3, 'Kasta till den som är hotad', 'Med boll är du fri – högst tre sekunder.'),
      (tk - 0.2, 'Kullad: ta jägaren i handen', 'Nu jagar ni två.'),
      (te - 0.7, 'Rädda med bollen igen', 'Fyra i kedjan: dela på er.')]
finish(d, 'svb1988', 'bilda-kedja-bollen-fri-of-svb1988', ['Bilda kedja', 'Bollen gör dig fri'], 'Lek · 20 × 20 m', fp, 'LEK',
       [('box', *BX)], [lab(tf, tf + 1.2, (80, 34), 'FRI'), lab(tk - 0.1, tk + 1.0, (66, 76), 'KULLAD'), lab(te - 0.6, te + 0.4, (24, 46), 'FRI')])

# ============ svb1989 Killerball – fånga och rädda en kompis ============
d = Drill(); BX = (20, 20, 80, 80)
team(d, 'b', B, [(30, 30), (50, 28), (70, 34), (68, 60), (46, 52), (30, 66), (56, 72), (36, 46)], [''] * 8)
ba = d.newball(rec(d, 'b0', 0)); bb = d.newball(rec(d, 'b6', 0)); bc = d.newball(rec(d, 'b2', 0))
d.mv('b0', 0.3, 1.0, (34, 34)); th = d.pas(ba, 1.0, rec(d, 'b4', 1.6), 0.6)
d.carry(ba, 'b4', th, th + 1.6); tsit = th
d.mv('b6', 0.6, 1.6, (54, 70)); tc = d.pas(bb, 2.0, rec(d, 'b3', 2.6), 0.6); catch(d, bb, tc, 'b3', 0.6)
d.mv('b4', tc + 0.8, tc + 2.0, (44, 40)); d.carry(ba, 'b4', tc + 0.8, tc + 2.0); tr = tc + 0.8
d.mv('b2', 0.4, 2.0, (72, 40)); t = d.pas(bc, tr + 0.6, rec(d, 'b7', tr + 1.2), 0.6); d.carry(bc, 'b7', t, t + 0.6); te = t
d.mv('b3', tc + 0.6, tc + 1.8, (64, 54)); d.carry(bb, 'b3', tc + 0.6, tc + 1.8)
tillbaka(d, te + 0.6, te + 2.0, [('b0', (30, 30)), ('b6', (56, 72)), ('b4', (46, 52)), ('b2', (70, 34)), ('b3', (68, 60))])
fp = [(0, 'Killerball', 'Alla mot alla med tre mjuka bollar.'),
      (tsit - 0.2, 'Träff under knähöjd: sätt dig', 'Res dig när din kullare blir kullad.'),
      (tc - 0.1, 'Fångad boll: kastaren är kullad', 'Du räddar också en sittande.'),
      (tr, 'Rest upp – med i leken igen', 'Rör dig hela tiden.')]
finish(d, 'svb1989', 'killerball-fanga-radda-of-svb1989', ['Killerball', 'Fånga och rädda en kompis'], 'Lek · 20 × 20 m', fp, 'LEK',
       [('box', *BX)], [lab(tsit, tc, (46, 62), 'SITT'), lab(tc, tc + 1.0, (78, 66), 'FÅNGAD!'), lab(tr, tr + 1.0, (34, 38), 'RES DIG')])

# ============ svb1990 Kängurustafett – kasta och fånga vid konen ============
d = Drill()
kolumn(d, 'b', B, 32); kolumn(d, 'r', R, 68)
def kanguru(pre, cx, t0):
    p = pre + '0'; bb = d.newball(rec(d, p, t0)); t = t0 + 0.3
    y = 64
    for i in range(4):
        y -= 9; d.mv(p, t, t + 0.35, (cx, y)); d.carry(bb, p, t, t + 0.35); t += 0.55
    tu = t; q = d.pas(bb, t, (cx + 3, 24), 0.45); t = d.pas(bb, q, rec(d, p, q + 0.45), 0.45); d.carry(bb, p, t, t + 0.3); t += 0.3
    for i in range(4):
        y += 9; d.mv(p, t, t + 0.35, (cx, y)); d.carry(bb, p, t, t + 0.35); t += 0.55
    t = d.pas(bb, t, rec(d, pre + '1', t + 0.5), 0.5); d.carry(bb, pre + '1', t, t + 0.4)
    return tu, t
tu, te = kanguru('b', 32, 0.2); kanguru('r', 68, 0.6)
fp = [(0, 'Kängurustafett', 'En boll mellan knäna, en i händerna.'),
      (1.0, 'Små snabba hopp', 'Tappar du – ta upp och fortsätt.'),
      (tu, 'Vid konen: kasta upp och fånga', 'Fånga högt med båda händer.'),
      (te - 0.5, 'Nästa i laget', 'Många lag med få spelare.')]
finish(d, 'svb1990', 'kangurustafett-kasta-fanga-of-svb1990', ['Kängurustafett', 'Kasta och fånga vid konen'], 'Lek · lag om 4', fp, 'LEK',
       [('cone', 32, 20), ('cone', 68, 20), ('line', [(50, 14), (50, 92)])], [lab(tu, tu + 1.2, (50, 30), 'KASTA UPP')])

# ============ svb384 Speldjup bakåt – vänd bort från pressen ============
d = Drill()
d.p('m0', 'A', MVC, (30, 66)); d.p('m1', 'B', MVC, (50, 88)); d.p('m2', 'C', MVC, (70, 66)); d.p('t', 'T', T_COL, (50, 66))
bb = d.newball(rec(d, 'm0', 0))
t = d.pas(bb, 0.5, rec(d, 'm1', 1.2), 0.7); tp1 = t
d.mv('t', 0.7, t + 0.2, (54, 80)); d.mv('m1', t, t + 0.4, (44, 88)); d.carry(bb, 'm1', t, t + 0.4); t += 0.4
t = d.pas(bb, t, rec(d, 'm0', t + 0.7), 0.7); d.carry(bb, 'm0', t, t + 0.3)
d.mv('m1', t, t + 0.6, (50, 88)); hide(d, bb, t + 0.3)
b2 = d.newball(rec(d, 'm2', t + 0.6)); t = d.pas(b2, t + 0.9, rec(d, 'm1', t + 1.6), 0.7); tp2 = t
d.mv('t', t - 0.9, t + 0.2, (46, 80)); d.mv('m1', t, t + 0.4, (56, 88)); d.carry(b2, 'm1', t, t + 0.4); t += 0.4
t = d.pas(b2, t, rec(d, 'm2', t + 0.7), 0.7); d.carry(b2, 'm2', t, t + 0.3); hide(d, b2, t + 0.35)
tillbaka(d, t, t + 1.2, [('m1', (50, 88))])
fp = [(0, 'A passar till B', 'Utgångsposition nära målområdet.'),
      (tp1 - 0.3, 'Tränaren pressar', 'Ta emot bort från pressen.'),
      (tp1 + 0.5, 'Passa tillbaka med insidan', 'Sedan ny boll från C.'),
      (tp2 - 0.3, 'Titta på pressen före mottagningen', 'Vänd bort och spela vidare.')]
finish(d, 'svb384', 'speldjup-bakat-vand-bort-press-of-svb384', ['Speldjup bakåt', 'Vänd bort från pressen'], '3 MV + tränare · ett mål', fp, 'MÅLVAKT',
       [('box', 30, 82, 70, 100)], [lab(tp1, tp1 + 1.0, (30, 84), 'BORT'), lab(tp2, tp2 + 1.0, (70, 84), 'BORT')])
ett_mal(100)

# ============ svb385 Speldjup bakåt – långa passningar mot målzon ============
d = Drill()
d.p('m0', 'A', MVC, (28, 50)); d.p('m1', 'B', MVC, (50, 88)); d.p('m2', 'C', MVC, (50, 12))
bb = d.newball(rec(d, 'm0', 0))
t = d.pas(bb, 0.5, rec(d, 'm1', 1.3), 0.8); d.carry(bb, 'm1', t, t + 0.4); t += 0.4
d.mv('m2', t, t + 1.0, (54, 14)); t = d.pas(bb, t, rec(d, 'm2', t + 1.3), 1.3); tz1 = t; d.carry(bb, 'm2', t, t + 0.35); t += 0.35
t = d.pas(bb, t, rec(d, 'm0', t + 0.8), 0.8); d.carry(bb, 'm0', t, t + 0.35); t += 0.35
t = d.pas(bb, t, rec(d, 'm2', t + 0.8), 0.8); d.carry(bb, 'm2', t, t + 0.35); t += 0.35
d.mv('m1', t, t + 1.0, (46, 86)); t = d.pas(bb, t, rec(d, 'm1', t + 1.3), 1.3); tz2 = t; d.carry(bb, 'm1', t, t + 0.4); hide(d, bb, t + 0.45)
tillbaka(d, t + 0.4, t + 1.4, [('m1', (50, 88)), ('m2', (50, 12))])
fp = [(0, 'A passar till B', 'B tar emot.'),
      (tz1 - 1.3, 'Lång passning mot målzonen', 'Träff i zonen: 1 poäng.'),
      (tz1 + 0.4, 'C – A – C', 'Passa och ta emot.'),
      (tz2 - 1.3, 'Lång passning tillbaka', 'Stödfoten bredvid bollen.')]
finish(d, 'svb385', 'speldjup-bakat-langa-malzon-of-svb385', ['Speldjup bakåt', 'Långa passningar mot målzon'], '3 MV · mål 40–60 m isär', fp, 'MÅLVAKT',
       [('zone', 38, 6, 62, 22, (242, 207, 69), 'MÅLZON'), ('zone', 38, 78, 62, 94, (242, 207, 69), 'MÅLZON')],
       [lab(tz1, tz1 + 1.0, (72, 12), '+1'), lab(tz2, tz2 + 1.0, (72, 88), '+1')])
tva_mal()

# ============ svb386 Speldjup bakåt – C ska vara med ============
d = Drill()
d.p('m1', 'A', MVC, (50, 94)); d.p('m2', 'B', MVC, (50, 6)); d.p('c', 'C', MVC, (30, 52)); d.p('x', 'X1', B, (70, 52))
team(d, 'r', R, [(44, 66), (56, 38)], ['O', 'O'])
bb = d.newball(rec(d, 'm1', 0))
arr = kedja(d, bb, 0.4, [('c', (26, 66)), ('x', (72, 58)), ('c', (28, 42)), ('x', (70, 34))], fly=0.7, hold=0.35)
d.mv('r0', arr[0] - 0.3, arr[1], (36, 64)); d.mv('r1', arr[1], arr[2], (60, 50)); d.mv('r0', arr[2] - 0.3, arr[3], (40, 46)); d.mv('r1', arr[3] - 0.3, arr[3] + 0.4, (62, 38))
t = arr[-1]; tm = d.pas(bb, t, rec(d, 'm2', t + 0.7), 0.7); catch(d, bb, tm, 'm2', 0.5); hide(d, bb, tm + 0.55)
tillbaka(d, tm + 0.4, tm + 1.8, [('c', (30, 52)), ('x', (70, 52)), ('r0', (44, 66)), ('r1', (56, 38))])
fp = [(0, 'A, B, C och X1 mot två', 'Målvakten C spelar ute.'),
      (arr[0], 'Gör planen stor', 'C ska vara med i serien.'),
      (arr[2], 'Fem passningar i rad', 'Snabb omställning vid bollförlust.'),
      (tm - 0.1, 'Längs marken till B: poäng', 'Lag O: mål i valfritt mål.')]
finish(d, 'svb386', 'speldjup-bakat-c-med-of-svb386', ['Speldjup bakåt', 'C ska vara med'], '4 mot 2 med 3 MV · 25 × 20 m', fp, 'MÅLVAKT',
       plan(), counter(arr + [tm], (90, 50), '') + [lab(tm, tm + 1.0, (70, 10), '+1')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
