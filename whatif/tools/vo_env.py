# python3 tools/vo_env.py NN : loudness envelope of each voNN/II.wav (II = line index, as vo_prep.py) -> voNN/env.json {line_key: [0|1|2 per 1/30 s]}
# 0 = lips closed, 1 = half open, 2 = open. Used by lib/mouth.js talkLevel() for you's lip-sync.
import sys, os, json
import numpy as np, soundfile as sf
n = sys.argv[1].zfill(2); FPS = 30; out = {}
L = json.load(open('lines_all.json'))['ch' + n]
for i, (key, who, text) in enumerate(L):
    f = f'vo{n}/{i:02d}.wav'
    if not os.path.exists(f): continue
    x, sr = sf.read(f)
    if x.ndim > 1: x = x.mean(1)
    hop = sr // FPS; m = len(x) // hop
    if m == 0: continue
    rms = np.sqrt((x[:m * hop].reshape(m, hop) ** 2).mean(1))
    ref = np.percentile(rms, 95) or 1.0
    k = rms / ref
    lv = np.where(k < .22, 0, np.where(k < .6, 1, 2))
    for j in range(1, m - 1):            # drop 1-frame flickers
        if lv[j - 1] == lv[j + 1] != lv[j]: lv[j] = lv[j - 1]
    out[key] = lv.astype(int).tolist()
json.dump(out, open(f'vo{n}/env.json', 'w')); print('ch' + n, len(out), 'lines')
