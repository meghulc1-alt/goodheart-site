"""Editorial scenes made from the real pack artwork. Blender, like render.py.

Usage: python3 scripts/packs/scenes.py [--draft] [scene ...]
Scenes: hero-1 hero-2 hero-3 sachets softgels label-natto label-lacto morning
The sachets and softgels are plain on purpose: their final look isn't confirmed, so nothing is written on them.
"""
import math, os, random, sys
import bpy
ARGS = sys.argv[1:]; DRAFT = "--draft" in ARGS; WANT = [a for a in ARGS if not a.startswith("--")]
sys.argv = ["render.py", "none"]
exec(open("scripts/packs/render.py").read().split("\nfor p in PRODUCTS:")[0])
OUT = os.path.abspath("public/scenes"); os.makedirs(OUT, exist_ok=True)
NATTO, LACTO = PRODUCTS[0], PRODUCTS[1]


def plaster(name, colour, bump=.25, scale=3.0):
    m = paper(name, colour=colour); n, l = m.node_tree.nodes, m.node_tree.links
    t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = scale; t.inputs["Detail"].default_value = 8
    b = n.new("ShaderNodeBump"); b.inputs["Strength"].default_value = bump; b.inputs["Distance"].default_value = .05
    l.new(t.outputs[0], b.inputs["Height"]); l.new(b.outputs[0], n["Principled BSDF"].inputs["Normal"])
    n["Principled BSDF"].inputs["Roughness"].default_value = .95
    return m


def room(colour, wall=1.5, ground=None):
    bpy.ops.mesh.primitive_plane_add(size=40); bpy.context.object.data.materials.append(plaster("floor", ground or colour, .12, 5))
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, wall, 0), rotation=(math.pi / 2, 0, 0)); bpy.context.object.data.materials.append(plaster("wall", colour))


def sun(direction, power, colour="#FFF1DC", soft=.5):
    d = bpy.data.lights.new("sun", "SUN"); d.energy = power; d.color = linear(colour)[:3]; d.angle = math.radians(soft)
    o = bpy.data.objects.new("sun", d); bpy.context.collection.objects.link(o)
    o.rotation_euler = Vector(direction).to_track_quat("-Z", "Y").to_euler(); return o


def blinds(direction, at, width=9, height=7, pitch=.62, open_=.55, slide=0.0, frame=None):
    """Slats between the sun and the set. Only their shadows are seen."""
    v = Vector(direction).normalized(); centre = Vector(at) - v * 9
    q = v.to_track_quat("-Z", "Y"); right, up = q @ Vector((1, 0, 0)), q @ Vector((0, 1, 0))
    def slab(u, w, su, sw):
        c = centre + right * u + up * w
        p = [c + right * a * su / 2 + up * b * sw / 2 for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        me = bpy.data.meshes.new("slat"); me.from_pydata([tuple(x) for x in p], [], [(0, 1, 2, 3)])
        o = bpy.data.objects.new("slat", me); bpy.context.collection.objects.link(o); o.visible_camera = False; me.materials.append(paper("slat", colour="#222222"))
    n = int(height / pitch)
    for i in range(-n // 2, n // 2 + 1): slab(0, i * pitch + slide, width, pitch * (1 - open_))
    if frame:
        for u, w, a, b in frame: slab(u, w, a, b)


def finish(s, name, size, samples, quality=84):
    s.cycles.samples = 12 if DRAFT else samples
    k = .34 if DRAFT else 1
    s.render.film_transparent = False
    s.render.resolution_x, s.render.resolution_y = int(size[0] * k), int(size[1] * k)
    s.render.filepath = f"{ROOT}/scene-{name}.png"; bpy.ops.render.render(write_still=True)
    Image.open(s.render.filepath).convert("RGB").save(f"{ROOT}/scene-{name}.webp" if DRAFT else f"{OUT}/{name}.webp", quality=quality, method=6)
    print("scene", name, flush=True)


def lens(target, fstop):
    c = bpy.context.scene.camera; c.data.dof.use_dof = True; c.data.dof.aperture_fstop = fstop
    c.data.dof.focus_distance = (Vector(target) - c.location).length


def lying(p, loc, yaw=0):
    """On its side: the name, which runs up the pack, now reads straight across."""
    o = carton(p); o.rotation_mode = "XYZ"
    o.matrix_world = Matrix.Translation(Vector(loc) + Vector((0, 0, W / 2))) @ Matrix.Rotation(math.radians(-yaw), 4, "Z") @ Matrix.Rotation(math.radians(90), 4, "Y") @ Matrix.Translation(Vector((0, 0, -H / 2)))
    return o
from mathutils import Matrix


def hero(step):
    s = reset(); world(.6, "#ECEDF1"); room("#EBE7E0", wall=1.25)
    lying(LACTO, (1.05, .1, 0), yaw=7)
    o = carton(NATTO, turn=24); o.location = (1.36, .14, W)
    d = Vector((.62 - .05 * step, .92, -.60 + .035 * step)); sun(d, 2.75, "#FFF5EA", .6)
    blinds(d, (.75, 0, 1.4), width=8.5, height=9, pitch=.78, open_=.64, slide=.13 * step)
    camera((-.42, -9.6, 1.80), (-.42, 0, 1.50), 56)
    finish(s, f"hero-{step + 1}", (2200, 1240), 70)


def sachet_material(p):
    return paper("sachet", image=None, colour=p["ground"])


def sachet(p, loc, yaw, lift=0.0, tilt=0.0):
    """A plain stick sachet: flat crimped ends, a soft belly. 1.5 long, .34 wide."""
    L, B, n, m = 1.5, .36, 60, 16; v, f = [], []
    for side in (1, -1):
        for i in range(n + 1):
            for j in range(m + 1):
                u, w = i / n, j / m; end = min(1, max(0, (min(u, 1 - u) - .055) / .16)); end = end * end * (3 - 2 * end)
                wr = .006 * math.sin(u * 47 + w * 9) * end
                v.append(((u - .5) * L, (w - .5) * B * (1 - .05 * end), side * (.052 * end * math.sin(math.pi * w) ** .7 + .003) + wr + .06))
    for k in (0, 1):
        b = k * (n + 1) * (m + 1)
        for i in range(n):
            for j in range(m):
                a = b + i * (m + 1) + j; q = (a, a + 1, a + m + 2, a + m + 1); f.append(q if k else q[::-1])
    me = bpy.data.meshes.new("sachet"); me.from_pydata(v, [], f); me.shade_smooth()
    o = bpy.data.objects.new("sachet", me); bpy.context.collection.objects.link(o)
    mt = paper("foil", colour=p["ground"]); b = mt.node_tree.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .38; b.inputs["Specular IOR Level"].default_value = .5
    nd, l = mt.node_tree.nodes, mt.node_tree.links
    geo = nd.new("ShaderNodeTexCoord"); wave = nd.new("ShaderNodeTexWave"); wave.inputs["Scale"].default_value = 38; wave.bands_direction = "X"
    bp = nd.new("ShaderNodeBump"); sep = nd.new("ShaderNodeSeparateXYZ"); ab = nd.new("ShaderNodeMath"); ab.operation = "ABSOLUTE"; gt = nd.new("ShaderNodeMath"); gt.operation = "GREATER_THAN"; gt.inputs[1].default_value = .675
    l.new(geo.outputs["Object"], wave.inputs["Vector"]); l.new(geo.outputs["Object"], sep.inputs[0]); l.new(sep.outputs[0], ab.inputs[0]); l.new(ab.outputs[0], gt.inputs[0]); l.new(gt.outputs[0], bp.inputs["Strength"]); bp.inputs["Distance"].default_value = .012
    l.new(wave.outputs[1], bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
    me.materials.append(mt); o.location = (*loc, lift); o.rotation_euler = (0, math.radians(tilt), math.radians(yaw)); return o


def sachets():
    s = reset(); world(.5, "#ECEEF3"); room("#C9C7C3", wall=30)
    d = Vector((.75, .5, -.62)); sun(d, 2.6, "#FFF4E6", .8)
    o = carton(NATTO); o.matrix_world = Matrix.Translation((-.62, .55, D / 2)) @ Matrix.Rotation(math.radians(17), 4, "Z") @ Matrix.Rotation(math.radians(-90), 4, "X") @ Matrix.Translation((0, 0, -H / 2))
    for i, (x, y, a, z) in enumerate([(.62, .95, 74, 0), (.98, .72, 62, .0), (1.3, .36, 49, 0), (1.52, -.1, 35, 0), (1.5, -.62, 20, 0)]): sachet(NATTO, (x, y), a, z)
    camera((.5, -3.3, 7.6), (.5, .2, 0), 76); finish(s, "sachets", (1500, 1500), 64)


def softgels():
    random.seed(5); s = reset(); world(.35, "#F1F1F4"); room("#DEDAD3", wall=3.4); bpy.context.object.visible_shadow = False
    d = Vector((-.62, -.6, -.5)); sun(d, 4.2, "#FFEBCF", .7); area((-3, -4, 3), (0, 0, .3), 3, 60)
    m = bpy.data.materials.new("gel"); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = linear("#F0A04A"); b.inputs["Roughness"].default_value = .1; b.inputs["Transmission Weight"].default_value = .55; b.inputs["IOR"].default_value = 1.4; b.inputs["Subsurface Weight"].default_value = .4; b.inputs["Subsurface Radius"].default_value = (.3, .15, .05); b.inputs["Coat Weight"].default_value = .6
    placed = []
    spots = [(-.95, -.55), (-.52, -.78), (-.08, -.62), (-.6, -.22), (.38, -.9), (-1.32, -.95), (-.2, -1.12), (.85, -1.2), (-1.55, -.35), (-.95, -1.3)]
    for i, (x, y) in enumerate(spots):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, location=(x, y, .125)); o = bpy.context.object
        o.scale = (.235, .125, .125); o.rotation_euler[2] = random.uniform(0, 3.14); bpy.ops.object.shade_smooth(); o.data.materials.append(m)
    c = carton(LACTO, turn=30); c.location = (.72, .55, 0)
    camera((-.3, -6.2, 1.75), (-.12, 0, .74), 62); lens((-.55, -.75, .1), 1.1); finish(s, "softgels", (1500, 1500), 90)


def label(p, name):
    s = reset(); world(.35, "#E8EBF2"); room("#D9D7D2", wall=3)
    d = Vector((.42, .9, -.5)); sun(d, 3.2, "#FFF1DE", .6); blinds(d, (0, 0, .5), pitch=.62, open_=.7, slide=.22)
    carton(p, turn=22); camera((.28, -3.5, .6), (.06, -.1, .34), 88); lens((-.28, -.25, .2), .9); finish(s, name, (1500, 1000), 64)


def morning():
    s = reset(); world(.6, "#E9ECF2");
    wood = paper("wood", colour="#9C7447"); n, l = wood.node_tree.nodes, wood.node_tree.links; b = n["Principled BSDF"]; b.inputs["Roughness"].default_value = .55
    co = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (.35, 4.2, 1); t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = 3.4; t.inputs["Detail"].default_value = 9; t.inputs["Distortion"].default_value = .6
    r = n.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .34; r.color_ramp.elements[0].color = linear("#5E4225"); r.color_ramp.elements[1].position = .62; r.color_ramp.elements[1].color = linear("#B28A5A")
    l.new(co.outputs["Object"], mp.inputs[0]); l.new(mp.outputs[0], t.inputs["Vector"]); l.new(t.outputs[0], r.inputs[0]); l.new(r.outputs[0], b.inputs["Base Color"])
    bpy.ops.mesh.primitive_plane_add(size=14, location=(0, -4.2, 0)); bpy.context.object.data.materials.append(wood)
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 6, 0), rotation=(math.pi / 2, 0, 0)); bpy.context.object.data.materials.append(plaster("wall", "#4A433B"))
    d = Vector((.85, .42, -.5)); sun(d, 4.6, "#FFE9C9", .6); blinds(d, (0, 2, .4), width=16, height=10, pitch=.5, open_=.62, slide=.12); area((4.5, 3.5, 2.2), (.7, -.4, .5), 2.2, 150, "#FFF4E4")
    c = carton(NATTO, turn=26); c.location = (-.34, .35, 0)
    sachet(NATTO, (.78, -.62), 28)
    camera((.2, -6.1, 2.2), (.2, 0, .7), 60); lens((.1, -.1, .7), 2.2); finish(s, "morning", (1400, 1750), 70)


ALL = {"hero-1": lambda: hero(0), "hero-2": lambda: hero(1), "hero-3": lambda: hero(2), "sachets": sachets, "softgels": softgels, "label-natto": lambda: label(NATTO, "label-natto"), "label-lacto": lambda: label(LACTO, "label-lacto"), "morning": morning}
for k in WANT or ALL:
    ALL[k]()
