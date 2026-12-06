# Filmgranskningen (dec 2026): nya filmer för övningar där den gamla filmen inte följde instruktionen
# och där ingen källkod fanns kvar. Varje film byggs steg för steg efter instruktionens upplägg och regler.
# Nya filnamn (slutar på -fg) så att de gamla filerna finns kvar för återställning.
import importlib.util, sys
from film_hjalp import *
_s = importlib.util.spec_from_file_location('e1', __file__.replace('render_filmgranskning.py', 'render_extern1.py'))
e1 = importlib.util.module_from_spec(_s); _a = sys.argv; sys.argv = ['x', 'NONE']; _s.loader.exec_module(e1); sys.argv = _a
finish, rec, chain, wander, counter, arrivals = e1.finish, e1.rec, e1.chain, e1.wander, e1.counter, e1.arrivals
lab, hide, show, team, drive, shoot = e1.lab, e1.hide, e1.show, e1.team, e1.drive, e1.shoot
C.clear()
WHITE = '#f3f5ef'; BLACK = '#1b211e'

def to(d, b, t, pid, dur=0.6):
    """Passning som landar hos spelaren där hen är när bollen kommer fram."""
    return d.pas(b, t, rec(d, pid, t + dur), dur)
def win(d, b, t, pid, dur=0.3):
    """Bollvinst: bollen går till försvararen (som redan har flyttat in i passningslinjen)."""
    return d.pas(b, t, rec(d, pid, t + dur), dur)
def bub(d, pid, t0, t1, text, dy=-7):
    x, y = at(d.pl[pid]['tr'], t0); return lab(t0, t1, (x, y + dy), text)
def fin(d, id_, slug, title, setup, phases, label, shapes, extras=None, tail='Alla tillbaka till startplatserna.'):
    """Som finish, men filmen står inte still på slutet: alla går tillbaka och övningen börjar om."""
    T = max([t for x in d.pl.values() for t, _ in x['tr']] + [t for bb in d.balls for t, q in bb if q[0] < 150])
    if tail and T < 13.5:
        t0 = T + 0.5
        for pid in d.order: d.mv(pid, t0, t0 + 2.0, d.pl[pid]['tr'][0][1])
        for k, bb in enumerate(d.balls):
            if bb[-1][1][0] < 150: hide(d, k, t0 - 0.1)
        if d.balls[0][0][1][0] < 150: show(d, 0, t0 + 2.2, d.balls[0][0][1])
        phases = phases + [(t0, 'Ny omgång', tail)]
    finish(d, id_, slug, title, setup, phases, label, shapes, extras, target=16.8)
def keep(goals):
    C[-1]['goals'] = goals; C[-1]['keep_goals'] = True

# ============ b08 1 mot 3 med stödspelare och avslut ============
d = Drill(); d.p('mv', 'MV', G, (50, 4))
team(d, 'r', R, [(48, 60), (36, 42), (62, 40), (50, 26)])                                   # fyra aktionsspelare
team(d, 'k', WHITE, [(12, 26), (12, 54), (88, 26), (88, 54)], ['K'] * 4)                     # två kantspelare per sida
team(d, 'c', B, [(31, 84), (44, 84), (57, 84), (70, 84)], ['C'] * 4)                         # fyra centrala framför ytan
b = d.newball(rec(d, 'c1', 0))
t = to(d, b, 0.5, 'r0', 0.6); ta = t                                                          # mottagaren blir anfallare
d.mv('r1', ta, ta + 1.0, (40, 52)); d.mv('r2', ta, ta + 1.2, (58, 50)); d.mv('r3', ta, ta + 1.2, (46, 38))
t = drive(d, b, 'r0', ta + 0.2, (38, 58)); t1 = t
t = to(d, b, t1 + 0.1, 'k1', 0.6)                                                             # väggspel med kantspelaren
d.mv('r0', t1 + 0.1, t + 0.7, (30, 42)); d.mv('r1', t1 + 0.3, t + 0.7, (34, 46))
t = to(d, b, t + 0.3, 'r0', 0.6); t2 = t
d.mv('r3', t2 - 0.6, t2 + 0.9, (35, 32))                                                      # tredje försvararen kliver in
t = drive(d, b, 'r0', t2, (34, 34), 14); tw = win(d, b, t, 'r3') ; tw2 = tw                   # bollvinst
d.mv('r0', tw, tw + 0.8, (30, 40))
d.mv('r1', tw, tw + 1.0, (40, 30)); d.mv('r2', tw, tw + 1.0, (54, 34)); d.mv('r0', tw + 0.8, tw + 1.6, (38, 28))
t = to(d, b, tw + 0.4, 'c0', 0.7)                                                             # nya anfallaren kombinerar med mittspelaren
d.mv('r3', tw + 0.4, tw + 1.6, (50, 22))
t = to(d, b, t + 0.3, 'r3', 0.7); t = drive(d, b, 'r3', t, (54, 16), 16)
d.mv('mv', t - 0.5, t + 0.3, (46, 4)); tg = shoot(d, b, t, (56, -1))
d.mv('r1', tw + 1.0, tg, (46, 22)); d.mv('r2', tw + 1.0, tg, (60, 22))
fin(d, 'b08', '1-mot-3-med-stodspelare-och-avslut-fg', ['1 mot 3', 'Stödspelare och avslut'], '30 × 40 m · Fyra aktionsspelare · Fyra kantspelare · Fyra centrala · MV',
       [(0, 'De centrala spelarna spelar in bollen', 'Mottagaren blir anfallare mot de tre andra.'),
        (t1 - 0.4, 'Kombinera med kant- och mittspelare', 'Väggspel med kantspelaren in i ytan.'),
        (tw2 - 0.2, 'Den som vinner bollen blir anfallare', 'Ställ om direkt till anfall.'),
        (tw2 + 0.6, 'Ny anfallare mot de tre andra', 'Väggspel med mittspelaren och avslut.'),
        (tg, 'Mål – byt roller ofta', 'Våga utmana och dribbla utan rädsla för misstag.')],
       'AVSLUT OCH MÅL', [('box', 20, 0, 80, 74)],
       [bub(d, 'r0', ta, ta + 1.4, 'ANFALLARE'), bub(d, 'r3', tw2, tw2 + 1.6, 'NY ANFALLARE'), lab(tg, tg + 2.2, (56, 10), 'MÅL!')])
keep([(50, 0)])

# ============ b09 3 mot 2 med flytande spelare ============
d = Drill(); d.p('mv', 'MV', G, (50, 4))
team(d, 'k', WHITE, [(12, 26), (12, 56), (88, 26), (88, 56)], ['K'] * 4)
team(d, 'c', WHITE, [(36, 84), (50, 84), (64, 84)], ['C'] * 3)
team(d, 'b', B, [(40, 58), (62, 54)]); d.p('f', 'F', ORANGE, (50, 42)); team(d, 'r', R, [(42, 34), (58, 30)])
b = d.newball(rec(d, 'c1', 0))
t = to(d, b, 0.5, 'b0', 0.6)
d.mv('f', t - 0.3, t + 0.6, (46, 46)); d.mv('r0', t, t + 0.8, (42, 44))
t = to(d, b, t + 0.4, 'f', 0.5)                                                               # tre mot två med den flytande
d.mv('b1', t - 0.6, t + 0.8, (66, 28)); d.mv('r1', t, t + 1.0, (58, 32)); d.mv('b0', t, t + 1.0, (38, 36))
t = to(d, b, t + 0.4, 'b1', 0.7); d.mv('mv', t - 0.2, t + 0.5, (55, 5))
tg = shoot(d, b, t + 0.1, (58, -1))
# Ny boll – försvararna vinner den och anfaller målet, anfallarna måste vinna tillbaka
for pid, q in [('b0', (40, 58)), ('b1', (62, 54)), ('f', (50, 44)), ('r0', (42, 34)), ('r1', (58, 30)), ('mv', (50, 4))]: d.mv(pid, tg + 0.3, tg + 1.6, q)
hide(d, b, tg + 0.3); show(d, b, tg + 1.8, rec(d, 'c2', tg + 1.8))
t = to(d, b, tg + 2.0, 'b1', 0.6)
d.mv('r1', t, t + 0.6, (58, 46)); t = to(d, b, t + 0.3, 'b0', 0.8)
d.mv('r0', t - 0.8, t - 0.2, (46, 54)); d.mv('r0', t - 0.2, t, rec(d, 'b0', t)); tw = t       # försvararen hinner före
d.balls[b][-1] = (tw, at(d.pl['r0']['tr'], tw))
d.mv('b0', tw, tw + 0.6, (42, 60))
t = to(d, b, tw + 0.3, 'r1', 0.5); d.mv('r1', t, t + 1.4, (54, 22)); d.carry(b, 'r1', t, t + 1.4); tr = t + 1.4
d.mv('b1', tw + 0.2, tr, rec(d, 'r1', tr)); d.mv('f', tw + 0.4, tr, (60, 30))
tb = win(d, b, tr, 'b1'); d.mv('b1', tb, tb + 1.2, (70, 36)); d.carry(b, 'b1', tb, tb + 1.2)
t = to(d, b, tb + 1.4, 'k3', 0.6)
fin(d, 'b09', '3-mot-2-med-flytande-spelare-fg', ['3 mot 2', 'Med flytande spelare'], '30 × 40 m · 2 mot 2 + en flytande · Fyra kantspelare · Tre centrala · MV',
       [(0, 'De centrala spelarna spelar in', 'Den flytande spelaren gör det 3 mot 2 i ytan.'),
        (1.4, 'Anfallarna får använda alla stödspelare', 'Rörelse både med och utan boll.'),
        (tg - 0.8, 'Avslut på ett touch', 'Mål.'),
        (tw - 0.6, 'Försvararna vinner bollen', 'Då anfaller de målet.'),
        (tr - 0.8, 'De andra måste vinna tillbaka den', 'Blått återerövrar och spelar till stödspelaren.')],
       'AVSLUT OCH MÅL', [('box', 20, 0, 80, 74)],
       [lab(tg, tg + 1.6, (58, 10), 'MÅL!'), bub(d, 'r0', tw, tw + 1.4, 'BOLLVINST'), bub(d, 'b1', tb, tb + 1.6, 'TILLBAKA!')])
keep([(50, 0)])

# ============ b10 4 mot 4 i boxen: bara mål på inlägg ============
d = Drill(); d.p('mv', 'MV', G, (50, 4))
team(d, 'k', WHITE, [(12, 22), (12, 50), (88, 22), (88, 50)], ['K'] * 4); d.p('c', 'C', WHITE, (50, 84))
team(d, 'b', B, [(36, 56), (64, 54), (42, 36), (58, 32)]); team(d, 'r', R, [(42, 46), (60, 44), (46, 22), (56, 20)])
b = d.newball(rec(d, 'c', 0))
t = to(d, b, 0.5, 'b0', 0.6)
t = to(d, b, t + 0.3, 'k1', 0.7)                                                              # ut till kantspelaren
d.mv('k1', t + 0.2, t + 1.6, (14, 10)); d.carry(b, 'k1', t + 0.2, t + 1.6); tk = t + 1.6      # driver till kortlinjen
d.mv('b2', t, tk + 0.6, (44, 12)); d.mv('b3', t, tk + 0.6, (60, 14)); d.mv('r2', t, tk + 0.6, (44, 16)); d.mv('r3', t + 0.4, tk + 0.6, (54, 18))
d.mv('b0', t, tk + 0.6, (36, 26)); d.mv('r0', t, tk + 0.6, (36, 30))
t = to(d, b, tk + 0.1, 'b3', 0.7); d.mv('mv', t - 0.4, t + 0.2, (45, 4)); tg = shoot(d, b, t, (56, -1))   # direkt på inlägget
# Ny boll – försvararna vinner den, spelar till en stödspelare och anfaller själva
for pid, q in [('b0', (36, 56)), ('b1', (64, 54)), ('b2', (42, 36)), ('b3', (58, 32)), ('r0', (42, 46)), ('r1', (60, 44)), ('r2', (46, 22)), ('r3', (56, 20)), ('k1', (12, 50)), ('mv', (50, 4))]:
    d.mv(pid, tg + 0.3, tg + 1.6, q)
hide(d, b, tg + 0.3); show(d, b, tg + 1.8, rec(d, 'c', tg + 1.8))
t = to(d, b, tg + 2.0, 'b1', 0.6)
d.mv('r1', t - 0.2, t + 0.5, (70, 50)); t = d.pas(b, t + 0.3, (73, 50), 0.4); tw = t
d.mv('r1', tw, tw + 0.3, (71, 51)); d.balls[b][-1] = (tw, rec(d, 'r1', tw))
t = to(d, b, tw + 0.3, 'k2', 0.7)                                                             # till stödspelaren
d.mv('r2', tw, t + 1.4, (48, 12)); d.mv('r3', tw, t + 1.4, (40, 14)); d.mv('b2', tw + 0.4, t + 1.4, (44, 18))
t = to(d, b, t + 0.6, 'r2', 0.8); d.mv('mv', t - 0.4, t + 0.2, (54, 4)); tg2 = shoot(d, b, t, (44, -1))
fin(d, 'b10', '4-mot-4-i-boxen-bara-mal-pa-inlagg-fg', ['4 mot 4 i boxen', 'Bara mål på inlägg'], '30 × 40 m · 4 mot 4 inne · Fem stödspelare: två per kant och en central · MV',
       [(0, 'Mittspelaren spelar in till ett lag', 'Laget spelar ut till en kantspelare.'),
        (tk - 1.4, 'Kantspelaren driver till kortlinjen', 'Tidigt inlägg eller cutback.'),
        (tk, 'Bara mål direkt på inlägg räknas', 'Tajma löpningen mot främre och bortre stolpen.'),
        (tw - 0.5, 'Försvararna vinner bollen', 'De spelar till en stödspelare och anfaller själva.'),
        (tg2 - 1.0, 'Inlägg – mål direkt', 'Kantspelaren väljer mottagare, inte bara område.')],
       'AVSLUT OCH MÅL', [('box', 20, 0, 80, 72)],
       [lab(tg, tg + 1.6, (56, 10), 'MÅL!'), bub(d, 'r1', tw, tw + 1.4, 'BOLLVINST'), lab(tg2, tg2 + 2, (44, 10), 'MÅL!')])
keep([(50, 0)])

# ============ b11 Bryta ner ett lågt försvar ============
d = Drill(); d.p('mvr', 'MV', R, (50, 3))
RD = [(26, 20), (42, 17), (58, 17), (74, 20), (24, 34), (42, 32), (58, 32), (76, 34), (42, 48), (58, 48)]
BL = [(18, 76), (38, 82), (62, 82), (82, 76), (50, 66), (34, 56), (66, 56), (12, 34), (50, 40), (88, 34)]
team(d, 'r', R, RD); d.p('mvb', 'MV', B, (50, 95)); team(d, 'b', B, BL)
b = d.newball(rec(d, 'mvb', 0))
def shift(t, dx, dy=0, ids=range(10)):
    for k in ids: x, y = d.pos(f'r{k}'); d.mv(f'r{k}', t, t + 1.0, (max(6, min(94, x + dx)), y + dy))
t = to(d, b, 0.4, 'b1', 0.7); t = to(d, b, t + 0.2, 'b4', 0.6)
d.mv('b3', t - 0.4, t + 1.0, (88, 58)); t = to(d, b, t + 0.2, 'b3', 0.8); shift(t - 0.6, 6)          # bredd
d.mv('b6', t - 0.4, t + 0.6, (66, 42)); t = to(d, b, t + 0.3, 'b6', 0.6); tf = t                   # in i fickan mellan lagdelarna
d.mv('b8', t - 0.4, t + 0.3, (56, 38)); t = to(d, b, t + 0.2, 'b8', 0.4)                           # väggspel centralt
d.mv('b6', tf, t + 0.9, (66, 22)); t = to(d, b, t + 0.1, 'b6', 0.6); shift(t - 0.6, 2, -2, range(8))
d.mv('b9', tf, t + 0.6, (88, 14)); t = to(d, b, t + 0.2, 'b9', 0.6)
d.mv('b8', t - 0.6, t + 0.5, (46, 8)); d.mv('b7', t - 0.6, t + 0.5, (62, 10)); d.mv('b5', t - 0.4, t + 0.5, (50, 22))  # främre och bortre stolpen
d.mv('r1', t - 0.4, t + 0.5, (46, 12)); d.mv('r2', t - 0.4, t + 0.5, (58, 12))
t = to(d, b, t + 0.2, 'b8', 0.6); d.mv('mvr', t - 0.3, t + 0.2, (54, 3)); tg = shoot(d, b, t, (44, -1))
hide(d, b, tg + 0.3); show(d, b, tg + 1.6, rec(d, 'mvb', tg + 1.6))                                # omstart hos målvakten
for k in range(10): d.mv(f'b{k}', tg + 0.3, tg + 2.2, BL[k]); d.mv(f'r{k}', tg + 0.3, tg + 2.2, RD[k])
d.mv('mvr', tg + 0.3, tg + 1, (50, 3))
t = to(d, b, tg + 2.4, 'b2', 0.7); t = to(d, b, t + 0.3, 'b4', 0.6); t = to(d, b, t + 0.3, 'b3', 0.7)   # nytt uppspel
fin(d, 'b11', 'bryta-ner-ett-lagt-forsvar-fg', ['Bryta ner', 'ett lågt försvar'], 'Halvplan · 11 mot 11 · 4-3-3 anfaller mot 4-4-2 i lågt block',
       [(0, 'Anfallande lag startar med målvakten', 'Försvarande lag försvarar bara.'),
        (2.0, 'Bredd och djup drar isär försvaret', 'Ytterbacken går högt och brett.'),
        (tf - 0.2, 'Hitta fickorna mellan linjerna', 'Väggspel centralt.'),
        (tf + 1.4, 'Samordnade löpningar', 'Mot främre och bortre stolpen.'),
        (tg, 'Mål – omstart hos målvakten', 'Även efter avbrott eller bollförlust.')],
       'AVSLUT OCH MÅL', [], [lab(tg, tg + 1.6, (44, 9), 'MÅL!'), bub(d, 'mvb', tg + 1.6, tg + 3.4, 'OMSTART')])
keep([(50, 0)])

# ============ b13 2 mot 2 åt båda hållen ============
d = Drill(); d.p('mv1', 'MV', G, (50, 4)); d.p('mv2', 'MV', G, (50, 96))
team(d, 'b', B, [(40, 54), (60, 56)]); team(d, 'r', R, [(42, 28), (58, 26)]); team(d, 'o', ORANGE, [(42, 72), (58, 74)])
b = d.newball(rec(d, 'b0', 0))
t = drive(d, b, 'b0', 0.4, (40, 40)); d.mv('r0', 0.6, t, (40, 32)); d.mv('b1', 0.4, t + 0.6, (64, 30)); d.mv('r1', 0.8, t + 0.6, (58, 24))
t = to(d, b, t + 0.1, 'b1', 0.6); d.mv('r1', t - 0.2, t + 0.6, (60, 22)); t = drive(d, b, 'b1', t, (60, 18), 14)
d.mv('mv1', t - 0.4, t + 0.3, (56, 5)); ts = d.pas(b, t + 0.1, rec(d, 'mv1', t + 0.6), 0.5)          # räddning – anfallet tar slut
tsv = ts
d.mv('r0', ts - 0.4, ts + 0.6, (40, 20)); t = to(d, b, ts + 0.4, 'r0', 0.6); tr0 = t                 # försvararna blir anfallare
d.mv('b0', tr0, tr0 + 2.0, (42, 28)); d.mv('b1', tr0, tr0 + 2.0, (58, 26))                          # blått blir försvarare i övre halvan
t = drive(d, b, 'r0', tr0, (40, 58)); d.mv('r1', tr0, t, (62, 60))
d.mv('o0', tr0 + 0.4, t + 0.4, (42, 64)); d.mv('o1', tr0 + 0.6, t + 0.4, (56, 70))
t = to(d, b, t + 0.1, 'r1', 0.6); d.mv('r1', t, t + 1.0, (62, 78)); d.carry(b, 'r1', t, t + 1.0); t += 1.0
d.mv('o1', t - 1.0, t, (58, 80)); d.mv('r0', t - 1.2, t, (44, 80)); d.mv('o0', t - 1.0, t, (48, 76))
t = to(d, b, t + 0.1, 'r0', 0.5); d.mv('mv2', t - 0.3, t + 0.2, (54, 96)); tg = shoot(d, b, t, (44, 101))   # andra anfallet avslutas
hide(d, b, tg + 0.3); d.mv('mv2', tg + 0.3, tg + 1.0, (50, 96)); show(d, b, tg + 1.2, rec(d, 'mv2', tg + 1.2))
d.mv('o0', tg + 0.4, tg + 1.6, (42, 84)); t = to(d, b, tg + 1.6, 'o0', 0.6)                          # orange får bollen och anfaller uppåt
d.mv('o1', tg + 0.4, tg + 2.6, (62, 56)); t = drive(d, b, 'o0', t, (42, 60))
d.mv('r0', tg + 0.6, t, (42, 76)); d.mv('r1', tg + 0.6, t, (58, 74)); d.mv('b0', tg + 1, t, (42, 30)); d.mv('b1', tg + 1, t, (58, 28))
t = to(d, b, t + 0.1, 'o1', 0.6); d.mv('o1', t, t + 1.0, (60, 40)); d.carry(b, 'o1', t, t + 1.0)
fin(d, 'b13', '2-mot-2-at-bada-hallen-fg', ['2 mot 2', 'Åt båda hållen'], 'Tre par · Två målvakter · Plan med mittlinje',
       [(0, 'Ett par anfaller mot ett par', 'Det tredje paret väntar i andra halvan.'),
        (1.6, 'Gå själv eller kombinera?', 'Försvara högt så att de inte kommer till skott.'),
        (tsv, 'Anfallet tar slut – försvararna anfaller', 'Nu mot det tredje paret i andra halvan.'),
        (tg - 1.2, 'Andra anfallet – avslut', 'Reagera direkt när bollen byter lag.'),
        (tg, 'Mål – nu anfaller det tredje paret', 'Mot paret som just anföll. Fler spelare: fler planer.')],
       'AVSLUT OCH MÅL', [('box', 14, 0, 86, 100), ('line', [(14, 50), (86, 50)])],
       [lab(tsv, tsv + 1.4, (50, 12), 'RÄDDNING'), lab(tg, tg + 2, (44, 90), 'MÅL!')], tail=None)
keep([(50, 0), (50, 100)])

# ============ b19 Pressvåg mot uppbyggnad ============
d = Drill(); d.p('mvo', 'MV', R, (50, 4)); d.p('mvb', 'MV', B, (50, 96)); d.p('T', 'T', BLACK, (97, 88))
team(d, 'b', B, [(18, 84), (38, 88), (62, 88), (82, 84), (50, 72)]); d.p('bm', '6', B, (60, 50))   # en per lag låst i mittzonen
team(d, 'r', R, [(28, 72), (46, 80), (66, 76), (40, 62), (74, 64)]); d.p('rm', '6', R, (40, 50))
b = d.newball(rec(d, 'T', 0))
t = to(d, b, 0.4, 'b3', 0.7); a = [t]                                                                # tränaren spelar in
d.mv('r4', t - 0.6, t + 0.4, (78, 76)); d.mv('r2', t - 0.4, t + 0.6, (66, 82))
t = to(d, b, t + 0.3, 'b2', 0.6); a.append(t); d.mv('r2', t - 0.6, t + 0.4, (60, 84)); d.mv('r1', t - 0.4, t + 0.6, (44, 84))
t = to(d, b, t + 0.3, 'b1', 0.6); a.append(t); d.mv('r1', t - 0.6, t + 0.4, (40, 86)); d.mv('r0', t - 0.6, t + 0.6, (24, 78))
d.mv('b0', t - 0.8, t, (14, 74)); d.mv('r3', t - 0.8, t + 0.6, (36, 66))
t = to(d, b, t + 0.3, 'b0', 0.6); a.append(t)                                                        # tredje passningen – får vända
d.mv('r0', t - 0.4, t + 0.6, (18, 72)); d.mv('r3', t, t + 0.7, (32, 62))
t = d.pas(b, t + 0.4, (31, 62), 0.6); tw = t; d.balls[b][-1] = (tw, rec(d, 'r3', tw))                 # pressen bryter vändningen
d.mv('r1', tw - 0.2, tw + 0.8, (42, 78)); d.mv('b1', tw, tw + 1.0, (40, 88))
t = to(d, b, tw + 0.3, 'r1', 0.7); d.mv('r1', t, t + 0.6, (46, 84)); d.carry(b, 'r1', t, t + 0.6); t += 0.6
d.mv('mvb', t - 0.4, t + 0.2, (54, 96)); tg = shoot(d, b, t, (44, 101))
fin(d, 'b19', 'pressvag-mot-uppbyggnad-fg', ['Pressvåg', 'Mot uppbyggnad'], 'Ca 44 × 50 m · Zoner 20 / 6 / 20 m · 7 mot 7 · Tränaren spelar in',
       [(0, 'Tränaren spelar in bollen och styr tempot', 'En spelare per lag är låst i mittzonen.'),
        (a[0], 'Uppbyggande lag: tre passningar', 'Först då får de vända spelet.'),
        (a[1], 'Närmaste pressar och styr', 'Avstånd så att passningar skärmas.'),
        (tw - 0.6, 'Pressen bryter vändningen', 'Pressande lag vinner bollen.'),
        (tw + 0.4, 'Vinner pressande lag bollen får de avsluta', '90 sekunder per lag, sex repetitioner.')],
       'PRESS OCH ÅTERERÖVRING', [('box', 6, 0, 94, 100), ('zone', 6, 44, 94, 56, (200, 220, 200), 'MITTZON 6 M')],
       counter(a, pos=(80, 64), last='VÄND!') + [bub(d, 'r3', tw, tw + 1.4, 'BOLLVINST'), lab(tg, tg + 2, (44, 90), 'MÅL!')])
keep([(50, 0), (50, 100)])

# ============ e04 2 mot 2 + 2 jokrar mot fyra mål ============
d = Drill(); d.p('T', 'T', BLACK, (92, 92))
team(d, 'b', B, [(36, 40), (62, 62)]); team(d, 'r', R, [(46, 50), (56, 40)]); team(d, 'j', WHITE, [(62, 30), (34, 66)], ['J', 'J'])
b = d.newball(rec(d, 'b0', 0))
for k, pid in enumerate(['b0', 'b1', 'j0', 'j1', 'r0', 'r1']): wander(d, pid, 0, 3.2, (26, 22, 74, 78), 500 + k, 1.6)
t = chain(d, b, 0.3, ['j1', 'b1', 'j0']); ts = t                                                     # bollen hålls med jokrarna
d.mv('b0', ts, ts + 1.0, (40, 30)); d.mv('r1', ts, ts + 1.0, (48, 30)); d.mv('r0', ts, ts + 1.2, (54, 34))   # signal: övre målet
t = to(d, b, ts + 0.4, 'b0', 0.6); d.mv('j1', ts, t + 0.6, (36, 40))
t = drive(d, b, 'b0', t, (44, 24), 14); tg = shoot(d, b, t, (50, 13.5))
# Ny boll – försvarande lag vinner den och anfaller ett valfritt mål
hide(d, b, tg + 0.3); show(d, b, tg + 1.4, rec(d, 'b1', tg + 1.4))
for pid, q in [('b0', (40, 40)), ('j1', (36, 62)), ('r1', (60, 42)), ('r0', (50, 56))]: d.mv(pid, tg + 0.3, tg + 1.4, q)
d.mv('r0', tg + 1.4, tg + 2.0, (44, 58)); t = d.pas(b, tg + 1.6, (43, 58), 0.4); tw = t; d.balls[b][-1] = (tw, rec(d, 'r0', tw))
t = drive(d, b, 'r0', tw, (34, 54), 14); tg2 = shoot(d, b, t, (19.5, 50)); hide(d, b, tg2 + 0.4)
fin(d, 'e04', '2-mot-2-plus-2-jokrar-fyra-mal-fg', ['2 mot 2 + 2 jokrar', 'Mot fyra mål'], '20 × 20 m · Ett mål på varje sida · Två jokrar spelar med laget med boll',
       [(0, 'Laget med boll håller den med jokrarna', 'Jokrarna skapar 4 mot 2.'),
        (ts, 'Signal: tränaren pekar ut ett mål', 'Blått anfaller det övre målet.'),
        (tg, 'Mål ger 1 poäng', 'Avsluta tidigt när ytan finns.'),
        (tw - 0.4, 'Försvararna vinner bollen', 'De anfaller ett valfritt mål.'),
        (tg2, 'Mål – 1 poäng till rött', 'Fler spelare: flera rutor.')],
       'AVSLUT OCH MÅL', [('box', 20, 14, 80, 86), ('ugoal', 50, 14, 'up'), ('ugoal', 50, 86, 'down'),
                          ('line', [(20, 44), (17, 44), (17, 56), (20, 56)]), ('line', [(80, 44), (83, 44), (83, 56), (80, 56)])],
       [dict(kind='signal', t0=ts, t1=tg, pos=(92, 92), color=YELLOW), lab(ts, tg, (50, 8), 'TRÄNAREN PEKAR: ÖVRE MÅLET'),
        lab(tg, tg + 1.8, (50, 9), '+1'), bub(d, 'r0', tw, tw + 1.4, 'BOLLVINST'), lab(tg2, tg2 + 2, (12, 50), '+1')])

# ============ g05 4 mot 2 – först till mål vinner ============
d = Drill(); d.p('T', 'T', BLACK, (50, 50))
d.p('mv1', 'MV', G, (28, 4)); d.p('mv2', 'MV', G, (72, 96))
team(d, 'b', B, [(14, 66), (28, 70), (42, 66), (28, 56)]); team(d, 'o', ORANGE, [(58, 34), (72, 30), (86, 34), (72, 44)])
team(d, 'r', R, [(22, 24), (36, 26)]); d.p('rv', '3', R, (6, 12))                                    # två aktiva + en som växlar
team(d, 's', R, [(64, 76), (80, 74)]); d.p('sv', '3', R, (94, 88))
b1 = d.newball(rec(d, 'b1', 0)); b2 = d.newball(rec(d, 'o1', 0)); s0 = 0.8                            # gemensam signal
d.mv('b0', s0, s0 + 1.2, (16, 40)); d.mv('b2', s0, s0 + 1.2, (44, 40)); d.mv('b3', s0, s0 + 1.4, (30, 34))
d.mv('r0', s0, s0 + 1.2, (24, 30)); d.mv('r1', s0 + 0.2, s0 + 1.4, (32, 32))
t = to(d, b1, s0 + 0.3, 'b2', 0.7)                                                                  # förbi första försvararen
d.mv('o0', s0, s0 + 1.2, (56, 58)); d.mv('o2', s0, s0 + 1.2, (84, 60)); d.mv('o3', s0, s0 + 1.4, (70, 66))
d.mv('s0', s0, s0 + 1.2, (66, 70)); d.mv('s1', s0 + 0.2, s0 + 1.4, (76, 70))
u = to(d, b2, s0 + 0.4, 'o0', 0.7)
d.mv('r1', t, t + 0.6, (40, 30)); d.mv('b2', t, t + 1.0, (40, 22)); d.carry(b1, 'b2', t, t + 1.0); t += 1.0
d.mv('b3', t - 1.0, t, (28, 18)); t = to(d, b1, t + 0.1, 'b3', 0.5); d.mv('mv1', t - 0.3, t + 0.2, (32, 4)); tg = shoot(d, b1, t, (24, -1))
d.mv('o0', u, u + 1.2, (58, 72)); d.carry(b2, 'o0', u, u + 1.2); d.mv('s0', u, u + 1.2, (60, 76))
u = to(d, b2, u + 1.3, 'o3', 0.6)                                                                    # orange hinner inte först
for pid in ['o0', 'o1', 'o2', 'o3', 's0', 's1']: x, y = d.pos(pid); d.mv(pid, tg + 0.2, tg + 0.8, (x, y))
hide(d, b2, tg + 0.3)
d.mv('rv', tg + 0.6, tg + 2.2, (30, 30)); d.mv('r0', tg + 0.6, tg + 2.2, (6, 12))                     # vilande försvararen byts in
d.mv('sv', tg + 0.6, tg + 2.2, (70, 70)); d.mv('s1', tg + 0.6, tg + 2.2, (94, 88))
for pid, q in [('b0', (14, 66)), ('b1', (28, 70)), ('b2', (42, 66)), ('b3', (28, 56)), ('o0', (58, 34)), ('o1', (72, 30)), ('o2', (86, 34)), ('o3', (72, 44)), ('r1', (36, 26)), ('mv1', (28, 4))]:
    d.mv(pid, tg + 0.6, tg + 2.4, q)
hide(d, b1, tg + 0.3); show(d, b1, tg + 2.6, rec(d, 'b1', tg + 2.6)); show(d, b2, tg + 2.6, rec(d, 'o1', tg + 2.6))
fin(d, 'g05', '4-mot-2-forst-till-mal-vinner-fg', ['4 mot 2', 'Först till mål vinner'], 'Två grupper · Fyra anfallare mot två försvarare · Två mål diagonalt',
       [(0, 'Två grupper – fyra mot två', 'Tre försvarare per mål: två aktiva och en som växlar.'),
        (s0, 'Tränarens signal – båda anfaller', 'Snabbt till avslut innan försvaret organiserar sig.'),
        (tg - 1.0, 'Utnyttja överläget', 'Passning förbi första försvararen.'),
        (tg, 'Gruppen som först gör mål vinner', 'Blått först i exemplet.'),
        (tg + 0.6, 'Den lediga försvararen byts in', 'Nya försvarare efter 4 minuter.')],
       'AVSLUT OCH MÅL', [], [dict(kind='signal', t0=s0 - 0.4, t1=s0 + 1.0, pos=(50, 50), color=YELLOW),
                             lab(tg, tg + 2, (24, 10), 'FÖRST!'), bub(d, 'rv', tg + 0.6, tg + 2.2, 'IN'), bub(d, 'sv', tg + 0.6, tg + 2.2, 'IN')])
keep([(28, 0), (72, 100)])

# ============ g07 3 mot 3 till fyra småmål ============
d = Drill()
team(d, 'b', B, [(32, 74), (50, 64), (68, 76)]); team(d, 'r', R, [(36, 40), (52, 30), (66, 42)])
d.p('bx', '4', B, (8, 64)); d.p('rx', '4', R, (92, 36))                                              # spelare som roterar in
b = d.newball(rec(d, 'b1', 0))
t = drive(d, b, 'b1', 0.3, (52, 52), 12); d.mv('r1', 0.4, t, (54, 40)); d.mv('r0', 0.4, t, (44, 38)); d.mv('r2', 0.4, t, (66, 34))
d.mv('b2', 0.3, t + 0.4, (72, 40)); d.mv('b0', 0.3, t + 0.6, (30, 46))
t = to(d, b, t + 0.1, 'b2', 0.6); d.mv('r2', t - 0.4, t + 0.6, (70, 26)); d.mv('r1', t - 0.2, t + 0.8, (62, 24))   # rött stänger högra målet
t = to(d, b, t + 0.5, 'b0', 0.9); d.mv('r0', t - 0.4, t + 0.4, (36, 30))
t = drive(d, b, 'b0', t, (24, 24), 12); d.mv('r0', t - 0.8, t, (32, 22))                             # dribbla förbi – välj det öppna målet
tg = shoot(d, b, t, (32, 7))
d.mv('b0', tg + 0.2, tg + 1.8, (8, 64)); d.mv('bx', tg + 0.3, tg + 1.8, (34, 60))                     # rotation vid mål
for pid, q in [('b1', (50, 66)), ('b2', (66, 70)), ('r1', (50, 16)), ('r2', (64, 22))]: d.mv(pid, tg + 0.3, tg + 1.8, q)
d.mv('r0', tg + 0.3, tg + 1.2, (40, 7)); hide(d, b, tg + 0.3); show(d, b, tg + 1.3, rec(d, 'r0', tg + 1.3))
t = drive(d, b, 'r0', tg + 1.6, (44, 26), 10)                                                       # driver in – motståndaren minst 4 m bort
fin(d, 'g07', '3-mot-3-till-fyra-smamal-fg', ['3 mot 3', 'Till fyra småmål'], '25 × 20 m · Två småmål per lag · Flera planer bredvid varandra',
       [(0, 'Blått anfaller de två övre målen', 'Rött anfaller de två nedre.'),
        (2.0, 'Välj det mål som är öppet', 'Rött stänger högra målet – spela till vänster.'),
        (tg - 1.0, 'Våga dribbla förbi', 'Avslut i det öppna målet.'),
        (tg, 'Mål – rotation', 'Rotation vid varje mål eller senast efter 2 minuter.'),
        (tg + 1.4, 'Ingen inspark – driv eller passa in', 'Motståndarna minst 4 m bort.')],
       'AVSLUT OCH MÅL', [('box', 16, 6, 84, 94), ('line', [(16, 50), (84, 50)]), ('ugoal', 32, 6, 'up'), ('ugoal', 68, 6, 'up'), ('ugoal', 32, 94, 'down'), ('ugoal', 68, 94, 'down')],
       [lab(tg, tg + 1.6, (32, 13), 'MÅL!'), bub(d, 'bx', tg + 0.4, tg + 2.0, 'IN'), bub(d, 'r0', tg + 1.6, tg + 3.2, 'DRIVER IN')])

# ============ i02 Valfria anfall i överlägsenhet ============
d = Drill(); d.p('mv', 'MV', G, (50, 4))
team(d, 'r', R, [(36, 24), (50, 18), (64, 24)]); team(d, 'rv', R, [(92, 30), (92, 38), (92, 46)], ['4', '5', '6'])   # vilande
team(d, 'b', B, [(28, 60), (42, 62), (58, 62), (72, 60), (40, 76), (60, 76)])
b = d.newball(rec(d, 'b1', 0))
for k, q in enumerate([(26, 40), (42, 40), (58, 38), (74, 40)]): d.mv(f'b{k}', 0.6, 1.8, q)          # fyra går in: 4 mot 3
t = drive(d, b, 'b1', 0.6, (42, 40)); d.mv('r0', 1.0, t, (40, 28))
t = to(d, b, t + 0.1, 'b0', 0.7); d.mv('b0', t, t + 0.8, (24, 24)); d.carry(b, 'b0', t, t + 0.8); t += 0.8   # utnyttja bredden
d.mv('r0', t - 1.0, t, (30, 22)); d.mv('b2', t - 1.2, t, (54, 20)); d.mv('r1', t - 1.0, t, (46, 16))
t = to(d, b, t + 0.1, 'b2', 0.7); d.mv('mv', t - 0.4, t + 0.2, (46, 4)); tg = shoot(d, b, t, (55, -1))
# ny tur: två anfallare mot tre – försvararna vinner bollen och tar den till mittkorridoren
for pid, q in [('b0', (28, 60)), ('b1', (42, 62)), ('b2', (58, 62)), ('b3', (72, 60)), ('r0', (36, 24)), ('r1', (50, 18)), ('r2', (64, 24)), ('mv', (50, 4))]:
    d.mv(pid, tg + 0.3, tg + 1.8, q)
hide(d, b, tg + 0.3); show(d, b, tg + 1.9, rec(d, 'b2', tg + 1.9)); s2 = tg + 2.0
d.mv('b2', s2, s2 + 1.2, (56, 38)); d.mv('b3', s2, s2 + 1.2, (70, 34)); d.carry(b, 'b2', s2, s2 + 1.2)
d.mv('r2', s2, s2 + 1.2, (62, 32)); d.mv('r1', s2 + 0.4, s2 + 1.4, (54, 30))
t = d.pas(b, s2 + 1.3, (64, 33), 0.4); tw = t; d.balls[b][-1] = (tw, rec(d, 'r2', tw))
d.mv('r2', tw, tw + 1.4, (60, 50)); d.carry(b, 'r2', tw, tw + 1.4); tp = tw + 1.4
d.mv('b3', tw, tp, (66, 46)); d.mv('b2', tw, tp, (54, 44))
fin(d, 'i02', 'valfria-anfall-i-overlagsenhet-fg', ['Valfria anfall', 'I överlägsenhet'], '30 × 50 m · Två lag om sex · 2 m bred mittkorridor · Stort mål',
       [(0, 'Anfallarna väljer själva hur många som går in', 'Här fyra mot tre.'),
        (1.6, 'Utnyttja bredden', 'Ta beslut efter hur många försvarare som står emot.'),
        (tg, 'Mål i det stora målet', 'Anfallarna gör mål här.'),
        (s2 - 0.2, 'Nytt anfall – nu två mot tre', 'Från 1 mot 3 upp till 5 mot 3.'),
        (tw - 0.2, 'Försvararna vinner bollen', 'Poäng när de tar bollen till mittkorridoren.'),
        (tp, '+1 till försvararna', 'Turer om 3 minuter, sedan byter lagen roller.')],
       'AVSLUT OCH MÅL', [('box', 14, 0, 86, 100), ('zone', 14, 48, 86, 52, (230, 205, 110), 'MITTKORRIDOR')],
       [bub(d, 'b0', 1.0, 2.6, '4 MOT 3'), lab(tg, tg + 1.8, (55, 9), 'MÅL!'), bub(d, 'b2', s2, s2 + 1.4, '2 MOT 3'), lab(tp, tp + 2, (60, 57), '+1')])
keep([(50, 0)])

# ============ i07 4 mot 4 + 2 jokrar med avslut ============
d = Drill(); d.p('mv', 'MV', G, (50, 4))
team(d, 'r', R, [(28, 26), (44, 24), (56, 24), (72, 26)]); team(d, 'b', B, [(30, 56), (46, 50), (58, 54), (72, 50)])
team(d, 'j', WHITE, [(36, 72), (64, 72)], ['J', 'J'])
b = d.newball(rec(d, 'j0', 0))
t = to(d, b, 0.4, 'b0', 0.6); t = to(d, b, t + 0.3, 'j1', 0.8)                                       # jokrarna spelar med laget med boll
d.mv('b1', t - 0.6, t + 0.4, (50, 38)); d.mv('r1', t - 0.2, t + 0.6, (44, 30))
t = to(d, b, t + 0.3, 'b1', 0.7); tl = t                                                            # mellan linjerna
d.mv('b3', tl - 0.6, tl + 0.8, (66, 16)); d.mv('r3', tl, tl + 0.8, (70, 22))
t = to(d, b, tl + 0.2, 'b3', 0.6)                                                                   # in bakom backlinjen
d.mv('mv', t - 0.4, t + 0.2, (56, 5)); tg = shoot(d, b, t + 0.1, (45, -1))
# nytt anfall: bollförlust – anfallarna reagerar direkt
for pid, q in [('b0', (30, 56)), ('b1', (46, 50)), ('b2', (58, 54)), ('b3', (72, 50)), ('r0', (28, 26)), ('r1', (44, 24)), ('r2', (56, 24)), ('r3', (72, 26)), ('mv', (50, 4))]:
    d.mv(pid, tg + 0.3, tg + 1.8, q)
hide(d, b, tg + 0.3); show(d, b, tg + 1.9, rec(d, 'j1', tg + 1.9))
t = to(d, b, tg + 2.0, 'b2', 0.6); d.mv('r2', t - 0.4, t + 0.3, (57, 44)); d.mv('b2', t, t + 0.5, (58, 48))
tw = win(d, b, t + 0.2, 'r2'); d.mv('r2', tw, tw + 0.5, (52, 40)); d.carry(b, 'r2', tw, tw + 0.5)
t = to(d, b, tw + 0.6, 'j0', 0.7); d.mv('j0', tw, t, (40, 62))                                      # nu spelar jokern med rött
d.mv('b0', tw, t + 0.3, (38, 62)); d.mv('b1', tw, t + 0.4, (44, 56)); d.mv('b2', tw, t + 0.6, (50, 50))
tb = win(d, b, t + 0.2, 'b0'); d.mv('b0', tb, tb + 0.8, (34, 46)); d.carry(b, 'b0', tb, tb + 0.8)
fin(d, 'i07', '4-mot-4-plus-2-jokrar-med-avslut-fg', ['4 mot 4 + 2 jokrar', 'Med avslut'], 'Halvplan · Backlinjen mot anfallarna · Två jokrar med laget som har bollen',
       [(0, 'Jokrarna spelar med laget med boll', 'Det skapar överläge i rätt yta.'),
        (tl - 0.8, 'Hitta passningen mellan linjerna', 'Och in bakom backlinjen.'),
        (tg - 0.5, 'Anfallarna avslutar på mål', 'Mål.'),
        (tw - 0.4, 'Bollförlust', 'Nu spelar jokrarna med rött.'),
        (tw + 0.4, 'Reagera direkt på bollförlust', 'Blått vinner tillbaka bollen.')],
       'AVSLUT OCH MÅL', [], [lab(tg, tg + 1.8, (45, 9), 'MÅL!'), bub(d, 'r2', tw, tw + 1.2, 'BOLLFÖRLUST'), bub(d, 'b0', tb, tb + 1.6, 'TILLBAKA!')])
keep([(50, 0)])

# ============ w24 Duell med ryggen mot mål ============
d = Drill(); d.p('mv', 'MV', G, (50, 4))
d.p('p', 'P', B, (50, 84)); d.p('a', 'A', B, (50, 44)); d.p('f', 'F', R, (50, 38))                   # försvararen i anfallarens rygg (målsidan)
team(d, 'q', B, [(14, 86), (20, 90)], ['A', 'P']); d.p('qf', 'F', R, (86, 88))
b = d.newball(rec(d, 'p', 0))
d.mv('a', 0.3, 1.0, (50, 50)); d.mv('f', 0.3, 1.0, (50, 45))                                        # anfallaren visar sig, försvararen följer
t = to(d, b, 0.6, 'a', 0.8); tm = t
d.mv('a', t + 0.1, t + 0.8, (40, 44)); d.carry(b, 'a', t + 0.1, t + 0.8); d.mv('f', t + 0.2, t + 0.9, (46, 42))   # vänder bort från försvararen
d.mv('a', t + 0.8, t + 1.6, (40, 28)); d.carry(b, 'a', t + 0.8, t + 1.6); d.mv('f', t + 0.9, t + 1.8, (44, 30)); t += 1.6
d.mv('mv', t - 0.4, t + 0.2, (46, 5)); tg = shoot(d, b, t, (56, -1))
# försök två: försvararen vinner bollen och spelar tillbaka till passaren
d.mv('a', tg + 0.3, tg + 1.8, (50, 50)); d.mv('f', tg + 0.3, tg + 1.8, (50, 44)); d.mv('mv', tg + 0.3, tg + 1, (50, 4))
hide(d, b, tg + 0.3); show(d, b, tg + 1.8, rec(d, 'p', tg + 1.8))
t = to(d, b, tg + 2.0, 'a', 0.8)
d.mv('a', t, t + 0.5, (56, 48)); d.carry(b, 'a', t, t + 0.4); d.mv('f', t, t + 0.5, (55, 47))
tw = win(d, b, t + 0.4, 'f'); d.mv('a', tw, tw + 0.4, (60, 46))
tp = to(d, b, tw + 0.3, 'p', 0.9)
fin(d, 'w24', 'duell-med-ryggen-mot-mal-fg', ['Duell med', 'ryggen mot mål'], 'Passare · Anfallare med ryggen mot mål · Försvarare i ryggen · Mål med MV',
       [(0, 'Försvararen står i anfallarens rygg', 'Känn försvararen med kroppen innan bollen kommer.'),
        (0.6, 'Passaren spelar in till anfallaren', 'Anfallaren tar emot med ryggen mot mål.'),
        (tm, 'Vänd åt det håll försvararen inte står', 'Och avsluta snabbt efter vändningen.'),
        (tg + 0.3, 'Nytt försök', 'Försvararen tar bollen.'),
        (tw, 'Tillbaka till passaren', 'Ger försvararen en poäng. Byt roller efter tre försök.')],
       'AVSLUT OCH MÅL', [], [lab(tg, tg + 1.8, (56, 9), 'MÅL!'), lab(tp, tp + 2, (58, 80), '+1 FÖRSVARAREN')])
keep([(50, 0)])

# ============ fu2 Pressa i par 2 mot 3 ============
d = Drill(); d.p('T', 'T', BLACK, (50, 92))
team(d, 'b', B, [(28, 74), (50, 76), (72, 74)]); team(d, 'r', R, [(40, 36), (60, 36)])
b = d.newball(rec(d, 'b1', 0))
d.mv('r0', 0.4, 1.4, (48, 62)); d.mv('r1', 0.4, 1.4, (56, 50))                                       # första pressar, andra täcker mitten
t = drive(d, b, 'b1', 0.4, (50, 68), 10); t = to(d, b, t + 0.1, 'b2', 0.6)
d.mv('r1', t - 0.4, t + 0.6, (70, 62)); d.mv('r0', t - 0.4, t + 0.8, (56, 52))                       # byt roll när bollen går
d.mv('b1', t - 0.4, t + 0.8, (46, 52))
t = to(d, b, t + 0.5, 'b1', 0.6); d.mv('r0', t - 0.4, t + 0.4, (50, 46))
d.mv('b1', t, t + 0.8, (38, 34)); d.carry(b, 'b1', t, t + 0.8); t += 0.8
d.mv('b1', t, t + 0.9, (36, 13)); d.carry(b, 'b1', t, t + 0.9); tl = t + 0.9                         # driver över mållinjen
d.mv('r0', t - 0.8, tl, (42, 30))
for pid, q in [('b0', (28, 74)), ('b1', (50, 76)), ('b2', (72, 74)), ('r0', (40, 36)), ('r1', (60, 36))]: d.mv(pid, tl + 0.3, tl + 1.8, q)
hide(d, b, tl + 0.3); show(d, b, tl + 1.9, rec(d, 'b0', tl + 1.9)); s2 = tl + 2.0
d.mv('r0', s2, s2 + 1.0, (32, 62)); d.mv('r1', s2, s2 + 1.0, (46, 58))
t = to(d, b, s2 + 0.6, 'b1', 0.7); d.mv('r1', t - 0.7, t - 0.1, (46, 70)); tw = t; d.balls[b][-1] = (tw, rec(d, 'r1', tw))   # bollvinst
tc = to(d, b, tw + 0.3, 'T', 0.7)                                                                   # direkt till tränaren
fin(d, 'fu2', 'pressa-i-par-2-mot-3-fg', ['Pressa i par', '2 mot 3'], '20 × 15 m · Mållinje · Tränaren som mottagare',
       [(0, 'Tre anfallare ska driva över mållinjen', 'Två försvarare pressar.'),
        (0.6, 'Första pressar, andra täcker', 'Stäng passningen i mitten.'),
        (2.2, 'Byt roll när bollen går', 'Närmaste pressar, partnern täcker.'),
        (tl - 0.6, 'Driv över linjen: 1 poäng', 'Till anfallarna.'),
        (tw - 0.4, 'Bollvinst: 1 poäng', 'Bollen direkt till tränaren: 2 poäng.')],
       'PRESS OCH ÅTERERÖVRING', [('box', 14, 18, 86, 84), ('line', [(14, 18), (86, 18)]), ('text', 50, 14, 'MÅLLINJE')],
       [lab(tl, tl + 1.8, (36, 12), '+1'), bub(d, 'r1', tw, tw + 1, 'BOLLVINST +1'), lab(tc, tc + 2, (60, 92), '+2')])

if __name__ == '__main__':
    render(C, sys.argv)
