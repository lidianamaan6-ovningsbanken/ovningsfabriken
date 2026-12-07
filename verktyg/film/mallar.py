# Mallar för många övningsfilmer: smålagsspel, dueller, passningsstationer, avslut och lekar.
# Varje mall bygger en Drill och avslutar med finish(); texterna (fp) skrivs per övning
# utifrån SvFF:s anvisningar. Planen är 0–100 i båda led, bortre mål (y=0) uppe.
import importlib.util, sys, os, random, math
from film_hjalp import *
_s = importlib.util.spec_from_file_location('e9', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'render_extern9.py'))
e9 = importlib.util.module_from_spec(_s); _a = sys.argv; sys.argv = ['x', 'NONE']; _s.loader.exec_module(e9); sys.argv = _a
finish, rec, chain, wander, counter, arrivals = e9.finish, e9.rec, e9.chain, e9.wander, e9.counter, e9.arrivals
lab, hide, show, team, boxes, drive, shoot = e9.lab, e9.hide, e9.show, e9.team, e9.boxes, e9.drive, e9.shoot
win = e9.win
C.clear()
YEL = '#f2cf45'; T_COL = '#1b211e'; WHITE = '#f3f5ef'


def _cl(v, a, b): return max(a, min(b, v))


def _fp(texts, times):
    """texts: [(rubrik, underrad), ...] – fördelas på tiderna (första alltid 0)."""
    out = []
    for k, (h, s) in enumerate(texts):
        t = 0 if k == 0 else times[min(k - 1, len(times) - 1)]
        out.append((t, h, s))
    out.sort(key=lambda x: x[0])
    for k in range(1, len(out)):  # minst 1,4 s per text
        if out[k][0] < out[k - 1][0] + 1.4: out[k] = (out[k - 1][0] + 1.4,) + out[k][1:]
    return out


# ---------------------------------------------------------------- smålagsspel
def spel(id_, slug, titel, setup, label, texter, na, nb, mal='2', mv=True, jokrar=0, joker_ut=False,
         passningar=4, kontra=2, zoner=None, extra_shapes=None, seed=1, box=None, rakna=False, avslut='mål'):
    """na blå anfaller uppåt först, nb röda. mal: '2' stora mål, '4' fyra småmål, '2små' två småmål,
    'linje' driv över kortlinjen, '0' bollinnehav utan mål, 'zon' passa till spelare i zon (avslut ignoreras).
    texter: 4 rader (start, spelet, bollvinst, avslut)."""
    rnd = random.Random(seed)
    X1, Y1, X2, Y2 = box or ((12, 6, 88, 94) if mal in ('2',) else (10, 10, 90, 90))
    d = Drill(); W = X2 - X1; H = Y2 - Y1
    goals = []; shapes = [('box', X1, Y1, X2, Y2)]
    if mal == '2':
        goals = [(50, 0), (50, 100)]
        if mv: d.p('mvr', 'MV', R, (50, Y1 + 2)); d.p('mvb', 'MV', B, (50, Y2 - 2))
    elif mal == '4':
        for gx in (X1 + W * .22, X2 - W * .22): shapes += [('smallgoal', gx, Y1), ('smallgoal', gx, Y2)]
    elif mal == '2små':
        shapes += [('smallgoal', 50, Y1), ('smallgoal', 50, Y2)]
    elif mal == 'linje':
        shapes += [('line', [(X1, Y1 + 1), (X2, Y1 + 1)]), ('line', [(X1, Y2 - 1), (X2, Y2 - 1)])]
    for z in (zoner or []): shapes.append(z)
    shapes += (extra_shapes or [])

    def slot(i, n, y0, y1):
        x = X1 + W * (i + 1) / (n + 1) + rnd.uniform(-3, 3)
        y = y0 + (y1 - y0) * ((i % 2) * 0.6 + 0.2) + rnd.uniform(-2, 2)
        return (_cl(x, X1 + 4, X2 - 4), _cl(y, Y1 + 5, Y2 - 5))
    BP = [slot(i, na, Y1 + H * .45, Y2 - H * .12) for i in range(na)]
    RP = [(_cl(BP[i % na][0] + rnd.uniform(-5, 5), X1 + 4, X2 - 4), _cl(BP[i % na][1] - 9 - (i // max(1, na)) * 6, Y1 + 5, Y2 - 5)) if i < na else slot(i, nb, Y1 + H * .2, Y1 + H * .5) for i in range(nb)]
    team(d, 'b', B, BP); team(d, 'r', R, RP)
    JP = []
    if jokrar:
        JP = [((X1 - 3) if k % 2 == 0 else (X2 + 3), Y1 + H * (0.35 + 0.3 * (k // 2))) for k in range(jokrar)] if joker_ut else \
             [(50 + (k - (jokrar - 1) / 2) * 14, Y1 + H * .5) for k in range(jokrar)]
        team(d, 'j', YEL, JP, ['J'] * jokrar)
    bl = [f'b{i}' for i in range(na)]; rl = [f'r{i}' for i in range(nb)]; jl = [f'j{k}' for k in range(jokrar)]
    b = d.newball(rec(d, 'b0', 0)); t = 0.4; holder = 'b0'; times = []
    # röda förflyttar sig mot bollen hela tiden
    def shift(t0, t1, ball_xy, team_ids, side):
        for k, pid in enumerate(team_ids):
            x, y = d.pos(pid); bx, by = ball_xy
            nx = _cl(x + (bx - x) * 0.35 + rnd.uniform(-2, 2), X1 + 4, X2 - 4); ny = _cl(y + (by - y) * 0.3 + side * 2, Y1 + 4, Y2 - 4)
            d.mv(pid, t0, t1, (nx, ny))
    order = [p for p in bl if p != 'b0']; rnd.shuffle(order)
    seq = []
    for k in range(passningar):
        pool = [p for p in (bl + jl) if p != holder]
        nxt = pool[k % len(pool)] if not order else (order[k % len(order)] if k % 3 != 2 or not jl else jl[k % len(jl)])
        if nxt == holder: nxt = pool[0]
        seq.append(nxt); holder = nxt
    holder = 'b0'
    for nxt in seq:
        x, y = d.pos(nxt); nxy = (_cl(x + rnd.uniform(-7, 7), X1 + 4, X2 - 4), _cl(y + rnd.uniform(-6, 4), Y1 + 5, Y2 - 5))
        if nxt.startswith('j') and joker_ut: nxy = (x, _cl(y + rnd.uniform(-8, 8), Y1 + 6, Y2 - 6))
        d.mv(nxt, t - 0.2, t + 0.6, nxy)
        shift(t, t + 1.0, nxy, rl, -1)
        t = d.pas(b, t + 0.3, rec(d, nxt, t + 0.9)); times.append(t); holder = nxt
    t_spel = times[0] if times else 1.0
    if mal == '0' or mal == 'zon':
        # bollvinst och röda håller bollen
        thief = min(rl, key=lambda p: (d.pos(p)[0] - d.pos(holder)[0]) ** 2 + (d.pos(p)[1] - d.pos(holder)[1]) ** 2)
        tw = win(d, b, thief, holder, t + 0.5); ts = [tw]
        mates = [p for p in rl if p != thief] + jl
        rnd.shuffle(mates)
        for nxt in mates[:max(2, kontra + 1)]:
            x, y = d.pos(nxt); d.mv(nxt, tw - 0.2, tw + 0.8, (_cl(x + rnd.uniform(-8, 8), X1 + 4, X2 - 4), _cl(y + rnd.uniform(-5, 8), Y1 + 5, Y2 - 5)))
            shift(tw, tw + 1.2, d.pos(nxt), bl, 1)
            tw = d.pas(b, tw + 0.3, rec(d, nxt, tw + 0.9)); ts.append(tw)
        tg = ts[-1]; extras = (counter(times, pos=(84, 8), last=None) if rakna else [])
        fp = _fp(texter, [t_spel, ts[0] - 0.3, ts[-1] - 0.6])
        finish(d, id_, slug, titel, setup, fp, label, shapes, extras)
        if goals: C[-1]['goals'] = goals; C[-1]['keep_goals'] = True
        return C[-1]
    # bollvinst → kontring mot blåas mål (nedåt)
    thief = min(rl, key=lambda p: (d.pos(p)[0] - d.pos(holder)[0]) ** 2 + (d.pos(p)[1] - d.pos(holder)[1]) ** 2)
    tw = win(d, b, thief, holder, t + 0.5)
    mates = sorted([p for p in rl if p != thief], key=lambda p: -d.pos(p)[1])[:kontra]
    tt = tw
    for nxt in mates:
        x, y = d.pos(nxt); d.mv(nxt, tt - 0.3, tt + 0.9, (_cl(x + rnd.uniform(-6, 6), X1 + 6, X2 - 6), _cl(y + 14, Y1 + 8, Y2 - 14)))
        shift(tt, tt + 1.2, d.pos(nxt), bl, 1)
        tt = d.pas(b, tt + 0.3, rec(d, nxt, tt + 1.0)); last = nxt
    if not mates: last = thief
    sh = d.pos(last)
    if mal == '2':
        tt = drive(d, b, last, tt, (_cl(sh[0], 30, 70), Y2 - 18), 18)
        if mv: d.mv('mvb', tt - 0.4, tt + 0.2, (50 + (6 if sh[0] < 50 else -6), Y2 - 2))
        tg = shoot(d, b, tt + 0.05, (46 if sh[0] > 50 else 54, 99)); lpos = (50, Y2 - 10)
    elif mal in ('4', '2små'):
        gx = (X1 + W * .22 if sh[0] < 50 else X2 - W * .22) if mal == '4' else 50
        tt = drive(d, b, last, tt, (_cl(gx + (6 if gx < 50 else -6), X1 + 4, X2 - 4), Y2 - 12), 18)
        tg = shoot(d, b, tt + 0.05, (gx, Y2 + 1)); lpos = (gx, Y2 - 10)
    else:  # linje
        tg = drive(d, b, last, tt, (_cl(sh[0], X1 + 6, X2 - 6), Y2 + 0.5), 18); lpos = (_cl(sh[0], 20, 80), Y2 - 8)
        d.mv(last, tg, tg + 0.6, (_cl(sh[0], X1 + 6, X2 - 6), Y2 - 3)); d.carry(b, last, tg, tg + 0.6)
    fp = _fp(texter, [t_spel, tw - 0.3, tg - 0.6])
    if mal != 'linje': hide(d, b, tg + 0.3)
    extras = [lab(tg, tg + 1.8, lpos, 'MÅL' if mal != 'linje' else 'POÄNG')]
    if rakna: extras += counter(times, pos=(84, 8), last=None)
    finish(d, id_, slug, titel, setup, fp, label, shapes, extras)
    if goals: C[-1]['goals'] = goals; C[-1]['keep_goals'] = True
    return C[-1]


# ---------------------------------------------------------------- duell (1 mot 1 / 2 mot 2) med köer
def duell(id_, slug, titel, setup, label, texter, n=1, mal='2små', mv=False, seed=2, lag=('b', 'r'), rundor=2, inspel='T'):
    """Köer på båda sidor. Tränaren (eller blå) spelar in, n blå mot n röda.
    Runda 1: blå gör mål/poäng. Runda 2: röd vinner bollen och kontrar."""
    rnd = random.Random(seed)
    X1, Y1, X2, Y2 = 22, 14, 78, 86; d = Drill(); shapes = [('box', X1, Y1, X2, Y2)]; goals = []
    if mal == '2':
        goals = [(50, 0), (50, 100)]; X1, Y1, X2, Y2 = 22, 6, 78, 94; shapes = [('box', X1, Y1, X2, Y2)]
        if mv: d.p('mvr', 'MV', R, (50, Y1 + 2)); d.p('mvb', 'MV', B, (50, Y2 - 2))
    elif mal == '2små': shapes += [('smallgoal', 50, Y1), ('smallgoal', 50, Y2)]
    elif mal == '4': shapes += [('smallgoal', 36, Y1), ('smallgoal', 64, Y1), ('smallgoal', 36, Y2), ('smallgoal', 64, Y2)]
    elif mal == 'linje': shapes += [('line', [(X1, Y1 + 1), (X2, Y1 + 1)]), ('line', [(X1, Y2 - 1), (X2, Y2 - 1)])]
    q = rundor
    BQ = [(X1 - 6, Y2 - 6 - 5 * k) for k in range(n * q)]; RQ = [(X2 + 6, Y1 + 6 + 5 * k) for k in range(n * q)]
    team(d, 'b', B, BQ); team(d, 'r', R, RQ)
    TP = (X1 - 6, Y1 + 6)
    if inspel == 'T': d.p('t', 'T', T_COL, TP)
    times = []; t = 0.3; ball = None; extras = []
    for rd in range(rundor):
        att = [f'b{rd * n + k}' for k in range(n)]; dfn = [f'r{rd * n + k}' for k in range(n)]
        for k, p in enumerate(att): d.mv(p, t, t + 1.5, (40 + 20 * k if n > 1 else 46, Y2 - 14))
        for k, p in enumerate(dfn): d.mv(p, t, t + 1.5, (42 + 16 * k if n > 1 else 52, Y1 + 30))
        b = d.newball((TP[0] + 2, TP[1] + 1) if inspel == 'T' else rec(d, att[0], t)); t += 1.5
        if inspel == 'T': t = d.pas(b, t, rec(d, att[0], t + 0.7))
        holder = att[0]
        if rd % 2 == 0:  # anfallarna lyckas
            if n > 1:
                d.mv(att[1], t - 0.2, t + 0.9, (_cl(d.pos(att[1])[0] + 8, X1 + 4, X2 - 4), Y1 + 30))
                t = drive(d, b, holder, t, (d.pos(holder)[0] - 4, Y1 + 44), 16); d.mv(dfn[0], t - 1.0, t, (d.pos(holder)[0] + 2, Y1 + 38))
                t = d.pas(b, t + 0.1, rec(d, att[1], t + 0.8)); holder = att[1]
            else:
                d.mv(dfn[0], t, t + 1.2, (52, Y1 + 40))
                t = drive(d, b, holder, t, (56, Y1 + 46), 14); t = drive(d, b, holder, t, (40, Y1 + 28), 14)   # finta förbi
            if mal in ('2små', '2'):
                if mv and mal == '2': d.mv('mvr', t - 0.3, t + 0.2, (54, Y1 + 2))
                tg = shoot(d, b, t + 0.05, (48, Y1 - 1)); lp = (50, Y1 + 8)
            elif mal == '4':
                tg = shoot(d, b, t + 0.05, (36, Y1 - 1)); lp = (36, Y1 + 8)
            else:
                tg = drive(d, b, holder, t, (d.pos(holder)[0], Y1 - 0.5), 16); lp = (50, Y1 + 8)
            extras.append(lab(tg, tg + 1.4, lp, 'MÅL' if mal != 'linje' else 'POÄNG')); times.append(tg)
            hide(d, b, tg + 0.6)
        else:  # försvararen vinner och kontrar
            t = drive(d, b, holder, t, (50, Y1 + 50), 14); tw = win(d, b, dfn[0], holder, t + 0.4); times.append(tw)
            t2 = drive(d, b, dfn[0], tw, (50, Y2 - 14), 16)
            for p in att: d.mv(p, tw, t2, (d.pos(p)[0], Y2 - 24))
            if mal in ('2små', '2'): tg = shoot(d, b, t2 + 0.05, (52, Y2 + 1)); lp = (50, Y2 - 8)
            elif mal == '4': tg = shoot(d, b, t2 + 0.05, (64, Y2 + 1)); lp = (64, Y2 - 8)
            else: tg = drive(d, b, dfn[0], t2, (50, Y2 + 0.5), 16); lp = (50, Y2 - 8)
            extras.append(lab(tg, tg + 1.4, lp, 'MÅL' if mal != 'linje' else 'POÄNG')); times.append(tg); hide(d, b, tg + 0.6)
        # tillbaka till kön
        for k, p in enumerate(att): d.mv(p, tg + 0.3, tg + 2.9, (X1 - 6, Y2 - 6 - 5 * (n * q + rd * n + k)))
        for k, p in enumerate(dfn): d.mv(p, tg + 0.3, tg + 2.9, (X2 + 6, Y1 + 6 + 5 * (n * q + rd * n + k)))
        t = tg + 0.8
    fp = _fp(texter, [1.0, times[0] + 0.4 if times else 3, times[-2] if len(times) > 2 else (times[-1] - 0.8)])
    finish(d, id_, slug, titel, setup, fp, label, shapes, extras)
    if goals: C[-1]['goals'] = goals; C[-1]['keep_goals'] = True
    return C[-1]


# ---------------------------------------------------------------- passningsstationer
def stationer(id_, slug, titel, setup, label, texter, punkter, ordning, ko=2, folj=True, varv=2, shapes=None,
              driv=None, val=None, seed=3):
    """punkter: {namn: (x, y)}; ordning: bollens väg, t.ex. ['A','B','C','A'].
    ko: antal spelare i kön vid första punkten (övriga punkter har 1). folj: följ passningen.
    driv: mängd av punkter där mottagaren driver bollen en bit innan nästa passning."""
    d = Drill(); q = {}
    first = ordning[0]
    cx = sum(p[0] for p in punkter.values()) / len(punkter); cy = sum(p[1] for p in punkter.values()) / len(punkter)
    def spot(k, n):
        x, y = punkter[k]; dx, dy = x - cx, y - cy; L = max(1, (dx * dx + dy * dy) ** .5)
        return (x + dx / L * 4.5 * n, y + dy / L * 4.5 * n)
    lab_i = 0
    for k in punkter:
        q[k] = []
        for n in range(ko if k == first else 1):
            pid = f'{k}{n}'; d.p(pid, k, B, spot(k, n)); q[k].append(pid)
    b = d.newball(d.at_feet(q[first][0])); t = 0.5; times = []
    for v in range(varv):
        for a, c in zip(ordning, ordning[1:]):
            passer = q[a][0]; recv_q = q[c]
            recv = recv_q[0] if recv_q else None
            if recv is None: continue
            d.mv(recv, t, t + 0.6, spot(c, 0))
            if driv and a in driv:
                x, y = d.pos(passer); to = (x + (punkter[c][0] - x) * 0.3, y + (punkter[c][1] - y) * 0.3)
                t = drive(d, b, passer, t, to, 14)
            t2 = d.pas(b, t + 0.2, rec(d, recv, t + 0.8)); times.append(t2)
            if folj and passer != recv:
                q[a].pop(0)
                d.mv(passer, t + 0.4, t + 1.8, spot(c, len(q[c])))
                q[c].append(passer)
                for n, w in enumerate(q[a]): d.mv(w, t + 0.7, t + 1.3, spot(a, n))
            t = t2 + 0.35
    fp = _fp(texter, [times[0], times[len(times) // 2] - 0.5, times[-1] - 1.2])
    finish(d, id_, slug, titel, setup, fp, label, [('box', 8, 8, 92, 92)] + (shapes or []))
    return C[-1]


# ---------------------------------------------------------------- avslut
def avslut(id_, slug, titel, setup, label, texter, start=(30, 74), passare=None, vag=None, n=3, mv=True,
           forsvarare=False, seed=4, shapes=None, inlagg=None):
    """Kö vid start. Varje skytt: (passare spelar in eller egen boll) -> löper vag -> skott på mål uppe.
    passare: (x, y) för en spelare som spelar in bollen; vag: lista med punkter före skottet.
    inlagg: (x, y) – bollen läggs in från kanten av en kantspelare till skytten."""
    rnd = random.Random(seed); d = Drill(); shapes = [('box', 10, 2, 90, 60)] + (shapes or [])
    if mv: d.p('mv', 'MV', R, (50, 4))
    for k in range(n): d.p(f's{k}', str(k + 1), B, (start[0] - 4 * k, start[1] + 4 * k))
    if passare: d.p('p', 'P', YEL, passare)
    if inlagg: d.p('k', 'K', B, inlagg)
    if forsvarare: d.p('f', 'F', R, (50, 30))
    t = 0.4; times = []; extras = []
    kq = [f's{k}' for k in range(n)]; busy = {}
    qpos = lambda i: (start[0] - 4 * i, start[1] + 4 * i)
    for k in range(n):
        s = kq.pop(0)
        for j, w in enumerate(kq):
            t0 = max(t, busy.get(w, 0) + 0.05); d.mv(w, t0, t0 + 0.8, qpos(j)); busy[w] = t0 + 0.8
        if passare:
            b = d.newball(d.at_feet('p'))
            path = vag or [(start[0] + 10, 40)]
            sx0, sy0 = d.pos(s); du = max(0.8, math.hypot(path[0][0] - sx0, path[0][1] - sy0) / 24)
            d.mv(s, t, t + du, path[0]); t = d.pas(b, t + du - 0.6, rec(d, s, t + du + 0.1))
            for pt in path[1:]: t = drive(d, b, s, t, pt, 16)
        elif inlagg:
            b = d.newball(d.at_feet(s)); t = d.pas(b, t + 0.2, rec(d, 'k', t + 0.9))
            d.mv('k', t, t + 1.0, (inlagg[0], 18)); d.carry(b, 'k', t, t + 1.0); t += 1.0
            tgt = (44 + rnd.uniform(-4, 6), 16)
            d.mv(s, t - 1.8, t + 0.7, tgt); t = d.pas(b, t + 0.1, rec(d, s, t + 0.8))
        else:
            b = d.newball(d.at_feet(s))
            for pt in (vag or [(start[0] + 8, 36)]): t = drive(d, b, s, t, pt, 16)
        if forsvarare: d.mv('f', t - 1.2, t, (d.pos(s)[0] + 4, d.pos(s)[1] - 5))
        sx = d.pos(s)[0]; gx = 44 if sx > 50 else 56
        if mv: d.mv('mv', t - 0.3, t + 0.1, (50 + (gx - 50) * -0.3, 5))
        tg = shoot(d, b, t + 0.05, (gx + rnd.uniform(-3, 3), -0.5)); times.append(tg)
        extras.append(lab(tg, tg + 1.2, (50, 12), 'MÅL'))
        hide(d, b, tg + 0.5)
        kq.append(s); qx, qy = qpos(len(kq) - 1); sx1, sy1 = d.pos(s)
        du = max(1.9, math.hypot(qx - sx1, qy - sy1) / 17); d.mv(s, tg + 0.3, tg + 0.3 + du, (qx, qy)); busy[s] = tg + 0.3 + du
        if inlagg: d.mv('k', tg, tg + 1.2, inlagg)
        t = tg + 0.4
    fp = _fp(texter, [times[0] - 1.5, times[1] - 1.0 if n > 1 else times[0], times[-1] - 0.8])
    finish(d, id_, slug, titel, setup, fp, label, shapes, extras)
    C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True
    return C[-1]


# ---------------------------------------------------------------- lek (alla med boll, eventuellt kullare)
def lek(id_, slug, titel, setup, label, texter, n=8, kullare=0, egen_boll=True, seed=5, shapes=None, box=(14, 14, 86, 86),
        malzon=None):
    rnd = random.Random(seed); d = Drill(); X1, Y1, X2, Y2 = box
    P = [(X1 + 8 + (X2 - X1 - 16) * ((k * 37) % 100) / 100, Y1 + 8 + (Y2 - Y1 - 16) * ((k * 61 + 17) % 100) / 100) for k in range(n)]
    team(d, 'b', B, P)
    K = [((X1 + X2) / 2 + 10 * k, Y1 + 4) for k in range(kullare)]; team(d, 'k', R, K, ['K'] * kullare)
    balls = [d.newball(d.at_feet(f'b{k}')) for k in range(n)] if egen_boll else []
    times = []; extras = []
    for k in range(n):
        t = 0.3 + 0.1 * k
        for step in range(5):
            x, y = d.pos(f'b{k}'); to = (_cl(x + rnd.uniform(-14, 14), X1 + 4, X2 - 4), _cl(y + rnd.uniform(-12, 12), Y1 + 4, Y2 - 4))
            if egen_boll: t = drive(d, balls[k], f'b{k}', t, to, 13) + 0.1
            else: d.mv(f'b{k}', t, t + 1.4, to); t += 1.5
    for j in range(kullare):
        t = 0.8 + j
        for r_ in range(2):
            tgt = f'b{(j * 3 + r_ * 2 + 1) % n}'; tt = t + 1.6
            d.mv(f'k{j}', t, tt, rec(d, tgt, tt)); times.append(tt)
            extras.append(lab(tt, tt + 1.0, (_cl(at(d.pl[tgt]['tr'], tt)[0], 14, 86), _cl(at(d.pl[tgt]['tr'], tt)[1] - 7, 8, 92)), 'KULL'))
            t = tt + 1.4
    if not d.balls: d.balls.append([(0, (130, 0)), (14.0, (131, 0))])   # osynlig boll när leken saknar boll
    times = sorted(times) or [3.0, 6.0]
    fp = _fp(texter, [1.5, times[0] - 0.4, times[-1] + 0.6])
    finish(d, id_, slug, titel, setup, fp, label, [('box', X1, Y1, X2, Y2)] + (shapes or []), extras)
    return C[-1]


def run(argv):
    if len(argv) > 1 and argv[1] == 'NONE': return
    render(C, argv)
