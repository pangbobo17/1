# python3 tools/vo_check.py NN [--fix] : verify every VO take against the script with speech-to-text (ElevenLabs Scribe)
#  BAD if: words differ from the script, or there is >0.6 s of sound after the last word / >0.5 s before the first (junk audio)
#  --fix : delete bad takes, regenerate with tts_el.py, re-prep, re-check (max 3 rounds). Exit 1 if anything still BAD.
import json,subprocess,re,sys,os,soundfile as sf
n=sys.argv[1]; fix='--fix' in sys.argv; key=os.environ.get('ELEVEN_API_KEY') or open(os.path.expanduser('~/.secrets/elevenlabs_key')).read().strip()
L=json.load(open('lines_all.json'))['ch'+n]
NUM={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten','212':'twotwelve','210':'twoten','211':'twoeleven','1835':'eighteenthirtyfive','1970':'nineteenseventy'}
def norm(s):
    w=re.findall(r"[a-z0-9]+",s.lower().replace("'",''))
    return ''.join(NUM.get(x,x) for x in w)          # joined: "pan handle" == "panhandle", "10" == "ten"
def wdist(a,b):
    a=re.findall(r"[a-z0-9]+",a.lower().replace("'",'')); b=re.findall(r"[a-z0-9]+",b.lower().replace("'",''))
    d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p,d[0]=d[0],i
        for j,y in enumerate(b,1): p,d[j]=d[j],min(d[j]+1,d[j-1]+1,p+(x!=y))
    return d[-1]
def check(i,t):
    r=subprocess.run(['curl','-s','-X','POST','https://api.elevenlabs.io/v1/speech-to-text','-H',f'xi-api-key: {key}','-F','model_id=scribe_v1','-F','language_code=en','-F',f'file=@vo{n}/{i:02d}.wav'],capture_output=True,text=True).stdout
    d=json.loads(r); w=[x for x in d.get('words',[]) if x.get('type')=='word']
    dur=len(sf.read(f'vo{n}/{i:02d}.wav')[0])/48000
    tail=dur-(w[-1]['end'] if w else 0); head=w[0]['start'] if w else 9
    clean=tail<0.6 and head<0.5 and '[' not in d.get('text','')
    exact=norm(d.get('text',''))==norm(t)
    # one-word mismatch with clean audio = WARN (usually the speech-to-text mishearing); listen to those by hand
    ok=clean and (exact or wdist(d.get('text',''),t)<=1)
    tagw='' if exact or not ok else '  [WARN 1 word differs - listen]'
    return ok,f"{d.get('text')}  (tail {tail:.2f}s){tagw}"
for rnd in range(3 if fix else 1):
    bad=[]
    for i,(k,w,t) in enumerate(L):
        ok,info=check(i,t); print(('OK ' if ok else 'BAD'),k,'|',info)
        if not ok: bad.append(i)
    if not bad or not fix: break
    print(f'round {rnd+1}: regenerating',[L[i][0] for i in bad])
    for i in bad:
        for ext in ('mp3','wav'):
            if os.path.exists(f'vo{n}/{i:02d}.{ext}'): os.remove(f'vo{n}/{i:02d}.{ext}')
    subprocess.run(['python3','tts_el.py',f'lines_ch{n}.json',f'vo{n}'],check=True,env=dict(os.environ,ELEVEN_API_KEY=key))
    subprocess.run(['python3','tools/vo_prep.py',n],check=True)
if fix and bad:   # final re-check after the last regeneration
    bad=[i for i,(k,w,t) in enumerate(L) if not check(i,t)[0]]
    for i in bad: print('STILL BAD',L[i][0],L[i][2])
sys.exit(1 if bad else 0)
