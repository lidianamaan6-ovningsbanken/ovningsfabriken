# Övningsfabrikens egna versioner, omgång 67. Varje film visar VÅRT upplägg (se data/omgjorda.json).
from egen_hjalp import *

def driv(d, pid, b, t0, pts, seg):
    t = t0
    for q in pts: d.mv(pid, t, t + seg, q); d.carry(b, pid, t, t + seg); t += seg
    return t

# ============ svb95 Målvakter: skott, utrullning och driv ============
d = Drill()
d.p('a', '1', MVC, (40, 70)); d.p('mb', '2', MVC, (50, 8)); d.p('mc', '3', MVC, (74, 44))
bb = d.newball(rec(d, 'a', 0))
d.mv('mb', 0.3, 0.9, (46, 9)); ts = d.pas(bb, 0.4, rec(d, 'mb', 1.2), 0.8); tc = catch(d, bb, ts, 'mb', 0.6)
tr = d.pas(bb, tc, rec(d, 'mc', tc + 1.3), 1.3); d.carry(bb, 'mc', tr, tr + 0.3)
d.mv('a', ts, tr + 0.4, (50, 8)); d.mv('mb', tc + 0.2, tr + 1.6, (74, 44))
t = driv(d, 'mc', bb, tr + 0.3, [(60, 60), (40, 70)], 1.1)
d.mv('a', t - 0.5, t + 0.2, (54, 9)); ts2 = d.pas(bb, t, rec(d, 'a', t + 0.7), 0.7); tc2 = catch(d, bb, ts2, 'a', 1.2)
fp = [(0, 'Mv1 skjuter längs marken', 'Mv2 fångar.'),
      (tc, 'Rulla ut till Mv3', 'Mv1 och Mv2 följer bollens väg.'),
      (tr + 0.3, 'Mv3 driver', 'Till Mv1:s startplats.'),
      (t - 0.2, 'Skott i midjehöjd', 'Nästa gång längs marken.')]
finish(d, 'svb95', 'malvakter-skott-utrullning-tva-hojder-of-svb95', ['Målvakter: skott, utrullning och driv', 'Två höjder'], '3 målvakter · 20 m', fp, 'MÅLVAKT',
       [('box', *BXF), ('cone', 40, 74)], [lab(ts - 0.4, ts + 0.5, (72, 20), 'MARK'), lab(ts2 - 0.3, ts2 + 0.8, (72, 20), 'MIDJA')])
ett_mal(0)

# ============ svb96 Målvakter: inläggskast och utkast ============
d = Drill()
d.p('a', '1', MVC, (24, 60)); d.p('mb', '2', MVC, (52, 40)); d.p('mc', '3', MVC, (80, 40))
bb = d.newball(rec(d, 'a', 0))
d.mv('mb', 0.3, 1.4, (50, 34)); tc = d.pas(bb, 0.4, rec(d, 'mb', 1.5), 1.1); tc2 = catch(d, bb, tc, 'mb', 0.4)
tg = d.pas(bb, tc2, (50, -1), 1.2); hide(d, bb, tg + 0.3)
d.mv('a', tc2, tg + 1.0, (50, 92)); d.mv('mb', tg, tg + 1.2, (40, 56))
b2 = ny_boll(d, tg + 0.5, rec(d, 'mc', tg + 0.5)); d.carry(b2, 'mc', tg + 0.5, tg + 1.0)
d.mv('a', tg + 1.0, tg + 2.0, (54, 62)); tc3 = d.pas(b2, tg + 1.0, rec(d, 'a', tg + 2.1), 1.1); tc4 = catch(d, b2, tc3, 'a', 0.4)
tg2 = d.pas(b2, tc4, (50, -1), 1.4); hide(d, b2, tg2 + 0.3)
b3 = ny_boll(d, tg2 + 0.5, rec(d, 'mc', tg2 + 0.5)); d.carry(b3, 'mc', tg2 + 0.5, tg2 + 1.8)
fp = [(0, 'Inläggskast till Mv2', 'Högsta punkten, två händer.'),
      (tc2, 'Utkast mot tomma målet', 'Kasta direkt.'),
      (tg + 0.4, 'Mv3 kastar till Mv1', 'Ett nytt inlägg.'),
      (tc4, 'Utkast igen', 'Byt riktning efter en stund.')]
finish(d, 'svb96', 'malvakter-inlaggskast-hogsta-punkten-of-svb96', ['Målvakter: inläggskast och utkast', 'Högsta punkten'], '3 målvakter · 30–40 m', fp, 'MÅLVAKT',
       [], [lab(tc - 0.3, tc + 0.6, (70, 30), 'HÖGST UPP'), lab(tc3 - 0.3, tc3 + 0.6, (74, 62), 'HÖGST UPP')])
tva_mal()

# ============ svb94 Speluppbyggnad via målvakten – dubbla mål ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('m3', '3', MVC, (8, 50))
team(d, 'b', B, [(22, 78), (50, 76), (78, 78), (36, 48), (64, 48)], [''] * 5)
team(d, 'r', R, [(40, 62), (60, 62), (30, 30), (50, 26), (70, 30)], [''] * 5)
bb = d.newball(rec(d, 'm1', 0))
t = d.pas(bb, 0.4, rec(d, 'b0', 1.3), 0.9); d.carry(bb, 'b0', t, t + 0.3)
t = d.pas(bb, t + 0.3, rec(d, 'b1', t + 1.1), 0.8); d.carry(bb, 'b1', t, t + 0.3); d.mv('r0', t - 0.8, t + 0.4, (46, 72))
t = d.pas(bb, t + 0.3, rec(d, 'm1', t + 1.0), 0.7); d.carry(bb, 'm1', t, t + 0.4)
t = d.pas(bb, t + 0.4, rec(d, 'b2', t + 1.3), 0.9); d.carry(bb, 'b2', t, t + 0.3)
d.mv('b4', t - 0.6, t + 0.6, (66, 36)); t = d.pas(bb, t + 0.3, rec(d, 'b4', t + 1.1), 0.8); d.carry(bb, 'b4', t, t + 0.3)
t = driv(d, 'b4', bb, t + 0.3, [(60, 22)], 0.8); d.mv('r4', t - 1.0, t, (66, 22))
d.mv('m2', t - 0.6, t + 0.2, (54, 8)); tg = shoot(d, bb, t + 0.05, (44, -1)); hide(d, bb, tg + 0.3)
b2 = ny_boll(d, tg + 0.5, rec(d, 'm2', tg + 0.5)); d.carry(b2, 'm2', tg + 0.5, tg + 2.0)
tillbaka(d, tg, tg + 1.8, [('b4', (64, 48)), ('r0', (40, 62)), ('r4', (70, 30)), ('m2', (50, 6))])
fp = [(0, 'Utkast till kanten', 'Sedan till den centrala försvararen.'),
      (2.0, 'Lag O pressar', 'Tillbaka till Mv1.'),
      (3.6, 'Mv1 bygger upp', 'Spela bort från pressen.'),
      (tg - 0.2, 'Mål via Mv1', 'Räknas dubbelt.')]
finish(d, 'svb94', 'speluppbyggnad-malvakten-dubbla-mal-of-svb94', ['Speluppbyggnad via målvakten', 'Dubbla mål'], 'MV + 5 mot 5 + MV · 60 × 40 m', fp, 'MÅLVAKT',
       plan(), [lab(tg, tg + 1.2, (72, 10), 'MÅL x2')])
tva_mal()

# ============ svb93 Speldjup bakåt – poäng med ett tillslag ============
d = Drill()
d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); d.p('m3', '3', MVC, (8, 50))
team(d, 'b', B, [(24, 66), (50, 60), (76, 66), (34, 34), (66, 34)], [''] * 5)
team(d, 'r', R, [(36, 52), (62, 50), (50, 40), (28, 22), (72, 22)], [''] * 5)
bb = d.newball(rec(d, 'b1', 0))
t = d.pas(bb, 0.4, rec(d, 'b2', 1.2), 0.8); d.carry(bb, 'b2', t, t + 0.3); d.mv('r1', 0.6, t + 0.3, (68, 58))
d.mv('b2', t + 0.3, t + 1.0, (74, 76)); d.carry(bb, 'b2', t + 0.3, t + 1.0)
t = d.pas(bb, t + 1.0, rec(d, 'm1', t + 1.9), 0.9); t1 = t
t = d.pas(bb, t + 0.05, rec(d, 'b0', t + 1.0), 0.9); d.carry(bb, 'b0', t, t + 0.3)
d.mv('b3', t - 0.8, t + 0.6, (30, 24)); t = d.pas(bb, t + 0.3, rec(d, 'b3', t + 1.4), 1.0); d.carry(bb, 'b3', t, t + 0.3)
d.mv('m2', t - 0.4, t + 0.4, (44, 8)); t = d.pas(bb, t + 0.3, rec(d, 'm2', t + 1.0), 0.7); t2 = t
t = d.pas(bb, t + 0.05, rec(d, 'b4', t + 1.1), 1.0); d.carry(bb, 'b4', t, t + 1.4)
fp = [(0, 'Lag X äger bollen', 'Passa till valfri målvakt.'),
      (t1 - 0.4, 'Direkt tillbaka', 'Ett tillslag – en poäng.'),
      (t1 + 1.2, 'Nu den andra målvakten', 'Byt sida snabbt.'),
      (t2, 'Ett tillslag igen', '+1 poäng.')]
finish(d, 'svb93', 'speldjup-poang-ett-tillslag-of-svb93', ['Speldjup bakåt', 'Poäng med ett tillslag'], 'MV + 5 mot 5 + MV · 60 × 40 m', fp, 'MÅLVAKT',
       plan(), [lab(t1, t1 + 1.0, (72, 88), '+1'), lab(t2, t2 + 1.0, (72, 12), '+1')])
tva_mal()

# ============ svb92 Speldjup bakåt – låret och vristen ============
d = Drill()
d.p('m1', '1', MVC, (14, 50)); d.p('m2', '2', MVC, (50, 92)); d.p('m3', '3', MVC, (50, 6))
team(d, 'b', B, [(28, 74), (70, 66), (60, 36), (36, 40)], ['X1', 'X2', 'X3', 'X4'])
bb = d.newball(rec(d, 'm1', 0))
d.mv('m2', 0.3, 1.4, (48, 84)); t = d.pas(bb, 0.4, rec(d, 'm2', 1.7), 1.3); d.carry(bb, 'm2', t, t + 0.4)
t = d.pas(bb, t + 0.4, rec(d, 'b0', t + 1.2), 0.8); d.carry(bb, 'b0', t, t + 0.3)
t = d.pas(bb, t + 0.3, rec(d, 'm2', t + 1.1), 0.8); d.carry(bb, 'm2', t, t + 0.3)
t = d.pas(bb, t + 0.3, rec(d, 'b1', t + 1.2), 0.9); d.carry(bb, 'b1', t, t + 0.3)
d.mv('b2', t - 0.6, t + 1.0, (56, 26)); t = d.pas(bb, t + 0.3, rec(d, 'b2', t + 1.4), 1.1); d.carry(bb, 'b2', t, t + 0.2)
d.mv('m3', t - 0.4, t + 0.3, (54, 8)); tg = d.pas(bb, t + 0.2, rec(d, 'm3', t + 0.75), 0.55); tg2 = catch(d, bb, tg, 'm3', 1.4)
d.mv('m2', tg, tg + 1.2, (50, 92)); d.mv('b0', tg, tg + 1.2, (28, 74))
fp = [(0, 'Bollen i luften till Mv2', 'Dämpa med låret.'),
      (2.2, 'Passa med vristen', 'Två touch.'),
      (3.4, 'Vidare till X2', 'X2 passar i luften.'),
      (tg - 0.6, 'X3 avslutar', 'Sedan åt andra hållet.')]
finish(d, 'svb92', 'speldjup-laret-vristen-tva-touch-of-svb92', ['Speldjup bakåt', 'Låret och vristen, två touch'], '3 MV + 4 utespelare · 60 × 60 m', fp, 'MÅLVAKT',
       [('box', *BXF)], [lab(1.6, 2.4, (70, 86), 'LÅRET'), lab(tg, tg + 1.0, (72, 12), 'RÄDDNING')])
tva_mal()

# ============ svb91 Målvakter: passa till ytan framför ============
d = Drill()
d.p('a', '1', MVC, (50, 86)); d.p('mb', '2', MVC, (30, 60)); d.p('mc', '3', MVC, (70, 60))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.4, rec(d, 'mb', 1.4), 1.0); d.carry(bb, 'mb', t, t + 0.4)
d.mv('mc', t + 0.2, t + 1.5, (70, 40)); tp = d.pas(bb, t + 0.4, rec(d, 'mc', t + 1.5), 1.1); d.mv('mb', tp - 0.6, tp + 0.8, (26, 42))
t = driv(d, 'mc', bb, tp, [(70, 26), (70, 12)], 0.9)
t = d.pas(bb, t, rec(d, 'a', t + 1.6), 1.4); d.carry(bb, 'a', t, t + 0.4)
d.mv('mc', t - 1.0, t, (66, 50))
t = d.pas(bb, t + 0.4, rec(d, 'mc', t + 1.4), 1.0); d.carry(bb, 'mc', t, t + 0.4)
d.mv('mb', t + 0.2, t + 1.4, (28, 24)); tp2 = d.pas(bb, t + 0.4, rec(d, 'mb', t + 1.5), 1.1)
t = driv(d, 'mb', bb, tp2, [(28, 12)], 0.9); d.carry(bb, 'mb', t, t + 0.8)
fp = [(0, 'Mv1 till Mv2', 'Passa med insidan.'),
      (1.8, 'Till ytan framför Mv3', 'Mv2 flyttar till konen.'),
      (tp, 'Ta emot i fart', 'Driv till målet.'),
      (tp2 - 1.6, 'Samma åt andra hållet', 'Byt uppgifter.')]
finish(d, 'svb91', 'malvakter-passa-ytan-framfor-of-svb91', ['Målvakter: passa till ytan framför', 'Inte på fötterna'], '3 målvakter · 30 × 30 m', fp, 'MÅLVAKT',
       [('box', *BXF), ('cone', 26, 42), ('cone', 64, 8), ('cone', 76, 8), ('cone', 22, 8), ('cone', 34, 8)], [lab(1.9, 3.0, (84, 52), 'FRAMFÖR')])

# ============ svb90 Målvakter: insidespassningar ============
d = Drill()
d.p('a', '1', MVC, (50, 90)); d.p('mb', '2', MVC, (50, 50)); d.p('mc', '3', MVC, (50, 10))
bb = d.newball(rec(d, 'a', 0))
t = d.pas(bb, 0.4, rec(d, 'mb', 1.3), 0.9); d.carry(bb, 'mb', t, t + 0.2)
d.mv('mb', t + 0.2, t + 0.6, (58, 50)); d.carry(bb, 'mb', t + 0.2, t + 0.6)
t = d.pas(bb, t + 0.6, rec(d, 'mc', t + 1.6), 1.0); d.carry(bb, 'mc', t, t + 0.2)
d.mv('a', t - 1.0, t + 1.0, (42, 50)); d.mv('mb', t - 1.0, t + 1.2, (50, 88))
d.mv('mc', t + 0.2, t + 0.6, (58, 12)); d.carry(bb, 'mc', t + 0.2, t + 0.6)
t = d.pas(bb, t + 1.2, rec(d, 'mb', t + 2.3), 1.1); d.carry(bb, 'mb', t, t + 0.3)
t = d.pas(bb, t + 0.3, rec(d, 'mc', t + 1.4), 1.1); d.carry(bb, 'mc', t, t + 0.3)
t = d.pas(bb, t + 0.3, rec(d, 'a', t + 0.9), 0.6); d.carry(bb, 'a', t, t + 0.3)
t = d.pas(bb, t + 0.3, rec(d, 'mc', t + 0.9), 0.6); d.carry(bb, 'mc', t, t + 1.2)
fp = [(0, 'Mv1 till Mv2', 'Första touchen åt sidan.'),
      (1.6, 'Vidare till Mv3', 'Passa med insidan.'),
      (2.8, 'Mv1 och Mv2 byter plats', 'Öppen kropp.'),
      (t - 1.8, 'Mv3 och Mv1', 'Variant: ett tillslag.')]
finish(d, 'svb90', 'malvakter-insida-touch-at-sidan-of-svb90', ['Målvakter: insidespassningar', 'Första touchen åt sidan'], '3 målvakter · 20–30 m', fp, 'MÅLVAKT',
       [], [lab(1.3, 2.2, (74, 46), 'ÅT SIDAN')])
tva_mal()

if __name__ == "__main__": render(C, sys.argv)
