# FI Labs 브랜드 오브젝트 — 로고의 기울어진 막대 넷을 두꺼운 유리 · 금속으로 세운 정물 (Blender 5.x)
# blender -b -P mark.py -- OUT.png [W H SAMPLES]
import bpy, sys, math
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else '//mark.png'
W = int(argv[1]) if len(argv) > 1 else 2400
H = int(argv[2]) if len(argv) > 2 else 1350
SPP = int(argv[3]) if len(argv) > 3 else 256

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def mat(name, base, rough=0.3, metal=0.0, trans=0.0, ior=1.5, coat=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*base, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Transmission Weight'].default_value = trans
    b.inputs['IOR'].default_value = ior
    b.inputs['Coat Weight'].default_value = coat
    return m

M_ground = mat('ground', (0.018, 0.02, 0.028), rough=0.22, coat=0.4)
M_ink = mat('ink', (0.02, 0.025, 0.045), rough=0.18, coat=1.0)
M_glass = mat('glass', (0.97, 0.98, 1.0), rough=0.02, trans=1.0, ior=1.5)
M_cobalt = mat('cobalt', (0.10, 0.28, 1.0), rough=0.03, trans=1.0, ior=1.52)
M_steel = mat('steel', (0.78, 0.80, 0.86), rough=0.16, metal=1.0)

def slab(name, pts, depth, m, y=0.0, bev=0.025):
    # 앞면 평행사변형 (x, z) → y로 두께
    me = bpy.data.meshes.new(name); n = len(pts)
    vs = [(x, -depth / 2, z) for x, z in pts] + [(x, depth / 2, z) for x, z in pts]
    fs = [list(range(n))[::-1], list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)]
    me.from_pydata(vs, [], fs); me.update()
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); o.location.y = y
    o.data.materials.append(m)
    bv = o.modifiers.new('bv', 'BEVEL'); bv.width = bev; bv.segments = 4; bv.limit_method = 'ANGLE'
    for p in o.data.polygons: p.use_smooth = True
    return o

# 로고 좌표 (40 상자) → 단위 0.1 (높이 약 3.6)
def P(*xy):
    return [(x * 0.1 - 1.9, (40 - z) * 0.1 - 0.15) for x, z in xy]
# 로고: M5 14 33 3v6.5L5 20.5z / M5 23.5 17.5 18.6v11.6L5 35.1z / M20.5 17.4 33 12.5v4.8l-12.5 4.9z / M20.5 25 33 20.1v13.6L20.5 38.6z
A = slab('A', P((5, 20.5), (33, 9.5), (33, 3), (5, 14)), 0.55, M_ink, y=0.0)
B = slab('B', P((5, 35.1), (17.5, 30.2), (17.5, 18.6), (5, 23.5)), 0.55, M_glass, y=-0.35)
C = slab('C', P((20.5, 22.2), (33, 17.3), (33, 12.5), (20.5, 17.4)), 0.55, M_cobalt, y=-0.15)
D = slab('D', P((20.5, 38.6), (33, 33.7), (33, 20.1), (20.5, 25)), 0.55, M_steel, y=0.25)

# 바닥 (끝없는 무대)
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0.0)); g = bpy.context.object; g.data.materials.append(M_ground)
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 14, 10), rotation=(math.radians(90), 0, 0)); wall = bpy.context.object; wall.data.materials.append(M_ground)

# 빛: 왼쪽 위 날카로운 열쇠빛 · 오른쪽 뒤 테두리빛 (차가운 파랑) · 아주 약한 채움
def area(name, loc, size, energy, color, tgt):
    l = bpy.data.lights.new(name, 'AREA'); l.size = size; l.energy = energy; l.color = color
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; o.visible_glossy = name in ('key', 'rim'); return o
area('key', (-6, -4, 7), 1.2, 2600, (1.0, 0.97, 0.93), (0, 0, 1.6))
area('rim', (5, 5, 4), 2.5, 1800, (0.55, 0.68, 1.0), (0, 0, 1.6))
area('strip', (0.5, -2, 8), 6, 420, (1, 1, 1), (0.5, 0, 0))
area('top', (-1, 1, 9), 14, 380, (0.92, 0.95, 1.0), (0, 0, 0))
area('glow', (1.6, 2.2, 2.0), 0.8, 900, (0.2, 0.4, 1.0), (1.0, 0, 2.2))

w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.02

cam = bpy.data.cameras.new('cam'); cam.lens = 52; cam.dof.use_dof = True; cam.dof.aperture_fstop = 2.8
co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
co.location = (-6.4, -10.5, 2.1)
tgt = Vector((0.0, 0.0, 1.7))
co.rotation_euler = (tgt - co.location).to_track_quat('-Z', 'Y').to_euler()
cam.dof.focus_object = C
cam.shift_x = -0.2   # 물체를 화면 오른쪽으로 (왼쪽은 글자 자리)
if len(argv) > 4 and argv[4] == 'detail':  # 연구 쪽 그림: 코발트 막대 가까이
    cam.lens = 110; cam.shift_x = 0.0; cam.dof.aperture_fstop = 1.8
    co.location = (-3.2, -7.0, 3.4)
    co.rotation_euler = (Vector((0.6, 0.0, 2.2)) - co.location).to_track_quat('-Z', 'Y').to_euler()

sc.render.engine = 'CYCLES'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True; sc.cycles.device = 'CPU'
sc.cycles.max_bounces = 16; sc.cycles.transmission_bounces = 16; sc.cycles.caustics_refractive = True
sc.render.resolution_x = W; sc.render.resolution_y = H
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - High Contrast'
sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print('RENDERED', OUT)
