/* 幫沒有骨架的四腳動物做一副簡單的骨架(Meshy 沒綁成功、或只給了模型的時候用)。

   node rig-quad.mjs model.glb rigs/<key>.json out.glb

   rigs/<key>.json(模型座標,公尺;頭朝 +z、+y 朝上、+x 是右邊):
     hips, chest, head            身體三個點(head 是脖子和頭的交界)
     front: [x, y, z]             右前腳的腿根(左邊自動鏡像)
     back:  [x, y, z]             右後腳的腿根
     kneeY                        膝蓋的高度(四隻腳一樣)
     legTopY                      比這個低的才算腳
     legReach                     腳在 z 方向離腿根多遠以內算這隻腳
     headZ                        比這個前面的算頭
     tail1, tail2                 尾巴根、尾巴中段
     blend                        過渡寬度

   骨頭名字固定:hips chest head tail1 tail2 legFR1 legFR2 legFL1 legFL2 legBR1 legBR2 legBL1 legBL2,
   房間程式(PetRoom.MODELS[key].quad)照這些名字找。 */
import { readFileSync } from 'fs';
import { rig, sm, mir } from './rig-lib.mjs';

const [,, src, cfgPath, out] = process.argv;
if (!out) { console.log('用法:node rig-quad.mjs model.glb rigs/<key>.json out.glb'); process.exit(1); }
const C = JSON.parse(readFileSync(cfgPath, 'utf8'));
const bl = C.blend || 0.05;
const knee = p => [p[0], C.kneeY, p[2]];

await rig(src, out, [
  ['hips', null, C.hips],
  ['chest', 'hips', C.chest],
  ['head', 'chest', C.head],
  ['tail1', 'hips', C.tail1],
  ['tail2', 'tail1', C.tail2],
  ['legFR1', 'chest', C.front],
  ['legFR2', 'legFR1', knee(C.front)],
  ['legFL1', 'chest', mir(C.front)],
  ['legFL2', 'legFL1', knee(mir(C.front))],
  ['legBR1', 'hips', C.back],
  ['legBR2', 'legBR1', knee(C.back)],
  ['legBL1', 'hips', mir(C.back)],
  ['legBL2', 'legBL1', knee(mir(C.back))]
], (x, y, z) => {
  const R = x >= 0, w = {};
  const add = (k, a) => { if (a > 1e-4) w[k] = (w[k] || 0) + a; };
  const low = 1 - sm(C.legTopY - bl, C.legTopY + bl, y);
  const near = zc => 1 - sm(C.legReach - bl, C.legReach + bl, Math.abs(z - zc));
  const shin = 1 - sm(C.kneeY - bl, C.kneeY + bl, y);
  const f = low * near(C.front[2]), b = low * near(C.back[2]);
  const side = R ? 'R' : 'L';
  add('legF' + side + '1', f * (1 - shin));
  add('legF' + side + '2', f * shin);
  add('legB' + side + '1', b * (1 - shin));
  add('legB' + side + '2', b * shin);
  const body = 1 - Math.min(1, f + b);
  const tail = body * (1 - sm(C.tail1[2] - bl, C.tail1[2] + bl, z));
  const tail2 = 1 - sm(C.tail2[2] - bl, C.tail2[2] + bl, z);
  add('tail1', tail * (1 - tail2));
  add('tail2', tail * tail2);
  const head = body * sm(C.headZ - bl, C.headZ + bl, z);
  add('head', head);
  const rest = body - tail - head;
  if (rest > 0) {
    const fwd = sm(C.hips[2], C.chest[2], z);
    add('chest', rest * fwd);
    add('hips', rest * (1 - fwd));
  }
  return w;
});
