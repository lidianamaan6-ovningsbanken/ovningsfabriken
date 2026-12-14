# Gemensamma hjälpfunktioner för render_egen*.py (från omgång 38).
from hand_bas import *
JK = WHITE
BXF = (16, 4, 84, 96)
B10 = [(24, 80), (40, 84), (60, 84), (76, 80), (30, 64), (50, 66), (70, 62), (22, 50), (50, 52), (78, 50)]   # eget mål nere
R10 = [(24, 20), (40, 16), (60, 16), (76, 20), (30, 36), (50, 34), (70, 38), (22, 50), (50, 48), (78, 50)]   # eget mål uppe

def kedja(d, b, t, steps, fly=0.75, hold=0.35):
    arr = []
    for pid, mvp in steps:
        if mvp: d.mv(pid, t - 0.3, t + 0.5, mvp)
        t = d.pas(b, t, rec(d, pid, t + fly), fly); arr.append(t)
        d.carry(b, pid, t, t + hold); t += hold
    return arr

def nedrakning(t0, t1, n, pos): return [lab(t0 + i, min(t0 + i + 1, t1 + 0.6), pos, str(n - i)) for i in range(int(t1 - t0) + 1)]
def straff(x0, x1, y0, y1): return [('line', [(x0, y0), (x0, y1)]), ('line', [(x0, y1), (x1, y1)]), ('line', [(x1, y0), (x1, y1)])]
def tillbaka(d, t0, t1, pos): [d.mv(p, t0, t1, q) for p, q in pos]
def tva_mal(): C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True
def ett_mal(y=0): C[-1]['goals'] = [(50, y)]; C[-1]['keep_goals'] = True
def plan(): return [('box', *BXF), ('line', [(16, 50), (84, 50)])]
def tredjedelar(): return [('box', *BXF), ('line', [(16, 34), (84, 34)]), ('line', [(16, 66), (84, 66)])]

FEMBX = (30, 4, 70, 96)
def fem(d, bp, rp):
    """5 mot 5: MV i varje ände, blå anfaller uppåt."""
    d.p('m1', 'MV', MVC, (50, 94)); d.p('m2', 'MV', MVC, (50, 6)); team(d, 'b', B, bp, [''] * len(bp)); team(d, 'r', R, rp, [''] * len(rp))
def femplan(): return [('box', *FEMBX), ('line', [(30, 50), (70, 50)])] + straff(38, 62, 4, 18) + straff(38, 62, 96, 82)
def ny_boll(d, t, pos):
    """Boll som syns först vid tiden t (ligger utanför bild innan)."""
    b = d.newball((200, 200)); d.balls[b] = [(0, (200, 200)), (t - 0.01, (200, 200)), (t, pos)]; return b
