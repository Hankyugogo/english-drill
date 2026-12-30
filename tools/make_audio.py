"""bundles.js에서 문장별 소리와 media.js를 만든다. 목소리는 tools/tts.py.

1. 문장마다 audio/<id>.m4a  (질문은 면접관, 답은 내 답 목소리)
2. 질문 카드마다 audio/<질문id>-all.m4a  (질문과 답을 한 파일로 이어 붙임)
   한 파일이라 화면이 꺼지거나 내비로 넘어가도 끊기지 않는다.
3. media.js  (카드 파일의 문장 구간, 긴 음성의 파형 막대 높이, 길이)

긴 음성(드릴·모의 면접)은 tools/make_long.py가 만든다. 그쪽을 먼저 돌린다.
실행: ~/.cache/engdrill-venv/bin/python tools/make_audio.py  (앱 폴더에서)"""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from common import bundles, daily, listen, reading, mocks
import tts
from tts import SR, speak, speak_long, sil, write_m4a

GAP_Q = 0.9   # 질문 뒤 쉼(초)
GAP_A = 0.6   # 답 문장 사이 쉼(초)
BARS = 48     # 긴 음성 파형 막대 수
A_SPEED, Q_SPEED = .92, 1.05

data = bundles()


def decode(path):
    wav = tempfile.mktemp(suffix='.wav')
    subprocess.run(['afconvert', '-f', 'WAVE', '-d', f'LEI16@{SR}', '-c', '1', path, wav], check=True)
    with wave.open(wav) as w: pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    os.remove(wav); return pcm


def peaks(pcm, n=BARS):
    v = np.array([np.sqrt(np.mean(c ** 2)) if len(c) else 0 for c in np.array_split(pcm, n)])
    v = v / (v.max() or 1)
    return [round(float(x), 2) for x in np.clip(v ** .7, .06, 1)]


jobs = []
for b in data:
    if b.get('rescue'): jobs.append((b['rescue'], 'A', A_SPEED))
    for it in b['items']:
        jobs.append((it['q'], 'Q', Q_SPEED))
        jobs += [(x, 'Q', Q_SPEED) for x in it['q'].get('alt', [])]
        jobs += [(a, 'A', A_SPEED) for a in it['a']]
        if it.get('f'):   # 이어지는 질문과 그 답(듣고 요약, 그림 묶음)
            jobs.append((it['f']['q'], 'Q', Q_SPEED)); jobs += [(a, 'A', A_SPEED) for a in it['f']['a']]
for s, _, _ in jobs:
    w = ''.join(x[0] + ' ' for x in s['w']).strip()
    assert w == s['en'], (w, s['en'])

clip = {}
for s, role, speed in jobs:
    clip[s['id']] = speak_long(role, s['en'], speed) if s.get('p') else speak(role, s['en'], speed)   # p: 여러 문장으로 된 지문
    write_m4a(clip[s['id']], f"audio/{s['id']}.m4a")
print('문장', len(jobs))

media = {}
for b in data:
    for it in b['items']:
        ids = [it['q']['id']] + [a['id'] for a in it['a']]
        parts, segs, pos = [], [], 0.0
        for i, sid in enumerate(ids):
            if i: gap = GAP_Q if i == 1 else GAP_A; parts.append(sil(gap)); pos += gap
            segs.append([sid, round(pos, 2), round(pos + len(clip[sid]) / SR, 2)])
            parts.append(clip[sid]); pos += len(clip[sid]) / SR
        parts.append(sil(.4))
        out = f"audio/{it['q']['id']}-all.m4a"
        write_m4a(np.concatenate(parts), out)
        media[out] = {'dur': round(pos + .4, 2), 'segs': segs}
    for l in b['long']:
        pcm = decode(l['file'])
        media[l['file']] = {'dur': round(len(pcm) / SR, 2), 'peaks': peaks(pcm)}
for m in mocks():   # 모의시험(tools/make_spa.py가 만든 것). 그림이 나오는 때를 함께 적는다
    f = f"audio/{m['id']}.m4a"
    if not os.path.exists(f): continue
    pcm = decode(f); media[f] = {'dur': round(len(pcm) / SR, 2), 'peaks': peaks(pcm)}
    marks = f"tools/{m['id']}-marks.json"
    pics = [[x['ask'], x['pic']] for x in (json.load(open(marks)) if os.path.exists(marks) else []) if x.get('pic')]
    if pics: media[f]['pic'] = pics
for d in daily():   # 출근길 이어 듣기(tools/make_daily.py가 만든 것)
    f = f"audio/{d['id']}.m4a"
    if os.path.exists(f): pcm = decode(f); media[f] = {'dur': round(len(pcm) / SR, 2), 'peaks': peaks(pcm)}
for s in listen() + reading():   # 듣기와 읽은 글(tools/make_listen.py가 만든 것). 다시 듣기만 음성 목록에 나오므로 파형을 넣는다
    short = [f"{s['id']}s{i}" for i in range(len(s['s']))] + [s['id'] + 't'] if 's' in s else [s['id'] + 'a', s['id'] + 'b']
    for n in short + [s['id'] + '-re']:
        f = f'audio/{n}.m4a'
        if os.path.exists(f): pcm = decode(f); media[f] = {'dur': round(len(pcm) / SR, 2), **({'peaks': peaks(pcm)} if n.endswith('-re') else {})}

with open('media.js', 'w') as f:
    f.write('// tools/make_audio.py가 만든다. 손으로 고치지 않는다.\nwindow.MEDIA = ' + json.dumps(media, ensure_ascii=False) + ';\n')
print('media.js', len(media))
tts.report()
