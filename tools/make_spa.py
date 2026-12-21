"""모의 SPA 음성을 tools/spa.json에서 만든다. 면접관은 보통 속도(외운 문장 드릴보다 빠르다).
질문 → 신호음 → 답할 시간 → 낮은 신호음. 지문은 두 번 읽는다.
실행: python3 tools/make_spa.py spa1   (앱 폴더에서) → audio/spa1.m4a"""
import array, json, math, os, subprocess, sys, tempfile, wave
sys.path.insert(0, os.path.dirname(__file__))
from common import spoken

R = 22050
sid = sys.argv[1]
S = json.load(open(os.path.join(os.path.dirname(__file__), 'spa.json')))[sid]
T = tempfile.mkdtemp(); n = 0


def tts(voice, rate, text):
    global n; n += 1; f = f'{T}/{n}.wav'
    subprocess.run(['say', '-v', voice, '-r', str(rate), '-o', f, f'--data-format=LEI16@{R}', spoken(text)], check=True)
    w = wave.open(f); d = array.array('h', w.readframes(w.getnframes()))
    k = [j for j, s in enumerate(d) if abs(s) > 200]; assert k, text
    return d[max(0, k[0] - 800):k[-1] + 1500]


o = array.array('h'); marks = []
sil = lambda s: o.extend(array.array('h', [0] * int(s * R)))
def beep(hz):
    m = int(R * .18)
    o.extend(array.array('h', [int(5000 * math.sin(2 * math.pi * hz * i / R) * min(1, i / 400, (m - i) / 400)) for i in range(m)]))

o.extend(tts('Yuna', 180, S['intro'])); sil(1.5)
prev = None; qn = 0
for st in S['steps']:
    if 'say' in st: o.extend(tts('Daniel', 180, st['say'])); sil(1.0)
    elif 'passage' in st:
        p = prev if st['passage'] == '@prev' else st['passage']; prev = p
        o.extend(tts('Daniel', 172, p)); sil(1.5)
    else:
        qn += 1; marks.append({'n': qn, 'part': st['part'], 'q': st['q'], 'ask': round(len(o) / R, 1)})
        o.extend(tts('Daniel', 180, st['q'])); sil(.4); beep(660)
        marks[-1]['from'] = round(len(o) / R, 1); sil(st['sec']); marks[-1]['to'] = round(len(o) / R, 1)
        beep(440); sil(1.0)
o.extend(tts('Yuna', 180, S['outro'])); sil(1)
f = f'{T}/o.wav'; x = wave.open(f, 'wb'); x.setnchannels(1); x.setsampwidth(2); x.setframerate(R); x.writeframes(o.tobytes()); x.close()
subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '48000', f, f'audio/{sid}.m4a'], check=True)
json.dump(marks, open(f'tools/{sid}-marks.json', 'w'), ensure_ascii=False, indent=1)
print(f'audio/{sid}.m4a  %d:%02d' % (len(o) / R // 60, len(o) / R % 60))
for m in marks: print('  %d:%02d 질문 %d (과제 %d)' % (m['ask'] // 60, m['ask'] % 60, m['n'], m['part']))
