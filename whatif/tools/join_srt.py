import re,subprocess
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def parse(t): h,m,s=t.split(':'); s,ms=s.split(','); return int(h)*3600+int(m)*60+int(s)+int(ms)/1000
def fmt(x): h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h:02}:{m:02}:{int(s):02},{int(round((s%1)*1000))%1000:03d}"
for lang in ('en','zh'):
    off=0; out=[]; i=1
    for n in ['%02d'%k for k in range(1,16)]:
        src=open(f'ch{n}/captions.{lang}.srt').read().strip().split('\n\n')
        for b in src:
            L=b.split('\n'); a,c=L[1].split(' --> ')
            out.append(f"{i}\n{fmt(parse(a)+off)} --> {fmt(parse(c)+off)}\n"+'\n'.join(L[2:])); i+=1
        off+=dur(f'ch{n}/ch{n}_preview_1080p.mp4')
    open(f'HARD-TRUTH.{lang}.srt','w').write('\n\n'.join(out)+'\n')
print('srt ok')
