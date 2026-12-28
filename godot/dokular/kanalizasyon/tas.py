# Kanalizasyon taş duvarı: dikişsiz döşenen renk + normal + pürüzlülük dokusu (Musgrave ridged multifractal).
# Kullanım: python tas.py [klasör]     (numpy + Pillow)
import os, sys
import numpy as np
from PIL import Image

N = 1024
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(7)
Y, X = np.mgrid[0:N, 0:N] / N

def noise(x, y, period, seed):   # periyodik gradyan gürültüsü (-1..1), kenarlarda dikişsiz
    g = np.random.default_rng(seed).uniform(0, 2 * np.pi, (period, period))
    xs, ys = x * period, y * period
    xi, yi = np.floor(xs).astype(int), np.floor(ys).astype(int)
    xf, yf = xs - xi, ys - yi
    def dot(ix, iy, dx, dy):
        a = g[iy % period, ix % period]
        return np.cos(a) * dx + np.sin(a) * dy
    f = lambda t: t * t * t * (t * (t * 6 - 15) + 10)
    u, v = f(xf), f(yf)
    a = dot(xi, yi, xf, yf) * (1 - u) + dot(xi + 1, yi, xf - 1, yf) * u
    b = dot(xi, yi + 1, xf, yf - 1) * (1 - u) + dot(xi + 1, yi + 1, xf - 1, yf - 1) * u
    return (a * (1 - v) + b * v) * 1.41

def fbm(x, y, period, octaves, seed):
    s, amp, total = 0, 1.0, 0
    for o in range(octaves):
        s = s + noise(x, y, period << o, seed + o) * amp
        total += amp; amp *= .5
    return s / total

def ridged(x, y, period, octaves, seed, H=.9, offset=1.0, gain=2.0):   # Musgrave ridged multifractal (0..1)
    signal = (offset - np.abs(noise(x, y, period, seed))) ** 2
    result, total = signal.copy(), 1.0
    for o in range(1, octaves):
        weight = np.clip(signal * gain, 0, 1)
        signal = (offset - np.abs(noise(x, y, period << o, seed + o))) ** 2 * weight
        amp = 2.0 ** (-H * o)
        result += signal * amp; total += amp
    return result / total

def smooth(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

# taşların dizilişi: hafif dalgalı sıralar, her sırada farklı genişlikte bloklar
wx = X + .012 * fbm(X, Y, 6, 4, 11) + .004 * fbm(X, Y, 32, 3, 13)
wy = (Y + .012 * fbm(X, Y, 6, 4, 21) + .004 * fbm(X, Y, 32, 3, 23)) % 1.0
ROWS = 5
row = np.floor(wy * ROWS).astype(int) % ROWS
edge = np.zeros((N, N)); ident = np.zeros((N, N), int); local = np.zeros((N, N))
for r in range(ROWS):
    widths = rng.uniform(.7, 1.45, 3 if r % 2 else 4); cuts = np.concatenate([[0], np.cumsum(widths) / widths.sum()])
    shift = rng.uniform(0, 1)
    m = row == r
    u = (wx[m] + shift) % 1.0
    k = np.clip(np.searchsorted(cuts, u, "right") - 1, 0, len(widths) - 1)
    dx = np.minimum(u - cuts[k], cuts[k + 1] - u)
    fy = (wy[m] * ROWS) % 1.0
    dy = np.minimum(fy, 1 - fy) / ROWS
    rad = .022                      # yuvarlak köşeler
    qx, qy = np.maximum(rad - dx, 0), np.maximum(rad - dy, 0)
    d = np.where((dx < rad) & (dy < rad), rad - np.hypot(qx, qy), np.minimum(dx, dy))
    edge[m] = d; ident[m] = r * 8 + k

chip = fbm(X, Y, 24, 5, 31)
d = edge + chip * .007                                   # kırık kenarlar
stone = smooth(.0045, .0105, d)                          # 0 = derz
bevel = smooth(.004, .036, d)

r1 = ridged(wx, wy, 5, 7, 41)                            # iri sırtlar ve çatlaklar
r2 = ridged(wx, wy, 14, 6, 51)                           # ince damarlar
grain = fbm(X, Y, 96, 3, 61)
pits = smooth(.28, .55, fbm(X, Y, 48, 4, 71))
crack = smooth(.66, .86, ridged(wx + .02 * fbm(X, Y, 8, 4, 81), wy, 4, 6, 91)) * smooth(.0, .35, fbm(X, Y, 3, 3, 93))

tilt = rng.uniform(-1, 1, (ROWS * 8 + 8, 3))
face = .62 + tilt[ident, 0] * .07 + (X - .5) * 0
height = stone * (bevel * .55 + .28 + r1 * .34 + r2 * .09 + grain * .025 - pits * .05 - crack * .16 + tilt[ident, 0] * .05)
mortar = .13 + grain * .05 + fbm(X, Y, 40, 4, 101) * .06
height = np.where(stone > 0, np.maximum(height, mortar), mortar)

# ---- renk ----
def mix(a, b, t): return a + (np.asarray(b, float) - a) * t[..., None]
tones = np.array([(96, 98, 92), (112, 106, 94), (84, 90, 88), (104, 92, 78), (90, 96, 86)], float)
col = tones[(ident * 7 + 3) % len(tones)] * (1 + tilt[ident, 1] * .10)[..., None]
col = col * (.72 + .55 * r1 + .10 * grain)[..., None]
col = mix(col, (176, 168, 148), smooth(.62, .88, r2) * .35)              # açık mineral damarları
col = mix(col, (38, 34, 30), np.clip(crack * .85 + pits * .45, 0, 1))     # çatlak ve gözenek
col = mix(np.ones((N, N, 3)) * (58, 54, 46) * (1 + grain * .5)[..., None], col, stone)
col *= (.55 + .45 * smooth(0, .028, d))[..., None]                        # derz çevresinde gölge
rust = smooth(.12, .5, fbm(X, Y, 3, 5, 111)) * smooth(.45, .75, ridged(X * 1.0, Y, 7, 5, 113))
col = mix(col, (128, 74, 40), rust * .6)
streak = smooth(.05, .55, fbm(X, (Y * .25) % 1.0, 16, 4, 121))            # yukarıdan akan nem izleri
col = col * (1 - .28 * streak)[..., None]
mossn = fbm(X, Y, 6, 6, 131) + .35 * (1 - smooth(.0, .02, d)) - .15
moss = smooth(.12, .38, mossn)
mosscol = mix(np.ones((N, N, 3)) * (48, 66, 30), (104, 122, 44), smooth(-.2, .6, fbm(X, Y, 64, 3, 141)))
col = mix(col, (0, 0, 0), np.zeros((N, N))); col = col + (mosscol - col) * (moss * .88)[..., None]
height = height + moss * (.035 + .03 * fbm(X, Y, 128, 2, 151))

# ---- normal (OpenGL: yeşil yukarı; Godot ve Blender ile uyumlu) ----
s = 14.0
dx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) * .5 * s
dy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) * .5 * s
n = np.dstack([-dx, dy, np.ones((N, N))]); n /= np.linalg.norm(n, axis=2, keepdims=True)
rough = np.clip(.88 - .5 * streak - .2 * (1 - stone) + .1 * moss, .25, 1)   # ıslak yerler parlak

save = lambda a, name, **k: Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(os.path.join(OUT, name), **k)
save(col, "tas_renk.jpg", quality=92)
save((n * .5 + .5) * 255, "tas_normal.png", optimize=True)
save(rough * 255, "tas_puruz.jpg", quality=90)
