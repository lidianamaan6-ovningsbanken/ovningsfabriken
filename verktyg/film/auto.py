# Automatisk film för SvFF-övningar utan film: väljer mall efter övningstyp och skriver
# texterna ur övningens egna anvisningar (data/svff-text.json). Används av render_allaN.py:
#   from auto import gor; gor(['svb123', ...], over={'svb123': dict(mal='4')})
import json, os, re, sys, unicodedata
from mallar import spel, duell, stationer, avslut, lek, run

HERE = os.path.dirname(os.path.abspath(__file__))
BANK = {e['id']: e for e in json.load(open(os.path.join(HERE, 'data', 'bank.json')))}
SVFF = json.load(open(os.path.join(HERE, 'data', 'svff-text.json')))
TAL = {'en': 1, 'ett': 1, 'två': 2, 'tre': 3, 'fyra': 4, 'fem': 5, 'sex': 6, 'sju': 7, 'åtta': 8, 'nio': 9,
       'tio': 10, 'elva': 11, 'tolv': 12, 'tretton': 13, 'fjorton': 14, 'femton': 15, 'sexton': 16}
GENERISK = re.compile(r'^(ö\d+|fs|kopia av|futsal|målvakt [a-c]?|\d+[-–]\d+ år|u\d+\+?|lek|spelövning ?\d*|färdighetsövning ?\d*|'
                      r'passningsövning ?\d*|avslutsövning ?\d*|duell ?\d*|smålagsspel ?\d*|teknikövning ?\d*)$', re.I)


def slugify(s):
    s = s.lower().replace('å', 'a').replace('ä', 'a').replace('ö', 'o')
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s)).strip('-')[:70].strip('-')


SVANS = re.compile(r'(\s+(och|med|i|på|till|av|en|ett|som|att|eller|för|mot|de|den|det|från|vid|om|är|har|ska))+$', re.I)


def kort(s, n):
    s = re.sub(r'\s+', ' ', s).strip().rstrip('.:;,')
    if len(s) <= n: return s
    for sep in (', ', ' – ', ' - ', ' och ', ' som ', ' för att ', ' så ', ' när ', ' där ', ' medan '):
        i = s.rfind(sep, 0, n)
        if i > n * 0.5: return SVANS.sub('', s[:i].rstrip(' ,·'))
    i = s.rfind(' ', 0, n - 1)
    return SVANS.sub('', s[:i].rstrip(' ,·')).rstrip(' ,·') + '…'


def titel(e, sv):
    namn = re.sub(r'\s*\([^)]*\)', '', e['name'])
    parts = [p.strip() for p in re.split(r'\s+[-–]\s+|:\s+', namn) if p.strip()]
    egna = [p for p in parts if not GENERISK.match(p)]
    gen = [p for p in parts if GENERISK.match(p) and not re.match(r'^(ö\d+|\d+[-–]\d+ år|u\d+|fs|kopia)', p, re.I)]
    if not egna: egna, gen = [parts[-1]], parts[:-1]
    h = kort(egna[0], 28); h = h[0].upper() + h[1:]
    rest = egna[1:] + gen[-1:]
    sub = kort(' · '.join(rest), 30) if rest else (e.get('stage') or e.get('type') or '')
    sub = kort(sub, 30); sub = sub[:1].upper() + sub[1:]
    return [h, sub]


def tal(s):
    s = s.lower()
    m = re.search(r'(\d+|' + '|'.join(TAL) + r')\s+(?:utespelare|spelare)', s)
    if m: return int(m.group(1)) if m.group(1).isdigit() else TAL[m.group(1)]
    return None


def setup(e, sv):
    o = (e.get('orig') or '').strip()
    if not o or o.lower().startswith('se ') or len(o) < 8: o = (sv.get('org') or '').strip()
    o = re.sub(r'(?i)\b(du som tränare|tränare)[,;]?\s*', '', o)
    o = re.sub(r'(?i)[,;]?\s*(bollar|koner|västar|markeringar)(,? (och )?(bollar|koner|västar|markeringar))*\.?$', '', o)
    o = re.sub(r'\s*\([^)]*\)', '', o)
    o = re.sub(r'(?i)\bspel(plan|yta)n?\b', 'Yta', o)
    o = re.sub(r'(\d+)\s*[x×]\s*(\d+)\s*(meter|m)\b', r'\1 × \2 m', o)
    o = re.sub(r'\s*[;.]\s*', ' · ', o).strip(' ·,')
    o = re.sub(r',\s*·', ' ·', o)
    o = SVANS.sub('', o).rstrip(' ,·')
    return kort(o[0].upper() + o[1:] if o else (e.get('type') or ''), 70)


def meningar(txt):
    out = []
    for rad in (txt or '').split('\n'):
        rad = rad.strip(' -•*\t')
        if not rad or rad.lower().startswith(('frågeexempel', 'organisation', 'anvisning')): continue
        for m in re.split(r'(?<=[.!?])\s+(?=[A-ZÅÄÖ])', rad):
            m = m.strip()
            if len(m) > 6: out.append(m)
    return out


def texter(e, sv):
    anv = meningar(sv.get('anv'))
    hur = [m for m in meningar(sv.get('hur')) if not m.endswith('?')]
    fr = [m for m in meningar(sv.get('hur')) if m.endswith('?')]
    pts = [p for p in (e.get('points') or []) if 'SvFF' not in p]
    under = hur + pts + [m for m in anv[4:]]
    rader = []
    for k in range(4):
        if k < len(anv):
            h = anv[k]
        elif k - len(anv) < len(hur):
            h = hur[k - len(anv)]
        elif fr and k == 3:
            h = fr[0]
        else:
            h = (pts[k % len(pts)] if pts else (sv.get('vad') or e.get('stage') or 'Upprepa'))
        rader.append(h)
    out = []
    for k, h in enumerate(rader):
        h = re.sub(r'\s+', ' ', h).strip().rstrip('.')
        head = h if len(h) <= 48 else kort(h, 48)
        rest = h[len(head.rstrip('…')):].strip(' ,….') if len(h) > len(head.rstrip('…')) + 2 else ''
        head = head.rstrip('…')
        if rest:
            sub = kort(rest, 68)
        else:
            sub = kort(re.sub(r'\s+\d+$', '', under[k]) if k < len(under) else (sv.get('varfor') or ''), 68)
        if sub.lower() == head.lower(): sub = ''
        out.append((head, sub))
    return out


def label(e):
    s = (e.get('stage') or e.get('type') or 'ÖVNING').upper()
    return kort(s, 26)


def mot(txt):
    m = re.search(r'(\d+)\s*(?:\+\s*\d+\s*)?(?:mot|v)\s*(\d+)', txt)
    return (int(m.group(1)), int(m.group(2))) if m else None


def parametrar(e, sv):
    txt = ' '.join([e['name'], e.get('orig') or '', sv.get('org') or '', sv.get('anv') or '']).lower()
    typ = e.get('type') or sv.get('typ') or ''
    p = {}
    if re.search(r'\b(fyra|4) (små|kon)?mål\b|fyra små mål\b', txt): p['mal'] = '4'
    elif re.search(r'småmål\b|små mål\b|konmål\b|portar\b', txt): p['mal'] = '2små'
    elif re.search(r'\b(två|2) (stora )?mål\b', txt): p['mal'] = '2'
    elif re.search(r'kortlinje|över linjen|driva över|dribbla över|passera linjen|linjen', txt): p['mal'] = 'linje'
    elif re.search(r'\b(ett|1) mål\b|mot mål\b', txt): p['mal'] = '2'
    else: p['mal'] = None
    p['mv'] = bool(re.search(r'målvakt|mv\b', txt))
    j = re.search(r'(\d+|en|ett|två|tre|fyra) (?:jokrar|joker|neutrala|neutral)', txt)
    p['jokrar'] = (int(j.group(1)) if j.group(1).isdigit() else TAL[j.group(1)]) if j else (1 if 'joker' in txt or 'neutral' in txt else 0)
    p['joker_ut'] = bool(re.search(r'(utanför|på kanten|på sidan|kantspelare|väggspelare|vägg)', txt))
    p['mot'] = mot(txt)
    p['n'] = tal(txt)
    p['kull'] = bool(re.search(r'\bkull|jagare|jägare|\btagen\b', txt))
    p['passare'] = bool(re.search(r'passar (bollen )?(till|in)|spelar (in|bollen)', sv.get('anv') or ''))
    p['inlagg'] = 'inlägg' in txt
    p['forsv'] = bool(re.search(r'försvarare|back|mot 1', txt))
    bok = re.findall(r'\b(?:spelare|spelarna)?\s*\b([A-F])\b(?= (?:passar|spelar|tar|driver|vänder|löper|springer|slår|följer|har|går|startar|blir|byter))', sv.get('anv') or '')
    p['bokstaver'] = sorted(set(bok))
    p['typ'] = typ
    return p


def bygg(id_, **over):
    e = BANK[id_]; sv = SVFF.get(id_, {})
    p = parametrar(e, sv); p.update(over)
    t, s, lb, tx = titel(e, sv), setup(e, sv), label(e), texter(e, sv)
    t = over.pop('titel', t) if 'titel' in over else t
    tx = over.get('texter', tx); s = over.get('setup', s)
    slug = slugify(e['name']) + '-' + id_
    typ = p['typ']; seed = over.get('seed', int(re.sub(r'\D', '', id_)) % 97)
    org = (e.get('orig') or sv.get('org') or '').lower()
    mvovning = bool(re.match(r'^(\w+|\d+) målvakter', org)) and 'utespelare' not in org and 'Smålagsspel' not in typ
    if mvovning and not over.get('mall'): over['mall'] = 'avslut'
    mall = over.get('mall') or ('spel' if 'Smålagsspel' in typ else 'duell' if 'Duell' in typ else 'stationer' if 'Passning' in typ
                                else 'avslut' if 'Avslut' in typ else 'lek')
    if mall == 'spel':
        na, nb = p['mot'] or (None, None)
        if not na:
            n = p['n'] or 8; na = nb = max(2, min(7, n // 2))
        na, nb = max(1, min(8, na)), max(1, min(8, nb))
        mal = over.get('mal') or p['mal'] or ('0' if re.search(r'bollinnehav|behåll|passningar i rad|rondo', (sv.get('anv') or '') + e['name'], re.I) else '2små')
        return spel(id_, slug, t, s, lb, tx, na, nb, mal=mal, mv=over.get('mv', p['mv'] and mal == '2'),
                    jokrar=min(p['jokrar'], 4), joker_ut=p['joker_ut'], seed=seed)
    if mall == 'duell':
        n = (p['mot'] or (1, 1))[0]; n = max(1, min(3, n))
        mal = over.get('mal') or p['mal'] or '2små'
        return duell(id_, slug, t, s, lb, tx, n=n, mal=mal, mv=over.get('mv', p['mv'] and mal == '2'), seed=seed)
    if mall == 'avslut':
        kw = dict(n=3, start=(34, 56), forsvarare=over.get('forsvarare', p['forsv'] and not p['inlagg']), seed=seed)
        if p['inlagg']: kw['inlagg'] = (84, 40)
        elif p['passare']: kw.update(passare=(80, 40), vag=[(48, 26), (52, 20)])
        else: kw['vag'] = [(42, 34), (46, 22)]
        return avslut(id_, slug, t, s, lb, tx, **kw)
    if mall == 'stationer':
        k = len(p['bokstaver'])
        if over.get('punkter'):
            pk, ordn = over['punkter'], over['ordning']
        elif k >= 4:
            pk = {'A': (50, 84), 'B': (84, 50), 'C': (50, 16), 'D': (16, 50)}; ordn = ['A', 'B', 'C', 'D', 'A']
        elif k == 2:
            pk = {'A': (50, 80), 'B': (50, 24)}; ordn = ['A', 'B', 'A']
        else:
            pk = {'A': (30, 80), 'B': (70, 80), 'C': (50, 26)}; ordn = ['A', 'B', 'C', 'A']
        return stationer(id_, slug, t, s, lb, tx, pk, ordn, ko=2, folj=True, varv=1 if len(ordn) > 3 else 2, seed=seed)
    n = min(10, max(5, p['n'] or 8))
    kull = over.get('kullare', (2 if p['kull'] else 0))
    return lek(id_, slug, t, s, lb, tx, n=n, kullare=kull, egen_boll=over.get('egen_boll', not (p['kull'] and 'utan boll' in (sv.get('anv') or ''))), seed=seed)


def gor(ids, over=None):
    over = over or {}
    import copy, granska
    from mallar import C
    for i in ids:
        o = dict(over.get(i, {})); base_seed = o.get('seed', int(re.sub(r'\D', '', i)) % 97)
        for f in range(8):   # prova nya slumpfrön tills granskningen är ren
            o['seed'] = base_seed + 13 * f; bygg(i, **dict(o))
            c = copy.deepcopy(C[-1]); c['_render'] = 'film_hjalp'
            fel = granska.check(c)
            if not fel or f == 7:
                if fel: print('VARNING', i, fel, file=sys.stderr)
                break
            C.pop()


def visa(ids):
    """Skriv ut vad generatorn skulle göra – för granskning före rendering."""
    for i in ids:
        e = BANK[i]; sv = SVFF.get(i, {}); p = parametrar(e, sv)
        print(i, e['type'], '|', titel(e, sv), '|', setup(e, sv), '|', {k: v for k, v in p.items() if k in ('mal', 'mot', 'n', 'jokrar', 'kull', 'passare', 'inlagg', 'bokstaver')})
        for h, s in texter(e, sv): print('    ', h, '//', s)
