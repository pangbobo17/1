# python3 tools/mixch.py chNN  -> mix.wav, captions.en.srt, captions.zh.srt, bi.ass
import sys,json,numpy as np,soundfile as sf,os
sys.path.insert(0,'.'); from music import *; import sfx
d=sys.argv[1]; n=d[2:]
C=json.load(open(f'{d}/cues.json')); T=C['dur']; N=int(T*SR)
lines=json.load(open('lines_all.json'))[d]; idx={k:i for i,(k,w,t) in enumerate(lines)}; txt={k:t for k,w,t in lines}
vo=np.zeros(N)
for v in C['vo']:
    x,_=sf.read(f'vo{n}/{idx[v["k"]]:02d}.wav'); place(vo,x*(v.get('gain',1)),v['t'])
pk=np.max(np.abs(vo)); vo*=0.89/pk if pk>0 else 1
LVL={'intro':.6,'soft':.55,'groove':.85,'busy':1.,'break':.4,'stop':0.}
def track(spec,T,segs):
    loop=spec.endswith('~'); spec=spec.rstrip('~')   # 'track:name~' = loop the track (1 s crossfade) when the chapter outlasts it
    name,_,off=spec.partition('@'); off=float(off or 0)
    x,sr0=sf.read(f'music/{name}.wav'); x=x.mean(1) if x.ndim>1 else x
    assert sr0==SR, 'resample music to 48k'
    if loop:
        cf=SR; y=x.copy()
        while len(y)<N+int(off*SR):
            r=np.linspace(0,1,cf); y=np.concatenate([y[:-cf],y[-cf:]*(1-r)+x[:cf]*r,x[cf:]])
        x=y
    g=np.zeros(N)
    for a,b,l in segs: g[int(a*SR):int(min(b,T)*SR)]=LVL.get(l,.8)
    k=int(.6*SR); g=np.convolve(g,np.ones(k)/k,'same')
    t0=min(a for a,b,l in segs if l!='stop'); out=np.zeros(N); place(out,x[int(off*SR):],t0)
    return out*g
# music sections: list [t, level, cue] -> per-cue sections
mus=np.zeros(N); M=C['music']
if M:
    segs=[(M[i][0],M[i+1][0] if i+1<len(M) else T+5,M[i][1],M[i][2]) for i in range(len(M))]
    for cue in set(s[3] for s in segs):
        sec=[(a,b,l) for a,b,l,c in segs if c==cue and l!='stop']
        if not sec: continue
        if cue.startswith('track:'):   # real library track: MUS(level,'track:name[@offset_s]') plays music/name.wav continuously from the cue's first start
            tr=track(cue[6:],T,[(a,b,l if c==cue else 'stop') for a,b,l,c in segs]); mus[:len(tr)]+=tr[:N]; continue
        tr=CUES[cue](T,sec) if cue!='mischief' else mischief(T,sections=[(a,b,l) for a,b,l,c in segs if c==cue]+[(a,b,'stop') for a,b,l,c in segs if c!=cue])
        mus[:len(tr)]+=tr[:N]
    for name,t,*o in C['sfx']:
        if name=='stinger': place(mus,stinger(),t)
    if np.max(np.abs(mus))>0: mus=mus/np.max(np.abs(mus))*0.30
env=np.convolve(np.abs(vo),np.ones(2400)/2400,'same'); g=1-0.62*np.clip(env*14,0,1)
g=np.convolve(g,np.ones(9600)/9600,'same')
t=np.arange(N)/SR; fade=np.clip(np.minimum(t/0.25,(T-t)/0.5),0,1) if C.get('fadeMusic',True) else 1
mus=mus*g*fade
fx=np.zeros(N); missing=set()
for name,tt,*o in C['sfx']:
    if name=='stinger': continue
    f=getattr(sfx,name,None)
    if f is None: missing.add(name); continue
    opt=o[0] if o else {}
    x=f(**{k:v for k,v in opt.items() if k!='gain'}) if opt else f()
    place(fx,x*opt.get('gain',1),tt)
if missing: print('MISSING SFX',missing)
mix=vo+mus+fx*.75
mix=np.tanh(mix*1.05)*.95
sf.write(f'{d}/mix.wav',np.stack([mix,mix],1),SR)
def srt(x): h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h:02}:{m:02}:{int(s):02},{int((s%1)*1000):03d}"
def ass(x): h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h}:{m:02}:{int(s):02}.{int((s%1)*100):02d}"
zh=json.load(open(f'{d}/zh.json')) if os.path.exists(f'{d}/zh.json') else {}
# optional long-line splits: chNN/en_split.json {key:"part1|part2"} with zh.json value "zh1|zh2" (same count)
esp=json.load(open(f'{d}/en_split.json')) if os.path.exists(f'{d}/en_split.json') else {}
V=sorted(C['vo'],key=lambda v:v['t']); cues=[]
for i,v in enumerate(V):
    a=v['t']; b=max(a+v['d']+.3,a+.9)
    if i+1<len(V): b=min(b,V[i+1]['t']-.05)
    k=v['k']
    if k in esp:
        ep=esp[k].split('|'); zp=zh.get(k,'').split('|') if zh.get(k) else ['']*len(ep)
        assert len(ep)==len(zp), k
        tot=sum(len(p) for p in ep); acc=0
        for j,(e1,z1) in enumerate(zip(ep,zp)):
            a1=v['t']+v['d']*acc/tot; acc+=len(e1)
            b1=v['t']+v['d']*acc/tot-.05 if j+1<len(ep) else b
            cues.append((a1,b1,(e1.strip(),z1.strip())))
    else: cues.append((a,b,(txt[k],zh.get(k,''))))
for fn,ix in (('captions.en.srt',0),('captions.zh.srt',1)):
    with open(f'{d}/{fn}','w') as f:
        for i,(a,b,k) in enumerate(cues): f.write(f"{i+1}\n{srt(a)} --> {srt(b)}\n{k[ix]}\n\n")
hdr=open('tools/ass_header.txt').read()
with open(f'{d}/bi.ass','w') as f:
    f.write(hdr)
    for a,b,k in cues:
        e=k[0].replace('\n',' '); z=k[1]
        f.write(f"Dialogue: 0,{ass(a)},{ass(b)},Bi,,0,0,0,,{e}"+(f"\\N{{\\fnWenQuanYi Zen Hei\\fs46}}{z}" if z else '')+"\n")
nz=[v['k'] for v in V if v['k'] not in zh]
print(d,'mix ok',round(T,2),'missing zh:',nz if nz else 'none')
