# FI Labs 가상 실험실 — Blender 5.x 백그라운드 렌더
# blender -b -P lab.py -- OUT.png [W H SAMPLES]
import bpy, sys, math
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else '//lab.png'
W = int(argv[1]) if len(argv) > 1 else 2400
H = int(argv[2]) if len(argv) > 2 else 1350
SPP = int(argv[3]) if len(argv) > 3 else 128

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def mat(name, base, rough=0.5, metal=0.0, trans=0.0, ior=1.45, emit=None, estr=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*base, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Transmission Weight'].default_value = trans
    b.inputs['IOR'].default_value = ior
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = estr
    return m

def box(name, loc, size, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object
    o.name = name
    o.scale = (size[0] / 2, size[1] / 2, size[2] / 2)
    bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(m)
    return o

def bevel(o, w=0.01):
    md = o.modifiers.new('bv', 'BEVEL'); md.width = w; md.segments = 3

def prism(name, pts2d, depth, m, loc=(0, 0, 0)):
    # 앞면 다각형 (x, z)을 y 방향으로 두께 depth만큼 밀어냄
    me = bpy.data.meshes.new(name)
    n = len(pts2d)
    vs = [(x, -depth / 2, z) for x, z in pts2d] + [(x, depth / 2, z) for x, z in pts2d]
    fs = [list(range(n))[::-1], list(range(n, 2 * n))]
    for i in range(n):
        j = (i + 1) % n
        fs.append([i, j, n + j, n + i])
    me.from_pydata(vs, [], fs)
    o = bpy.data.objects.new(name, me)
    sc.collection.objects.link(o)
    o.location = loc
    o.data.materials.append(m)
    return o

# 재료
M_floor = mat('floor', (0.16, 0.16, 0.17), rough=0.14)
M_wall = mat('wall', (0.30, 0.30, 0.31), rough=0.8)
M_ceil = mat('ceil', (0.20, 0.20, 0.21), rough=0.9)
M_ink = mat('ink', (0.035, 0.045, 0.08), rough=0.35)
M_glass = mat('glass', (0.92, 0.95, 1.0), rough=0.22, trans=1.0)
M_cobalt = mat('cobalt', (0.05, 0.16, 0.85), rough=0.2, trans=0.6, emit=(0.08, 0.22, 1.0), estr=0.35)
M_silver = mat('silver', (0.75, 0.78, 0.84), rough=0.25, metal=1.0)
M_screen = mat('screen', (0.02, 0.03, 0.06), rough=0.2, emit=(0.25, 0.38, 0.85), estr=0.18)
M_light = mat('strip', (1, 1, 1), emit=(1.0, 0.97, 0.92), estr=6)

# 방: 바닥 · 뒷벽 · 왼쪽 벽 · 천장 (천장에 긴 채광 틈)
box('floor', (0, 0, -0.05), (40, 30, 0.1), M_floor)
box('back', (0, 9, 4), (40, 0.3, 8.2), M_wall)
box('left', (-11, 0, 4), (0.3, 30, 8.2), M_wall)
box('ceilA', (-6.5, 0, 8.1), (27, 30, 0.2), M_ceil)
box('ceilB', (13.0, 0, 8.1), (10, 30, 0.2), M_ceil)
# 채광 틈 (x 7 – 8) 위 하늘빛
# 천장 조명 줄
for i, x in enumerate([-7, -3, 1]):
    box(f'strip{i}', (x, 1.5, 7.98), (0.08, 14, 0.04), M_light)

# 긴 작업대
top = box('benchTop', (-2.2, 2.2, 0.92), (7.5, 1.1, 0.05), M_ink); bevel(top, 0.008)
for x in (-5.6, 1.2):
    box(f'leg{x}', (x, 2.2, 0.45), (0.06, 0.9, 0.9), M_silver)
# 작업대 위: 화면 두 장 · 작은 상자
for i, x in enumerate((-4.2, -2.6)):
    s = box(f'screen{i}', (x, 2.45, 1.32), (1.2, 0.03, 0.72), M_screen, rot=(math.radians(-6), 0, 0)); bevel(s, 0.01)
    box(f'stand{i}', (x, 2.5, 1.0), (0.06, 0.06, 0.18), M_silver)
cube = box('device', (-0.6, 2.1, 1.05), (0.42, 0.42, 0.22), M_silver); bevel(cube, 0.02)
box('pad', (0.6, 2.0, 0.955), (0.9, 0.6, 0.015), M_wall)

# 로고 형태의 기울어진 판 (평행사변형) — 공간의 주인공
def para(x0, y, w, h, slope, depth, m, z0=0.0, name='fin'):
    # 왼쪽 아래에서 오른쪽 위로 기우는 평행사변형 (로고 막대)
    pts = [(x0, z0), (x0 + w, z0 + slope), (x0 + w, z0 + slope + h), (x0, z0 + h)]
    return prism(name, pts, depth, m, loc=(0, y, 0))

S = 0.42  # 기울기 (로고와 같은 비)
para(3.2, 5.2, 2.2, 4.6, 2.2 * S, 0.12, M_glass, name='finA')
para(5.6, 5.2, 2.2, 3.4, 2.2 * S, 0.12, M_cobalt, z0=0.0, name='finB')
para(5.6, 5.0, 2.2, 1.6, 2.2 * S, 0.12, M_glass, z0=3.9, name='finC')
para(8.0, 5.2, 2.2, 5.6, 2.2 * S, 0.12, M_silver, name='finD')
for nm, dy, yaw in (('finA', -0.9, 14), ('finB', 0.0, 0), ('finC', -0.2, 0), ('finD', 0.9, -14)):
    o = bpy.data.objects[nm]; o.location.y += dy; o.rotation_euler.z = math.radians(yaw)
# 판 받침 (바닥 홈)
box('rail', (6.7, 5.2, 0.01), (7.4, 0.14, 0.02), M_ink)

# 빛: 햇빛 (틈으로) + 하늘
sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 9.0; sun.angle = math.radians(1.2)
so = bpy.data.objects.new('sun', sun); sc.collection.objects.link(so)
so.rotation_euler = (math.radians(38), math.radians(-28), math.radians(18))
area = bpy.data.lights.new('fill', 'AREA'); area.energy = 300; area.size = 10
ao = bpy.data.objects.new('fill', area); sc.collection.objects.link(ao)
ao.location = (2, -8, 6); ao.rotation_euler = (math.radians(70), 0, 0)

slot = bpy.data.lights.new('slot', 'AREA'); slot.shape = 'RECTANGLE'; slot.size = 0.9; slot.size_y = 16; slot.energy = 3500
slo = bpy.data.objects.new('slot', slot); sc.collection.objects.link(slo)
slo.location = (7.5, 2.0, 8.4); slo.rotation_euler = (0, math.radians(-24), 0)
key = bpy.data.lights.new('key', 'SPOT'); key.energy = 1400; key.spot_size = math.radians(40); key.spot_blend = 0.6
ko = bpy.data.objects.new('key', key); sc.collection.objects.link(ko)
ko.location = (-4.0, 1.0, 6.5); ko.rotation_euler = (math.radians(20), math.radians(-30), 0)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (0.78, 0.82, 0.9, 1); bg.inputs['Strength'].default_value = 0.22

# 카메라: 낮고 넓게, 판을 오른쪽 3분의 1에
cam = bpy.data.cameras.new('cam'); cam.lens = 35; cam.dof.use_dof = True; cam.dof.aperture_fstop = 5.6
co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
co.location = (-0.6, -7.2, 1.55)
tgt = Vector((5.4, 5.0, 2.5))
co.rotation_euler = (tgt - co.location).to_track_quat('-Z', 'Y').to_euler()
cam.dof.focus_distance = (tgt - co.location).length

vol = w.node_tree.nodes.new('ShaderNodeVolumeScatter'); vol.inputs['Density'].default_value = 0.0025
w.node_tree.links.new(vol.outputs[0], w.node_tree.nodes['World Output'].inputs['Volume'])
sc.render.engine = 'CYCLES'
sc.cycles.samples = SPP
sc.cycles.use_denoising = True
sc.cycles.device = 'CPU'
sc.render.resolution_x = W; sc.render.resolution_y = H
sc.view_settings.view_transform = 'AgX'
sc.view_settings.look = 'AgX - Medium High Contrast'
sc.render.image_settings.file_format = 'PNG'
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print('RENDERED', OUT)
