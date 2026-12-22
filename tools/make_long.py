"""긴 음성(운전 중 듣는 것)을 bundles.js에서 만든다. macOS say와 afconvert 사용.

  <id>-drill.m4a   따라 하기 → 혼자 말하기 → 질문에 답하기. 묶음에 보강 문장(x:1)이 있으면
                   보강 문장만 다루고 <id>-drill2.m4a로 쓴다(기본 드릴은 그대로 둔다).
  <id>-mine.m4a    질문과 답 전체. 천천히 한 번, 보통 속도로 한 번.
  <id>-mock.m4a    모의 면접. 질문 → 신호음 → 30초 침묵. 두 바퀴(둘째는 다르게 묻고 순서를 섞는다).

묶음에 둘 수 있는 값: unit("상황"이면 드릴에서 번호 뒤에 tag를 읽어 준다), askKo(드릴의 답하기 안내),
mockSec(모의 면접 답 시간), mockKo(모의 면접 안내), fixed(둘째 바퀴도 순서를 섞지 않고 맺음말을 뺀다).
질문이나 alt의 after는 모의 면접에서 답 시간 뒤에 면접관이 하는 말이다(되물으면 다시 말해 주는 흐름).

실행: python3 tools/make_long.py [묶음 id]   (앱 폴더에서. id가 없으면 마지막 묶음)
그다음 python3 tools/make_audio.py 로 media.js(파형·길이)를 다시 만든다."""
import array, math, os, random, subprocess, sys, tempfile, wave
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(__file__))
from common import spoken, bundles

R = 22050
data = bundles()
B = next((b for b in data if b['id'] == sys.argv[1]), None) if len(sys.argv) > 1 else data[-1]
assert B, '묶음 id 없음'
bid = B['id']
ANSWER_SEC = B.get('mockSec', 30)
T = tempfile.mkdtemp()
cache = {}


def A(t, r=140): return ('Samantha', spoken(t), r)     # 답
def Q(t): return ('Daniel', spoken(t), 165)             # 면접관
def K(t): return ('Yuna', t, 180)                       # 안내


def synth(job):
    i, (v, t, r) = job
    f = f'{T}/{i}.wav'
    subprocess.run(['say', '-v', v, '-r', str(r), '-o', f, f'--data-format=LEI16@{R}', t], check=True)
    w = wave.open(f); assert (w.getframerate(), w.getnchannels()) == (R, 1)
    d = array.array('h', w.readframes(w.getnframes()))
    n = [j for j, s in enumerate(d) if abs(s) > 200]; assert n and n[-1] - n[0] > R * .25, t
    return (v, t, r), d[max(0, n[0] - 800):n[-1] + 1500]


def need(keys):
    todo = [k for k in dict.fromkeys(keys) if k not in cache]
    with ThreadPoolExecutor(4) as p: cache.update(p.map(synth, enumerate(todo, len(cache))))


class Track:
    def __init__(self): self.o = array.array('h'); self.log = []
    def sil(self, s): self.o.extend(array.array('h', [0] * int(s * R)))
    def add(self, k, gap=.6): self.o.extend(cache[k]); self.sil(gap)
    def beep(self, hz=660):
        m = int(R * .18)
        self.o.extend(array.array('h', [int(5000 * math.sin(2 * math.pi * hz * i / R) * min(1, i / 400, (m - i) / 400)) for i in range(m)]))
    def mark(self, t): self.log.append((len(self.o) / R, t))
    def write(self, out):
        f = f'{T}/o.wav'; x = wave.open(f, 'wb'); x.setnchannels(1); x.setsampwidth(2); x.setframerate(R); x.writeframes(self.o.tobytes()); x.close()
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '48000', f, out], check=True)
        n = len(self.o) / R
        for s, t in self.log: print('  %d:%02d %s' % (s // 60, s % 60, t))
        print('%s  %d:%02d' % (out, n // 60, n % 60))


ln = lambda k: len(cache[k]) / R
items = B['items']
boost = any(a.get('x') for it in items for a in it['a'])

# ---------- 드릴 ----------
def drill():
    ko = dict(intro='영어 말하기 드릴입니다. 화면은 보지 않아도 됩니다. 영어가 나오면 바로 소리 내어 따라 하세요. 한국어 뒤에 신호음이 나면 혼자 영어로 말하세요.',
              boost='보강 드릴입니다. 아는 문장 뒤에 이어 붙일 새 문장을 익힙니다.',
              ask=B.get('askKo', '이제 질문을 듣고, 아는 문장부터 끝까지 이어서 답하세요.'), end='끝났습니다.')
    head = lambda n, it: K(f"{n}번. {it['tag']}.") if B.get('unit') else K(f'질문 {n}번.')
    keys = [K(v) for v in ko.values()]
    for n, it in enumerate(items, 1):
        keys += [head(n, it), Q(it['q']['en'])]
        for a in it['a']: keys += [K(a['ko']), A(a['en'])]
    need(keys)
    t = Track(); t.mark('안내'); t.add(K(ko['intro']), 1)
    if boost: t.add(K(ko['boost']), 1)
    for n, it in enumerate(items, 1):
        new = [a for a in it['a'] if a.get('x')] if boost else it['a']
        if not new: continue
        t.mark(f"{n}: {it['q']['en']}"); t.add(head(n, it)); t.add(Q(it['q']['en']), 1)
        for a in new:
            E = A(a['en']); t.add(K(a['ko']))
            for _ in range(2): t.add(E, ln(E) * 1.4 + 1)
            t.add(K(a['ko']), .3); t.beep(); t.sil(ln(E) * 1.5 + 2.5); t.add(E, ln(E) * 1.2 + 1)
        t.add(K(ko['ask'])); t.add(Q(it['q']['en']), .3); t.beep(); t.sil(4 + 4.5 * len(it['a']))
        for a in it['a']: t.add(A(a['en']), .5)
        t.sil(1.5)
    t.add(K(ko['end']), 1)
    t.write(f"audio/{bid}-{'drill2' if boost else 'drill'}.m4a")


# ---------- 내가 할 말 ----------
def mine():
    ko = dict(slow='질문과 내가 할 말입니다. 먼저 천천히 듣습니다. 들으면서 같이 말해 보세요.', norm='이번에는 보통 속도입니다.', end='끝났습니다.')
    keys = [K(v) for v in ko.values()]
    for it in items:
        keys.append(Q(it['q']['en']))
        for a in it['a']: keys += [A(a['en'], 130), A(a['en'], 160)]
    need(keys)
    t = Track()
    for name, rate, gap in (('slow', 130, 1.0), ('norm', 160, .5)):
        t.mark(ko[name][:12]); t.add(K(ko[name]), 1)
        for it in items:
            t.add(Q(it['q']['en']), .9)
            for a in it['a']: t.add(A(a['en'], rate), gap)
            t.sil(1.2)
    t.add(K(ko['end']), 1)
    t.write(f'audio/{bid}-mine.m4a')


# ---------- 모의 면접 ----------
def mock():
    ko = dict(intro=B.get('mockKo') or f'모의 면접입니다. 질문이 끝나고 신호음이 나면 {ANSWER_SEC}초 동안 영어로 답하세요. 낮은 신호음이 나면 답을 마칩니다. 막히면, Let me think for a second, 부터 말하세요.',
              second='두 번째 바퀴입니다. 묻는 말과 순서가 바뀝니다.', end='모의 면접이 끝났습니다.')
    hello, bye = Q("Hello. Thank you for coming today. Let's get started."), Q("That's all for today. Thank you for your time.")
    acks = [Q(x) for x in ('Okay.', 'I see.', 'Thank you.', 'All right.')]
    # 첫 바퀴는 실제 흐름대로: 꼬리 질문(tag)은 앞 질문 바로 뒤에 온다.
    by = {it['q']['id']: it for it in items}
    order1 = [by[f'{bid}-q{n}'] for n in (1, 5, 6, 2, 3, 4, 7)] if bid == 'b1' else items
    rnd = random.Random(bid); order2 = items[:]
    if not B.get('fixed'): rnd.shuffle(order2)
    altq = lambda it: (it['q'].get('alt') or [it['q']])[0]
    alt = lambda it: altq(it)['en']
    afters = [x['after'] for it in items for x in (it['q'], altq(it)) if x.get('after')]
    keys = [K(v) for v in ko.values()] + [hello, bye] + acks + [Q(x) for x in afters]
    keys += [Q(it['q']['en']) for it in items] + [Q(alt(it)) for it in items]
    need(keys)
    t = Track(); t.mark('안내'); t.add(K(ko['intro']), 1.2)
    for r, (order, text, src) in enumerate(((order1, lambda it: it['q']['en'], lambda it: it['q']), (order2, alt, altq))):
        t.mark(f'{r + 1}바퀴')
        if r: t.add(K(ko['second']), 1.2)
        t.add(hello, 1.2)
        for i, it in enumerate(order):
            t.add(Q(text(it)), .4); t.beep(); t.sil(ANSWER_SEC); t.beep(440); t.sil(.6)
            aft = src(it).get('after')
            t.add(Q(aft) if aft else acks[(i + r) % len(acks)], .9)
        if not B.get('fixed'): t.add(bye, 1.5)
        else: t.sil(1.5)
    t.add(K(ko['end']), 1)
    t.write(f'audio/{bid}-mock.m4a')


drill(); mine(); mock()
