"""모의 SPA 음성을 tools/spa.json에서 만든다. 면접관은 드릴보다 조금 빠르게 말한다. 목소리는 tools/tts.py.
질문 → 신호음 → 답할 시간 → 낮은 신호음. 지문은 두 번 읽는다.
실행: ~/.cache/engdrill-venv/bin/python tools/make_spa.py spa1   (앱 폴더에서) → audio/spa1.m4a"""
import json, os, re, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import tts
from tts import SR, speak, write_m4a

sid = sys.argv[1]
S = json.load(open(os.path.join(os.path.dirname(__file__), 'spa.json')))[sid]
p = []; marks = []
pos = lambda: round(sum(len(x) for x in p) / SR, 1)
sil = lambda s: p.append(tts.sil(s))

p.append(speak('K', S['intro'], 1.05)); sil(1.5)
prev = None; qn = 0
for st in S['steps']:
    if st.get('pic'): marks.append({'pic': st['pic'], 'ask': pos()})   # 이때부터 화면에 그림을 보여 준다
    if 'say' in st: p.append(speak('Q', st['say'], 1.1)); sil(1.0)
    elif 'passage' in st:
        txt = prev if st['passage'] == '@prev' else st['passage']; prev = txt
        # 지문은 문장마다 따로 읽어 대조한다(긴 글을 한 번에 읽히면 틀린 곳을 못 잡는다).
        for s in re.split(r'(?<=[.!?])\s+', txt.replace('Mr. ', 'Mr ')): p.append(speak('Q', s, 1.05)); sil(.45)
        sil(1.2)
    else:
        qn += 1; marks.append({'n': qn, 'part': st['part'], 'q': st['q'], 'ask': pos()})
        p.append(speak('Q', st['q'], 1.1)); sil(.4); p.append(tts.beep(660))
        marks[-1]['from'] = pos(); sil(st['sec']); marks[-1]['to'] = pos()
        p.append(tts.beep(440)); sil(1.0)
p.append(speak('K', S['outro'], 1.05)); sil(1)
write_m4a(np.concatenate(p), f'audio/{sid}.m4a', 56)
json.dump(marks, open(f'tools/{sid}-marks.json', 'w'), ensure_ascii=False, indent=1)
print(f'audio/{sid}.m4a  %d:%02d' % (pos() // 60, pos() % 60))
for m in marks:
    if 'n' in m: print('  %d:%02d 질문 %d (과제 %d)' % (m['ask'] // 60, m['ask'] % 60, m['n'], m['part']))
    else: print('  %d:%02d 그림 %s' % (m['ask'] // 60, m['ask'] % 60, m['pic']))
tts.report()
