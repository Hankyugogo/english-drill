"""bundles.js의 문장마다 audio/<id>.m4a를 만든다. macOS say 사용.
질문은 Daniel, 답은 Samantha. 이미 있는 파일은 건너뛴다(--force면 다시 만든다).
실행: python3 tools/make_audio.py  (앱 폴더에서)"""
import json, subprocess, sys, os, tempfile
SAY = {'Min Gue': 'Min Gyoo', 'DL E&C': 'D L, E and C', 'Wonju': 'Wonjoo', 'Daelim': 'Deh-lim'}
data = json.loads(subprocess.run(['node', '-e', 'global.window={};require("./bundles.js");console.log(JSON.stringify(window.BUNDLES))'],
                                 capture_output=True, text=True, check=True).stdout)
force = '--force' in sys.argv
jobs = []
for b in data:
    jobs.append((b['rescue'], 'Samantha', 150))
    for it in b['items']:
        jobs.append((it['q'], 'Daniel', 165))
        jobs += [(x, 'Daniel', 165) for x in it['q'].get('alt', [])]
        jobs += [(a, 'Samantha', 150) for a in it['a']]
for s in jobs:
    w = ''.join(x[0] + ' ' for x in s[0]['w']).strip()
    assert w == s[0]['en'], (w, s[0]['en'])
with tempfile.TemporaryDirectory() as t:
    for s, voice, rate in jobs:
        out = f"audio/{s['id']}.m4a"
        if os.path.exists(out) and not force: continue
        text = s['en']
        for a, b in SAY.items(): text = text.replace(a, b)
        aiff = f'{t}/x.aiff'
        subprocess.run(['say', '-v', voice, '-r', str(rate), '-o', aiff, text], check=True)
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', aiff, out], check=True)
        print('made', out)
