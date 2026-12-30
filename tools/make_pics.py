"""7묶음과 모의시험에 쓰는 그림·도표를 pics/<id>.svg로 그린다. 모두 직접 그린 그림이다(남의 사진·그림을 쓰지 않는다).

b7-1~8은 7묶음 카드, m2~m7은 모의시험 2~7회의 마지막 과제에 나온다.
도표의 숫자를 바꾸면 bundles.js의 설명 문장도 함께 고친다.
실행: python3 tools/make_pics.py   (앱 폴더에서. 표준 라이브러리만 쓴다)"""
import math, os

W, H = 640, 420
INK, NAVY, AMBER, TEAL, RED, GREY, LIGHT = '#1f2a3d', '#2c3e5d', '#f2a93b', '#3b8c88', '#d9634c', '#8d97a8', '#dfe5ee'
SKIN = ('#edc19c', '#d9a57c', '#c58c62')
FONT = "font-family=\"-apple-system,'Helvetica Neue',Arial,sans-serif\""


def svg(body, bg='#f6f3ec'):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img">'
            f'<rect width="{W}" height="{H}" rx="18" fill="{bg}"/><g>{body}</g></svg>\n')

def rect(x, y, w, h, fill, rx=0, extra=''): return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" {extra}/>'
def circ(x, y, r, fill, extra=''): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{fill}" {extra}/>'
def line(x1, y1, x2, y2, stroke, w=3, extra=''): return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{stroke}" stroke-width="{w}" stroke-linecap="round" {extra}/>'
def text(x, y, s, size=22, fill=INK, anchor='middle', weight=500): return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}" {FONT}>{s}</text>'
def poly(pts, fill, extra=''): return f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" fill="{fill}" {extra}/>'


def person(x, y, h=150, shirt=NAVY, pants='#3d4658', skin=0, hair='#2b2622', long=False, helmet=False, vest=None,
           arms=None, upper=False, umbrella=None):
    """서 있는 사람. x 가운데, y 발끝, h 키. upper=True면 허리 위만(탁자 뒤에 앉은 사람). arms: [(손 x, 손 y), ...] 팔을 뻗는 곳."""
    sk = SKIN[skin]; r = h * .105; hy = y - h + r; top = hy + r + 2; w = h * .30
    tb = y - h * .46 if not upper else y
    o = []
    if umbrella:   # 머리 위 우산
        ux, uy, ur = x + 6, hy - r - 14, h * .34
        o.append(f'<path d="M{ux - ur:.1f},{uy:.1f} A{ur:.1f},{ur * .78:.1f} 0 0 1 {ux + ur:.1f},{uy:.1f} Z" fill="{umbrella}"/>')
        o.append(line(ux, uy, ux, top + h * .22, '#4a4f5c', 3))
    if not upper:
        lw = w * .40
        o += [rect(x - w / 2 + 1, tb - 2, lw, y - tb + 2, pants, 4), rect(x + w / 2 - lw - 1, tb - 2, lw, y - tb + 2, pants, 4),
              rect(x - w / 2 - 2, y - 7, lw + 6, 8, '#22262e', 3), rect(x + w / 2 - lw - 3, y - 7, lw + 6, 8, '#22262e', 3)]
    o.append(rect(x - w / 2, top, w, tb - top, shirt, w * .28))
    if vest: o.append(rect(x - w / 2 + 3, top + 4, w - 6, (tb - top) * .78, vest, 5)); o.append(rect(x - 2, top + 4, 4, (tb - top) * .78, shirt))
    hands = arms or []
    sides = [(-1, None), (1, None)]
    for i, hand in enumerate(hands[:2]):
        k = i if len(hands) > 1 else (0 if hand[0] < x else 1)
        sides[k] = ((-1, 1)[k], hand)
    for s, hand in sides:
        sx, sy = x + s * (w / 2 - 3), top + 9
        if hand: o += [line(sx, sy, hand[0], hand[1], shirt, w * .26), circ(hand[0], hand[1], w * .13, sk)]
        elif umbrella and s == 1: o += [line(sx, sy, x + 8, top + h * .2, shirt, w * .26), circ(x + 7, top + h * .2, w * .13, sk)]
        else: o += [line(sx + s * 3, sy, sx + s * 5, sy + (tb - top) * .72, shirt, w * .26), circ(sx + s * 5, sy + (tb - top) * .78, w * .13, sk)]
    if long:   # 긴 머리: 머리 뒤와 양옆으로만 내려온다(턱 아래로 이으면 수염처럼 보인다)
        o += [rect(x - r - 3, hy - r * .3, 2 * r + 6, r * 1.3, hair, r * .5), rect(x - r - 3, hy, r * .55, r * 2.1, hair, r * .27), rect(x + r + 3 - r * .55, hy, r * .55, r * 2.1, hair, r * .27)]
    o.append(circ(x, hy, r, sk))
    o.append(f'<path d="M{x - r - 1:.1f},{hy + 1:.1f} A{r + 1:.1f},{r + 2:.1f} 0 0 1 {x + r + 1:.1f},{hy + 1:.1f} L{x + r * .8:.1f},{hy - r * .25:.1f} Q{x:.1f},{hy - r * .8:.1f} {x - r * .8:.1f},{hy - r * .25:.1f} Z" fill="{hair}"/>')
    if helmet:
        o.append(f'<path d="M{x - r - 3:.1f},{hy - 2:.1f} A{r + 3:.1f},{r + 5:.1f} 0 0 1 {x + r + 3:.1f},{hy - 2:.1f} Z" fill="#f5c53d"/>')
        o.append(rect(x - r - 6, hy - 4, 2 * r + 12, 5, '#e0ad1e', 2))
    return ''.join(o)


def laptop(x, y, w=44): return rect(x - w / 2, y - 4, w, 5, '#7d8696', 2) + poly([(x - w * .42, y - 4), (x + w * .42, y - 4), (x + w * .36, y - 32), (x - w * .36, y - 32)], '#aab3c2') + rect(x - w * .3, y - 29, w * .6, 21, '#e9f1fb', 2)
def cup(x, y): return rect(x - 6, y - 13, 12, 13, '#ffffff', 2, 'stroke="#c9ced8" stroke-width="1.5"')
def tree(x, y, s=1.0, c='#5a9c6b'): return rect(x - 5 * s, y - 46 * s, 10 * s, 46 * s, '#8b6a4a', 3) + circ(x, y - 70 * s, 34 * s, c) + circ(x - 22 * s, y - 52 * s, 22 * s, c) + circ(x + 22 * s, y - 52 * s, 22 * s, c)
def window(x, y, w, h, sky='#cfe6f5'):
    o = rect(x, y, w, h, sky, 4, 'stroke="#ffffff" stroke-width="6"')
    return o + line(x + w / 2, y, x + w / 2, y + h, '#ffffff', 5) + line(x, y + h / 2, x + w, y + h / 2, '#ffffff', 5)
def plant(x, y): return poly([(x - 14, y - 26), (x + 14, y - 26), (x + 10, y), (x - 10, y)], '#b5643c') + circ(x, y - 44, 18, '#4f9463') + circ(x - 13, y - 34, 12, '#5aa56f') + circ(x + 13, y - 34, 12, '#5aa56f')


# ---------- 그림 ----------
def meeting():
    o = [rect(0, 0, W, 330, '#eef1f5', 18), rect(0, 330, W, 90, '#d5dae3')]
    o.append(window(400, 44, 200, 96))
    o += [rect(428, 92, 26, 48, '#9fb4c8'), rect(462, 74, 30, 66, '#8aa2b8'), rect(520, 100, 24, 40, '#9fb4c8'), rect(552, 82, 28, 58, '#8aa2b8')]
    o += [circ(330, 46, 17, '#ffffff', f'stroke="{INK}" stroke-width="3"'), line(330, 46, 330, 36, INK, 3), line(330, 46, 338, 50, INK, 3)]
    # 화면과 막대그래프
    o += [rect(34, 58, 220, 150, '#ffffff', 8, f'stroke="{NAVY}" stroke-width="5"'), rect(134, 208, 20, 18, NAVY), rect(104, 224, 80, 8, NAVY, 3)]
    o.append(text(144, 86, 'SALES', 16, GREY, weight=700))
    for i, v in enumerate((36, 52, 46, 70, 88)): o.append(rect(62 + i * 36, 190 - v, 22, v, AMBER, 3))
    o.append(line(54, 190, 238, 190, GREY, 2))
    # 서서 가리키는 여성
    o.append(person(300, 330, 178, shirt=TEAL, pants='#2e3646', skin=0, hair='#3a2a20', long=True, arms=[(258, 150)]))
    # 탁자와 앉은 세 사람
    for i, (px, c, sk, hr, lg) in enumerate(((410, NAVY, 1, '#2b2622', False), (490, RED, 0, '#5b3b25', True), (570, '#5b6b88', 2, '#1e1c1a', False))):
        o.append(person(px, 262, 96, shirt=c, skin=sk, hair=hr, long=lg, upper=True))
    o += [rect(352, 258, 268, 18, '#c79a63', 6), rect(366, 276, 12, 58, '#a57c4a'), rect(594, 276, 12, 58, '#a57c4a')]
    for px in (410, 490, 570): o.append(laptop(px, 258, 40))
    o += [cup(450, 258), cup(532, 258)]
    return svg(''.join(o), '#eef1f5')


def site():
    o = [rect(0, 0, W, 330, '#d3e9f6', 18), rect(0, 322, W, 98, '#d8c7a4')]
    o += [circ(560, 62, 26, '#fbe7a8'), rect(60, 70, 90, 22, '#ffffff', 11), rect(96, 56, 70, 22, '#ffffff', 11)]
    # 짓고 있는 건물
    bx, bw, by = 350, 220, 322
    for f in range(6):
        fy = by - f * 40
        o.append(rect(bx - 6, fy - 8, bw + 12, 8, '#9aa3ae'))
        for c in range(5): o.append(rect(bx + c * (bw - 10) / 4, fy - 40, 10, 32, '#b4bcc6'))
        if f < 4:
            for c in range(4): o.append(rect(bx + 14 + c * 52.5, fy - 36, 36, 26, '#e3e8ee' if (f + c) % 2 else '#cfd8e2'))
    o.append(rect(bx - 6, by - 248, bw + 12, 8, '#9aa3ae'))
    # 타워 크레인
    o += [rect(262, 52, 12, 270, '#e9a92c')]
    for k in range(9): o.append(line(262, 60 + k * 30, 274, 90 + k * 30, '#b98313', 2))
    o += [rect(190, 44, 270, 9, '#e9a92c', 3), rect(190, 53, 34, 22, '#7b8594', 3), poly([(268, 20), (262, 46), (274, 46)], '#e9a92c'),
          line(268, 22, 200, 46, '#7b8594', 2), line(268, 22, 440, 46, '#7b8594', 2), line(420, 53, 420, 108, '#4a4f5c', 2), rect(404, 108, 32, 20, '#8d6a48', 2)]
    # 트럭과 원뿔
    o += [rect(470, 300, 110, 34, AMBER, 4), rect(580, 310, 34, 24, '#e8eef5', 4), rect(586, 314, 16, 10, '#9cc3e6', 2),
          circ(494, 338, 13, '#2a2d34'), circ(556, 338, 13, '#2a2d34'), circ(598, 338, 13, '#2a2d34')]
    for cx in (322, 440): o += [poly([(cx, 318), (cx - 12, 352), (cx + 12, 352)], '#ee7a35'), rect(cx - 15, 350, 30, 6, '#ee7a35', 2), rect(cx - 6, 332, 12, 5, '#ffffff')]
    # 도면을 보는 작업자 둘
    o.append(person(92, 384, 196, shirt=NAVY, pants='#4a5568', skin=1, helmet=True, vest='#f08a3c', arms=[(138, 262)]))
    o.append(person(216, 384, 188, shirt='#5b6b88', pants='#3d4658', skin=0, helmet=True, vest='#f08a3c', arms=[(170, 262)]))
    o += [rect(126, 232, 58, 44, '#ffffff', 3, 'stroke="#9aa3ae" stroke-width="2"'), line(134, 246, 176, 246, '#7fa3d1', 2), line(134, 256, 166, 256, '#7fa3d1', 2), rect(150, 260, 24, 10, 'none', 0, 'stroke="#7fa3d1" stroke-width="2"')]
    return svg(''.join(o), '#d3e9f6')


def cafe():
    o = [rect(0, 0, W, 344, '#f4eadb', 18), rect(0, 340, W, 80, '#d9c6aa')]
    # 메뉴판과 조명
    o += [rect(250, 46, 170, 74, '#30323a', 6), text(335, 70, 'MENU', 17, '#f4eadb', weight=700)]
    for k in range(3): o += [line(266, 84 + k * 11, 356, 84 + k * 11, '#c9ced8', 3), line(376, 84 + k * 11, 404, 84 + k * 11, AMBER, 3)]
    for lx in (120, 520): o += [line(lx, 0, lx, 44, '#6b6f78', 2), poly([(lx - 18, 62), (lx + 18, 62), (lx + 9, 44), (lx - 9, 44)], '#6b6f78')]
    # 계산대, 커피 기계, 커피 만드는 남자
    o.append(person(304, 250, 128, shirt='#ffffff', skin=1, hair='#2b2622', vest='#4f8a5b', upper=True, arms=[(350, 206)]))
    o += [rect(336, 176, 62, 56, '#8b93a0', 6), rect(346, 186, 42, 16, '#30323a', 3), rect(360, 212, 14, 20, '#ffffff', 2), circ(390, 184, 4, RED)]
    o += [rect(240, 232, 190, 12, '#a67448', 4), rect(246, 244, 178, 98, '#8a5a3a'), rect(262, 262, 60, 62, '#7a4d30', 4), rect(338, 262, 70, 62, '#7a4d30', 4)]
    # 줄 선 세 사람
    o.append(person(56, 344, 168, shirt=RED, pants='#3d4658', skin=0, hair='#5b3b25', long=True))
    o.append(person(122, 344, 182, shirt='#5b6b88', pants='#2e3646', skin=2, hair='#1e1c1a'))
    o.append(person(188, 344, 172, shirt=AMBER, pants='#4a5568', skin=1, hair='#3a2a20'))
    # 창가에서 노트북을 쓰는 여성
    o.append(window(468, 78, 150, 150))
    o += [rect(586, 236, 10, 106, '#7a4d30'), rect(560, 236, 52, 12, '#7a4d30', 4)]
    o.append(person(566, 300, 122, shirt=TEAL, skin=0, hair='#2b2622', long=True, upper=True, arms=[(524, 276)]))
    o += [rect(470, 296, 120, 10, '#a67448', 5), rect(524, 306, 10, 38, '#8a5a3a')]
    o += [laptop(506, 296, 44), cup(552, 296)]
    o.append(plant(446, 344))
    return svg(''.join(o), '#f4eadb')


def busstop():
    o = [rect(0, 0, W, 330, '#c4cfdb', 18)]
    for bx, bw, bh, c in ((20, 90, 150, '#a9b4c2'), (120, 70, 110, '#b6c0cc'), (210, 100, 170, '#a3aebc'), (500, 120, 140, '#b0bac7')):
        o.append(rect(bx, 300 - bh, bw, bh, c))
        for r_ in range(int(bh // 34)):
            for c_ in range(int(bw // 28)): o.append(rect(bx + 9 + c_ * 28, 300 - bh + 12 + r_ * 34, 14, 18, '#d9e1ea'))
    o += [rect(0, 296, W, 44, '#aab2bd'), rect(0, 338, W, 82, '#6f7884')]
    for k in range(5): o.append(rect(30 + k * 130, 376, 70, 6, '#d9dee6', 3))
    # 정류장
    o += [rect(336, 138, 250, 14, NAVY, 5), rect(346, 152, 8, 186, '#5b6779'), rect(566, 152, 8, 186, '#5b6779'),
          rect(354, 160, 212, 120, '#dbe7f2', 0, 'opacity=".55"'), rect(430, 300, 120, 10, '#7a4d30', 4), rect(440, 310, 8, 28, '#5b6779'), rect(532, 310, 8, 28, '#5b6779')]
    o += [rect(598, 130, 6, 208, '#5b6779'), circ(601, 118, 22, '#2f6fb5'), text(601, 124, 'BUS', 14, '#ffffff', weight=700)]
    # 오는 버스
    o += [rect(-40, 196, 214, 136, '#3f74ad', 14), rect(-40, 214, 190, 50, '#d6e6f5', 6), rect(150, 214, 20, 62, '#d6e6f5', 5)]
    for wx in (22, 84): o.append(rect(wx, 214, 6, 50, '#3f74ad'))
    o += [rect(-40, 290, 214, 8, '#2c5a8c'), circ(40, 336, 20, '#24272e'), circ(40, 336, 8, '#9aa3ae'), circ(128, 336, 20, '#24272e'), circ(128, 336, 8, '#9aa3ae'), circ(168, 300, 6, '#fbe7a8')]
    # 기다리는 세 사람: 둘은 우산, 한 사람은 앉아 있다
    o.append(person(236, 338, 170, shirt=RED, pants='#3d4658', skin=0, hair='#3a2a20', long=True, umbrella='#e9a92c'))
    o.append(person(300, 338, 180, shirt=NAVY, pants='#2e3646', skin=1, hair='#1e1c1a', umbrella='#3b8c88'))
    o.append(person(490, 302, 112, shirt='#5b6b88', skin=2, hair='#2b2622', upper=True))
    o += [rect(468, 300, 18, 36, '#3d4658', 4), rect(494, 300, 18, 36, '#3d4658', 4)]
    for k in range(46): rx = (k * 71) % 660 - 10; ry = (k * 113) % 400; o.append(line(rx, ry, rx - 7, ry + 20, '#ffffff', 2, 'opacity=".55"'))
    return svg(''.join(o), '#c4cfdb')


def office():
    o = [rect(0, 0, W, 330, '#edf1f4', 18), rect(0, 330, W, 90, '#cfd6de')]
    o.append(window(40, 50, 170, 110))
    # 일정표가 적힌 칠판
    o += [rect(330, 44, 250, 120, '#ffffff', 6, f'stroke="{GREY}" stroke-width="4"'), text(455, 72, 'SCHEDULE', 16, GREY, weight=700)]
    for k, c in enumerate((AMBER, TEAL, RED)): o += [rect(350, 88 + k * 24, 14, 14, c, 3), line(376, 95 + k * 24, 470 + k * 26, 95 + k * 24, '#b9c1cc', 4)]
    o += [circ(268, 70, 18, '#ffffff', f'stroke="{INK}" stroke-width="3"'), line(268, 70, 268, 59, INK, 3), line(268, 70, 277, 70, INK, 3)]
    # 왼쪽 책상: 전화하는 여성
    o.append(person(120, 268, 124, shirt=RED, skin=0, hair='#3a2a20', long=True, upper=True, arms=[(140, 178)]))
    o += [rect(136, 160, 9, 24, '#30323a', 4)]
    o += [rect(30, 264, 220, 14, '#c79a63', 5), rect(44, 278, 12, 58, '#a57c4a'), rect(224, 278, 12, 58, '#a57c4a')]
    o += [laptop(84, 264, 46), cup(190, 264), rect(204, 250, 30, 14, '#ffffff', 2, 'stroke="#c9ced8" stroke-width="1.5"')]
    # 오른쪽 책상: 컴퓨터로 일하는 남자
    o.append(person(470, 268, 128, shirt=NAVY, skin=1, hair='#1e1c1a', upper=True, arms=[(430, 252), (500, 252)]))
    o += [rect(360, 264, 230, 14, '#c79a63', 5), rect(374, 278, 12, 58, '#a57c4a'), rect(564, 278, 12, 58, '#a57c4a')]
    o += [rect(520, 204, 60, 44, '#30323a', 4), rect(525, 209, 50, 34, '#cfe6f5', 2), rect(546, 248, 8, 12, '#30323a'), rect(532, 258, 36, 6, '#30323a', 2), rect(420, 256, 88, 8, '#aab3c2', 3)]
    # 복사기와 화분
    o += [rect(270, 250, 70, 86, '#b9c1cc', 6), rect(276, 240, 58, 14, '#8d97a8', 4), rect(284, 268, 42, 8, '#ffffff', 2), circ(326, 290, 4, TEAL)]
    o.append(plant(606, 336))
    return svg(''.join(o), '#edf1f4')


def park():
    o = [rect(0, 0, W, 240, '#cfe7f5', 18), rect(0, 236, W, 184, '#9ccc8b')]
    o += [circ(84, 64, 28, '#fbe7a8'), rect(420, 50, 100, 22, '#ffffff', 11), rect(460, 36, 70, 22, '#ffffff', 11)]
    o.append(f'<ellipse cx="470" cy="262" rx="150" ry="30" fill="#8ec4e6"/>')
    o += [tree(54, 262, 1.25), tree(590, 248, 1.0, '#4f9463'), tree(318, 240, .8, '#6aa877')]
    o.append(f'<path d="M0,372 Q200,300 380,350 T640,330 L640,420 L0,420 Z" fill="#e6d7b5"/>')
    # 긴 의자에 앉아 책 읽는 사람
    o += [rect(110, 296, 120, 10, '#8a5a3a', 4), rect(110, 272, 120, 8, '#8a5a3a', 4), rect(118, 306, 8, 26, '#6b4a30'), rect(214, 306, 8, 26, '#6b4a30')]
    o.append(person(170, 298, 104, shirt='#5b6b88', skin=1, hair='#2b2622', upper=True, arms=[(156, 270), (184, 270)]))
    o += [rect(150, 258, 40, 24, '#ffffff', 3, 'stroke="#b9c1cc" stroke-width="2"'), line(170, 258, 170, 282, '#b9c1cc', 2), rect(152, 298, 16, 32, '#3d4658', 4), rect(174, 298, 16, 32, '#3d4658', 4)]
    # 달리는 두 사람, 개와 걷는 사람
    o.append(person(330, 392, 150, shirt=AMBER, pants='#2e3646', skin=0, hair='#3a2a20', long=True, arms=[(306, 296), (356, 314)]))
    o.append(person(404, 384, 158, shirt=TEAL, pants='#2e3646', skin=2, hair='#1e1c1a', arms=[(380, 284), (430, 302)]))
    o.append(person(546, 372, 146, shirt=RED, pants='#4a5568', skin=1, hair='#5b3b25', arms=[(572, 312)]))
    o += [line(572, 312, 600, 350, '#4a4f5c', 2), rect(586, 350, 40, 18, '#c9a06a', 9), circ(628, 346, 10, '#c9a06a'), rect(590, 366, 5, 12, '#c9a06a'), rect(616, 366, 5, 12, '#c9a06a'), poly([(632, 338), (638, 330), (636, 342)], '#a57c4a')]
    return svg(''.join(o), '#cfe7f5')


def warehouse():
    o = [rect(0, 0, W, 336, '#e6e9ee', 18), rect(0, 332, W, 88, '#b9bfc8')]
    # 선반과 상자
    for sx in (30, 210):
        o += [rect(sx, 60, 8, 276, '#5b6779'), rect(sx + 150, 60, 8, 276, '#5b6779')]
        for k in range(3):
            sy = 130 + k * 70
            o.append(rect(sx, sy, 158, 8, '#5b6779'))
            for b in range(3): o += [rect(sx + 14 + b * 46, sy - 44, 40, 44, '#c9a06a' if (b + k) % 2 else '#b98a52', 3), line(sx + 34 + b * 46, sy - 44, sx + 34 + b * 46, sy - 30, '#8a6436', 3)]
    # 열린 문과 트럭
    o += [rect(430, 110, 190, 226, '#cfe6f5'), rect(424, 100, 202, 14, '#5b6779', 3), rect(470, 190, 150, 120, '#f4f6f9', 4), rect(470, 190, 150, 14, RED), circ(520, 322, 17, '#24272e'), circ(590, 322, 17, '#24272e')]
    # 지게차와 운전하는 사람
    o += [rect(296, 286, 100, 44, AMBER, 6), rect(300, 220, 6, 70, '#30323a'), rect(372, 220, 6, 70, '#30323a'), rect(296, 216, 86, 7, '#30323a', 3),
          rect(396, 200, 8, 132, '#4a4f5c'), rect(396, 316, 44, 7, '#4a4f5c', 2), rect(404, 272, 40, 44, '#b98a52', 3), line(424, 272, 424, 286, '#8a6436', 3),
          circ(316, 336, 15, '#24272e'), circ(376, 336, 15, '#24272e')]
    o.append(person(340, 288, 84, shirt=NAVY, skin=1, hair='#1e1c1a', helmet=True, upper=True, arms=[(366, 268)]))
    # 목록을 확인하는 여성
    o.append(person(206, 384, 176, shirt=TEAL, pants='#3d4658', skin=0, hair='#3a2a20', long=True, vest='#f08a3c', arms=[(186, 284), (228, 280)]))
    o += [rect(184, 262, 46, 34, '#ffffff', 3, 'stroke="#8d97a8" stroke-width="2"'), line(192, 274, 222, 274, '#8d97a8', 2), line(192, 284, 214, 284, '#8d97a8', 2), rect(200, 258, 14, 6, '#8d97a8', 2)]
    o += [rect(84, 356, 50, 44, '#b98a52', 3), rect(140, 366, 40, 34, '#c9a06a', 3), line(109, 356, 109, 370, '#8a6436', 3)]
    return svg(''.join(o), '#e6e9ee')


# ---------- 도표 ----------
def bar_chart(title, cats, vals, ymax, step, unit='', color=AMBER):
    x0, y0, x1, y1 = 86, 82, 606, 344
    o = [text(W / 2, 48, title, 25, INK, weight=700)]
    for v in range(0, ymax + 1, step):
        y = y1 - (y1 - y0) * v / ymax
        o += [line(x0, y, x1, y, '#d5d9e0', 1.5), text(x0 - 12, y + 7, str(v), 20, GREY, 'end')]
    bw = (x1 - x0) / len(cats)
    for i, (c, v) in enumerate(zip(cats, vals)):
        h = (y1 - y0) * v / ymax; bx = x0 + i * bw + bw * .2
        o += [rect(bx, y1 - h, bw * .6, h, color, 5), text(bx + bw * .3, y1 - h - 10, str(v), 21, INK, weight=700), text(bx + bw * .3, y1 + 30, c, 21, INK)]
    o.append(line(x0, y1, x1, y1, INK, 2.5))
    if unit: o.append(text(x0 - 62, y0 - 14, unit, 17, GREY, 'start'))
    return svg(''.join(o), '#fbfaf6')


def line_chart(title, xs, series, ymax, step, unit=''):
    x0, y0, x1, y1 = 86, 112, 596, 344
    o = [text(W / 2, 44, title, 25, INK, weight=700)]
    lx = W / 2 - 150
    for k, s in enumerate(series):
        o += [line(lx + k * 180, 78, lx + k * 180 + 34, 78, s['color'], 6), circ(lx + k * 180 + 17, 78, 7, s['color']), text(lx + k * 180 + 44, 85, s['name'], 21, INK, 'start')]
    for v in range(0, ymax + 1, step):
        y = y1 - (y1 - y0) * v / ymax
        o += [line(x0, y, x1, y, '#d5d9e0', 1.5), text(x0 - 12, y + 7, str(v), 20, GREY, 'end')]
    px = lambda i: x0 + (x1 - x0) * i / (len(xs) - 1)
    py = lambda v: y1 - (y1 - y0) * v / ymax
    for i, x in enumerate(xs): o.append(text(px(i), y1 + 30, str(x), 21, INK))
    for s in series:
        pts = ' '.join(f'{px(i):.1f},{py(v):.1f}' for i, v in enumerate(s['vals']))
        o.append(f'<polyline points="{pts}" fill="none" stroke="{s["color"]}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>')
        for i, v in enumerate(s['vals']): o.append(circ(px(i), py(v), 7, s['color'], 'stroke="#fbfaf6" stroke-width="2.5"'))
        for i in (0, len(xs) - 1):   # 처음과 끝 값만 적는다. 위에 있는 선은 점 위에, 아래 선은 점 아래에
            v = s['vals'][i]; up = v >= max(t['vals'][i] for t in series)
            o.append(text(px(i) + (14 if i == 0 else -14), py(v) + (-14 if up else 28), str(v), 20, s['color'], 'start' if i == 0 else 'end', 700))
    o.append(line(x0, y1, x1, y1, INK, 2.5))
    if unit: o.append(text(x0 - 62, y0 - 14, unit, 17, GREY, 'start'))
    return svg(''.join(o), '#fbfaf6')


def pie_chart(title, parts):
    cx, cy, r = 196, 236, 134
    o = [text(W / 2, 46, title, 25, INK, weight=700)]
    a = -90.0
    for i, (name, pct, color) in enumerate(parts):
        b = a + 360 * pct / 100
        p = lambda t, rr=r: (cx + rr * math.cos(math.radians(t)), cy + rr * math.sin(math.radians(t)))
        (xa, ya), (xb, yb) = p(a), p(b)
        o.append(f'<path d="M{cx},{cy} L{xa:.1f},{ya:.1f} A{r},{r} 0 {1 if b - a > 180 else 0} 1 {xb:.1f},{yb:.1f} Z" fill="{color}" stroke="#fbfaf6" stroke-width="3"/>')
        mx, my = p((a + b) / 2, r * .62)
        if pct >= 8: o.append(text(mx, my + 8, f'{pct}%', 22, '#ffffff' if color != AMBER else INK, weight=700))
        ly = 150 + i * 56
        o += [rect(378, ly - 20, 26, 26, color, 6), text(416, ly + 1, name, 23, INK, 'start'), text(604, ly + 1, f'{pct}%', 23, INK, 'end', 700)]
        a = b
    return svg(''.join(o), '#fbfaf6')


def table(title, header, rows, widths):
    x0, y0, rh = 30, 84, 62
    o = [text(W / 2, 48, title, 25, INK, weight=700)]
    tw = sum(widths)
    o.append(rect(x0, y0, tw, rh, NAVY, 10))
    o.append(rect(x0, y0 + rh - 12, tw, 12, NAVY))
    for r_, row in enumerate(rows):
        y = y0 + rh * (r_ + 1)
        o.append(rect(x0, y, tw, rh, '#ffffff' if r_ % 2 == 0 else '#f1f3f7'))
        o.append(line(x0, y + rh, x0 + tw, y + rh, '#d5d9e0', 1.5))
    x = x0
    for c, wd in enumerate(widths):
        cx = x + wd / 2
        for k, part in enumerate(header[c].split('|')): o.append(text(cx, y0 + (38 if '|' not in header[c] else 27 + k * 22), part, 19, '#ffffff', weight=700))
        for r_, row in enumerate(rows): o.append(text(cx, y0 + rh * (r_ + 1) + 39, row[c], 23, INK, weight=700 if c == 0 else 500))
        x += wd
    o.append(rect(x0, y0, tw, rh * (len(rows) + 1), 'none', 10, f'stroke="{NAVY}" stroke-width="2.5"'))
    return svg(''.join(o), '#fbfaf6')


PICS = {
    'b7-1': meeting, 'b7-2': site, 'b7-3': cafe, 'b7-4': busstop,
    'b7-5': lambda: bar_chart('Monthly Sales (cars)', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], [200, 250, 220, 300, 380, 450], 500, 100),
    'b7-6': lambda: line_chart('Store Sales and Online Sales', [2020, 2021, 2022, 2023, 2024, 2025],
                               [dict(name='Store', vals=[80, 75, 70, 60, 50, 45], color=NAVY), dict(name='Online', vals=[20, 30, 45, 62, 75, 85], color=AMBER)], 100, 20, '(billion won)'),
    'b7-7': lambda: pie_chart('How Employees Get to Work', [('Car', 45, NAVY), ('Subway', 30, AMBER), ('Bus', 15, TEAL), ('Walk', 10, RED)]),
    'b7-8': lambda: table('Three Hotels', ['Hotel', 'Price|per night', 'Distance|to airport', 'Breakfast', 'Rating'],
                          [['A', '$80', '5 km', 'Yes', '4.2'], ['B', '$120', '1 km', 'Yes', '4.6'], ['C', '$60', '12 km', 'No', '3.8']], [90, 130, 140, 120, 100]),
    'm2': office,
    'm3': lambda: bar_chart('Visitors to City Park (thousands)', ['Spring', 'Summer', 'Fall', 'Winter'], [300, 520, 410, 150], 600, 100, color=TEAL),
    'm4': park,
    'm5': lambda: line_chart('Office Electricity Use', ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'], [dict(name='Electricity', vals=[70, 55, 50, 95, 60, 65], color=RED)], 100, 20, '(thousand kWh)'),
    'm6': warehouse,
    'm7': lambda: pie_chart('Team Budget', [('Salaries', 50, NAVY), ('Equipment', 20, AMBER), ('Travel', 15, TEAL), ('Training', 10, RED), ('Other', 5, GREY)]),
}

if __name__ == '__main__':
    os.makedirs('pics', exist_ok=True)
    for k, f in PICS.items():
        open(f'pics/{k}.svg', 'w', encoding='utf-8').write(f())
    print('pics', len(PICS))
