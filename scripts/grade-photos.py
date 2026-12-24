"""Gives the real photographs of Riyadh one grade: cool blue shade, limestone light, less noise.
Reads ungraded masters from the folder given first and writes assets/photos/<name>.jpg.
  python3 scripts/grade-photos.py <folder> [name ...]"""
import subprocess, sys, tempfile, os
import numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), "../assets/photos")
NIGHT, SHADE, STONE = (np.array(c, np.float32) / 255 for c in ((0, 18, 60), (38, 72, 150), (246, 232, 208)))
# mix: how far the colour moves to the site's two hues; keep: how much of the photo's own colour stays
SET = {
    "kafd-night": dict(mix=0.42, keep=0.62, denoise=7, gain=1.14, floor=NIGHT, crop=(0.0, 0.0, 1.0, 0.86)),
    "kafd-metro": dict(mix=0.10, keep=1.05, denoise=0, gain=1.0, floor=None),
    "kafd-plaza": dict(mix=0.10, keep=1.02, denoise=0, gain=1.02, floor=None, crop=(0.0, 0.0, 1.0, 0.94)),
    "kafd-facade": dict(mix=0.10, keep=1.02, denoise=0, gain=1.02, floor=None),
    # The lower edge is cut off: it is filled by a clinic's lit sign.
    "riyadh-dusk": dict(mix=0.12, keep=1.0, denoise=2, gain=1.08, floor=None, crop=(0.0, 0.0, 1.0, 0.835)),
    # The photographer's signature sits in the lower corner; the crop leaves it out.
    "kafd-dusk": dict(mix=0.16, keep=0.92, denoise=6, gain=1.10, floor=None, crop=(0.03, 0.12, 1.0, 0.86)),
    "kingdom-sunset": dict(mix=0.26, keep=0.80, denoise=2, gain=1.06, floor=None),
}


def grade(src, name, mix, keep, denoise, gain, floor, crop=None):
    im = Image.open(os.path.join(src, name + ".jpg")).convert("RGB")
    if crop:
        w, h = im.size
        im = im.crop((int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h)))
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
