"""Draws the fermented soybeans for the Natto story: beans, a glossy coat, and threads pulling away. Blender, no photographs.
Run: python3 scripts/brand/natto.py"""
import math, os, random, sys
import bpy
from mathutils import Vector
from PIL import Image
random.seed(11)
SAMPLES = int(os.environ.get("SAMPLES", 72)); SCALE = float(os.environ.get("SCALE", 1))
bpy.ops.wm.read_factory_settings(use_empty=True)
s = bpy.context.scene
s.render.engine = "CYCLES"; s.cycles.samples = SAMPLES; s.cycles.use_denoising = True; s.cycles.max_bounces = 7
s.view_settings.view_transform = "Standard"
lin = lambda h: [(c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i+2], 16) / 255 for i in (1, 3, 5))] + [1]
w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = lin("#0F0F0E"); w.node_tree.nodes["Background"].inputs[1].default_value = 1.0

def mat(name, col, rough, sss=0, coat=0, trans=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(col); b.inputs["Roughness"].default_value = rough
    b.inputs["Subsurface Weight"].default_value = sss; b.inputs["Subsurface Radius"].default_value = (.12, .06, .03); b.inputs["Subsurface Scale"].default_value = .5
    b.inputs["Coat Weight"].default_value = coat; b.inputs["Coat Roughness"].default_value = .12; b.inputs["Transmission Weight"].default_value = trans
    if name.startswith("bean"):
        n, l = m.node_tree.nodes, m.node_tree.links
        t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = 2.6; t.inputs["Detail"].default_value = 6
        bp = n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .5; bp.inputs["Distance"].default_value = .05
        l.new(t.outputs[0], bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
    return m
beans = [mat("bean1", "#C98A3E", .36, .35, .7), mat("bean2", "#B87430", .36, .35, .7), mat("bean3", "#D8A055", .36, .35, .7)]
thread = mat("thread", "#F3E6CC", .2, 0, 1, .45)

def bean(loc, r):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, location=loc)
    o = bpy.context.object
    o.scale = (r * 1.2, r * .95, r * random.uniform(.9, 1)); o.rotation_euler = [random.uniform(0, 6.28) for _ in range(3)]
    for v in o.data.vertices:  # the crease and a soft dent
        if v.co.z > 0: v.co.z -= .16 * math.exp(-(v.co.y / .2) ** 2) * v.co.z
    bpy.ops.object.shade_smooth(); o.data.materials.append(random.choice(beans)); return Vector(loc), r

def heap(centre, n, spread, up):
    """Pull the beans together, push them apart where they touch, until they sit as one sticky clump."""
    c = Vector(centre); r = [random.uniform(.4, .5) for _ in range(n)]
    p = [c + Vector((random.gauss(0, spread), random.gauss(0, spread * .6), random.gauss(0, spread * .5))) for _ in range(n)]
    for _ in range(500):
        for i in range(n):
            p[i] += (c - p[i]) * Vector((.012, .03, .034)) if False else Vector(((c.x - p[i].x) * .012, (c.y - p[i].y) * .03, (c.z - p[i].z) * .036))
            for j in range(n):
                d = p[i] - p[j]; gap = (r[i] + r[j]) * .97 - d.length
                if i != j and gap > 0: p[i] += d.normalized() * gap * .5; p[j] -= d.normalized() * gap * .5
    return [bean(tuple(q), t) for q, t in zip(p, r)]
low = heap((.35, 0, -2.5), 50, 1.3, 1); high = heap((.5, 0, 2.2), 24, .9, -1)

def strand(a, b, rad, sag):
    c = bpy.data.curves.new("t", "CURVE"); c.dimensions = "3D"; c.bevel_depth = rad; c.bevel_resolution = 3
    sp = c.splines.new("POLY"); N = 40; sp.points.add(N)
    off = Vector((random.uniform(-1, 1), random.uniform(-.5, .5), 0)) * sag
    for i in range(N + 1):
        t = i / N; p = a.lerp(b, t) + off * math.sin(math.pi * t); sp.points[i].co = (*p, 1); sp.points[i].radius = .35 + 1.5 * abs(2 * t - 1) ** 5
    o = bpy.data.objects.new("t", c); bpy.context.collection.objects.link(o); c.materials.append(thread)
bl = sorted(low, key=lambda q: -q[0].z)[:20]; bh = sorted(high, key=lambda q: q[0].z)[:12]
for _ in range(420):
    (a, ra), (b, rb) = random.choice(bl), random.choice(bh)
    if abs(a.x - b.x) > .75: continue
    strand(a + Vector((random.uniform(-.2, .2), -.1, ra * .8)), b + Vector((random.uniform(-.2, .2), -.1, -rb * .8)), random.choice([.004, .005, .006, .009, .014]), random.uniform(.0, .3))
for group in (low, high):  # short strands between neighbours
    for _ in range(50):
        (a, ra), (b, rb) = random.sample(group, 2)
        if (a - b).length < 1.5: strand(a + Vector((0, -ra * .7, .1)), b + Vector((0, -rb * .7, .1)), .006, .15)

def light(loc, size, power, col):
    d = bpy.data.lights.new("a", "AREA"); d.size = size; d.energy = power; d.color = lin(col)[:3]
    o = bpy.data.objects.new("a", d); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (-Vector(loc)).to_track_quat("-Z", "Y").to_euler()
light((-5, -4, 4), 2.2, 620, "#FFE9CF"); light((5, 3, 2), 2.5, 620, "#FFD9A8"); light((2, -7, -1), 5, 130, "#F1EEE8")
c = bpy.data.cameras.new("c"); c.lens = 57; o = bpy.data.objects.new("c", c); bpy.context.collection.objects.link(o)
o.location = (.3, -13.2, .3); o.rotation_euler = (Vector((.3, 0, .05)) - o.location).to_track_quat("-Z", "Y").to_euler(); s.camera = o
c.dof.use_dof = True; c.dof.focus_distance = 12.7; c.dof.aperture_fstop = .6
s.render.resolution_x, s.render.resolution_y = int(1400 * SCALE), int(1750 * SCALE)
s.render.filepath = os.path.abspath(".packs/natto-beans.png"); bpy.ops.render.render(write_still=True)
Image.open(s.render.filepath).convert("RGB").save("public/ingredients/natto.webp", quality=84, method=6); print("rendered natto")
