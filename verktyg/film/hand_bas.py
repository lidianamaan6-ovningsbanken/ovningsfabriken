# Gemensam grund för handgjorda SvFF-filmer (render_hand*.py): samma hjälpfunktioner som render_svff8.
# Varje film följer SvFF:s bild och anvisningar för övningen. Regler: först d.mv, sedan d.carry;
# först mottagarens rörelse, sedan passningen; hide före show.
import importlib.util, sys, os
from film_hjalp import *
_here = os.path.dirname(os.path.abspath(__file__))
_s = importlib.util.spec_from_file_location('e9', os.path.join(_here, 'render_extern9.py'))
e9 = importlib.util.module_from_spec(_s); _a = sys.argv; sys.argv = ['x', 'NONE']; _s.loader.exec_module(e9); sys.argv = _a
_finish, rec, chain, wander, counter, arrivals = e9.finish, e9.rec, e9.chain, e9.wander, e9.counter, e9.arrivals
lab, hide, show, team, boxes, drive, shoot = e9.lab, e9.hide, e9.show, e9.team, e9.boxes, e9.drive, e9.shoot
factor, swap_color, stand, countdown, countup, win = e9.factor, e9.swap_color, e9.stand, e9.countdown, e9.countup, e9.win
C.clear()
WHITE = '#f3f5ef'; YEL = '#f2cf45'; ORA = '#ff9a4d'; T_COL = '#1b211e'; MVC = YEL


_g = _finish.__globals__; _orig_continue = _g['_continue']
def _continue_utan_gomda(pl, balls, end=16.8):
    # En boll som gömts för gott (sista läget utanför planen) ska inte spelas vidare automatiskt.
    _orig_continue(pl, [bb for bb in balls if bb[-1][1][0] < 150], end)
_g['_continue'] = _continue_utan_gomda


def finish(d, *a, **k):
    if not d.balls: d.balls.append([(0, (130, 0)), (14.0, (131, 0))])   # osynlig boll
    return _finish(d, *a, **k)


def color_at(pid_index, fn): C[-1]['players'][pid_index]['color'] = fn


def idx(d, pid): return d.order.index(pid)


def block(d, b, shooter_t, keeper, out):
    """Skottet tas emot av målvakten/blockeraren och studsar ut mot out."""
    t = d.pas(b, shooter_t, rec(d, keeper, shooter_t + 0.4), 0.4)
    return d.pas(b, t, out, 0.5)


def catch(d, b, t, pid, hold=0.5):
    """Målvakten fångar och håller bollen."""
    d.carry(b, pid, t, t + hold); return t + hold
