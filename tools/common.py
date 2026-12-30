"""묶음과 이어 듣기 읽기. 목소리와 발음 바꿔 읽기는 tts.py에 있다."""
import json, subprocess

def _load(file, name):
    js = 'global.window={};require("./%s");console.log(JSON.stringify(window.%s))' % (file, name)
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)

def bundles(): return _load('bundles.js', 'BUNDLES')
def daily(): return _load('daily.js', 'DAILY')
def mocks(): return _load('bundles.js', 'MOCKS')
def listen(): return _load('listen.js', 'LISTEN')
def reading(): return _load('rdaily.js', 'RDAILY')
