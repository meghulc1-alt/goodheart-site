"""Editorial pictures come in with small print that reads as nonsense, including the safety line.
This lays the real pack artwork over each visible face, keeps the light and shade of the picture, and doubles the size.
    python3 scripts/packs/relabel.py <folder with the supplied pictures>
"""
import sys, numpy as np, cv2
SRC, K = sys.argv[1], 2
ART = ".packs"

def refine(img, art, H, mask):
    """Line the artwork up with what is printed in the picture, to a fraction of a pixel."""
    h, w = img.shape[:2]
    g = cv2.GaussianBlur(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), (0, 0), 1.2).astype("float32")
    t = cv2.GaussianBlur(cv2.cvtColor(cv2.warpPerspective(art, H, (w, h), flags=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY), (0, 0), 1.2).astype("float32")
    M = np.eye(3, dtype="float32")
    try: cc, M = cv2.findTransformECC(t, g, M, cv2.MOTION_HOMOGRAPHY, (3, 400, 1e-7), mask, 5)
    except cv2.error as e: print("  not refined", e.err); return H
    print("  match", round(cc, 4)); return M.astype("float64") @ H

def face(img, art, quad, inset=0.0, blur=26, feather=1.2, gain=(.55, 1.5), lock=True, grey=False):
    """quad: top left, top right, bottom right, bottom left of the whole face, in the supplied picture's pixels."""
    h, w = img.shape[:2]; ah, aw = art.shape[:2]
    H = cv2.getPerspectiveTransform(np.float32([[0, 0], [aw, 0], [aw, ah], [0, ah]]), np.float32(quad) * K)
    full = cv2.warpPerspective(np.full((ah, aw), 255, "uint8"), H, (w, h)); H = refine(img, art, H, cv2.erode(full, np.ones((9, 9)))) if lock else H
    l, t, r, b = inset, inset, 1 - inset, 1 - inset; m = np.zeros((ah, aw), "uint8"); m[int(t * ah):int(b * ah), int(l * aw):int(r * aw)] = 255
    k = cv2.GaussianBlur(cv2.warpPerspective(m, H, (w, h)), (0, 0), feather).astype("float32")[..., None] / 255
    s = cv2.warpPerspective(art, H, (w, h), flags=cv2.INTER_AREA).astype("float32"); full = cv2.warpPerspective(np.full((ah, aw), 255, "uint8"), H, (w, h)).astype("float32")[..., None] / 255
    f = lambda x: cv2.GaussianBlur(x * full, (0, 0), blur) / np.maximum(cv2.GaussianBlur(full, (0, 0), blur)[..., None], 1e-3)
    light = np.clip((f(img.astype("float32")) + 4) / (f(s) + 4), gain[0], gain[1])      # the picture's own light, without its lettering
    if grey: light = light.mean(2, keepdims=True)                                       # on black, each colour alone is too faint to trust
    return np.clip(img * (1 - k) + (s * light) * k, 0, 255).astype("uint8")

load = lambda f: cv2.resize(cv2.imread(f"{SRC}/{f}"), None, fx=K, fy=K, interpolation=cv2.INTER_LANCZOS4)
art = lambda n: cv2.imread(f"{ART}/{n}.png")
OUT = "public/editorial"

def natto_light():
    im = load("bca8a9f2-image.png")
    im = face(im, art("lw-01-front"), [(832, 141), (1031, 159), (1031, 661), (832, 625)], .006)
    return face(im, art("lw-01-side"), [(1031, 159), (1117, 144), (1115, 645), (1031, 661)], .012)

def lacto_light():
    im = load("b92a8468-image.png")
    im = face(im, art("lw-02-front"), [(804.5, 100.5), (1083.5, 106.5), (1080, 618), (802.5, 589.5)], .003, lock=False, blur=70)
    return face(im, art("lw-02-side"), [(1083, 107), (1122, 98), (1120, 585), (1079, 617)], .015, lock=False, grey=True, gain=(.5, .95))

def natto_dark():
    im = load("8cb1ed6f-image.png")
    im = face(im, art("lw-01-front"), [(726, 52), (928, 78), (927, 622), (729, 560)], .006)
    return face(sachets(im), art("lw-01-side"), [(928, 78), (1040, 65), (1037, 594), (927, 622)], .012)

def sachets(im):
    """Sachets bow at the edges, so only the two flat printed areas are laid in, each with its own corners. The folds stay.
    Lying down, the top of a sachet points right: corners run right-top, right-bottom, left-bottom, left-top."""
    for n, name, details in [
        ("cocoa", [(633, 501), (664, 551), (613, 560), (590, 508)], [(351, 548), (376, 605), (297, 622), (269, 560)]),
        ("orange", [(811, 599), (842, 662), (789, 664), (767, 604)], [(520, 615), (545, 681), (454, 696), (431, 626)]),
    ]:
        a = art(f"lw-01-stick-{n}-front"); h = a.shape[0]
        for (y0, y1), quad in [((.06, .174), name), ((.752, .94), details)]:
            im = face(im, a[int(y0 * h):int(y1 * h)], quad, inset=.015, blur=14, feather=2.2, gain=(.3, 1.25), lock=False, grey=n == "cocoa")
    return im

if __name__ == "__main__":
    import os; os.makedirs(OUT, exist_ok=True)
    for name, make in [("natto-light", natto_light), ("lactoferrin-light", lacto_light), ("natto-dark", natto_dark)]:
        print(name); cv2.imwrite(f"{OUT}/{name}.webp", make(), [cv2.IMWRITE_WEBP_QUALITY, 90])
