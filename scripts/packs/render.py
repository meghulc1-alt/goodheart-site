"""Renders the carton mockups with Blender (pip install bpy pillow).

Run `npm run packs` after changing product data. Reads .packs/, writes public/packs/.
Usage: python3 scripts/packs/render.py [shot ...]   e.g. hero back still duo
"""
import json
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Vector
from PIL import Image

ROOT = os.path.abspath(".packs")
OUT = os.path.abspath("public/packs")
os.makedirs(OUT, exist_ok=True)
W, H, D = 1.0, 1.86, 0.46
PRODUCTS = json.load(open(f"{ROOT}/products.json"))
SHOTS = sys.argv[1:] or ["hero", "front", "back", "still", "duo"]


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.cycles.device = "CPU"
    s.cycles.samples = 44
    s.cycles.use_denoising = True
    s.cycles.max_bounces = 5
    s.view_settings.view_transform = "Standard"  # keep the brand colours true
    s.render.image_settings.file_format = "PNG"
    s.render.image_settings.color_mode = "RGBA"
    w = bpy.data.worlds.new("w")
    s.world = w
    w.use_nodes = True
    return s


def linear(hexa):
    c = [int(hexa[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1]


def world(strength, colour="#FFFFFF"):
    bg = bpy.context.scene.world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = linear(colour)
    bg.inputs[1].default_value = strength


def paper(name, image=None, colour=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.72
    b.inputs["Specular IOR Level"].default_value = 0.22
    if image:
        t = n.new("ShaderNodeTexImage")
        t.image = bpy.data.images.load(image, check_existing=True)
        t.extension = "EXTEND"
        l.new(t.outputs[0], b.inputs["Base Color"])
    else:
        b.inputs["Base Color"].default_value = linear(colour)
    noise = n.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 260
    bump = n.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.05
    l.new(noise.outputs[0], bump.inputs["Height"])
    l.new(bump.outputs[0], b.inputs["Normal"])
    return m


def carton(p, loc=(0, 0), turn=0.0):
    """Front faces -Y. Turn is in degrees; positive shows the night side."""
    x, y, z = W / 2, D / 2, H
    v = [(-x, -y, 0), (x, -y, 0), (x, y, 0), (-x, y, 0), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)]
    f = [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7), (3, 2, 1, 0)]
    me = bpy.data.meshes.new(p["code"])
    me.from_pydata(v, [], f)
    uv = me.uv_layers.new()
    for poly in me.polygons:
        for li, c in zip(poly.loop_indices, [(0, 0), (1, 0), (1, 1), (0, 1)]):
            uv.data[li].uv = c
        poly.material_index = poly.index
    for face in ["front", "side", "back", "info", "top"]:
        me.materials.append(paper(face, f"{ROOT}/{p['code']}-{face}.png"))
    me.materials.append(paper("base", colour=p["ground"]))
    o = bpy.data.objects.new(p["code"], me)
    bpy.context.collection.objects.link(o)
    o.location = (*loc, 0)
    o.rotation_euler[2] = math.radians(-turn)
    bev = o.modifiers.new("edge", "BEVEL")
    bev.width, bev.segments = 0.007, 3
    return o


def area(loc, target, size, power, colour="#FFFFFF"):
    d = bpy.data.lights.new("a", "AREA")
    d.size, d.energy, d.color = size, power, linear(colour)[:3]
    o = bpy.data.objects.new("a", d)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


def camera(loc, target, lens, shift=(0, 0)):
    c = bpy.data.cameras.new("c")
    c.lens, c.shift_x, c.shift_y = lens, *shift
    o = bpy.data.objects.new("c", c)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = o


def floor(catcher=True, colour=None, wall=None):
    bpy.ops.mesh.primitive_plane_add(size=60)
    g = bpy.context.object
    if catcher:
        g.is_shadow_catcher = True
        bpy.context.scene.render.film_transparent = True
    else:
        g.data.materials.append(paper("floor", colour=colour))
        if wall:
            bpy.ops.mesh.primitive_plane_add(size=60, location=(0, wall, 0), rotation=(math.pi / 2, 0, 0))
            bpy.context.object.data.materials.append(paper("wall", colour=colour))


def trim(im):
    """Crop to the pack, and fade its shadow out before the picture ends."""
    a = np.array(im)
    ys, xs = np.where(a[..., 3] > 235)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    m = (x1 - x0) * 0.14
    left, right, low = min(m, x0), min(m * 2.4, im.width - 1 - x1), min(m * 0.7, im.height - 1 - y1)
    x, y = np.arange(im.width), np.arange(im.height)
    ex = np.clip(np.minimum((x - x0 + left) / left, (x1 + right - x) / right), 0, 1)
    ey = np.clip((y1 + low - y) / low, 0, 1)
    fade = (ex * ex * (3 - 2 * ex))[None, :] * (ey * ey * (3 - 2 * ey))[:, None]
    a[..., 3] = np.where(a[..., 3] > 235, a[..., 3], a[..., 3] * fade).astype("uint8")
    return Image.fromarray(a).crop((int(x0 - left), int(max(0, y0 - m * 0.4)), int(x1 + right), int(y1 + low)))


def shoot(s, name, size, width=None, quality=88):
    s.render.resolution_x, s.render.resolution_y = size
    s.render.filepath = f"{ROOT}/render-{name}.png"
    bpy.ops.render.render(write_still=True)
    im = Image.open(s.render.filepath)
    if not s.render.film_transparent:
        im = im.convert("RGB")
    else:
        im = trim(im)
    im.save(f"{OUT}/{name}.webp", quality=quality, method=6)
    print("rendered", name, im.size, flush=True)


def studio():
    """One hard source, low, from the left. Cool fill. Long shadows."""
    world(0.62, "#F3F4FA")
    area((-4.2, -4.6, 3.6), (0, 0, 0.8), 1.3, 330, "#FFF0E2")
    area((4.5, -5, 3.2), (0, 0, 1), 4, 120, "#EEF1FA")


for p in PRODUCTS:
    c = p["code"]
    flat = Image.open(f"{ROOT}/{c}-back.png").convert("RGB").resize((1000, 1860), Image.LANCZOS)
    flat.save(f"{OUT}/{c}-back-flat.webp", quality=88, method=6)
    if "hero" in SHOTS:
        s = reset(); studio(); floor(); carton(p, turn=27)
        camera((0.25, -7.4, 1.5), (0.16, 0, 0.9), 112)
        shoot(s, f"{c}-hero", (1200, 1400))
    if "front" in SHOTS:
        s = reset(); studio(); floor(); carton(p, turn=0)
        camera((0, -9, 1.05), (0.06, 0, 0.9), 132)
        shoot(s, f"{c}-front", (1000, 1300))
    if "back" in SHOTS:
        s = reset(); studio(); floor(); carton(p, turn=180)
        camera((0, -9, 1.05), (0.06, 0, 0.9), 132)
        shoot(s, f"{c}-back", (1200, 1560), quality=92)
    if "still" in SHOTS:
        s = reset()
        world(0.4, "#E9ECF6")
        area((-5.4, -2.2, 1.9), (0, 0, 0.7), 0.6, 330, "#FFF6EC")
        area((3, -6, 4), (0, 0, 1), 4, 70, "#E8ECFA")
        floor(False, p["ground"], wall=2.4)
        carton(p, (0.62, 0), turn=36)
        camera((-0.5, -6.2, 1.0), (-0.42, 0, 0.9), 52)
        shoot(s, f"{c}-still", (1800, 1010), quality=84)

if "duo" in SHOTS:
    s = reset(); studio(); floor()
    a, b = PRODUCTS[:2]
    carton(a, (-0.66, 0.0), turn=24)
    carton(b, (0.74, 0.42), turn=24)
    camera((0.3, -8.6, 1.35), (0.12, 0, 0.88), 78)
    shoot(s, "duo", (1600, 1300))
