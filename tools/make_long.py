"""긴 음성(운전 중 듣는 것)을 bundles.js에서 만든다. 목소리는 tools/tts.py.

  <id>-drill.m4a   따라 하기 → 혼자 말하기 → 질문에 답하기. 기본 문장만.
  <id>-drill2.m4a  묶음에 보강 문장(x:1)이 있을 때, 보강 문장만 다루는 드릴.
  <id>-mine.m4a    질문과 답 전체. 천천히 한 번, 보통 속도로 한 번.
  <id>-mock.m4a    모의 면접. 질문 → 신호음 → 30초 침묵. 두 바퀴(둘째는 다르게 묻고 순서를 섞는다).
  <id>-fresh.m4a   묶음에 fresh가 있을 때. 카드에 없는 질문 → 20초 답하기 → 예시 답.

kind가 "sum"인 묶음(듣고 요약)은 드릴과 모의 면접이 다르다.
  <id>-sum1.m4a, -sum2.m4a  이야기 → 30초 요약 → 예시 요약 → 한 번 더 듣고 25초 → 예시 요약 → 이어지는 질문 → 20초 → 예시 답.
  <id>-mock.m4a             이야기를 한 번만 듣고 40초 요약, 이어지는 질문에 25초. 예시 답은 없다.
kind가 "pic"인 묶음(그림·도표)은 드릴과 내가 할 말만 만든다(그림 없이 하는 모의 면접은 뜻이 없다).

묶음에 둘 수 있는 값: unit("상황"이면 드릴에서 번호 뒤에 tag를 읽어 준다), askKo(드릴의 답하기 안내),
mockSec(모의 면접 답 시간), mockKo(모의 면접 안내), fixed(둘째 바퀴도 순서를 섞지 않고 맺음말을 뺀다),
freshSec·freshKo(처음 듣는 질문의 답 시간과 안내), drillKo(드릴 첫 안내). 질문의 p는 여러 문장으로 된 지문, 카드의 f는 이어지는 질문과 답이다.
질문이나 alt의 after는 모의 면접에서 답 시간 뒤에 면접관이 하는 말이다(되물으면 다시 말해 주는 흐름).

실행: ~/.cache/engdrill-venv/bin/python tools/make_long.py [묶음 id]   (앱 폴더에서. id가 없으면 마지막 묶음)
그다음 tools/make_audio.py 로 media.js(파형·길이)를 다시 만든다."""
import os, random, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from common import bundles
import tts
from tts import SR, KNUM, speak, write_m4a

data = bundles()
B = next((b for b in data if b['id'] == sys.argv[1]), None) if len(sys.argv) > 1 else data[-1]
assert B, '묶음 id 없음'
bid = B['id']
ANSWER_SEC = B.get('mockSec', 30)

A = lambda t, s=.92: speak('A', t, s)     # 내 답
Q = lambda t: speak('Q', t, 1.05)          # 면접관
QL = lambda t, s=1.05: tts.speak_long('Q', t, s)   # 면접관이 읽는 지문
K = lambda t: speak('K', t, 1.05)          # 한국어 안내


class Track:
    def __init__(self): self.p = []; self.n = 0; self.log = []
    def put(self, w): self.p.append(w); self.n += len(w)
    def sil(self, s): self.put(tts.sil(s))
    def add(self, w, gap=.6): self.put(w); self.sil(gap)
    def beep(self, hz=660): self.put(tts.beep(hz))
    def mark(self, t): self.log.append((self.n / SR, t))
    def turn(self, sec): self.sil(.4); self.beep(); self.sil(sec); self.beep(440); self.sil(.7)   # 내가 말할 차례
    def write(self, out):
        write_m4a(np.concatenate(self.p), out, 56)
        for s, t in self.log: print('  %d:%02d %s' % (s // 60, s % 60, t))
        print('%s  %d:%02d' % (out, self.n / SR // 60, self.n / SR % 60))


ln = lambda w: len(w) / SR
items = B['items']
boost = any(a.get('x') for it in items for a in it['a'])


# ---------- 드릴 ----------
def drill(only_new):
    """only_new: 보강 문장(x:1)만 익히고, 답하기에서는 문장 전체를 잇는다. 아니면 기본 문장만."""
    ko = dict(intro=B.get('drillKo', '영어 말하기 드릴입니다. 화면은 보지 않아도 됩니다. 영어가 나오면 바로 소리 내어 따라 하세요. 한국어 뒤에 신호음이 나면 혼자 영어로 말하세요.'),
              boost='보강 드릴입니다. 아는 문장 뒤에 이어 붙일 새 문장을 익힙니다.',
              ask=B.get('askKo', '이제 질문을 듣고, 아는 문장부터 끝까지 이어서 답하세요.'), end='끝났습니다.')
    head = lambda n, it: K(f"{KNUM[n]} 번. {it['tag']}.") if B.get('unit') else K(f'질문 {KNUM[n]} 번.')
    t = Track(); t.mark('안내'); t.add(K(ko['intro']), 1)
    if only_new: t.add(K(ko['boost']), 1)
    for n, it in enumerate(items, 1):
        new = [a for a in it['a'] if bool(a.get('x')) == only_new]
        if not new: continue
        whole = it['a'] if only_new else new
        t.mark(f"{n}: {it['q']['en']}"); t.add(head(n, it)); t.add(Q(it['q']['en']), 1)
        for a in new:
            E = A(a['en']); t.add(K(a['ko']))
            for _ in range(2): t.add(E, ln(E) * 1.4 + 1)
            t.add(K(a['ko']), .3); t.beep(); t.sil(ln(E) * 1.5 + 2.5); t.add(E, ln(E) * 1.2 + 1)
        t.add(K(ko['ask'])); t.add(Q(it['q']['en']), .3); t.beep(); t.sil(4 + 4.5 * len(whole))
        for a in whole: t.add(A(a['en']), .5)
        t.sil(1.5)
    t.add(K(ko['end']), 1)
    t.write(f"audio/{bid}-{'drill2' if only_new else 'drill'}.m4a")


# ---------- 내가 할 말 ----------
def mine():
    ko = dict(slow='질문과 내가 할 말입니다. 먼저 천천히 듣습니다. 들으면서 같이 말해 보세요.', norm='이번에는 보통 속도입니다.', end='끝났습니다.')
    t = Track()
    for name, speed, gap in (('slow', .82, 1.0), ('norm', 1.0, .5)):
        t.mark(ko[name][:12]); t.add(K(ko[name]), 1)
        for it in items:
            t.add(QL(it['q']['en']) if it['q'].get('p') else Q(it['q']['en']), .9)
            for a in it['a']: t.add(A(a['en'], speed), gap)
            if it.get('f'):
                t.sil(.6); t.add(Q(it['f']['q']['en']), .9)
                for a in it['f']['a']: t.add(A(a['en'], speed), gap)
            t.sil(1.2)
    t.add(K(ko['end']), 1)
    t.write(f'audio/{bid}-mine.m4a')


# ---------- 모의 면접 ----------
def mock():
    ko = dict(second='두 번째 바퀴입니다. 묻는 말과 순서가 바뀝니다.', end='모의 면접이 끝났습니다.')
    hello, bye = "Hello. Thank you for coming today. Let's get started.", "That's all for today. Thank you for your time."
    acks = ('Okay.', 'I see.', 'Thank you.', 'All right.')
    # 첫 바퀴는 실제 흐름대로: 꼬리 질문(tag)은 앞 질문 바로 뒤에 온다.
    by = {it['q']['id']: it for it in items}
    order1 = [by[f'{bid}-q{n}'] for n in (1, 5, 6, 2, 3, 4, 7)] if bid == 'b1' else items
    order2 = items[:]
    if not B.get('fixed'): random.Random(bid).shuffle(order2)
    altq = lambda it: (it['q'].get('alt') or [it['q']])[0]
    t = Track(); t.mark('안내')
    if B.get('mockKo'): t.add(K(B['mockKo']), 1.2)
    else:
        t.add(K(f'모의 면접입니다. 질문이 끝나고 신호음이 나면 영어로 답하세요. 낮은 신호음이 나면 답을 마칩니다. 막히면 이 말부터 하세요.'), .5)
        t.add(A('Let me think for a second.'), 1.2)
    for r, (order, src) in enumerate(((order1, lambda it: it['q']), (order2, altq))):
        t.mark(f'{r + 1}바퀴')
        if r: t.add(K(ko['second']), 1.2)
        t.add(Q(hello), 1.2)
        for i, it in enumerate(order):
            q = src(it)
            t.add(Q(q['en']), .4); t.beep(); t.sil(ANSWER_SEC); t.beep(440); t.sil(.6)
            if q.get('after') and q.get('reply'):   # 되물은 뒤 쉬운 말로 다시 묻는다. 이번에는 내용으로 답한다.
                t.add(Q(q['after']), .4); t.beep(); t.sil(15); t.beep(440); t.sil(.6); t.add(Q(acks[(i + r) % len(acks)]), .9)
            else: t.add(Q(q.get('after') or acks[(i + r) % len(acks)]), .9)
        if not B.get('fixed'): t.add(Q(bye), 1.5)
        else: t.sil(1.5)
    t.add(K(ko['end']), 1)
    t.write(f'audio/{bid}-mock.m4a')


# ---------- 처음 듣는 질문 ----------
def fresh():
    """카드에 없는 질문에 틀로 답한다. 질문 → 신호음 → 20초 → 낮은 신호음 → 예시 답."""
    t = Track(); t.mark('안내')
    t.add(K(B.get('freshKo', '처음 듣는 질문입니다. 외운 답은 없습니다. 신호음이 나면, 답, 이유, 예, 세 문장으로 말하세요. 낮은 신호음 뒤에 예시 답이 나옵니다. 못 알아들었으면 영어로 되물으세요.')), 1.2)
    for n, f in enumerate(B['fresh'], 1):
        t.mark(f"{n}: {f['q']}")
        t.add(Q(f['q']), .4); t.beep(); t.sil(B.get('freshSec', 20)); t.beep(440); t.sil(.7)
        for a in f['a']: t.add(A(a, .95), .5)
        t.sil(1.5)
    t.add(K('끝났습니다.'), 1)
    t.write(f'audio/{bid}-fresh.m4a')


# ---------- 듣고 요약 ----------
STARTS = ("It's about", 'The problem was that', 'In the end,')
def sum_drill(no, part):
    t = Track(); t.mark('안내')
    t.add(K('듣고 요약하는 드릴입니다. 이야기를 듣고, 신호음이 나면 세 문장으로 요약하세요. 낮은 신호음 뒤에 예시 요약이 나옵니다.'), .8)
    t.add(K('요약은 이 세 마디로 시작합니다.'), .5)
    for x in STARTS: t.add(A(x), .7)
    if no == 1:
        t.add(K('누구 이야기인지, 무슨 문제가 있었는지, 어떻게 끝났는지 순서입니다. 안내나 공지는 둘째와 셋째를 이렇게 바꿉니다.'), .5)
        for x in ('The main point is that', 'So,'): t.add(A(x), .7)
    t.sil(.6)
    for n, it in part:
        t.mark(f"{n}: {it['tag']}")
        def passage(): t.add(QL(it['q']['en']), .5)
        def model():
            for a in it['a']: t.add(A(a['en']), .5)
        t.add(K(f'{KNUM[n]} 번 이야기입니다.'), .8)
        passage(); t.add(K('요약하세요.'), 0); t.turn(30); model(); t.sil(1)
        t.add(K('한 번 더 듣고 다시 요약하세요.'), .8)
        passage(); t.turn(25); model(); t.sil(1)
        if it.get('f'):
            t.add(K('이어지는 질문입니다.'), .5); t.put(Q(it['f']['q']['en'])); t.turn(20)
            for a in it['f']['a']: t.add(A(a['en']), .5)
        t.sil(1.8)
    t.add(K('끝났습니다.'), 1)
    t.write(f'audio/{bid}-sum{no}.m4a')


def sum_mock():
    order = items[:]; random.Random(bid).shuffle(order)
    t = Track(); t.mark('안내')
    t.add(K('모의 요약입니다. 이야기는 한 번만 나옵니다. 신호음이 나면 세 문장으로 요약하고, 이어지는 질문에도 답하세요. 예시 답은 나오지 않습니다.'), 1.2)
    t.add(Q("Hello. I will read some short stories. Listen carefully, and then summarize each one."), 1.2)
    acks = ('Okay.', 'I see.', 'Thank you.', 'All right.')
    for i, it in enumerate(order):
        t.mark(it['tag'])
        t.add(tts.speak_long('Q', it['q']['en'], 1.1), .8)
        t.put(Q('Please summarize the story.')); t.turn(40)
        if it.get('f'): t.put(Q(it['f']['q']['en'])); t.turn(25)
        t.add(Q(acks[i % len(acks)]), 1.2)
    t.add(Q("That's all for today. Thank you for your time."), 1.5)
    t.add(K('모의 요약이 끝났습니다.'), 1)
    t.write(f'audio/{bid}-mock.m4a')


kind = B.get('kind')
if kind == 'sum':
    h = (len(items) + 1) // 2; num = list(enumerate(items, 1))
    sum_drill(1, num[:h]); sum_drill(2, num[h:]); mine(); sum_mock()
else:
    if any(not a.get('x') for it in items for a in it['a']): drill(False)
    if boost: drill(True)
    mine()
    if kind != 'pic': mock()
    if B.get('fresh'): fresh()
tts.report()
