"""Saves the flat pack artwork for the turning cartons on the site. Reads .packs/, writes public/packs/faces/."""
import json, os
from PIL import Image
os.makedirs("public/packs/faces", exist_ok=True)
for p in json.load(open(".packs/products.json")):
    for face, size in {"front": (1000, 1860), "back": (1000, 1860), "side": (460, 1860), "info": (460, 1860), "top": (1000, 460)}.items():
        Image.open(f".packs/{p['code']}-{face}.png").convert("RGB").resize(size, Image.LANCZOS).save(f"public/packs/faces/{p['code']}-{face}.webp", quality=88, method=6)
