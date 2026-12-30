"""출근길 이어 듣기를 daily.js에서 만든다. 한 회가 파일 하나다(내비로 넘어가도 끊기지 않게).

  몸풀기  2묶음 상황 4개. 면접관 말 → 신호음 → 6초 → 그 상황의 표현.
  복습    1묶음 질문 전부(면접에서 가장 확실히 나오는 것), 3묶음 질문 5개. 질문 → 신호음 → 답할 시간 → 낮은 신호음 → 내 답.
          6회부터는 1묶음 3개, 3묶음 4개로 줄이고 요약 지문을 4개로 늘린다.
          짝수 회는 다르게 묻는 말(alt)로 묻는다. 무엇이 들어가는지는 회차 번호로 돌린다.
  새 질문 daily.js의 fresh. 질문 → 신호음 → 20초 → 낮은 신호음 → 예시 답.
  요약    daily.js의 sum. 지문 → 25초 → 예시 요약 → 지문 한 번 더 → 20초 → 예시 요약.

실행: ~/.cache/engdrill-venv/bin/python tools/make_daily.py [id ...]   (앱 폴더에서. id가 없으면 전부)
그다음 tools/make_audio.py 로 media.js(파형·길이)를 다시 만든다."""
import os, re, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from common import bundles, daily
import tts
from tts import SR, speak, write_m4a

BY = {b['id']: b for b in bundles()}
DAILY = daily()
ORD = ['첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열']
A = lambda t, s=.95: speak('A', t, s)
Q = lambda t, s=1.05: speak('Q', t, s)
K = lambda t: speak('K', t, 1.05)
ln = lambda w: len(w) / SR


class Track:
    def __init__(self): self.p = []; self.n = 0; self.log = []
    def put(self, w): self.p.append(w); self.n += len(w)
    def sil(self, s): self.put(tts.sil(s))
    def add(self, w, gap=.6): self.put(w); self.sil(gap)
    def beep(self, hz=660): self.put(tts.beep(hz))
    def mark(self, t): self.log.append((self.n / SR, t))
    def turn(self, sec): self.sil(.4); self.beep(); self.sil(sec); self.beep(440); self.sil(.7)   # 내가 말할 차례


def pick(items, n, k):
    """n회차에 items에서 k개. 회마다 k개씩 밀려서 돌고, 카드 순서대로 낸다."""
    s = (n - 1) * k
    return [items[i] for i in sorted({(s + j) % len(items) for j in range(k)})]


def build(n, D):
    alt = n % 2 == 0
    ask = lambda it: ((it['q'].get('alt') or [it['q']])[0] if alt else it['q'])['en']
    t = Track(); t.mark('안내')
    t.add(K(f'{ORD[n - 1]} 번째 출근길 이어 듣기입니다. 몸풀기, 복습, 새 질문, 짧은 요약 순서로 이어집니다. 신호음이 나면 소리 내어 영어로 말하고, 낮은 신호음이 나면 멈추세요.'), 1.2)

    t.mark('몸풀기'); t.add(K('몸풀기입니다. 면접관의 말을 듣고, 그 상황에 쓰는 표현을 말하세요.'), 1)
    for it in pick(BY['b2']['items'], n, 4):
        t.add(K(it['tag'] + '.'), .4); t.put(Q(ask(it))); t.turn(6)
        for a in it['a']: t.add(A(a['en']), .5)
        t.sil(1)

    t.mark('복습'); t.add(K('복습입니다. 질문을 듣고, 아는 문장을 끝까지 이어서 답하세요.'), 1)
    # 6회부터는 복습을 줄인다(1묶음 3개, 3묶음 4개). 줄인 시간은 요약 지문 하나를 더 듣는 데 쓴다.
    for it in (BY['b1']['items'] + pick(BY['b3']['items'], n, 5) if n <= 5 else pick(BY['b1']['items'], n, 3) + pick(BY['b3']['items'], n, 4)):
        t.put(Q(ask(it))); t.turn(4 + 4.5 * len(it['a']))
        for a in it['a']: t.add(A(a['en']), .5)
        t.sil(1.2)

    t.mark('새 질문'); t.add(K('새 질문입니다. 외운 답은 없습니다. 답과 이유를 두 문장으로 말하세요. 낮은 신호음 뒤에 예시 답이 나옵니다. 못 알아들었으면 영어로 되물으세요.'), .8)
    if D.get('start'): t.add(K('오늘 질문은 이 말로 답을 시작하면 됩니다.'), .4); t.add(A(D['start']), .8)
    for f in D['fresh']:
        t.put(Q(f['q'])); t.turn(20)
        for a in f['a']: t.add(A(a), .5)
        t.sil(1.5)

    t.mark('요약'); t.add(K('짧은 요약입니다. 이야기를 듣고 두 문장으로 요약하세요. 첫 문장은 이렇게 시작합니다.'), .4)
    t.add(A("It's about"), .6); t.add(K('둘째 문장은 결과나 요점을 말합니다.'), 1)
    speed = 1.0 if n <= 3 else 1.05
    for i, s in enumerate(D['sum']):
        def passage():
            for x in re.split(r'(?<=[.!?])\s+', s['p']): t.add(Q(x, speed), .45)
        def model():
            for x in s['s']: t.add(A(x), .5)
        t.mark(f'이야기 {i + 1}'); t.add(K(f'{ORD[i]} 번째 이야기입니다.'), .8)
        passage(); t.add(K('요약하세요.'), 0); t.turn(25); model(); t.sil(1)
        t.add(K('한 번 더 듣고 다시 요약하세요.'), .8)
        passage(); t.turn(20); model(); t.sil(1.5)

    t.add(K('끝났습니다. 수고하셨습니다.'), 1.5)
    out = f"audio/{D['id']}.m4a"
    write_m4a(np.concatenate(t.p), out, 56)
    for s, x in t.log: print('  %d:%02d %s' % (s // 60, s % 60, x))
    print('%s  %d:%02d' % (out, t.n / SR // 60, t.n / SR % 60))


want = sys.argv[1:]
for n, D in enumerate(DAILY, 1):
    if not want or D['id'] in want: build(n, D)
tts.report()
