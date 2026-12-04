import json,sys,os
START={}  # EP2 has no height counter; hero stays 5'9"
# lib/mouth.js (you's mouth, 2026-12-04) loads last in NEW chapter pages; chapters made before keep their old index.html
# optional per-episode libs: eplibs.txt lists extra lib files (e.g. ep3.js), loaded after ep2.js
EXTRA=''.join(f'<script src="../lib/{x}"></script>' for x in (open('eplibs.txt').read().split() if os.path.exists('eplibs.txt') else []))
n=sys.argv[1]; d=json.load(open('lines_all.json'))['ch'+n]
# optional per-chapter libs (EP8 ch02-06: ep8s.js): chNN/libs.txt, loaded after the episode libs
EXTRA+=''.join(f'<script src="../lib/{x}"></script>' for x in (open(f'ch{n}/libs.txt').read().split() if os.path.exists(f'ch{n}/libs.txt') else []))
dur=json.load(open(f'vo{n}/dur.json'))
os.makedirs(f'ch{n}',exist_ok=True)
open(f'ch{n}/data.js','w').write('window.DUR='+json.dumps(dur)+';\nwindow.LINES='+json.dumps({k:t for k,w,t in d})+';\nwindow.WHO='+json.dumps({k:w for k,w,t in d})+';\nwindow.CH={start:%d,cue:"mischief"};\n'%START.get(n,69)+(('window.VOENV='+open(f'vo{n}/env.json').read()+';\n') if os.path.exists(f'vo{n}/env.json') else ''))
if not os.path.exists(f'ch{n}/index.html'):
    open(f'ch{n}/index.html','w').write('''<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Fredoka;src:url(../lib/Fredoka.ttf);font-weight:300 700}
html,body{margin:0;background:#000;overflow:hidden}svg{display:block;width:1920px;height:1080px}</style></head>
<body><svg id="s" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg"></svg>
<script src="data.js"></script><script src="../lib/base.js"></script><script src="../lib/engine.js"></script><script src="../lib/scenes.js"></script><script src="../lib/ep2.js"></script>'''+EXTRA+'''<script src="../lib/mouth.js"></script><script src="shots.js"></script></body></html>''')
