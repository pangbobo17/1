import subprocess,numpy as np,sys
raw=subprocess.run(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-vf','fps=1,scale=320:180,format=gray','-f','rawvideo','-'],capture_output=True).stdout
f=np.frombuffer(raw,np.uint8).reshape(-1,180,320).astype(float)
d=[np.abs(f[i]-f[i-1]).mean() for i in range(1,len(f))]
low=[i+1 for i,x in enumerate(d) if x<5]
print('mean %.1f  seconds<5: %d %s  min %.1f  -> %s'%(np.mean(d),len(low),low,min(d),'PASS' if np.mean(d)>=20 and len(low)<=1 else 'FAIL'))
print('per-sec',' '.join('%.0f'%x for x in d))
