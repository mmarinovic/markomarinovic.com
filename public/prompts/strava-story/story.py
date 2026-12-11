#!/usr/bin/env python3
"""Strava share story (9:16) in the 'terminal' style: animated MP4 + PNG of the final frame.

Usage:
  python3 story.py --streams streams.json --meta meta.json --out OUTDIR [--tiles TILEDIR] [--fonts FONTDIR]

streams.json: the raw object returned by Strava get_activity_streams (no resolution) with
  time, location, heart_rate, distance, altitude, cadence (heart_rate/cadence optional).
meta.json: sport, date, lang, hr_zones, nth, ytd_km, gear, ... (see markomarinovic.com/prompts/strava-story).
"""
import argparse, json, math, os, subprocess, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np, cairo
from PIL import Image, ImageDraw, ImageFont

W, H, FPS, DUR = 1080, 1920, 30, 8.0
BG = (10, 10, 10)
FONT_URLS = {'intertight.ttf': 'https://raw.githubusercontent.com/google/fonts/main/ofl/intertight/InterTight%5Bwght%5D.ttf',
             'jbmono.ttf': 'https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf'}
L10N = {
    'hr': dict(sport={'run': 'trčanje', 'ride': 'vožnja'}, splits_run='SPLITOVI /km', splits_ride='SPLITOVI /5 km · km/h', hr='PULS · ZONE',
               nth={'run': '{n}. trčanje u {y}.', 'ride': '{n}. vožnja u {y}.'}, ytd='{km} km ove godine', drift='drift {d} %',
               dec=',', thou='.', elev='m'),
    'en': dict(sport={'run': 'run', 'ride': 'ride'}, splits_run='SPLITS /km', splits_ride='SPLITS /5 km · km/h', hr='HEART RATE · ZONES',
               nth={'run': 'run #{n} of {y}', 'ride': 'ride #{n} of {y}'}, ytd='{km} km this year', drift='drift {d} %',
               dec='.', thou=',', elev='m'),
}

def fnum(x, dec, L):
    s = f'{x:,.{dec}f}'.replace(',', 'X').replace('.', L['dec']).replace('X', L['thou'])
    return s
def mmss(s): s = int(round(s)); return f'{s // 60}:{s % 60:02d}'
def hms(s):
    s = int(round(s)); h, m = divmod(s, 3600); m, sec = divmod(m, 60)
    return f'{h}:{m:02d}:{sec:02d}' if h else f'{m}:{sec:02d}'

def ensure_fonts(d):
    os.makedirs(d, exist_ok=True)
    for f, u in FONT_URLS.items():
        p = os.path.join(d, f)
        if not os.path.exists(p): open(p, 'wb').write(urllib.request.urlopen(u, timeout=30).read())
    return os.path.join(d, 'intertight.ttf'), os.path.join(d, 'jbmono.ttf')

def font(p, s, w):
    f = ImageFont.truetype(p, s)
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f

# ---------- facts ----------
def compute(S, M):
    T, D = S['time'], S['distance']
    sport = M.get('sport', 'run')
    out = dict(sport=sport)
    # HR zones (% of time), bounds = upper limits of Z1..Z4 in bpm
    if S.get('heart_rate') and M.get('hr_zones'):
        Zb = M['hr_zones']; zs = [0.0] * 5
        for i in range(1, len(T)):
            dt = T[i] - T[i - 1]
            if dt > 30: continue
            h = S['heart_rate'][i]; k = next((j for j, b in enumerate(Zb) if h <= b), 4); zs[k] += dt
        tot = sum(zs) or 1
        pct = [z / tot * 100 for z in zs]
        r = [int(p) for p in pct]; rem = 100 - sum(r)
        for i in sorted(range(5), key=lambda i: -(pct[i] - r[i]))[:rem]: r[i] += 1
        out['zones'] = r
    # splits: per km for runs (sec/km), per 5 km for rides (km/h)
    step = 1000 if sport == 'run' else 5000
    splits, last_t, nxt = [], 0.0, step
    for i in range(1, len(D)):
        if D[i] >= nxt:
            f = (nxt - D[i - 1]) / max(D[i] - D[i - 1], 1e-6); tt = T[i - 1] + (T[i] - T[i - 1]) * f
            splits.append(tt - last_t); last_t = tt; nxt += step
    out['splits'] = splits
    # aerobic decoupling (speed/HR, first vs second half)
    if S.get('heart_rate'):
        v = S.get('velocity_smooth') or [0] * len(T); half = T[-1] / 2
        def eff(a, b):
            idx = [i for i in range(len(T)) if a <= T[i] < b and v[i] > 0.5 and S['heart_rate'][i] > 0]
            return (sum(v[i] for i in idx) / len(idx)) / (sum(S['heart_rate'][i] for i in idx) / len(idx)) if idx else None
        e1, e2 = eff(0, half), eff(half, 1e9)
        if e1 and e2: out['drift'] = (e1 - e2) / e1 * 100
    if S.get('cadence'):
        c = [x for x in S['cadence'] if x > 0]; out['cad'] = sum(c) / len(c) if c else None
    return out

# ---------- map ----------
def merc(la, lo): return ((lo + 180) / 360, (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2)
def make_cam(P, bw, bh, cx, cy, pad=0.12):
    xs = [merc(*p)[0] for p in P]; ys = [merc(*p)[1] for p in P]
    sc = min(bw * (1 - 2 * pad) / max(max(xs) - min(xs), 1e-9), bh * (1 - 2 * pad) / max(max(ys) - min(ys), 1e-9))
    return dict(S=sc, mx=(min(xs) + max(xs)) / 2, my=(min(ys) + max(ys)) / 2, cx=cx, cy=cy)
def proj(c, la, lo):
    x, y = merc(la, lo); return (c['cx'] + (x - c['mx']) * c['S'], c['cy'] + (y - c['my']) * c['S'])
LAY = {'b': 'Canvas/World_Dark_Gray_Base', 'r': 'Canvas/World_Dark_Gray_Reference'}
def tile(td, l, z, x, y):
    p = f'{td}/{l}_{z}_{x}_{y}.png'
    if not os.path.exists(p):
        u = f'https://server.arcgisonline.com/ArcGIS/rest/services/{LAY[l]}/MapServer/tile/{z}/{y}/{x}'
        open(p, 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'strava-share-story/1.0'}), timeout=20).read())
    return p
def basemap(td, c, w, h, ox, oy):
    os.makedirs(td, exist_ok=True)
    LUT = [max(0, min(255, int((v - 12) * 0.78))) for v in range(256)]
    out = None
    for l in ('b', 'r'):
        z = max(3, min(16, math.ceil(math.log2(c['S'] / 256)) if l == 'b' else math.floor(math.log2(c['S'] / 256)) + 1))
        N = 256 * 2 ** z
        px0 = (c['mx'] - (c['cx'] - ox) / c['S']) * N; px1 = px0 + w / c['S'] * N
        py0 = (c['my'] - (c['cy'] - oy) / c['S']) * N; py1 = py0 + h / c['S'] * N
        xs = range(int(px0 // 256), int(px1 // 256) + 1); ys = range(int(py0 // 256), int(py1 // 256) + 1)
        keys = [(l, z, tx, ty) for tx in xs for ty in ys]
        with ThreadPoolExecutor(12) as ex: list(ex.map(lambda k: tile(td, *k), keys))
        mos = Image.new('RGBA', (len(xs) * 256, len(ys) * 256), (0, 0, 0, 0))
        for i, tx in enumerate(xs):
            for j, ty in enumerate(ys):
                im = Image.open(f'{td}/{l}_{z}_{tx}_{ty}.png')
                im = im.convert('RGB').point(LUT * 3).convert('RGBA') if l == 'b' else im.convert('RGBA')
                mos.paste(im, (i * 256, j * 256))
        im = mos.resize((w, h), Image.BICUBIC, box=(px0 - xs[0] * 256, py0 - ys[0] * 256, px1 - xs[0] * 256, py1 - ys[0] * 256))
        if l == 'b': out = im
        else: im.putalpha(im.getchannel('A').point(lambda v: int(v * 0.85))); out = Image.alpha_composite(out, im)
    return out.convert('RGB')

# ---------- render ----------
def ease(x): return x * x * (3 - 2 * x)
def fade(t, t0, d=0.45): return max(0.0, min(1.0, (t - t0) / d))
def col(c, a): return tuple(int(BG[i] + (c[i] - BG[i]) * a) for i in range(3))

def build(S, M, X, FT, FM, td):
    L = L10N[M.get('lang', 'en')]
    P, D = S['location'], S['distance']
    MAPY, MAPH = 600, 500
    cam = make_cam(P, 920, MAPH, 540, MAPY + MAPH / 2)
    try: MAP = basemap(td, cam, 920, MAPH, 80, MAPY); credit = True
    except Exception: MAP = Image.new('RGB', (920, MAPH), (20, 20, 20)); credit = False
    bg = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(bg)
    for x in range(0, W + 1, 60): d.line([x, 0, x, H], fill=(27, 27, 27), width=2)
    for y in range(0, H + 1, 60): d.line([0, y, W, y], fill=(27, 27, 27), width=2)
    mask = Image.new('L', (920, MAPH), 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, 919, MAPH - 1], radius=18, fill=255)
    bg.paste(MAP, (80, MAPY), mask)
    pts = [proj(cam, *p) for p in P]
    sport = X['sport']; dec = 2 if sport == 'run' else 1
    dist = fnum(M['distance_km'], dec, L)
    if sport == 'run': mid = f"{mmss(M['moving_time_s'] / M['distance_km'])} /km"
    else: mid = f"{fnum(M['distance_km'] / (M['moving_time_s'] / 3600), 1, L)} km/h"
    sub = f"{hms(M['moving_time_s'])}  ·  {mid}  ·  {fnum(M.get('elevation_m', 0), 0, L)} m  ·  {M['date']}"
    splits = X.get('splits') or []
    foot1 = []
    if M.get('nth'): foot1.append(L['nth'][sport].format(n=M['nth'], y=M.get('year', '')))
    if M.get('ytd_km'): foot1.append(L['ytd'].format(km=fnum(M['ytd_km'], 0, L)))
    foot2 = []
    if X.get('drift') is not None: foot2.append(L['drift'].format(d=fnum(X['drift'], 1, L)))
    if X.get('cad'): foot2.append(f"{X['cad']:.0f} {'spm' if sport == 'run' else 'rpm'}")
    if M.get('gear'): foot2.append(M['gear'])

    def frame(t):
        a = np.zeros((H, W, 4), np.uint8); a[:, :, :3] = np.asarray(bg)[:, :, ::-1]; a[:, :, 3] = 255
        s = cairo.ImageSurface.create_for_data(a, cairo.FORMAT_ARGB32, W, H); cr = cairo.Context(s)
        cr.set_source_rgba(0.04, 0.04, 0.04, max(0, 1 - t / 0.5)); cr.rectangle(80, MAPY, 920, MAPH); cr.fill()
        cr.save(); cr.rectangle(82, MAPY + 2, 916, MAPH - 4); cr.clip()
        prog = ease(min(1, max(0, (t - 0.8) / 3.0))); Lr = D[-1] * prog
        cr.set_line_join(cairo.LINE_JOIN_ROUND); cr.set_line_cap(cairo.LINE_CAP_ROUND)
        cr.move_to(*pts[0]); hx, hy = pts[0]
        for i in range(1, len(pts)):
            if D[i] <= Lr: cr.line_to(*pts[i]); hx, hy = pts[i]
            else:
                seg = D[i] - D[i - 1]; u = (Lr - D[i - 1]) / seg if seg else 0
                hx = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u; hy = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u
                cr.line_to(hx, hy); break
        path = cr.copy_path()
        for wm, al in ((6, 0.06), (3.2, 0.12), (1, 1.0)):
            cr.new_path(); cr.append_path(path); cr.set_source_rgba(1, 1, 1, al); cr.set_line_width(7 * wm); cr.stroke()
        if 0 < prog < 1:
            for r, al in ((40, 0.07), (22, 0.18), (11, 0.5), (6, 1.0)):
                cr.arc(hx, hy, r, 0, 2 * math.pi); cr.set_source_rgba(1, 1, 1, al); cr.fill()
        cr.restore(); s.flush()
        im = Image.fromarray(a[:, :, [2, 1, 0]].copy(), 'RGB'); d = ImageDraw.Draw(im)
        d.rounded_rectangle([80, MAPY, 1000, MAPY + MAPH], radius=18, outline=(255, 255, 255), width=3)
        cmd = '$ strava show --last'; n = int(len(cmd) * min(1, t / 0.8))
        d.text((80, 170), cmd[:n] + ('▌' if t < 1.2 and int(t * 4) % 2 == 0 else ''), font=font(FM, 28, 500), fill=(150, 150, 150))
        a1 = fade(t, 0.8); big = font(FT, 270, 900)
        d.text((66, 200), dist, font=big, fill=col((255, 255, 255), a1))
        d.text((66 + d.textlength(dist, font=big) + 18, 420), 'km', font=font(FM, 40, 500), fill=col((150, 150, 150), a1), anchor='ls')
        d.text((80, 540), sub, font=font(FM, 26, 500), fill=col((150, 150, 150), a1))
        if credit: d.text((990, MAPY + MAPH - 10), 'Esri, HERE, Garmin, © OpenStreetMap', font=font(FM, 13, 400), fill=(90, 90, 90), anchor='rd')
        y = MAPY + MAPH + 40
        if splits:
            a2 = fade(t, 2.2)
            d.text((80, y), L['splits_run'] if sport == 'run' else L['splits_ride'], font=font(FM, 20, 600), fill=col((150, 150, 150), a2))
            vals = splits if sport == 'run' else [5000 / s_ * 3.6 for s_ in splits]
            best = min(vals) if sport == 'run' else max(vals); lo, hi = min(vals), max(vals)
            n_ = len(vals); unit = 1 if sport == 'run' else 5
            def rel(v): return ((hi - v) / (hi - lo) if sport == 'run' else (v - lo) / (hi - lo)) if hi > lo else 1
            if n_ <= 7:
                gap = 24; bw = (920 - gap * (n_ - 1)) / n_
                for i, v in enumerate(vals):
                    x = 80 + i * (bw + gap); hgt = 70 + rel(v) * 80
                    grow = ease(min(1, max(0, (t - 2.2 - i * 0.08) / 0.5))); y1 = y + 190; y0 = y1 - hgt * grow
                    if grow > 0:
                        if v == best: d.rounded_rectangle([x, y0, x + bw, y1], radius=8, fill=(255, 255, 255))
                        else: d.rounded_rectangle([x, y0, x + bw, y1], radius=8, outline=(255, 255, 255), width=3)
                    lab = mmss(v) if sport == 'run' else fnum(v, 1, L)
                    d.text((x + bw / 2, y1 + 30), lab, font=font(FM, 24 if n_ <= 5 else 20, 800 if v == best else 400),
                           fill=col((255, 255, 255) if v == best else (150, 150, 150), a2), anchor='mm')
            else:
                gap = 6 if n_ <= 30 else 3; bw = (920 - gap * (n_ - 1)) / n_; y1 = y + 175
                ib = vals.index(best); iw = vals.index(hi if sport == 'run' else lo)
                for i, v in enumerate(vals):
                    x = 80 + i * (bw + gap); hgt = 40 + rel(v) * 105
                    grow = ease(min(1, max(0, (t - 2.2 - i * (0.6 / n_)) / 0.4)))
                    if grow > 0:
                        fillc = (255, 255, 255) if i == ib else (120, 120, 120)
                        d.rounded_rectangle([x, y1 - hgt * grow, x + bw, y1], radius=min(5, bw / 2), fill=col(fillc, 1))
                tick = 5 if n_ <= 30 else 10
                for k in range(tick, n_ + 1, tick):
                    x = 80 + (k - 1) * (bw + gap) + bw / 2
                    d.text((x, y1 + 26), f'{k * unit}', font=font(FM, 18, 400), fill=col((110, 110, 110), a2), anchor='mm')
                lab_b = (mmss(best) if sport == 'run' else fnum(best, 1, L) + ' km/h')
                lab_w = (mmss(vals[iw]) if sport == 'run' else fnum(vals[iw], 1, L) + ' km/h')
                fastest = {'hr': 'najbrži', 'en': 'fastest'}[M.get('lang', 'en')]; slowest = {'hr': 'najsporiji', 'en': 'slowest'}[M.get('lang', 'en')]
                d.text((80, y1 + 58), f"{fastest} {lab_b} · km {(ib + 1) * unit}", font=font(FM, 22, 800), fill=col((255, 255, 255), a2))
                d.text((1000, y1 + 58), f"{slowest} {lab_w} · km {(iw + 1) * unit}", font=font(FM, 22, 400), fill=col((150, 150, 150), a2), anchor='ra')
                y += 25
            y += 270
        if X.get('zones'):
            a3 = fade(t, 3.0)
            d.text((80, y), L['hr'], font=font(FM, 20, 600), fill=col((150, 150, 150), a3))
            cw, cg = 172, 15
            for i, p in enumerate(X['zones']):
                x = 80 + i * (cw + cg); on = p > 0
                d.text((x, y + 34), f'Z{i+1}', font=font(FM, 20, 700), fill=col((150, 150, 150) if on else (70, 70, 70), a3))
                d.text((x, y + 60), f'{p} %', font=font(FT, 46, 800), fill=col((255, 255, 255) if on else (70, 70, 70), a3))
                d.rounded_rectangle([x, y + 126, x + cw, y + 134], radius=4, fill=col((45, 45, 45), a3))
                if on:
                    fw = max(8, cw * p / 100 * ease(a3))
                    d.rounded_rectangle([x, y + 126, x + fw, y + 134], radius=4, fill=col((255, 255, 255), a3))
            y += 168
        a4 = fade(t, 3.6)
        for k, line in enumerate((foot1, foot2)):
            if line: d.text((80, y + k * 38), '  ·  '.join(line), font=font(FM, 24, 500), fill=col((150, 150, 150), a4))
        return im
    return frame

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--streams', required=True); ap.add_argument('--meta', required=True); ap.add_argument('--out', required=True)
    ap.add_argument('--tiles', default=os.path.expanduser('~/.cache/strava-share/tiles')); ap.add_argument('--fonts', default=os.path.expanduser('~/.cache/strava-share/fonts'))
    a = ap.parse_args()
    raw = json.load(open(a.streams))
    S = json.loads(raw[0]['text']) if isinstance(raw, list) else raw
    M = json.load(open(a.meta))
    FT, FM = ensure_fonts(a.fonts)
    X = compute(S, M); X.update({k: M[k] for k in ('zones', 'splits') if k in M})
    frame = build(S, M, X, FT, FM, a.tiles)
    os.makedirs(a.out, exist_ok=True)
    stem = os.path.join(a.out, M.get('name', 'story'))
    frame(DUR - 0.01).save(stem + '.png')
    tmp = stem + '.tmp.mp4'
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', tmp], stdin=subprocess.PIPE)
    for f in range(int(DUR * FPS)): p.stdin.write(frame(f / FPS).tobytes())
    p.stdin.close()
    if p.wait() == 0: os.replace(tmp, stem + '.mp4')
    print(json.dumps({'png': stem + '.png', 'mp4': stem + '.mp4', 'facts': {k: v for k, v in X.items() if k != 'splits'}}, ensure_ascii=False))

if __name__ == '__main__':
    main()
