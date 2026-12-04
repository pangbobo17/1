# build the review-board record for the assembled EP6 preview -> /tmp/ep6_board.json (segment urls filled in later)
import json,subprocess,re
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
L=json.load(open('lines_all.json'))
DESC={'ch01':{'sh_room':'Glosscorp 玻璃会议室','sh_lobby':'大堂','sh_street':'大楼外','sh_party':'闪回 · 周三派对','sh_bus':'闪回 · 周四公交','sh_desk':'闪回 · 下周一工位','sh_r':'面试近景'},
'ch02':{'sh_kit':'厨房','sh_k':'厨房','sh_bath':'浴室','sh_phones':'手机','sh_mom':'妈妈电话','sh_cafe':'咖啡店','sh_store':'便利店','sh_neigh':'邻居','sh_juice':'果汁摊','sh_dir':'问路','sh_dead':'死胡同','sh_bridge':'天桥','sh_myth':'眼神迷思 · 地球仪','sh_home':'回家','sh_night':'夜里'},
'ch03':{'sh_party':'派对','sh_p':'派对','sh_balc':'阳台'},
'ch04':{'sh_bus':'公交','sh_b':'公交','sh_walk':'走路','sh_deli':'熟食店','sh_lunch':'午饭','sh_garage':'修车厂','sh_oakOut':'Little Oak 门外','sh_oakIn':'Little Oak 工作室','sh_resCU':'简历特写'},
'ch05':{'sh_home':'家里沙发','sh_h':'家里','sh_mail':'邮件特写','sh_rem':'提醒','sh_outro':'回顾'},
'ch06':{'sh_arrive':'到 Little Oak','sh_a':'Little Oak','sh_desk':'工位'}}
NAME={'ch01':'周一 · Glosscorp 面试','ch02':'周二 · 试验和规则','ch03':'周三 · 派对','ch04':'周四 · 听见沉默','ch05':'周五 · 拒掉 offer','ch06':'下周一 · Little Oak'}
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
          'en':(en.get(v['k'],'') if v else ''),'zh':'【'+DESC[c].get(nm,nm)+'】'+(zh.get(v['k'],'').replace('|','') if v else '')}
        if i==0: s['checks']=[{'ok':True,'text':f'本章运动量均值 {mm.group(1)}，低于 5 的 {mm.group(2)} 秒'}]
        shots.append(s)
    off+=d
END=dur('HEARLIES_preview_1080p.mp4')
chapters.append({'name':'片尾','start':round(off,3),'end':round(END,3)})
shots.append({'id':'endcard','start':round(off,3),'end':round(END,3),'en':'','zh':'【系列通用片尾 7 秒，只有音效】'})
json.dump({'chapters':chapters,'shots':shots,'duration':round(END,3)},open('/tmp/ep6_board.json','w'),ensure_ascii=False)
print(len(shots),round(END,2),[ (c['name'],c['start']) for c in chapters])
