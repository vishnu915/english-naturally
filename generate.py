import json,re
read=lambda f:open(f).read().splitlines()
words=[]
for i,line in enumerate(read('words')):
 w,m=line.split('|')
 words.append(dict(w=w,m=m,id=i,tone='Casual' if i+1 in [14,28,29,42,61,85,86] else 'Neutral',examples=[f"I can {w}.",f"Could you help me {w}?",f"I need to {w} today.",f"Let's see if I can {w}.",f"When should I {w}?"]))
days=[]
for i,(title,line) in enumerate(zip(read('titles'),read('lessons'))):
 rule,a,b,r,task=line.split('|')
 q=a+' '+b
 good,bad=re.search(r'\[(.*?)/(.*?)\]',q).groups()
 clean=lambda s:re.sub(r'\[(.*?)/.*?\]',r'\1',s)
 group=i//5*5
 ids=[i]+[group+(i+j)%5 for j in range(1,5)] if i<5 else [i,i-1,i-3,max(0,i-7) if i>=7 else i-4,i-14 if i>=14 else i-5 if i!=5 else 3]
 if len(set(ids))<5:ids=[i-j for j in range(5)]
 days.append(dict(n=i+1,title=title,rule=rule,a=clean(a),b=clean(b),quiz=re.sub(r'\[.*?\]','____',q),good=good,bad=bad,read=r,task=task,words=[dict(**words[k],example=words[k]['examples'][j]) for j,k in enumerate(ids)]))
json.dump(days,open('course.json','w'),ensure_ascii=False,indent=2)
pos="""av an
vvna
rnan
rnac
nnna
anan
vvvn
nnpn
nnna
vvna
nnna
vvpr
nnnr
vnnn
naaa
pvvn
vvvv
pnnn
nnrr
nvvn
rrvn
rnv a
nvnr
pvnn
vavn
nnrv
annn
aann
nnvn
nnnn
vnnv
nnan
nv vn
aana
nnvr
nvrv
vnan
nnnv
annn
vrrn
nnrv
nnna
nnnn
navn
nnvn
navn
vrnn
nnan
vv vv
nnnn
nnnn
nnnn
raav
vv nn
nnnv
vvvv
anvv
n nan
avvn
n an v
vn vn
naa n
nnnn
anna
vnnn
nvnn
nnnv
vnn a
nnna
vvnv
vrar
vnnn
nnvv
nnnn
n nan
rann
nnnn
vnnn
an nv
nnnn
anvn
vnaa
nnan
nnna
vnav
n avv
vnnn
nnna
vnnv""".replace(' ','').splitlines()
pos.insert(37,"vnan")
pos[1]="nvna";pos[0]="avan";pos[3]="rnap";pos[11]="vvpr";pos[32]="nvvn";pos[42]="nnna";pos[53]="rnav";pos[86]="navv";pos[81]="anvn";pos[89]="vnnv";assert len(pos)==90
for i,(d,line,codes) in enumerate(zip(days,read('context'),pos)):
 d['words']=d['words'][:1]
 d['words'][0]['pos']='Verb phrase'
 d['words'][0]['id']=i*5
 for j,(pair,code) in enumerate(zip(line.split('|'),codes)):
  w,m=pair.split('=')
  ex=next(x for x in re.split(r'(?<=[.!?]) +',' '.join([d['a'],d['b'],d['read']])) if re.search(r'\b'+w+r'\b',x,re.I))
  w=re.search(r'\b'+w+r'\b',ex,re.I).group()
  d['words'].append(dict(id=i*5+j+1,w=w,m=m,example=ex,tone='Neutral',pos=dict(a='Adjective',n='Noun',v='Verb',r='Adverb',p='Preposition',c='Conjunction')[code]))
json.dump(days,open('course.json','w'),ensure_ascii=False,indent=2)
for d,m in zip(days,read('models')): d['model']=m
json.dump(days,open('course.json','w'),ensure_ascii=False,indent=2)
