#!/usr/bin/env python3
"""守護獸插畫去背 —— Midjourney 原圖(白底或深藍底,1024×1024)→ assets/pets/ 用的 512 透明 PNG

做法(跟 clean-icon.py 不同,這裡要留住光效和粒子):
  1. 背景色 = 四邊像素的中位數(白底、深藍底、偶爾淺藍底都一樣處理)
  2. 只有「從邊緣連過來、而且顏色接近背景」的區域才會變透明 ——
     角色身上跟背景同色的地方(白毛、白色高光)被輪廓線包住、連不到邊緣,所以不會被吃掉
  3. 那個區域裡依「離背景色多遠」給半透明(光暈、粒子會變成柔和的半透明,不是硬切)
  4. 半透明的像素把混進去的背景色扣掉(不然白底的光暈會泛白、深藍底的會泛藍)
  5. 有裝 rembg 的話(pip install "rembg[cpu]"),再用 AI 去背(isnet-anime)補一次:
     AI 很確定是角色的地方一定不透明 —— 白色角色的白毛連到邊緣被誤吃時靠這個救回來;
     光效、粒子 AI 常會切掉,所以只「補」不「刪」,透明度取兩者較大的
  6. --ai-only 列出的圖整張改用 AI 結果(原圖畫了整片場景背景的,邊緣法沒辦法)
  7. 不裁切,整張縮成 512 —— 跟原本 32 張一樣,靈卵小、守護神獸大的比例保留下來
  8. 有 pngquant 的話壓成 256 色(檔案大小約剩 1/3,學生投影畫面同時顯示 30 隻)

用法:
  python3 tools/clean-pet.py inbox/ -o assets/pets/
  python3 tools/clean-pet.py inbox/owl-egg.png -o /tmp/out/ --near 14 --far 70
"""
import argparse
import os
import shutil
import subprocess
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

try:
    from rembg import remove as _rembg_remove, new_session as _rembg_session
except ImportError:
    _rembg_remove = None
_ai = None


def ai_alpha(im):
    global _ai
    if _rembg_remove is None:
        return None
    if _ai is None:
        _ai = _rembg_session('isnet-anime')
    return np.asarray(_rembg_remove(im, session=_ai, only_mask=True)).astype(float) / 255


def clean(path, out_dir, near, far, size, ai_only=False, use_ai=True):
    im = Image.open(path).convert('RGB')
    f = np.asarray(im).astype(float)
    h, w, _ = f.shape
    e = max(2, h // 100)
    border = np.zeros((h, w), bool)
    border[:e] = border[-e:] = True
    border[:, :e] = border[:, -e:] = True
    bg = np.median(f[border], axis=0)

    dist = np.abs(f - bg).max(axis=2)
    # 從邊緣連過來的「像背景」區域
    lab, _ = ndimage.label(dist < far)
    edge_ids = np.unique(lab[border & (dist < far)])
    region = np.isin(lab, edge_ids[edge_ids > 0])

    t = np.clip((dist - near) / (far - near), 0, 1)
    t = t * t * (3 - 2 * t)
    alpha = np.where(region, t, 1.0)
    # 很小的孤立殘點(背景上的雜訊)直接清掉
    alpha[region & (dist < near * 1.6)] = 0

    # 扣掉混進去的背景色:c = a·fg + (1-a)·bg → fg = (c - (1-a)·bg) / a
    a3 = alpha[..., None]
    fg = np.where(a3 > 0.02, (f - (1 - a3) * bg) / np.maximum(a3, 0.02), f)
    ai = ai_alpha(im) if (use_ai or ai_only) else None
    if ai is not None:
        if ai_only:
            alpha, fg = ai, f
        else:
            sure = np.clip((ai - 0.5) / 0.3, 0, 1)
            fill = sure > alpha
            fg = np.where(fill[..., None], f, fg)   # 被救回來的地方用原色,不扣背景
            alpha = np.maximum(alpha, sure)
    out = np.dstack([np.clip(fg, 0, 255), alpha * 255]).astype(np.uint8)
    img = Image.fromarray(out, 'RGBA').resize((size, size), Image.LANCZOS)
    name = os.path.basename(path)
    dst = os.path.join(out_dir, name)
    img.save(dst, optimize=True)
    if shutil.which('pngquant'):
        subprocess.run(['pngquant', '--force', '--skip-if-larger', '--quality', '45-90',
                        '--output', dst, dst], check=False)
    kind = 'dark' if bg.mean() < 128 else 'light'
    return name, kind, tuple(int(x) for x in bg), (alpha == 0).mean()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src')
    ap.add_argument('-o', '--out', required=True)
    ap.add_argument('--near', type=float, default=14, help='離背景色這麼近 = 全透明')
    ap.add_argument('--far', type=float, default=70, help='離背景色這麼遠 = 不透明')
    ap.add_argument('--size', type=int, default=512)
    ap.add_argument('--ai-only', default='', help='整張改用 AI 去背的檔名(不含 .png),逗號分隔')
    ap.add_argument('--no-ai', action='store_true', help='不用 AI 補')
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    files = [os.path.join(a.src, x) for x in sorted(os.listdir(a.src)) if x.endswith('.png')] \
        if os.path.isdir(a.src) else [a.src]
    for p in files:
        only = os.path.basename(p)[:-4] in a.ai_only.split(',')
        n, kind, bg, clear = clean(p, a.out, a.near, a.far, a.size, only, not a.no_ai)
        print(f'  {n:28s} {kind:5s} 底色 {bg}  透明 {clear * 100:.0f}%')


if __name__ == '__main__':
    sys.exit(main())
