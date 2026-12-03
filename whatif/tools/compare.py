# Build v1-vs-v2 comparison: for each change, v1 clip then v2 clip, labelled.
import re,subprocess,os
def cues(f):
    out=[]
    for b in open(f).read().strip().split('\n\n'):
        L=b.split('\n'); a=L[1].split(' --> ')[0]; h,m,s=a.split(':'); s,ms=s.split(',')
        out.append((int(h)*3600+int(m)*60+int(s)+int(ms)/1000,' '.join(L[2:])))
    return out
V1=cues('v1.en.srt'); V2=cues('HARD-TRUTH.en.srt')
def find(C,txt): return [t for t,l in C if l.startswith(txt)][0]
ITEMS=[('开头 FACT 卡头条：THE AVERAGE PERSON → FACT','Scientists say',.8,3.5),
 ('开头 0:26 标题：加推镜，补动态','So, could you',.2,3.5),
 ('第3章 道森盯九秒：加推镜','Mr. Dawson stares',0,3.5),
 ('第4章 配音重生成（强制英文）','That night, you open',-.3,2.8),
 ('第5章 百分之5 卡：卡内加动效','Researchers once',1.0,4),
 ('第7章 配音重生成（四份早餐）','You eat four',-.3,3.2),
 ('第8章 Haldane 引用卡：加动效','Haldane also wrote',1.5,4),
 ('第9章 扫地机：ROOMBOT → ROOMBA','Then the Roomba',-.3,3.5),
 ('第10章 犹豫镜头：加推镜','You could lie',1.5,4),
 ('第11章 周四开场：穿上袜子毛衣','Thursday is the hardest',-.2,4),
 ('第11章 微距：袜子毛衣','You tell Mom you',0,3),
 ('第12章 沉思镜头：加推镜','Lie, and you shrink',.5,4)]
os.makedirs('cmp',exist_ok=True); parts=[]
font='/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
for i,(lab,key,dt,du) in enumerate(ITEMS):
    for ver,src,C in (('v1','HARD-TRUTH_preview_v1.mp4',V1),('v2','HARD-TRUTH_preview_v2.mp4',V2)):
        t=find(C,key)+dt; o=f'cmp/{i:02d}_{ver}.mp4'
        txt=f'{ver.upper()}  ·  {lab}'.replace(':','\\:')
        vf=f"drawbox=x=0:y=0:w=iw:h=86:color=black@0.7:t=fill,drawtext=fontfile={font}:text='{txt}':x=30:y=24:fontsize=40:fontcolor={'#ffd23f' if ver=='v2' else 'white'}"
        subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(t),'-t',str(du),'-i',src,'-vf',vf,'-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','160k','-ar','48000','-ac','2',o],check=True)
        parts.append(o)
open('cmp/list.txt','w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i','cmp/list.txt','-c','copy','HARD-TRUTH_v2_changes.mp4'],check=True)
print('ok')
