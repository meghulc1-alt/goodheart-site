"""Product pictures made from the real pack artwork. Blender, like render.py.

Usage: python3 scripts/packs/scenes.py [--draft] [scene ...]
Scenes: set sticks choice ring dusk close macro gels film
The products are the only thing in any picture. Sachet artwork is a design concept; the softgel's real look isn't confirmed.
"""
import math, os, random, sys
import bpy
ARGS = sys.argv[1:]; DRAFT = "--draft" in ARGS; WANT = [a for a in ARGS if not a.startswith("--")]
sys.argv = ["render.py", "none"]
exec(open("scripts/packs/render.py").read().split("\nfor p in PRODUCTS:")[0])
OUT = os.path.abspath("public/product"); os.makedirs(OUT, exist_ok=True)
NATTO, LACTO = PRODUCTS[0], PRODUCTS[1]

def softbox(loc, target, w, h, power, colour="#FFFFFF"):
    """A real rectangular light, so its reflection on a softgel or a foil seal is the right shape."""
    d = bpy.data.lights.new("box", "AREA"); d.shape = "RECTANGLE"; d.size, d.size_y, d.energy, d.color = w, h, power, linear(colour)[:3]
    o = bpy.data.objects.new("box", d); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return o


def render(s, name, size, samples):
    k = .36 if DRAFT else 1
    s.cycles.samples = 14 if DRAFT else samples
    s.render.resolution_x, s.render.resolution_y = int(size[0] * k), int(size[1] * k)
    s.render.filepath = f"{ROOT}/product-{name}.png"; bpy.ops.render.render(write_still=True)
    print("scene", name, flush=True); return Image.open(s.render.filepath)


from mathutils import Matrix


def lens(target, fstop):
    c = bpy.context.scene.camera; c.data.dof.use_dof = True; c.data.dof.aperture_fstop = fstop
    c.data.dof.focus_distance = (Vector(target) - c.location).length


def stick(flavour, loc=(0, 0), yaw=0.0, lift=0.0, tilt=0.0, face="front", seed=0):
    """A filled stick sachet, 130 x 30 mm. Flat crimped seals, a belly of powder that sits a little low, film that creases near the seals."""
    L, B, n, m = 1.3, .3, 150, 30; v, f, uv = [], [], []
    ease = lambda x: x * x * (3 - 2 * x)
    for side in (1, -1):
        for i in range(n + 1):
            u = i / n; d = min(u, 1 - u); fill = ease(min(1, max(0, (d - .057) / .15)))
            full = fill * (1 - .16 * u + .03 * math.sin(u * 9 + seed))          # more powder at the foot
            for j in range(m + 1):
                w = j / m; x = (w - .5) * 2
                z = .058 * full * (1 - abs(x) ** 2.3) ** .62
                near = math.exp(-((d - .085) / .045) ** 2)                       # creases fan out of each seal
                z += .0055 * near * math.sin(x * 15 + seed * 2 + (3 if u > .5 else 0)) * (1 - x * x)
                z += .0022 * fill * math.sin(u * 31 + x * 4 + seed) * math.sin(x * 3.1 + u * 11) * (1 - x * x)
                v.append((x * B / 2 * (1 - .075 * fill), (u - .5) * L, side * max(z, .0016) + (.0016 if side > 0 else -.0016)))
                uv.append((w, u))
    for k in (0, 1):
        b = k * (n + 1) * (m + 1)
        for i in range(n):
            for j in range(m):
                a = b + i * (m + 1) + j; q = (a, a + 1, a + m + 2, a + m + 1); f.append(q if not k else q[::-1])
    me = bpy.data.meshes.new("stick"); me.from_pydata(v, [], f); me.shade_smooth()
    lay = me.uv_layers.new()
    for poly in me.polygons:
        back = poly.index >= n * m; poly.material_index = 1 if back else 0
        for li, vi in zip(poly.loop_indices, poly.vertices):
            a, b_ = uv[vi]; lay.data[li].uv = (1 - a if back else a, b_)
    for side in ("front", "back"):
        mt = paper(f"film-{flavour}-{side}", f"{ROOT}/lw-01-stick-{flavour}-{side}.png"); nd, l = mt.node_tree.nodes, mt.node_tree.links; b = nd["Principled BSDF"]
        b.inputs["Roughness"].default_value = .4; b.inputs["Specular IOR Level"].default_value = .42; b.inputs["Coat Weight"].default_value = .12; b.inputs["Coat Roughness"].default_value = .3
        # Fine ribs pressed into the seals only.
        c = nd.new("ShaderNodeUVMap"); sep = nd.new("ShaderNodeSeparateXYZ"); wave = nd.new("ShaderNodeMath"); wave.operation = "SINE"; mul = nd.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 760
        mid = nd.new("ShaderNodeMath"); mid.operation = "SUBTRACT"; mid.inputs[1].default_value = .5; ab = nd.new("ShaderNodeMath"); ab.operation = "ABSOLUTE"; gt = nd.new("ShaderNodeMath"); gt.operation = "GREATER_THAN"; gt.inputs[1].default_value = .4445
        bp = nd.new("ShaderNodeBump"); bp.inputs["Distance"].default_value = .0016
        l.new(c.outputs[0], sep.inputs[0]); l.new(sep.outputs[1], mul.inputs[0]); l.new(mul.outputs[0], wave.inputs[0]); l.new(sep.outputs[1], mid.inputs[0]); l.new(mid.outputs[0], ab.inputs[0]); l.new(ab.outputs[0], gt.inputs[0])
        l.new(gt.outputs[0], bp.inputs["Strength"]); l.new(wave.outputs[0], bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
        me.materials.append(mt)
    o = bpy.data.objects.new("stick", me); bpy.context.collection.objects.link(o); o.rotation_mode = "XYZ"
    flip = Matrix.Rotation(math.pi, 4, "Y") if face == "back" else Matrix()
    o.matrix_world = Matrix.Translation((*loc, .052 + lift)) @ Matrix.Rotation(math.radians(yaw), 4, "Z") @ Matrix.Rotation(math.radians(tilt), 4, "X") @ flip
    return o


def gel_materials():
    """Clear amber gelatin around a cloudy fill. That is what gives a softgel its bright rim."""
    sh = bpy.data.materials.new("shell"); sh.use_nodes = True; b = sh.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = linear("#FFD596"); b.inputs["Roughness"].default_value = .045; b.inputs["Transmission Weight"].default_value = 1; b.inputs["IOR"].default_value = 1.46
    co = bpy.data.materials.new("core"); co.use_nodes = True; b = co.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = linear("#FFC680"); b.inputs["Roughness"].default_value = .5; b.inputs["Subsurface Weight"].default_value = .8; b.inputs["Subsurface Radius"].default_value = (.06, .03, .012); b.inputs["Subsurface Scale"].default_value = .5
    return sh, co


def gel(mats, loc, rot=(0, 0, 0)):
    """An oblong softgel, 25 x 10 mm, with the fine seam where its two halves were pressed together."""
    def body(L, R, seam):
        n, m = 72, 48; v, f = [], []
        for i in range(n + 1):
            t = math.pi * i / n; x = -math.cos(t); r = (1 - abs(x) ** 2.7) ** (1 / 2.25)
            for j in range(m):
                a = 2 * math.pi * j / m; k = 1 + seam * (math.exp(-(math.sin(a) / .07) ** 2))
                v.append((x * L * (1 + seam * .3 * math.exp(-(math.sin(a) / .07) ** 2)), r * R * k * math.cos(a), r * R * k * math.sin(a)))
        for i in range(n):
            for j in range(m):
                a, b = i * m + j, i * m + (j + 1) % m; f.append((a, b, b + m, a + m))
        me = bpy.data.meshes.new("gel"); me.from_pydata(v, [], f); me.validate(); me.shade_smooth(); return me
    a = body(.125, .05, .03); a.materials.append(mats[0]); o = bpy.data.objects.new("gel", a); bpy.context.collection.objects.link(o)
    c = body(.112, .039, 0); c.materials.append(mats[1]); i = bpy.data.objects.new("core", c); bpy.context.collection.objects.link(i); i.parent = o
    o.location = loc; o.rotation_euler = rot; return o


def sweep(colour, far=5):
    """Seamless studio paper: the floor curves up into the wall, so there is no corner."""
    pts = [(-9, 0)] + [(far + 2 * math.sin(a), 2 - 2 * math.cos(a)) for a in [math.pi / 2 * i / 24 for i in range(25)]] + [(far + 2, 14)]
    v = [(x, y, z) for x in (-16, 16) for y, z in pts]; k = len(pts)
    me = bpy.data.meshes.new("sweep"); me.from_pydata(v, [], [(i, k + i, k + i + 1, i + 1) for i in range(k - 1)]); me.shade_smooth()
    o = bpy.data.objects.new("sweep", me); bpy.context.collection.objects.link(o); me.materials.append(paper("sweep", colour=colour)); return o


def layer(s, name, size, samples, quality=90, haze=16):
    """Cut a transparent layer down to what is in it, and remember where it sat."""
    im = render(s, name, size, samples); px = np.array(im); al = px[..., 3].astype(float)
    px[..., 3] = np.where(al > 235, al, np.clip((al - haze) * (1 + haze / 220), 0, 255)).astype("uint8"); im = Image.fromarray(px)   # lose the haze, keep the shadow
    a = px[..., 3] > 6; ys = np.where(a.sum(1) > im.width * .004)[0]; xs = np.where(a.sum(0) > im.height * .004)[0]
    box = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
    im.crop(box).save(f"{OUT}/{name}.webp", quality=quality, method=6)
    return [round(100 * box[0] / im.width, 3), round(100 * box[1] / im.height, 3), round(100 * (box[2] - box[0]) / im.width, 3), round((box[2] - box[0]) / (box[3] - box[1]), 4)]


# The open box. Carton first, then each sachet on its own, so the page can lay them down one at a time.
SET = [("cocoa", (.98, .1), -58, 0, 0, 1), ("orange", (1.3, -.42), -47, 0, 0, 2), ("cocoa", (1.9, -.35), -17, 0, 0, 3), ("orange", (.1, -1.0), -84, 0, 0, 4), ("cocoa", (1.28, -1.16), -69, 0, 0, 5)]
def set_scene():
    import json as j; where = {}
    for i in range(-1, len(SET)):
        s = reset(); world(.5, "#F4F5F8"); softbox((-4.4, -2.2, 4.2), (.4, -.6, .2), 1.3, 2.0, 265, "#FFF8F0"); softbox((4.5, -5, 3.4), (.4, 0, .6), 4, 3, 60, "#F1F4FC"); floor()
        if i < 0: o = carton(NATTO, turn=25); o.location = (-.28, .42, 0)
        else: f, loc, yaw, lift, tilt, seed = SET[i]; stick(f, loc, yaw, lift, tilt, seed=seed)
        camera((.6, -7.0, 4.3), (.6, -.1, .56), 66)
        where[f"set-{i + 1}"] = layer(s, f"set-{i + 1}", (2000, 1560), 36)
    j.dump(where, open(f"{ROOT}/set.json", "w")); print("WHERE", where, flush=True)


def sticks():
    """Straight down, the way you would check a proof. Upright for the gallery, lying across for the home page."""
    for name, f, face, yaw, size in [("stick-cocoa", "cocoa", "front", 0, (760, 2200)), ("stick-orange", "orange", "front", 0, (760, 2200)), ("stick-cocoa-back", "cocoa", "back", 0, (760, 2200)), ("stick-orange-back", "orange", "back", 0, (760, 2200)), ("wide-cocoa", "cocoa", "front", -90, (2400, 760)), ("wide-orange", "orange", "front", -90, (2400, 760))]:
        s = reset(); world(.5, "#F4F5F8"); softbox((-2.6, 1.4, 2.2), (0, 0, 0), .8, 2.0, 66, "#FFF8F0"); softbox((2.6, -2, 3), (0, 0, 0), 3, 3, 16, "#F1F4FC"); floor()
        o = stick(f, yaw=yaw, face=face, seed=3)
        camera((0, 0, 9), (0, 0, 0), 9 * 36 / 1.5); bpy.context.scene.camera.rotation_euler = (0, 0, 0)
        layer(s, name, size, 36, haze=46)


def close():
    """After hours. The black side of both packs, where the line is printed, and one of everything inside them."""
    s = reset(); world(.05, "#AEB6CC"); fl = sweep("#0B0B0A", 9); b = fl.data.materials[0].node_tree.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .32; b.inputs["Specular IOR Level"].default_value = .45
    for l in list(fl.data.materials[0].node_tree.links):
        if l.to_socket.name == "Normal": fl.data.materials[0].node_tree.links.remove(l)
    a = carton(NATTO, turn=63); a.location = (.35, .1, 0); c = carton(LACTO, turn=55); c.location = (1.7, .75, 0)
    softbox((-4.2, -1.6, 2.6), (.4, 0, .8), 1.0, 3.0, 230, "#FFF3E6"); softbox((3.6, -4.2, 2.9), (.9, 0, .7), 1.0, 2.6, 190, "#F4F6FF"); softbox((1.5, 3.4, 4.6), (.9, 0, .8), 4, .7, 120); softbox((-1.2, -3.6, 3.4), (1.7, .7, .9), .8, 1.6, 75)
    stick("cocoa", (-.72, -.55), -66, seed=3); stick("orange", (-.25, -1.12), -81, seed=6)
    m = gel_materials()
    for x, y, r in [(1.12, -.78, 20), (1.38, -1.0, 74), (1.62, -.7, 128), (1.3, -.55, 160)]: gel(m, (x, y, .05), (0, 0, math.radians(r)))
    s.cycles.max_bounces = 12; s.cycles.transmission_bounces = 10
    camera((-.25, -7.8, 2.7), (-.25, 0, .88), 57)
    im = render(s, "close", (2400, 1350), 56).convert("RGB"); im.save(f"{OUT}/close.webp", quality=86, method=6)


def dusk():
    """Natto's last picture: the carton and two sachets, alone in the dark. The second file is the same picture out of focus."""
    from PIL import ImageFilter
    s = reset(); world(.05, "#AEB6CC"); fl = sweep("#0B0B0A", 9); b = fl.data.materials[0].node_tree.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .42; b.inputs["Specular IOR Level"].default_value = .45
    for l in list(fl.data.materials[0].node_tree.links):
        if l.to_socket.name == "Normal": fl.data.materials[0].node_tree.links.remove(l)
    o = carton(NATTO, turn=33); o.location = (0, .15, 0)
    stick("cocoa", (-.62, -.78), -68, seed=3); stick("orange", (.42, -1.02), -82, seed=6)
    softbox((-4.2, -2.4, 2.8), (0, 0, .8), 1.0, 3.0, 250, "#FFF3E6"); softbox((4.2, -1.4, 2.6), (.2, .1, .8), .7, 2.8, 120, "#F4F6FF"); softbox((.4, 3.4, 4.4), (0, 0, .9), 3.4, .6, 110)
    camera((0, -8.2, 2.5), (0, 0, .66), 78)
    im = render(s, "dusk", (1700, 1700), 56).convert("RGB"); im.save(f"{OUT}/dusk.webp", quality=86, method=6)
    # The fade into the page's black is made here, once, so the browser never has to mask or blend it.
    def sink(im):
        bg, p = np.array([15, 15, 14], "float32"), np.array(im).astype("float32"); h, w = p.shape[:2]; y, x = np.mgrid[0:h, 0:w]
        m = np.clip((.94 - np.hypot((x + .5) / w * 2 - 1, (y + .5) / h * 2 - 1)) / .6, 0, 1)[..., None]
        return Image.fromarray(np.clip(bg + (np.maximum(p, bg) - bg) * m + np.random.rand(h, w, 1) - .5, 0, 255).round().astype("uint8"))
    sink(im).save(f"{OUT}/dusk.webp", quality=86, method=6)
    sink(im.resize((340, 340)).filter(ImageFilter.GaussianBlur(5))).save(f"{OUT}/dusk-soft.webp", quality=88, method=6)


def ring():
    """The Loop: ninety sachets, one for each morning, laid in a circle. The gap at the top is where the two tests go."""
    s = reset(); world(.62, "#F4F5F8"); softbox((-9, 7, 11), (0, 0, 0), 3.2, 6, 1500, "#FFF8F0"); softbox((9, -8, 12), (0, 0, 0), 9, 9, 420, "#F1F4FC"); floor()
    kinds = [stick("orange", (0, 0), 0, seed=k) for k in (1, 3, 6, 8)]; gap, r = 12, 5.16; random.seed(4)
    for i in range(90):
        a = gap / 2 + (i + .5) * (360 - gap) / 90; src = kinds[i % 4]; o = src.copy(); bpy.context.collection.objects.link(o)
        t = math.radians(a); rr = r + random.uniform(-.018, .018)
        o.matrix_world = Matrix.Translation((rr * math.sin(t), rr * math.cos(t), .052)) @ Matrix.Rotation(-t + math.radians(random.uniform(-.35, .35)), 4, "Z")
    for k in kinds: bpy.data.objects.remove(k)
    camera((0, 0, 60), (0, 0, 0), 60 * 36 / 12.2); bpy.context.scene.camera.rotation_euler = (0, 0, 0)
    im = render(s, "ring", (2000, 2000), 32); px = np.array(im); al = px[..., 3].astype(float); px[..., 3] = np.where(al > 235, al, np.clip((al - 30) * 1.14, 0, 255)).astype("uint8")
    Image.fromarray(px).save(f"{OUT}/ring.webp", quality=88, method=6)


def choice():
    """The carton with the flavour you chose."""
    for f in ("cocoa", "orange"):
        s = reset(); world(.52, "#F4F5F8"); softbox((-4.4, -2.2, 4.2), (.2, -.4, .3), 1.3, 2.0, 265, "#FFF8F0"); softbox((4.5, -5, 3.4), (.2, 0, .6), 4, 3, 60, "#F1F4FC"); floor()
        o = carton(NATTO, turn=25); o.location = (-.2, .42, 0)
        for loc, yaw, seed in [((.62, -.62), -62, 1), ((1.12, -.2), -33, 3), ((.28, -1.3), -76, 5)]: stick(f, loc, yaw, seed=seed)
        camera((.28, -7.2, 3.9), (.28, -.12, .66), 78)
        im = render(s, f"choice-{f}", (1700, 1700), 40); px = np.array(im); al = px[..., 3].astype(float); px[..., 3] = np.where(al > 235, al, np.clip((al - 16) * 1.07, 0, 255)).astype("uint8")
        Image.fromarray(px).save(f"{OUT}/choice-{f}.webp", quality=90, method=6)


FRAMES = 78
def drop():
    """A few softgels let go a hand's height above the paper. Blender works out how they land."""
    random.seed(11); s = reset(); world(.78, "#F6F6F8"); g = sweep("#D9D6D0", 6)
    softbox((-4.6, -2.0, 4.4), (.2, 0, .4), 1.5, 2.4, 190, "#FFF7EC"); softbox((3.6, -3.4, 2.8), (.2, 0, .6), 3, 3, 46, "#F1F4FC"); softbox((-.6, 2.6, 1.9), (-.3, -1, 0), 2.6, .5, 26)
    c = carton(LACTO, turn=28); c.location = (.72, .5, 0)
    m = gel_materials(); gels = []
    for i in range(11):
        o = gel(m, (-.5 + random.uniform(-.34, .28), -.5 + random.uniform(-.2, .2), 2.5 + i * .15), (random.uniform(-.5, .5), random.uniform(-.9, .9), random.uniform(0, 6.28))); gels.append(o)
    bpy.ops.rigidbody.world_add(); w = s.rigidbody_world; w.substeps_per_frame = 40; w.solver_iterations = 40
    def body(o, kind, shape):
        bpy.context.view_layer.objects.active = o
        for x in bpy.context.selected_objects: x.select_set(False)
        o.select_set(True); bpy.ops.rigidbody.object_add(type=kind); r = o.rigid_body; r.collision_shape = shape; r.friction = .8; r.restitution = .05; r.use_margin = True; r.collision_margin = .0005; return r
    body(g, "PASSIVE", "MESH"); body(c, "PASSIVE", "BOX")
    for o in gels: r = body(o, "ACTIVE", "CONVEX_HULL"); r.mass = .0013; r.linear_damping = .3; r.angular_damping = .86
    s.render.fps = 30; w.point_cache.frame_start, w.point_cache.frame_end = 1, 200
    s.cycles.max_bounces = 12; s.cycles.transmission_bounces = 10
    return s, gels


def to_frame(s, n):
    for i in range(1, n + 1): s.frame_set(i)


def gels():
    """The gallery picture: where they came to rest."""
    s, _ = drop(); to_frame(s, FRAMES + 30); camera((-.06, -6.3, 2.7), (-.06, 0, .68), 54); lens((-.3, -.3, .3), 9)
    render(s, "gels", (1700, 1900), 56).convert("RGB").save(f"{OUT}/gels.webp", quality=88, method=6)


def macro():
    """Softgels close enough to see the seam."""
    s = reset(); world(.62, "#F6F6F8"); sweep("#D9D6D0", 6); m = gel_materials()
    softbox((-.9, -.1, 1.0), (0, 0, 0), .34, .7, 8.5, "#FFF7EC"); softbox((1.3, -.9, 1.1), (0, 0, 0), .8, .8, 2.6); softbox((.1, 1.1, .5), (0, 0, 0), .9, .16, 5.5)
    for x, y, a, t in [(-.13, .1, 24, 10), (.1, .0, -38, 75), (-.07, -.12, 78, 140), (.19, .19, 8, 40), (.17, -.17, 52, 110)]: gel(m, (x, y, .051), (math.radians(t), 0, math.radians(a)))
    s.cycles.max_bounces = 14; s.cycles.transmission_bounces = 12
    camera((.02, -1.5, 1.35), (.02, 0, .01), 74); lens((0, -.05, .05), 16)
    render(s, "macro", (1700, 1900), 160).convert("RGB").save(f"{OUT}/macro.webp", quality=90, method=6)


def film():
    """The drop. The pack and the paper don't move, so they are drawn once and only the part with softgels in it is drawn again."""
    s, _ = drop(); camera((-.42, -6.2, 2.45), (-.42, 0, .78), 46); lens((-.3, -.3, .3), 8)
    os.makedirs(f"{ROOT}/film", exist_ok=True); size = (1440, 810); only = [int(a) for a in os.environ.get("ONLY", "").split(",") if a]
    s.frame_set(1); base = render(s, "film-base", size, 64).convert("RGB"); W_, H_ = base.size
    x0, x1, y0, y1 = .07, .69, .04, 1                                            # left, right, bottom, top of the part that changes
    mask = np.ones((H_, W_)); fx = np.arange(W_) / W_; mask *= (np.clip((fx - x0 - .006) / .03, 0, 1) * np.clip((x1 - .006 - fx) / .03, 0, 1))[None, :] * np.clip((1 - y0 - .005 - np.arange(H_) / H_) / .03, 0, 1)[:, None]
    s.render.use_border, s.render.use_crop_to_border = True, False
    s.render.border_min_x, s.render.border_max_x, s.render.border_min_y, s.render.border_max_y = x0, x1, y0, y1
    for i in range(1, FRAMES + 1):
        s.frame_set(i)
        if only and i not in only: continue
        im = render(s, "film", size, 20).convert("RGB")
        Image.composite(im, base, Image.fromarray((mask * 255).astype("uint8"))).save(f"{ROOT}/film/{i:03d}.png")
    if not only:
        end = render(s, "film", size, 64).convert("RGB"); end = Image.composite(end, base, Image.fromarray((mask * 255).astype("uint8")))
        end.save(f"{OUT}/drop-end.webp", quality=88, method=6); end.save(f"{ROOT}/film/{FRAMES + 1:03d}.png"); base.save(f"{OUT}/drop-start.webp", quality=88, method=6)


ALL = {"set": set_scene, "sticks": sticks, "close": close, "gels": gels, "macro": macro, "ring": ring, "dusk": dusk, "choice": choice, "film": film}
for k in WANT or ALL:
    ALL[k]()
