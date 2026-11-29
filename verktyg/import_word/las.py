import docx, glob, json, re, os, hashlib
from docx.oxml.ns import qn
ut=[]; 
for f in sorted(glob.glob('filer/**/*.docx', recursive=True)):
    d=docx.Document(f); rels=d.part.related_parts
    tema=''
    for t in d.tables:
        for r in t.rows:
            cells=[]; [cells.append(c) for c in r.cells if c not in cells]
            txt=[c.text.strip() for c in cells]
            if any(x.startswith('Tema:') for x in txt): tema=next(x for x in txt if x.startswith('Tema:')).split('\n')[0][5:].strip(); continue
            if not any('Vad:' in x for x in txt): continue
            imgs=[]
            for c in cells:
                for b in c._tc.iter(qn('a:blip')):
                    rid=b.get(qn('r:embed'))
                    if rid in rels: imgs.append(rels[rid])
            ut.append({'fil':os.path.basename(f),'tema':tema,'celler':txt,'bilder':[(p.partname, len(p.blob), hashlib.md5(p.blob).hexdigest()[:10]) for p in imgs]})
json.dump(ut,open('ovningar_raa.json','w'),ensure_ascii=False,indent=1)
print(len(ut),'rader')
vad=[re.search(r'Vad:\s*(.+)', ' '.join(r['celler'])).group(1)[:70] for r in ut]
print(len(set(vad)),'unika Vad')
import collections; print(collections.Counter(len(r['bilder']) for r in ut))
