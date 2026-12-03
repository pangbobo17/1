import json,sys,os
START={'02':58,'03':57,'04':57,'05':57,'06':48,'07':24,'08':12,'09':12,'10':1,'11':3,'12':31,'13':34,'14':35,'15':70}
n=sys.argv[1]; d=json.load(open('lines_all.json'))['ch'+n]
dur=json.load(open(f'vo{n}/dur.json'))
os.makedirs(f'ch{n}',exist_ok=True)
open(f'ch{n}/data.js','w').write('window.DUR='+json.dumps(dur)+';\nwindow.LINES='+json.dumps({k:t for k,w,t in d})+';\nwindow.WHO='+json.dumps({k:w for k,w,t in d})+';\nwindow.CH={start:%d,cue:"mischief"};\n'%START[n])
if not os.path.exists(f'ch{n}/index.html'):
    open(f'ch{n}/index.html','w').write('''<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Fredoka;src:url(../lib/Fredoka.ttf);font-weight:300 700}
html,body{margin:0;background:#000;overflow:hidden}svg{display:block;width:1920px;height:1080px}</style></head>
<body><svg id="s" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg"></svg>
<script src="data.js"></script><script src="../lib/base.js"></script><script src="../lib/engine.js"></script><script src="../lib/scenes.js"></script><script src="shots.js"></script></body></html>''')
