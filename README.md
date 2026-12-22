# 영어 드릴

개인용 영어 말하기 연습 앱. 아이폰 Safari에서 열고 공유 → 홈 화면에 추가로 쓴다.

- 문장과 단어 뜻, 2월 면접까지 노선(`PLAN`): `bundles.js`
- 긴 음성: `python3 tools/make_long.py` (macOS `say`). 드릴, 내가 할 말, 모의 면접(질문 → 신호음 → 30초 침묵)을 만든다. 보강 문장(`x: 1`)이 있는 묶음은 보강 문장만 `-drill2.m4a`로 만든다. 묶음 id를 인자로 준다(`python3 tools/make_long.py b2`). 상황형 묶음에 쓰는 값(`unit`, `askKo`, `mockKo`, `mockSec`, `fixed`, `after`)은 파일 머리말에 있다.
- 묶음이 둘 이상이면 문장 탭 머리와 기록 탭 노선도에서 묶음을 고른다. 새 묶음을 올리면 처음 한 번은 새 묶음이 열린다(`S.seen`).
- 문장 소리: 그다음 `python3 tools/make_audio.py`. 문장 파일, 질문 카드 한 장을 한 파일로 이은 `-all.m4a`, 구간·파형 데이터 `media.js`를 만든다.
- 모의 SPA: 질문은 `tools/spa.json`, 음성은 `python3 tools/make_spa.py spa1`. 녹음 받아 적기는 `~/.cache/engdrill-venv/bin/python tools/transcribe.py <녹음>`(맥, mlx-whisper).
- 발음을 바꿔 읽힐 말은 `tools/common.py`의 `SAY`에 넣는다.
- 바꾼 뒤에는 `sw.js`의 `V`를 올려 캐시를 새로 받게 한다.

## 다른 앱으로 넘어가도 이어지게

- 긴 음성은 전용 재생기 하나로만 튼다. 재생 전마다 `navigator.audioSession.type = 'playback'`을 다시 건다(iOS 16.4 이상).
- 카드 듣기는 문장 파일을 차례로 바꿔 틀지 않고 한 파일(`-all.m4a`)을 튼다. 화면이 꺼져도 끊기지 않게 하려는 것이다.
- Web Audio(AudioContext)는 쓰지 않는다. 백그라운드에서 멈춘다.
- 잠금 화면·차량 화면 조작은 MediaSession(재생·멈춤·15초 이동·다음 음성).
