"""BUTIK photo treatment: double exposure + horizontal pan blur + brand gradient map + film grain.

Needs Python 3 with Pillow and NumPy (pip install pillow numpy).

Two looks:

1. Portrait (face visible through the glow, motion echo behind the head) — the
   command used for Rea, from "REA-10.jpg" in her press kit:

  python scripts/butik-grade.py REA-10.jpg public/images/artists/rea.jpg \
    --ref public/images/butik-04.jpg public/images/butik-06.jpg public/images/butik-07.jpg \
    --w 1800 --invert-sil 1 --bg-global 1 --edge-fade 0 \
    --zoom 1.55 --focus 0.45 --yfocus 0.27 --sunx 0.48 --suny 0.27 --sunr 0.28 \
    --sharp 0.65 --soft 0.005 --blur 0.06 --ghost 0.12 --ghost-blur 0.6 \
    --ghost-op 0.75 --tex-lo 0.05 --tex-hi 0.9 --gamma 0.52

2. Full silhouette (no face, like butik-04): defaults plus
   --invert-sil 1 --blur 0.075 --ghost 0.10 --gamma 0.7

--invert-sil 1 keeps only the figure (works best on a plain studio backdrop;
add --bg-global 1 when the figure fills the bottom of the frame) and puts it on
a studio gradient with a sun disc. --zoom / --focus / --yfocus set the crop,
--blur and --ghost the pan blur and echo offset, --tex-hi how much of the face
shows, --gamma the overall brightness.

usage: python butik-grade.py SRC OUT --ref REF1 [REF2 ...] [options]
The gradient map is sampled from the brand reference images, so the palette
matches them exactly (luminance -> average colour).
"""
import argparse
import numpy as np
from PIL import Image, ImageFilter

p = argparse.ArgumentParser()
p.add_argument("src")
p.add_argument("out")
p.add_argument("--ref", nargs="+", required=True)
p.add_argument("--w", type=int, default=1800)
p.add_argument("--focus", type=float, default=0.5, help="horizontal crop centre 0..1")
p.add_argument("--yfocus", type=float, default=0.5)
p.add_argument("--blur", type=float, default=0.07, help="pan blur length as share of width")
p.add_argument("--ghost", type=float, default=0.09, help="double-exposure offset as share of width")
p.add_argument("--lo", type=float, default=0.12)
p.add_argument("--hi", type=float, default=0.80)
p.add_argument("--invert-sil", type=float, default=0.0, help="darken subject toward silhouette 0..1")
p.add_argument("--seed", type=int, default=7)
p.add_argument("--gamma", type=float, default=0.8)
p.add_argument("--zoom", type=float, default=1.0, help="crop tighter (1 = fill the frame)")
p.add_argument("--sharp", type=float, default=0.25, help="weight of the near-sharp layer (face detail)")
p.add_argument("--soft", type=float, default=0.018, help="blur of the near-sharp layer, share of width")
p.add_argument("--ghost-blur", type=float, default=1.0, help="blur of the echo, relative to --blur")
p.add_argument("--ghost-op", type=float, default=0.45, help="strength of the double-exposure echo")
p.add_argument("--tex-lo", type=float, default=0.06, help="figure darkest tone (composite mode)")
p.add_argument("--tex-hi", type=float, default=0.20, help="figure lightest tone (composite mode)")
p.add_argument("--bg-global", type=int, default=0, help="1 = backdrop colour from the top strip")
p.add_argument("--edge-fade", type=float, default=1.0, help="fade the figure mask toward the sides (0 = off)")
p.add_argument("--sunx", type=float, default=0.5)
p.add_argument("--suny", type=float, default=0.36)
p.add_argument("--sunr", type=float, default=0.30)
a = p.parse_args()
if a.hi <= a.lo:
    p.error("--hi must be greater than --lo")
if a.ghost < 0:
    p.error("--ghost must be 0 or more")
a.invert_sil = min(max(a.invert_sil, 0.0), 1.0)
rng = np.random.default_rng(a.seed)


def lum(arr):
    return arr[..., 0] * 0.2126 + arr[..., 1] * 0.7152 + arr[..., 2] * 0.0722


# ——— 1. gradient map from the brand references ———
bins = 256
acc = np.zeros((bins, 3))
cnt = np.zeros(bins)
for r in a.ref:
    im = Image.open(r).convert("RGB")
    im.thumbnail((600, 600))
    x = np.asarray(im, dtype=np.float64) / 255.0
    L = lum(x)
    # rank-normalise so every reference spans the full ramp
    order = np.argsort(L, axis=None)
    rank = np.empty_like(order)
    rank[order] = np.arange(order.size)
    idx = (rank / order.size * (bins - 1)).astype(int).reshape(L.shape)
    np.add.at(acc, idx.ravel(), x.reshape(-1, 3))
    np.add.at(cnt, idx.ravel(), 1)
ramp = acc / np.maximum(cnt, 1)[:, None]
# smooth the ramp
k = np.ones(31) / 31
ramp = np.stack([np.convolve(np.pad(ramp[:, c], 15, mode="edge"), k, mode="valid") for c in range(3)], 1)
# force a strictly brightening ramp (non-monotonic bins cause hard-edged posterised patches)
rl = ramp @ np.array([0.2126, 0.7152, 0.0722])
ramp = ramp[np.argsort(rl, kind="stable")]
ramp = np.stack([np.convolve(np.pad(ramp[:, c], 15, mode="edge"), k, mode="valid") for c in range(3)], 1)

# ——— 2. load + crop the source to 3:4 ———
src = Image.open(a.src).convert("RGB")
W = a.w
H = int(W * 4 / 3)
sw, sh = src.size
scale = max(W / sw, H / sh) * a.zoom
src = src.resize((int(sw * scale + 0.5), int(sh * scale + 0.5)), Image.LANCZOS)
sw, sh = src.size
x0 = int(np.clip(a.focus * sw - W / 2, 0, sw - W))
y0 = int(np.clip(a.yfocus * sh - H / 2, 0, sh - H))
src = src.crop((x0, y0, x0 + W, y0 + H))
x = np.asarray(src, dtype=np.float64) / 255.0
L = lum(x)

# levels: lift the backdrop toward light, push the figure toward dark
L = np.clip((L - a.lo) / (a.hi - a.lo), 0, 1)
L = L ** 1.1

# ——— silhouette: anything that differs from the backdrop (per-row median) is "figure" ———
if a.invert_sil > 0:
    mx = x.max(-1)
    mn = x.min(-1)
    sat = (mx - mn) / np.maximum(mx, 1e-3)
    Lraw = lum(x)
    if a.bg_global:
        # plain backdrop: read it from the top strip (the figure fills the lower rows)
        top = slice(0, max(1, int(H * 0.12)))
        bg = np.full((H, 1), np.median(Lraw[top]))
        bgs = np.full((H, 1), np.median(sat[top]))
    else:
        bg = np.median(Lraw, axis=1, keepdims=True)
        bgs = np.median(sat, axis=1, keepdims=True)
    d = np.abs(Lraw - bg) * 2.2 + np.clip(sat - bgs, 0, 1) * 2.0
    m = np.clip((d - 0.10) / 0.22, 0, 1)
    m = np.asarray(
        Image.fromarray((m * 255).astype(np.uint8))
        .filter(ImageFilter.MaxFilter(21))
        .filter(ImageFilter.MinFilter(13))
        .filter(ImageFilter.GaussianBlur(W * 0.006)),
        dtype=np.float64,
    ) / 255.0
    # the figure sits mid-frame: fade the mask out toward the sides (kills wall falloff)
    xs = np.linspace(-1, 1, W)[None, :]
    if a.edge_fade > 0:
        m = m * np.exp(-((xs / (0.62 / a.edge_fade)) ** 4))
    MASK = m
    # backdrop goes bright and flat, the figure goes dark but keeps a little texture
    graded = (1 - m) * (0.78 + 0.22 * L) + m * (0.10 + 0.22 * L)
    L = L * (1 - a.invert_sil) + graded * a.invert_sil  # --invert-sil sets the strength


def hblur(img, length):
    n = max(1, int(length))
    h = n // 2
    w = img.shape[1]
    pad = np.pad(img, ((0, 0), (n, n)), mode="edge")
    c = np.concatenate([np.zeros((img.shape[0], 1)), np.cumsum(pad, axis=1)], axis=1)
    return (c[:, 2 * n - h : 2 * n - h + w] - c[:, n - h : n - h + w]) / n


def vblur(img, length):
    return hblur(img.T, length).T


if a.invert_sil > 0:
    yy0, xx0 = np.mgrid[0:H, 0:W]
    dcx, dcy = W * a.sunx, H * a.suny
    rd = np.sqrt(((xx0 - dcx)) ** 2 + ((yy0 - dcy)) ** 2) / W
    disc = 1 / (1 + np.exp((rd - a.sunr) / 0.035))  # soft-edged sun
    fall = np.clip(1.0 - rd * 0.9, 0, 1) ** 1.6
    floor = np.clip((yy0 / H - 0.80) / 0.2, 0, 1)
    bgfield = np.clip(0.42 + 0.26 * fall + 0.50 * disc - 0.12 * floor, 0, 1)
    # keep her shading inside the silhouette; a wider tex range shows more of the face
    tex = a.tex_lo + (a.tex_hi - a.tex_lo) * np.clip(L / 0.85, 0, 1) ** 1.15
    L = (1 - MASK) * bgfield + MASK * tex

# ——— 3. pan blur + double exposure ———
soft = vblur(hblur(L, W * a.soft), W * a.soft * 0.6)
pan = hblur(L, W * a.blur)
pan2 = hblur(hblur(L, W * a.blur * 1.8 * a.ghost_blur), W * a.blur * a.ghost_blur)
shift = int(W * a.ghost)
ghost = np.roll(pan2, shift, axis=1)
ghost[:, :shift] = pan2[:, :1]

# figure = darkest parts; keep a trace of the sharp figure inside the blur
base = a.sharp * soft + (1 - a.sharp) * pan
# double exposure: multiply the offset ghost in (both are "dark figure on light")
expo = base * ((1 - a.ghost_op) + a.ghost_op * ghost)
# re-normalise
lo, hi = np.percentile(expo, [0.5, 99.6])
expo = np.clip((expo - lo) / (hi - lo), 0, 1)

# ——— 4. studio light: warm sun behind, dark edges ———
yy, xx = np.mgrid[0:H, 0:W]
cx, cy = W * 0.5, H * 0.42
r = np.sqrt(((xx - cx) / W) ** 2 + ((yy - cy) / H) ** 2 * 0.8)
glow = np.clip(1.25 - r * 1.45, 0, 1) ** 1.2
vign = np.clip(1.0 - (r * 1.05) ** 2.4, 0, 1)
expo = expo * ((0.85 + 0.2 * glow) if a.invert_sil > 0 else (0.45 + 0.70 * glow)) * (0.40 + 0.60 * vign)
expo = np.clip(expo, 0, 1)

expo = expo ** a.gamma
# ——— 5. gradient map ———
idx = np.clip((expo * (bins - 1)).astype(int), 0, bins - 1)
rgb = ramp[idx]

# halation: blur the brights and add them back in red-orange
bright = np.clip((expo - 0.6) / 0.4, 0, 1)
hal = np.asarray(
    Image.fromarray((bright * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(W * 0.02)),
    dtype=np.float64,
) / 255.0
rgb += hal[..., None] * np.array([0.35, 0.10, 0.0]) * 0.6

# ——— 6. film grain (luminance-weighted, slightly soft) ———
g = rng.normal(0, 1, (H, W))
g = np.asarray(
    Image.fromarray(np.clip(g * 40 + 128, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7)),
    dtype=np.float64,
)
g = (g - 128) / 40
amp = 0.055 * (0.4 + 0.6 * (1 - np.abs(expo - 0.45) * 1.4).clip(0, 1))
rgb = rgb + (g * amp)[..., None] * np.array([1.0, 0.85, 0.75])

rgb = np.clip(rgb, 0, 1)
Image.fromarray((rgb * 255 + 0.5).astype(np.uint8)).save(a.out, quality=90, subsampling=0)
print("wrote", a.out, W, H)
