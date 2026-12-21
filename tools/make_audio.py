"""bundles.js에서 소리 파일과 media.js를 만든다. macOS say와 afconvert 사용.

1. 문장마다 audio/<id>.m4a  (질문은 Daniel, 답은 Samantha)
2. 질문 카드마다 audio/<질문id>-all.m4a  (질문과 답을 한 파일로 이어 붙임)
   한 파일이라 화면이 꺼지거나 내비로 넘어가도 끊기지 않는다.
3. media.js  (카드 파일의 문장 구간, 긴 음성의 파형 막대 높이, 길이)

이미 있는 문장 파일은 건너뛴다(--force면 다시 만든다). 카드 파일과 media.js는 매번 다시 만든다.
실행: python3 tools/make_audio.py  (앱 폴더에서)"""
import json, subprocess, sys, os, tempfile, wave
import numpy as np

SAY = {'Min Gue': 'Min Gyoo', 'DL E&C': 'D L, E and C', 'Wonju': 'Wonjoo', 'Daelim': 'Deh-lim'}
SR = 22050
GAP_Q = 0.9   # 질문 뒤 쉼(초)
GAP_A = 0.6   # 답 문장 사이 쉼(초)
BARS = 48     # 긴 음성 파형 막대 수

data = json.loads(subprocess.run(['node', '-e', 'global.window={};require("./bundles.js");console.log(JSON.stringify(window.BUNDLES))'],
                                 capture_output=True, text=True, check=True).stdout)
force = '--force' in sys.argv


def decode(path, t):
    wav = f'{t}/d.wav'
    subprocess.run(['afconvert', '-f', 'WAVE', '-d', f'LEI16@{SR}', '-c', '1', path, wav], check=True)
    with wave.open(wav) as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768


def encode(pcm, out, t):
    wav = f'{t}/e.wav'
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(pcm, -1, 1) * 32767).astype(np.int16).tobytes())
    subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', wav, out], check=True)


def trim(pcm, thr=0.004):
    idx = np.where(np.abs(pcm) > thr)[0]
    if not len(idx): return pcm
    a, b = max(0, idx[0] - int(.03 * SR)), min(len(pcm), idx[-1] + int(.08 * SR))
    return pcm[a:b]


def peaks(pcm, n=BARS):
    chunks = np.array_split(pcm, n)
    v = np.array([np.sqrt(np.mean(c ** 2)) if len(c) else 0 for c in chunks])
    v = v / (v.max() or 1)
    return [round(float(x), 2) for x in np.clip(v ** .7, .06, 1)]


jobs = []
for b in data:
    jobs.append((b['rescue'], 'Samantha', 150))
    for it in b['items']:
        jobs.append((it['q'], 'Daniel', 165))
        jobs += [(x, 'Daniel', 165) for x in it['q'].get('alt', [])]
        jobs += [(a, 'Samantha', 150) for a in it['a']]
for s, _, _ in jobs:
    w = ''.join(x[0] + ' ' for x in s['w']).strip()
    assert w == s['en'], (w, s['en'])

media = {}
with tempfile.TemporaryDirectory() as t:
    for s, voice, rate in jobs:
        out = f"audio/{s['id']}.m4a"
        if os.path.exists(out) and not force: continue
        text = s['en']
        for a, b in SAY.items(): text = text.replace(a, b)
        aiff = f'{t}/x.aiff'
        subprocess.run(['say', '-v', voice, '-r', str(rate), '-o', aiff, text], check=True)
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', aiff, out], check=True)
        print('made', out)

    for b in data:
        for it in b['items']:
            ids = [it['q']['id']] + [a['id'] for a in it['a']]
            parts, segs, pos = [], [], 0.0
            for i, sid in enumerate(ids):
                pcm = trim(decode(f'audio/{sid}.m4a', t))
                if i: gap = GAP_Q if i == 1 else GAP_A; parts.append(np.zeros(int(gap * SR), np.float32)); pos += gap
                segs.append([sid, round(pos, 2), round(pos + len(pcm) / SR, 2)])
                parts.append(pcm); pos += len(pcm) / SR
            parts.append(np.zeros(int(.4 * SR), np.float32))
            out = f"audio/{it['q']['id']}-all.m4a"
            encode(np.concatenate(parts), out, t)
            media[out] = {'dur': round(pos + .4, 2), 'segs': segs}
            print('made', out)
        for l in b['long']:
            pcm = decode(l['file'], t)
            media[l['file']] = {'dur': round(len(pcm) / SR, 2), 'peaks': peaks(pcm)}

with open('media.js', 'w') as f:
    f.write('// tools/make_audio.py가 만든다. 손으로 고치지 않는다.\nwindow.MEDIA = ' + json.dumps(media, ensure_ascii=False) + ';\n')
print('media.js', len(media))
