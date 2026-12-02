"""把家具的圖裁到剛好

Blender 算家具時用的是**整個房間的畫面**(為了和房間共用同一組相機),
所以整張幾乎都是透明的,只有中間一小塊是家具。

裁掉四周的空白之後剩下不到五分之一,而且位置資訊寫回 items-data.js,
網頁照著擺就好,畫出來一模一樣。

相機站在房間正中央之後,**一件家具只有一張圖**(看出去永遠是同一側
對著自己),所以 box 是一組 [左, 上, 寬, 高],不是一個角度一組。

用法:python3.13 -I tools/crop-items.py
"""
import json
import os
import re
import sys

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOM = os.path.normpath(os.path.join(HERE, '..', 'assets', 'room'))
ITEMS = os.path.join(ROOM, 'items')
DATA = os.path.join(ROOM, 'items-data.js')
ALPHA_MIN = 24                     # 低於這個透明度的(散開的淡影子)當空白

src = open(DATA, encoding='utf-8').read()
catalog = json.loads(src[src.index('['):src.rindex(']') + 1])

before = after = 0
for item in catalog:
    path = os.path.join(ITEMS, item['id'], '00.webp')
    if not os.path.exists(path):
        print('  !! %s 還沒算圖' % item['id'])
        continue
    before += os.path.getsize(path)
    im = Image.open(path).convert('RGBA')
    W, H = im.size
    # 影子會很淡很淡地散到整張圖,直接 getbbox() 會判定「整張都有東西」,
    # 等於沒裁。所以設一個門檻:太淡的(ALPHA_MIN 以下)當作空白。
    bb = im.split()[3].point(lambda v: 255 if v >= ALPHA_MIN else 0).getbbox()
    if not bb:
        # 整張全透明:不該發生,但發生了也不要讓整支掛掉
        print('  !! %s 是空的' % item['id'])
        item['box'] = [0, 0, 1, 1]
        continue
    im.crop(bb).save(path, 'WEBP', quality=86)
    after += os.path.getsize(path)
    # 存成「佔整張畫面的幾成」,網頁才不必知道原本幾 px
    item['box'] = [round(bb[0] / W, 5), round(bb[1] / H, 5),
                   round((bb[2] - bb[0]) / W, 5), round((bb[3] - bb[1]) / H, 5)]
    print('%-8s %s' % (item['id'], item['box']))

with open(DATA, 'w', encoding='utf-8') as f:
    f.write('/* 由 tools/blender/room.py 產生,再經 tools/crop-items.py 裁切。\n'
            '   box 是那張圖在整個畫面裡的位置(左, 上, 寬, 高),\n'
            '   都是比例 —— 裁掉空白之後要靠它擺回原來的地方。 */\n')
    f.write('window.PET_ROOM_ITEMS = ')
    json.dump(catalog, f, ensure_ascii=False, separators=(',', ':'))
    f.write(';\n')

print('%.1fMB -> %.1fMB' % (before / 1048576, after / 1048576))
