"""묶음 읽기. 목소리와 발음 바꿔 읽기는 tts.py에 있다."""
import json, subprocess

def bundles():
    return json.loads(subprocess.run(['node', '-e', 'global.window={};require("./bundles.js");console.log(JSON.stringify(window.BUNDLES))'],
                                     capture_output=True, text=True, check=True).stdout)
