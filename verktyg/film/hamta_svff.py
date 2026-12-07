"""Hämtar övningsbeskrivningar från SvFF:s Övningsbank för svb-övningar som saknar film.
Sparar till data/svff-text.json: {id: {vad, varfor, hur, org, anv, bild}}.
Hoppar över Fys och koordination samt Skadeförebyggande uppvärmning.
Kör: python3 verktyg/film/hamta_svff.py
"""
import json, re, html, os, sys, time, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HERE, 'data', 'svff-text.json')
URL = 'https://ovningsbanken.svenskfotboll.se/fotboll/tranare/ovningsbanken/ovningar/ShowExercise/?exerciseId='
HOPPA = {'Fys och koordination', 'Skadeförebyggande uppvärmning'}


def film_ids():
    f = open(os.path.join(HERE, '..', '..', 'src', 'app', '00-filmdata.js'), encoding='utf-8').read()
    return set(json.loads('[' + re.search(r'OF_EXERCISE_FILM_IDS = new Set\(\[(.*?)\]\)', f).group(1) + ']'))


def text(s):
    s = re.sub(r'<script.*?</script>|<style.*?</style>', '', s, flags=re.S)
    s = re.sub(r'<br\s*/?>|</p>|</li>|</h\d>', '\n', s)
    s = html.unescape(re.sub(r'<[^>]+>', ' ', s))
    return re.sub(r'[ \t\xa0]+', ' ', s)


def tolka(sida):
    t = text(sida)
    i = t.find('Beskrivning av övningen')
    t = t[i:] if i >= 0 else t
    ut = {}
    rubriker = ['Vad?', 'Varför?', 'Hur?', 'Organisation', 'Anvisningar']
    nycklar = ['vad', 'varfor', 'hur', 'org', 'anv']
    pos = [(t.find(r), r, k) for r, k in zip(rubriker, nycklar)]
    pos = sorted(p for p in pos if p[0] >= 0)
    for j, (p, r, k) in enumerate(pos):
        slut = pos[j + 1][0] if j + 1 < len(pos) else len(t)
        ut[k] = re.sub(r'\s*\n\s*', '\n', t[p + len(r):slut]).strip()
    if 'anv' in ut:  # klipp sidfoten
        ut['anv'] = re.split(r'\n(Relaterade|Dela|Skriv ut|Kontakta|Svenska Fotbollförbundet)', ut['anv'])[0].strip()[:2500]
    m = re.search(r'<img[^>]+src="([^"]+(?:Exercise|exercise|ovning|Image)[^"]*)"', sida)
    if m: ut['bild'] = html.unescape(m.group(1))
    return ut


def main():
    bank = json.load(open(os.path.join(HERE, 'data', 'bank.json'), encoding='utf-8'))
    har = film_ids()
    gora = [b for b in bank if b['id'].startswith('svb') and b['id'] not in har and b['type'] not in HOPPA]
    ut = json.load(open(UT, encoding='utf-8')) if os.path.exists(UT) else {}
    print('att hämta', len([b for b in gora if b['id'] not in ut]), 'av', len(gora), flush=True)
    for n, b in enumerate(gora):
        if b['id'] in ut: continue
        nr = b['id'][3:]
        for f in range(3):
            try:
                req = urllib.request.Request(URL + nr, headers={'User-Agent': 'Mozilla/5.0 (ovningsfabriken filmverktyg)'})
                sida = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'replace')
                break
            except Exception as e:
                sida = ''; time.sleep(2 + 3 * f)
        d = tolka(sida) if sida else {}
        d['namn'] = b['name']; d['typ'] = b['type']
        ut[b['id']] = d
        if n % 20 == 0:
            json.dump(ut, open(UT, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
            print(n, b['id'], 'anv' in d, flush=True)
        time.sleep(0.6)
    json.dump(ut, open(UT, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    tom = [k for k, v in ut.items() if not v.get('anv') and not v.get('org')]
    print('klart', len(ut), 'utan text', len(tom), tom[:20])


if __name__ == '__main__':
    main()
