import sys,json,numpy as np,soundfile as sf
sys.path.insert(0,'..')
from music import *; import sfx
P=json.load(open('plan.json')); A=P['anch']; S=P['starts']; D=P['durs']; T=P['total']
def R(x):
    for (a,b),(c,d) in zip(A,A[1:]):
        if x<=c: return b+(x-a)*(d-b)/(c-a)
    return x-A[-1][0]+A[-1][1]
N=int(T*SR); vo=np.zeros(N)
for i,s in enumerate(S):
    x,_=sf.read(f'../vo01/{i:02d}.wav'); place(vo,x,s)
vo*=0.89/np.max(np.abs(vo))
sec=[(0,R(1.0),'intro'),(R(1.0),R(22.2),'groove'),(R(22.2),R(25.0),'busy'),(R(25.0),R(26.6),'break'),(R(26.6),99,'stop')]
mus=mischief(T,sections=sec); st=stinger(); place(mus,st,R(26.6))
mus=mus[:N]
env=np.convolve(np.abs(vo),np.ones(2400)/2400,'same'); g=1-0.62*np.clip(env*14,0,1)
g=np.convolve(np.minimum.accumulate(g[::-1])[::-1]*0+g,np.ones(9600)/9600,'same')
t=np.arange(N)/SR; fade=np.clip(np.minimum(t/0.4,(T-t)/1.0),0,1)
mus=mus/np.max(np.abs(mus))*0.30*g*fade
fx=np.zeros(N)
for d in [7.45,12.15,16.65,22.45,22.7,23.15,23.4,23.85,24.1,24.55,24.8]: place(fx,sfx.boink(),R(d))
for b in [4.6,6.72,9.3,11.28,13.8,15.88]: place(fx,sfx.pop(),R(b))
for b in [22.22,22.92,23.62,24.32]: place(fx,sfx.pop(),R(22.2)+b-22.2)
for w in [1.0,1.45,25.5]: place(fx,sfx.whoosh(.4,.35),R(w)-.12)
for c in [4.2,9.0,13.4,18.2,25.0]: place(fx,sfx.whoosh(.3,.3,int(c)),R(c)-.15)
place(fx,sfx.cardpop(),R(18.5))
for k in range(8): place(fx,sfx.tick(.18),R(22.2)+k*.35)
mix=vo+mus+fx*.75
mix=np.tanh(mix*1.05)*.95
sf.write('mix.wav',np.stack([mix,mix],1),SR)
# captions
en=[l for _,l in json.load(open('../lines01.json'))]; zh=json.load(open('zh.json'))
def ts(x,sep=','):
    h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h:02}:{m:02}:{int(s):02}{sep}{int(round((s%1)*1000)) if sep==',' else int((s%1)*100):03d}" if sep==',' else f"{h}:{m:02}:{int(s):02}.{int((s%1)*100):02d}"
cues=[]
for i in range(len(S)):
    a=S[i]; b=max(a+D[i]+.3,a+.9)
    if i+1<len(S): b=min(b,S[i+1]-.05)
    cues.append((a,b))
for name,L in (('captions.en.srt',en),('captions.zh.srt',zh)):
    with open(name,'w') as f:
        for i,((a,b),l) in enumerate(zip(cues,L)): f.write(f"{i+1}\n{ts(a)} --> {ts(b)}\n{l}\n\n")
hdr="""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Bi,Fredoka,50,&H00FFFFFF,&H00FFFFFF,&H00201A1B,&H80000000,-1,0,0,0,100,100,0,0,1,4,1,2,80,80,46,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
with open('bi.ass','w') as f:
    f.write(hdr)
    for (a,b),e,z in zip(cues,en,zh): f.write(f"Dialogue: 0,{ts(a,'.')},{ts(b,'.')},Bi,,0,0,0,,{e}\\N{{\\fnWenQuanYi Zen Hei\\fs46}}{z}\n")
print('mix ok',T)
