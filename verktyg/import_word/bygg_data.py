import json, re, zipfile, io, os
from PIL import Image
exec(open('kurering.py').read())
V=json.load(open('ovningar_unika.json'))
os.makedirs('bilder', exist_ok=True)
def ren(t):
    t=re.sub(r'(?is)\n\s*Sammanfatta\b.*$','',t or '')
    t=re.sub(r'(?im)^\s*Hur\s*[-–:]?.*$','',t)
    t=re.sub(r'[ \t]+',' ',t); t=re.sub(r'\n{2,}','\n',t).strip()
    return t
def punkter(h):
    out=[]
    for l in (h or '').split('\n'):
        l=l.strip().lstrip('-•–').strip()
        if not l or len(l)<4: continue
        if re.match(r'(?i)^(hur\b|sammanfatta|förberedelseträning|aktivering$|dynamisk rörlighet$|löpteknik$|fotarbete$)',l): continue
        if l.endswith(':') and len(l)<45: continue
        if re.match(r'(?i)^(SU|FSU|KTAGM|KTOGM|FORA|K|Å)\s*[–-]\s*(nycklar|coachingpunkter)',l): continue
        out.append(l.rstrip('.'))
    seen=[]; [seen.append(x) for x in out if x not in seen]
    return seen[:8]
def spelare(o, typ):
    t=o['org']+' '+o['anv']
    m=re.search(r'(\d+)\s*[-–]\s*(\d+)\s*(?:utespelare|spelare)',t)
    if m: return int(m.group(1)), int(m.group(2))
    m=re.search(r'(?:Ca\s*)?(\d+)\s*(?:utespelare|spelare)',t)
    if m: n=int(m.group(1)); return max(2,n-2), n+4
    return {SM:(8,14),MA:(14,20),PA:(6,12),RO:(6,12),DU:(6,16),LE:(6,20),FY:(6,20),TE:(4,20)}.get(typ,(8,16))
ut=[]
for nr,(i,(namn,fas,skede,cat,typ)) in enumerate(sorted(K_.items()),1):
    o=V[i]; id='sam%02d'%nr
    tid=int(re.search(r'\d+',o['tid']).group()) if re.search(r'\d+',o['tid']) else 20
    mi,ma=spelare(o,typ)
    big=re.search(r'9 mot 9|9v9|11 mot 11|halvplan|planhalva',o['org']+o['anv'])
    e={'id':id,'name':namn,'phase':fas,'stage':skede,'cat':cat,'type':typ,
       'ages':'6+' if typ==LE else '8+' if typ in (TE,FY) else ('12+' if big else '10+'),
       'level':'C' if typ in (LE,TE,FY,PA) else 'B','min':mi,'max':ma,'minutes':tid,
       'orig':ren(o['org']),
       'org':((('Syfte: '+o['varfor'].rstrip('.')+'.') if o['varfor'] else '')+(' ' if o['varfor'] else '')+ren(o['anv'])).strip(),
       'rules':('Progression: '+ren(o['prog'])) if ren(o['prog']) else '',
       'points':punkter(o['hur'])}
    if not e['orig'] and not e['org']: e['org']=ren(o['raa'])
    if o['bilder']:
        part=o['bilder'][0][0]; fil=None
        for f in o['filer']:
            z=zipfile.ZipFile('filer/'+f)
            if part.lstrip('/') in z.namelist(): fil=z.read(part.lstrip('/')); break
        if fil:
            im=Image.open(io.BytesIO(fil)).convert('RGB'); im.thumbnail((1200,1200))
            namn_b='sam-ovning-%02d.jpg'%nr; im.save('bilder/'+namn_b,quality=82,optimize=True,progressive=True)
            e['img']=namn_b
    ut.append(e)
json.dump(ut,open('sam_ovningar.json','w'),ensure_ascii=False,indent=1)
print(len(ut),'övningar,',sum(1 for e in ut if 'img' in e),'bilder,', round(sum(os.path.getsize('bilder/'+e['img']) for e in ut if 'img' in e)/1e6,1),'MB')
for e in ut[:3]: print(json.dumps(e,ensure_ascii=False)[:900]); print()
