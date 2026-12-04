#!/bin/bash
# EP3: concat chapter previews + end card -> NEVERSLEEP_preview_1080p.mp4, .en/.zh.srt, review segments (<=30 MB) + review.json
set -e
rm -f prev_list.txt
for n in 01 02 03 04 05 06; do echo "file 'ch$n/ch${n}_preview_1080p.mp4'" >> prev_list.txt; done; echo "file 'endcard/endcard_preview_1080p.mp4'" >> prev_list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i prev_list.txt -c copy NEVERSLEEP_preview_1080p.mp4
python3 - <<'PY'
import subprocess,json
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def parse(t): h,m,s=t.split(':'); s,ms=s.split(','); return int(h)*3600+int(m)*60+int(s)+int(ms)/1000
def fmt(x): h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h:02}:{m:02}:{int(s):02},{int(round((s%1)*1000))%1000:03d}"
names={'01':'MONDAY 发现','02':'TUESDAY 开挂的夜晚','03':'WEDNESDAY 夜城探险','04':'THURSDAY 和所有人错位','05':'FRIDAY 丢了梦','06':'SATURDAY 把夜晚送出去'}
L=json.load(open('lines_all.json'))
off=0; chap=[]; shots=[]
for lang in ('en','zh'):
    off=0; out=[]; i=1
    for n in ['01','02','03','04','05','06']:
        for b in open(f'ch{n}/captions.{lang}.srt').read().strip().split('\n\n'):
            l=b.split('\n'); a,c=l[1].split(' --> ')
            out.append(f"{i}\n{fmt(parse(a)+off)} --> {fmt(parse(c)+off)}\n"+'\n'.join(l[2:])); i+=1
        off+=dur(f'ch{n}/ch{n}_preview_1080p.mp4')
    open(f'NEVERSLEEP.{lang}.srt','w').write('\n\n'.join(out)+'\n')
off=0
for n in ['01','02','03','04','05','06']:
    d=dur(f'ch{n}/ch{n}_preview_1080p.mp4'); chap.append({'name':f'第{int(n)}章 · '+names[n],'start':round(off,3),'end':round(off+d,3)})
    cues=json.load(open(f'ch{n}/cues.json')); zh=json.load(open(f'ch{n}/zh.json')); txt={k:t for k,w,t in L['ch'+n]}; who={k:w for k,w,t in L['ch'+n]}
    V=sorted(cues['vo'],key=lambda v:v['t'])
    for j,v in enumerate(V):
        a=off+v['t']; b=off+(V[j+1]['t'] if j+1<len(V) else d)
        shots.append({'id':f"c{int(n)}-{j+1:02d}",'start':round(a,3),'end':round(b,3),'en':(f"{who[v['k']]}: " if who[v['k']]!='VO' else '')+txt[v['k']],'zh':zh.get(v['k'],'').replace('|','')})
    off+=d
de=dur('endcard/endcard_preview_1080p.mp4'); chap.append({'name':'片尾','start':round(off,3),'end':round(off+de,3)})
shots.append({'id':'end','start':round(off,3),'end':round(off+de,3),'en':'(end card)','zh':'【通用片尾】'})
json.dump({'chapters':chap,'shots':shots,'duration':round(off+de,3)},open('review_meta.json','w'),ensure_ascii=False)
print('total',round(off+de,2),'s')
PY
# review copy: ~2.6 Mbps, keyframe every 2 s, cut into <=80 s pieces
rm -rf review_seg; mkdir review_seg
ffmpeg -y -loglevel error -i NEVERSLEEP_preview_1080p.mp4 -c:v libx264 -preset veryfast -crf 26 -maxrate 2800k -bufsize 5600k -g 60 -keyint_min 60 -sc_threshold 0 -c:a aac -b:a 128k -f segment -segment_time 80 -reset_timestamps 1 -segment_format_options movflags=+faststart review_seg/part_%02d.mp4
ls -la review_seg
