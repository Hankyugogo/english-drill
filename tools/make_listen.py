"""듣기(listen.js)와 읽은 글(rdaily.js)의 음성을 만든다. 목소리는 tools/tts.py.

  l1s0.m4a  짧은 질문. 질문 → 응답 A, B, C
  l1t.m4a   긴 듣기(대화나 안내)
  r1a.m4a   읽은 글 소리. 짧은 지문 a, 긴 지문 b
  l1-re.m4a 푼 문제 다시 듣기(운전 중). 질문 → 신호음 → 4초 → 맞는 응답 → 한 번 더. 끝에 긴 듣기 한 번
  r1-re.m4a 읽은 글 이어 듣기(운전 중). 짧은 지문과 긴 지문

실행: ~/.cache/engdrill-venv/bin/python tools/make_listen.py [--warm] [id ...]   (앱 폴더에서. id가 없으면 전부)
  --warm은 소리만 뽑아 캐시에 둔다. 회를 나누어 두세 개를 함께 돌리면 빠르다. 그다음 --warm 없이 한 번 돌린다.
그다음 tools/make_audio.py 로 media.js(길이·파형)를 다시 만든다."""
import os, re, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from common import listen, reading
import tts
from tts import SR, sil, speak, beep, write_m4a

warm = '--warm' in sys.argv
want = [a for a in sys.argv[1:] if not a.startswith('--')]
E = lambda r, t: speak(r, t, 1.0)
K = lambda t: speak('K', t, 1.05)
NTH = ['첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열']


def sents(t):
    """문장마다 따로 읽힌다(긴 글을 한 번에 읽히면 틀린 곳을 못 잡는다)."""
    t = re.sub(r'\b(Mr|Ms)\. ', r'\1 ', t)
    return [x.strip() for x in re.split(r'(?<=[.!?])\s+(?=[A-Z"“])', t) if x.strip()]


def join(parts): return np.concatenate([p if isinstance(p, np.ndarray) else sil(p) for p in parts])


def talk(s):
    out = []; prev = None
    for role, text in s['t']['lines']:
        if prev: out.append(.55 if role != prev else .4)
        for i, x in enumerate(sents(text)): out += [.25, E(role, x)] if i else [E(role, x)]
        prev = role
    return join(out + [.4])


def passage(p, role):
    """이메일의 받는 사람·보내는 사람 줄은 읽지 않는다."""
    out = []
    for para in p['p']:
        if para.startswith(('To:', 'From:', 'Date:')): continue
        for line in para.split('\n'):
            for x in sents(line): out += [E(role, x), .4]
        out.append(.35)
    return join(out)


def save(w, name, kbps=64):
    if warm: return
    write_m4a(w, f'audio/{name}.m4a', kbps); print('%-7s %d:%02d' % (name, len(w) / SR // 60, len(w) / SR % 60))


for n, s in enumerate(listen()):
    if want and s['id'] not in want: continue
    ask, ans = s['v']
    re_ = [K(f'{NTH[n]} 번째 듣기에서 푼 문제입니다. 질문을 듣고 신호음이 나면 소리 내어 답하세요. 이어서 맞는 응답이 나옵니다.'), 1.2]
    for i, q in enumerate(s['s']):
        parts = [E(ask, q['q']), 1.0]
        for L, o in zip('ABC', q['o']): parts += [E(ans, L + '.'), .3, E(ans, o), .8]
        save(join(parts[:-1] + [.3]), f"{s['id']}s{i}")
        Q, A = E(ask, q['q']), E(ans, q['o'][q['c']])
        re_ += [Q, .4, beep(), 4.0, A, 1.2, Q, .6, A, 1.8]
    T = talk(s); save(T, s['id'] + 't')
    save(join(re_ + [K('이번에는 긴 듣기입니다.'), .8, T, 1.0, K('끝났습니다.'), 1.0]), s['id'] + '-re', 56)

for n, s in enumerate(reading()):
    if want and s['id'] not in want: continue
    a, b = passage(s['a'], 'W'), passage(s['b'], 'Q')
    save(a, s['id'] + 'a', 56); save(b, s['id'] + 'b', 56)
    save(join([K(f'{NTH[n]} 번째 회에서 읽은 글입니다. 먼저 짧은 지문입니다.'), .8, a, 1.0, K('이번에는 긴 지문입니다.'), .8, b, .6, K('끝났습니다.'), 1.0]), s['id'] + '-re', 56)
tts.report()
