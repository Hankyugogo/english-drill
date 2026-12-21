"""녹음을 받아 적는다(맥에서, mlx-whisper). 모의시험 채점용.
실행: ~/.cache/engdrill-venv/bin/python tools/transcribe.py <녹음 파일> [spa1]
  둘째 인자를 주면 tools/<id>-marks.json의 답 구간에 맞춰 질문별로 나눠 보여 준다
  (녹음을 모의시험 재생과 거의 동시에 시작했을 때만 맞는다)."""
import json, os, subprocess, sys, tempfile, wave
import numpy as np, mlx_whisper

src = sys.argv[1]
wav = tempfile.mktemp(suffix='.wav')
subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@16000', '-c', '1', src, wav], check=True)
with wave.open(wav) as w: pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
r = mlx_whisper.transcribe(pcm, path_or_hf_repo='mlx-community/whisper-large-v3-turbo', language='en',
                           condition_on_previous_text=False, word_timestamps=True)
# 침묵 구간에서 지어낸 말("Thank you." 등)을 걸러 낸다. 걸러도 남을 수 있으니 채점할 때 낮은 확신 표시(?)를 본다.
for s in r['segments']:
    t = s['text'].strip()
    if not t or s['end'] - s['start'] < .15 or s.get('no_speech_prob', 0) > .6: continue
    flag = '?' if s.get('avg_logprob', 0) < -0.8 or s.get('no_speech_prob', 0) > .3 else ' '
    print('%d:%04.1f-%d:%04.1f %s %s' % (s['start'] // 60, s['start'] % 60, s['end'] // 60, s['end'] % 60, flag, t))
