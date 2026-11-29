import json, re, collections
U=json.load(open('ovningar_raa.json'))
def sec(txt, names, stop):
    # hämta text efter någon av rubrikerna fram till nästa rubrik
    pat=r'(?im)^\s*(?:'+'|'.join(names)+r')\b[^\n]{0,45}$'
    m=re.search(pat, txt)
    if not m: return ''
    rest=txt[m.end():]
    n=re.search(r'(?im)^\s*(?:'+'|'.join(stop)+r')\b[^\n]{0,45}$', rest)
    return (rest[:n.start()] if n else rest).strip()
HEAD=['Öva\s*[-–]\s*organisation','Organisation','Öva\s*[-–]\s*anvisningar','Anvisningar','Progression','Stegring','Sammanfatta','Variation','Varianter']
ut=[]
for r in U:
    c=r['celler']; a=c[0]; hur=c[1] if len(c)>1 else ''; extra=c[2] if len(c)>2 else ''
    g=lambda k: (re.search(k+r'\s*:?\s*(.+)', a) or [None,''])[1].strip()
    o={'fil':r['fil'],'tema':r['tema'],'tid':g('Tid'),'vad':g('Vad'),'varfor':g('Varför'),
       'org':sec(a,['Öva\s*[-–]\s*organisation','Organisation'],HEAD),
       'anv':sec(a,['Öva\s*[-–]\s*anvisningar','Anvisningar'],HEAD),
       'prog':sec(a,['Progression','Stegring'],HEAD),
       'hur':hur.strip(),'extra':extra.strip(),'bilder':r['bilder'],'raa':a}
    ut.append(o)
# dubbletter: samma vad + samma början av anvisningar/organisation
def nyckel(o): return re.sub(r'\W+','',(o['anv'] or o['org'] or o['raa'])[:140].lower())
grupper=collections.OrderedDict()
for o in ut: grupper.setdefault(nyckel(o),[]).append(o)
val=[]
for k,g in grupper.items():
    g.sort(key=lambda o:(len(o['bilder'])>0, len(o['raa'])+len(o['hur'])), reverse=True)
    best=dict(g[0]); best['kopior']=len(g); best['filer']=sorted(set(x['fil'] for x in g)); val.append(best)
json.dump(val,open('ovningar_unika.json','w'),ensure_ascii=False,indent=1)
print(len(ut),'rader →',len(val),'unika')
for i,o in enumerate(val): print(i, '|', o['tid'][:8], '|', o['vad'][:70], '|', o['tema'][:30], '| bild' if o['bilder'] else '| –', '| x%d'%o['kopior'])
