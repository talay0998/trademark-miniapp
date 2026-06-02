#!/usr/bin/env python3
"""生成 tabBar 图标 PNG 文件（81x81 像素，简单几何图形）"""
import struct, zlib, os

def make_png(w, h, pixels):
    """pixels: list of (r,g,b,a) for each pixel, row by row"""
    def chunk(c, d):
        return struct.pack('>I', len(d)) + c + d + struct.pack('>I', zlib.crc32(c + d) & 0xffffffff)
    raw = b''
    for y in range(h):
        raw += b'\x00'
        for x in range(w):
            idx = (y * w + x) * 4
            raw += bytes(pixels[idx:idx+4])
    return (b'\x89PNG\r\n\x1a\n'
            + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(raw))
            + chunk(b'IEND', b''))

def draw_circle(w, h, color, filled=False):
    """画圆形图标"""
    cx, cy, r = w//2, h//2, min(w,h)//2 - 4
    pixels = []
    for y in range(h):
        for x in range(w):
            dx, dy = x - cx, y - cy
            dist = (dx*dx + dy*dy) ** 0.5
            if filled:
                if dist <= r:
                    pixels.extend(color)
                else:
                    pixels.extend([0,0,0,0])
            else:
                if abs(dist - r) < 2.5:
                    pixels.extend(color)
                else:
                    pixels.extend([0,0,0,0])
    return pixels

def draw_search(w, h, color):
    """画搜索图标（圆圈+手柄）"""
    cx, cy, r = w//2 - 4, h//2 - 4, min(w,h)//3
    pixels = []
    for y in range(h):
        for x in range(w):
            dx, dy = x - cx, y - cy
            dist = (dx*dx + dy*dy) ** 0.5
            # 圆圈
            circle = abs(dist - r) < 2.2
            # 手柄线（右下角斜线）
            hx, hy = x - (cx + r*0.7), y - (cy + r*0.7)
            handle = hx > -2 and hy > -2 and abs(hx - hy) < 2.5 and (hx*hx + hy*hy) < (r*1.8)**2
            if circle or handle:
                pixels.extend(color)
            else:
                pixels.extend([0,0,0,0])
    return pixels

def draw_home(w, h, color):
    """画首页图标（简单房子形状）"""
    cx = w // 2
    pixels = []
    for y in range(h):
        for x in range(w):
            drawn = False
            # 屋顶（三角形）
            roof_y = h // 3
            if y >= 4 and y < roof_y:
                span = int((y - 4) * (w // 2 - 4) / (roof_y - 4))
                if abs(x - cx) <= span and abs(x - cx) >= span - 2:
                    drawn = True
                if y >= roof_y - 3 and abs(x - cx) <= span:
                    drawn = True
            # 墙体（矩形）
            wall_l, wall_r = cx - w//3, cx + w//3
            wall_t, wall_b = roof_y, h - 4
            if wall_t <= y <= wall_b and (abs(x - wall_l) < 2 or abs(x - wall_r) < 2):
                drawn = True
            if y >= wall_b - 2 and wall_l <= x <= wall_r:
                drawn = True
            # 门
            door_l, door_r = cx - w//8, cx + w//8
            door_t, door_b = wall_b - h//3, wall_b
            if door_t <= y <= door_b and (abs(x - door_l) < 2 or abs(x - door_r) < 2):
                drawn = True
            if y >= door_b - 2 and door_l <= x <= door_r:
                drawn = True
            if drawn:
                pixels.extend(color)
            else:
                pixels.extend([0,0,0,0])
    return pixels

def draw_profile(w, h, color):
    """画个人中心图标（人头+身体）"""
    cx = w // 2
    pixels = []
    # 头
    head_cy, head_r = h//3, min(w,h)//5
    # 身体（半圆/弧线）
    body_cy, body_rx, body_ry = h - h//4, w//3, h//4
    for y in range(h):
        for x in range(w):
            drawn = False
            # 头（圆）
            dx, dy = x - cx, y - head_cy
            if abs((dx*dx + dy*dy)**0.5 - head_r) < 2.2:
                drawn = True
            # 身体（上半椭圆弧）
            if y > head_cy + head_r - 2:
                dx2 = (x - cx) / body_rx
                dy2 = (y - body_cy) / body_ry
                dist = dx2*dx2 + dy2*dy2
                if 0.7 < dist < 1.3 and y < body_cy + body_ry:
                    drawn = True
            if drawn:
                pixels.extend(color)
            else:
                pixels.extend([0,0,0,0])
    return pixels

# 输出目录
out = r'c:\Users\Administrator\WorkBuddy\20260601182538\trademark-miniapp\images'
os.makedirs(out, exist_ok=True)

gray = (156, 163, 175, 255)
blue = (59, 130, 246, 255)
S = 81

icons = {
    'tab-home.png':      (draw_home, gray),
    'tab-home-active.png': (draw_home, blue),
    'tab-search.png':    (draw_search, gray),
    'tab-search-active.png': (draw_search, blue),
    'tab-profile.png':   (draw_profile, gray),
    'tab-profile-active.png': (draw_profile, blue),
}

for fname, (func, color) in icons.items():
    pixels = func(S, S, color)
    path = os.path.join(out, fname)
    with open(path, 'wb') as f:
        f.write(make_png(S, S, pixels))
    print(f'  ✓ {fname} ({os.path.getsize(path)} bytes)')

print('所有图标生成完毕')
