# python3 tools/vo_check.py NN [--fix] : verify every VO take against the script with speech-to-text (ElevenLabs Scribe)
#  BAD if: words differ from the script, or there is >0.6 s of sound after the last word / >0.5 s before the first (junk audio)
#  --fix : delete bad takes, regenerate with tts_el.py, re-prep, re-check (max 3 rounds). Exit 1 if anything still BAD.
import json,subprocess,re,sys,os,soundfile as sf
n=sys.argv[1]; fix='--fix' in sys.argv; key=os.environ.get('ELEVEN_API_KEY') or open(os.path.expanduser('~/.secrets/elevenlabs_key')).read().strip()
L=json.load(open('lines_all.json'))['ch'+n]
norm=lambda s:re.findall(r"[a-z0-9]+",s.lower().replace("'",''))
def check(i,t):
    r=subprocess.run(['curl','-s','-X','POST','https://api.elevenlabs.io/v1/speech-to-text','-H',f'xi-api-key: {key}','-F','model_id=scribe_v1','-F','language_code=en','-F',f'file=@vo{n}/{i:02d}.wav'],capture_output=True,text=True).stdout
    d=json.loads(r); w=[x for x in d.get('words',[]) if x.get('type')=='word']
    dur=len(sf.read(f'vo{n}/{i:02d}.wav')[0])/48000
    tail=dur-(w[-1]['end'] if w else 0); head=w[0]['start'] if w else 9
    ok=norm(d.get('text',''))==norm(t) and tail<0.6 and head<0.5 and '[' not in d.get('text','')
    return ok,f"{d.get('text')}  (tail {tail:.2f}s)"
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
sys.exit(1 if bad else 0)
