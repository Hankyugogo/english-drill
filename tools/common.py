"""소리 만들기 공통: 발음 바꿔 읽기, 묶음 읽기."""
import json, subprocess

# say가 잘못 읽는 말을 소리 나는 대로 바꿔 준다.
SAY = {'Min Gue': 'Min Gyoo', 'DL E&C': 'D L, E and C', 'Wonju': 'Wonjoo', 'Daelim': 'Deh-lim', 'Seongnam': 'Sungnahm',
       '2017': 'twenty seventeen', '2022': 'twenty twenty-two', '2023': 'twenty twenty-three', '2025': 'twenty twenty-five',
       '572': 'five hundred seventy-two', '"unwind"': 'unwind', '120 billion': 'one hundred twenty billion'}


def spoken(text):
    for a, b in SAY.items(): text = text.replace(a, b)
    return text


def bundles():
    return json.loads(subprocess.run(['node', '-e', 'global.window={};require("./bundles.js");console.log(JSON.stringify(window.BUNDLES))'],
                                     capture_output=True, text=True, check=True).stdout)
