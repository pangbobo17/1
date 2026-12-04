# build the review-board record for the assembled EP8 preview -> /tmp/ep8_board.json (segment urls filled in later)
import json,subprocess,re
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
L=json.load(open('lines_all.json'))
DESC={}
NAME={'ch01':'周一 · 冷开场','ch02':'周二 · 让别人看你','ch03':'周三 · 上台唱 K / 夜里重看','ch04':'周四 · 客户面前','ch05':'周五到周六 · 陪 Maya 上台','ch06':'周日 · 打给爸爸 + 新规则'}
off=0; chapters=[]; shots=[]
for c in ['ch01','ch02','ch03','ch04','ch05','ch06']:
    d=dur(f'{c}/{c}_preview_1080p.mp4'); cu=json.load(open(f'{c}/cues.json')); zh=json.load(open(f'{c}/zh.json'))
    en={k:t for k,w,t in L[c]}; vo=cu['vo']
    m=open(f'{c}/motion.txt').read().splitlines()[0]
    mm=re.search(r'mean ([\d.]+)\s+seconds<5: (\d+)',m)
    chapters.append({'name':NAME[c],'start':round(off,3),'end':round(off+d,3)})
    for i,(a,b,nm) in enumerate(cu['shots']):
        b=min(b,d)
        v=[x for x in vo if x['t']<=b and x['t']+x['d']>=a]
        v=max(v,key=lambda x:min(b,x['t']+x['d'])-max(a,x['t'])) if v else None
        s={'id':f'c{c[2:].lstrip("0")}-{i+1:02d}','start':round(off+a,3),'end':round(off+b,3),
          'en':(en.get(v['k'],'') if v else ''),'zh':'【'+nm+'】'+(zh.get(v['k'],'').replace('|','') if v else '')}
        if i==0: s['checks']=[{'ok':True,'text':f'本章运动量均值 {mm.group(1)}，低于 5 的 {mm.group(2)} 秒'}]
        shots.append(s)
    off+=d
END=dur('BLUSHMONEY_preview_1080p.mp4')
chapters.append({'name':'片尾','start':round(off,3),'end':round(END,3)})
shots.append({'id':'endcard','start':round(off,3),'end':round(END,3),'en':'','zh':'【系列通用片尾 7 秒，只有音效】'})
json.dump({'chapters':chapters,'shots':shots,'duration':round(END,3)},open('/tmp/ep8_board.json','w'),ensure_ascii=False)
print(len(shots),round(END,2),[ (c['name'],c['start']) for c in chapters])
