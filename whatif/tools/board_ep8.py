# build the review-board record for the assembled EP8 preview -> /tmp/ep8_board.json (segment urls filled in later)
import json,subprocess,re
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
L=json.load(open('lines_all.json'))
DESC={'hall': '婚礼大厅', 'note': '便利贴：HOW TO GET LOOKED AT', 'sneak': '办公室：你低头躲过同事', 'ask kyle': '越过 Kyle 肩膀：你凑过来', 'kyle 1': '反打：Kyle', 'ask kyle 2': '越过 Kyle 肩膀：你', 'kyle squint': 'Kyle 眯眼盯着你', 'blush 1': '你脸红 +$10', 'two shot': '侧面双人：又红两次', 'game': 'Kyle 当游戏说', 'kyle phone': 'Kyle 盯着手机随口说', 'nothing': '你：没反应，余额不动', 'boss q': '会议室：老板问有没有问题', 'you seat': '你坐在桌尾', 'fists': '你攥紧拳头，心跳', 'raise': '你举手，全场回头 +$10', 'boss listens': '老板听着', 'glow': '你又红 +$10', 'board': '白板：FRIDAY 划掉写 TUESDAY', 'proj': '投影：台上的人 + 一排眼睛（FACT 215）', 'proj 2': '投影：孩子和大人都脸红（FACT 215）', 'looked': '所有视线落在你脸上', 'party': '茶水间：Raj 生日', 'mime': '你只动嘴不出声', 'belt': '你大声唱出来', 'turn around': '所有人回头看你 +$10', 'raj': 'Raj 拍你肩膀', 'exit': '下班走出公司', 'walk phone': '边走边看 $80', 'note 2': '新便利贴：TOMORROW: BIGGER', 'bar': 'KTV 酒吧开放麦', 'signup': '报名表：写下你', 'kyle backstage': '后台：Kyle', 'you backstage': '后台：你攥着话筒', 'step in': '你走进聚光灯', 'sing': '你开唱，跑调', 'crowd looks': '反打：全场看着你、举手机', 'ka-ching cu': '近景：余额连跳', 'front man': '前排大叔开始打拍子', 'tables clap': '下一桌也拍', 'room claps': '整个屋子都在拍', 'room claps 2': '整个屋子都在拍', 'kyle video': 'Kyle：我录下来了', 'bed': '卧室：打开视频', 'video phone': '手机：视频 + 到账通知', 'alone': '空房间，没人看你', 'fact phone': '越过肩膀看视频（FACT 40）', 'fact face': '脸颊发热（FACT 40）', 'fact split': '看自己 vs 看别人', 'rack self': '转焦：视频 → 你的脸', 'replay': '按下重播', 'night': '一夜过去', 'clock': '墙上的钟', 'blanket': '缩在被子里', 'face down': '手机扣在床上 $1,260', 'glass wide': '玻璃会议室：越过客户肩膀', 'tired': '你一夜没睡', 'boss talk': '老板对客户说', 'reach': '递合同，碰倒咖啡', 'eyes': '所有人看向你', 'red face': '你脸红 +$10', 'excuses': '以前的借口：杯子/桌子/空调', 'stand up': '你站起来认错', 'reyes': 'Reyes：我信任会脸红的人', 'signed': '新合同签字，老板瘫倒', 'handshake': '握手', 'room side': '全屋人在笑', 'phase 2': '第二期项目推过来', 'glass face': '玻璃墙前的你', 'desk': '回到工位', 'notif': '到账通知', 'blush log': '脸红记录：昨晚 vs 今天', 'memory': '回忆：你站起来没躲', 'both': '同样的红脸', 'delete?': '删除视频？', 'decide': '转焦：你下决定', 'delete': '删掉', 'after': '你往后一靠', 'maya asks': '餐馆：Maya 请你致辞', 'you diner': '反打：你', 'maya 2': 'Maya：我一讲话就脸红', 'freeze': '她想象中：一墙的眼睛', 'you know': '你懂她的感受', 'tomato': '她以为的自己：番茄', 'real': '别人看到的她：一点粉', 'you push back': '你把稿子推回去', 'maya stands': 'Maya 站起来念一句', 'look around': '服务员笑着走过', 'diner wide': '全餐馆没人看她', 'reading': '第五遍念完', 'maya mirror': '洗手间：Maya 憋着不脸红', 'maya refl': '镜中的 Maya', 'monday': '闪回周一：你憋着想脸红', 'both mirror': '镜子里两个人', 'hand out': '你伸手：走吧', 'toast': '你先上台', 'toast close': '你讲笑话', 'deadpan': '冷场', 'red': '你脸红 +$10', 'laugh': '全场善意地笑', 'handover': '把话筒递给 Maya', 'maya speech': 'Maya 致辞', 'bride': '新娘捂嘴流泪', 'laugh 2': '全场大笑', 'maya 3': 'Maya：轮到我说谢谢', 'ovation': '起立鼓掌，新娘拥抱 Maya', 'steps': '台阶上：我全程都红透了', 'steps you': '你：所以他们才信你', 'walk home': '回家路上，有人挥手', 'walk close': '口袋一直在震，你没看', 'kitchen': '周日厨房', 'statement': '本周账单', 'kitchen close': '你看着这一周', 'chat': '群聊：下周五唱 K，我第一个', 'replies': '回复一条条来', 'dad': '通讯录：Dad', 'call': '打给爸爸（他不出声）+$10', 'pull out': '从窗口拉远', 'street': '街上：邻居挥手、有人唱歌', 'street 2': '街上的人', 'window you': '窗前的你', 'rule': '新规则：藏住一次脸红扣 100 美元', 'last face': '推近你的脸，还红着'}
C1={'boss': '会议室：老板站在桌子尽头后面', 'you blush': '反打：全会议室回头看你，你脸红 +$10（标题承诺约第 3.6 秒兑现）', 'phone': '桌下手机：到账通知', 'phone 2': '从你肩膀后面看手机', 'grin': '你低头看手机，抬头咧嘴笑', 'app': 'App：EVERY BLUSH = +$10', 'kyle': '茶水间：越过 Kyle 的肩膀', 'kyle rev': '反打：你咧嘴笑，$20', 'mirror': '厕所：越过后脑勺看镜子，推近', 'mirror face': '镜中脸部特写：使劲憋', 'sink': '洗手台侧面：脸色没变', 'low sink': '低角度：你发现了什么', 'flash meeting': '闪回会议室：视线都落在你脸上', 'flash kyle': '闪回茶水间：Kyle 看着你', 'mirror rack': '转焦到你的后脑勺', 'bday': '同事生日：你只动嘴', 'nod': '开会：同事举手，你不举', 'karaoke box': 'KTV：你不碰话筒', 'desk': '工位：看着 $20', 'decision': '转焦：$20 → 你的脸，下定决心', 'ff wed': '闪回预告 · 周三 KTV 舞台', 'ff thu': '闪回预告 · 周四咖啡泼在合同上', 'ff sat': '闪回预告 · 周六婚礼'}
NAME={'ch01':'周一 · 冷开场','ch02':'周二 · 让别人看你','ch03':'周三 · 上台唱 K / 夜里重看','ch04':'周四 · 客户面前','ch05':'周五到周六 · 陪 Maya 上台','ch06':'周日 · 打给爸爸 + 新规则'}
off=0; chapters=[]; shots=[]
for c in ['ch01','ch02','ch03','ch04','ch05','ch06']:
    DS=dict(DESC); DS.update(C1) if c=='ch01' else None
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
          'en':(en.get(v['k'],'') if v else ''),'zh':'【'+(C1 if c=='ch01' else DESC).get(nm,nm)+'】'+(zh.get(v['k'],'').replace('|','') if v else '')}
        if i==0: s['checks']=[{'ok':True,'text':f'本章运动量均值 {mm.group(1)}，低于 5 的 {mm.group(2)} 秒'}]
        shots.append(s)
    off+=d
END=dur('BLUSHMONEY_preview_1080p.mp4')
chapters.append({'name':'片尾','start':round(off,3),'end':round(END,3)})
shots.append({'id':'endcard','start':round(off,3),'end':round(END,3),'en':'','zh':'【系列通用片尾 7 秒，只有音效】'})
json.dump({'chapters':chapters,'shots':shots,'duration':round(END,3)},open('/tmp/ep8_board.json','w'),ensure_ascii=False)
print(len(shots),round(END,2),[ (c['name'],c['start']) for c in chapters])
