# 영어 드릴

개인용 영어 말하기 연습 앱. 아이폰 Safari에서 열고 공유 → 홈 화면에 추가로 쓴다.

- 문장과 단어 뜻, 2월 면접까지 노선(`PLAN`): `bundles.js`
- 목소리: `tools/tts.py`. Supertonic 3을 맥 안에서 돌린다(문장이 밖으로 나가지 않는다). 내 답 F1, 면접관 M1, 한국어 안내 M5. 합성한 문장은 받아쓰기로 대조해 틀리면 다시 뽑는다. 아래 도구는 모두 `~/.cache/engdrill-venv/bin/python`으로 실행한다.
- 긴 음성: `tools/make_long.py b2`처럼 묶음 id를 준다. 드릴, 내가 할 말, 모의 면접(질문 → 신호음 → 30초 침묵)을 만든다. 보강 문장(`x: 1`)이 있는 묶음은 기본 드릴과 보강 드릴(`-drill2.m4a`)을 따로 만든다. 상황형 묶음에 쓰는 값(`unit`, `askKo`, `mockKo`, `mockSec`, `fixed`, `after`)은 파일 머리말에 있다.
- 출근길 이어 듣기: 내용은 `daily.js`, 음성은 `tools/make_daily.py`(인자 없이 전부, `d3`처럼 id를 주면 그 회만). 한 회가 파일 하나(`audio/d1.m4a`)이고 몸풀기 → 복습 → 새 질문 → 짧은 요약 순서다. 앱은 음성 목록 맨 위에 오늘 회차를 보여 주고, 한 회를 90% 넘게 들으면 다음 날부터 다음 회로 넘긴다. 회를 더할 때는 `daily.js`에 덧붙이고 `make_daily.py`, `make_audio.py`를 돌린다.
- 읽기 점검: 문항은 `reading.js`(직접 쓴 글만), 화면은 `index.html`의 읽기 탭. 푸는 상태는 `S.rc`에 남아 이어서 풀 수 있고, 끝나면 풀이와 우리말이 나온다. 시간은 읽기 탭을 보고 있는 동안만 센다.
- 묶음이 둘 이상이면 문장 탭 머리와 기록 탭 노선도에서 묶음을 고른다. 새 묶음을 올리면 처음 한 번은 새 묶음이 열린다(`S.seen`).
- 문장 소리: 그다음 `tools/make_audio.py`. 문장 파일, 질문 카드 한 장을 한 파일로 이은 `-all.m4a`, 구간·파형 데이터 `media.js`를 만든다.
- 모의 SPA: 질문은 `tools/spa.json`, 음성은 `tools/make_spa.py spa1`. 녹음 받아 적기는 `~/.cache/engdrill-venv/bin/python tools/transcribe.py <녹음>`(맥, mlx-whisper).
- 발음을 바꿔 읽힐 말은 `tools/tts.py`의 `SAY`(영어), `KSAY`(한국어 안내)에 넣는다.
- `voices.html`: 목소리 10개를 같은 문장으로 견주어 듣는 화면. 목소리를 바꾸려면 `tools/tts.py`의 `VOICE`를 고치고 세 도구를 다시 돌린다.
- 바꾼 뒤에는 `sw.js`의 `V`를 올려 캐시를 새로 받게 한다.

## 다른 앱으로 넘어가도 이어지게

- 긴 음성은 전용 재생기 하나로만 튼다. 재생 전마다 `navigator.audioSession.type = 'playback'`을 다시 건다(iOS 16.4 이상).
- 카드 듣기는 문장 파일을 차례로 바꿔 틀지 않고 한 파일(`-all.m4a`)을 튼다. 화면이 꺼져도 끊기지 않게 하려는 것이다.
- Web Audio(AudioContext)는 쓰지 않는다. 백그라운드에서 멈춘다.
- 잠금 화면·차량 화면 조작은 MediaSession(재생·멈춤·15초 이동·다음 음성).
