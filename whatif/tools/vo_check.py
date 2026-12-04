# python3 tools/vo_check.py NN [--fix] : verify every VO take against the script with speech-to-text (ElevenLabs Scribe)
#  BAD if: words differ from the script, or there is >0.6 s of sound after the last word / >0.5 s before the first (junk audio),
#          or the read is too slow (>0.8 s per word on lines over 1.5 s), or there is a long silence inside the line
#          (>0.6 s on short lines of <=6 words, >1.2 s on longer ones) - catches stretched / stuttered takes the text check misses
#  --fix : delete bad takes, regenerate with tts_el.py, re-prep, re-check (max 3 rounds). Exit 1 if anything still BAD.
import json,subprocess,re,sys,os,soundfile as sf
n=sys.argv[1]; fix='--fix' in sys.argv; key=os.environ.get('ELEVEN_API_KEY') or open(os.path.expanduser('~/.secrets/elevenlabs_key')).read().strip()
L=json.load(open('lines_all.json'))['ch'+n]
NUM={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten','212':'twotwelve','210':'twoten','211':'twoeleven','1835':'eighteenthirtyfive','1970':'nineteenseventy'}
CONTR={"nobody's":"nobody is","it's":"it is","that's":"that is","there's":"there is","what's":"what is","he's":"he is","she's":"she is","who's":"who is","could've":"could have","would've":"would have"}
NUM.update({'70':'seventy','6000':'sixthousand','40000':'fortythousand','50000':'fiftythousand','25000':'twentyfivethousand','20000':'twentythousand','1787':'seventeeneightyseven','1883':'eighteeneightythree','3000':'threethousand','20':'twenty'})
try:
    from num2words import num2words as _n2w      # pip install --break-system-packages num2words
except ImportError: _n2w=None
def _num(m):    # any number or time the table above doesn't know -> its spoken words ("8:15" -> "eight fifteen", "1964" -> "nineteen sixty-four")
    x=m.group(0).replace(',','')
    if x in NUM: return x
    if ':' in x: h,mi=x.split(':'); return _n2w(int(h))+(' '+_n2w(int(mi)) if int(mi) else '')
    if x.endswith(('th','st','nd','rd')): return _n2w(int(x[:-2]),to='ordinal')
    v=int(x); return (_n2w(v,to='year') if 1100<=v<=2099 else _n2w(v)).replace(' and ',' ')
import unicodedata
def _deacc(s): return ''.join(c for c in unicodedata.normalize('NFKD',s) if not unicodedata.combining(c))   # "résumé" == "resume" (EP6)
def pre(s):   # transcripts write "70" / "6,000" / "Nobody's" where the script says "seventy" / "six thousand" / "Nobody is"
    s=re.sub(r'(\d),(\d{3})',r'\1\2',_deacc(s).lower().replace('’',"'"))
    if _n2w: s=re.sub(r'\d+:\d\d|\d[\d,]*(?:st|nd|rd|th)?',_num,s).replace('-',' ')
    s=re.sub(r'\band\b','',s)
    for a,b in CONTR.items(): s=s.replace(a,b)
    s=re.sub(r'\b(seventy|six|forty|fifty|twenty|twenty-five|three) thousand\b',lambda m:m.group(1).replace('-','')+'thousand',s)
    return s
def norm(s):
    w=re.findall(r"[a-z0-9]+",pre(s).replace("'",''))
    return ''.join(NUM.get(x,x) for x in w)          # joined: "pan handle" == "panhandle", "10" == "ten"
def norm_words(s): return ' '.join(NUM.get(x,x) for x in re.findall(r'[a-z0-9]+',pre(s).replace("'",'')))
def wdist(a,b):
    a=re.findall(r"[a-z0-9]+",norm_words(a)); b=re.findall(r"[a-z0-9]+",norm_words(b))
    d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p,d[0]=d[0],i
        for j,y in enumerate(b,1): p,d[j]=d[j],min(d[j]+1,d[j-1]+1,p+(x!=y))
    return d[-1]
def pace(i,t):
    f=f'vo{n}/{i:02d}.wav'; dur=len(sf.read(f)[0])/48000; nw=len(re.findall(r"[A-Za-z0-9']+",t))
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=n=-40dB:d=0.45','-f','null','-'],capture_output=True,text=True).stderr
    gap=max([float(x) for x in re.findall(r'silence_duration: ([0-9.]+)',o)]+[0])
    why=[]
    if dur>1.5 and dur/nw>0.8: why.append(f'too slow {dur/nw:.2f}s/word')
    if gap>(0.6 if nw<=6 else 1.2): why.append(f'pause {gap:.2f}s inside')
    return why
def check(i,t):
    why=pace(i,t)
    if why: return False,'  '.join(why)
    r=subprocess.run(['curl','-s','-X','POST','https://api.elevenlabs.io/v1/speech-to-text','-H',f'xi-api-key: {key}','-F','model_id=scribe_v1','-F','language_code=en','-F',f'file=@vo{n}/{i:02d}.wav'],capture_output=True,text=True).stdout
    d=json.loads(r); w=[x for x in d.get('words',[]) if x.get('type')=='word']
    dur=len(sf.read(f'vo{n}/{i:02d}.wav')[0])/48000
    tail=dur-(w[-1]['end'] if w else 0); head=w[0]['start'] if w else 9
    clean=tail<0.6 and head<0.5 and '[' not in d.get('text','')
    # a single 'word' stretched over >1.2 s hides garbled audio (EP4 ch06 r: "tag." ran 3.5 s of noise, the text still matched)
    longw=max([x['end']-x['start'] for x in w]+[0]); clean=clean and longw<1.2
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
