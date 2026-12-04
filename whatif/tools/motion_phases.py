# every 0.1 s window: mean abs diff between frames 1 s apart (same scale as motion.py); list stretches below 5
import subprocess,sys,numpy as np
raw=subprocess.run(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-vf','fps=10,scale=320:180,format=gray','-f','rawvideo','-'],capture_output=True).stdout
f=np.frombuffer(raw,np.uint8).reshape(-1,180,320).astype(np.float32)
d=np.array([np.abs(f[i]-f[i-10]).mean() for i in range(10,len(f))])
low=np.where(d<5)[0]; runs=[]
for i in low:
    t=(i+10)/10
    if runs and t-runs[-1][1]<=.15: runs[-1][1]=t
    else: runs.append([t,t])
print(sys.argv[1],' '.join(f'{a-1:.1f}-{b:.1f}' for a,b in runs))
