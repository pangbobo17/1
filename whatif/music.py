# Original procedural score: mallet lead, pizzicato bass, light kit, glock, pads. Deterministic.
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000
def mtof(m): return 440*2**((m-69)/12)
def env_ad(n,a,dec):
    t=np.arange(n)/SR; e=np.exp(-t*dec); k=int(a*SR)
    if k>0: e[:k]*=np.linspace(0,1,k)
    return e
def marimba(m,dur=.9,amp=.25):
    n=int(dur*SR); t=np.arange(n)/SR; f=mtof(m)
    x=np.sin(2*np.pi*f*t)*np.exp(-t*5)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*14)+.12*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*30)
    return x*env_ad(n,.003,0)*amp
def glock(m,dur=1.4,amp=.12):
    n=int(dur*SR); t=np.arange(n)/SR; f=mtof(m)
    x=np.sin(2*np.pi*f*t)*np.exp(-t*3)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*7)+.2*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*12)
    return x*env_ad(n,.002,0)*amp
def pizz(m,dur=.5,amp=.4):
    n=int(dur*SR); t=np.arange(n)/SR; f=mtof(m)
    x=np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2*f*t)*np.exp(-t*9)+.2*np.sin(2*np.pi*3*f*t)*np.exp(-t*15)
    return np.tanh(1.4*x)*env_ad(n,.004,7)*amp
def pad(ms,dur,amp=.06):
    n=int(dur*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for m in ms:
        for dt in (-.07,.07): x+=np.sign(np.sin(2*np.pi*mtof(m)*(1+dt/100)*t))*.5+np.sin(2*np.pi*mtof(m)*t)
    x=sosfilt(butter(2,1400,'low',fs=SR,output='sos'),x)
    e=np.minimum(1,np.minimum(t/.4,(dur-t)/.6)).clip(0,1)
    return x*e*amp/len(ms)
_rng=np.random.RandomState(7)
_hp=butter(2,7000,'high',fs=SR,output='sos'); _bp=butter(2,[1500,5000],'band',fs=SR,output='sos')
def kick(amp=.55):
    n=int(.35*SR); t=np.arange(n)/SR; f=45+90*np.exp(-t*28)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)*amp
def snare(amp=.22):
    n=int(.22*SR); t=np.arange(n)/SR
    return (sosfilt(_bp,_rng.uniform(-1,1,n))*1.6*np.exp(-t*20)+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.5)*amp
def hat(amp=.06,open_=False):
    n=int((.25 if open_ else .05)*SR); t=np.arange(n)/SR
    return sosfilt(_hp,_rng.uniform(-1,1,n))*np.exp(-t*(12 if open_ else 70))*amp
def place(buf,x,at):
    a=int(at*SR)
    if a>=len(buf) or a+len(x)<=0: return
    if a<0: x=x[-a:]; a=0
    m=min(len(x),len(buf)-a); buf[a:a+m]+=x[:m]
def reverb(x,rt=1.2,mix=.18):
    n=int(rt*SR); ir=np.random.RandomState(1).randn(n)*np.exp(-np.arange(n)/SR*6.9/rt)
    ir=sosfilt(butter(1,5000,'low',fs=SR,output='sos'),ir); ir/=np.sqrt(np.sum(ir**2))
    return x*(1-mix)+fftconvolve(x,ir)[:len(x)]*mix
# --- cue: "mischief" (F major, 116 bpm) ---
PROG=[(53,[65,69,72]),(50,[62,65,69]),(46,[58,62,65]),(48,[60,64,67])]  # F Dm Bb C
MEL=[[72,None,69,72,74,None,72,69],[74,None,72,69,65,None,67,69],[70,None,69,67,65,67,69,None],[67,None,64,65,67,69,70,72]]
def mischief(dur,bpm=116,sections=None):
    """sections: list of (t0,t1,level) where level in 'intro','groove','busy','break','stop'"""
    b=60/bpm; bar=4*b; N=int((dur+3)*SR)
    mel=np.zeros(N); bass=np.zeros(N); kit=np.zeros(N); padb=np.zeros(N); gl=np.zeros(N)
    def lvl(t):
        for a,c,l in sections or []:
            if a<=t<c: return l
        return 'groove'
    nb=int(dur/bar)+2
    for i in range(nb):
        t0=i*bar; root,ch=PROG[i%4]; L=lvl(t0+.01)
        if L=='stop': continue
        place(padb,pad(ch,bar+.3),t0)
        for k in range(8):
            tt=t0+k*b/2; Lk=lvl(tt)
            if Lk=='stop': continue
            nt=MEL[i%4][k]
            if nt and Lk in('groove','busy'): place(mel,marimba(nt+(12 if (i//4)%2 and Lk=='busy' else 0)),tt)
            if Lk in('intro','break','soft') and k%2==0: place(mel,marimba(ch[k//2%3],.7,.16),tt)
            if k%2==0 and Lk!='break': place(bass,pizz(root-12 if k%4==0 else root-5),tt)
            if Lk in('groove','busy'):
                if k in(0,5): place(kit,kick(),tt)
                if k in(2,6): place(kit,snare(),tt)
                place(kit,hat(.07 if k%2 else .05),tt)
                if Lk=='busy': place(kit,hat(.05),tt+b/4)
            if Lk=='intro' and k%2==1: place(kit,hat(.04),tt)
        if L!='break' and i%2==1: place(gl,glock(ch[2]+12),t0+3.5*b)
    x=reverb(mel*1.0+gl,1.4,.22)+bass*.9+kit+reverb(padb,1.8,.3)
    return x[:int(dur*SR)]
def stinger(amp=.4):
    n=int(1.6*SR); x=np.zeros(n)
    for m in (53,65,69,72,77): place(x,marimba(m,1.5,.3),0)
    place(x,glock(84,1.5,.25),0); place(x,kick(.6),0)
    return reverb(x,1.6,.3)*amp
# --- extra cues ---
def _cue(dur,bpm,prog,mel,sections,inst='marimba',swing=0,octave=0,drums=True,bassmul=.9):
    b=60/bpm; bar=4*b; N=int((dur+3)*SR)
    lead=np.zeros(N); bass=np.zeros(N); kit=np.zeros(N); padb=np.zeros(N); gl=np.zeros(N)
    def lvl(t):
        for a,c,l in sections or []:
            if a<=t<c: return l
        return 'stop'
    for i in range(int(dur/bar)+2):
        t0=i*bar; root,ch=prog[i%len(prog)]; L=lvl(t0+.01)
        if L!='stop': place(padb,pad(ch,bar+.3,.07),t0)
        for k in range(8):
            tt=t0+k*b/2+(swing*b/2 if k%2 else 0); Lk=lvl(tt)
            if Lk=='stop': continue
            nt=mel[i%len(mel)][k]
            if nt and Lk in('groove','busy'): place(lead,(marimba if inst=='marimba' else glock)(nt+octave,.9,.22 if inst=='marimba' else .1),tt)
            if Lk in('intro','break','soft') and k%2==0: place(lead,glock(ch[k//2%3]+12,1.2,.07),tt)
            if k%4==0 and Lk!='break': place(bass,pizz(root-12,.7,.35),tt)
            if drums and Lk in('groove','busy'):
                if k in(0,4): place(kit,kick(.45),tt)
                if k in(2,6): place(kit,snare(.16),tt)
                place(kit,hat(.045),tt)
                if Lk=='busy': place(kit,hat(.04),tt+b/4)
    x=reverb(lead+gl,1.6,.28)+bass*bassmul+kit+reverb(padb,2.2,.35)
    return x[:int(dur*SR)]
def tender(dur,sections):
    prog=[(48,[64,67,72]),(43,[62,67,71]),(45,[64,69,72]),(41,[65,69,72])]
    mel=[[76,None,None,74,72,None,None,None],[74,None,None,72,71,None,67,None],[72,None,None,71,69,None,None,None],[69,None,72,None,74,None,None,None]]
    return _cue(dur,84,prog,mel,sections,'glock',drums=False,octave=0)
def tense(dur,sections):
    prog=[(45,[57,60,64]),(45,[57,60,64]),(41,[57,60,65]),(40,[56,59,64])]
    mel=[[69,69,None,69,72,None,69,None],[68,None,69,None,71,None,72,None],[69,69,None,69,72,None,74,None],[71,None,68,None,64,None,None,None]]
    return _cue(dur,132,prog,mel,sections,'marimba',octave=-12)
def party(dur,sections):
    prog=[(55,[67,71,74]),(52,[64,67,71]),(48,[64,67,72]),(50,[66,69,74])]
    mel=[[79,None,76,79,81,None,79,76],[81,None,79,76,74,None,76,79],[76,None,74,72,71,72,74,None],[74,None,72,74,76,78,79,81]]
    return _cue(dur,124,prog,mel,sections,'marimba')
def mischief_s(dur,sections):  # wraps original cue with section list semantics (default stop outside)
    return mischief(dur,sections=sections+[(0,0,'x')]) if sections else np.zeros(int(dur*SR))
CUES={'mischief':mischief_s,'tender':tender,'tense':tense,'party':party}
