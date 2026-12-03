# python3 tools/cutcheck.py chNN : cut-point self-check (rule: no visual jumps)
#  1) frame-diff spikes that do NOT sit on a planned cut  -> listed as SUSPECT (must be zero)
#  2) chNN/cutcheck.png : for every cut, last frame before | first frame after, side by side, labelled with time
import sys,json,subprocess,numpy as np
d=sys.argv[1]; C=json.load(open(f'{d}/cues.json')); FPS=30
cuts=sorted(set(round(a,3) for a,b,n in C['shots'] if a>0))
raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f'{d}/video_1080.mp4','-vf','scale=160:90,format=gray','-f','rawvideo','-'],capture_output=True).stdout
f=np.frombuffer(raw,np.uint8).reshape(-1,90,160).astype(float)
df=np.abs(np.diff(f,axis=0)).mean((1,2)); med=np.median(df)
cutf=set(); [cutf.update({int(round(c*FPS))+k for k in (-1,0,1)}) for c in cuts]
# a jump = an ISOLATED one-frame change (both neighbours calm). Designed entrances (card pops, fades) spread over several frames.
nb=lambda i: max(df[i-1] if i>0 else 0, df[i+1] if i+1<len(df) else 0)
sus=[(i+1,v) for i,v in enumerate(df) if v>max(8,med*8) and v>2.5*nb(i) and (i+1) not in cutf]
print(f'{d} cuts {len(cuts)}  median diff {med:.2f}  suspects {len(sus)}')
for i,v in sus: print(f'  SUSPECT jump at {i/FPS:.2f}s diff {v:.1f}')
# sheet
import os; os.makedirs(f'{d}/_cc',exist_ok=True); tiles=[]
for j,c in enumerate(cuts):
    for s,tt in (('a',c-1.5/FPS),('b',c+1.5/FPS)):
        o=f'{d}/_cc/{j:03d}{s}.png'
        subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',f'{tt:.3f}','-i',f'{d}/video_1080.mp4','-frames:v','1','-vf',f"scale=400:-1,drawtext=fontfile=lib/Fredoka.ttf:text='{c:.2f}s {s}':x=8:y=8:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.6",o],check=True); tiles.append(o)
n=len(tiles); cols=4; rows=(n+cols-1)//cols
subprocess.run(['ffmpeg','-loglevel','error','-y']+sum([['-i',t] for t in tiles],[])+['-filter_complex',''.join(f'[{i}]' for i in range(n))+f'xstack=inputs={n}:layout='+'|'.join(f'{(i%cols)*400}_{(i//cols)*225}' for i in range(n))+(':fill=black' if n%cols else ''),f'{d}/cutcheck.png'],check=True)
sys.exit(1 if sus else 0)
