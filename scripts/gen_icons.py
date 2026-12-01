#!/usr/bin/env python3
"""KAMPUS TDIU app ikonlari — stdlib-only PNG generator (PIL shart emas).
Navy kvadrat + oltin ochiq kitob + firuza halqa. Reproducible: python3 scripts/gen_icons.py"""
import zlib, struct, math, os

def px(size, ss=4):
    S = size * ss  # supersample
    buf = [0] * (S * S * 3)
    navy = (11, 18, 32); gold = (232, 195, 95); gold_d = (201, 162, 74); cyan = (110, 231, 255)
    cx = S / 2
    rad = S * 0.20                      # tashqi yumaloq burchak radiusi
    book_w = S * 0.52; book_h = S * 0.34
    book_top = S * 0.36; book_bot = book_top + book_h
    def set_px(x, y, rgb):
        i = (y * S + x) * 3
        buf[i], buf[i+1], buf[i+2] = rgb
    for y in range(S):
        for x in range(S):
            # fon — navy (yumaloq burchaklar)
            dx = max(rad - x, 0, x - (S - 1 - rad))
            dy = max(rad - y, 0, y - (S - 1 - rad))
            if dx * dx + dy * dy > rad * rad:
                set_px(x, y, (0, 0, 0)); continue
            set_px(x, y, navy)
            # firuza halqa
            dcx, dcy = x - cx, y - S * 0.5
            rr = math.hypot(dcx, dcy)
            ring_r, ring_w = S * 0.415, S * 0.028
            if abs(rr - ring_r) < ring_w:
                set_px(x, y, cyan); continue
            # oltin kitob — ikki qanot
            in_x = abs(x - cx) < book_w / 2
            if in_x and book_top < y < book_bot:
                spine = abs(x - cx) < S * 0.012
                # qanotlar: yuqori markazga ko'tarilgan (kitob ko'rinishi)
                wing = abs(x - cx) / (book_w / 2)
                y_edge = book_top + (1 - wing) * 0  # tekis tepa
                if not spine:
                    # kitob qanotlari pastga kavis — pastki qirrasi V shaklida
                    y_bottom = book_bot - (1 - wing) * S * 0.075
                    if y < y_bottom:
                        set_px(x, y, gold)
                    if abs(y - y_bottom) < S * 0.014:
                        set_px(x, y, gold_d)
                else:
                    set_px(x, y, gold_d)
    # downsample (box filter)
    out = []
    f = ss * ss
    for y in range(size):
        row = bytearray()
        for x in range(size):
            r = g = b = 0
            for dy in range(ss):
                for dx in range(ss):
                    i = (((y * ss + dy) * S) + (x * ss + dx)) * 3
                    r += buf[i]; g += buf[i+1]; b += buf[i+2]
            row += bytes([r // f, g // f, b // f])
        out.append(bytes(row))
    raw = b''.join(b'\x00' + row for row in out)
    def chunk(tag, data):
        c = tag + data
        return struct.pack('>I', len(data)) + c + struct.pack('>I', zlib.crc32(c) & 0xffffffff)
    ihdr = struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', ihdr) + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b'')

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
for size, name in [(192, 'icon-192.png'), (512, 'icon-512.png'), (180, 'apple-touch-icon.png')]:
    p = os.path.join(root, 'kampus-app', 'assets', name)
    with open(p, 'wb') as f:
        f.write(px(size))
    print('wrote', p, os.path.getsize(p), 'bytes')
