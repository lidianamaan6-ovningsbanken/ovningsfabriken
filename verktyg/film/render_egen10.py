# Övningsfabrikens egna versioner, omgång 10 (futsal, målvakt). Varje film visar VÅRT upplägg (se data/omgjorda.json).
# Regler: d.mv före d.carry; mottagarens rörelse före passningen; hide före show.
from hand_bas import *
BX = (20, 4, 80, 76)


def palm(d, b, t, pid, out):
    """Målvakten styr bort bollen med handflatorna."""
    d.pas(b, t, out, 0.5); hide(d, b, t + 0.55); return t + 0.5


# ============ svb164777 Futsal MV: konflytt, block med fotpass och spliträddning ============
d = Drill()
d.p('m1', 'MV1', MVC, (50, 10)); d.p('m2', 'MV2', MVC, (50, 56))
b = d.newball(rec(d, 'm2', 0))
d.mv('m1', 0.4, 1.2, (28, 12)); d.mv('m1', 1.4, 2.0, (34, 12)); d.mv('m1', 2.1, 2.8, (50, 12))                  # konflytt
t = d.pas(b, 2.9, rec(d, 'm1', 3.3), 0.4); t = catch(d, b, t, 'm1', 0.4); tb = t                                 # blockräddning
t = d.pas(b, t + 0.1, rec(d, 'm2', t + 0.9), 0.8); tp = t                                                        # fotpass tillbaka
d.mv('m1', tp - 0.4, tp + 0.4, (72, 12)); d.mv('m1', tp + 0.6, tp + 1.2, (66, 12)); d.mv('m1', tp + 1.3, tp + 2.0, (50, 12))
t = d.pas(b, tp + 2.1, rec(d, 'm1', tp + 2.5), 0.4); t = catch(d, b, t, 'm1', 0.4)
t = d.pas(b, t + 0.1, rec(d, 'm2', t + 0.9), 0.8)
d.mv('m1', t, t + 0.6, (42, 12)); ts = t + 0.7; tsp = d.pas(b, ts, (64, 8), 0.5); d.mv('m1', ts, tsp, (60, 10)); t = catch(d, b, tsp, 'm1', 0.6); hide(d, b, t)   # split
fp = [(0, 'Flytta konen i sidled', 'Små korta steg – tillbaka in i mitten.'),
      (tb - 0.6, 'Blockräddning längs golvet', 'Tryck ner bollen med handflatorna.'),
      (tb + 0.1, 'Passa tillbaka med fötterna', 'Klart innan nästa konflytt.'),
      (ts - 0.2, 'Avsluta med spliträddning', 'Sträck ut benet längs golvet.')]
finish(d, 'svb164777', 'futsal-mv-konflytt-block-split-of-svb164777', ['Futsal MV: konflytt och block', 'Med fotpass och split'], '2 MV · 8 × 6 m · Ett mål · Koner', fp, 'MÅLVAKT',
       [('box', *BX), ('cone', 24, 18), ('cone', 30, 18), ('cone', 70, 18), ('cone', 76, 18)],
       [lab(tb - 0.4, tb + 0.4, (66, 24), 'BLOCK'), lab(tb + 0.2, tb + 1.0, (66, 40), 'FOTPASS'), lab(tsp - 0.2, tsp + 0.8, (70, 24), 'SPLIT')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164772 Futsal MV: snabb igångsättning efter räddning ============
d = Drill(); BX2 = (16, 4, 84, 96)
d.p('m1', 'MV', MVC, (50, 96)); d.p('m2', 'MV', MVC, (50, 4)); d.p('a', '', B, (30, 70)); d.p('r', '', R, (66, 34))
b = d.newball(rec(d, 'm1', 0))
d.mv('a', 0.3, 1.6, (36, 40)); t = d.pas(b, 0.6, rec(d, 'a', 1.7), 1.1)                                         # igångsättning i rörelse
d.mv('r', t - 0.6, t + 0.4, (56, 30)); d.mv('a', t, t + 0.6, (40, 30)); d.carry(b, 'a', t, t + 0.6)
d.mv('m2', t + 0.3, t + 0.8, (44, 6)); t = d.pas(b, t + 0.7, rec(d, 'm2', t + 1.1), 0.4); t = catch(d, b, t, 'm2', 0.4); tr = t   # räddning
d.mv('r', tr - 0.6, tr + 0.8, (70, 60)); d.mv('a', tr, tr + 1.4, (30, 70))
t = d.pas(b, tr + 0.2, rec(d, 'r', tr + 1.2), 1.0); ti = t                                                      # igång inom 3 s
d.mv('r', t, t + 0.8, (62, 78)); d.carry(b, 'r', t, t + 0.8); d.mv('m1', t + 0.4, t + 0.9, (56, 94))
tg = shoot(d, b, t + 0.8, (44, 101)); hide(d, b, tg + 0.3)
fp = [(0, 'Igångsättning till medspelaren', 'Tajma med anfallarens rörelse.'),
      (tr - 0.6, 'Snabbt i position – rädda', 'Försvararen täcker passivt centralt.'),
      (tr, 'Sätt igång direkt', 'Inom tre sekunder …'),
      (tg - 0.2, '… ger mål 2 poäng', 'Annars 1 poäng.')]
finish(d, 'svb164772', 'futsal-mv-snabb-igangsattning-of-svb164772', ['Futsal MV: snabb igångsättning', 'Efter räddning'], '2 MV · 2 utespelare · 18 × 14 m · Två mål', fp, 'MÅLVAKT',
       [('box', *BX2), ('line', [(16, 50), (84, 50)])], countdown(tr, 3, (84, 50), (ti - tr) / 3) + [lab(tr - 0.3, tr + 0.5, (30, 12), 'RÄDDNING'), lab(tg, tg + 1.2, (50, 88), '+2 POÄNG')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb164725 Futsal MV: grundräddningar – tre avslutsalternativ ============
d = Drill()
d.p('m1', 'MV1', MVC, (50, 10)); d.p('m2', 'MV2', MVC, (50, 36)); d.p('m3', 'MV3', MVC, (50, 62))
b = d.newball(rec(d, 'm3', 0))
t = d.pas(b, 0.4, rec(d, 'm2', 1.0)); t = d.pas(b, t + 0.2, rec(d, 'm3', t + 0.8)); t = d.pas(b, t + 0.2, rec(d, 'm2', t + 0.8))
d.mv('m2', t, t + 0.6, (56, 32)); d.carry(b, 'm2', t, t + 0.6); d.mv('m1', t + 0.1, t + 0.6, (52, 20)); tv = t   # vänder upp – ut och blockera
t = d.pas(b, t + 0.6, rec(d, 'm1', t + 0.9), 0.3); t = catch(d, b, t, 'm1', 0.4)
t = d.pas(b, t + 0.1, rec(d, 'm3', t + 1.0), 0.9); d.mv('m1', t - 0.6, t, (50, 10)); d.mv('m2', t - 0.6, t, (50, 36))
t = d.pas(b, t + 0.2, rec(d, 'm2', t + 0.8)); ta = t                                                             # avläggning
d.mv('m1', t - 0.2, t + 0.3, (44, 10)); t = d.pas(b, t + 0.02, rec(d, 'm3', t + 0.4), 0.4)                         # lägger av
d.mv('m1', t - 0.2, t + 0.3, (54, 10)); tg = d.pas(b, t + 0.02, (62, 6), 0.5); d.mv('m1', t + 0.1, tg, (60, 9)); t = catch(d, b, tg, 'm1', 0.6); hide(d, b, t)
fp = [(0, 'Pivoten och skytten passar', 'Läs spelet – tre möjliga avslut.'),
      (tv - 0.2, 'Pivoten vänder upp', 'Ut snabbt och blockera.'),
      (ta - 0.2, 'Nytt alternativ: avläggning', 'Pivoten lägger av till direktskott.'),
      (tg - 0.3, 'Förflytta innan skottet', 'Byt uppgifter efter några avslut.')]
finish(d, 'svb164725', 'futsal-mv-tre-avslutsalternativ-of-svb164725', ['Futsal MV: grundräddningar', 'Tre avslutsalternativ'], '3 MV · 12 × 8 m · Ett mål', fp, 'MÅLVAKT',
       [('box', *BX)], [lab(tv + 0.3, tv + 1.2, (70, 24), 'BLOCK'), lab(ta, ta + 0.8, (70, 40), 'AVLÄGGNING'), lab(tg - 0.1, tg + 0.8, (70, 18), 'RÄDDNING')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164723 Futsal MV: block, knäslide och snabb utrullning ============
d = Drill(); BX3 = (16, 4, 84, 96)
d.p('m1', 'MV1', MVC, (50, 8)); d.p('m3', 'MV3', MVC, (50, 20)); d.p('m2', 'MV2', MVC, (70, 34))
b = d.newball(rec(d, 'm3', 0))
t = d.pas(b, 0.4, rec(d, 'm1', 0.9)); t = d.pas(b, t + 0.2, rec(d, 'm3', t + 0.7)); t = d.pas(b, t + 0.2, rec(d, 'm1', t + 0.7))
t = d.pas(b, t + 0.2, rec(d, 'm3', t + 0.7)); d.mv('m1', t, t + 0.5, (50, 15)); t = d.pas(b, t + 0.4, rec(d, 'm1', t + 0.7), 0.3); tb = t   # block
d.pas(b, t, (30, 16), 0.5); hide(d, b, t + 0.6)
d.mv('m1', t + 0.1, t + 1.5, (60, 12))
b2 = d.newball((200, 200)); show(d, b2, t + 0.8, rec(d, 'm2', t + 0.8)); t2 = d.pas(b2, t + 1.5, rec(d, 'm1', t + 2.0), 0.5); t2 = catch(d, b2, t2, 'm1', 0.6); tk = t2   # knäslide
t3 = d.pas(b2, t2 + 0.2, (84, 62), 1.0); hide(d, b2, t3 + 0.1); tu = t2 + 0.2                                    # utrullning genom konporten

fp = [(0, 'Passningar Mv1–Mv3', 'Sedan framåt och blockera.'),
      (tb - 0.4, 'Blockräddning', 'Låg kroppsställning, nära bollhållaren.'),
      (tk - 0.8, 'Ut mot Mv2 – knäslide', 'Ner på knät i skottriktningen.'),
      (tu, 'Upp och rulla ut genom porten', 'Träff ger 1 poäng.')]
finish(d, 'svb164723', 'futsal-mv-block-knaslide-utrullning-of-svb164723', ['Futsal MV: block och knäslide', 'Med snabb utrullning'], '3 MV · 25 × 20 m · Ett mål · 2 konportar', fp, 'MÅLVAKT',
       [('box', *BX3), ('cone', 82, 56), ('cone', 82, 68), ('cone', 18, 56), ('cone', 18, 68)],
       [lab(tb - 0.2, tb + 0.6, (30, 26), 'BLOCK'), lab(tk - 0.5, tk + 0.3, (74, 18), 'KNÄSLIDE'), lab(t3, t3 + 1.0, (70, 62), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164722 Futsal MV: utkast, räddning och avslut – poängtävling ============
d = Drill(); BX3 = (16, 4, 84, 96)
d.p('m1', 'MV1', MVC, (50, 8)); d.p('m2', 'MV2', MVC, (82, 52)); d.p('m3', 'MV3', MVC, (50, 34))
b = d.newball(rec(d, 'm1', 0))
tk = d.pas(b, 0.4, (40, 80), 1.3); hide(d, b, tk + 0.4)                                                          # utkast mot kastzonen
b2 = d.newball((200, 200)); show(d, b2, tk + 0.5, rec(d, 'm1', tk + 0.5))
t = d.pas(b2, tk + 0.8, rec(d, 'm2', tk + 2.0), 1.2); d.mv('m2', t, t + 1.0, (74, 38)); d.carry(b2, 'm2', t, t + 1.0)   # utrullning – driver
d.mv('m3', t + 0.6, t + 1.2, (54, 30)); t = d.pas(b2, t + 1.0, rec(d, 'm3', t + 1.5)); d.mv('m2', t - 0.4, t + 0.3, (66, 28))
t = d.pas(b2, t + 0.02, rec(d, 'm2', t + 0.5)); d.mv('m1', t, t + 0.4, (56, 9)); tg = d.pas(b2, t + 0.3, rec(d, 'm1', t + 0.7), 0.4)
t = catch(d, b2, tg, 'm1', 0.6); hide(d, b2, t)
fp = [(0, 'Utkast mot kastzonen', 'Träff ger 1 poäng.'),
      (tk + 0.5, 'Utrullning – driv och passa', 'Blicken uppe.'),
      (tg - 1.0, 'Vägg och avslut', 'Mål ger skytten 1 poäng.'),
      (tg - 0.1, 'Räddning: 1 poäng', 'Flest poäng efter fyra omgångar vinner.')]
finish(d, 'svb164722', 'futsal-mv-utkast-poangtavling-of-svb164722', ['Futsal MV: utkast och räddning', 'Poängtävling'], '3 MV · 25 × 20 m · Ett mål · Kastzon', fp, 'MÅLVAKT',
       [('box', *BX3), ('zone', 28, 70, 52, 90, (255, 255, 255), 'KASTZON'), ('cone', 40, 80), ('line', [(16, 50), (84, 50)])],
       [lab(tk, tk + 1.0, (40, 64), '+1 POÄNG'), lab(tg, tg + 1.0, (70, 16), '+1 POÄNG')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164721 Futsal MV: palmning, block och split – okänd ordning ============
d = Drill()
d.p('m1', 'MV1', MVC, (50, 10)); d.p('m3', 'MV3', MVC, (74, 50)); d.p('m2', 'MV2', MVC, (32, 26))
b = d.newball(rec(d, 'm2', 0))
d.mv('m1', 0.3, 2.0, (36, 10))                                                   # rör båda stolparna
d.mv('m2', 2.3, 2.8, (36, 22)); d.carry(b, 'm2', 2.3, 2.8)                       # Mv2 först den här gången
t = d.pas(b, 3.0, rec(d, 'm1', 3.3), 0.3); tb = t; d.pas(b, t, (24, 16), 0.5); hide(d, b, t + 0.6)                 # block
b2 = d.newball((200, 200)); show(d, b2, tb + 0.3, rec(d, 'm3', tb + 0.3))
t = d.pas(b2, tb + 1.0, (64, 4), 0.5); d.mv('m1', tb + 0.2, t, (60, 10)); tpl = t; palm(d, b2, t, 'm1', (84, -2))   # palmning
b3 = d.newball((200, 200)); show(d, b3, tpl + 0.4, rec(d, 'm3', tpl + 0.4))
ts = d.pas(b3, tpl + 1.1, (38, 8), 0.5); d.mv('m1', tpl + 0.3, ts, (40, 10)); t = catch(d, b3, ts, 'm1', 0.6); hide(d, b3, t)
fp = [(0, 'Sidledsförflyttning till stolpen', 'Små korta steg – rör stolparna.'),
      (2.2, 'Vem skjuter först?', 'Här Mv2 – blockräddning.'),
      (tb + 0.6, 'Mv3 från kanten – palmning', 'Sträckta fingrar, båda händerna.'),
      (ts - 0.6, 'Upp – spliträddning', 'Nästa gång kan ordningen vara omvänd.')]
finish(d, 'svb164721', 'futsal-mv-palm-block-split-okand-of-svb164721', ['Futsal MV: palmning, block, split', 'Okänd ordning'], '3 MV · 8 × 8 m · Ett mål', fp, 'MÅLVAKT',
       [('box', *BX)], [lab(tb - 0.2, tb + 0.6, (24, 22), 'BLOCK'), lab(tpl - 0.2, tpl + 0.6, (70, 22), 'PALMNING'), lab(ts - 0.2, ts + 0.6, (30, 22), 'SPLIT')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb164720 Futsal MV: palmning och split + avslutande blockräddning ============
d = Drill()
d.p('m1', 'MV1', MVC, (50, 10)); d.p('m2', 'MV2', MVC, (50, 50))
b = d.newball(rec(d, 'm2', 0))
t = d.pas(b, 1.0, (32, 3), 0.5); d.mv('m1', 0.3, t, (34, 10)); t1 = t; palm(d, b, t, 'm1', (14, -2))
b2 = d.newball((200, 200)); show(d, b2, t1 + 0.3, rec(d, 'm2', t1 + 0.3))
t = d.pas(b2, t1 + 1.1, (68, 3), 0.5); d.mv('m1', t1 + 0.2, t, (66, 10)); t2 = t; palm(d, b2, t, 'm1', (86, -2))
b3 = d.newball((200, 200)); show(d, b3, t2 + 0.3, rec(d, 'm2', t2 + 0.3))
ts = d.pas(b3, t2 + 1.1, (40, 8), 0.5); d.mv('m1', t2 + 0.2, ts, (42, 10)); t = catch(d, b3, ts, 'm1', 0.5); hide(d, b3, t)
b4 = d.newball((200, 200)); show(d, b4, ts + 0.3, rec(d, 'm2', ts + 0.3))
d.mv('m2', ts + 0.4, ts + 0.9, (46, 42)); d.carry(b4, 'm2', ts + 0.4, ts + 0.9)   # sular fram
tb = d.pas(b4, ts + 1.3, rec(d, 'm1', ts + 1.6), 0.3); t = catch(d, b4, tb, 'm1', 0.6); hide(d, b4, t)
d.mv('m2', t, t + 0.6, (50, 50))
fp = [(0, 'Rör första konen – palmning', 'Styr bort bollen med båda händerna.'),
      (t1 + 0.6, 'Andra konen – palmning', 'Små korta steg i sidled.'),
      (t2 + 0.6, 'Tredje konen – spliträddning', 'Sträck ut benet längs golvet.'),
      (ts + 0.3, 'Upp direkt – blockräddning', 'Mv2 sular fram och skjuter rakt.')]
finish(d, 'svb164720', 'futsal-mv-palm-split-block-of-svb164720', ['Futsal MV: palmning och split', 'Plus avslutande block'], '2 MV · 8 × 8 m · Ett mål · 3 koner', fp, 'MÅLVAKT',
       [('box', *BX), ('cone', 30, 18), ('cone', 70, 18), ('cone', 50, 20)],
       [lab(t1 - 0.2, t1 + 0.6, (20, 22), 'PALMNING'), lab(t2 - 0.2, t2 + 0.6, (80, 22), 'PALMNING'), lab(ts - 0.2, ts + 0.6, (28, 24), 'SPLIT'), lab(tb - 0.1, tb + 0.7, (70, 24), 'BLOCK')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

if __name__ == "__main__": render(C, sys.argv)
