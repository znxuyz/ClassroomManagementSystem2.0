/* 幫沒有骨架的鳥做一副簡單的骨架(Meshy 沒綁成功、或只給了模型的時候用)。

   node rig-bird.mjs model.glb rigs/<key>.json out.glb

   rigs/<key>.json 寫骨頭的位置(模型座標,公尺;頭朝 +z、+y 朝上、+x 是右邊翅膀):
     hips, chest, head                身體的三個點
     shoulder: [x, y, z]              右邊翅膀的肩膀(左邊自動鏡像)
     elbow:    [x, y, z]              右邊翅膀的手肘(前臂從這裡開始)
     hip:      [x, y, z]              右腿的大腿根
     knee:     [x, y, z]              右腿的膝蓋
     tail:     [x, y, z]              尾巴根
     wingMinY                         比這個低的不算翅膀(避免把尾羽算進去)
     legMaxY, legMinZ                 腳:比 legMaxY 低、z 比 legMinZ 前面
     tailMaxY, tailMaxZ               尾巴:比 tailMaxY 低、z 比 tailMaxZ 後面
     headMinY                         頭:比這個高
     blend                            每一段交界的過渡寬度

   骨頭名字固定:hips chest head wingR1 wingR2 wingL1 wingL2 legR1 legR2 legL1 legL2 tail,
   房間程式(PetRoom.MODELS[key].bird)照這些名字找。骨頭都不轉(靜止姿勢的轉向是單位),
   權重用位置分區 + 平滑過渡算出來。 */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { readFileSync } from 'fs';

const [,, src, cfgPath, out] = process.argv;
if (!out) { console.log('用法:node rig-bird.mjs model.glb rigs/<key>.json out.glb'); process.exit(1); }
const C = JSON.parse(readFileSync(cfgPath, 'utf8'));
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(src);
const root = doc.getRoot();
const scene = root.listScenes()[0];
const meshNodes = root.listNodes().filter(n => n.getMesh());
if (meshNodes.length !== 1) throw new Error('只處理一個網格的模型,這個有 ' + meshNodes.length + ' 個');
const meshNode = meshNodes[0];
const m = meshNode.getMatrix();
if (m.some((v, i) => Math.abs(v - (i % 5 === 0 ? 1 : 0)) > 1e-6)) throw new Error('網格節點有位移或旋轉,先處理掉再綁');

/* ---------- 骨頭 ---------- */
const mir = p => [-p[0], p[1], p[2]];
const L = (C.elbow[0] - C.shoulder[0]);
const BONES = [
  ['hips', null, C.hips],
  ['chest', 'hips', C.chest],
  ['head', 'chest', C.head],
  ['wingR1', 'chest', C.shoulder],
  ['wingR2', 'wingR1', C.elbow],
  ['wingL1', 'chest', mir(C.shoulder)],
  ['wingL2', 'wingL1', mir(C.elbow)],
  ['legR1', 'hips', C.hip],
  ['legR2', 'legR1', C.knee],
  ['legL1', 'hips', mir(C.hip)],
  ['legL2', 'legL1', mir(C.knee)],
  ['tail', 'hips', C.tail]
];
const node = {}, world = {};
const armature = doc.createNode('Armature');
scene.addChild(armature);
for (const [name, parent, pos] of BONES) {
  const n = doc.createNode(name);
  const pw = parent ? world[parent] : [0, 0, 0];
  n.setTranslation([pos[0] - pw[0], pos[1] - pw[1], pos[2] - pw[2]]);
  (parent ? node[parent] : armature).addChild(n);
  node[name] = n; world[name] = pos;
}
const joints = BONES.map(b => node[b[0]]);
const J = Object.fromEntries(BONES.map((b, i) => [b[0], i]));
const ibm = new Float32Array(joints.length * 16);
BONES.forEach((b, i) => {
  const p = world[b[0]];
  ibm.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -p[0], -p[1], -p[2], 1], i * 16);
});
const skin = doc.createSkin('BirdSkin')
  .setSkeleton(node.hips)
  .setInverseBindMatrices(doc.createAccessor().setType('MAT4').setArray(ibm));
joints.forEach(j => skin.addJoint(j));
meshNode.setSkin(skin);

/* ---------- 權重 ---------- */
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const bl = C.blend || 0.06;
const prim = meshNode.getMesh().listPrimitives();
for (const p of prim) {
  const pos = p.getAttribute('POSITION'), n = pos.getCount(), v = [0, 0, 0];
  const jo = new Uint8Array(n * 4), we = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    pos.getElement(i, v);
    const [x, y, z] = v, ax = Math.abs(x), R = x >= 0;
    const w = {};
    const add = (k, a) => { if (a > 1e-4) w[k] = (w[k] || 0) + a; };
    // 翅膀:肩膀外側;低於 wingMinY 的(尾羽張開的部分)不算
    const wing = sm(C.shoulder[0] - bl, C.shoulder[0] + bl, ax) * sm(C.wingMinY - bl, C.wingMinY + bl, y);
    const fore = sm(C.elbow[0] - bl, C.elbow[0] + bl, ax);
    // 腳:低、在前面;尾巴:低、在後面
    const low = 1 - wing;
    const leg = low * (1 - sm(C.legMaxY - bl, C.legMaxY + bl, y)) * sm(C.legMinZ - bl, C.legMinZ + bl, z);
    const shin = 1 - sm(C.knee[1] - bl, C.knee[1] + bl, y);
    const tail = low * (1 - leg) * (1 - sm(C.tailMaxY - bl, C.tailMaxY + bl, y)) * (1 - sm(C.tailMaxZ - bl, C.tailMaxZ + bl, z));
    const head = (1 - wing) * sm(C.headMinY - bl, C.headMinY + bl, y);
    add(R ? 'wingR1' : 'wingL1', wing * (1 - fore));
    add(R ? 'wingR2' : 'wingL2', wing * fore);
    add(R ? 'legR1' : 'legL1', leg * (1 - shin));
    add(R ? 'legR2' : 'legL2', leg * shin);
    add('tail', tail);
    add('head', head);
    let rest = 1 - Object.values(w).reduce((a, b) => a + b, 0);
    if (rest > 0) {
      const up = sm(C.hips[1], C.chest[1], y);
      add('chest', rest * up);
      add('hips', rest * (1 - up));
    }
    const top = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const sum = top.reduce((a, b) => a + b[1], 0) || 1;
    top.forEach(([k, a], s) => { jo[i * 4 + s] = J[k]; we[i * 4 + s] = a / sum; });
  }
  p.setAttribute('JOINTS_0', doc.createAccessor().setType('VEC4').setArray(jo));
  p.setAttribute('WEIGHTS_0', doc.createAccessor().setType('VEC4').setArray(we));
}
const buf = root.listBuffers()[0];
root.listAccessors().forEach(a => a.setBuffer(buf));
await io.write(out, doc);
console.log('骨架做好了:', joints.length, '根骨頭 →', out, '(翅膀長', L.toFixed(2), ')');
