"""Gives the real photographs of Jeddah one grade: cool blue shade, limestone light, less noise.
Reads ungraded masters from the folder given first and writes assets/photos/<name>.jpg.
  python3 scripts/grade-photos.py <folder> [name ...]"""
import subprocess, sys, tempfile, os
import numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), "../assets/photos")
NIGHT, SHADE, STONE = (np.array(c, np.float32) / 255 for c in ((0, 18, 60), (38, 72, 150), (246, 232, 208)))
DAY, NEAR, FAR = "iss010e20261", "iss064e021924", "iss068e076629"  # NASA's numbers for the three photographs
# src: the master; crop: left, top, right, bottom as fractions; rotate: quarter turns clockwise, after the crop
# mix: how far the colour moves to the site's two hues; keep: how much of the photo's own colour stays
SET = {
    # Turned so that north is up and the sea lies on the left, beside the headline.
    "jeddah-coast": dict(src=DAY, crop=(0.06, 0.12, 0.70, 1.0), rotate=1, balance=True, mix=0.34, keep=0.94, gain=1.06),
    # The same view as a strip for phones, where the whole picture would be a heavy download.
    "jeddah-coast-strip": dict(src=DAY, crop=(0.125, 0.12, 0.358, 1.0), rotate=1, balance=True, mix=0.34, keep=0.94, gain=1.06),
    "jeddah-port": dict(src=DAY, crop=(0.27, 0.46, 0.72, 0.92), balance=True, mix=0.34, keep=0.94, gain=1.06),
    "jeddah-city": dict(src=DAY, crop=(0.0, 0.05, 0.44, 0.48), balance=True, mix=0.55, keep=0.86, gain=1.06),
    "jeddah-industry": dict(src=DAY, crop=(0.54, 0.29, 0.99, 0.80), balance=True, mix=0.55, keep=0.86, gain=1.06),
    "jeddah-lagoon": dict(src=DAY, crop=(0.0, 0.50, 0.42, 0.93), balance=True, mix=0.34, keep=0.94, gain=1.06),
    "jeddah-night": dict(src=FAR, crop=(0.19, 0.42, 0.62, 0.86), mix=0.16, keep=0.9, denoise=5, gain=1.12, floor=NIGHT),
    "jeddah-makkah-night": dict(src=FAR, crop=(0.05, 0.08, 0.97, 0.92), mix=0.16, keep=0.9, denoise=5, gain=1.12, floor=NIGHT),
    "jeddah-streets-night": dict(src=NEAR, crop=(0.0, 0.18, 0.70, 0.86), mix=0.16, keep=0.95, denoise=8, gain=1.7, floor=NIGHT),
}


def grade(folder, name, src, mix, keep, denoise=0, gain=1.0, floor=None, crop=None, rotate=0, balance=False):
    im = Image.open(os.path.join(folder, src + ".jpg")).convert("RGB")
    if balance:
        # The haze between the station and the ground: each colour gets its own black and white point back.
        a = np.asarray(im).astype(np.float32)
        lo, hi = np.percentile(a.reshape(-1, 3)[::97], [0.4, 99.3], axis=0)
        im = Image.fromarray((np.clip((a - lo) / (hi - lo), 0, 1) * 255).astype(np.uint8))
    if crop:
        w, h = im.size
        im = im.crop((int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h)))
    if rotate:
        im = im.rotate(-90 * rotate, expand=True)
    if max(im.size) > 2560:
        im.thumbnail((2560, 2560), Image.LANCZOS)
    if denoise:
        with tempfile.TemporaryDirectory() as d:
            im.save(d + "/a.png")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", d + "/a.png", "-vf", f"hqdn3d={denoise}:{denoise}:0:0,unsharp=5:5:0.35", d + "/b.png"], check=True)
            im = Image.open(d + "/b.png").convert("RGB")
    a = np.asarray(im).astype(np.float32) / 255
    l = (a @ np.array([0.2126, 0.7152, 0.0722], np.float32))[..., None]
    l2 = np.clip(l * gain, 0, 1)
    # two-hue map: shade to blue, light to limestone, both at the photo's own brightness
    t = np.clip((l2 - 0.10) / 0.62, 0, 1)
    t = t * t * (3 - 2 * t)
    hue = SHADE * (1 - t) + STONE * t
    tone = hue * (l2 / np.maximum(hue @ np.array([0.2126, 0.7152, 0.0722], np.float32), 1e-3)[..., None])
    own = l2 + (a - l) * keep * gain
    out = own * (1 - mix) + tone * mix
    if floor is not None:
        k = np.exp(-l2 / 0.085)
        out = out * (1 - k) + floor * k
    Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)).save(os.path.join(OUT, name + ".jpg"), quality=90, subsampling=0)
    print(name, im.size)


if __name__ == "__main__":
    for n in sys.argv[2:] or SET:
        grade(sys.argv[1], n, **SET[n])
