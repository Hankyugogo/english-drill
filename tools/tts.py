"""음성 합성 공통. Supertonic 3(슈퍼톤 공개 모델)을 맥 안에서 돌린다. 문장이 밖으로 나가지 않는다.

실행 환경: ~/.cache/engdrill-venv/bin/python (supertonic, mlx-whisper, numpy, soundfile)
  설치: ~/.cache/engdrill-venv/bin/pip install supertonic soundfile mlx-whisper

역할별 목소리(2026-12-23, 10개를 재서 고름: 읽기 정확도, 받아쓰기 확신도, 도로 소음 속 정확도)
  A 내 답      F1  영어
  Q 면접관     M1  영어
  K 한국어 안내 M5  한국어
  W, N 듣기 연습에 섞는 다른 여자·남자 목소리(F3, M4)  영어

합성한 소리는 문장마다 받아쓰기(mlx-whisper)로 대조한다. 틀리면 다시 뽑고, 끝까지 안 맞으면 PROBLEMS에 남긴다.
같은 문장은 ~/.cache/engdrill-tts 에 두고 다시 쓴다."""
import difflib, hashlib, json, os, re, subprocess, tempfile, wave
import numpy as np

SR = 44100
MODEL = 'supertonic-3'
VOICE = {'A': ('F1', 'en'), 'Q': ('M1', 'en'), 'K': ('M5', 'ko'), 'W': ('F3', 'en'), 'N': ('M4', 'en')}
CACHE = os.path.expanduser('~/.cache/engdrill-tts')
os.makedirs(CACHE, exist_ok=True)
PROBLEMS = []   # (역할, 원문, 받아쓴 글)

# 읽는 법을 바꿔 주는 말. 영어: 이름·지명·숫자. 받아쓰기로 견줘 가장 가깝게 들린 표기를 골랐다.
SAY = {'Daelim': 'Dae-lim', 'Seongnam': 'Sung-nahm', 'DL E&C': 'D L E and C',
       '2017': 'twenty seventeen', '2020': 'twenty twenty', '2022': 'twenty twenty-two', '2023': 'twenty twenty-three', '2025': 'twenty twenty-five',
       '572': 'five hundred seventy-two', '120 billion': 'one hundred twenty billion', '"unwind"': 'unwind', 'INVITATION TO BID': 'Invitation to bid.', '$20 million': 'twenty million dollars'}
# 한국어 안내: 숫자와 영어 글자를 소리 나는 대로.
KSAY = {'DL이앤씨': '디엘 이앤씨', 'AI': '에이아이', '6개 동 572세대': '여섯 개 동 오백칠십이 세대', '1,200억 원': '천이백억 원',
        '2017년': '이천십칠 년', '2022년': '이천이십이 년', '2023년 5월': '이천이십삼 년 오월', '2025년 10월': '이천이십오 년 시월',
        '9년': '구 년', '2년 뒤': '이 년 뒤', '1조 원': '일조 원', '"unwind"가': '언와인드가'}
PROPER = ['Min Gue', 'Daelim', 'Wonju', 'Seongnam', 'DL E&C']
KNUM = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구', '십', '십일', '십이']


def spoken(text, role='A'):
    for a, b in (KSAY if role == 'K' else SAY).items(): text = text.replace(a, b)
    return text


_tts = None; _styles = {}
def _engine(voice):
    global _tts
    if _tts is None:
        from supertonic import TTS
        _tts = TTS(MODEL)
    if voice not in _styles: _styles[voice] = _tts.get_voice_style(voice)
    return _tts, _styles[voice]


def _trim(w, thr=.012):
    i = np.where(np.abs(w) > thr)[0]
    return w if not len(i) else w[max(0, i[0] - int(.03 * SR)):min(len(w), i[-1] + int(.09 * SR))]


def _level(w, target=.085):
    v = w[np.abs(w) > .01]
    if len(v): w = w * (target / np.sqrt((v ** 2).mean()))
    p = np.abs(w).max()
    return w * (.97 / p) if p > .97 else w


def hear(w, lang):
    import mlx_whisper
    n = int(len(w) * 16000 / SR)
    x = np.interp(np.linspace(0, len(w) - 1, n), np.arange(len(w)), w).astype(np.float32)
    return mlx_whisper.transcribe(x, path_or_hf_repo='mlx-community/whisper-large-v3-turbo', language=lang,
                                  condition_on_previous_text=False)['text'].strip()


_W = dict(zip('zero one two three four five six seven eight nine ten eleven twelve'.split(), map(str, range(13))))
_W.update(zip('twenty thirty forty fifty sixty seventy eighty ninety'.split(), map(str, range(20, 100, 10))))
_W.update(zip('thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(), map(str, range(13, 20))))
_W.update({'5th': 'fifth', '8th': 'eighth', '10th': 'tenth', 'miss': 'ms'})
def _words(s):
    s = re.sub(r'\$([\d,.]*\d)( million| billion)?', r'\1\2 dollars', s)   # 받아쓰기는 fifty dollars를 $50로 적는다
    s = s.lower().replace('’', "'").replace('-', ' ').replace('alright', 'all right').replace('cancelled', 'canceled').replace('mister', 'mr').replace('%', ' percent').replace("s' ", 's ')
    s = re.sub(r"\bok\b", 'okay', re.sub(r"[^0-9a-z' ]", ' ', s))
    return [_W.get(x, x) for x in s.split()]


def match_en(ref, hyp):
    for p in PROPER: ref = ref.replace(p, ' ')
    a, b = _words(ref), _words(hyp)
    if ''.join(a) == ''.join(b): return 1.0
    hit = sum(m.size for m in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks())
    return hit / max(1, len(a)) - (.2 if len(b) > len(a) + 3 else 0)


def match_ko(ref, hyp):
    k = lambda s: re.sub(r'[^0-9a-z가-힣]', '', s.lower())
    return difflib.SequenceMatcher(None, k(ref), k(hyp), autojunk=False).ratio()


def speak(role, text, speed=1.0, tries=5):
    """한 문장을 읽은 소리(float32, 44.1kHz). 받아쓰기로 대조해 맞는 것을 고른다."""
    import soundfile as sf
    voice, lang = VOICE[role]
    say = spoken(text, role)
    f = f"{CACHE}/{hashlib.sha1(f'{MODEL}|{voice}|{lang}|{speed}|{say}'.encode()).hexdigest()}.flac"
    if os.path.exists(f):
        if os.path.exists(f + '.bad'):   # 지난번에 안 맞은 채 저장된 것. 대조 규칙을 고쳤을 수 있어 다시 견준다
            h = open(f + '.bad').read()
            if (match_en(text, h) if lang == 'en' else match_ko(say, h)) < (1.0 if lang == 'en' else .8): PROBLEMS.append((role, text, h))
        return sf.read(f, dtype='float32')[0]
    tts, style = _engine(voice)
    best = None
    for k in range(tries):
        w, _ = tts.synthesize(say, style, speed=speed, lang=lang)
        w = _level(_trim(np.asarray(w, dtype=np.float32).reshape(-1)))
        h = hear(w, lang)
        score = match_en(text, h) if lang == 'en' else match_ko(say, h)
        if best is None or score > best[0]: best = (score, w, h)
        if score >= (1.0 if lang == 'en' else .8): break
    score, w, h = best
    if score < (1.0 if lang == 'en' else .8):
        PROBLEMS.append((role, text, h)); open(f + '.bad', 'w').write(h)
    sf.write(f, w, SR, subtype='PCM_16')
    return w


def sil(sec): return np.zeros(int(sec * SR), np.float32)


def speak_long(role, text, speed=1.0, gap=.45):
    """긴 글을 문장마다 읽어 잇는다(한 번에 읽히면 틀린 곳을 받아쓰기로 못 잡는다)."""
    out = []
    for s in re.split(r'(?<=[.!?])\s+', re.sub(r'\b(Mr|Mrs|Ms|Dr)\. ', r'\1 ', text)):
        out += [speak(role, s, speed), sil(gap)]
    return np.concatenate(out[:-1])


def beep(hz=660, sec=.18, amp=.15):
    n = int(SR * sec); i = np.arange(n)
    return (amp * np.sin(2 * np.pi * hz * i / SR) * np.minimum(1, np.minimum(i, n - i) / 800)).astype(np.float32)


_DONE = os.path.join(CACHE, 'written.json')
def write_m4a(pcm, out, kbps=64):
    """같은 소리는 다시 쓰지 않는다. afconvert는 입력이 같아도 파일 바이트가 달라져 git에 변경으로 잡힌다."""
    data = (np.clip(pcm, -1, 1) * 32767).astype(np.int16).tobytes()
    key, h = os.path.abspath(out), f'{hashlib.sha1(data).hexdigest()}:{kbps}'
    try: done = json.load(open(_DONE))
    except Exception: done = {}
    if done.get(key) == h and os.path.exists(out): return
    f = tempfile.mktemp(suffix='.wav')
    with wave.open(f, 'wb') as x:
        x.setnchannels(1); x.setsampwidth(2); x.setframerate(SR); x.writeframes(data)
    subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', str(kbps * 1000), f, out], check=True)
    os.remove(f)
    done[key] = h; json.dump(done, open(_DONE, 'w'))


def report():
    if not PROBLEMS: print('받아쓰기 대조: 모두 맞음'); return
    print(f'받아쓰기 대조에서 안 맞은 것 {len(PROBLEMS)}개 (직접 확인 필요):')
    for r, t, h in PROBLEMS: print(f'  [{r}] {t}\n      → {h}')
