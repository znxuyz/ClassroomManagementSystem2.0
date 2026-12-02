"""守護獸的房間 —— 站在房間裡環顧四周的場景 + 可以擺的家具

做法:**不是即時 3D**。相機站在房間正中央原地轉一圈,每隔幾度算一張圖;
網頁上拖曳就換圖,看起來像在轉頭,實際上只是在翻圖片。

── 從房間外面搬到房間裡面 ──
第一版的相機在房間外面繞圈(像看一個娃娃屋),所以畫面邊緣一定會露出
外牆和背景。改成站在**房間裡面**之後有三件事跟著變:

  · 四面牆和天花板都要蓋齊。少一面,轉過去就是一個黑洞。
    (外面看的時候只需要兩面牆 —— 另外兩面會擋住相機。)
  · 相機原地轉 360 度,不是掃一段弧。網頁上可以一直轉下去。
  · 上下看:算圖時把畫面**算得比要顯示的高**,網頁只顯示中間一段,
    拖上下就是滑動這一段。多算一點像素,換到連續的俯仰角,
    比每一個俯仰角各算一圈便宜太多了。

── 家具為什麼只要算一張 ──
相機在正中央,所以看任何一件家具的方向都是「從房間中心往外看」——
永遠是同一側對著相機。家具因此只要在一個參考位置算一張,
網頁搬到哪裡都還是對的側面;換角度也不用重算。
(相機在外面繞圈的時候做不到:那時每一個角度都看到不同的側面。)

為什麼這樣做而不用 three.js:
  · 畫質是 Cycles 的全域光 —— 地板的反光、窗戶灑進來的光、家具的落影,
    這些即時渲染做不出來,但算成圖片就有了
  · 載入的是幾張圖,教室的筆電和學生的手機都跑得動
  · 這個專案到現在沒有 build step、沒有大型相依,不想為了轉鏡頭破例

── 兩種輸出 ──
  shell  空房間(地板、四面牆、天花板、窗)。繞一圈的每一個角度各一張。
  items  每一件家具單獨算,透明背景、影子烘進去。一件一張。
         家具在**參考位置**算(房間中心前方 REF_R 公尺),
         網頁再把它搬到學生擺的位置、按距離縮放。

── 數學在這裡,不在網頁 ──
家具要能自由擺放,網頁就得知道「畫面上這一點是地板的哪裡」。
地板是一個平面(z=0),相機投影一個平面是一個 3×3 的單應矩陣,
可以直接從相機矩陣取出來(不是擬合的,是精確的):

    M = 投影矩陣 @ 視圖矩陣               (4×4)
    H = M 的第 0、1、3 列與第 0、1、3 行   (3×3)
    (clipX, clipY, clipW) = H @ (x, y, 1)

網頁拿 H 把地板座標變成畫面座標,拿 H 的反矩陣把拖曳的位置變回地板座標。
少了它,家具只能擺在我事先決定的幾個洞裡。

用法:
    python3.13 -I room.py shell [寬] [取樣] [張數]
    python3.13 -I room.py items [寬] [取樣] [張數]
輸出到 ../../assets/room/
"""
import bpy, math, json, os, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get('ROOM_OUT') or os.path.normpath(os.path.join(HERE, '..', '..', 'assets', 'room'))
ITEMS_OUT = os.path.join(OUT, 'items')
SHELLS_OUT = os.path.join(OUT, 'shells')
os.makedirs(OUT, exist_ok=True)
os.makedirs(ITEMS_OUT, exist_ok=True)
os.makedirs(SHELLS_OUT, exist_ok=True)

MODE = sys.argv[1] if len(sys.argv) > 1 else 'shell'
W = int(sys.argv[2]) if len(sys.argv) > 2 else 960
SAMPLES = int(sys.argv[3]) if len(sys.argv) > 3 else 110
FRAMES = int(sys.argv[4]) if len(sys.argv) > 4 else 16

# 算出來的高度比要顯示的高 —— 多出來的上下留給「抬頭/低頭」滑動。
# VIEW 是網頁真正顯示的那一段佔算圖高度的比例。
TALL = 1.25                 # 算圖的長寬比(高 ÷ 寬)
VIEW = 0.72 / TALL          # 顯示的那一段佔算出來的幾成
H_PX = int(W * TALL)

FOV = 70.0                  # 水平視野角。站在房間裡要看得寬一點
EYE = 1.45                  # 相機(眼睛)離地多高 —— 小學生的視線高度
# 鏡頭預設**往下壓一點**。水平直視的話畫面八成是牆,而守護獸和家具
# 都在地板上 —— 一進房間就該看到牠們,不是一面空牆。
PITCH = 10.0
R = 9.0                     # 房間邊長。可以在房間裡走動之後,6 公尺太擠了
                            # (守護獸一走近就把整個畫面擋住)
WALL_H = 3.0
WIN = (1.9, 1.5, 1.95)      # 窗的寬、高、中心離地
REF_R = 2.0                 # 家具在哪裡算(房間中心的正前方幾公尺)

# 站點:學生可以走到的位置。每一個站點都是「站在那裡原地轉一圈」,
# 所以圖的數量 = 站點 × 角度 × 風格。第 0 個一定是正中央 ——
# 家具的參考位置與舊的擺設都是以那裡為準。
#
# 為什麼是幾個點而不是隨便走:圖是預先算好的,相機在哪裡就只能
# 從哪裡看。多一個站點就多算一整圈(五種風格 × 十八張)。
SD = 2.4
STATIONS = [(0.0, 0.0), (0.0, SD), (SD, 0.0), (0.0, -SD), (-SD, 0.0)]

bpy.ops.wm.read_factory_settings(use_empty=True)
D, C = bpy.data, bpy.context


# ============================================================ 材質
def mat(name, color, rough=0.6, metal=0.0, emit=None, strength=1.0):
    m = D.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = strength
    return m


WOOD    = mat('wood',   (0.50, 0.32, 0.17), 0.52)
WOOD_D  = mat('wood_d', (0.40, 0.25, 0.13), 0.58)
WALL    = mat('wall',   (0.93, 0.88, 0.77), 0.92)
TRIM    = mat('trim',   (0.52, 0.36, 0.22), 0.5)
RUG     = mat('rug',    (0.35, 0.55, 0.42), 0.95)
RUG2    = mat('rug2',   (0.78, 0.74, 0.60), 0.95)
CUSH    = mat('cush',   (0.78, 0.45, 0.38), 0.9)
CUSH2   = mat('cush2',  (0.92, 0.82, 0.70), 0.92)
BOWL    = mat('bowl',   (0.86, 0.86, 0.88), 0.35)
BOWL_IN = mat('bowlin', (0.55, 0.38, 0.24), 0.7)
LEAF    = mat('leaf',   (0.25, 0.48, 0.26), 0.7)
POT     = mat('pot',    (0.68, 0.42, 0.32), 0.65)
SKY     = mat('sky',    (0.80, 0.90, 1.0), 0.5, emit=(0.86, 0.93, 1.0), strength=2.6)
BALL_A  = mat('ball_a', (0.86, 0.32, 0.30), 0.35)
BALL_B  = mat('ball_b', (0.96, 0.93, 0.86), 0.35)
LAMP_SH = mat('lampsh', (0.96, 0.88, 0.70), 0.6, emit=(1.0, 0.90, 0.68), strength=3.2)
METAL   = mat('metal',  (0.70, 0.70, 0.74), 0.3, metal=0.85)
BOOK_A  = mat('book_a', (0.70, 0.30, 0.28), 0.8)
BOOK_B  = mat('book_b', (0.28, 0.45, 0.62), 0.8)
BOOK_C  = mat('book_c', (0.85, 0.70, 0.35), 0.8)
WATER   = mat('water',  (0.45, 0.72, 0.88), 0.15)


def put(o, m):
    o.data.materials.clear()
    o.data.materials.append(m)
    return o


def box(size, loc, m, rot=(0, 0, 0)):
    """size 是**實際邊長**。primitive_cube_add(size=1) 做出來的邊長就是 1,
       所以縮放幾倍就是幾長 —— 除以 2 的話整間房子會縮一半(踩過)。"""
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = C.object
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    return put(o, m)


def cyl(r, h, loc, m, rot=(0, 0, 0), verts=40):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc,
                                        rotation=rot, vertices=verts)
    bpy.ops.object.shade_smooth()
    return put(C.object, m)


def ball(r, loc, m, scale=(1, 1, 1), sub=3):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=r, subdivisions=sub, location=loc)
    o = C.object
    o.scale = scale
    bpy.ops.object.shade_smooth()
    return put(o, m)


def cone(r1, r2, h, loc, m, verts=36):
    bpy.ops.mesh.primitive_cone_add(radius1=r1, radius2=r2, depth=h,
                                    location=loc, vertices=verts)
    bpy.ops.object.shade_smooth()
    return put(C.object, m)


# ============================================================ 房間風格
# 同一間房,換牆色、地板色與窗外的光。相機完全沒動 ——
# 所以那張投影矩陣、家具擺的位置、守護獸站的地方全部照舊,
# 風格只是換一疊背景圖而已。
#
# 光刻意**不要差太多**:家具的圖只算一次(算五套要兩個小時),
# 所以每一種風格的主光方向與強度都一樣,差別在顏色。
# 剩下的色溫差用網頁的 tint 補 —— 家具和守護獸會套同一個濾鏡,
# 這樣夜晚的房間裡不會擺著一件中午的飯碗。
STYLES = [
    {'id': 'wood', 'name': '原木', 'desc': '溫暖的木地板,午後的陽光',
     'price': 0, 'star': 0, 'free': True, 'tint': '',
     'floor': ((0.50, 0.32, 0.17), (0.40, 0.25, 0.13)),
     'wall': (0.93, 0.88, 0.77), 'trim': (0.52, 0.36, 0.22),
     'sun': (1.0, 0.92, 0.76), 'sky': (0.86, 0.93, 1.0), 'back': (0.30, 0.34, 0.42)},

    {'id': 'forest', 'name': '森林小屋', 'desc': '綠色的牆,窗外是一片樹林',
     'price': 60, 'star': 20, 'tint': 'saturate(1.08) hue-rotate(-8deg)',
     'floor': ((0.30, 0.19, 0.09), (0.22, 0.14, 0.07)),
     'wall': (0.30, 0.46, 0.26), 'trim': (0.20, 0.15, 0.08),
     'sun': (0.88, 1.0, 0.55), 'sky': (0.46, 0.86, 0.38), 'back': (0.13, 0.22, 0.15)},

    {'id': 'sakura', 'name': '櫻花和室', 'desc': '榻榻米配紙窗,窗外開著櫻花',
     'price': 70, 'star': 23, 'tint': 'saturate(1.06) hue-rotate(6deg)',
     'floor': ((0.62, 0.60, 0.26), (0.54, 0.53, 0.22)),
     'wall': (0.96, 0.84, 0.80), 'trim': (0.30, 0.16, 0.12),
     'sun': (1.0, 0.76, 0.74), 'sky': (1.0, 0.62, 0.74), 'back': (0.30, 0.18, 0.24)},

    {'id': 'ocean', 'name': '海邊', 'desc': '淺藍色的牆,窗外是海',
     'price': 70, 'star': 23, 'tint': 'saturate(1.04) hue-rotate(-14deg)',
     'floor': ((0.82, 0.78, 0.66), (0.74, 0.70, 0.58)),
     'wall': (0.38, 0.72, 0.86), 'trim': (0.92, 0.92, 0.90),
     'sun': (0.92, 0.98, 1.0), 'sky': (0.26, 0.70, 1.0), 'back': (0.14, 0.28, 0.40)},

    {'id': 'night', 'name': '星空夜晚', 'desc': '深色的牆,窗外是整片星空',
     'price': 90, 'star': 30,
     # 夜晚是唯一把光整個調暗的 —— 家具只算過白天那一套,
     # 所以濾鏡也要跟著壓暗,不然會變成「暗房間裡擺著中午的飯碗」
     'tint': 'brightness(.62) saturate(.85) hue-rotate(-16deg)',
     'lights': 0.30,
     'floor': ((0.22, 0.15, 0.09), (0.16, 0.11, 0.07)),
     'wall': (0.16, 0.19, 0.34), 'trim': (0.12, 0.10, 0.14),
     'sun': (0.44, 0.58, 1.0), 'sky': (0.10, 0.26, 0.72), 'back': (0.04, 0.05, 0.11)},
]


def apply_style(st):
    """把這一種風格的顏色套到既有的材質上。
       重建整間房太慢也沒必要 —— 形狀完全一樣,只有顏色不同。"""
    def setc(m, rgb, emit=None, strength=None):
        b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*rgb, 1)
        if emit:
            b.inputs['Emission Color'].default_value = (*emit, 1)
        if strength is not None:
            b.inputs['Emission Strength'].default_value = strength

    setc(WOOD, st['floor'][0])
    setc(WOOD_D, st['floor'][1])
    setc(WALL, st['wall'])
    setc(TRIM, st['trim'])
    setc(SKY, st['sky'], emit=st['sky'],
         strength=5.0 if st['id'] == 'night' else 2.6)
    sun.data.color = st['sun']
    world.node_tree.nodes['Background'].inputs[0].default_value = (*st['back'], 1)

    # 整體亮度。只有夜晚會動它 —— 其餘風格的光保持一致,
    # 家具才不必一種風格算一套(算五套要兩個小時)。
    k = st.get('lights', 1.0)
    for o, base in LIGHT_BASE:
        o.data.energy = base * k


# ============================================================ 空房間
floor_parts = []
PLANKS = 20
for i in range(PLANKS):
    y = -R / 2 + R * (i + 0.5) / PLANKS
    floor_parts.append(box((R, R / PLANKS * 0.94, 0.12), (0, y, -0.06),
                           WOOD if i % 2 == 0 else WOOD_D))

# 地板條之間的縫底下要有東西。沒有的話從縫裡看到的是世界背景,
# 斜斜看過去會是一條黑線(房間變大、站點靠牆之後才看得到)。
floor_parts.append(box((R, R, 0.04), (0, 0, -0.10), WOOD_D))

# 四面牆都要蓋。相機站在房間裡,少一面牆轉過去就是一個黑洞
# —— 這正是「畫面不要露出外牆或黑色背景」的來源。
wall_back  = box((R, 0.16, WALL_H), (0, R / 2, WALL_H / 2), WALL)
wall_left  = box((0.16, R, WALL_H), (-R / 2, 0, WALL_H / 2), WALL)
wall_right = box((0.16, R, WALL_H), (R / 2, 0, WALL_H / 2), WALL)
wall_front = box((R, 0.16, WALL_H), (0, -R / 2, WALL_H / 2), WALL)
# 天花板。抬頭看的時候才不會看到天空
ceiling = box((R + 0.2, R + 0.2, 0.16), (0, 0, WALL_H + 0.08), WALL)

# 踢腳板。四面都要 —— 牆和地板的交界沒有這一條會很假
trims = [box((R, 0.22, 0.22), (0, R / 2 - 0.04, 0.11), TRIM),
         box((0.22, R, 0.22), (-R / 2 + 0.04, 0, 0.11), TRIM),
         box((0.22, R, 0.22), (R / 2 - 0.04, 0, 0.11), TRIM),
         box((R, 0.22, 0.22), (0, -R / 2 + 0.04, 0.11), TRIM)]

# 窗:在後牆挖洞。房間變成 9 公尺之後一扇窗不夠 —— 後牆有一半是空的,
# 而且離窗遠的那一半整個暗下去。兩扇窗,書桌夾在左邊。
WIN_X = (0.55, 2.75)
frame = []
skies = []
for k, wx in enumerate(WIN_X):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(wx, R / 2, WIN[2]))
    hole = C.object
    hole.scale = (WIN[0], 1.0, WIN[1])
    bpy.ops.object.transform_apply(scale=True)
    bm = wall_back.modifiers.new('win%d' % k, 'BOOLEAN')
    bm.object = hole
    bm.operation = 'DIFFERENCE'
    hole.hide_render = hole.hide_viewport = True

    # 窗口**不要**擺玻璃:不管材質怎麼調,它都是一面不透光的牆,太陽會被擋住,
    # 地板上就不會有那一塊光(整間因此沒有方向感)。改成窗外放一塊會發光的板子。
    # 板子要比窗口大、比牆小一圈。站點不在窗戶正前方的時候是斜著看出去的,
    # 板子太窄(或離牆太遠)就會從窗框邊看到板子外面的黑色背景。
    sk = box((2.7, 0.06, 2.0), (wx, R / 2 + 0.25, WIN[2]), SKY)
    # 板子擋在太陽和窗口中間,所以要讓光線穿過去。不關掉的話太陽整個被擋住。
    sk.visible_shadow = False
    skies.append(sk)

    # 窗框。上下兩根通到底、左右兩根縮短塞中間 —— 四根都通到底的話,
    # 四個角會有兩塊木頭重疊,算出來是四個黑方塊。
    for dx, dz, sx, sz in ((0, WIN[1] / 2, WIN[0] + 0.20, 0.12),
                           (0, -WIN[1] / 2, WIN[0] + 0.20, 0.12),
                           (WIN[0] / 2, 0, 0.12, WIN[1] - 0.12),
                           (-WIN[0] / 2, 0, 0.12, WIN[1] - 0.12),
                           (0, 0, 0.07, WIN[1] - 0.12)):
        frame.append(box((sx, 0.14, sz), (wx + dx, R / 2 - 0.08, WIN[2] + dz), TRIM))

# ============================================================ 牆上的東西
# 相機站在房間裡轉一圈,所以**四面牆都會被看到**。
# 繞圈版只需要顧後牆和左牆(另外兩面永遠在相機後面),現在不行了 ——
# 空白的牆轉過去是一整片米色,學生根本分不出自己轉到哪裡,也不想轉。
# 這些東西只是背景:學生拿不掉、也搬不動,和書桌一樣。
DOOR   = mat('door',   (0.58, 0.40, 0.24), 0.5)
DOORK  = mat('doork',  (0.78, 0.68, 0.36), 0.25, metal=0.8)
PIC_A  = mat('pic_a',  (0.42, 0.62, 0.78), 0.8)
PIC_B  = mat('pic_b',  (0.86, 0.66, 0.42), 0.8)
PIC_C  = mat('pic_c',  (0.56, 0.72, 0.52), 0.8)
CLOCK  = mat('clock',  (0.96, 0.95, 0.92), 0.6)
CEIL_L = mat('ceil_l', (1.0, 0.96, 0.88), 0.4, emit=(1.0, 0.94, 0.80), strength=2.4)

WALLY = R / 2 - 0.08        # 牆的內側面在哪裡

decor = []

# 門(前牆)。轉一圈總要有一個「出口」,不然這間房像一個盒子
#   門片和門框要**整個站在房間這一側**。往牆裡面塞一點點就會和牆面打架,
#   算出來是黑邊和黑角(第一版門框給了 -0.01,四個角全黑)。
decor += [
    box((1.05, 0.09, 2.12), (1.30, -WALLY + 0.055, 1.06), DOOR),
    box((1.22, 0.06, 0.12), (1.30, -WALLY + 0.035, 2.18), TRIM),
    # 直的兩根**縮短**塞在橫的下面。兩根都通到頂的話,兩個角會有兩塊
    # 木頭重疊,算出來是兩個黑方塊 —— 窗框踩過一模一樣的坑。
    box((0.09, 0.06, 2.12), (1.30 - 0.60, -WALLY + 0.035, 1.06), TRIM),
    box((0.09, 0.06, 2.12), (1.30 + 0.60, -WALLY + 0.035, 1.06), TRIM),
    ball(0.055, (1.72, -WALLY + 0.14, 1.02), DOORK),
]

# 掛畫(右牆)。三張不一樣大、不一樣高,排整齊反而假
for dy, dz, w, h, m in ((-1.30, 1.95, 0.62, 0.78, PIC_A),
                        (0.15, 1.80, 0.86, 0.62, PIC_B),
                        (1.60, 2.00, 0.58, 0.58, PIC_C)):
    decor.append(box((0.06, w + 0.10, h + 0.10), (WALLY - 0.02, dy, dz), TRIM))
    # 畫面要**縮在框裡面**(x 比框大 = 比較靠牆)。擺到框前面的話,
    # 看起來是一塊板子浮在框上,不是一幅掛畫。
    decor.append(box((0.04, w, h), (WALLY - 0.012, dy, dz), m))

# 時鐘(左牆)。會轉頭的房間裡,圓形的東西特別容易認出方向
CLOCK_H = mat('clockh', (0.18, 0.18, 0.20), 0.5)
# 鐘面要有一圈深色的邊。白色的圓盤貼在米色的牆上,又是平滑著色,
# 算出來是一團模糊的白球,看不出是時鐘(第一版就是這樣)。
rim = cyl(0.27, 0.05, (-WALLY + 0.025, -0.6, 2.05), TRIM,
          rot=(0, math.radians(90), 0))
bpy.ops.object.shade_flat()
face = cyl(0.235, 0.05, (-WALLY + 0.045, -0.6, 2.05), CLOCK,
           rot=(0, math.radians(90), 0))
bpy.ops.object.shade_flat()
decor += [rim, face,
          box((0.02, 0.022, 0.15), (-WALLY + 0.075, -0.6, 2.11), CLOCK_H),
          box((0.02, 0.11, 0.022), (-WALLY + 0.075, -0.55, 2.05), CLOCK_H)]

# 左牆的海報。四面牆各有一個焦點,轉頭的時候才知道自己轉到哪裡
decor += [
    box((0.05, 0.86, 1.14), (-WALLY + 0.02, 1.05, 1.62), TRIM),
    box((0.03, 0.78, 1.06), (-WALLY + 0.05, 1.05, 1.62), PIC_C),
    box((0.02, 0.52, 0.30), (-WALLY + 0.07, 1.05, 1.86), PIC_B),
]

# 天花板的燈。抬頭看的時候有東西可看,而且它解釋了房間為什麼是亮的
# 房間 9 公尺,一盞燈撐不起來 —— 中間一盞 + 四個角落各一盞。
# 角落那四盞**不要**正好在站點頭上:抬頭看的時候會是一顆燈貼在臉上。
CEIL_LAMPS = [(0, 0)] + [(sx * 2.4, sy * 2.4) for sx in (-1, 1) for sy in (-1, 1)]
for lx, ly in CEIL_LAMPS:
    decor += [
        cyl(0.05, 0.30, (lx, ly, WALL_H - 0.15), METAL, verts=12),
        cone(0.42, 0.20, 0.34, (lx, ly, WALL_H - 0.45), CEIL_L),
    ]

# 前牆在門的另一邊多一塊軟木布告欄,右牆再多一個書架形狀的置物格 ——
# 牆變長了,沒有東西的話走到牆邊只看到一大片米色。
CORK = mat('cork', (0.66, 0.48, 0.30), 0.9)
decor += [
    box((1.60, 0.05, 1.00), (-1.6, -WALLY + 0.025, 1.55), TRIM),
    box((1.48, 0.04, 0.88), (-1.6, -WALLY + 0.05, 1.55), CORK),
    box((0.36, 0.02, 0.26), (-2.0, -WALLY + 0.075, 1.70), PIC_A),
    box((0.30, 0.02, 0.36), (-1.5, -WALLY + 0.075, 1.48), PIC_B),
    box((0.34, 0.02, 0.24), (-1.05, -WALLY + 0.075, 1.72), PIC_C),
]


# ============================================================ 書桌與電腦
# 房間裡固定有的東西,不是買來的家具 —— 學生拿不掉、也搬不動。
# 它是「查看自己資料」的入口:點它會打開一個擬真的電腦視窗。
#
# 放在後牆左側(窗戶在 x=0.55,所以不會擋到),相機掃過的角度都看得到。
DESK = mat('desk',  (0.46, 0.30, 0.17), 0.5)
DARK = mat('dark',  (0.10, 0.10, 0.12), 0.4)
GLOW = mat('scr',   (0.62, 0.84, 1.0), 0.15, emit=(0.50, 0.78, 1.0), strength=6)
KEYS = mat('keys',  (0.80, 0.80, 0.83), 0.5)

DX, DY = -0.95, R / 2 - 0.42  # 書桌在房間的哪裡(貼著後牆,窗戶在 x=0.55 所以不會擋到)
desk_parts = [
    box((1.5, 0.66, 0.07), (DX, DY, 0.74), DESK),                 # 桌面
    box((0.08, 0.60, 0.74), (DX - 0.68, DY, 0.37), DESK),         # 左腳
    box((0.08, 0.60, 0.74), (DX + 0.68, DY, 0.37), DESK),         # 右腳
    box((0.46, 0.22, 0.04), (DX, DY - 0.02, 0.80), DARK),         # 螢幕底座
    box((0.08, 0.08, 0.26), (DX, DY + 0.04, 0.93), DARK),         # 螢幕支架
    box((0.92, 0.07, 0.58), (DX, DY + 0.09, 1.34), DARK),         # 螢幕外框
    box((0.42, 0.12, 0.02), (DX, DY - 0.22, 0.79), KEYS),         # 鍵盤
]
# 螢幕本身。發光,所以夜晚的房間裡它會是最亮的一點 —— 一眼就知道可以點。
screen = box((0.84, 0.03, 0.50), (DX, DY + 0.055, 1.34), GLOW)
desk_parts.append(screen)

SHELL = (floor_parts
         + [wall_back, wall_left, wall_right, wall_front, ceiling] + skies
         + trims + frame + decor + desk_parts)


# ============================================================ 家具
# 每一件都蓋在**原點**、面向前方。網頁再把它搬到學生擺的位置 ——
# 所以同一張圖可以擺在房間裡任何地方,不必一個位置算一次。
def it_bed():
    return [box((1.5, 1.0, 0.22), (0, 0, 0.11), CUSH),
            box((1.3, 0.8, 0.14), (0, 0, 0.26), CUSH2)]


def it_bowl():
    return [cyl(0.34, 0.16, (0, 0, 0.08), BOWL),
            cyl(0.27, 0.05, (0, 0, 0.15), BOWL_IN)]


def it_water():
    return [cyl(0.30, 0.18, (0, 0, 0.09), BOWL),
            cyl(0.24, 0.05, (0, 0, 0.165), WATER)]


def it_plant():
    out = [cone(0.26, 0.33, 0.44, (0, 0, 0.22), POT)]
    for dx, dy, dz, r in ((0, 0, 0.72, 0.36), (0.22, 0.1, 0.52, 0.26),
                          (-0.2, -0.12, 0.58, 0.24)):
        out.append(ball(r, (dx, dy, dz), LEAF))
    return out


def it_toybox():
    return [box((1.1, 0.8, 0.62), (0, 0, 0.31), TRIM),
            box((1.16, 0.86, 0.08), (0, 0, 0.66), WOOD_D)]


def it_rug():
    return [cyl(1.35, 0.03, (0, 0, 0.015), RUG, verts=64),
            cyl(1.05, 0.035, (0, 0, 0.02), RUG2, verts=64)]


def it_ball():
    out = [ball(0.28, (0, 0, 0.28), BALL_A, sub=4)]
    # 一圈白色的條紋,讓它看得出來是皮球不是一顆石頭
    for i in range(3):
        a = math.radians(i * 60)
        bpy.ops.mesh.primitive_torus_add(location=(0, 0, 0.28),
                                         major_radius=0.281, minor_radius=0.035,
                                         rotation=(math.radians(90), 0, a),
                                         major_segments=44, minor_segments=10)
        bpy.ops.object.shade_smooth()
        out.append(put(C.object, BALL_B))
    return out


def it_lamp():
    return [cyl(0.26, 0.05, (0, 0, 0.025), METAL),
            cyl(0.035, 1.3, (0, 0, 0.65), METAL, verts=16),
            cone(0.30, 0.18, 0.40, (0, 0, 1.45), LAMP_SH)]


def it_shelf():
    out = [box((1.0, 0.32, 0.06), (0, 0, 0.03), TRIM),
           box((1.0, 0.32, 0.06), (0, 0, 0.52), TRIM),
           box((1.0, 0.32, 0.06), (0, 0, 1.01), TRIM),
           box((0.06, 0.32, 1.04), (-0.47, 0, 0.52), TRIM),
           box((0.06, 0.32, 1.04), (0.47, 0, 0.52), TRIM)]
    books = [BOOK_A, BOOK_B, BOOK_C]
    for row, z in ((0, 0.26), (1, 0.75)):
        for i in range(5):
            out.append(box((0.11, 0.24, 0.36 + 0.04 * ((i + row) % 3)),
                           (-0.34 + i * 0.17, 0, z + 0.02),
                           books[(i + row) % 3]))
    return out


ITEMS = [
    {'id': 'rug',    'name': '地毯',   'build': it_rug,
     'desc': '守護獸最愛待的地方',           'price': 30,  'star': 10,
     # 平貼在地上的東西永遠畫在最下面 —— 照距離排的話,地毯拖到
     # 守護獸前面就會蓋住牠的腳,看起來像牠陷進地毯裡
     'flat': True},
    {'id': 'bowl',   'name': '飯碗',   'build': it_bowl,
     'desc': '吃飯的地方',                   'price': 20,  'star': 7},
    {'id': 'water',  'name': '水盆',   'build': it_water,
     'desc': '喝水的地方',                   'price': 20,  'star': 7},
    {'id': 'bed',    'name': '睡墊',   'build': it_bed,
     'desc': '軟軟的,睡起來很舒服',          'price': 45,  'star': 15},
    {'id': 'ball',   'name': '皮球',   'build': it_ball,
     'desc': '可以滾來滾去',                 'price': 25,  'star': 8},
    {'id': 'plant',  'name': '盆栽',   'build': it_plant,
     'desc': '一點綠色,房間比較有生氣',      'price': 35,  'star': 12},
    {'id': 'toybox', 'name': '玩具箱', 'build': it_toybox,
     'desc': '玩具收在這裡',                 'price': 50,  'star': 17},
    {'id': 'lamp',   'name': '立燈',   'build': it_lamp,
     'desc': '晚上也亮亮的',                 'price': 55,  'star': 18},
    {'id': 'shelf',  'name': '書櫃',   'build': it_shelf,
     'desc': '放書的地方,看起來很有學問',    'price': 70,  'star': 23},
]


# ============================================================ 光
def light(kind, loc, energy, rot=(0, 0, 0), size=3.0, color=(1, 1, 1)):
    bpy.ops.object.light_add(type=kind, location=loc, rotation=rot)
    o = C.object
    o.data.energy = energy
    o.data.color = color
    if kind == 'AREA':
        o.data.size = size
        # 相機現在站在房間裡,補光也在房間裡 —— 不藏起來的話抬頭就看到
        # 一塊發光的白板子飄在半空中。只讓它照亮,不讓它被拍到。
        o.visible_camera = False
    return o


sun = light('SUN', (0.55, R / 2 + 1.0, WIN[2] + 1.0), 7.0,
            (math.radians(42), 0, math.radians(190)), color=(1.0, 0.92, 0.76))
sun.data.angle = math.radians(3.5)
# 補光不要太亮 —— 一強就把太陽那一塊光洗掉了,
# 有光斑和沒光斑,差在「這間房有沒有窗」。
light('AREA', (0.55, R / 2 + 0.4, WIN[2]), 220,
      (math.radians(90), 0, math.radians(180)), 2.2, (0.95, 0.96, 1.0))
# 房間封起來(四面牆 + 天花板)之後進來的光少很多,補光要強一些。
# 高度壓在天花板底下 —— 埋進天花板裡的燈是不會亮的。
light('AREA', (2.75, R / 2 + 0.4, WIN[2]), 220,
      (math.radians(90), 0, math.radians(180)), 2.2, (0.95, 0.96, 1.0))
light('AREA', (1.2, -2.0, 2.55), 95, (math.radians(34), 0, math.radians(18)),
      4, (0.9, 0.94, 1.0))
light('AREA', (-2.4, -1.4, 2.40), 70, (math.radians(50), 0, math.radians(-42)),
      4, (0.86, 0.90, 1.0))
# 天花板的反彈光。封閉的房間沒有這一盞,牆角會黑掉。
# 房間變大之後每一盞燈各配一塊 —— 只有中間那塊的話,四個角是暗的。
for lx, ly in CEIL_LAMPS:
    light('AREA', (lx, ly, WALL_H - 0.25), 55 if (lx, ly) == (0, 0) else 38,
          (0, 0, 0), 4.5, (1.0, 0.96, 0.90))

# 每一盞燈原本的強度。換風格時用倍率去乘,不要直接改掉 ——
# 連換兩種風格的話,乘過的值會被當成原本的值再乘一次。
LIGHT_BASE = [(o, o.data.energy) for o in C.scene.objects if o.type == 'LIGHT']

world = D.worlds.new('w')
C.scene.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (0.30, 0.34, 0.42, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = 0.16

# ============================================================ 相機
sc = C.scene
sc.render.engine = 'CYCLES'
sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
# 站點 × 角度 × 風格 = 四百多張,一張兩分鐘就是十五個小時。
# 室內的光大多是牆面反彈,但反彈到第四次以後幾乎看不出差別;
# 場景在連續幾張之間沒有變,不要每一張都重建一次加速結構。
sc.cycles.max_bounces = 6
sc.cycles.diffuse_bounces = 3
sc.cycles.glossy_bounces = 2
sc.cycles.transparent_max_bounces = 4
sc.render.use_persistent_data = True
sc.render.resolution_x = W
sc.render.resolution_y = H_PX
sc.render.image_settings.file_format = 'WEBP'
sc.render.image_settings.quality = 82
sc.render.image_settings.color_mode = 'RGBA'
sc.view_settings.look = 'AgX - Base Contrast'

# 相機站在房間正中央,**不移動**,只轉頭。
# 視野角用算的,不要填一個「看起來差不多」的焦距:
#   tan(FOV/2) = (感光元件寬/2) / 焦距
bpy.ops.object.camera_add(location=(0, 0, EYE))
cam = C.object
cam.data.sensor_fit = 'HORIZONTAL'      # 不然算圖變高時水平視野會跟著縮
cam.data.sensor_width = 36.0
cam.data.lens = 18.0 / math.tan(math.radians(FOV / 2))
sc.camera = cam


def angle_of(i):
    """第 i 格的方位角。0 度 = 面向後牆(窗戶和書桌那一面),
       轉一整圈回到原點 —— 所以最後一格和第一格**不要**重複。"""
    return math.radians(360.0 * i / FRAMES)


def stand(k):
    """站到第 k 個站點。只搬位置,不轉頭。"""
    sx, sy = STATIONS[k]
    cam.location = (sx, sy, EYE)
    C.view_layer.update()


def aim(i):
    a = angle_of(i)
    # 歐拉角 (90°, 0, yaw):先把相機從朝下轉成水平朝 +Y,再繞 Z 轉頭。
    # 用 TRACK_TO 盯一個點做不到原地轉頭 —— 那是繞圈用的。
    cam.rotation_euler = (math.radians(90 - PITCH), 0, a)
    C.view_layer.update()
    return a


def floor_matrix():
    """地板平面(z=0)投影到畫面的 3×3 單應矩陣。

       取法是從相機矩陣直接拿,不是用幾個點去擬合 —— 這樣是精確的。
       z=0 代表第 2 行用不到,所以留下第 0、1、3 行與第 0、1、3 列。
       網頁拿它算「地板座標 → 畫面」,拿它的反矩陣算「拖到哪 → 地板哪裡」。"""
    dg = C.evaluated_depsgraph_get()
    P = cam.calc_matrix_camera(dg, x=W, y=H_PX)
    M = P @ cam.matrix_world.inverted()
    rows = (0, 1, 3)
    return [[round(M[r][c], 6) for c in (0, 1, 3)] for r in rows]


def screen_box():
    """電腦螢幕在畫面上的範圍(0~1 的比例)。

       網頁要知道「點哪裡算是點到電腦」。螢幕是一塊平面,把它的八個角
       投影出來取外框就夠準 —— 比用地板座標加一個猜的大小可靠得多,
       而且相機轉動時會自己跟著變。"""
    from bpy_extras.object_utils import world_to_camera_view
    xs, ys = [], []
    for c in screen.bound_box:
        w = screen.matrix_world @ Vector(c)
        p = world_to_camera_view(sc, cam, w)
        # 在相機後面的點投影出來是**鏡像**的座標,取外框會框到畫面中間。
        # 轉到背對書桌的角度時,整個熱區要收起來(網頁看到 null 就不畫)。
        if p.z <= 0:
            return None
        xs.append(p.x)
        ys.append(1 - p.y)        # 網頁的 y 由上往下
    return {'x': round(min(xs), 5), 'y': round(min(ys), 5),
            'w': round(max(xs) - min(xs), 5), 'h': round(max(ys) - min(ys), 5)}


def unit_at(p):
    """地面上 p 這一點,一個單位高投影出來佔畫面高的幾成。
       站得越後面這個數字越小 —— 拿它當縮放,透視就是對的。"""
    from bpy_extras.object_utils import world_to_camera_view
    a = world_to_camera_view(sc, cam, Vector((p[0], p[1], 0)))
    b = world_to_camera_view(sc, cam, Vector((p[0], p[1], 1)))
    return abs(a.y - b.y)


def shot(path):
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)


def show_only(keep):
    """只留下要算的那幾個物件,其餘完全移出這一次算圖。

       算家具的時候牆要**整個拿掉**,不能只是「不被相機看到」。
       地板設成只收影子(shadow catcher),而 shadow catcher 算的是
       「這裡比沒有遮蔽的時候暗多少」—— 牆只要還在,它擋掉的環境光
       會讓**整片地板**都被判定成陰影,算出來是一塊不透明的黑板子(踩過)。"""
    for o in C.scene.objects:
        if o.type != 'MESH':
            continue
        o.hide_render = (o not in keep)


# ============================================================ 算圖
if MODE == 'shell':
    sc.render.film_transparent = False

    # 相機每一格的資料只算一次 —— 所有風格共用同一組角度,
    # 所以投影矩陣、縮放基準也完全一樣。家具和守護獸的位置因此不必跟著風格變。
    stations = []
    for k, (sx, sy) in enumerate(STATIONS):
        stand(k)
        frames = []
        for i in range(FRAMES):
            aim(i)
            frames.append({
                'angle': round(math.degrees(angle_of(i)), 2),
                'H': floor_matrix(),
                'cam': [round(v, 4) for v in cam.location],
                # 點哪裡算是點到房間裡那台電腦。轉到看不到桌子的角度時
                # 是 null —— 網頁照著判斷就會自己把熱區收起來
                'desk': screen_box()
            })
        stations.append({'x': sx, 'y': sy, 'frames': frames})

    # 家具那張圖是在「正中央、第 0 格、參考位置」算的。網頁要把它從這裡
    # 搬到學生擺的地方,所以這兩個數字要一起交出去。
    stand(0)
    aim(0)
    rs = world_to_camera_view(sc, cam, Vector((0, REF_R, 0)))
    ref = {'x': REF_R, 'screen': [round(rs.x, 6), round(1 - rs.y, 6)],
           'unit': round(unit_at((0, REF_R)), 6)}

    only = sys.argv[5] if len(sys.argv) > 5 else None
    only_st = int(sys.argv[6]) if len(sys.argv) > 6 else None
    for st in STYLES:
        # ROOM_META_ONLY:只要相機資料(改網頁時用),一張圖都不算
        if (only and st['id'] != only) or os.environ.get('ROOM_META_ONLY'):
            continue
        apply_style(st)
        for k in range(len(STATIONS)):
            if only_st is not None and k != only_st:
                continue
            stand(k)
            sub = os.path.join(SHELLS_OUT, st['id'], str(k))
            os.makedirs(sub, exist_ok=True)
            for i in range(FRAMES):
                aim(i)
                path = os.path.join(sub, '%02d.webp' % i)
                # 中斷之後接著算:已經算好的就跳過(一輪要好幾個小時)
                if os.path.exists(path) and not os.environ.get('ROOM_FORCE'):
                    continue
                shot(path)
                print('shot %s/%d/%02d' % (st['id'], k, i), flush=True)
        print('style %s' % st['id'])

    meta = {'width': W, 'height': H_PX,
            # view:網頁顯示算出來的中間幾成,上下多出來的留給抬頭低頭
            'view': round(VIEW, 6), 'fov': FOV, 'eye': EYE, 'pitch': PITCH,
            'room': R, 'wallH': WALL_H, 'ref': ref,
            'stations': stations,
            'note': '由 tools/blender/room.py 產生,不要手改'}
    with open(os.path.join(OUT, 'room.json'), 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False, indent=1)
    # 老師是雙擊 index.html 打開系統的,file:// 下 fetch 讀本機 JSON
    # 會被瀏覽器擋掉 —— 所以同一份資料再寫成一支 .js
    with open(os.path.join(OUT, 'room-data.js'), 'w', encoding='utf-8') as f:
        f.write('/* 由 tools/blender/room.py 產生,不要手改 */\nwindow.PET_ROOM = ')
        json.dump(meta, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')
    with open(os.path.join(OUT, 'shells-data.js'), 'w', encoding='utf-8') as f:
        f.write('/* 由 tools/blender/room.py 產生,不要手改 */\n'
                'window.PET_ROOM_STYLES = ')
        json.dump([{k: st[k] for k in ('id', 'name', 'desc', 'price', 'star', 'tint')
                    if k in st} | ({'free': True} if st.get('free') else {})
                   for st in STYLES], f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')
    print('OK shell ->', SHELLS_OUT)

elif MODE == 'items':
    apply_style(STYLES[0])
    # 家具用透明背景算,影子烘進去 —— 地板設成「只收影子」,
    # 這樣沙發底下那一圈暗暗的會跟著圖走,擺到哪裡都像真的放在地上。
    sc.render.film_transparent = True
    for o in floor_parts:
        o.is_shadow_catcher = True
    # 牆拿掉之後少了反彈光,世界光補一點回來
    world.node_tree.nodes['Background'].inputs[1].default_value = 0.30

    # 一件家具只算**一張**。相機站在正中央,看出去永遠是同一側對著自己,
    # 所以一張圖搬到房間裡任何地方、任何角度都還是對的。
    stand(0)
    aim(0)

    manifest = []
    for item in ITEMS:
        objs = item['build']()
        # build() 都是蓋在原點的 —— 而原點現在是相機站的位置,
        # 在那裡算會直接糊在鏡頭上。搬到參考位置再算。
        for o in objs:
            o.location = (o.location[0], o.location[1] + REF_R, o.location[2])
        C.view_layer.update()
        show_only(set(objs) | set(floor_parts))
        sub = os.path.join(ITEMS_OUT, item['id'])
        os.makedirs(sub, exist_ok=True)
        shot(os.path.join(sub, '00.webp'))
        row = {k: item[k] for k in ('id', 'name', 'desc', 'price', 'star')}
        if item.get('flat'):
            row['flat'] = True
        manifest.append(row)
        print('item %s' % item['id'])
        for o in objs:
            D.objects.remove(o, do_unlink=True)

    with open(os.path.join(OUT, 'items-data.js'), 'w', encoding='utf-8') as f:
        f.write('/* 由 tools/blender/room.py 產生,不要手改 */\nwindow.PET_ROOM_ITEMS = ')
        json.dump(manifest, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')
    print('OK items ->', ITEMS_OUT)

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, 'room.blend'))
