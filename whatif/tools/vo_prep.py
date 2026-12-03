# python3 tools/vo_prep.py NN : trim silence from voNN/*.mp3 -> voNN/*.wav (48k mono) and write voNN/dur.json {line_key: seconds}
import json,sys,subprocess,glob,soundfile as sf
n=sys.argv[1]
for f in sorted(glob.glob(f'vo{n}/*.mp3')):
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',f[:-4]+'.wav'],check=True)
L=json.load(open('lines_all.json'))['ch'+n]
out={k:round(len(sf.read(f'vo{n}/{i:02d}.wav')[0])/48000,3) for i,(k,w,t) in enumerate(L)}
json.dump(out,open(f'vo{n}/dur.json','w')); print('ch'+n,round(sum(out.values()),1),'s speech')
