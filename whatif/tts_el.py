import json,sys,subprocess,os,requests
V={'VO':'cjVigY5qzO86Huf0OWal','YOU':'TX3LPaxmHKxFdv7VOQHJ','MOM':'hpp4J3VqNfWAUOO0d1Us','DAWSON':'pqHfZKP75CvOlQylNhV4','MAYA':'cgSgspJ2msm6clMCkdW9','KYLE':'N2lVS1w4EtoT3dr4eOWO'}
V.update({'LADY':V['MOM'],'BARISTA':V['MAYA'],'BOSS':V['DAWSON']})  # EP2 passers-by reuse EP1 voices
V['CLERK']='EXAVITQu4vr4xnSDxMaL'  # EP3 night-shift clerk (Sarah): tired, low; own voice so she doesn't sound like MOM/MAYA
V['RAJ']='ErXwobaYiN019PkySvjV'  # EP8 coworker Raj (Antoni): own voice so he doesn't sound like the boss (DAWSON)
if os.path.exists('voices.json'): V.update({k:V[v] for k,v in json.load(open('voices.json')).items()})  # per-episode voice reuse (EP4: BARISTA->MOM, FIREFIGHTER->KYLE)
SET={'VO':dict(stability=.42,similarity_boost=.8,style=.25,use_speaker_boost=True,speed=.88),
     'CLERK':dict(stability=.55,similarity_boost=.8,style=.15,use_speaker_boost=True,speed=.9)}
lines=json.load(open(sys.argv[1])); out=sys.argv[2]; os.makedirs(out,exist_ok=True)
for i,(who,txt) in enumerate(lines):
    p=f'{out}/{i:02d}.mp3'
    if os.path.exists(p): continue
    r=requests.post(f'https://api.elevenlabs.io/v1/text-to-speech/{V[who]}?output_format=mp3_44100_128',
      headers={'xi-api-key':os.environ.get('ELEVEN_API_KEY','proxy-injected')},json={'text':txt,'model_id':'eleven_flash_v2_5','language_code':'en',
      'voice_settings':SET.get(who,dict(stability=.35,similarity_boost=.8,style=.35,use_speaker_boost=True,speed=.95))},timeout=60)
    r.raise_for_status(); open(p,'wb').write(r.content); print(i,who,txt)
