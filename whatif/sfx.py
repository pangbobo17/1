import numpy as np
from music import SR,place,butter,sosfilt
def boink(amp=.55):
    n=int(.38*SR); t=np.arange(n)/SR; f=650*np.exp(-t*6)+140+30*np.sin(2*np.pi*18*t)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7)*amp
def rboink(amp=.55): return boink(amp)[::-1]*np.linspace(.3,1,int(.38*SR))
def pop(f=900,amp=.35):
    n=int(.09*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*(f+3000*t)*t)*np.exp(-t*45)*amp
def whoosh(dur=.45,amp=.5,seed=3):
    n=int(dur*SR); x=np.random.RandomState(seed).uniform(-1,1,n)
    x=sosfilt(butter(2,[300,3000],'band',fs=SR,output='sos'),x)*2
    return x*np.sin(np.pi*np.arange(n)/n)**2*amp
def tick(amp=.25):
    n=int(.03*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*2400*t)*np.exp(-t*200)*amp
def cardpop(amp=.4):
    n=int(.25*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*(500+900*t)*t)*np.exp(-t*14))*amp
R_=np.random.RandomState
def _t(d): n=int(d*SR); return n,np.arange(n)/SR
def _bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def _lp(x,f): return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def ding(amp=.35,f=1320):
    n,t=_t(1.0); return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*4))*np.exp(-t*4)*amp
def ding2(amp=.3): x=ding(amp,1046); y=ding(amp,1568); o=np.zeros(len(x)+int(.12*SR)); o[:len(x)]+=x; o[int(.12*SR):]+=y; return o
def ring(amp=.25):
    o=np.zeros(int(1.2*SR))
    for k in range(6):
        n,t=_t(.09); place(o,np.sign(np.sin(2*np.pi*(1300 if k%2 else 1040)*t))*np.exp(-t*8)*amp*.5,k*.1)
    return _lp(o,4000)
def buzz(amp=.25): n,t=_t(.7); return np.sign(np.sin(2*np.pi*150*t))*(np.sin(2*np.pi*12*t)>0)*amp*.4*_lp(np.ones(n),1)
def tap(amp=.2,seed=0): n,t=_t(.04); return _bp(R_(seed).uniform(-1,1,n),1500,6000)*np.exp(-t*120)*amp*2
def taps(n=6,amp=.2):
    o=np.zeros(int(n*.09*SR+.1*SR))
    for k in range(n): place(o,tap(amp,k),k*.09+R_(k).uniform(0,.02))
    return o
def thud(amp=.5): n,t=_t(.3); return np.sin(2*np.pi*(60+80*np.exp(-t*30))*t)*np.exp(-t*12)*amp
def stamp(amp=.5): return thud(amp)+np.pad(tap(.4),(0,int(.3*SR)-int(.04*SR)))
def clink(amp=.3): n,t=_t(.5); return (np.sin(2*np.pi*2400*t)+.6*np.sin(2*np.pi*3710*t))*np.exp(-t*12)*amp
def chime(amp=.3):
    o=np.zeros(int(1.6*SR))
    for i,f in enumerate([784,988,1175,1568]): place(o,ding(amp*.7,f),i*.09)
    return o
def coin(amp=.3): o=np.zeros(int(.6*SR)); place(o,ding(amp,1976)[:int(.08*SR)],0); place(o,ding(amp,2637),.08); return o
def shutter(amp=.35): return np.concatenate([tap(amp,3),np.zeros(int(.05*SR)),tap(amp,4)])
def noiseburst(d,a,b,amp,seed=1,att=.02):
    n,t=_t(d); x=_bp(R_(seed).uniform(-1,1,n),a,b)
    e=np.minimum(1,t/att)*np.minimum(1,(d-t)/max(.05,d*.3)); return x*e*amp
def snore(amp=.12): n,t=_t(1.6); return noiseburst(1.6,150,900,amp,5,.5)*(.5+.5*np.sin(np.pi*t/1.6))
def alarm(amp=.22):
    o=np.zeros(int(1.4*SR))
    for k in range(4): n,t=_t(.18); place(o,np.sign(np.sin(2*np.pi*2000*t))*amp*.35*np.exp(-t*3),k*.32)
    return o
def scrape(amp=.25): return noiseburst(.6,300,2500,amp,8,.1)
def growl(amp=.3): n,t=_t(.9); return _lp(R_(2).uniform(-1,1,n)*(1+np.sin(2*np.pi*28*t)),500)*np.minimum(1,t/.1)*np.exp(-t*1.5)*amp*2
def scurry(amp=.2):
    o=np.zeros(int(1.2*SR))
    for k in range(14): place(o,tap(amp,k+20),k*.08)
    return o
def chatter(amp=.18):
    o=np.zeros(int(1.0*SR))
    for k in range(12): place(o,tap(amp,k+40),k*.07)
    return o
def squeak(amp=.2): n,t=_t(.35); return np.sin(2*np.pi*np.cumsum(900+500*np.sin(2*np.pi*3*t))/SR)*np.sin(np.pi*t/.35)*amp
def cheer(amp=.35,d=2.2):
    x=noiseburst(d,400,3500,amp,11,.15); n,t=_t(d)
    for k in range(8): x+=np.sin(2*np.pi*(600+R_(k).uniform(0,500))*t+np.sin(2*np.pi*5*t)*3)*.03*amp*np.minimum(1,(d-t)/.5)
    return x
def surprise(amp=.45): return cheer(amp,1.4)
def vacuum(amp=.25,d=3.0):
    n,t=_t(d); x=_bp(R_(6).uniform(-1,1,n),200,1800)+.3*np.sin(2*np.pi*(110+40*np.minimum(1,t/.8))*t)
    return x*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.6)*amp
def drip(amp=.35): n,t=_t(.25); return np.sin(2*np.pi*np.cumsum(500+1400*np.exp(-t*25))/SR)*np.exp(-t*18)*amp
def splash(amp=.3): return noiseburst(.5,500,4000,amp,9,.01)
def squelch(amp=.25): n,t=_t(.4); return _lp(R_(7).uniform(-1,1,n),900)*np.exp(-t*6)*amp*2
def drumfill(amp=.35):
    from music import snare,kick
    o=np.zeros(int(1.1*SR))
    for k in range(6): place(o,snare(amp*.8),k*.11)
    place(o,kick(amp),.66); place(o,noiseburst(.5,3000,9000,amp*.6,3),.66); return o
def cymbal(amp=.25): n,t=_t(1.8); return _bp(R_(4).uniform(-1,1,n),3000,10000)*np.exp(-t*2.2)*amp
def trombone(amp=.25):
    o=np.zeros(int(2.2*SR))
    for i,f in enumerate([233,220,208,196]):
        d=.45 if i<3 else 1.0; n,t=_t(d); f0=f*(1+(.03*np.sin(2*np.pi*5*t) if i==3 else 0))
        x=sum(np.sin(2*np.pi*np.cumsum(f0*h*np.ones(n))/SR)/h for h in range(1,6))*np.minimum(1,t/.04)*np.minimum(1,(d-t)/.08)
        place(o,_lp(x,1800)*amp*.5,i*.45)
    return o
def doorbell(amp=.3): o=np.zeros(int(1.4*SR)); place(o,ding(amp,659),0); place(o,ding(amp,523),.35); return o
def lightswitch(amp=.4): return np.concatenate([tap(amp,9),tap(amp*.6,10)])
def feedback(amp=.12): n,t=_t(.6); return np.sin(2*np.pi*2900*t)*np.sin(np.pi*t/.6)*amp
def whistlefall(amp=.25): n,t=_t(1.0); return np.sin(2*np.pi*np.cumsum(1800-1100*t)/SR)*np.minimum(1,t/.05)*amp
def pat(amp=.3): return thud(amp*.6)[:int(.15*SR)]
def drone(amp=.15,d=4.0): n,t=_t(d); return (np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.4*t))*np.minimum(1,t/1)*np.minimum(1,(d-t)/1)*amp
def blips(n=5,amp=.25):
    o=np.zeros(int((n*.12+.3)*SR))
    for k in range(n): place(o,ding(amp,1400-k*110)[:int(.1*SR)],k*.12)
    return o
def notif(n=10,amp=.2):
    o=np.zeros(int((n*.09+.4)*SR))
    for k in range(n): place(o,ding(amp,[1320,1568,1760][k%3])[:int(.12*SR)],k*.09)
    return o
def whisper(amp=.15): n,t=_t(1.6); return noiseburst(1.6,2000,7000,amp,12,.2)*(.6+.4*np.sin(2*np.pi*7*t))
def wind(amp=.2): return noiseburst(2.0,200,1200,amp,13,.4)
def chewing(amp=.15):
    o=np.zeros(int(1.4*SR))
    for k in range(5): place(o,noiseburst(.12,200,1500,amp,k+60),k*.25)
    return o
def needles(amp=.18):
    o=np.zeros(int(1.6*SR))
    for k in range(10): place(o,clink(amp*.5)[:int(.05*SR)],k*.15)
    return o
def clockticks(n=6,amp=.2):
    o=np.zeros(int((n*.5+.1)*SR))
    for k in range(n): place(o,tick(amp),k*.5)
    return o
def spotlight(amp=.45): return thud(amp)+np.pad(clink(.15),(0,int(.3*SR)-int(.5*SR))) if False else thud(amp)
def underwater(amp=.12): return _lp(noiseburst(2.0,100,800,amp*2,14,.3),600)
def typing(amp=.2): return taps(8,amp)
def bubblepop(amp=.3): return pop(1200,amp)
def confetti(amp=.3):
    o=cheer(amp*.6,1.5); place(o,pop(700,amp),0); place(o,pop(1100,amp),.05); return o
# ---- EP5: tiny bacteria voices (no words, just chirps) ----
def _chirp(f0,f1,d,amp):
    n,t=_t(d); f=np.linspace(f0,f1,n); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)**1.5*amp
def chirps(amp=.18,d=1.6,n=18,lo=1300,hi=2600,seed=0,beat=0):
    """a crowd of tiny chirpy voices; beat>0 makes them chant in a rhythm (beats per second)"""
    o=np.zeros(int((d+.3)*SR)); r=R_(seed+70)
    for k in range(n):
        st=(k%max(1,int(beat*d)))/beat if beat else r.uniform(0,d)
        st+=r.uniform(-.03,.03) if beat else 0
        f=r.uniform(lo,hi); place(o,_chirp(f,f*r.uniform(1.05,1.35),r.uniform(.08,.16),amp*r.uniform(.5,1)),max(0,st))
    return o
def tinygroan(amp=.2,seed=1):
    o=np.zeros(int(1.2*SR)); r=R_(seed+80)
    for k in range(10): f=r.uniform(1200,2000); place(o,_chirp(f,f*.55,r.uniform(.5,.8),amp*r.uniform(.5,1)),r.uniform(0,.15))
    return o
def tinycheer(amp=.22,seed=2):
    o=np.zeros(int(1.4*SR)); r=R_(seed+90)
    for k in range(16): f=r.uniform(1300,2400); place(o,_chirp(f*.8,f*1.5,r.uniform(.12,.25),amp*r.uniform(.5,1)),r.uniform(0,.5))
    return o
def glasstap(amp=.3): return np.concatenate([ding(f=2400,amp=amp*.5)[:int(.18*SR)]])
# ---- EP6: the sound a lie makes (only you hear it) + the quiet of the truth. Each <= .6 s ----
def _env(t,d,att=.006,dec=6): return np.minimum(1,t/att)*np.exp(-t*dec)*np.minimum(1,(d-t)/.05)
def lie_small(amp=.32):
    """short, slightly out-of-tune 'tink': two bells a quarter-tone apart (beating) + a glassy overtone"""
    d=.45; n,t=_t(d); f=1480
    x=np.sin(2*np.pi*f*t)+np.sin(2*np.pi*f*1.029*t)*.9+np.sin(2*np.pi*f*2.71*t)*.35*np.exp(-t*14)
    return x*_env(t,d,.004,7)*amp*.55
def lie_big(amp=.38):
    """harsh: a detuned cluster of buzzy tones + a crack of noise; fast attack, ~.55 s"""
    d=.55; n,t=_t(d); x=np.zeros(n)
    for f in (620,655,1240,1313,1868): x+=np.sign(np.sin(2*np.pi*f*t+np.sin(2*np.pi*31*t)*.6))*.22
    x=_lp(x,5200)+_bp(R_(21).uniform(-1,1,n),1800,7000)*np.exp(-t*30)*1.2
    return np.tanh(x*1.4)*_env(t,d,.003,4.2)*amp*.6
def lie_kind(amp=.3):
    """warm major chord with one note a little flat: sweet but wrong"""
    d=.6; n,t=_t(d); x=np.zeros(n)
    for f,det in ((392,1),(494,.976),(587,1),(784,1.012)): x+=sum(np.sin(2*np.pi*f*det*h*t)/h**1.6 for h in (1,2,3))
    return x*_env(t,d,.02,4.5)*amp*.32
def lie_cruel(amp=.3):
    """sharp metallic: inharmonic partials, ring-modulated"""
    d=.5; n,t=_t(d); x=sum(np.sin(2*np.pi*f*t)*a for f,a in ((1733,1),(2961,.7),(4410,.45),(5980,.3)))
    x=x*(.6+.4*np.sin(2*np.pi*97*t))+_bp(R_(23).uniform(-1,1,n),4000,9000)*np.exp(-t*50)*.8
    return x*_env(t,d,.002,7)*amp*.4
def quiet_in(amp=.2):
    """the truth: the room hum drops out, one soft clean sine bell"""
    d=.8; n,t=_t(d); air=_lp(R_(24).uniform(-1,1,n),900)*np.exp(-t*7)*.5
    bell=(np.sin(2*np.pi*988*t)+.35*np.sin(2*np.pi*1976*t))*np.minimum(1,t/.03)*np.exp(-t*3.5)
    return (air+bell)*amp*.5
def roomtone(amp=.05,d=10.0):
    """the faint hum under everything (it drops out when someone tells the truth)"""
    n,t=_t(d); x=_lp(R_(25).uniform(-1,1,n),300)*.6+.25*np.sin(2*np.pi*60*t)+.12*np.sin(2*np.pi*120*t)
    return x*np.minimum(1,np.minimum(t/.4,(d-t)/.4))*amp
def crowd03(amp=.6):
    """EP6 ch03: six party lies said at once (pre-mixed TTS, music/crowd03.wav)"""
    import soundfile as _sf; x,_=_sf.read('music/crowd03.wav'); return x*amp
def bb(name='01_newborn_cry_a',amp=.8,dur=0):
    """EP7 baby sounds: babysfx/<name>.wav (made from episodes/understand-babies/sfx/<name>.mp3, see its README)"""
    import soundfile as _sf,os as _os,subprocess as _sp
    p=f'babysfx/{name}.wav'
    if not _os.path.exists(p):
        _os.makedirs('babysfx',exist_ok=True)
        _sp.run(['ffmpeg','-loglevel','error','-y','-i',f'episodes/understand-babies/sfx/{name}.mp3','-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-18:TP=-1.5','-ar',str(SR),'-ac','1',p],check=True)
    x,_=_sf.read(p); x=x.mean(1) if x.ndim>1 else x
    if dur and len(x)>int(dur*SR): x=x[:int(dur*SR)]*np.minimum(1,(int(dur*SR)-np.arange(int(dur*SR)))/(.15*SR))
    return x*amp
# ---- EP8 (blush money) ----
def kaching(amp=.32):
    """cash register: a short mechanical 'ka' (drawer) then a bright 'ching' bell"""
    o=np.zeros(int(1.0*SR))
    n,t=_t(.06); ka=_bp(R_(31).uniform(-1,1,n),700,3500)*np.exp(-t*60)*1.4
    n2,t2=_t(.05); ka2=_bp(R_(32).uniform(-1,1,n2),1200,5000)*np.exp(-t2*80)
    place(o,ka*amp,0); place(o,ka2*amp*.8,.05)
    d=.9; n,t=_t(d); bell=sum(np.sin(2*np.pi*f*t)*a for f,a in ((2093,1),(3136,.55),(4186,.3),(5274,.18)))
    bell=bell*(1+.15*np.sin(2*np.pi*7*t))*np.minimum(1,t/.004)*np.exp(-t*4.2)
    place(o,bell*amp*.45,.11); return o
def applause(amp=.22,d=2.2,seed=40):
    """office applause: many soft claps, swelling then fading"""
    o=np.zeros(int((d+.2)*SR)); r=R_(seed)
    for k in range(int(d*26)):
        tt=r.uniform(0,d); e=min(1,tt/.25)*min(1,(d-tt)/.6)
        place(o,tap(amp*e*r.uniform(.5,1),seed+k)*1.3,tt)
    return _lp(o,6000)
def blushwarm(amp=.12):
    """the blush: a soft warm swell (rising shimmer), under the ka-ching"""
    d=.7; n,t=_t(d); f=600+500*t/d
    x=(np.sin(2*np.pi*np.cumsum(f)/SR)+.4*np.sin(2*np.pi*np.cumsum(f*1.5)/SR))*np.sin(np.pi*t/d)**1.5
    return x*amp*.5
def phonebuzz(amp=.3):
    """two short phone vibrations"""
    o=np.zeros(int(.7*SR))
    for k in range(2):
        n,t=_t(.22); place(o,np.sign(np.sin(2*np.pi*170*t))*np.sin(2*np.pi*30*t)**2*_lp(np.ones(n),1)*amp*2.2*np.minimum(1,(.22-t)/.03),k*.3)
    return _lp(o,1800)
def ef8(name='laugh',amp=.7,dur=0,fade=.3):
    """EP8: ElevenLabs-generated sound effect sfx8/<name>.wav (made from episodes/blush-money/sfx8/<name>.mp3 on first use); dur>0 trims with a fade-out"""
    import soundfile as _sf,os as _os,subprocess as _sp
    p=f'sfx8/{name}.wav'
    if not _os.path.exists(p):
        _os.makedirs('sfx8',exist_ok=True)
        src=f'sfx8/{name}.mp3' if _os.path.exists(f'sfx8/{name}.mp3') else f'episodes/blush-money/sfx8/{name}.mp3'
        _sp.run(['ffmpeg','-loglevel','error','-y','-i',src,'-ar',str(SR),'-ac','1',p],check=True)
    x,_=_sf.read(p)
    if x.ndim>1: x=x.mean(1)
    if dur: x=x[:int(dur*SR)]
    n=len(x); f=np.ones(n); m=min(n,int(fade*SR)); f[n-m:]=np.linspace(1,0,m); f[:int(.01*SR)]=np.linspace(0,1,int(.01*SR))
    return x*f*amp
