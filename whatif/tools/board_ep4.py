# build the review-board record for the assembled EP4 preview -> /tmp/ep4_board.json (segments filled in later)
import json,subprocess,sys
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
L=json.load(open('lines_all.json'))
DESC={'ch01':{'sh_cafe':'咖啡馆','sh_c':'特写','sh_follow':'跟着星星','sh_wed':'闪回 · 周三地铁站','sh_fri':'闪回 · 周五墙角','sh_sat':'闪回 · 周六夜卧室','sh_sat2':'推近标签'},
'ch02':{'sh_lab':'夜里厨房做实验','sh_lid':'锅盖上的盐（克拉德尼图形）'},
'ch03':{'sh_street':'街道','sh_sub':'地铁站','sh_office':'办公室','sh_meet':'会议室玻璃门','sh_bench':'回家路上的长椅','sh_home':'回家关窗'},
'ch04':{'sh_park':'黄昏公园','sh_elephant':'大象插图','sh_band':'听觉范围条','sh_apt':'公寓里巡查'},
'ch05':{'sh_front':'咖啡馆前厅','sh_spot':'后墙角（你）','sh_corner':'后墙燃气管','sh_cornerYou':'墙角对话','sh_evac':'撤离','sh_side':'人行道','sh_window':'隔着窗看消防员关阀门','sh_cup':'免单杯子','sh_chat':'群聊','sh_last':'结尾'},
'ch06':{'sh_park':'周六公园野餐','sh_night':'夜里卧室','sh_fridge':'厨房冰箱','sh_win':'窗外'}}
NAME={'ch01':'周一 · 咖啡馆','ch02':'周二 · 厨房实验','ch03':'周三 · 城市','ch04':'周四 · 公园','ch05':'周五 · 燃气泄漏','ch06':'周六 · 野餐和没有声音的形状'}
off=0; chapters=[]; shots=[]
for c in ['ch01','ch02','ch03','ch04','ch05','ch06']:
    d=dur(f'{c}/{c}_preview_1080p.mp4'); cu=json.load(open(f'{c}/cues.json')); zh=json.load(open(f'{c}/zh.json'))
    en={k:t for k,w,t in L[c]}; vo=cu['vo']
    chapters.append({'name':NAME[c],'start':round(off,3),'end':round(off+d,3)})
    for i,(a,b,nm) in enumerate(cu['shots']):
        b=min(b,d); mid=(a+b)/2
        v=[x for x in vo if x['t']<=b and x['t']+x['d']>=a]
        v=max(v,key=lambda x:min(b,x['t']+x['d'])-max(a,x['t'])) if v else None
        shots.append({'id':f'c{c[2:].lstrip("0")}-{i+1:02d}','start':round(off+a,3),'end':round(off+b,3),
          'en':en[v['k']] if v else '','zh':'【'+DESC[c].get(nm,nm)+'】'+(zh[v['k']].replace('|','') if v else '')})
    off+=d
chapters.append({'name':'片尾','start':round(off,3),'end':round(off+7,3)})
json.dump({'chapters':chapters,'shots':shots,'duration':round(off+7,3)},open('/tmp/ep4_board.json','w'),ensure_ascii=False)
print(len(shots),round(off+7,2))
